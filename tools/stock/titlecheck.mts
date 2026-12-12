// Başlık benzerlik kontrolü (policy-guard Jaccard, eşik 0.78 — biz < 0.5 hedefliyoruz) + sahne dosyası + 3D kapı.
//
//   npx tsx tools/stock/titlecheck.mts <job-id> [<job-id> ...]
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { jaccardSimilarity } from "../../src/policy-guard.ts";
import { EXPANSION_JOBS } from "../../src/catalog-expansion.ts";
import { CURATED_PHYSICS_JOBS, EXPLAINER_JOBS, PINNED_JOBS } from "../../src/catalog.ts";
import { isThreeJsSceneFileSync } from "../../src/webgl-helper.ts";

type AnyJob = { id: string; channel: string; title: string; niche?: string; episode?: string };
const all: AnyJob[] = [...(PINNED_JOBS as AnyJob[]), ...(CURATED_PHYSICS_JOBS as AnyJob[]), ...(EXPLAINER_JOBS as AnyJob[]), ...(EXPANSION_JOBS as AnyJob[])];
const titles = new Set(all.map((j) => j.title));
for (const f of ["state/published.json", "state/published-expansion.json"]) {
  if (!existsSync(f)) continue;
  for (const m of readFileSync(f, "utf8").matchAll(/"title"\s*:\s*"([^"]+)"/g)) titles.add(m[1]);
}
let bad = 0;
for (const id of process.argv.slice(2)) {
  const j = all.find((x) => x.id === id);
  if (!j) {
    console.log(`${id}: KATALOGDA YOK`);
    bad++;
    continue;
  }
  const scene =
    j.channel === "physics"
      ? resolve("niches", j.niche ?? "", "scene.html")
      : j.channel === "explainer"
        ? resolve("niches", "how-it-works", "episodes", `${j.episode}.html`)
        : resolve("niches", "expansion", `${j.episode}.html`);
  let best = 0;
  let bestTitle = "";
  for (const t of titles) {
    if (t === j.title) continue;
    const s = jaccardSimilarity(j.title, t);
    if (s > best) {
      best = s;
      bestTitle = t;
    }
  }
  const ok = existsSync(scene) && isThreeJsSceneFileSync(scene) && best < 0.5 && j.title.length <= 50;
  if (!ok) bad++;
  console.log(`${ok ? "OK " : "BAD"} ${id} | len=${j.title.length} | 3D=${existsSync(scene) && isThreeJsSceneFileSync(scene)} | maxJaccard=${best.toFixed(2)} (${bestTitle})`);
}
process.exit(bad ? 1 : 0);
