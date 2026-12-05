import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { CURATED_PHYSICS_JOBS, EXPLAINER_JOBS, getEngagementKit, pickJobByKey, pickNextJob } from "../src/catalog.js";
import { buildInstagramCaption, tallyABVotes } from "../src/instagram.js";
import { parseFfmpegProbe } from "../src/qc.js";
import { buildYouTubeVideoPayload } from "../src/youtube.js";

test("pickNextJob (physics): ardışık iki video asla aynı simülasyon mekaniğini tekrarlamaz ve tüm sahneler mevcuttur", () => {
  const published = new Set<string>();
  const seenNiches = new Set<string>();
  let prevNiche: string | null = null;

  for (let i = 0; i < CURATED_PHYSICS_JOBS.length; i++) {
    const job = pickNextJob("physics", published);
    assert.ok(job && job.channel === "physics", `Adım ${i} için physics işi üretilmeli`);
    assert.notEqual(job.niche, prevNiche, `Ardışık tekrar tespit edildi: ${job.niche}`);
    assert.ok(job.title.length <= 100, `Başlık 100 karakteri aştı: ${job.title}`);
    assert.ok(job.narration.length >= 30, `Sesli anlatım çok kısa: ${job.id}`);
    const sceneFile = resolve("niches", job.niche, "scene.html");
    assert.ok(existsSync(sceneFile), `Sahne dosyası eksik: ${sceneFile}`);
    seenNiches.add(job.niche);
    published.add(job.id);
    prevNiche = job.niche;
  }
  assert.equal(seenNiches.size, 32, "32 farklı fizik mekaniği rotasyonda olmalı");
  assert.equal(pickNextJob("physics", published), null, "Sonsuz klon üretici varsayılan olarak kapalı olmalı");
});

test("pickNextJob (explainer): 45 bölümü eksiksiz sırayla verir, tüm HTML dosyaları mevcuttur ve sonra null döner", () => {
  assert.equal(EXPLAINER_JOBS.length, 45);
  const published = new Set<string>();
  for (let i = 0; i < EXPLAINER_JOBS.length; i++) {
    const job = pickNextJob("explainer", published);
    assert.ok(job && job.channel === "explainer");
    assert.ok(job.title.length <= 100, `Başlık 100 karakteri aştı: ${job.title}`);
    const epFile = resolve("niches", "how-it-works", "episodes", `${job.episode}.html`);
    assert.ok(existsSync(epFile), `Bölüm dosyası eksik: ${epFile}`);
    published.add(job.id);
  }
  assert.equal(pickNextJob("explainer", published), null);
});

test("buildYouTubeVideoPayload: İngilizce hedefleme ve güvenli başlık kırpma uygular", () => {
  const payload = buildYouTubeVideoPayload({
    title: "A".repeat(140),
    description: "Test explanation",
    tags: ["physics", "shorts"],
    categoryId: "28",
    privacyStatus: "public",
  });
  assert.equal(payload.snippet.title.length, 100);
  assert.equal(payload.snippet.defaultLanguage, "en");
  assert.equal(payload.snippet.defaultAudioLanguage, "en");
  assert.equal(payload.status.selfDeclaredMadeForKids, false);
  assert.equal(payload.status.privacyStatus, "public");
});

test("buildInstagramCaption: #shorts etiketini #reels olarak dönüştürür ve 2200 karakter altında tutar", () => {
  const caption = buildInstagramCaption("How a Jet Engine Works #shorts", "Inside a jet engine.\n#shorts #aviation");
  assert.ok(!caption.includes("#shorts"));
  assert.ok(caption.includes("#reels"));
  assert.ok(caption.length <= 2200);
});

test("getEngagementKit: her video için A/B oylaması, ilk yorum ve seri rozeti üretir", () => {
  const physKit = getEngagementKit(CURATED_PHYSICS_JOBS[0]);
  assert.notEqual(physKit.optionA, physKit.optionB);
  assert.ok(physKit.pollLine.includes("A)") && physKit.pollLine.includes("B)"));
  assert.ok(physKit.enrichedDescription.includes("VOTE NEXT SIMULATION"));

  const expKit = getEngagementKit(EXPLAINER_JOBS[2]);
  assert.equal(expKit.introCta, "EP. 03");
  assert.notEqual(expKit.optionA, expKit.optionB);
  assert.ok(expKit.commentPrompt.includes("VOTE NEXT EPISODE"));
});

