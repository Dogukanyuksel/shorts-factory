import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Every scene the publishers render must expose the pipeline API, or the run times out waiting
// for window.ready (2026-11-30: two Wealth slots failed this way).
import { readdirSync as ls, statSync } from "node:fs";
const DIRS = ["niches/expansion", "niches/how-it-works/episodes", "niches/longform-deep-dive"];
// physics niches: one scene.html per niche folder
const NICHE_SCENES = ls("niches").filter((d) => statSync(join("niches", d)).isDirectory()).map((d) => join("niches", d, "scene.html")).filter((p) => { try { return statSync(p).isFile(); } catch { return false; } });

test("every 3D scene exposes window.init + window.renderBatch + window.ready", () => {
  const missing: string[] = [];
  for (const p of NICHE_SCENES) {
    const html = readFileSync(p, "utf8");
    for (const api of [/window\.init\s*=/, /window\.renderBatch\s*=/, /window\.ready\s*=\s*true/]) if (!api.test(html)) missing.push(`${p}: ${api.source}`);
  }
  for (const dir of DIRS) {
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".html"))) {
      const html = readFileSync(join(dir, f), "utf8");
      if (!/data-engine=["']three["']/.test(html)) continue;
      for (const api of [/window\.init\s*=/, /window\.renderBatch\s*=/, /window\.ready\s*=\s*true/]) {
        if (!api.test(html)) missing.push(`${dir}/${f}: ${api.source}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test("kit smooth() is always called as smooth(edge0, edge1, t)", () => {
  const bad: string[] = [];
  for (const dir of DIRS) {
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".html"))) {
      if (/\bsmooth\(t,/.test(readFileSync(join(dir, f), "utf8"))) bad.push(`${dir}/${f}`);
    }
  }
  assert.deepEqual(bad, []);
});

test("QC flags a video whose centre is empty (scene drew nothing) but never on probe failure", async () => {
  const { isEmptyCenter } = await import("../src/qc.js");
  assert.equal(isEmptyCenter([4, 4, 4]), true);
  assert.equal(isEmptyCenter([4, 161, 4]), false);
  assert.equal(isEmptyCenter([-1, -1, -1]), false);
  assert.equal(isEmptyCenter([]), false);
});

test("scenes never read .x/.y off the kit's microShake() (it returns a number)", () => {
  const bad: string[] = [];
  for (const dir of [...DIRS, "niches"]) {
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".html"))) {
      const html = readFileSync(join(dir, f), "utf8");
      if (/microShake\(/.test(html) && /\bshake\.(x|y)\b/.test(html)) bad.push(`${dir}/${f}`);
    }
  }
  for (const p of NICHE_SCENES) {
    const html = readFileSync(p, "utf8");
    if (/microShake\(/.test(html) && /\bshake\.(x|y)\b/.test(html)) bad.push(p);
  }
  assert.deepEqual(bad, []);
});
