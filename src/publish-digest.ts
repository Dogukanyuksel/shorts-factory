import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { isValidInstagramMediaId } from "./devops.js";
import { NETWORK_CHANNELS, type NetworkChannelId } from "./network-links.js";

/**
 * Tek Telegram "YAYIN ÖZETİ" bildirimi:
 * Her video için ayrı mesaj yerine, rapor penceresinde (son rapordan bu yana) 4 kanalda
 * kaç Shorts / Reels / Uzun Video (süresiyle) atıldığını + son 24 saatte günlük hedefin
 * (kanal başına 2 Shorts) tutup tutmadığını tek mesajda gösterir.
 */

export type DigestRecord = {
  id: string;
  channel: string;
  title: string;
  videoId: string;
  url: string;
  instagramMediaId?: string;
  publishedAt: string;
};

export type DigestKind = "short" | "long";

export const DIGEST_CHANNEL_ORDER: NetworkChannelId[] = ["physics", "explainer", "wealth", "bio"];
export const SHORTS_PER_DAY_TARGET = 2;
/** 3 dakikadan uzun YouTube videosu Shorts sayılmaz (YouTube Shorts üst sınırı 180 sn). */
export const SHORTS_MAX_SECONDS = 180;
const DEFAULT_WINDOW_MS = 6 * 3_600_000;
const MAX_WINDOW_MS = 24 * 3_600_000;
const DAY_MS = 24 * 3_600_000;

/**
 * Kayıt uzun video mu? Önce gerçek YouTube süresi (varsa), yoksa id deseni:
 * `longform-*` ve `narrative-<kanal>-<konu>` uzun; `narrative-...-short-N-...` türevi Shorts'tur.
 */
export function classifyRecord(rec: Pick<DigestRecord, "id">, durationSec?: number): DigestKind {
  if (typeof durationSec === "number" && durationSec > 0) {
    return durationSec > SHORTS_MAX_SECONDS ? "long" : "short";
  }
  if (rec.id.startsWith("longform-")) return "long";
  if (rec.id.startsWith("narrative-") && !/-short-\d+/.test(rec.id)) return "long";
  return "short";
}

/** ISO 8601 süre ("PT8M12S", "PT1H2M", "P0D") → saniye. Geçersizse 0. */
export function parseIsoDuration(iso: string | undefined): number {
  const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/.exec((iso || "").trim());
  if (!m) return 0;
  const [, d, h, min, s] = m;
  return Math.round(Number(d || 0) * 86_400 + Number(h || 0) * 3_600 + Number(min || 0) * 60 + Number(s || 0));
}

