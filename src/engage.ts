import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { loadState, type PublishedRecord } from "./auto-publish.js";
import { addToInbox, loadInbox, saveInbox, type Inbox } from "./comment-inbox.js";
import { isValidInstagramMediaId, resolveMetaToken } from "./devops.js";
import { fetchInstagramCommentsDetailed, getInstagramUsername, replyToInstagramComment } from "./instagram.js";
import { buildReply, type ReplyChannel } from "./reply-bank.js";
import {
  getMyChannelId,
  listVideoCommentThreads,
  refreshAccessToken,
  replyToYouTubeComment,
  YouTubeScopeError,
} from "./youtube.js";
import {
  activeBlock,
  loadQuotaState,
  quotaKey,
  recordQuotaBlock,
  resolveYouTubeClient,
  writePublishNotice,
  YouTubeQuotaError,
} from "./youtube-quota.js";

/**
 * ORGANİK ETKİLEŞİM MOTORU — yalnızca KENDİ videolarımızdaki yorumlara, platform API'leri üzerinden yanıt verir.
 * Başkalarını takip etme, başka hesaplara yorum atma, sahte etkileşim YOK (platform kurallarına uygun).
 *
 * - YouTube: son 7 günün videoları; kanal başına GÜNLÜK yanıt sınırı (kota koruması: yanıt = 50 birim)
 * - Instagram: son 7 günün Reels'leri; çalışma başına sınır
 * - İnsan temposu: yanıtlar arası 4–10 sn; en çok beğenilen ve en yeni yorumlar önce
 * - Aynı yoruma asla iki kez yanıt yok (state/engagement.json)
 */

const ENGAGE_PATH = resolve("state", "engagement.json");
const LOOKBACK_DAYS = 7;

type EngageState = {
  repliedIds: string[];
  day: string;
  ytReplies: Record<string, number>;
  igReplies: Record<string, number>;
  /** Uyarı bildiriminin en son gönderildiği Pasifik günü (günde en fazla 1 uyarı) */
  noticeDay?: string;
};

function pacificDay(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(now);
}

async function loadEngage(): Promise<EngageState> {
  const empty: EngageState = { repliedIds: [], day: pacificDay(), ytReplies: {}, igReplies: {} };
  if (!existsSync(ENGAGE_PATH)) return empty;
  try {
    const s = JSON.parse(await readFile(ENGAGE_PATH, "utf8")) as Partial<EngageState>;
    const st: EngageState = {
      repliedIds: Array.isArray(s.repliedIds) ? s.repliedIds : [],
      day: s.day || pacificDay(),
      ytReplies: s.ytReplies || {},
      igReplies: s.igReplies || {},
      noticeDay: s.noticeDay,
    };
    // Kota günü (Pasifik) değiştiyse günlük sayaçları sıfırla
    if (st.day !== pacificDay()) {
      st.day = pacificDay();
      st.ytReplies = {};
      st.igReplies = {};
    }
    return st;
  } catch {
    return empty;
  }
}

async function saveEngage(s: EngageState): Promise<void> {
  await mkdir(dirname(ENGAGE_PATH), { recursive: true });
  await writeFile(ENGAGE_PATH, `${JSON.stringify({ ...s, repliedIds: s.repliedIds.slice(-5000) }, null, 2)}\n`, "utf8");
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const humanPause = () => (process.env.ENGAGE_NO_PAUSE === "true" ? Promise.resolve() : sleep(4000 + Math.floor(Math.random() * 6000)));

type EngageChannel = "physics" | "explainer" | "wealth" | "bio";

const CHANNEL_BRANDS: Record<EngageChannel, string> = {
  physics: "Kinetic Lab HQ",
  explainer: "Clear Mechanics",
  wealth: "Wealth Mechanics",
  bio: "Bio Mechanics",
};

const EXPANSION_STATE_PATH = resolve("state", "published-expansion.json");

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function sendCommentToTelegram(channel: EngageChannel, platform: "YouTube" | "Instagram", videoUrl: string, commentText: string): Promise<void> {
  const tgToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const tgChat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!tgToken || !tgChat) return;
  const text =
    `💬 <b>Yeni Yorum (${CHANNEL_BRANDS[channel]} • ${platform})</b>\n` +
    `• Video: ${videoUrl}\n` +
    `• Yorum: ${escapeHtml(commentText.slice(0, 600))}`;
  await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: tgChat, text, parse_mode: "HTML", disable_web_page_preview: true }),
    signal: AbortSignal.timeout(15_000),
  }).catch((err) => console.warn("[engage] Telegram bildirim uyarısı:", err instanceof Error ? err.message : String(err)));
}

