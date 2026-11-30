// Anatomy figure — "How a Jet Engine Runs Hotter Than Melting Steel" (Clear Mechanics long-form).
// A high-bypass turbofan pulled apart module by module on a teardown stand, in airflow order:
// fan → low-pressure compressor → high-pressure compressor → combustor → HP turbine → LP turbine → exhaust cone.
// The lit parts are the combustor and the HP turbine: the 1,700 °C stage whose nickel blades melt near 1,400 °C.
// Usage: node build.mjs [--light] [--out file.html] [--brand]   (--brand = Clear Mechanics palette for thumbnails)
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
const OUT = outArg >= 0 ? resolve(argv[outArg + 1]) : join(HERE, `jet-engine${theme === "light" ? "-light" : ""}.html`);

// ---- Truth (numbers spoken in the video, docs: Rolls-Royce Trent / GE90 class engines) ----
const GAS_C = 1700; // combustor exit temperature
const MELT_C = 1400; // nickel superalloy blade melting point (~300 °C below the gas)
const PRESSURE_RATIO = 40; // overall compression
const HPC_STAGES = 14;

// ---- World: x along the engine (front = +x, so the fan face looks at the viewer), z up ----
const WIDTH = 1280;
const HEIGHT = 720;
const Z = 74; // engine centreline height
const FRONT = 318; // x of the fan face
const F = G.frameOf([FRONT, 0, Z], [-1, 0, 0], [0, 1, 0], [0, 0, 1]);

// Module stations along s (s grows from the fan face toward the exhaust), pulled apart by GAP.
const MODULES = {
  fan: { s0: 0, s1: 16, r: 56 },
  lpc: { s0: 40, s1: 64, r: 30 },
  hpc: { s0: 88, s1: 140, r0: 27, r1: 17 },
  comb: { s0: 162, s1: 184, rIn: 11, rOut: 25 },
  hpt: { s0: 206, s1: 214, r: 25 },
  lpt: { s0: 236, s1: 270, r0: 26, r1: 33 },
  cone: { s0: 292, s1: 326, r: 16 },
};
const SHAFT_R = 3.4;

const PLATE = { x: -40, y: -58, w: 384, d: 116, r: 8 };
const PLATE_H = 10;
const FOOT_H = 5;

const P = k.fitProjection(
  [
    ...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0),
    G.pointOf(F, -18, 0, 0),
    ...[[-4, 60], [20, 60], [64, 30], [140, 27], [270, 33], [326, 16]].flatMap(([s, r]) =>
      [0, Math.PI / 2, Math.PI, -Math.PI / 2].map((a) => G.pointOf(F, s, r, a)),
    ),
  ],
  WIDTH,
  HEIGHT,
  { pad: 70, azimuth: 38, elevation: 26 },
);

const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (pts, style) => k.dotsSvg(pts, style);
const depthAt = (s) => k.depthOf(G.pointOf(F, s, 0, 0), P);
const xOf = (s) => FRONT - s;

// ---- Stand ----
function plate() {
  const out = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  const feet = k.corners(PLATE, 20).sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
  for (const [x, y] of feet) {
    out.push(S(k.cylinder(x, y, 8, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 6, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  out.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.4), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(PLATE, 6), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 11);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 2.4, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.55 }));
  // twin T-slot rails the cradles slide on
  for (const y of [-22, 18]) {
    const rail = { x: PLATE.x + 18, y, w: PLATE.w - 36, d: 4, r: 1 };
    out.push(S(k.slabOf(rail, 0, 2.2, P, 3, 0.4), { tone: "lo", crease: "none" }));
  }
  // airflow station ruler on the front edge (ticks every 4 units, major every 5th)
  const strip = { x: PLATE.x + 16, y: PLATE.y + PLATE.d - 13, w: PLATE.w - 32, d: 7, r: 1 };
  out.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y + 0.8, 0.6, [2, 3.8], P);
  out.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  out.push(D([at([strip.x + 2, strip.y + 3.5, 0.6]), at([strip.x + strip.w - 2, strip.y + 3.5, 0.6])], { size: 0.45 }));
  // label plate with three rule lines
  const label = { x: PLATE.x + 14, y: PLATE.y + 10, w: 46, d: 20, r: 1.5 };
  out.push(S(k.slabOf(label, 0, 0.8, P, 3, 0.3), { tone: "lo", crease: "none" }));
  for (let i = 0; i < 3; i++) {
    const yy = label.y + 5 + i * 5;
    out.push(L(k.lineOnTop([label.x + 5, yy], [label.x + label.w - (i === 2 ? 20 : 6), yy], 0.8, P), { tone: "faint", free: true }));
  }
  return out.join("");
}