/** 492 → "8:12", 3725 → "1:02:05" */
export function formatDuration(sec: number): string {
  const total = Math.max(0, Math.round(sec));
  const h = Math.floor(total / 3_600);
  const m = Math.floor((total % 3_600) / 60);
  const s = String(total % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function shortTitle(title: string, max = 48): string {
  const clean = title.replace(/#shorts\b/gi, "").replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

function isKnownChannel(ch: string): ch is NetworkChannelId {
  return (DIGEST_CHANNEL_ORDER as string[]).includes(ch);
}

/** Rapor penceresi başlangıcı: son rapordan bu yana (en az 1 sn, en fazla 24 saat); ilk çalışmada 6 saat. */
export function resolveWindowStart(lastReportAt: string | undefined, nowMs: number): number {
  const last = lastReportAt ? Date.parse(lastReportAt) : Number.NaN;
  if (!Number.isFinite(last) || last >= nowMs) return nowMs - DEFAULT_WINDOW_MS;
  return Math.max(last, nowMs - MAX_WINDOW_MS);
}

export type ChannelDigest = {
  channel: NetworkChannelId;
  shorts: number;
  reels: number;
  longs: Array<{ title: string; url: string; videoId: string; durationSec?: number }>;
  shorts24h: number;
};

export type PublishDigest = {
  windowStartMs: number;
  nowMs: number;
  totalShorts: number;
  totalReels: number;
  totalLongs: number;
  channels: ChannelDigest[];
};

export function buildPublishDigest(
  records: DigestRecord[],
  opts: { windowStartMs: number; nowMs: number; durations?: Map<string, number> },
): PublishDigest {
  const { windowStartMs, nowMs } = opts;
  const durations = opts.durations ?? new Map<string, number>();
  const byChannel = new Map<NetworkChannelId, ChannelDigest>(
    DIGEST_CHANNEL_ORDER.map((ch) => [ch, { channel: ch, shorts: 0, reels: 0, longs: [], shorts24h: 0 }]),
  );
  const seenVideo = new Set<string>();

  for (const rec of records) {
    if (!isKnownChannel(rec.channel)) continue;
    const t = Date.parse(rec.publishedAt);
    if (!Number.isFinite(t) || t > nowMs) continue;
    // published.json ↔ published-expansion.json birleşiminde aynı video iki kez sayılmasın
    const dedupeKey = rec.videoId || `${rec.channel}:${rec.id}`;
    if (seenVideo.has(dedupeKey)) continue;
    seenVideo.add(dedupeKey);

    const entry = byChannel.get(rec.channel)!;
    const durationSec = rec.videoId ? durations.get(rec.videoId) : undefined;
    const kind = classifyRecord(rec, durationSec);

    if (kind === "short" && t > nowMs - DAY_MS) entry.shorts24h++;
    if (t <= windowStartMs) continue;

    if (kind === "long") {
      entry.longs.push({ title: rec.title, url: rec.url, videoId: rec.videoId, durationSec });
    } else {
      if (rec.videoId) entry.shorts++;
      if (isValidInstagramMediaId(rec.instagramMediaId)) entry.reels++;
    }
  }

  const channels = DIGEST_CHANNEL_ORDER.map((ch) => byChannel.get(ch)!);
  return {
    windowStartMs,
    nowMs,
    totalShorts: channels.reduce((n, c) => n + c.shorts, 0),
    totalReels: channels.reduce((n, c) => n + c.reels, 0),
    totalLongs: channels.reduce((n, c) => n + c.longs.length, 0),
    channels,
  };
}

function windowLabel(d: PublishDigest): string {
  const hours = Math.max(1, Math.round((d.nowMs - d.windowStartMs) / 3_600_000));
  return `son ${hours} saat`;
}

function longLabel(l: { durationSec?: number }): string {
  return l.durationSec ? `${Math.round(l.durationSec / 60)} dk` : "uzun";
}

/** Telegram HTML mesajı (tek blok). */
export function formatPublishDigest(d: PublishDigest): string {
  const lines: string[] = [];
  const nothing = d.totalShorts + d.totalReels + d.totalLongs === 0;
  lines.push(`🚀 <b>YAYIN ÖZETİ</b> (${windowLabel(d)})`);

  if (nothing) {
    lines.push(`⏸️ Bu aralıkta yeni yayın yok.`);
  } else {
    const longDur = d.channels.flatMap((c) => c.longs).map(longLabel);
    const longPart = d.totalLongs > 0 ? ` • <b>${d.totalLongs}</b> Uzun Video (${longDur.join(", ")})` : "";
    lines.push(`✅ <b>${d.totalShorts}</b> Shorts • <b>${d.totalReels}</b> Reels${longPart} atıldı`);
    for (const c of d.channels) {
      if (c.shorts + c.reels + c.longs.length === 0) continue;
      const parts: string[] = [];
      if (c.shorts > 0 || c.reels > 0) {
        const igWarn = c.reels < c.shorts ? " ⚠️" : "";
        parts.push(`${c.shorts} Shorts + ${c.reels} Reels${igWarn}`);
      }
      if (c.longs.length > 0) parts.push(`🎬 ${c.longs.length} Uzun (${c.longs.map(longLabel).join(", ")})`);
      lines.push(`• ${NETWORK_CHANNELS[c.channel].brandName}: ${parts.join(" • ")}`);
    }
    for (const c of d.channels) {
      for (const l of c.longs) {
        const dur = l.durationSec ? ` [${formatDuration(l.durationSec)}]` : "";
        const studio = l.videoId ? ` • <a href="https://studio.youtube.com/video/${l.videoId}/edit">Studio</a>` : "";
        lines.push(`🎬 <a href="${l.url}">${escapeHtml(shortTitle(l.title))}</a>${dur}${studio}`);
      }
    }
  }

  const health = d.channels.map((c) => {
    const icon = c.shorts24h >= SHORTS_PER_DAY_TARGET ? "✅" : c.shorts24h > 0 ? "⚠️" : "❌";
    return `${NETWORK_CHANNELS[c.channel].brandName.replace(/ HQ$/, "")} ${c.shorts24h}/${SHORTS_PER_DAY_TARGET} ${icon}`;
  });
  lines.push(`📅 <b>Son 24 saat Shorts:</b> ${health.join(" • ")}`);
  return lines.join("\n");
}

/** YouTube Data API videos.list (contentDetails) → videoId → saniye. Hata olursa boş harita (rapor yine gider). */
export async function fetchYouTubeDurations(videoIds: string[], apiKey: string): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  const ids = [...new Set(videoIds.filter(Boolean))];
  if (!apiKey || ids.length === 0) return out;
  for (let i = 0; i < ids.length; i += 50) {
    const params = new URLSearchParams({ part: "contentDetails", id: ids.slice(i, i + 50).join(","), key: apiKey });
    try {
      const res = await fetch(`https://www.googleapis.com/youtube/v3/videos?${params.toString()}`, {
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) continue;
      const json = (await res.json()) as { items?: Array<{ id?: string; contentDetails?: { duration?: string } }> };
      for (const it of json.items || []) {
        const sec = parseIsoDuration(it.contentDetails?.duration);
        if (it.id && sec > 0) out.set(it.id, sec);
      }
    } catch (e) {
      console.warn("[publish-digest] Süre bilgisi alınamadı:", e);
    }
  }
  return out;
}

/** published.json (physics/explainer) + published-expansion.json (wealth/bio) kayıtlarını birleştirir; silinenler hariç. */
export async function loadAllPublishedRecords(stateDir = resolve("state")): Promise<DigestRecord[]> {
  const out: DigestRecord[] = [];
  for (const file of ["published.json", "published-expansion.json"]) {
    const p = resolve(stateDir, file);
    if (!existsSync(p)) continue;
    try {
      const parsed = JSON.parse(await readFile(p, "utf8")) as { published?: DigestRecord[]; removedVideoIds?: string[] };
      const removed = new Set(parsed.removedVideoIds ?? []);
      for (const r of parsed.published ?? []) {
        if (r && typeof r.id === "string" && !removed.has(r.videoId)) out.push(r);
      }
    } catch (e) {
      console.warn(`[publish-digest] ${file} okunamadı:`, e);
    }
  }
  return out;
}
