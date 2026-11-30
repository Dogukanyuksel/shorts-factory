/**
 * Skill Gates — runs the installed agent-skill tools on every upload, before it goes out:
 *   • ffmpeg-skill `check.py`   → platform compliance (size, fps, codec, colour tags, loudness, true peak)
 *   • yt-package  `title.py`    → title/thumbnail-text lint (truncation, number, vagueness) with a 0–100 score
 *   • yt-script   `hookscore.py`→ hook strength (specificity, stakes, curiosity, brevity…)
 *
 * Advisory by design: our own QC gate (`src/qc.ts`) still decides; these never block a publish and never
 * throw (missing Python, timeouts and parse errors are reported as "skipped"). Findings go to the log,
 * the GitHub step summary and a `::warning::` annotation, so weak packaging is visible on every run.
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { appendFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { createRequire } from "node:module";

const SKILLS = resolve(".claude", "skills");
export const TITLE_SCORE_MIN = 60;
export const HOOK_SCORE_MIN = 45;

type Run = { code: number; stdout: string; stderr: string };
function runPython(args: string[], timeoutMs: number, extraPath?: string): Promise<Run | null> {
  return new Promise((done) => {
    let child;
    try {
      const env = extraPath ? { ...process.env, PATH: `${extraPath}:${process.env.PATH ?? ""}` } : process.env;
      child = spawn(process.env.PYTHON_BIN || "python3", args, { stdio: ["ignore", "pipe", "pipe"], env });
    } catch {
      done(null);
      return;
    }
    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => child.kill("SIGKILL"), timeoutMs);
    child.stdout.on("data", (d: Buffer) => (stdout += d.toString()));
    child.stderr.on("data", (d: Buffer) => (stderr += d.toString()));
    child.on("error", () => {
      clearTimeout(timer);
      done(null);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      done({ code: code ?? 1, stdout, stderr });
    });
  });
}

function ffmpegDir(): string | undefined {
  try {
    const p: string = createRequire(import.meta.url)("ffmpeg-static");
    return p && existsSync(p) ? dirname(p) : undefined;
  } catch {
    return undefined;
  }
}

export type TitleLint = { score: number; issues: string[] };
export async function lintTitle(title: string, thumbText = ""): Promise<TitleLint | null> {
  const script = resolve(SKILLS, "yt-package", "title.py");
  if (!existsSync(script)) return null;
  const args = [script, "--title", title.replace(/\s*#shorts\b/gi, "").trim(), "--json"];
  if (thumbText) args.splice(3, 0, "--thumb", thumbText);
  const r = await runPython(args, 20_000);
  if (!r) return null;
  try {
    const row = (JSON.parse(r.stdout) as Array<{ score: number; issues: Array<[string, string]> }>)[0];
    return { score: row.score, issues: row.issues.map(([k, why]) => `${k}: ${why}`) };
  } catch {
    return null;
  }
}

export type HookScore = { verdict: number; band: string; weakest: string };
export async function scoreHook(hook: string): Promise<HookScore | null> {
  const script = resolve(SKILLS, "yt-script", "hookscore.py");
  if (!existsSync(script) || !hook.trim()) return null;
  const r = await runPython([script, "--hook", hook, "--json"], 20_000);
  if (!r) return null;
  try {
    const row = (JSON.parse(r.stdout) as Array<{ verdict: number; band: string; properties: Record<string, number> }>)[0];
    const weakest = Object.entries(row.properties).sort((a, b) => a[1] - b[1])[0];
    return { verdict: row.verdict, band: row.band, weakest: weakest ? `${weakest[0]} ${weakest[1]}` : "" };
  } catch {
    return null;
  }
}

export type PlatformCheck = { status: "passed" | "failed"; failed: string[]; warned: string[] };
export async function platformCheck(file: string, platform: "youtube" | "youtube-shorts" | "reels"): Promise<PlatformCheck | null> {
  const script = resolve(SKILLS, "ffmpeg-skill", "scripts", "check.py");
  if (!existsSync(script) || !existsSync(file)) return null;
  const r = await runPython([script, file, "--platform", platform, "--json"], 10 * 60_000, ffmpegDir());
  if (!r) return null;
  try {
    const j = JSON.parse(r.stdout) as { status: string; error?: { message?: string }; checks?: Array<{ check: string; status: string; value: string; expected: string }> };
    const rows = j.checks ?? [];
    // the tool itself failed (e.g. no ffprobe on the runner): report as skipped, not as a platform FAIL
    if (!rows.length) {
      console.log(`[skill-gates] platform check skipped: ${j.error?.message ?? "no checks returned"}`);
      return null;
    }
    const fmt = (c: { check: string; value: string; expected: string }) => `${c.check} ${c.value} (want ${c.expected})`;
    return {
      status: j.status === "failed" ? "failed" : "passed",
      failed: rows.filter((c) => c.status === "FAIL").map(fmt),
      warned: rows.filter((c) => c.status === "WARN").map(fmt),
    };
  } catch {
    return null;
  }
}

export type SkillGateInput = {
  file: string;
  platform: "youtube" | "youtube-shorts";
  title: string;
  thumbText?: string;
  hook?: string;
  label: string;
};
export type SkillGateReport = { lines: string[]; warnings: string[] };

/** Builds the report from tool results (pure — tested without Python). */
export function summarizeSkillGate(label: string, t: TitleLint | null, h: HookScore | null, p: PlatformCheck | null): SkillGateReport {
  const lines: string[] = [];
  const warnings: string[] = [];
  if (t) {
    lines.push(`title ${t.score}/100${t.issues.length ? ` — ${t.issues.join("; ")}` : ""}`);
    if (t.score < TITLE_SCORE_MIN) warnings.push(`${label}: weak title (${t.score}/100) — ${t.issues[0] ?? ""}`);
  } else lines.push("title lint skipped");
  if (h) {
    lines.push(`hook ${h.verdict}/100 ${h.band} (weakest: ${h.weakest})`);
    if (h.verdict < HOOK_SCORE_MIN) warnings.push(`${label}: weak hook (${h.verdict}/100, weakest ${h.weakest})`);
  }
  if (p) {
    lines.push(`platform ${p.status.toUpperCase()}${p.failed.length ? ` — FAIL: ${p.failed.join("; ")}` : ""}${p.warned.length ? ` — WARN: ${p.warned.join("; ")}` : ""}`);
    if (p.failed.length) warnings.push(`${label}: platform check FAIL — ${p.failed.join("; ")}`);
  } else lines.push("platform check skipped");
  return { lines, warnings };
}

/** Never throws, never blocks: logs + step summary + ::warning:: annotations. */
export async function runSkillGates(input: SkillGateInput): Promise<SkillGateReport> {
  try {
    const [t, h, p] = await Promise.all([
      lintTitle(input.title, input.thumbText),
      input.hook ? scoreHook(input.hook) : Promise.resolve(null),
      platformCheck(input.file, input.platform),
    ]);
    const report = summarizeSkillGate(input.label, t, h, p);
    console.log(`🧰 [skill-gates] ${input.label}\n   ${report.lines.join("\n   ")}`);
    for (const w of report.warnings) console.log(`::warning::${w.replace(/\n/g, " ")}`);
    const summary = process.env.GITHUB_STEP_SUMMARY;
    if (summary) await appendFile(summary, `### 🧰 Skill gates — ${input.label}\n${report.lines.map((l) => `- ${l}`).join("\n")}\n`).catch(() => undefined);
    return report;
  } catch (err) {
    console.warn("[skill-gates] skipped:", err);
    return { lines: [], warnings: [] };
  }
}
