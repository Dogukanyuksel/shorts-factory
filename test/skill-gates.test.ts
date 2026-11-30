import { test } from "node:test";
import assert from "node:assert/strict";
import { lintTitle, summarizeSkillGate } from "../src/skill-gates.js";

test("skill gate summary flags weak titles, weak hooks and platform FAILs only", () => {
  const r = summarizeSkillGate(
    "short explainer x",
    { score: 34, issues: ["vague: no concrete noun"] },
    { verdict: 30, band: "WEAK", weakest: "CURIOSITY 10" },
    { status: "failed", failed: ["loudness -21.8 LUFS (want -14 ± 2 LUFS)"], warned: [] },
  );
  assert.equal(r.warnings.length, 3);
  const ok = summarizeSkillGate("x", { score: 94, issues: [] }, { verdict: 70, band: "STRONG", weakest: "STAKES 50" }, { status: "passed", failed: [], warned: ["subtitles none"] });
  assert.equal(ok.warnings.length, 0);
  assert.match(ok.lines.join("\n"), /WARN: subtitles none/);
});

test("summary survives missing tools (skipped, no warnings)", () => {
  const r = summarizeSkillGate("x", null, null, null);
  assert.deepEqual(r.warnings, []);
  assert.ok(r.lines.some((l) => l.includes("skipped")));
});

test("title lint runs the installed yt-package skill and strips #shorts", async () => {
  const t = await lintTitle("85% of a Jet Engine's Air Never Touches the Fire #shorts");
  if (!t) return; // python3 unavailable on this machine: the gate is advisory and skips
  assert.ok(t.score >= 60, `score ${t.score}`);
});

test("narration money reads as dollars without eating punctuation", async () => {
  const { applyPhoneticOverrides } = await import("../src/phonetic-overrides.js");
  assert.equal(applyPhoneticOverrides("You finally earn $100,000, but"), "You finally earn 100,000 dollars, but");
  assert.equal(applyPhoneticOverrides("$100K salary"), "100 thousand dollars salary");
  assert.equal(applyPhoneticOverrides("Can $100 a month"), "Can 100 dollars a month");
});

test("cold open flash-forwards into the failure act's second beat", async () => {
  const { coldOpenSceneTime, COLD_OPEN_SECONDS } = await import("../src/render-narrative.js");
  const timed = [
    { actKind: "hook", start: 0, end: 10 },
    { actKind: "failure", start: 100, end: 110 },
    { actKind: "failure", start: 112, end: 122 },
  ];
  assert.equal(coldOpenSceneTime(timed, 300), 113.2);
  assert.equal(coldOpenSceneTime([{ actKind: "hook", start: 0, end: 10 }], 100), 62);
  assert.ok(coldOpenSceneTime([{ actKind: "failure", start: 99, end: 100 }], 100) <= 100 - COLD_OPEN_SECONDS);
});
