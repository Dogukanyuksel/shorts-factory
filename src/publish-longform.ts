import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { ChannelId as ChannelKind } from "./catalog.js";
import { hoursSinceLastPublish, resolveMinGapHours } from "./devops.js";
import { assertUploadChannel, ChannelMismatchError } from "./channel-guard.js";
import { enqueueDerivedShorts } from "./derive-shorts.js";
import { pickNarrativeLongform } from "./longform-narrative.js";
import { runPolicyGuard } from "./policy-guard.js";
import { runSkillGates } from "./skill-gates.js";
import { runVideoQc } from "./qc.js";
import { renderLongformVideo } from "./render-longform.js";
import { renderNarrativeLongformVideo } from "./render-narrative.js";
import { syncPublishedStateFromRemote } from "./state-sync.js";
import {
  activeBlock,
  formatTrTime,
  loadQuotaState,
  quotaKey,
  recordQuotaBlock,
  resolveYouTubeClient,
  writeLastError,
  writePublishNotice,
  YouTubeQuotaError,
} from "./youtube-quota.js";
import { refreshAccessToken, uploadMultilingualLongformCaptions, uploadVideoToYouTube, uploadYouTubeThumbnail } from "./youtube.js";

interface PublishedRecord {
  id: string;
  channel: ChannelKind;
  title: string;
  videoId: string;
  url: string;
  instagramMediaId?: string;
  publishedAt: string;
}

interface PublishedState {
  published: PublishedRecord[];
  removedVideoIds?: string[];
}

const STATE_PATH = resolve("state", "published.json");

function parseArg(name: string, fallback: string): string {
  const idx = process.argv.indexOf(`--${name}`);
  return idx >= 0 && process.argv[idx + 1] ? process.argv[idx + 1] : fallback;
}

async function loadState(): Promise<PublishedState> {
  if (!existsSync(STATE_PATH)) return { published: [] };
  const raw = await readFile(STATE_PATH, "utf8");
  const parsed = JSON.parse(raw) as PublishedState;
  const removed = new Set(parsed.removedVideoIds ?? []);
  return { ...parsed, published: (parsed.published ?? []).filter((r) => !removed.has(r.videoId)) };
}

async function saveState(state: PublishedState): Promise<void> {
  await mkdir(resolve("state"), { recursive: true });
  await writeFile(STATE_PATH, `${JSON.stringify(state, null, 2)}\n`, "utf8");
}

function resolveRefreshToken(channel: ChannelKind): string {
  const direct = process.env.YOUTUBE_REFRESH_TOKEN?.trim();
  if (direct) return direct;
  return channel === "explainer"
    ? process.env.YOUTUBE_REFRESH_TOKEN_EXPLAINER?.trim() || ""
    : process.env.YOUTUBE_REFRESH_TOKEN_PHYSICS?.trim() || "";
}

/** Aynı kanaldaki son 6 gerçek YouTube Shorts linkini uzun video açıklamasına ekler. */
function buildLinkedShortsSection(state: PublishedState, channel: ChannelKind): string {
  const shorts = state.published
    .filter((r) => r.channel === channel && r.url && r.url.includes("/shorts/"))
    .slice(-6)
    .reverse();

  if (shorts.length === 0) return "";
  const lines = shorts.map((s) => `• ${s.title.replace(/#shorts/gi, "").trim()}: ${s.url}`);
  return `\n\n🔥 Watch the Viral Shorts Versions:\n${lines.join("\n")}`;
}

