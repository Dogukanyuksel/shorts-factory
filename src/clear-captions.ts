/**
 * Clear Mechanics "blueprint" caption style — the same type as the anatomy thumbnails
 * (900-weight system sans, thick dark stroke, white line + brand-orange line), always bottom-left,
 * never in a pill and never over the subject's centre.
 *
 * Zoom-aware: a scene publishes `globalThis.__ylabsZoom` (0 = wide shot, 1 = fully zoomed in) each
 * frame — the 3D kit does it from its camera, 2D long-form scenes from their close-up phases — and the
 * caption eases out while the camera is in close, so text never covers a detail shot.
 *
 * The returned JS is injected into the scene page (no nested arrow functions: tsx `__name` bug).
 */
import { buildWordCaptionChunks, type TimedVoiceLine } from "./word-captions.js";

export type ClearCaptionMode = "words" | "beats";
export interface ClearBeatCaption {
  start: number;
  end: number;
  caption: string;
}

/** Shared drawer: `drawClearCaption(ctx, rows, W, H, alpha, tSec)` where rows = [{ text, accent, pop }]. */
export function clearCaptionDrawerJs(accentHex: string, fps: number): string {
  return `
    var CLEAR_ACCENT = ${JSON.stringify(accentHex)};
    var CLEAR_DT = ${JSON.stringify(1 / Math.max(1, fps))};
    var clearAlpha = 1;
    function clearZoomAlpha() {
      var z = typeof globalThis.__ylabsZoom === "number" ? Math.max(0, Math.min(1, globalThis.__ylabsZoom)) : 0;
      var target = 1 - z;
      var k = Math.min(1, CLEAR_DT / 0.22);
      clearAlpha += (target - clearAlpha) * k;
      if (Math.abs(clearAlpha - target) < 0.002) clearAlpha = target;
      return clearAlpha;
    }
    function drawClearCaption(ctx, rows, W, H, alpha) {
      if (!rows || rows.length === 0 || alpha <= 0.01) return;
      var portrait = H > W;
      var S = portrait ? W / 1080 : H / 1080;
      var left = portrait ? W * 0.07 : W * 0.045;
      var maxW = portrait ? W * 0.80 : W * 0.60;
      var bottom = portrait ? H * 0.735 : H * 0.925;
      var basePx = portrait ? 76 : 74;
      var px = Math.round(basePx * S);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.lineJoin = "round";
      var i, w;
      for (;;) {
        ctx.font = "900 " + px + "px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        w = 0;
        for (i = 0; i < rows.length; i++) w = Math.max(w, ctx.measureText(rows[i].text).width);
        if (w <= maxW || px <= Math.round(34 * S)) break;
        px -= 2;
      }
      var lineH = px * 1.06;
      var y0 = bottom - (rows.length - 1) * lineH;
      for (i = 0; i < rows.length; i++) {
        var r = rows[i];
        var y = y0 + i * lineH;
        var pop = r.pop || 1;
        ctx.save();
        ctx.translate(left, y);
        if (pop !== 1) ctx.scale(pop, pop);
        ctx.lineWidth = Math.max(4, px * 0.17);
        ctx.strokeStyle = "rgba(6, 6, 6, 0.96)";
        ctx.strokeText(r.text, 0, 0);
        ctx.fillStyle = r.accent ? CLEAR_ACCENT : "#ffffff";
        ctx.fillText(r.text, 0, 0);
        ctx.restore();
      }
      ctx.restore();
    }
  `;
}

/**
 * Shorts: the spoken 2–3 words, bottom-left. Words already said stay white, the word being said is
 * orange on its own second line, so the line reads like the thumbnail (white over orange).
 * Exposes `drawWordPopCaption(ctx, tSec, W, H)` — the same entry point the overlays already call.
 */
export function buildClearWordCaptionSnippet(lines: TimedVoiceLine[], accentHex: string, fps: number): string {
  const chunks = buildWordCaptionChunks(lines, 3);
  return `
    ${clearCaptionDrawerJs(accentHex, fps)}
    var CLEAR_CHUNKS = ${JSON.stringify(chunks)};
    function drawWordPopCaption(ctx, tSec, W, H) {
      var alpha = clearZoomAlpha();
      var active = null;
      for (var i = 0; i < CLEAR_CHUNKS.length; i++) {
        var c = CLEAR_CHUNKS[i];
        if (tSec >= c.start && tSec <= c.end + 0.04) { active = c; break; }
      }
      if (!active) return;
      var cur = -1;
      for (var j = 0; j < active.words.length; j++) {
        if (tSec >= active.words[j].start && tSec <= active.words[j].end + 0.04) cur = j;
      }
      if (cur < 0) cur = active.words.length - 1;
      var said = [];
      for (var k = 0; k < cur; k++) said.push(active.words[k].word);
      var dt = Math.max(0, tSec - active.words[cur].start);
      var pop = 1 + 0.10 * Math.exp(-dt * 16) * Math.sin(dt * 38) + 0.0;
      var rows = [];
      if (said.length) rows.push({ text: said.join(" "), accent: false, pop: 1 });
      rows.push({ text: active.words[cur].word, accent: true, pop: pop });
      drawClearCaption(ctx, rows, W, H, alpha);
    }
  `;
}

/** Long-form: each beat's short caption, split white/orange like the thumbnail, faded in and out. */
export function buildClearBeatCaptionSnippet(beats: ClearBeatCaption[], accentHex: string, fps: number): string {
  const list = beats.filter((b) => b.caption && b.end > b.start).map((b) => ({ start: b.start, end: b.end, caption: b.caption.toUpperCase() }));
  return `
    ${clearCaptionDrawerJs(accentHex, fps)}
    var CLEAR_BEATS = ${JSON.stringify(list)};
    function drawBeatCaption(ctx, tSec, W, H) {
      var alpha = clearZoomAlpha();
      var b = null;
      for (var i = 0; i < CLEAR_BEATS.length; i++) {
        if (tSec >= CLEAR_BEATS[i].start && tSec < CLEAR_BEATS[i].end) { b = CLEAR_BEATS[i]; break; }
      }
      if (!b) return;
      var fade = Math.min(1, (tSec - b.start) / 0.3, (b.end - tSec) / 0.3);
      var words = b.caption.split(/\\s+/);
      var rows;
      if (words.length >= 3) {
        var mid = Math.ceil(words.length / 2);
        rows = [{ text: words.slice(0, mid).join(" "), accent: false }, { text: words.slice(mid).join(" "), accent: true }];
      } else {
        rows = [{ text: b.caption, accent: true }];
      }
      drawClearCaption(ctx, rows, W, H, alpha * Math.max(0, fade));
    }
  `;
}