test("tallyABVotes & pickJobByKey: yorumlardaki A/B oylarını doğru sayar ve kazananı seçer", () => {
  const tally = tallyABVotes(
    [
      "VOTE NEXT SIMULATION 👇\nA) Marble Drop\nB) Double Pendulum",
      "B",
      "b!",
      "Double Pendulum please",
      "A",
    ],
    "Marble Drop",
    "Double Pendulum",
  );
  assert.equal(tally.votesA, 1);
  assert.equal(tally.votesB, 3);
  assert.equal(tally.winner, "B");

  const picked = pickJobByKey("physics", "double-pendulum", new Set());
  assert.ok(picked && picked.channel === "physics" && picked.niche === "double-pendulum");

  const pickedExp = pickJobByKey("explainer", "jet-engine", new Set());
  assert.ok(pickedExp && pickedExp.channel === "explainer" && pickedExp.episode === "jet-engine");
});

test("parseFfmpegProbe (QC Gate) ve teknik birim doğruluğu kontrolü", () => {
  const sampleStderr = `
    Duration: 00:00:32.04, start: 0.000000, bitrate: 3450 kb/s
    Stream #0:0: Video: h264 (Main), yuv420p, 1080x1920 [SAR 1:1 DAR 9:16], 60 fps
    Stream #0:1: Audio: aac (LC), 48000 Hz, stereo, fltp, 128 kb/s
  `;
  const parsed = parseFfmpegProbe(sampleStderr);
  assert.equal(parsed.width, 1080);
  assert.equal(parsed.height, 1920);
  assert.equal(parsed.hasH264Video, true);
  assert.equal(parsed.hasAacAudio, true);
  assert.ok(parsed.durationSec > 31 && parsed.durationSec < 33);

  // İngilizce metinlerde yanlış "km/s" (saniyede km) birim hatası olmamalı
  for (const j of [...CURATED_PHYSICS_JOBS, ...EXPLAINER_JOBS]) {
    const allText = `${j.title} ${j.description}`;
    assert.ok(!/\b\d+\s*km\/s\b/i.test(allText), `Birim hatası (km/s yerine km/h olmalı): ${j.id}`);
  }
});

test("Tüm fizik videoları anlatımlı olmalı (sessiz Short yasak)", async () => {
  const { pickNextJob, SILENT_NICHES } = await import("../src/catalog.js");
  assert.equal(SILENT_NICHES.size, 0, "SILENT_NICHES boş olmalı — sessiz Short üretilmez");
  const published = new Set<string>();
  let voicedCount = 0;
  for (let i = 0; i < CURATED_PHYSICS_JOBS.length; i++) {
    const job = pickNextJob("physics", published);
    if (!job || job.channel !== "physics") break;
    assert.ok(!job.silent, `${job.id} sessiz olmamalı`);
    assert.ok(job.narration.trim().length >= 30, `${job.id} yeterli seslendirme metnine sahip olmalı`);
    voicedCount++;
    published.add(job.id);
  }
  assert.equal(voicedCount, CURATED_PHYSICS_JOBS.length, `Tüm küratörlü fizik işleri anlatımlı olmalı: ${voicedCount}`);
});

test("sabitlenmiş iş: önce o seçilir, yayınlanınca düşer, policy kapısından geçer", async () => {
  const { pickPinnedJob, PINNED_JOBS } = await import("../src/catalog.js");
  const { runPolicyGuard } = await import("../src/policy-guard.js");
  const first = PINNED_JOBS.find((j) => j.channel === "physics");
  assert.ok(first);
  assert.equal(pickPinnedJob("physics", new Set())?.id, first.id);
  assert.notEqual(pickPinnedJob("physics", new Set([first.id]))?.id, first.id);
  assert.equal(pickPinnedJob("explainer", new Set())?.channel ?? "explainer", "explainer");
  const ids = new Set(PINNED_JOBS.map((j) => j.id));
  assert.equal(ids.size, PINNED_JOBS.length);
  for (const j of PINNED_JOBS) {
    const pol = runPolicyGuard({ channel: j.channel, title: j.title, description: j.description, recentTitles: [] });
    assert.ok(pol.ok, `${j.id}: ${pol.errors.join(" | ")}`);
  }
});