/** A cradle under a module: post, saddle block and two clamp screws. Returned as one depth item. */
function cradle(s, rBelow, wide = 14) {
  const x = xOf(s);
  const top = Z - rBelow;
  const out = [];
  const base = { x: x - wide / 2 - 4, y: -30, w: wide + 8, d: 60, r: 2 };
  out.push(`<path class="iso-halo" d="${k.haloOf(k.insetPlan(base, 4), 2.2, 0.1, P)}" style="filter:blur(4px)"/>`);
  out.push(S(k.slabOf(base, 2.2, 5, P, 4, 0.5), { tone: "mid" }));
  out.push(D([at([base.x + 3, base.y + 4, 7.2]), at([base.x + base.w - 3, base.y + base.d - 4, 7.2]), at([base.x + 3, base.y + base.d - 4, 7.2])], { size: 0.45 }));
  const post = { x: x - 4, y: -6, w: 8, d: 12, r: 1.5 };
  out.push(S(k.slabOf(post, 7.2, top - 7.2 - 5, P, 3, 0.4), { tone: "mid" }));
  out.push(L(k.sideSeam(post, (top + 7.2) / 2, P, 3), { tone: "faint" }));
  const saddle = { x: x - wide / 2, y: -rBelow * 0.8, w: wide, d: rBelow * 1.6, r: 2 };
  out.push(S(k.slabOf(saddle, top - 5, 5, P, 3, 0.5), { tone: "mid" }));
  out.push(D([at([saddle.x + 2.5, saddle.y + 2.5, top]), at([saddle.x + wide - 2.5, saddle.y + saddle.d - 2.5, top])], { size: 0.45 }));
  return out.join("");
}

// ---- Engine modules (each a list of SVG strings painted back-to-front within the module) ----
function fan() {
  const m = MODULES.fan;
  const out = [];
  // containment case (Kevlar-wrapped ring) — outer band with rib seams
  const caseRing = G.ringBand(m.s0 - 4, m.s1 + 4, m.r - 1, m.r + 4, F, P, { hole: [m.s0 - 4, m.r - 1] });
  const caseSeams = [m.s0 + 2, m.s1 - 2].map((s) => L(G.arcOf(F, s, m.r + 4, P), { tone: "faint" })).join("");
  // case first, then the disc and its blades in front of the case's inner wall, then the case lip
  out.push(S(caseRing, { tone: "mid", inner: caseSeams }));
  out.push(S(G.disc(m.s0, m.s1, m.r - 1.2, F, P), { tone: "mid" }));
  out.push(L(G.spokesOf(F, m.s0, 15, m.r - 2, 24, P, { sweep: 0.55 }), { tone: "hi" }));
  out.push(L(G.circleOf(F, m.s0, 15, P, 64), { tone: "mid" }));
  out.push(L(G.circleOf(F, m.s0 - 4, m.r - 1, P, 128), { tone: "hi" }));
  out.push(D(G.dotsOf(F, m.s0 - 4, m.r + 1.6, 36, P, { all: true }), { size: 0.45 }));
  // spinner
  out.push(S(G.sphereOf(G.pointOf(F, m.s0 - 3, 0, 0), 11, P), { tone: "mid" }));
  out.push(D([at(G.pointOf(F, m.s0 - 14, 0, 0))], { size: 0.6, tone: "hi" }));
  return out.join("");
}

