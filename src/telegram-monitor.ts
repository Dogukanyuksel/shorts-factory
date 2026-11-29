import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fetchYouTubeStatistics } from "./analytics.js";
import { loadState } from "./auto-publish.js";
import { fetchWithRetry, isValidInstagramMediaId, resolveMetaToken } from "./devops.js";
import {
  buildPublishDigest,
  classifyRecord,
  fetchYouTubeDurations,
  formatPublishDigest,
  loadAllPublishedRecords,
  resolveWindowStart,
} from "./publish-digest.js";

type NotifiedState = {
  seenCommentKeys: string[];
  lastReportAt?: string;
  /** Son BAŞARIYLA gönderilen yayın özetinin zamanı (pencere başlangıcı) */
  lastDigestAt?: string;
};

const NOTIFIED_PATH = resolve("state", "telegram-notified.json");
const GRAPH_BASE = "https://graph.facebook.com/v21.0";

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function shortTitle(title: string, max = 44): string {
  const clean = title.replace(/#shorts\b/gi, "").trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

/**
 * İzleyicinin İngilizce yorumuna bağlama uygun, tek tıkla kopyalanabilir İngilizce cevap önerisi üretir.
 */
export function suggestReply(comment: string, channel: "physics" | "explainer"): string {
  const low = comment.toLowerCase().trim();
  if (/^[ab]\b[\s)!.:,-]*$/i.test(comment.trim()) || /\bvote\s*[ab]\b|\boption\s*[ab]\b/i.test(low)) {
    return "Vote counted! 🗳️ Make sure you're subscribed so you catch the winner tomorrow! 🔔";
  }
  if (/\bslow\b|\blong\b|\btook a while\b|\btoo fast\b|\bshort\b/i.test(low)) {
    return "Great feedback — we just tightened the pacing on the next ones! What should we build next? ⚡";
  }
  if (/\?/.test(comment) || /\bhow\b|\bwhy\b|\bwhat\b/i.test(low)) {
    return channel === "physics"
      ? "Awesome question! It's 100% custom-coded deterministic physics — what simulation should we test next? ⚡"
      : "Great question! Let us know what everyday machine you want us to break down next! ⚙️";
  }
  if (/\bcool\b|\bsatisfying\b|\blove\b|\bamazing\b|\bawesome\b|\bnice\b|\bfire\b|🔥/i.test(low)) {
    return "Glad you enjoyed it! Drop A or B in the comments to pick tomorrow's video! 🚀";
  }
  return channel === "physics"
    ? "Thanks for watching! Comment which simulation you want to see next ⚡"
    : "Thanks for watching! What machine should we cut open next? ⚙️";
}

async function sendTelegramMessage(
  botToken: string,
  chatId: string,
  html: string,
  button?: { text: string; url: string },
): Promise<void> {
  const payload: Record<string, unknown> = {
    chat_id: chatId,
    text: html.slice(0, 4000),
    parse_mode: "HTML",
    disable_web_page_preview: true,
  };
  if (button?.url) {
    payload.reply_markup = {
      inline_keyboard: [[{ text: button.text, url: button.url }]],
    };
  }
  const res = await fetchWithRetry(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    },
    { retries: 3, timeoutMs: 20_000 },
  );
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Telegram sendMessage hatası (${res.status}): ${text.slice(0, 300)}`);
  }
}

async function loadNotified(): Promise<NotifiedState> {
  if (!existsSync(NOTIFIED_PATH)) return { seenCommentKeys: [] };
  const raw = await readFile(NOTIFIED_PATH, "utf8");
  const parsed = JSON.parse(raw) as Partial<NotifiedState>;
  return {
    seenCommentKeys: Array.isArray(parsed.seenCommentKeys) ? parsed.seenCommentKeys : [],
    lastReportAt: parsed.lastReportAt,
    lastDigestAt: parsed.lastDigestAt,
  };
}

async function saveNotified(s: NotifiedState): Promise<void> {
  await mkdir(dirname(NOTIFIED_PATH), { recursive: true });
  const trimmed: NotifiedState = {
    seenCommentKeys: s.seenCommentKeys.slice(-2000),
    lastReportAt: new Date().toISOString(),
    ...(s.lastDigestAt ? { lastDigestAt: s.lastDigestAt } : {}),
  };
  await writeFile(NOTIFIED_PATH, `${JSON.stringify(trimmed, null, 2)}\n`, "utf8");
}

async function fetchYouTubeCommentDetails(
  videoId: string,
  apiKey: string,
): Promise<Array<{ id: string; author: string; text: string }>> {
  const params = new URLSearchParams({
    part: "snippet",
    videoId,
    maxResults: "25",
    order: "time",
    textFormat: "plainText",
    key: apiKey,
  });
  const res = await fetch(`https://www.googleapis.com/youtube/v3/commentThreads?${params.toString()}`, {
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) return [];
  const json = (await res.json()) as {
    items?: Array<{
      id?: string;
      snippet?: {
        /** Videonun sahibi olan kanal */
        channelId?: string;
        topLevelComment?: {
          snippet?: { authorDisplayName?: string; textDisplay?: string; authorChannelId?: { value?: string } };
        };
      };
    }>;
  };
  return (json.items || [])
    .filter((it) => !isOwnChannelComment(it.snippet?.channelId, it.snippet?.topLevelComment?.snippet?.authorChannelId?.value, it.snippet?.topLevelComment?.snippet?.textDisplay))
    .map((it) => ({
      id: it.id || "",
      author: it.snippet?.topLevelComment?.snippet?.authorDisplayName || "Viewer",
      text: it.snippet?.topLevelComment?.snippet?.textDisplay?.trim() || "",
    }))
    .filter((c) => Boolean(c.id && c.text));
}

