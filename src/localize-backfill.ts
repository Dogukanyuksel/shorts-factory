import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  buildChannelLocalizations,
  buildVideoLocalizations,
  loadI18nCache,
  normalizeCacheKey,
  saveI18nCache,
  YOUTUBE_LOCALIZATION_LANGS,
} from "./i18n-youtube.js";
import { buildYouTubeNetworkFooter, NETWORK_CHANNELS, type NetworkChannelId } from "./network-links.js";
import { YouTubeQuotaError } from "./youtube-quota.js";
import {
  refreshAccessToken,
  updateChannelLocalizations,
  updateVideoLocalizations,
  type YouTubeCredentials,
} from "./youtube.js";

type PublishedEntry = {
  id?: string;
  channel: NetworkChannelId;
  title: string;
  videoId: string;
  url?: string;
  publishedAt?: string;
};

type LocalizedState = {
  channelsLocalizedAt: Partial<Record<NetworkChannelId, string>>;
  videoIds: Record<string, string>;
};

const LOCALIZED_STATE_PATH = resolve("state/localized-videos.json");
const CHANNELS: NetworkChannelId[] = ["physics", "explainer", "wealth", "bio"];

async function loadAllPublishedVideos(): Promise<PublishedEntry[]> {
  const files = [
    "state/published.json",
    "state/published-expansion.json",
    "state/holiday.json",
    "state/namegame.json",
  ];
  const seen = new Set<string>();
  const out: PublishedEntry[] = [];
  for (const rel of files) {
    const abs = resolve(rel);
    if (!existsSync(abs)) continue;
    try {
      const json = JSON.parse(await readFile(abs, "utf8")) as {
        published?: Array<Partial<PublishedEntry>>;
      };
      for (const item of json.published || []) {
        if (!item.videoId || !item.title || !item.channel) continue;
        if (!CHANNELS.includes(item.channel)) continue;
        if (seen.has(item.videoId)) continue;
        seen.add(item.videoId);
        out.push({
          id: item.id,
          channel: item.channel,
          title: item.title,
          videoId: item.videoId,
          url: item.url,
          publishedAt: item.publishedAt,
        });
      }
    } catch (err) {
      console.warn(`[backfill] ${rel} okunamadı:`, err);
    }
  }
  return out;
}

async function loadLocalizedState(): Promise<LocalizedState> {
  try {
    const raw = JSON.parse(await readFile(LOCALIZED_STATE_PATH, "utf8")) as Partial<LocalizedState>;
    return {
      channelsLocalizedAt: raw.channelsLocalizedAt || {},
      videoIds: raw.videoIds || {},
    };
  } catch {
    return { channelsLocalizedAt: {}, videoIds: {} };
  }
}

async function saveLocalizedState(st: LocalizedState): Promise<void> {
  await mkdir(resolve("state"), { recursive: true });
  await writeFile(LOCALIZED_STATE_PATH, `${JSON.stringify(st, null, 2)}\n`, "utf8");
}

function getChannelCreds(channel: NetworkChannelId): YouTubeCredentials | null {
  const isExpansion = channel === "wealth" || channel === "bio";
  const upper = channel.toUpperCase();
  const clientId = (
    process.env[`YOUTUBE_CLIENT_ID_${upper}`] ||
    (isExpansion ? process.env.YOUTUBE_CLIENT_ID_EXPANSION : process.env.YOUTUBE_CLIENT_ID) ||
    ""
  ).trim();
  const clientSecret = (
    process.env[`YOUTUBE_CLIENT_SECRET_${upper}`] ||
    (isExpansion ? process.env.YOUTUBE_CLIENT_SECRET_EXPANSION : process.env.YOUTUBE_CLIENT_SECRET) ||
    ""
  ).trim();
  const refreshToken = (process.env[`YOUTUBE_REFRESH_TOKEN_${upper}`] || "").trim();
  if (!clientId || !clientSecret || !refreshToken) return null;
  return { clientId, clientSecret, refreshToken };
}

function defaultDescriptionFor(entry: PublishedEntry): string {
  const info = NETWORK_CHANNELS[entry.channel];
  return `${entry.title.replace(/#shorts\b/gi, "").trim()} — 3D visual breakdown by ${info.brandName}.\n\n${buildYouTubeNetworkFooter(entry.channel)}`;
}

async function prepareCache(concurrency = 6): Promise<void> {
  const videos = await loadAllPublishedVideos();
  const cache = await loadI18nCache();
  const pending = videos.filter((v) => {
    const hit = cache.videos[v.videoId] || cache.videos[normalizeCacheKey(v.title)];
    return !hit || Object.keys(hit).length < 20;
  });

  console.log(`[backfill] Toplam video: ${videos.length}, çevrilecek: ${pending.length} (${YOUTUBE_LOCALIZATION_LANGS.length} hedef dil)`);
  if (!pending.length) return;

  let done = 0;
  let failed = 0;
  let idx = 0;

  async function worker() {
    while (idx < pending.length) {
      const cur = pending[idx++];
      const isShort = !cur.url?.includes("/watch?v=");
      const loc = await buildVideoLocalizations({
        title: cur.title,
        description: defaultDescriptionFor(cur),
        cacheKey: cur.videoId,
        isShort,
        persistCache: false,
      });
      if (Object.keys(loc).length >= 15) {
        done++;
      } else {
        failed++;
      }
      if ((done + failed) % 10 === 0 || done + failed === pending.length) {
        await saveI18nCache(await loadI18nCache());
        console.log(`[backfill] Önbellek ilerleme: ${done + failed}/${pending.length} (başarılı=${done}, eksik=${failed})`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, pending.length) }, () => worker()));
  await saveI18nCache(await loadI18nCache());
  console.log(`✅ [backfill] Önbellek tamamlandı: ${done} video çevrildi, ${failed} eksik.`);
}

