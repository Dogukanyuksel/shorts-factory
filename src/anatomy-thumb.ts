/**
 * Anatomy blueprint thumbnails — a hand-crafted isometric figure of the episode's mechanism
 * (`.claude/skills/anatomy`, MIT) composited with the CTR headline at 1280×720.
 *
 * A figure lives at `niches/anatomy/<long-form slug>/build.mjs` and writes a standalone HTML page
 * (`--brand --out <file>`). When one exists for an episode, its blueprint becomes thumbnail A and the
 * climax-frame thumbnail moves to variant C (Studio Test & Compare keeps all three).
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { Browser } from "playwright-core";

export function anatomyFigureFor(slug: string): string | null {
  const p = resolve("niches", "anatomy", slug, "build.mjs");
  return existsSync(p) ? p : null;
}

function runNode(args: string[]): Promise<void> {
  return new Promise((ok, fail) => {
    const child = spawn(process.execPath, args, { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    child.stderr.on("data", (d: Buffer) => (err += d.toString()));
    child.on("error", fail);
    child.on("close", (code) => (code === 0 ? ok() : fail(new Error(`anatomy build exit ${code}: ${err.slice(-400)}`))));
  });
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);

/** Splits a headline into at most two balanced lines. */
export function splitHeadline(headline: string): [string, string] {
  const words = headline.split(/\s+/).filter(Boolean);
  if (words.length < 3) return [words.join(" "), ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

/** Builds the page that the thumbnail is shot from: the figure's SVG on the right, the headline bottom-left. */
export function composeAnatomyThumbHtml(builtHtml: string, opts: { headline: string; brandName: string; accentHex: string }): string {
  const styles = [...builtHtml.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const svg = builtHtml.match(/<svg[\s\S]*<\/svg>/)?.[0];
  if (!svg) throw new Error("anatomy page has no <svg>");
  const [l1, l2] = splitHeadline(opts.headline.toUpperCase());
  const accent = /^#[0-9a-f]{6}$/i.test(opts.accentHex) ? opts.accentHex : "#ff9500";
  return `<!doctype html><html><head><meta charset="utf-8"><style>${styles}
html,body{margin:0;width:1280px;height:720px;overflow:hidden;background:var(--anatomy-page,#141414)}
.fig{position:absolute;left:10px;top:-112px;width:1480px}
.shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,10,10,.94) 0%,rgba(10,10,10,.55) 30%,rgba(10,10,10,0) 52%)}
.badge{position:absolute;left:48px;top:42px;padding:12px 26px;border:3px solid ${accent};border-radius:30px;background:rgba(8,8,8,.88);
  font:900 24px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:.08em;color:#fff}
.h{position:absolute;left:54px;display:inline-block;font:900 84px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  -webkit-text-stroke:14px rgba(6,6,6,.96);paint-order:stroke fill;white-space:nowrap}
.h1{bottom:${l2 ? 130 : 60}px;color:#fff}.h2{bottom:42px;color:${accent}}
</style></head><body class="iso" data-theme="dark"><div class="fig">${svg}</div><div class="shade"></div>
<div class="badge">${esc(opts.brandName)}</div><div class="h h1">${esc(l1)}</div>${l2 ? `<div class="h h2">${esc(l2)}</div>` : ""}</body></html>`;
}

/**
 * Renders the blueprint thumbnail for `slug` to `outPath` (JPEG 1280×720). Returns false when the
 * episode has no anatomy figure. Throws on a build/render failure so the caller keeps its own thumbnail.
 */
export async function renderAnatomyThumbnail(
  browser: Browser,
  slug: string,
  outPath: string,
  opts: { headline: string; brandName: string; accentHex: string },
): Promise<boolean> {
  const build = anatomyFigureFor(slug);
  if (!build) return false;
  const dir = await mkdtemp(join(tmpdir(), "anatomy-"));
  try {
    const built = join(dir, "figure.html");
    await runNode([build, "--brand", "--out", built]);
    const html = composeAnatomyThumbHtml(await readFile(built, "utf8"), opts);
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    try {
      await page.setContent(html, { waitUntil: "load" });
      // shrink the headline until both lines fit inside 1160 px (string evaluate: no nested arrows — tsx __name bug)
      await page.evaluate(`(function(){var els=document.querySelectorAll('.h');for(var i=0;i<els.length;i++){var el=els[i];var px=84;while(px>42&&el.scrollWidth>1160){px-=3;el.style.fontSize=px+'px';}}})()`);
      await page.screenshot({ path: outPath, type: "jpeg", quality: 92, clip: { x: 0, y: 0, width: 1280, height: 720 } });
    } finally {
      await page.close();
    }
    return true;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