async function main() {
  const channel = (parseArg("channel", "explainer") === "physics" ? "physics" : "explainer") as ChannelKind;
  const dryRun = process.env.DRY_RUN === "true" || process.argv.includes("--dry-run");
  const privacy = (process.env.YOUTUBE_PRIVACY || parseArg("privacy", "public")) as "public" | "unlisted" | "private";

  // Başka bir run bu arada yayın yaptıysa bölüm numarası ve aralık kontrolü için onu da gör
  syncPublishedStateFromRemote(STATE_PATH);
  const state = await loadState();

  // Yayın aralığı koruması: watchdog yeniden denemesi + cron aynı gün 2 uzun video yayınlamasın
  const minGapHours = resolveMinGapHours();
  const sinceLast = hoursSinceLastPublish(state.published, channel, "longform");
  if (!dryRun && minGapHours > 0 && sinceLast < minGapHours) {
    console.log(
      `[publish-longform] "${channel}" kanalında son uzun video ${sinceLast.toFixed(1)} saat önce yayınlandı (< ${minGapHours} saat). ` +
        "Çift yayını önlemek için atlanıyor (zorlamak için FORCE_PUBLISH=true).",
    );
    return;
  }

  // Kota bloğu: 30 dk render'ı boşa harcamadan atla
  const ytClient = resolveYouTubeClient(channel);
  if (!dryRun && ytClient.clientId) {
    const block = activeBlock(await loadQuotaState(), quotaKey(ytClient.clientId));
    if (block) {
      await writePublishNotice(
        `⏸️ ${channel} uzun video atlandı: YouTube kotası dolu (${block.reason}). Kota ${formatTrTime(block.until)} (TR saati) sonra sıfırlanır.`,
      );
      return;
    }
  }

  // Kanal kilidi: 30 dk render'dan ÖNCE token'ın doğru kanala ait olduğunu doğrula
  if (!dryRun && ytClient.clientId && ytClient.clientSecret && resolveRefreshToken(channel)) {
    try {
      await assertUploadChannel(channel, {
        clientId: ytClient.clientId,
        clientSecret: ytClient.clientSecret,
        refreshToken: resolveRefreshToken(channel),
      });
    } catch (err) {
      if (err instanceof ChannelMismatchError) {
        // Hata değil bilgilendirme: token düzeltilene kadar bu kanal güvenle bekler (gereksiz retry / 🚨 yok)
        await writePublishNotice(`🔒 ${err.message}`);
        return;
      }
      throw err;
    }
  }

  const publishedIds = new Set(state.published.map((r) => r.id));
  const narrativeSpec = pickNarrativeLongform(channel, publishedIds);
  if (!narrativeSpec && process.env.ALLOW_LONGFORM_COMPILATION !== "true") {
    // CLAUDE.md §4.2: uzun video tek konulu 4 perdelik derin anlatım olmalı — ilgisiz Short'ları birleştiren
    // derleme yayınlanmaz. (Ayrıca derleme başlığı şablon olduğundan policy-guard %100 benzerlikle 30 dk render
    // SONRASI engelliyordu: boşa runner dakikası + sahte 🚨 alarmı.)
    await writePublishNotice(
      `⏸️ ${channel} uzun video atlandı: yayınlanmamış 4 perdelik anlatı (narrative) uzun video kalmadı. Yeni bir NARRATIVE_LONGFORM_SPECS bölümü + niches/longform-deep-dive sahnesi ekleyin.`,
    );
    return;
  }

  const prevLongformCount = state.published.filter(
    (r) => r.channel === channel && (r.id.startsWith(`longform-${channel}-`) || r.id.startsWith(`narrative-${channel}-`)),
  ).length;
  const nextEp = prevLongformCount + 1;

  console.log(
    `\n[publish-longform] Kanal=${channel} | Bölüm=#${nextEp} | Mod=${narrativeSpec ? "4-PERDE DERİN ANLATIM" : "DERLEME (YEDEK)"} | Privacy=${privacy}`,
  );
  const rendered = narrativeSpec
    ? await renderNarrativeLongformVideo(narrativeSpec, { fps: 30 })
    : await renderLongformVideo({
        channel,
        episodeNumber: nextEp,
        fps: 30,
        maxChapters: channel === "physics" ? 6 : 8,
      });

  console.log("[qc] 16:9 uzun video kalite kontrolü çalışıyor...");
  const qc = await runVideoQc(rendered.mp4Path, { width: 1920, height: 1080, minSec: 60, maxSec: 4 * 3600 });
  if (!qc.ok) {
    throw new Error(`QC Gate REDDETTİ (yayın durduruldu): ${qc.errors.join(" | ")}`);
  }
  console.log(`✅ [qc] GEÇTİ: ${qc.width}x${qc.height}, ${qc.durationSec.toFixed(1)}s, ${(qc.fileSizeBytes / 1024 / 1024).toFixed(1)} MB`);
  await runSkillGates({ file: rendered.mp4Path, platform: "youtube", title: rendered.title, thumbText: narrativeSpec?.derivedShorts[0]?.hook, hook: narrativeSpec?.beats[0]?.text, label: `longform ${channel}` });

  const shortsLinks = buildLinkedShortsSection(state, channel);
  const fullDescription =
    `${rendered.descriptionBase}${shortsLinks}\n\n` +
    `🔔 Subscribe for a new 16:9 deep dive every single day!\n` +
    `#${rendered.tags.map((t) => t.replace(/\s+/g, "")).join(" #")}`;

  if (dryRun) {
    console.log(`\n[publish-longform] DRY-RUN tamamlandı (YouTube'a yüklenmedi).`);
    console.log(`  MP4: ${rendered.mp4Path}`);
    console.log(`  Başlık: ${rendered.title}`);
    if (narrativeSpec) {
      console.log(`  Türetilecek Vitrin Short Sayısı: ${narrativeSpec.derivedShorts.length}`);
    }
    console.log(`  Açıklama:\n${fullDescription}`);
    return;
  }

  const { clientId, clientSecret } = ytClient;
  const refreshToken = resolveRefreshToken(channel);
  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error(`YouTube API secret'ları eksik (${channel})!`);
  }

  const policy = runPolicyGuard({
    channel,
    title: rendered.title,
    description: fullDescription,
    recentTitles: state.published.slice(-60).map((p) => p.title),
  });
  for (const w of policy.warnings) console.warn(`[policy-guard] ⚠️ ${w}`);
  if (!policy.ok) {
    throw new Error(`[policy-guard] Yayın engellendi: ${policy.errors.join(" | ")}`);
  }

  console.log(`[publish-longform] YouTube'a yükleniyor (${privacy})...`);
  let uploaded: Awaited<ReturnType<typeof uploadVideoToYouTube>>;
  try {
    uploaded = await uploadVideoToYouTube(
      rendered.mp4Path,
      {
        title: rendered.title,
        description: fullDescription,
        tags: rendered.tags,
        categoryId: narrativeSpec?.categoryId ?? "28",
        privacyStatus: privacy,
      },
      { clientId, clientSecret, refreshToken },
    );
  } catch (err) {
    if (err instanceof YouTubeQuotaError) {
      const block = await recordQuotaBlock(quotaKey(clientId), err.reason, channel);
      await writePublishNotice(
        `⏸️ ${channel} uzun video: YouTube kotası doldu (${err.reason}). Yarın yeniden denenecek; kota ${formatTrTime(block.until)} (TR saati) sonra sıfırlanır.`,
      );
      return;
    }
    throw err;
  }

  const watchUrl = `https://www.youtube.com/watch?v=${uploaded.videoId}`;
  console.log(`\n✅ [publish-longform] YOUTUBE 16:9 UZUN VİDEO YAYINLANDI: ${watchUrl}`);

  const thumbPath = "thumbnailPath" in rendered ? rendered.thumbnailPath : "";
  const srtPath = "srtPath" in rendered ? rendered.srtPath : undefined;
  if ((thumbPath && existsSync(thumbPath)) || (srtPath && existsSync(srtPath))) {
    try {
      const tok = await refreshAccessToken({ clientId, clientSecret, refreshToken });
      if (thumbPath && existsSync(thumbPath)) {
        await uploadYouTubeThumbnail(uploaded.videoId, thumbPath, tok);
        console.log(`🖼️ [publish-longform] Özel 1280x720 yüksek-CTR kapak yüklendi!`);
      }
      if (srtPath && existsSync(srtPath)) {
        await uploadMultilingualLongformCaptions(uploaded.videoId, srtPath, tok);
      }
    } catch (thErr) {
      console.warn("[publish-longform] Kapak/altyazı yükleme uyarısı:", thErr);
    }
  }

  state.published.push({
    id: rendered.episodeId,
    channel,
    title: rendered.title,
    videoId: uploaded.videoId,
    url: watchUrl,
    publishedAt: new Date().toISOString(),
  });
  await saveState(state);

  if (narrativeSpec) {
    const added = await enqueueDerivedShorts(narrativeSpec, uploaded.videoId, watchUrl);
    console.log(`🎯 [publish-longform] ${added.length} adet Vitrin Short huni kuyruğuna eklendi (parent=${uploaded.videoId}).`);
  }
}

main().catch(async (err) => {
  console.error("[publish-longform] HATA:", err);
  await writeLastError(err);
  process.exit(1);
});
