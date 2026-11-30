import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildMasterDescription,
  buildMasterLocalizations,
  buildShortDescription,
  buildShortPinnedComment,
  HOLIDAY_CHANNELS,
  HOLIDAY_SERIES,
  isHolidaySeasonActive,
  nextPublishSlot,
  resolveHolidayShortsPerDay,
} from "../src/holiday/series.js";
import { renderShortMusic, SAMPLE_RATE, songBeats, SONGS } from "../src/holiday/music.js";
import { synthesizeHolidaySfx } from "../src/holiday/sfx.js";
import {
  findMaster,
  holidayShortsUploadedToday,
  isTriggerComment,
  pendingComments,
  pickNextHolidayShort,
  shortsToHold,
  shortsToRelease,
  resolveHolidayYouTubeCreds,
  type HolidayState,
} from "../src/publish-holiday.js";
import { buildYouTubeVideoPayload } from "../src/youtube.js";
import { runPolicyGuard } from "../src/policy-guard.js";

test("holiday series: 4 kanal × 8 Short, başlık ≤50 karakter, sıfır hashtag, benzersiz id", () => {
  const ids = new Set<string>();
  for (const ch of HOLIDAY_CHANNELS) {
    const sr = HOLIDAY_SERIES[ch];
    assert.equal(sr.shorts.length, 8);
    sr.shorts.forEach((s, i) => {
      assert.equal(s.n, i + 1);
      assert.ok(s.title.length <= 50, `${s.id} başlığı ${s.title.length} karakter`);
      assert.ok(!s.title.includes("#"), `${s.id} başlığında hashtag var`);
      assert.match(s.trigger, /^[A-Z]+$/);
      assert.ok(!ids.has(s.id));
      ids.add(s.id);
    });
    assert.deepEqual(sr.shorts.filter((s) => s.convergence).map((s) => s.n), [5, 8]);
    assert.ok(sr.masterTitle.length <= 100);
  }
});

test("holiday series: aralıklı sıra aynı nesneyi arka arkaya 3 kez yayınlamaz", () => {
  for (const ch of HOLIDAY_CHANNELS) {
    const els = HOLIDAY_SERIES[ch].shorts.map((s) => s.element);
    for (let i = 2; i < els.length; i++) assert.ok(!(els[i] === els[i - 1] && els[i] === els[i - 2]));
  }
});

test("master metadata: bölümler, kamu malı müzik notu ve FR/DE/ES/TR yerelleştirme", () => {
  for (const ch of HOLIDAY_CHANNELS) {
    const sr = HOLIDAY_SERIES[ch];
    const d = buildMasterDescription(sr);
    for (const ts of ["00:00", "15:00", "30:00", "45:00"]) assert.ok(d.includes(ts));
    assert.match(d, /public-domain carols/);
    const loc = buildMasterLocalizations(sr);
    assert.deepEqual(Object.keys(loc).sort(), ["de", "es", "fr", "tr"]);
    for (const l of Object.values(loc)) {
      assert.ok(l.title.length > 10 && l.title.length <= 100, l.title);
      assert.ok(l.description.includes("45:00"));
    }
    const pol = runPolicyGuard({ channel: ch, title: sr.masterTitle, description: d, recentTitles: [] });
    assert.ok(pol.ok, pol.errors.join(" | "));
  }
});

test("short metadata: ana video linki + tek kelimelik tetikleyici, politika kapısından geçer", () => {
  const sr = HOLIDAY_SERIES.wealth;
  const url = "https://www.youtube.com/watch?v=abc";
  for (const sh of sr.shorts) {
    const d = buildShortDescription(sr, sh, url);
    assert.ok(d.includes(url) && d.includes(`"${sh.trigger}"`));
    const pol = runPolicyGuard({ channel: "wealth", title: sh.title, description: d, recentTitles: sr.shorts.filter((x) => x.n < sh.n).map((x) => x.title) });
    assert.ok(pol.ok, `${sh.id}: ${pol.errors.join(" | ")}`);
  }
  assert.ok(buildShortPinnedComment(url).endsWith(url));
});

