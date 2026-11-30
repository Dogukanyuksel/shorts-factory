// Anatomy figure — "Why a 660-Ton Steel Ball Hangs Inside Taipei 101" (Clear Mechanics long-form).
// The tuned mass damper as a machine on its floor: a portal frame from the 92nd-floor slab, 8 hanger
// cables, the 41-plate ball (lit), a cradle ring, 8 hydraulic dampers to the floor and the snubber ring.
// The ball is drawn swung toward the viewer's right, against an implied gust from the right.
// Usage: node build.mjs [--light] [--out file.html] [--brand]
import { writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const KIT = resolve(HERE, "../../../.claude/skills/anatomy/kit");
const k = await import(join(KIT, "iso-kit.mjs"));
const G = await import(join(KIT, "lathe.mjs"));

const argv = process.argv.slice(2);
const theme = argv.includes("--light") ? "light" : "dark";
const brand = argv.includes("--brand");
const outArg = argv.indexOf("--out");
const OUT = outArg >= 0 ? resolve(argv[outArg + 1]) : join(HERE, `tmd${theme === "light" ? "-light" : ""}.html`);

// ---- Truth (Taipei 101): 660 t, 41 plates, 5.5 m wide, 8 cables, 8 hydraulic dampers, 1.5 m bumper limit
const TONS = 660;
const PLATES = 41;
const CABLES = 8;
const DAMPERS = 8;
const LIMIT_M = 1.5;
const SWING_M = 1.0; // Typhoon Soudelor, 2015

// ---- World (1 unit ≈ 5 cm): z up
const WIDTH = 1280;
const HEIGHT = 720;
const BALL_R = 55; // 5.5 m diameter (1 unit = 5 cm)
const PIVOT_Z = 300;
const BALL_Z = 120;
const SWING = SWING_M * 20; // 1 m → 20 units toward +x
const PLATE = { x: -150, y: -150, w: 300, d: 300, r: 6 };
const SLAB_H = 10;

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -SLAB_H - 4, 0), [PLATE.x, PLATE.y, PIVOT_Z + 22], [PLATE.x + PLATE.w, PLATE.y + PLATE.d, PIVOT_Z + 22]],
  WIDTH,
  HEIGHT,
  { pad: 20, azimuth: 40, elevation: 24 },
);
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (pts, style) => k.dotsSvg(pts, style);
const depth = (p) => k.depthOf(p, P);

const items = [];
const put = (p, svg, bias = 0) => items.push({ d: depth(p) + bias, svg });

// ---- floor slab (87th floor) with grid seams, screws and a label plate
function floor() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -SLAB_H - 4, SLAB_H, P)}"/>`];
  out.push(S(k.slabOf(PLATE, -SLAB_H, SLAB_H, P, 6, 1.2), { tone: "mid" }));
  for (let i = 1; i < 6; i++) {
    const x = PLATE.x + (PLATE.w * i) / 6;
    out.push(L(k.lineOnTop([x, PLATE.y], [x, PLATE.y + PLATE.d], 0, P), { tone: "faint" }));
    const y = PLATE.y + (PLATE.d * i) / 6;
    out.push(L(k.lineOnTop([PLATE.x, y], [PLATE.x + PLATE.w, y], 0, P), { tone: "faint" }));
  }
  const screws = k.corners(PLATE, 10);
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.55 }));
  // snubber (bumper) ring on posts: ±1.5 m around the rest position
  const ringR = BALL_R * 0.55 + LIMIT_M * 20;
  const posts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    posts.push([Math.cos(a) * ringR, Math.sin(a) * ringR]);
  }
  const label = { x: PLATE.x + 14, y: PLATE.y + PLATE.d - 34, w: 52, d: 22, r: 1.5 };
  out.push(S(k.slabOf(label, 0, 0.8, P, 3, 0.3), { tone: "lo", crease: "none" }));
  for (let i = 0; i < 3; i++) {
    const yy = label.y + 6 + i * 5;
    out.push(L(k.lineOnTop([label.x + 5, yy], [label.x + label.w - (i === 2 ? 22 : 6), yy], 0.8, P), { tone: "faint", free: true }));
  }
  return { svg: out.join(""), posts, ringR };
}

// ---- portal frame: 4 columns and the 92nd-floor beam grid the cables hang from
function columns() {
  // the column nearest the viewer is cut away so the pendulum reads (its base stub stays)
  put([128, 128, 4], S(k.slabOf({ x: 121, y: 121, w: 14, d: 14, r: 1.5 }, 0, 8, P, 3, 0.6), { tone: "mid" }), -30);
  for (const [x, y] of [[-128, -128], [128, -128], [-128, 128]]) {
    const plan = { x: x - 7, y: y - 7, w: 14, d: 14, r: 1.5 };
    const svg = S(k.slabOf(plan, 0, PIVOT_Z, P, 3, 0.6), { tone: "mid", inner: L(k.sideSeam(plan, PIVOT_Z * 0.5, P, 3), { tone: "faint" }) })
      + D([at([x - 4, y + 7, 12]), at([x + 4, y + 7, 12])], { size: 0.4 });
    put([x, y, PIVOT_Z * 0.5], svg, -30);
  }
  const beams = [
    { x: -135, y: -135, w: 270, d: 14, r: 1 },
    { x: -135, y: 121, w: 270, d: 14, r: 1 },
    { x: -135, y: -135, w: 14, d: 270, r: 1 },
    { x: 121, y: -135, w: 14, d: 270, r: 1 },
    { x: -60, y: -135, w: 120, d: 270, r: 2 },
  ];
  beams.forEach((b, i) => put([b.x + b.w / 2, b.y + b.d / 2, PIVOT_Z + 200], S(k.slabOf(b, PIVOT_Z, 16, P, 3, 0.6), { tone: i === 4 ? "lo" : "mid" }), -600));
}

