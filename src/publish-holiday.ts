/**
 * Y-LABS Holiday 3D Series publisher (docs/Y-LABS-HOLIDAY-SERIES.md).
 *
 *   Slot (from each channel's Shorts workflow, BEFORE the regular pipeline):
 *     tsx src/publish-holiday.ts --channel physics --kind short
 *     → writes handled=true|false to $GITHUB_OUTPUT. false = regular content runs this slot.
 *   Master (from holiday-master.yml after the 4 segments are stitched):
 *     tsx src/publish-holiday.ts --channel physics --kind master
 *
 * Rules enforced here:
 *  1. 1-Hour Master FIRST — no holiday Short is uploaded before the channel's master is live.
 *  2. Interleaved order 1→8 (Tree → Santa → Ornaments → Reindeer → Union → Globe → Inside → Dance).
 *  3. Shorts are never published immediately: uploaded private + publishAt = channel's fixed US prime-time slot.
 *  4. Pinned-comment text (master link) is posted once the Short is live (next slot run).
 *  5. IG Reels: 1080×1920 30fps + "Comment CHRISTMAS" caption; keyword comments get the master link as a reply.
 */
import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { EXPANSION_CHANNEL_META } from "./catalog-expansion.js";
import { assertUploadChannel, ChannelMismatchError } from "./channel-guard.js";
import { resolveMetaToken } from "./devops.js";
import { renderHolidayShort, holidayDir, renderMasterThumbnail } from "./holiday/render.js";
import {
  buildIgTriggerReply,
  buildInstagramHolidayCaption,
  buildMasterDescription,
  buildMasterLocalizations,
  buildShortDescription,
  buildShortPinnedComment,
  getHolidaySeries,
  IG_COMMENT_TRIGGER,
  isHolidayChannel,
  isHolidaySeasonActive,
  MASTER_SECONDS,
  MASTER_TAGS,
  nextPublishSlot,
  resolveHolidayShortsPerDay,
  SHORTS_TAGS,
  type HolidayChannelId,
  type HolidaySeries,
  type HolidayShort,
} from "./holiday/series.js";
import { fetchInstagramCommentsDetailed, replyToInstagramComment, uploadReelToInstagram, type InstagramCredentials } from "./instagram.js";
import { buildYouTubeNetworkFooter } from "./network-links.js";
import { runPolicyGuard } from "./policy-guard.js";
import { runVideoQc } from "./qc.js";
import { syncPublishedStateFromRemote } from "./state-sync.js";
import {
  addVideoToPlaylist,
  ensureYouTubePlaylist,
  getMyChannel,
  postYouTubeTopLevelComment,
  refreshAccessToken,
  uploadVideoToYouTube,
  uploadYouTubeThumbnail,
  getLongUploadsStatus,
  waitForAcceptance,
  updateVideoSnippetStatus,
  YouTubeScopeError,
  type PrivacyStatus,
  type YouTubeCredentials,
} from "./youtube.js";
import { activeBlock, formatTrTime, loadQuotaState, quotaKey, recordQuotaBlock, writeLastError, writePublishNotice, YouTubeQuotaError } from "./youtube-quota.js";

export const HOLIDAY_STATE_PATH = resolve("state", "holiday.json");

export interface HolidayRecord {
  id: string;
  channel: HolidayChannelId;
  kind: "master" | "short";
  n?: number;
  title: string;
  videoId: string;
  url: string;
  /** upload time */
  publishedAt: string;
  /** scheduled go-live (Shorts) */
  publishAt?: string;
  commentId?: string;
  instagramMediaId?: string;
  igRepliedCommentIds?: string[];
  [k: string]: unknown;
}
export interface HolidayState {
  published: HolidayRecord[];
  removedVideoIds?: string[];
}