function drum(s0, s1, r0, r1, rings, opts = {}) {
  const out = [];
  const body = G.lathe(
    [
      [s0, 0],
      [s0, r0],
      [s1, r1],
      [s1, 0],
    ],
    F,
    P,
    {},
  );
  const slope = (r1 - r0) / (s1 - s0);
  const seams = [];
  for (let i = 1; i < rings; i++) {
    const s = s0 + ((s1 - s0) * i) / rings;
    seams.push(L(G.arcOf(F, s, r0 + slope * (s - s0), P, { slope }), { tone: i % 5 === 0 ? "mid" : "faint" }));
  }
  out.push(S(body, { tone: opts.tone ?? "mid", lit: opts.lit, inner: seams.join("") }));
  // front face: rotor blade row as spokes
  out.push(L(G.spokesOf(F, s0, SHAFT_R + 2, r0 - 1.5, opts.blades ?? 32, P, { sweep: 0.35 }), { tone: opts.lit ? "lit" : "lo" }));
  out.push(D(G.dotsOf(F, s0, r0 - 0.8, 24, P, { all: true }), { size: 0.4, tone: opts.lit ? "hi" : "mid" }));
  return out.join("");
}

function combustor() {
  const m = MODULES.comb;
  const out = [];
  const body = G.ringBand(m.s0, m.s1, m.rIn, m.rOut, F, P, { hole: [m.s0, m.rIn] });
  const seams = [m.s0 + 7, m.s0 + 15].map((s) => L(G.arcOf(F, s, m.rOut, P), { tone: "faint" })).join("");
  out.push(S(body, { tone: "hi", lit: true, inner: seams }));
  // 20 fuel nozzles on the front face, dilution holes as dots
  out.push(D(G.dotsOf(F, m.s0, (m.rIn + m.rOut) / 2, 20, P, { all: true }), { size: 0.9, tone: "hi" }));
  out.push(L(G.circleOf(F, m.s0, (m.rIn + m.rOut) / 2 + 4.5, P, 96), { tone: "lit" }));
  out.push(L(G.circleOf(F, m.s0, (m.rIn + m.rOut) / 2 - 4.5, P, 96), { tone: "lit" }));
  return out.join("");
}

function hpTurbine() {
  const m = MODULES.hpt;
  const out = [];
  out.push(S(G.disc(m.s0, m.s1, m.r, F, P), { tone: "hi", lit: true, inner: L(G.arcOf(F, (m.s0 + m.s1) / 2, m.r, P), { tone: "faint" }) }));
  out.push(L(G.spokesOf(F, m.s0, 9, m.r - 1, 68, P, { sweep: -0.28 }), { tone: "lit" }));
  out.push(L(G.circleOf(F, m.s0, 9, P, 64), { tone: "hi" }));
  out.push(L(G.circleOf(F, m.s0, m.r - 1, P, 96), { tone: "hi" }));
  return out.join("");
}

function exhaustCone() {
  const m = MODULES.cone;
  const prof = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    prof.push([m.s0 + (m.s1 - m.s0) * t, Math.max(0.01, m.r * Math.pow(1 - t, 0.75)), 1]);
  }
  return S(G.solidOf(prof, F, P), { tone: "mid" });
}

function shaftPiece(s0, s1) {
  return S(G.disc(s0, s1, SHAFT_R, F, P), { tone: "mid", inner: L(G.arcOf(F, (s0 + s1) / 2, SHAFT_R, P), { tone: "faint" }) });
}