/**
 * Kendi kanalımızın yazdığı yorum mu? (ör. her yeni short'a otomatik attığımız ilk anket yorumu)
 * Yazar kanalı = videonun sahibi kanal ise ya da metin bizim anket şablonumuzsa → bildirim/yanıt YOK.
 */
export function isOwnChannelComment(videoChannelId?: string, authorChannelId?: string, text?: string): boolean {
  if (videoChannelId && authorChannelId && videoChannelId === authorChannelId) return true;
  return /^\s*vote next (simulation|episode)/i.test(text || "");
}

async function fetchInstagramMediaInfo(
  mediaId: string,
  accessToken: string,
): Promise<{
  likes: number;
  commentsCount: number;
  permalink: string;
  comments: Array<{ id: string; author: string; text: string }>;
} | null> {
  const url = `${GRAPH_BASE}/${encodeURIComponent(mediaId)}?fields=like_count,comments_count,permalink,comments.limit(25){id,text,username}`;
  const res = await fetchWithRetry(
    url,
    { headers: { Authorization: `Bearer ${accessToken}` } },
    { retries: 2, timeoutMs: 20_000 },
  );
  if (!res.ok) return null;
  const json = (await res.json()) as {
    like_count?: number;
    comments_count?: number;
    permalink?: string;
    comments?: { data?: Array<{ id?: string; text?: string; username?: string }> };
  };
  const comments = (json.comments?.data || [])
    .map((c) => ({
      id: c.id || "",
      author: c.username || "ig_user",
      text: (c.text || "").trim(),
    }))
    .filter((c) => Boolean(c.id && c.text && !c.text.toLowerCase().includes("vote next")));

  return {
    likes: Number(json.like_count || 0),
    commentsCount: Number(json.comments_count || 0),
    permalink: json.permalink || "",
    comments,
  };
}