export async function loadHolidayState(path = HOLIDAY_STATE_PATH): Promise<HolidayState> {
  if (!existsSync(path)) return { published: [] };
  const parsed = JSON.parse(await readFile(path, "utf8")) as Partial<HolidayState>;
  const removed = new Set(parsed.removedVideoIds ?? []);
  return { published: (parsed.published ?? []).filter((r) => !removed.has(r.videoId)), ...(removed.size ? { removedVideoIds: [...removed] } : {}) };
}
export async function saveHolidayState(st: HolidayState, path = HOLIDAY_STATE_PATH): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${JSON.stringify(st, null, 2)}\n`, "utf8");
}

export function findMaster(st: HolidayState, channel: HolidayChannelId): HolidayRecord | undefined {
  return st.published.find((r) => r.channel === channel && r.kind === "master" && r.videoId);
}

/** Next Short in interleaved order (1→8) not yet uploaded, or null when the series is complete. */
export function pickNextHolidayShort(sr: HolidaySeries, st: HolidayState): HolidayShort | null {
  const done = new Set(st.published.filter((r) => r.channel === sr.channel && r.kind === "short").map((r) => r.id));
  return sr.shorts.find((s) => !done.has(s.id)) ?? null;
}

export function holidayShortsUploadedToday(st: HolidayState, channel: HolidayChannelId, now: Date = new Date()): number {
  const day = now.toISOString().slice(0, 10);
  return st.published.filter((r) => r.channel === channel && r.kind === "short" && r.publishedAt.slice(0, 10) === day).length;
}

/** Shorts that are live (publishAt passed) but still miss the master-link comment. */
export function pendingComments(st: HolidayState, channel: HolidayChannelId, now: Date = new Date()): HolidayRecord[] {
  return st.published.filter(
    (r) => r.channel === channel && r.kind === "short" && !r.commentId && (!r.publishAt || Date.parse(r.publishAt) <= now.getTime()),
  );
}

export function isTriggerComment(text: string): boolean {
  return new RegExp(`(^|[^a-z])${IG_COMMENT_TRIGGER.toLowerCase()}([^a-z]|$)`).test(text.toLowerCase());
}

/* ------------------------------------------------------------------ */
/* Credentials & guards                                                 */
/* ------------------------------------------------------------------ */
export function resolveHolidayYouTubeCreds(channel: HolidayChannelId, env: NodeJS.ProcessEnv = process.env): YouTubeCredentials {
  const up = channel.toUpperCase();
  const pick = (...keys: string[]) => keys.map((k) => env[k]?.trim()).find(Boolean) || "";
  if (channel === "physics" || channel === "explainer") {
    return {
      clientId: pick(`YOUTUBE_CLIENT_ID_${up}`, "YOUTUBE_CLIENT_ID"),
      clientSecret: pick(`YOUTUBE_CLIENT_SECRET_${up}`, "YOUTUBE_CLIENT_SECRET"),
      refreshToken: pick("YOUTUBE_REFRESH_TOKEN", `YOUTUBE_REFRESH_TOKEN_${up}`),
    };
  }
  return {
    clientId: pick(`YOUTUBE_CLIENT_ID_${up}`, "YOUTUBE_CLIENT_ID_EXPANSION"),
    clientSecret: pick(`YOUTUBE_CLIENT_SECRET_${up}`, "YOUTUBE_CLIENT_SECRET_EXPANSION"),
    refreshToken: pick(`YOUTUBE_REFRESH_TOKEN_${up}`),
  };
}
function resolveIgCreds(channel: HolidayChannelId): InstagramCredentials | null {
  const igUserId = process.env.IG_USER_ID?.trim() || process.env[`IG_USER_ID_${channel.toUpperCase()}`]?.trim() || "";
  const accessToken = resolveMetaToken(channel);
  return igUserId && accessToken ? { igUserId, accessToken } : null;
}
async function assertChannelLock(channel: HolidayChannelId, creds: YouTubeCredentials): Promise<void> {
  if (channel === "physics" || channel === "explainer") {
    await assertUploadChannel(channel, creds);
    return;
  }
  const token = await refreshAccessToken(creds);
  const me = await getMyChannel(token);
  const needle = EXPANSION_CHANNEL_META[channel].guardNeedle;
  if (!me.title.toLowerCase().includes(needle)) {
    throw new ChannelMismatchError(channel, me.title || "(bilinmiyor)", needle);
  }
  console.log(`🔒 [kanal-kilidi] Doğrulandı: ${channel} → "${me.title}"`);
}

async function setOutput(handled: boolean): Promise<void> {
  const out = process.env.GITHUB_OUTPUT;
  if (out) await appendFile(out, `handled=${handled}\n`);
  console.log(`[holiday] handled=${handled}`);
}
async function telegram(html: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chat) return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: html, parse_mode: "HTML", disable_web_page_preview: true }),
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    // bildirim hatası yayını etkilemez
  }
}
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Mirrors holiday uploads into the channel's regular state file so digest/analytics/engage/gap guards see them. */
async function mirrorToChannelState(rec: HolidayRecord): Promise<void> {
  const file = rec.channel === "physics" || rec.channel === "explainer" ? "published.json" : "published-expansion.json";
  const path = resolve("state", file);
  const parsed = existsSync(path) ? (JSON.parse(await readFile(path, "utf8")) as { published?: Array<Record<string, unknown>>; removedVideoIds?: string[] }) : {};
  const list = parsed.published ?? [];
  const entry: Record<string, unknown> = { id: rec.id, channel: rec.channel, title: rec.title, videoId: rec.videoId, url: rec.url, publishedAt: rec.publishedAt };
  if (rec.instagramMediaId) entry.instagramMediaId = rec.instagramMediaId;
  const i = list.findIndex((r) => r.id === rec.id);
  if (i >= 0) list[i] = { ...list[i], ...entry };
  else list.push(entry);
  await writeFile(path, `${JSON.stringify({ ...parsed, published: list }, null, 2)}\n`, "utf8");
}

/* ------------------------------------------------------------------ */
/* Housekeeping run on every slot                                       */
/* ------------------------------------------------------------------ */
async function postPendingComments(channel: HolidayChannelId, st: HolidayState, master: HolidayRecord, creds: YouTubeCredentials, dryRun: boolean): Promise<void> {
  const pend = pendingComments(st, channel);
  if (!pend.length || dryRun || !creds.refreshToken) return;
  try {
    const token = await refreshAccessToken(creds);
    for (const r of pend) {
      r.commentId = await postYouTubeTopLevelComment(r.videoId, buildShortPinnedComment(master.url), token);
      console.log(`💬 [holiday] Ana video yorumu atıldı: ${r.id} → ${r.commentId}`);
      await saveHolidayState(st);
    }
  } catch (err) {
    console.warn("[holiday] Yorum atılamadı (yayın etkilenmez):", err instanceof YouTubeScopeError ? "token'da yorum izni yok" : err instanceof Error ? err.message : err);
  }
}

async function answerIgTriggers(sr: HolidaySeries, st: HolidayState, master: HolidayRecord, ig: InstagramCredentials | null, dryRun: boolean): Promise<void> {
  if (!ig || dryRun) return;
  const cutoff = Date.now() - 21 * 86_400_000;
  const recs = st.published.filter((r) => r.channel === sr.channel && r.kind === "short" && r.instagramMediaId && Date.parse(r.publishedAt) > cutoff);
  let budget = 15;
  for (const r of recs) {
    if (budget <= 0) break;
    try {
      const comments = await fetchInstagramCommentsDetailed(r.instagramMediaId!, ig, 50);
      const replied = new Set(r.igRepliedCommentIds ?? []);
      for (const c of comments) {
        if (budget <= 0) break;
        if (replied.has(c.id) || !isTriggerComment(c.text)) continue;
        await replyToInstagramComment(c.id, buildIgTriggerReply(sr, master.url), ig);
        replied.add(c.id);
        budget--;
        await new Promise((ok) => setTimeout(ok, 3500));
      }
      r.igRepliedCommentIds = [...replied].slice(-500);
      await saveHolidayState(st);
    } catch (err) {
      console.warn(`[holiday] IG "${IG_COMMENT_TRIGGER}" yanıtları atlanıyor (${r.id}):`, err instanceof Error ? err.message.slice(0, 200) : err);
    }
  }
}

/**
 * Self-healing: a scheduled holiday Short whose master is gone (e.g. YouTube rejected it) is held private
 * (schedule removed) so it never goes live with a dead link; once the master is live again the Short is
 * re-described with the new master URL and re-scheduled to the channel's next prime-time slot.
 */
export function shortsToHold(st: HolidayState, channel: HolidayChannelId, master: HolidayRecord | undefined, now = new Date()): HolidayRecord[] {
  if (master) return [];
  return st.published.filter((r) => r.channel === channel && r.kind === "short" && !r.held && r.publishAt && Date.parse(r.publishAt) > now.getTime());
}
export function shortsToRelease(st: HolidayState, channel: HolidayChannelId, master: HolidayRecord | undefined): HolidayRecord[] {
  if (!master) return [];
  return st.published.filter((r) => r.channel === channel && r.kind === "short" && r.held === true);
}
async function holdOrReleaseShorts(sr: HolidaySeries, st: HolidayState, master: HolidayRecord | undefined, creds: YouTubeCredentials): Promise<void> {
  const hold = shortsToHold(st, sr.channel, master);
  const release = shortsToRelease(st, sr.channel, master);
  if ((!hold.length && !release.length) || !creds.refreshToken) return;
  try {
    const token = await refreshAccessToken(creds);
    for (const r of [...hold, ...release]) {
      const sh = sr.shorts.find((x) => x.id === r.id);
      if (!sh) continue;
      const releasing = Boolean(master);
      const publishAt = releasing ? nextPublishSlot(sr).toISOString() : undefined;
      const description = `${buildShortDescription(sr, sh, master?.url ?? "")}\n\n${buildYouTubeNetworkFooter(sr.channel)}`;
      await updateVideoSnippetStatus(r.videoId, { title: sh.title, description: releasing ? description : sh.lead, tags: [...SHORTS_TAGS, sh.element.toLowerCase()], categoryId: sr.categoryId, publishAt }, token);
      r.held = !releasing;
      if (releasing) { r.publishAt = publishAt; delete r.commentId; } else { delete r.publishAt; }
      await saveHolidayState(st);
      console.log(`[holiday] ${r.id}: ${releasing ? `ana video yayında → yeniden zamanlandı (${publishAt})` : "ana video yok → yayın planı durduruldu, özelde bekletiliyor"}`);
      await telegram(`🎄 ${esc(sr.brandName)} ${esc(r.id)}: ${releasing ? `yeniden zamanlandı → ${esc(formatTrTime(publishAt!))} (TR)` : "1 saatlik ana video reddedildiği için Short özelde bekletiliyor (ölü link yayınlanmaz)."}`);
    }
  } catch (err) {
    console.warn("[holiday] Short bekletme/yeniden zamanlama uyarısı:", err instanceof Error ? err.message : err);
  }
}

/* ------------------------------------------------------------------ */
/* Short slot                                                           */
/* ------------------------------------------------------------------ */
async function runShortSlot(sr: HolidaySeries, dryRun: boolean, privacy: PrivacyStatus): Promise<boolean> {
  const channel = sr.channel;
  if (!isHolidaySeasonActive()) {
    console.log("[holiday] Sezon penceresi dışında — normal içerik.");
    return false;
  }
  if (!isHolidayChannel(channel)) {
    console.log(`[holiday] ${sr.brandName} tatil serisinde değil (HOLIDAY_CHANNELS) — standart içerik.`);
    return false;
  }
  syncPublishedStateFromRemote(HOLIDAY_STATE_PATH);
  const st = await loadHolidayState();
  const master = findMaster(st, channel);
  const creds = resolveHolidayYouTubeCreds(channel);
  const ig = resolveIgCreds(channel);
  if (!dryRun) await holdOrReleaseShorts(sr, st, master, creds);
  if (!master) {
    console.log(`[holiday] ${sr.brandName}: 1 saatlik ana video henüz yayında değil — kural gereği tatil Short'u yüklenmez, normal içerik devam.`);
    return false;
  }
  await postPendingComments(channel, st, master, creds, dryRun);
  await answerIgTriggers(sr, st, master, ig, dryRun);

  const perDay = resolveHolidayShortsPerDay();
  if (perDay === 0) {
    console.log("[holiday] Tatil serisi yalnızca uzun videoda (HOLIDAY_SHORTS_PER_DAY=0) — Short slotu isim oyunu/normal içeriğe bırakılıyor.");
    return false;
  }
  if (!dryRun && holidayShortsUploadedToday(st, channel) >= perDay) {
    console.log(`[holiday] Bugünün tatil Short kotası (${perDay}) dolu — bu slot normal içerik.`);
    return false;
  }
  const sh = pickNextHolidayShort(sr, st);
  if (!sh) {
    console.log(`[holiday] ${sr.brandName}: 8 Short'luk seri tamamlandı — normal içerik.`);
    return false;
  }

  if (!dryRun) {
    if (!creds.clientId || !creds.clientSecret || !creds.refreshToken) {
      console.log(`[holiday] ${channel}: YouTube kimlik bilgileri eksik — normal akışa bırakılıyor.`);
      return false;
    }
    const block = activeBlock(await loadQuotaState(), quotaKey(creds.clientId));
    if (block) {
      await writePublishNotice(`⏸️ ${channel} tatil Short'u atlandı: YouTube kotası dolu (${block.reason}). ${formatTrTime(block.until)} sonra devam.`);
      return true;
    }
    try {
      await assertChannelLock(channel, creds);
    } catch (err) {
      if (err instanceof ChannelMismatchError) {
        await writePublishNotice(`🔒 ${err.message}`);
        return true;
      }
      throw err;
    }
  }

  const recentTitles = st.published.filter((r) => r.channel === channel).map((r) => r.title);
  const policy = runPolicyGuard({ channel, title: sh.title, description: buildShortDescription(sr, sh, master.url), recentTitles });
  for (const w of policy.warnings) console.warn(`[policy-guard] ⚠️ ${w}`);
  if (!policy.ok) throw new Error(`[policy-guard] Tatil Short'u engellendi (${sh.id}): ${policy.errors.join(" | ")}`);

  const r = await renderHolidayShort(channel, sh.n);
  const qc = await runVideoQc(r.ytPath);
  if (!qc.ok) throw new Error(`QC Gate REDDETTİ (${sh.id}): ${qc.errors.join(" | ")}`);
  console.log(`✅ [qc] ${qc.width}x${qc.height}, ${qc.durationSec.toFixed(1)}s, ${(qc.fileSizeBytes / 1048576).toFixed(1)} MB`);

  const publishAt = privacy === "public" && process.env.HOLIDAY_PUBLISH_NOW !== "true" ? nextPublishSlot(sr).toISOString() : undefined;
  if (dryRun) {
    console.log(`[holiday] DRY-RUN: ${r.ytPath}\n  Başlık: ${sh.title}\n  Yayın: ${publishAt ?? privacy}\n  Açıklama:\n${buildShortDescription(sr, sh, master.url)}`);
    return true;
  }

  let up: { videoId: string; url: string };
  try {
    up = await uploadVideoToYouTube(
      r.ytPath,
      {
        title: sh.title,
        description: `${buildShortDescription(sr, sh, master.url)}\n\n${buildYouTubeNetworkFooter(channel)}`,
        tags: [...SHORTS_TAGS, sh.element.toLowerCase()],
        categoryId: sr.categoryId,
        privacyStatus: privacy,
        publishAt,
        preserveText: true,
      },
      creds,
    );
  } catch (err) {
    if (err instanceof YouTubeQuotaError) {
      const b = await recordQuotaBlock(quotaKey(creds.clientId), err.reason, channel);
      await writePublishNotice(`⏸️ ${channel} tatil Short'u kotaya takıldı (${err.reason}); ${formatTrTime(b.until)} sonra yeniden denenecek.`);
      return true;
    }
    throw err;
  }
  const rec: HolidayRecord = {
    id: sh.id, channel, kind: "short", n: sh.n, title: sh.title, videoId: up.videoId, url: `https://youtube.com/shorts/${up.videoId}`,
    publishedAt: new Date().toISOString(), ...(publishAt ? { publishAt } : {}),
  };
  st.published.push(rec);
  await saveHolidayState(st);
  await mirrorToChannelState(rec);
  console.log(`✅ [holiday] YÜKLENDİ: ${rec.url} (${publishAt ? `yayın ${publishAt}` : privacy})`);

  try {
    const token = await refreshAccessToken(creds);
    const pl = await ensureYouTubePlaylist(`Christmas 3D Series | ${sr.brandName}`, `${sr.brandName} Holiday 3D Series — 8 Shorts + the 1-Hour Zero-Text 3D Ambience.`, token);
    if (pl) {
      await addVideoToPlaylist(pl, master.videoId, token).catch(() => {});
      await addVideoToPlaylist(pl, up.videoId, token);
    }
    if (!publishAt) {
      rec.commentId = await postYouTubeTopLevelComment(up.videoId, buildShortPinnedComment(master.url), token);
      await saveHolidayState(st);
    }
  } catch (err) {
    console.warn("[holiday] Oynatma listesi/yorum uyarısı (yayın başarılı):", err instanceof Error ? err.message : err);
  }

  if (ig) {
    try {
      const igRes = await uploadReelToInstagram(r.igPath, buildInstagramHolidayCaption(sr, sh), ig);
      rec.instagramMediaId = igRes.mediaId;
      await saveHolidayState(st);
      await mirrorToChannelState(rec);
      console.log(`✅ [holiday] INSTAGRAM REELS: ${igRes.mediaId}`);
    } catch (err) {
      console.error("[holiday] Instagram uyarısı (YouTube başarılı):", err instanceof Error ? err.message : err);
    }
  }

  // Related Video API ile ayarlanamaz → tek tık Studio linkiyle manuel adım (spec §6A.3: her Short ana videoya bağlanmalı)
  await telegram(
    `🎄 <b>${esc(sr.brandName)} — Tatil Short ${sh.n}/8 yüklendi</b>\n` +
      `• ${esc(sh.title)}\n• Yayın: ${publishAt ? esc(formatTrTime(publishAt)) + " (TR)" : privacy}\n` +
      `• 🔗 Related Video'yu 1 saatlik ana videoya bağla: https://studio.youtube.com/video/${up.videoId}/edit\n` +
      `• Ana video: ${master.url}\n• Ana video yorumu Short yayına girdikten sonraki slotta otomatik atılır.`,
  );
  return true;
}

