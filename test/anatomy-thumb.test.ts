import { test } from "node:test";
import assert from "node:assert/strict";
import { anatomyFigureFor, composeAnatomyThumbHtml, splitHeadline } from "../src/anatomy-thumb.js";

test("anatomy figure lookup by long-form slug", () => {
  assert.ok(anatomyFigureFor("explainer-jet-engine-meltdown-deep-dive")?.endsWith("build.mjs"));
  assert.equal(anatomyFigureFor("no-such-episode"), null);
});

test("headline splits into two balanced lines", () => {
  assert.deepEqual(splitHeadline("1,700°C VS 1,400°C METAL"), ["1,700°C VS", "1,400°C METAL"]);
  assert.deepEqual(splitHeadline("SHORT ONE"), ["SHORT ONE", ""]);
});

test("composed thumbnail page keeps the figure SVG and escapes text", () => {
  const html = composeAnatomyThumbHtml('<style>.iso{}</style><body><svg viewBox="0 0 10 10"><path/></svg></body>', {
    headline: "a <b> c d",
    brandName: "CLEAR MECHANICS",
    accentHex: "#ff9500",
  });
  assert.match(html, /<svg viewBox="0 0 10 10">/);
  assert.match(html, /&lt;B&gt;/);
  assert.throws(() => composeAnatomyThumbHtml("<p>no figure</p>", { headline: "x", brandName: "y", accentHex: "#000000" }));
});