async function main() {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim() || "";
  const defaultChat = process.env.TELEGRAM_CHAT_ID?.trim() || "";
  const ytChat = process.env.TELEGRAM_CHAT_ID_YOUTUBE?.trim() || defaultChat;
  const igChat = process.env.TELEGRAM_CHAT_ID_INSTAGRAM?.trim() || defaultChat;

  if (!botToken || (!ytChat && !igChat)) {
    console.log("[telegram-monitor] TELEGRAM_BOT_TOKEN veya TELEGRAM_CHAT_ID tanımlı değil, atlanıyor.");
    return;
  }

  const state = await loadState();
  const notified = await loadNotified();
  // Çift rapor koruması: zamanlayıcı + gecikmiş cron aynı dönemde iki kez çalışırsa ikinci rapor gönderilmez
  const minGapH = Number(process.env.MIN_REPORT_GAP_HOURS || 0);
  if (minGapH > 0 && notified.lastReportAt && Date.now() - Date.parse(notified.lastReportAt) < minGapH * 3_600_000) {
    console.log(`[telegram-monitor] Son rapor ${minGapH} saatten yeni, bu çalışma atlanıyor.`);
    return;
  }
  const seen = new Set(notified.seenCommentKeys);
  const ytApiKey = process.env.YOUTUBE_API_KEY?.trim() || "";
  const metaTokenFor = (ch: "physics" | "explainer") => resolveMetaToken(ch);
  const metaToken = metaTokenFor("physics") || metaTokenFor("explainer");
  const sep = "━━━━━━━━━━━━━━━━━━━━";

  let ytBlock = "";
  let igBlock = "";
  const blockErrors: unknown[] = [];

  // ================= 0) YAYIN ÖZETİ — tek bildirim: kaç Shorts / Reels / Uzun Video atıldı =================
  const nowMs = Date.now();
  const allRecords = await loadAllPublishedRecords();
  const windowStartMs = resolveWindowStart(notified.lastDigestAt, nowMs);
  const last24hIds = allRecords
    .filter((r) => Date.parse(r.publishedAt) > nowMs - 86_400_000)
    .map((r) => r.videoId);
  const durations = await fetchYouTubeDurations(last24hIds, ytApiKey);
  const digestBlock = formatPublishDigest(buildPublishDigest(allRecords, { windowStartMs, nowMs, durations }));

  try {
    // ================= 1) YOUTUBE (SHORTS + UZUN VİDEO) =================
    if (ytApiKey && ytChat) {
      try {
        const ytRecs = state.published.filter((r) => Boolean(r.videoId));
        const stats = await fetchYouTubeStatistics(
          ytRecs.map((r) => r.videoId),
          ytApiKey,
        );

        let totalViews = 0;
        let totalLikes = 0;
        let totalComments = 0;
        let physViews = 0;
        let expViews = 0;
        let topTitle = "";
        let topViews = -1;
        let shortCount = 0;
        let longCount = 0;
        let shortViews = 0;
        let longViews = 0;

        // Yorum taramasını en güncel 30 video ile sınırla (kota ve 5 dk timeout koruması)
        const recentYtIds = new Set(ytRecs.slice(-30).map((r) => r.videoId));

        for (const rec of ytRecs) {
          const s = stats.get(rec.videoId) || { views: 0, likes: 0, comments: 0 };
          totalViews += s.views;
          totalLikes += s.likes;
          totalComments += s.comments;
          if (rec.channel === "physics") physViews += s.views;
          else expViews += s.views;
          if (classifyRecord(rec, durations.get(rec.videoId)) === "long") {
            longCount++;
            longViews += s.views;
          } else {
            shortCount++;
            shortViews += s.views;
          }
          if (s.views > topViews) {
            topViews = s.views;
            topTitle = rec.title;
          }

          if (s.comments > 0 && recentYtIds.has(rec.videoId)) {
            const comments = await fetchYouTubeCommentDetails(rec.videoId, ytApiKey);
            for (const c of comments) {
              const key = `yt:${c.id}`;
              if (seen.has(key)) continue;
              const channelLabel = rec.channel === "physics" ? "Kinetic Lab" : "Clear Mechanics";
              const reply = suggestReply(c.text, rec.channel);
              const msg = [
                `💬 <b>YENİ YORUM • ${channelLabel}</b>`,
                `🎬 ${escapeHtml(rec.title)}`,
                `👤 ${escapeHtml(c.author)}`,
                ``,
                `<blockquote>${escapeHtml(c.text)}</blockquote>`,
                ``,
                `📋 <b>Hazır Yanıt:</b>`,
                `<pre>${escapeHtml(reply)}</pre>`,
                `🔗 ${rec.url}`,
              ].join("\n");
              await sendTelegramMessage(botToken, ytChat, msg);
              seen.add(key); // yalnızca başarıyla gönderildiyse "görüldü" say
            }
          }
        }

        ytBlock = [
          `📺 <b>YOUTUBE</b>`,
          `• Toplam: <b>${ytRecs.length}</b> video | İzlenme: <b>${totalViews.toLocaleString("tr-TR")}</b>`,
          `• Shorts: <b>${shortCount}</b> (${shortViews.toLocaleString("tr-TR")} izlenme) • Uzun Video: <b>${longCount}</b> (${longViews.toLocaleString("tr-TR")} izlenme)`,
          `• Etkileşim: <b>${totalLikes.toLocaleString("tr-TR")}</b> beğeni • <b>${totalComments}</b> yorum`,
          `• Kanal Dağılımı: Kinetic Lab (${physViews.toLocaleString("tr-TR")}) • Clear Mechanics (${expViews.toLocaleString("tr-TR")})`,
          topTitle ? `• Lider: ${escapeHtml(topTitle)} (${topViews.toLocaleString("tr-TR")})` : "",
        ]
          .filter(Boolean)
          .join("\n");
      } catch (e) {
        console.error("[telegram-monitor] YOUTUBE bloğu hatası:", e);
        blockErrors.push(e);
        ytBlock = `⚠️ <b>YOUTUBE</b> istatistikleri alınamadı (yayın özeti yine de gönderildi).`;
      }
    }

    // ================= 2) INSTAGRAM REELS =================
    if (metaToken && igChat) {
      try {
        const igRecs = state.published.filter((r) => isValidInstagramMediaId(r.instagramMediaId));
        const recentIgRecs = igRecs.slice(-30);
        let igLikes = 0;
        let igComments = 0;
        let physLikes = 0;
        let expLikes = 0;

        for (const rec of recentIgRecs) {
          if (!rec.instagramMediaId) continue;
          const recToken = metaTokenFor(rec.channel);
          if (!recToken) continue;
          const info = await fetchInstagramMediaInfo(rec.instagramMediaId, recToken);
          if (!info) continue;
          igLikes += info.likes;
          igComments += info.commentsCount;
          if (rec.channel === "physics") physLikes += info.likes;
          else expLikes += info.likes;

          for (const c of info.comments) {
            const key = `ig:${c.id}`;
            if (seen.has(key)) continue;
            const channelLabel = rec.channel === "physics" ? "Kinetic Lab IG" : "Clear Mechanics IG";
            const reply = suggestReply(c.text, rec.channel);
            const msg = [
              `💬 <b>YENİ YORUM • ${channelLabel}</b>`,
              `🎬 ${escapeHtml(rec.title)}`,
              `👤 @${escapeHtml(c.author)}`,
              ``,
              `<blockquote>${escapeHtml(c.text)}</blockquote>`,
              ``,
              `📋 <b>Hazır Yanıt:</b>`,
              `<pre>${escapeHtml(reply)}</pre>`,
              info.permalink ? `🔗 ${info.permalink}` : "",
            ]
              .filter(Boolean)
              .join("\n");
            await sendTelegramMessage(botToken, igChat, msg);
            seen.add(key);
          }
        }

        igBlock = [
          `📸 <b>INSTAGRAM REELS</b>`,
          `• Reels: <b>${igRecs.length}</b> | Etkileşim: <b>${igLikes.toLocaleString("tr-TR")}</b> beğeni • <b>${igComments}</b> yorum`,
          `• Kanal Dağılımı: Kinetic Lab IG (${physLikes}) • Clear Mechanics IG (${expLikes})`,
        ].join("\n");
      } catch (e) {
        console.error("[telegram-monitor] INSTAGRAM bloğu hatası:", e);
        blockErrors.push(e);
        igBlock = `⚠️ <b>INSTAGRAM</b> istatistikleri alınamadı (yayın özeti yine de gönderildi).`;
      }
    }

    // 31 Ocak 2027 YPP Geri Sayım (4.000 saat + 1.000 abone sprint)
    const yppDeadlineMs = Date.parse("2027-01-31T23:59:59Z");
    const daysLeft = Math.max(0, Math.ceil((yppDeadlineMs - Date.now()) / 86_400_000));
    const yppBanner = `⏳ <b>31 Ocak YPP Sprint: ${daysLeft} gün kaldı</b> (Hedef: 1.000 Abone + 4.000 Saat)`;

    // Tek chat varsa birleşik özet, iki ayrı chat varsa ayrı gönder. Yayın özeti her zaman en üstte ve tek mesajda.
    const header = `📊 <b>6 SAATLİK ÖZET RAPOR</b>`;
    if (ytChat && igChat && ytChat === igChat) {
      const combined = [header, yppBanner, sep, digestBlock, sep, ytBlock, ``, igBlock].filter(Boolean).join("\n");
      await sendTelegramMessage(botToken, ytChat, combined);
    } else {
      const digestChat = ytChat || igChat;
      await sendTelegramMessage(
        botToken,
        digestChat,
        [header, yppBanner, sep, digestBlock, ...(ytBlock && digestChat === ytChat ? [sep, ytBlock] : [])].join("\n"),
      );
      if (ytBlock && ytChat && digestChat !== ytChat) {
        await sendTelegramMessage(botToken, ytChat, [header, yppBanner, sep, ytBlock].join("\n"));
      }
      if (igBlock && igChat && igChat !== digestChat) {
        await sendTelegramMessage(botToken, igChat, [header, yppBanner, sep, igBlock].join("\n"));
      }
    }
    notified.lastDigestAt = new Date(nowMs).toISOString();
  } finally {
    // Yarıda hata olsa bile o ana kadar GÖNDERİLMİŞ yorumları kaydet (tekrar bildirim gelmesin)
    notified.seenCommentKeys = [...seen];
    await saveNotified(notified);
  }
  if (blockErrors.length > 0) throw blockErrors[0];
}

const isDirectRun =
  process.argv[1]?.endsWith("telegram-monitor.ts") || process.argv[1]?.endsWith("telegram-monitor.js");
if (isDirectRun) {
  main().catch((e) => {
    console.error("[telegram-monitor] HATA:", e);
    process.exit(1);
  });
}
