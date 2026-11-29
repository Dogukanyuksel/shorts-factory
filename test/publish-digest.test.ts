import assert from "node:assert/strict";
import test from "node:test";
import {
  buildPublishDigest,
  classifyRecord,
  formatDuration,
  formatPublishDigest,
  parseIsoDuration,
  resolveWindowStart,
  type DigestRecord,
} from "../src/publish-digest.js";

test("parseIsoDuration & formatDuration", () => {
  assert.equal(parseIsoDuration("PT8M12S"), 492);
  assert.equal(parseIsoDuration("PT1H2M5S"), 3725);
  assert.equal(parseIsoDuration("PT34S"), 34);
  assert.equal(parseIsoDuration("invalid"), 0);
  assert.equal(formatDuration(492), "8:12");
  assert.equal(formatDuration(3725), "1:02:05");
});

test("classifyRecord distinguishes longform, narrative pillars, derived shorts, and duration overrides", () => {
  assert.equal(classifyRecord({ id: "longform-physics-ep1" }), "long");
  assert.equal(classifyRecord({ id: "narrative-wealth-compound-blueprint" }), "long");
  assert.equal(classifyRecord({ id: "narrative-physics-butterfly-effect-short-1-exact-split" }), "short");
  assert.equal(classifyRecord({ id: "gyroscope-3d-seed125" }), "short");
  // Gerçek süre varsa id'den önceliklidir
  assert.equal(classifyRecord({ id: "custom-id" }, 510), "long");
  assert.equal(classifyRecord({ id: "narrative-wealth-test" }, 45), "short");
});

test("resolveWindowStart falls back to 6h and caps at 24h", () => {
  const now = Date.parse("2026-11-29T12:00:00Z");
  assert.equal(resolveWindowStart(undefined, now), now - 6 * 3_600_000);
  assert.equal(resolveWindowStart("2026-11-29T08:00:00Z", now), Date.parse("2026-11-29T08:00:00Z"));
  assert.equal(resolveWindowStart("2026-11-20T00:00:00Z", now), now - 24 * 3_600_000);
});

test("buildPublishDigest & formatPublishDigest aggregate 4 channels, deduplicate, and report 24h health", () => {
  const now = Date.parse("2026-11-29T12:00:00Z");
  const windowStart = now - 6 * 3_600_000;
  const records: DigestRecord[] = [
    { id: "phys-1", channel: "physics", title: "Gyro #shorts", videoId: "v1", url: "https://youtu.be/v1", instagramMediaId: "18000000000000001", publishedAt: "2026-11-29T10:00:00Z" },
    // aynı videoId iki dosyada geçerse 1 kez sayılır
    { id: "phys-1", channel: "physics", title: "Gyro #shorts", videoId: "v1", url: "https://youtu.be/v1", instagramMediaId: "18000000000000001", publishedAt: "2026-11-29T10:00:00Z" },
    { id: "exp-1", channel: "explainer", title: "Brake", videoId: "v2", url: "https://youtu.be/v2", publishedAt: "2026-11-29T09:00:00Z" },
    { id: "narrative-wealth-invisible-traps", channel: "wealth", title: "Invisible Traps", videoId: "v3", url: "https://youtu.be/v3", publishedAt: "2026-11-29T11:00:00Z" },
    // 6h penceresi dışı ama son 24h içinde -> shorts24h'e girer, pencere toplamına girmez
    { id: "phys-old", channel: "physics", title: "Old", videoId: "v0", url: "https://youtu.be/v0", publishedAt: "2026-11-28T20:00:00Z" },
  ];
  const durations = new Map<string, number>([["v3", 495]]);
  const digest = buildPublishDigest(records, { windowStartMs: windowStart, nowMs: now, durations });
  assert.equal(digest.totalShorts, 2);
  assert.equal(digest.totalReels, 1);
  assert.equal(digest.totalLongs, 1);
  assert.equal(digest.channels.find((c) => c.channel === "physics")?.shorts24h, 2);
  assert.equal(digest.channels.find((c) => c.channel === "bio")?.shorts24h, 0);

  const html = formatPublishDigest(digest);
  assert.match(html, /<b>2<\/b> Shorts • <b>1<\/b> Reels • <b>1<\/b> Uzun Video \(8 dk\) atıldı/);
  assert.match(html, /Invisible Traps.*\[8:15\]/);
  assert.match(html, /Kinetic Lab 2\/2 ✅/);
  assert.match(html, /Bio Mechanics 0\/2 ❌/);
});