async function loadExpansionRecords(): Promise<PublishedRecord[]> {
  if (!existsSync(EXPANSION_STATE_PATH)) return [];
  try {
    const raw = JSON.parse(await readFile(EXPANSION_STATE_PATH, "utf8")) as { published?: PublishedRecord[] };
    return Array.isArray(raw.published) ? raw.published : [];
  } catch {
    return [];
  }
}

function recentRecords(records: PublishedRecord[], channel: EngageChannel): PublishedRecord[] {
  const cutoff = Date.now() - LOOKBACK_DAYS * 86_400_000;
  return records
    .filter((r) => (r.channel as string) === channel && Date.parse(r.publishedAt) >= cutoff)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, 14);
}

function resolveChannelYouTubeCreds(channel: EngageChannel): { clientId: string; clientSecret: string; refreshToken: string } {
  if (channel === "wealth" || channel === "bio") {
    const clientId = (process.env.YOUTUBE_CLIENT_ID_EXPANSION || process.env.YOUTUBE_CLIENT_ID || "").trim();
    const clientSecret = (process.env.YOUTUBE_CLIENT_SECRET_EXPANSION || process.env.YOUTUBE_CLIENT_SECRET || "").trim();
    const refreshToken = (channel === "wealth" ? process.env.YOUTUBE_REFRESH_TOKEN_WEALTH : process.env.YOUTUBE_REFRESH_TOKEN_BIO)?.trim() || "";
    return { clientId, clientSecret, refreshToken };
  }
  const { clientId, clientSecret } = resolveYouTubeClient(channel);
  const refreshToken =
    (channel === "explainer" ? process.env.YOUTUBE_REFRESH_TOKEN_EXPLAINER : process.env.YOUTUBE_REFRESH_TOKEN_PHYSICS)?.trim() || "";
  return { clientId, clientSecret, refreshToken };
}

