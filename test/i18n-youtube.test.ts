import assert from "node:assert/strict";
import test from "node:test";
import {
  buildChannelLocalizations,
  LONGFORM_CAPTION_LANGS,
  normalizeCacheKey,
  sanitizeLocalizations,
  YOUTUBE_LOCALIZATION_LANGS,
} from "../src/i18n-youtube.js";
import { buildYouTubeVideoPayload } from "../src/youtube.js";

test("YOUTUBE_LOCALIZATION_LANGS has 27 distinct target languages (28 total with en)", () => {
  assert.equal(YOUTUBE_LOCALIZATION_LANGS.length, 27);
  assert.equal(new Set(YOUTUBE_LOCALIZATION_LANGS).size, 27);
  assert.ok(!YOUTUBE_LOCALIZATION_LANGS.includes("en" as never));
});

test("buildChannelLocalizations returns all 27 languages for all 4 channels", () => {
  for (const ch of ["physics", "explainer", "wealth", "bio"] as const) {
    const res = buildChannelLocalizations(ch);
    assert.ok(res.defaultTitle.length > 0);
    assert.ok(res.defaultDescription.length > 0);
    assert.equal(Object.keys(res.localizations).length, 27);
    for (const lang of YOUTUBE_LOCALIZATION_LANGS) {
      assert.ok(res.localizations[lang]?.title.length <= 100);
      assert.ok(res.localizations[lang]?.description.length > 10);
    }
  }
});

test("sanitizeLocalizations enforces 100-char title limit and #shorts preservation", () => {
  const longTitle = "A".repeat(130);
  const res = sanitizeLocalizations(
    {
      tr: { title: "Bileşik Faiz Nasıl Çalışır", description: "Kısa açıklama" },
      es: { title: longTitle, description: "" },
      invalid_lang: { title: "Should be ignored", description: "Ignored" },
    },
    "Fallback description",
    true,
  );
  assert.equal(res.tr.title, "Bileşik Faiz Nasıl Çalışır #shorts");
  assert.equal(res.tr.description, "Kısa açıklama");
  assert.equal(res.es.title.length, 100);
  assert.equal(res.es.description, "Fallback description");
  assert.equal(res.invalid_lang, undefined);
});

test("buildYouTubeVideoPayload includes sanitized localizations without breaking snippet", () => {
  const payload = buildYouTubeVideoPayload({
    title: "Test Physics Video #shorts",
    description: "Demo",
    tags: ["physics"],
    categoryId: "28",
    privacyStatus: "public",
    localizations: {
      tr: { title: "Test Fizik Videosu #shorts", description: "Demo TR" },
    },
  });
  assert.equal(payload.snippet.defaultLanguage, "en");
  assert.equal(payload.snippet.defaultAudioLanguage, "en");
  assert.equal(payload.localizations?.tr.title, "Test Fizik Videosu #shorts");
});

test("normalizeCacheKey strips #shorts and normalizes whitespace", () => {
  assert.equal(normalizeCacheKey("  Why Cash Loses Value? #Shorts "), "why cash loses value?");
});

test("LONGFORM_CAPTION_LANGS stays quota-safe (<= 4 languages)", () => {
  assert.ok(LONGFORM_CAPTION_LANGS.length >= 1 && LONGFORM_CAPTION_LANGS.length <= 4);
});
