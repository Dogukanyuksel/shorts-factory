import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Every scene the publishers render must expose the pipeline API, or the run times out waiting
// for window.ready (2026-11-30: two Wealth slots failed this way).
const DIRS = ["niches/expansion", "niches/how-it-works/episodes", "niches/longform-deep-dive"];

test("every 3D scene exposes window.init + window.renderBatch + window.ready", () => {
  const missing: string[] = [];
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