test("tallyABVotes: şık adı / tek harf varyasyonları sayılır, artikel ve sohbet sayılmaz", () => {
  const A = "32 Metronomes Sync";
  const B = "Monty Hall Paradox";
  const cases: Array<[string, "A" | "B" | null]> = [
    ["A", "A"], ["a!", "A"], ["A please", "A"], ["definitely A", "A"], ["A 🔥", "A"], ["AAA", "A"],
    ["I vote A", "A"], ["Option A", "A"], ["32 Metronomes Sync", "A"], ["metronomes", "A"], ["Metronome sync!!", "A"],
    ["B", "B"], ["b pls", "B"], ["monty hall", "B"], ["Monty Hall Paradox please", "B"], ["the paradox one", "B"],
    ["A great video!", null], ["a great video, thanks", null], ["Love it", null], ["Barcode", null],
    ["VOTE NEXT SIMULATION 👇\nA) 32 Metronomes Sync\nB) Monty Hall Paradox", null],
  ];
  for (const [c, want] of cases) assert.equal(tallyABVotes([c], A, B).winner, want, `"${c}"`);
});

test("getEngagementKit + anket bağlamı: şıklar yalnız uygun (yayınlanabilir) işlerden seçilir, yoksa anket yok", () => {
  const job = CURATED_PHYSICS_JOBS[0];
  const allowed = new Set(CURATED_PHYSICS_JOBS.filter((j) => j.id !== job.id).slice(-2).map((j) => j.niche));
  const kit = getEngagementKit(job, {
    publishedIds: new Set([job.id]),
    isEligible: (c) => c.channel === "physics" && allowed.has(c.niche),
  });
  assert.ok(kit.pollLine.length > 0);
  assert.ok(allowed.has(kit.optionAKey as never) && allowed.has(kit.optionBKey as never));
  assert.notEqual(kit.optionAKey, kit.optionBKey);

  const none = getEngagementKit(job, { publishedIds: new Set([job.id]), isEligible: () => false });
  assert.equal(none.pollLine, "");
  assert.ok(!/comment a or b/i.test(none.commentPrompt));

  const ex = EXPLAINER_JOBS[0];
  const exKit = getEngagementKit(ex, { publishedIds: new Set([ex.id]), isEligible: (c) => c.id === EXPLAINER_JOBS[5].id || c.id === EXPLAINER_JOBS[7].id });
  assert.deepEqual([exKit.optionAKey, exKit.optionBKey].sort(), [EXPLAINER_JOBS[5].episode, EXPLAINER_JOBS[7].episode].sort());
});

test("pickJobByKey: klon üretici kapalıyken oylama da klon üretemez", () => {
  const prev = process.env.ALLOW_INFINITE_PHYSICS;
  delete process.env.ALLOW_INFINITE_PHYSICS;
  const niche = CURATED_PHYSICS_JOBS[0].niche;
  const allCurated = new Set(CURATED_PHYSICS_JOBS.filter((j) => j.niche === niche).map((j) => j.id));
  assert.equal(pickJobByKey("physics", niche, allCurated), null);
  if (prev !== undefined) process.env.ALLOW_INFINITE_PHYSICS = prev;
});

test("3D önce, 2D yedek: otomatik yedek açılınca 2D sahnelere izin verilir", async () => {
  const wh = await import("../src/webgl-helper.js");
  const prev = process.env.ALLOW_LEGACY_2D;
  delete process.env.ALLOW_LEGACY_2D;
  assert.equal(wh.isLegacy2DAllowed(), false);
  wh.enableAuto2DFallback();
  assert.equal(wh.isLegacy2DAllowed(), true);
  if (prev !== undefined) process.env.ALLOW_LEGACY_2D = prev;
});