test("sezon penceresi + HOLIDAY_MODE + günlük kota", () => {
  assert.equal(isHolidaySeasonActive(new Date("2026-12-10T12:00:00Z"), {}), true);
  assert.equal(isHolidaySeasonActive(new Date("2027-01-07T12:00:00Z"), {}), false);
  assert.equal(isHolidaySeasonActive(new Date("2026-12-10T12:00:00Z"), { HOLIDAY_MODE: "off" }), false);
  assert.equal(isHolidaySeasonActive(new Date("2027-03-01T12:00:00Z"), { HOLIDAY_MODE: "on" }), true);
  assert.equal(resolveHolidayShortsPerDay({}), 0);
  assert.equal(resolveHolidayShortsPerDay({ HOLIDAY_SHORTS_PER_DAY: "2" }), 2);
  assert.equal(resolveHolidayShortsPerDay({ HOLIDAY_SHORTS_PER_DAY: "9" }), 0);
});

test("nextPublishSlot: 2 sabit ABD prime-time saati (aynı gün yakalanır), en az 90 dk ileride", () => {
  const sr = HOLIDAY_SERIES.physics;
  const now = new Date("2026-12-01T14:07:00Z");
  const slot = nextPublishSlot(sr, now);
  assert.equal(slot.toISOString(), "2026-12-01T16:47:00.000Z");
  const late = nextPublishSlot(sr, new Date("2026-12-01T16:00:00Z"));
  assert.equal(late.toISOString(), "2026-12-01T21:17:00.000Z");
  const night = nextPublishSlot(sr, new Date("2026-12-01T20:30:00Z"));
  assert.equal(night.toISOString(), "2026-12-02T16:47:00.000Z");
});

test("yayın sırası: master yoksa Short yok, 1→8 sırası, günlük sayaç, bekleyen yorumlar", () => {
  const sr = HOLIDAY_SERIES.bio;
  const st: HolidayState = { published: [] };
  assert.equal(findMaster(st, "bio"), undefined);
  assert.equal(pickNextHolidayShort(sr, st)?.n, 1);
  st.published.push({ id: "holiday-bio-master-1h", channel: "bio", kind: "master", title: "m", videoId: "M", url: "u", publishedAt: "2026-12-01T03:00:00Z" });
  st.published.push({ id: sr.shorts[0].id, channel: "bio", kind: "short", n: 1, title: "t", videoId: "S1", url: "u1", publishedAt: "2026-12-01T14:20:00Z", publishAt: "2026-12-01T16:59:00Z" });
  assert.ok(findMaster(st, "bio"));
  assert.equal(pickNextHolidayShort(sr, st)?.n, 2);
  assert.equal(holidayShortsUploadedToday(st, "bio", new Date("2026-12-01T19:00:00Z")), 1);
  assert.equal(holidayShortsUploadedToday(st, "bio", new Date("2026-12-02T14:00:00Z")), 0);
  assert.equal(pendingComments(st, "bio", new Date("2026-12-01T16:00:00Z")).length, 0);
  assert.equal(pendingComments(st, "bio", new Date("2026-12-01T19:10:00Z")).length, 1);
  for (const s of sr.shorts.slice(1)) st.published.push({ id: s.id, channel: "bio", kind: "short", title: s.title, videoId: s.id, url: "", publishedAt: "2026-12-05T00:00:00Z" });
  assert.equal(pickNextHolidayShort(sr, st), null);
});

test("IG tetikleyici: yalnızca CHRISTMAS kelimesi", () => {
  assert.ok(isTriggerComment("CHRISTMAS"));
  assert.ok(isTriggerComment("christmas please 🎄"));
  assert.ok(!isTriggerComment("christmastree is nice"));
  assert.ok(!isTriggerComment("love it"));
});

test("kimlik bilgileri: wealth/bio expansion projesi, physics ortak/özel proje", () => {
  const env = { YOUTUBE_CLIENT_ID_EXPANSION: "e", YOUTUBE_CLIENT_SECRET_EXPANSION: "es", YOUTUBE_REFRESH_TOKEN_BIO: "rb", YOUTUBE_CLIENT_ID: "c", YOUTUBE_CLIENT_SECRET: "cs", YOUTUBE_REFRESH_TOKEN: "rp" };
  assert.deepEqual(resolveHolidayYouTubeCreds("bio", env), { clientId: "e", clientSecret: "es", refreshToken: "rb" });
  assert.deepEqual(resolveHolidayYouTubeCreds("physics", env), { clientId: "c", clientSecret: "cs", refreshToken: "rp" });
});

