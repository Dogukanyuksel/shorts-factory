// Stok sayacı: her kanalda yayınlanmamış 3D / 2D / türev Short sayısını yayın mantığıyla aynı şekilde sayar.
//
//   npx tsx tools/stock/stock.mts
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { EXPANSION_JOBS } from "../../src/catalog-expansion.ts";
import { CURATED_PHYSICS_JOBS, EXPLAINER_JOBS, PINNED_JOBS } from "../../src/catalog.ts";
import { isThreeJsSceneFileSync } from "../../src/webgl-helper.ts";
import { NARRATIVE_LONGFORM_SPECS } from "../../src/longform-narrative.ts";

type Rec = { id: string };
const readPublished = (f: string): Rec[] => (existsSync(f) ? (JSON.parse(readFileSync(f, "utf8")).published ?? []) : []);
const ids = new Set([...readPublished("state/published.json"), ...readPublished("state/published-expansion.json")].map((r) => r.id));
const out: Record<string, { threeD: number; twoD: number; derived: number }> = {
  physics: { threeD: 0, twoD: 0, derived: 0 },
  explainer: { threeD: 0, twoD: 0, derived: 0 },
  wealth: { threeD: 0, twoD: 0, derived: 0 },
  bio: { threeD: 0, twoD: 0, derived: 0 },
};
const add = (ch: string, k: "threeD" | "twoD" | "derived") => {
  out[ch] ??= { threeD: 0, twoD: 0, derived: 0 };
  out[ch][k]++;
};
for (const j of [...PINNED_JOBS, ...CURATED_PHYSICS_JOBS, ...EXPLAINER_JOBS]) {
  if (ids.has(j.id)) continue;
  const p =
    j.channel === "physics"
      ? resolve("niches", (j as { niche: string }).niche, "scene.html")
      : resolve("niches", "how-it-works", "episodes", `${(j as { episode: string }).episode}.html`);
  if (!existsSync(p)) continue;
  add(j.channel, isThreeJsSceneFileSync(p) ? "threeD" : "twoD");
}
for (const j of EXPANSION_JOBS) {
  if (ids.has(j.id)) continue;
  const p = resolve("niches", "expansion", `${j.episode}.html`);
  if (existsSync(p)) add(j.channel, isThreeJsSceneFileSync(p) ? "threeD" : "twoD");
}
for (const spec of NARRATIVE_LONGFORM_SPECS) {
  if (!ids.has(spec.id)) continue;
  for (const ds of spec.derivedShorts) if (!ids.has(`${spec.id}-${ds.slugSuffix}`)) add(spec.channel, "derived");
}
console.log(JSON.stringify(out, null, 1));
