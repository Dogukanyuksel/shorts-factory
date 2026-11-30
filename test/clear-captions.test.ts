import { test } from "node:test";
import assert from "node:assert/strict";
import { buildClearBeatCaptionSnippet, buildClearWordCaptionSnippet } from "../src/clear-captions.js";

type Call = { op: string; args: unknown[] };
function fakeCtx(calls: Call[]) {
  const rec = (op: string) => (...args: unknown[]) => { calls.push({ op, args }); };
  return {
    save: rec("save"), restore: rec("restore"), translate: rec("translate"), scale: rec("scale"),
    strokeText: rec("strokeText"), fillText: rec("fillText"),
    measureText: (s: string) => ({ width: s.length * 20 }),
    set font(v: string) { calls.push({ op: "font", args: [v] }); },
    globalAlpha: 1, textAlign: "", textBaseline: "", lineJoin: "", lineWidth: 0, strokeStyle: "", fillStyle: "",
  };
}

function compile(snippet: string, fn: string) {
  // eslint-disable-next-line @typescript-eslint/no-implied-eval
  return new Function("globalThis", `${snippet}; return ${fn};`) as (g: Record<string, unknown>) => (...a: unknown[]) => void;
}

test("beat captions draw bottom-left, white line then accent line", () => {
  const g: Record<string, unknown> = {};
  const draw = compile(buildClearBeatCaptionSnippet([{ start: 0, end: 5, caption: "1,700°C inside metal" }], "#FF9500", 30), "drawBeatCaption")(g);
  const calls: Call[] = [];
  draw(fakeCtx(calls), 2.0, 1280, 720);
  const texts = calls.filter((c) => c.op === "fillText").map((c) => c.args[0]);
  assert.deepEqual(texts, ["1,700°C INSIDE", "METAL"]);
  const x = calls.find((c) => c.op === "translate")!.args[0] as number;
  assert.ok(x < 1280 * 0.1, "anchored left");
});

test("captions fade out while the scene reports a zoom-in", () => {
  const g: Record<string, unknown> = { __ylabsZoom: 1 };
  const snippet = buildClearBeatCaptionSnippet([{ start: 0, end: 60, caption: "TURBINE SPIN" }], "#FF9500", 30);
  const draw = new Function("globalThis", `${snippet}; return drawBeatCaption;`)(g) as (...a: unknown[]) => void;
  let calls: Call[] = [];
  for (let f = 0; f < 60; f++) { calls = []; draw(fakeCtx(calls), 1 + f / 30, 1280, 720); }
  assert.equal(calls.filter((c) => c.op === "fillText").length, 0, "hidden after the fade");
});

test("word captions show the spoken word as the accent line", () => {
  const draw = compile(buildClearWordCaptionSnippet([{ text: "fuel ignites instantly", start: 0, end: 3 }], "#FF9500", 30), "drawWordPopCaption")({});
  const calls: Call[] = [];
  draw(fakeCtx(calls), 2.9, 720, 1280);
  assert.deepEqual(calls.filter((c) => c.op === "fillText").map((c) => c.args[0]), ["FUEL IGNITES", "INSTANTLY"]);
});