async function engageYouTube(channel: EngageChannel, records: PublishedRecord[], st: EngageState, dryRun: boolean, inbox: Inbox): Promise<number> {
  const { clientId, clientSecret, refreshToken } = resolveChannelYouTubeCreds(channel);
  if (!clientId || !clientSecret || !refreshToken) return 0;
  if (activeBlock(await loadQuotaState(), quotaKey(clientId))) {
    console.log(`[engage] YouTube ${channel}: kota bloğu aktif, atlanıyor.`);
    return 0;
  }
  const autoReply = process.env.ENGAGE_AUTO_REPLY === "true";
  const dailyCap = Math.max(0, Number(process.env.YT_DAILY_REPLY_CAP || 50));
  let budget = dailyCap - (st.ytReplies[channel] || 0);
  if (budget <= 0) {
    console.log(`[engage] YouTube ${channel}: günlük sınır (${dailyCap}) doldu.`);
    return 0;
  }

  const token = await refreshAccessToken({ clientId, clientSecret, refreshToken });
  const me = await getMyChannelId(token);
  const replied = new Set(st.repliedIds);
  const cutoff = Date.now() - LOOKBACK_DAYS * 86_400_000;

  const candidates: Array<{ id: string; videoId: string; text: string; likes: number; at: number }> = [];
  for (const rec of records.filter((r) => r.videoId)) {
    const threads = await listVideoCommentThreads(rec.videoId, token, 50);
    for (const t of threads) {
      if (!t.text || (me && t.authorChannelId === me)) continue;
      if (/^\s*(vote next (simulation|episode)|👇 watch the full|want to see what happens)/i.test(t.text)) continue;
      if (Date.parse(t.publishedAt) < cutoff) continue;
      // Öğrenme döngüsü: yanıtlanmış olsa da her izleyici yorumu gelen kutusuna (kişisel veri olmadan) yazılır
      addToInbox(inbox, {
        id: `yt:${t.commentId}`,
        platform: "youtube",
        channel,
        videoId: rec.videoId,
        jobId: rec.id,
        title: rec.title,
        text: t.text,
        likes: t.likeCount,
        commentedAt: t.publishedAt,
        seenAt: new Date().toISOString(),
      });
      if (replied.has(`yt:${t.commentId}`)) continue;
      if (me && t.replyAuthorChannelIds.includes(me)) continue;
      candidates.push({ id: t.commentId, videoId: rec.videoId, text: t.text, likes: t.likeCount, at: Date.parse(t.publishedAt) });
    }
  }
  candidates.sort((a, b) => b.likes - a.likes || b.at - a.at);

  let sent = 0;
  for (const c of candidates) {
    if (budget <= 0) break;
    const videoUrl = `https://www.youtube.com/watch?v=${c.videoId}`;
    if (!autoReply) {
      if (dryRun) {
        console.log(`[engage][dry] YT ${channel} → Telegram: "${c.text.slice(0, 60)}" (${videoUrl})`);
      } else {
        await sendCommentToTelegram(channel, "YouTube", videoUrl, c.text);
        console.log(`📩 [engage] YT ${channel} Telegram'a iletildi: "${c.text.slice(0, 50)}"`);
        st.ytReplies[channel] = (st.ytReplies[channel] || 0) + 1;
      }
      st.repliedIds.push(`yt:${c.id}`);
      budget--;
      sent++;
      continue;
    }

    const replyChannel: ReplyChannel = channel === "explainer" ? "explainer" : "physics";
    const reply = buildReply(c.id, c.text, replyChannel);
    if (!reply) {
      st.repliedIds.push(`yt:${c.id}`);
      continue;
    }
    if (dryRun) {
      console.log(`[engage][dry] YT ${channel} ← "${c.text.slice(0, 60)}" → "${reply}"`);
    } else {
      await replyToYouTubeComment(c.id, reply, token);
      console.log(`💬 [engage] YT ${channel}: "${c.text.slice(0, 50)}" → "${reply}"`);
      st.ytReplies[channel] = (st.ytReplies[channel] || 0) + 1;
      await humanPause();
    }
    st.repliedIds.push(`yt:${c.id}`);
    budget--;
    sent++;
  }
  return sent;
}

async function engageInstagram(channel: ReplyChannel, records: PublishedRecord[], st: EngageState, dryRun: boolean, inbox: Inbox): Promise<number> {
  if (process.env.IG_ENGAGE === "false") return 0; // Instagram yanıtları kapalı (yorum izni yok)
  const autoReply = process.env.ENGAGE_AUTO_REPLY === "true";
  const igUserId = (channel === "explainer" ? process.env.IG_USER_ID_EXPLAINER : process.env.IG_USER_ID_PHYSICS)?.trim() || "";
  const accessToken = resolveMetaToken(channel);
  if (!igUserId || !accessToken) return 0;
  const creds = { igUserId, accessToken };
  const me = (await getInstagramUsername(creds)).toLowerCase();
  const replied = new Set(st.repliedIds);
  const runCap = Math.max(0, Number(process.env.IG_RUN_REPLY_CAP || 25));
  const cutoff = Date.now() - LOOKBACK_DAYS * 86_400_000;

  let sent = 0;
  for (const rec of records.filter((r) => isValidInstagramMediaId(r.instagramMediaId))) {
    if (sent >= runCap) break;
    const comments = await fetchInstagramCommentsDetailed(rec.instagramMediaId!, creds, 50);
    for (const c of comments) {
      if (sent >= runCap) break;
      if (replied.has(`ig:${c.id}`)) continue;
      if (c.username.toLowerCase() === me || c.replyUsernames.some((u) => u.toLowerCase() === me)) continue;
      if (c.timestamp && Date.parse(c.timestamp) < cutoff) continue;
      if (/vote next/i.test(c.text)) continue;
      addToInbox(inbox, {
        id: `ig:${c.id}`,
        platform: "instagram",
        channel,
        videoId: rec.videoId,
        jobId: rec.id,
        title: rec.title,
        text: c.text,
        likes: 0,
        commentedAt: c.timestamp || new Date().toISOString(),
        seenAt: new Date().toISOString(),
      });
      st.repliedIds.push(`ig:${c.id}`);
      if (!autoReply) {
        if (!dryRun) {
          await sendCommentToTelegram(channel, "Instagram", `https://instagram.com/${me}`, `@${c.username}: ${c.text}`);
        }
        sent++;
        continue;
      }
      const reply = buildReply(c.id, c.text, channel);
      if (!reply) continue;
      if (dryRun) {
        console.log(`[engage][dry] IG ${channel} ← @${c.username}: "${c.text.slice(0, 60)}" → "${reply}"`);
      } else {
        await replyToInstagramComment(c.id, `@${c.username} ${reply}`, creds);
        console.log(`💬 [engage] IG ${channel}: @${c.username} "${c.text.slice(0, 50)}" → "${reply}"`);
        st.igReplies[channel] = (st.igReplies[channel] || 0) + 1;
        await humanPause();
      }
      sent++;
    }
  }
  return sent;
}