/* ------------------------------------------------------------------ */
/* Master                                                               */
/* ------------------------------------------------------------------ */
async function runMaster(sr: HolidaySeries, dryRun: boolean, privacy: PrivacyStatus, force: boolean): Promise<void> {
  const channel = sr.channel;
  if (!isHolidayChannel(channel)) {
    console.log(`[holiday] ${sr.brandName} tatil serisinde değil (HOLIDAY_CHANNELS) — 1 saatlik video yüklenmez.`);
    return;
  }
  syncPublishedStateFromRemote(HOLIDAY_STATE_PATH);
  const st = await loadHolidayState();
  const existing = findMaster(st, channel);
  if (existing && !force) {
    console.log(`[holiday] ${sr.brandName} ana videosu zaten yayında: ${existing.url} (tekrar yüklemek için --force)`);
    return;
  }
  const videoPath = resolve(holidayDir(channel), "master.mp4");
  if (!existsSync(videoPath)) throw new Error(`Ana video bulunamadı: ${videoPath} (önce render-holiday --stitch)`);
  const qc = await runVideoQc(videoPath, { width: 1920, height: 1080, minSec: MASTER_SECONDS - 10, maxSec: MASTER_SECONDS + 10 });
  if (!qc.ok) throw new Error(`QC Gate REDDETTİ (master): ${qc.errors.join(" | ")}`);
  console.log(`✅ [qc] master ${qc.width}x${qc.height}, ${(qc.durationSec / 60).toFixed(1)} dk, ${(qc.fileSizeBytes / 1048576).toFixed(0)} MB`);
  const thumb = await renderMasterThumbnail(channel);
  const description = `${buildMasterDescription(sr)}\n\n${buildYouTubeNetworkFooter(channel)}`;
  const policy = runPolicyGuard({ channel, title: sr.masterTitle, description, recentTitles: [] });
  if (!policy.ok) throw new Error(`[policy-guard] Ana video engellendi: ${policy.errors.join(" | ")}`);
  if (dryRun) {
    console.log(`[holiday] DRY-RUN master: ${videoPath}\n  ${sr.masterTitle}\n${description}`);
    return;
  }
  const creds = resolveHolidayYouTubeCreds(channel);
  if (!creds.clientId || !creds.clientSecret || !creds.refreshToken) throw new Error(`YouTube kimlik bilgileri eksik (${channel})`);
  await assertChannelLock(channel, creds);
  // >15 min videos are silently REJECTED after upload on unverified channels → check first, never record a dead master
  const longStatus = await getLongUploadsStatus(await refreshAccessToken(creds));
  if (longStatus !== "allowed") {
    const msg = `${sr.brandName}: 1 saatlik video YÜKLENMEDİ — kanal 15 dk üstü yüklemeye kapalı (longUploadsStatus=${longStatus}). ` +
      `Kanal sahibi hesapla https://www.youtube.com/verify adresinden telefon doğrulaması yapın; sistem bir sonraki günlük çalışmada otomatik yükler. ` +
      `Elle yüklemek için MP4 bu çalışmanın "master-final-${channel}" artifact'ında.`;
    await writePublishNotice(`⚠️ ${msg}`);
    await telegram(`⚠️ <b>${esc(msg)}</b>`);
    return;
  }
  const up = await uploadVideoToYouTube(
    videoPath,
    {
      title: sr.masterTitle, description, tags: MASTER_TAGS, categoryId: sr.categoryId, privacyStatus: privacy,
      localizations: buildMasterLocalizations(sr), preserveText: true,
    },
    creds,
  );
  const url = `https://www.youtube.com/watch?v=${up.videoId}`;
  try {
    await waitForAcceptance(up.videoId, await refreshAccessToken(creds));
  } catch (err) {
    const msg = `${sr.brandName}: YouTube 1 saatlik videoyu işleme sırasında reddetti — ${err instanceof Error ? err.message : err}. Kayıt yapılmadı, Short'lar bu videoya link vermeyecek.`;
    await writePublishNotice(`⚠️ ${msg}`);
    await telegram(`⚠️ <b>${esc(msg)}</b>`);
    return;
  }
  const rec: HolidayRecord = { id: `holiday-${channel}-master-1h`, channel, kind: "master", title: sr.masterTitle, videoId: up.videoId, url, publishedAt: new Date().toISOString() };
  st.published = st.published.filter((r) => !(r.channel === channel && r.kind === "master"));
  st.published.push(rec);
  await saveHolidayState(st);
  console.log(`✅ [holiday] 1 SAATLİK ANA VİDEO YAYINDA: ${url}`);
  try {
    const token = await refreshAccessToken(creds);
    await uploadYouTubeThumbnail(up.videoId, thumb, token);
    console.log("🖼️ [holiday] Kapak yüklendi.");
  } catch (err) {
    console.warn("[holiday] Kapak yüklenemedi (kanal doğrulaması gerekebilir):", err instanceof Error ? err.message : err);
  }
  await telegram(`🎄 <b>${esc(sr.brandName)} — 1 Saatlik Tatil Ana Videosu yayında</b>\n${url}\nTatil Short'ları bir sonraki slottan itibaren aralıklı sırayla (1→8) başlar.`);
}

async function main() {
  const arg = (n: string, fb = "") => { const i = process.argv.indexOf(`--${n}`); return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fb; };
  const sr = getHolidaySeries(arg("channel", "physics"));
  const kind = arg("kind", "short");
  const dryRun = process.argv.includes("--dry-run") || process.env.DRY_RUN === "true";
  const force = process.argv.includes("--force") || process.env.FORCE_PUBLISH === "true";
  const pr = arg("privacy", process.env.YOUTUBE_PRIVACY || "public");
  const privacy: PrivacyStatus = pr === "private" || pr === "unlisted" ? pr : "public";
  if (kind === "master") {
    await runMaster(sr, dryRun, privacy, force);
    return;
  }
  let handled = false;
  try {
    handled = await runShortSlot(sr, dryRun, privacy);
  } finally {
    await setOutput(handled);
  }
}

const isDirectRun = process.argv[1]?.endsWith("publish-holiday.ts") || process.argv[1]?.endsWith("publish-holiday.js");
if (isDirectRun) {
  main().catch(async (e) => {
    console.error("[holiday] HATA:", e);
    await writeLastError(e);
    process.exit(1);
  });
}