test("YouTube payload: preserveText başlığa #shorts eklemez, publishAt private zorlar, yerelleştirme eklenir", () => {
  const p = buildYouTubeVideoPayload({
    title: "Liquid Gold Rises Into a Christmas Tree",
    description: "Lead\n\n#christmas #noel #christmastree",
    tags: ["christmas", "christmas", "noel"],
    categoryId: "27",
    privacyStatus: "public",
    publishAt: "2026-12-01T17:05:00.000Z",
    preserveText: true,
    localizations: { tr: { title: "Başlık", description: "Açıklama" } },
  }) as { snippet: { title: string; description: string; tags: string[] }; status: { privacyStatus: string; publishAt?: string }; localizations?: Record<string, unknown> };
  assert.equal(p.snippet.title, "Liquid Gold Rises Into a Christmas Tree");
  assert.ok(p.snippet.description.includes("#christmas #noel #christmastree"));
  assert.deepEqual(p.snippet.tags, ["christmas", "noel"]);
  assert.equal(p.status.privacyStatus, "private");
  assert.equal(p.status.publishAt, "2026-12-01T17:05:00.000Z");
  assert.ok(p.localizations?.tr);
  const legacy = buildYouTubeVideoPayload({ title: "X #shorts", description: "d #physics", tags: [], categoryId: "28", privacyStatus: "public" }) as { snippet: { title: string; description: string } };
  assert.equal(legacy.snippet.title, "X #shorts");
  assert.ok(!legacy.snippet.description.includes("#physics"));
});

test("kamu malı ilahiler: melodi vuruşları akor vuruşlarıyla birebir eşleşir", () => {
  for (const s of SONGS) {
    const b = songBeats(s);
    assert.equal(b.melody, b.chords, `${s.name}: melodi ${b.melody} ≠ akor ${b.chords}`);
  }
});

test("Short müziği + SFX: doğru uzunluk, sessiz değil, kırpılmamış", () => {
  const [L, R] = renderShortMusic("explainer", 2, 4);
  assert.equal(L.length, 4 * SAMPLE_RATE);
  let peak = 0, energy = 0;
  for (let i = 0; i < L.length; i++) { peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); energy += L[i] * L[i]; }
  assert.ok(energy / L.length > 1e-5, "müzik sessiz");
  assert.ok(peak <= 1.0);
  const types = ["pop", "chime", "crystal", "sparkle", "shimmer", "click", "clink", "drop", "whoosh", "steam"];
  const [sl] = synthesizeHolidaySfx(types.map((type, i) => ({ t: 0.1 + i * 0.35, type, pitchIndex: i })), 4);
  for (let i = 0; i < types.length; i++) {
    const a = Math.floor((0.1 + i * 0.35) * SAMPLE_RATE);
    let e = 0;
    for (let k = a; k < a + 4000; k++) e += Math.abs(sl[k]);
    assert.ok(e > 1, `${types[i]} SFX sessiz`);
  }
});

test("ölü link koruması: ana video yoksa zamanlanmış Short bekletilir, gelince serbest bırakılır", () => {
  const st: HolidayState = { published: [
    { id: "holiday-bio-01-pine", channel: "bio", kind: "short", title: "t", videoId: "S", url: "", publishedAt: "2026-11-30T12:30:00Z", publishAt: "2026-11-30T16:59:00Z" },
  ] };
  const now = new Date("2026-11-30T14:20:00Z");
  assert.equal(shortsToHold(st, "bio", undefined, now).length, 1);
  const master = { id: "m", channel: "bio" as const, kind: "master" as const, title: "m", videoId: "M", url: "u", publishedAt: "x" };
  assert.equal(shortsToHold(st, "bio", master, now).length, 0);
  st.published[0].held = true;
  assert.equal(shortsToHold(st, "bio", undefined, now).length, 0);
  assert.equal(shortsToRelease(st, "bio", master).length, 1);
  assert.equal(shortsToRelease(st, "bio", undefined).length, 0);
});

test("holiday series runs only on physics + explainer (bio/wealth cancelled 2026-11-30)", async () => {
  const { isHolidayChannel } = await import("../src/holiday/series.js");
  assert.equal(isHolidayChannel("physics", {}), true);
  assert.equal(isHolidayChannel("explainer", {}), true);
  assert.equal(isHolidayChannel("bio", {}), false);
  assert.equal(isHolidayChannel("wealth", {}), false);
  assert.equal(isHolidayChannel("bio", { HOLIDAY_CHANNELS: "physics,bio" }), true);
});