async function localizeChannels(force = false): Promise<void> {
  const state = await loadLocalizedState();
  for (const channel of CHANNELS) {
    if (!force && state.channelsLocalizedAt[channel]) {
      console.log(`[backfill] Kanal zaten yerelleştirilmiş: ${channel} (${state.channelsLocalizedAt[channel]})`);
      continue;
    }
    const creds = getChannelCreds(channel);
    if (!creds) {
      console.warn(`[backfill] ${channel} için YouTube OAuth bilgisi eksik, atlandı.`);
      continue;
    }
    try {
      const token = await refreshAccessToken(creds);
      const { defaultDescription, localizations } = buildChannelLocalizations(channel);
      const channelId = await updateChannelLocalizations(defaultDescription, localizations, token);
      state.channelsLocalizedAt[channel] = new Date().toISOString();
      await saveLocalizedState(state);
      console.log(`✅ [backfill] Kanal güncellendi: ${channel} (${channelId}) → ${Object.keys(localizations).length} dil.`);
    } catch (err) {
      console.warn(`[backfill] ${channel} kanal yerelleştirme uyarısı: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
}

async function localizeExistingVideos(limitPerChannel: number): Promise<void> {
  const videos = await loadAllPublishedVideos();
  const state = await loadLocalizedState();
  const cache = await loadI18nCache();

  for (const channel of CHANNELS) {
    const creds = getChannelCreds(channel);
    if (!creds) {
      console.warn(`[backfill] ${channel} için YouTube OAuth bilgisi eksik, atlandı.`);
      continue;
    }
    const pending = videos.filter((v) => v.channel === channel && !state.videoIds[v.videoId]);
    if (!pending.length) {
      console.log(`✅ [backfill] ${channel}: tüm videolar zaten çok dilli!`);
      continue;
    }
    const batch = pending.slice(0, limitPerChannel);
    console.log(`[backfill] ${channel}: ${batch.length}/${pending.length} video güncelleniyor...`);

    let token = "";
    try {
      token = await refreshAccessToken(creds);
    } catch (err) {
      console.warn(`[backfill] ${channel} token yenilenemedi:`, err);
      continue;
    }

    let okCount = 0;
    for (const v of batch) {
      try {
        const isShort = !v.url?.includes("/watch?v=");
        const cached = cache.videos[v.videoId] || cache.videos[normalizeCacheKey(v.title)];
        const loc =
          cached && Object.keys(cached).length >= 10
            ? cached
            : await buildVideoLocalizations({
                title: v.title,
                description: defaultDescriptionFor(v),
                cacheKey: v.videoId,
                isShort,
                persistCache: true,
              });
        if (!Object.keys(loc).length) {
          console.warn(`[backfill] ${v.videoId} için çeviri yok (cache boş ve GEMINI_API_KEY yok), atlandı.`);
          continue;
        }
        await updateVideoLocalizations(v.videoId, loc, token);
        state.videoIds[v.videoId] = new Date().toISOString();
        okCount++;
        if (okCount % 5 === 0) await saveLocalizedState(state);
      } catch (err) {
        if (err instanceof YouTubeQuotaError) {
          console.warn(`⏸️ [backfill] ${channel} kota sınırına ulaştı (${err.reason}), kalanlar bir sonraki çalışmada devam edecek.`);
          break;
        }
        const msg = err instanceof Error ? err.message : String(err);
        if (/videoNotFound|404/i.test(msg)) {
          state.videoIds[v.videoId] = "not_found";
          console.warn(`[backfill] ${v.videoId} YouTube'da bulunamadı (silinmiş olabilir), işaretlendi.`);
          continue;
        }
        console.warn(`[backfill] ${v.videoId} uyarısı: ${msg.slice(0, 200)}`);
      }
    }
    await saveLocalizedState(state);
    console.log(`🌍 [backfill] ${channel}: ${okCount}/${batch.length} video 28 dile güncellendi.`);
  }
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const limitIdx = process.argv.indexOf("--limit");
  const limit = limitIdx >= 0 ? Math.max(1, Number(process.argv[limitIdx + 1]) || 15) : 15;

  if (args.has("--prepare-cache")) {
    await prepareCache();
    return;
  }
  if (args.has("--channels") || (!args.has("--videos") && !args.has("--prepare-cache"))) {
    await localizeChannels(args.has("--force"));
  }
  if (args.has("--videos") || (!args.has("--channels") && !args.has("--prepare-cache"))) {
    await localizeExistingVideos(limit);
  }
}

main().catch((err) => {
  console.error("[backfill] Kritik hata:", err);
  process.exitCode = 1;
});