// ---- the pendulum: hang ring, cables, ball (lit), cradle ring, dampers
const centre = [SWING, 0, BALL_Z];
function hangers() {
  const ringR = 34;
  put([0, 0, PIVOT_Z - 2], S(G.ringBand(0, 6, ringR - 4, ringR + 4, G.frameOf([0, 0, PIVOT_Z], [0, 0, -1], [1, 0, 0], [0, 1, 0]), P), { tone: "mid" }), 400);
  for (let i = 0; i < CABLES; i++) {
    const a = (i / CABLES) * Math.PI * 2 + Math.PI / 8;
    const top = [Math.cos(a) * ringR, Math.sin(a) * ringR, PIVOT_Z - 6];
    const bot = [centre[0] + Math.cos(a) * 30, centre[1] + Math.sin(a) * 30, centre[2] + BALL_R * 0.86];
    const mid = [(top[0] + bot[0]) / 2, (top[1] + bot[1]) / 2, (top[2] + bot[2]) / 2];
    put(mid, k.wireSvg(at(top), at(bot), { tone: "hi", size: 1.1 }), 0);
  }
}
function ball() {
  const F = G.frameOf(centre, [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  const seams = [];
  for (let i = 1; i < PLATES; i++) {
    const s = -BALL_R + (2 * BALL_R * i) / PLATES;
    const r = Math.sqrt(Math.max(0, BALL_R * BALL_R - s * s));
    const slope = -s / Math.max(1e-6, r);
    seams.push(L(G.arcOf(F, s, r, P, { slope }), { tone: i % 5 === 0 ? "lo" : "faint" }));
  }
  const body = G.sphereOf(centre, BALL_R, P);
  const cradle = G.ringBand(BALL_R * 0.78, BALL_R * 0.86, 28, 34, F, P);
  put(centre, S(body, { tone: "hi", lit: true, inner: seams.join("") }) + S(cradle, { tone: "mid" }), 60);
  const lowCradle = G.ringBand(-BALL_R * 0.86, -BALL_R * 0.78, 28, 34, F, P);
  put([centre[0], centre[1], centre[2] - BALL_R], S(lowCradle, { tone: "mid" }), 80);
}
function dampers() {
  for (let i = 0; i < DAMPERS; i++) {
    const a = (i / DAMPERS) * Math.PI * 2;
    const foot = [Math.cos(a) * 112, Math.sin(a) * 112, 0];
    const end = [centre[0] + Math.cos(a) * 31, centre[1] + Math.sin(a) * 31, centre[2] - BALL_R * 0.82];
    const dir = [end[0] - foot[0], end[1] - foot[1], end[2] - foot[2]];
    const len = Math.hypot(...dir);
    const F = G.frameAlong(foot, dir.map((v) => v / len));
    const body = G.disc(4, len * 0.55, 7, F, P);
    const rod = G.disc(len * 0.55, len - 3, 3, F, P);
    const shoe = { x: foot[0] - 10, y: foot[1] - 10, w: 20, d: 20, r: 2 };
    const mid = [(foot[0] + end[0]) / 2, (foot[1] + end[1]) / 2, (foot[2] + end[2]) / 2];
    put(mid,
      S(k.slabOf(shoe, 0, 6, P, 3, 0.4), { tone: "mid" })
      + S(body, { tone: "mid", inner: L(G.arcOf(F, len * 0.3, 7, P), { tone: "faint" }) })
      + S(rod, { tone: "hi" }), -2);
  }
}

const base = floor();
for (const [x, y] of base.posts) {
  const svg = S(k.cylinder(x, y, 5, 0, 34, P, 18), { tone: "mid" }) + S(k.cylinder(x, y, 7, 34, 6, P, 22, 0.5), { tone: "mid" });
  put([x, y, 20], svg, -10);
}
columns();
hangers();
ball();
dampers();
items.sort((a, b) => a.d - b.d);

const body = base.svg + items.map((i) => i.svg).join("");
const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label: `Taipei 101's tuned mass damper: a ${TONS}-ton ball of ${PLATES} steel plates on ${CABLES} cables with ${DAMPERS} hydraulic dampers, drawn at its ${SWING_M} m record swing; bumpers stop it at ${LIMIT_M} m.`,
  body,
});
const plate = k.plateHtml({
  fig: "Fig 1",
  title: "TAIPEI 101 · TUNED MASS DAMPER",
  hint: `${PLATES} PLATES · ${CABLES} CABLES · ${DAMPERS} DAMPERS`,
  readout: `${TONS} t ball · swing ${SWING_M.toFixed(1)} m of ${LIMIT_M} m`,
  body: svg,
});
const BRAND_CSS = brand
  ? `<style>.iso{--anatomy-page:#141414;--anatomy-card:#141414;--anatomy-paper:#181818;--anatomy-face:#2a1a08;--anatomy-lit-top:#b06400;--anatomy-lit-shade:#7a4400;--anatomy-lit:#ff9500;--anatomy-hi:#e8e8e8;--anatomy-mid:#8a8a8a;--anatomy-lo:#4a4a4a;--anatomy-faint:#303030;--anatomy-top:#222;--anatomy-strong:#ffffff;--anatomy-text:#c8c8c8;--anatomy-weight:1.1px}
.iso-solid[data-lit]>.iso-edge{stroke:#ff9500}.iso-plate-corner{font-size:15px;letter-spacing:.12em}.iso-plate-corner[data-corner="readout"]{color:#ff9500}</style>`
  : "";
writeFileSync(OUT, k.pageHtml({ title: "Taipei 101 damper", theme, body: plate, width: WIDTH }).replace("</head>", `${BRAND_CSS}</head>`));
console.log(`wrote ${OUT}`);