// ---- Compose with painter's order (sort by depth of each item's centre on the axis) ----
const items = [];
const put = (s, svg, bias = 0) => items.push({ d: depthAt(s) + bias, svg });
const M = MODULES;
put(M.fan.s1, cradle((M.fan.s0 + M.fan.s1) / 2, M.fan.r + 4, 18), -40);
put(M.lpc.s1, cradle((M.lpc.s0 + M.lpc.s1) / 2, M.lpc.r), -40);
put(M.hpc.s1, cradle((M.hpc.s0 + M.hpc.s1) / 2, (M.hpc.r0 + M.hpc.r1) / 2, 18), -40);
put(M.comb.s1, cradle((M.comb.s0 + M.comb.s1) / 2, M.comb.rOut), -40);
put(M.lpt.s1, cradle((M.lpt.s0 + M.lpt.s1) / 2, (M.lpt.r0 + M.lpt.r1) / 2, 16), -40);
put(M.cone.s1, cradle(M.cone.s0 + 8, M.cone.r * 0.8), -40);
const stations = [M.fan, M.lpc, M.hpc, M.comb, M.hpt, M.lpt, M.cone];
for (let i = 0; i < stations.length - 1; i++) put((stations[i].s1 + stations[i + 1].s0) / 2, shaftPiece(stations[i].s1, stations[i + 1].s0));
put(M.fan.s0 + 8, fan());
put((M.lpc.s0 + M.lpc.s1) / 2, drum(M.lpc.s0, M.lpc.s1, M.lpc.r, M.lpc.r, 4, { blades: 30 }));
put((M.hpc.s0 + M.hpc.s1) / 2, drum(M.hpc.s0, M.hpc.s1, M.hpc.r0, M.hpc.r1, HPC_STAGES, { blades: 40 }));
put((M.comb.s0 + M.comb.s1) / 2, combustor());
put((M.hpt.s0 + M.hpt.s1) / 2, hpTurbine());
put((M.lpt.s0 + M.lpt.s1) / 2, drum(M.lpt.s0, M.lpt.s1, M.lpt.r0, M.lpt.r1, 6, { blades: 56 }));
put((M.cone.s0 + M.cone.s1) / 2, exhaustCone());
items.sort((a, b) => a.d - b.d);

const body = plate() + items.map((i) => i.svg).join("");
const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label: `A high-bypass turbofan pulled apart on a teardown stand: fan, ${HPC_STAGES}-stage compressor at ${PRESSURE_RATIO}:1, combustor and the lit HP turbine, where ${GAS_C} °C gas meets blades that melt near ${MELT_C} °C.`,
  body,
});
const plateHtml = k.plateHtml({
  fig: "Fig 1",
  title: "TURBOFAN · TEARDOWN STAND",
  hint: `${PRESSURE_RATIO}:1 COMPRESSION · ${HPC_STAGES} STAGES`,
  readout: `HP turbine · ${GAS_C.toLocaleString("en-US")} °C gas · blades melt at ${MELT_C.toLocaleString("en-US")} °C`,
  body: svg,
});
// Clear Mechanics palette (BG #141414, primary #FF9500, accent #FFFFFF / #38bdf8): the lit stage glows orange.
const BRAND_CSS = brand
  ? `<style>.iso{--anatomy-page:#141414;--anatomy-card:#141414;--anatomy-paper:#181818;--anatomy-face:#2a1a08;--anatomy-lit-top:#5a3200;--anatomy-lit-shade:#3a2205;--anatomy-lit:#ff9500;--anatomy-hi:#e8e8e8;--anatomy-mid:#8a8a8a;--anatomy-lo:#4a4a4a;--anatomy-faint:#303030;--anatomy-top:#222;--anatomy-strong:#ffffff;--anatomy-text:#c8c8c8;--anatomy-weight:1.1px}
.iso-solid[data-lit]>.iso-edge{stroke:#ff9500}.iso-plate-corner{font-size:15px;letter-spacing:.12em}.iso-plate-corner[data-corner="readout"]{color:#ff9500}</style>`
  : "";
const html = k.pageHtml({ title: "Turbofan teardown", theme, body: plateHtml, width: WIDTH }).replace("</head>", `${BRAND_CSS}</head>`);
writeFileSync(OUT, html);
console.log(`wrote ${OUT}`);