async function main() {
  const dryRun = process.env.DRY_RUN === "true" || process.argv.includes("--dry-run");
  const state = await loadState();
  const expansionRecs = await loadExpansionRecords();
  const allRecords = [...state.published, ...expansionRecs];
  const st = await loadEngage();
  const inbox = await loadInbox();
  const inboxBefore = inbox.entries.length;
  const problems: string[] = [];
  const totals: string[] = [];

  try {
    for (const channel of ["physics", "explainer", "wealth", "bio"] as const) {
      const recs = recentRecords(allRecords, channel);
      try {
        const n = await engageYouTube(channel, recs, st, dryRun, inbox);
        totals.push(`YT ${channel}: ${n}`);
      } catch (err) {
        if (err instanceof YouTubeQuotaError) {
          const { clientId } = resolveChannelYouTubeCreds(channel);
          if (clientId) await recordQuotaBlock(quotaKey(clientId), err.reason, channel);
          problems.push(`YouTube ${channel}: kota doldu, yorum bildirimi yarın devam edecek.`);
        } else if (err instanceof YouTubeScopeError) {
          problems.push(`YouTube ${channel}: yorum okuma izni yok.`);
        } else {
          problems.push(`YouTube ${channel}: ${err instanceof Error ? err.message.slice(0, 160) : String(err)}`);
        }
      }
      if (channel === "physics" || channel === "explainer") {
        try {
          const n = await engageInstagram(channel, recs, st, dryRun, inbox);
          totals.push(`IG ${channel}: ${n}`);
        } catch (err) {
          problems.push(`Instagram ${channel}: ${err instanceof Error ? err.message.slice(0, 160) : String(err)}`);
        }
      }
    }
  } finally {
    if (!dryRun) {
      await saveEngage(st);
      await saveInbox(inbox);
    }
  }
  console.log(`📥 [engage] Yorum gelen kutusu: +${inbox.entries.length - inboxBefore} yeni (toplam ${inbox.entries.length})`);

  console.log(`✅ [engage] İletilen yorumlar → ${totals.join(" · ")}`);
  if (problems.length) {
    for (const p of problems) console.warn(`[engage] ⚠️ ${p}`);
    if (st.noticeDay !== st.day) {
      st.noticeDay = st.day;
      if (!dryRun) await saveEngage(st);
      await writePublishNotice(`Yorum bildirim uyarıları:\n• ${problems.join("\n• ")}`);
    }
  }
}

const isDirectRun = process.argv[1]?.endsWith("engage.ts") || process.argv[1]?.endsWith("engage.js");
if (isDirectRun) {
  main().catch((e) => {
    console.error("[engage] HATA:", e);
    process.exit(1);
  });
}
