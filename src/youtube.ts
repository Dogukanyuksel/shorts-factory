import { open, readFile, stat } from "node:fs/promises";
import { fetchWithRetry } from "./devops.js";
import { buildVideoLocalizations, LONGFORM_CAPTION_LANGS, translateSrtContent } from "./i18n-youtube.js";
import { detectQuotaReason, YouTubeAuthError, YouTubeQuotaError } from "./youtube-quota.js";

export type PrivacyStatus = "public" | "private" | "unlisted";

export type YouTubeCredentials = {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
};

export type YouTubeUploadMetadata = {
  title: string;
  description: string;
  tags: string[];
  categoryId: string;
  privacyStatus: PrivacyStatus;
  /** Scheduled release (RFC3339). YouTube requires privacyStatus "private" until then. */
  publishAt?: string;
  /** Localized title/description per BCP-47 language (YouTube `localizations` part). */
  localizations?: Record<string, { title: string; description: string }>;
  /**
   * Keep title/description exactly as written (no "#shorts" appended to the title, description
   * hashtags kept). Tags are still de-duplicated and trimmed to the 500-char budget.
   */
  preserveText?: boolean;
};

export type YouTubeUploadResult = {
  videoId: string;
  url: string;
};

// Harfle başlamalı: "Deep Dive #2" / "Tournament #3" gibi bölüm numaraları hashtag sayılmaz
const HASHTAG_RE = /(^|[\s(])#(\p{L}[\p{L}\p{N}_]*)/gu;
/** YouTube etiket alanı toplam sınırı 500 karakter (ayraçlar dahil); güvenli pay bırakılır. */
const TAG_CHAR_BUDGET = 480;

/**
 * Hashtag sadeleştirme:
 * - Başlık ve açıklamada YALNIZ #shorts kalır (short ise); diğer tüm hashtag'ler silinir.
 * - Silinen hashtag'ler YouTube'un etiket (keywords) alanına taşınır; mevcut etiketlerle birleşir,
 *   tekrarlar atılır, 500 karakter sınırına kadar doldurulur.
 * - Uzun videolarda hiç hashtag kalmaz.
 */
export function cleanYouTubeMetadata(meta: { title: string; description: string; tags: string[]; preserveText?: boolean }) {
  const isShort = /#shorts\b/i.test(meta.title) || /#shorts\b/i.test(meta.description);
  const extracted: string[] = [];
  const strip = (text: string) =>
    meta.preserveText
      ? text
      : text.replace(HASHTAG_RE, (_m, pre: string, word: string) => {
          if (word.toLowerCase() !== "shorts") extracted.push(word);
          return pre;
        });

  const title = strip(meta.title).replace(/\s{2,}/g, " ").trim();
  let description = strip(meta.description)
    .split("\n")
    .map((l) => l.replace(/[ \t]{2,}/g, " ").trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (isShort && !meta.preserveText) description = `${description}\n\n#shorts`.trim();

  // Etiketler: önce mevcutlar, sonra hashtag'lerden gelenler (camelCase/bitişik kelimeler okunur hale)
  const humanize = (w: string) => w.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  const seen = new Set<string>();
  const tags: string[] = [];
  let used = 0;
  for (const raw of [...meta.tags, ...extracted.map(humanize), ...(isShort && !meta.preserveText ? ["shorts"] : [])]) {
    const t = raw.replace(/[<>,#"]/g, "").trim();
    const key = t.toLowerCase().replace(/[\s_-]+/g, ""); // "exponential growth" = "exponentialgrowth"
    if (!t || seen.has(key)) continue;
    const cost = t.length + (t.includes(" ") ? 2 : 0) + (tags.length ? 1 : 0);
    if (used + cost > TAG_CHAR_BUDGET) continue;
    seen.add(key);
    tags.push(t);
    used += cost;
  }

  const finalTitle = isShort && !meta.preserveText && !/#shorts\b/i.test(title) ? `${title} #shorts` : title;
  return { title: finalTitle, description, tags, isShort };
}

export function buildYouTubeVideoPayload(meta: YouTubeUploadMetadata) {
  const clean = cleanYouTubeMetadata(meta);
  const safeTitle = clean.title.trim().slice(0, 100);
  return {
    snippet: {
      title: safeTitle,
      description: clean.description.slice(0, 5000),
      tags: clean.tags,
      categoryId: meta.categoryId,
      defaultLanguage: "en",
      defaultAudioLanguage: "en",
    },
    status: {
      privacyStatus: meta.publishAt ? "private" : meta.privacyStatus,
      ...(meta.publishAt ? { publishAt: meta.publishAt } : {}),
      selfDeclaredMadeForKids: false,
      embeddable: true,
      publicStatsViewable: true,
    },
    ...(meta.localizations && Object.keys(meta.localizations).length
      ? {
          localizations: Object.fromEntries(
            Object.entries(meta.localizations).map(([lang, l]) => [lang, { title: l.title.slice(0, 100), description: l.description.slice(0, 5000) }]),
          ),
        }
      : {}),
  };
}

/** Files above this size are uploaded in resumable chunks (1-hour masters are multiple GB). */
export const CHUNKED_UPLOAD_THRESHOLD = 128 * 1024 * 1024;
const UPLOAD_CHUNK = 64 * 1024 * 1024; // multiple of 256 KiB as required by YouTube

async function uploadInChunks(uploadUrl: string, filePath: string, size: number, accessToken: string): Promise<string> {
  const fh = await open(filePath, "r");
  try {
    let offset = 0;
    let failures = 0;
    while (offset < size) {
      const len = Math.min(UPLOAD_CHUNK, size - offset);
      const chunk = Buffer.alloc(len);
      await fh.read(chunk, 0, len, offset);
      let res: Response;
      try {
        res = await fetch(uploadUrl, {
          method: "PUT",
          headers: {
            authorization: `Bearer ${accessToken}`,
            "content-type": "video/mp4",
            "content-length": String(len),
            "content-range": `bytes ${offset}-${offset + len - 1}/${size}`,
          },
          body: chunk,
          signal: AbortSignal.timeout(600_000),
        });
      } catch (err) {
        if (++failures > 5) throw err;
        await new Promise((r) => setTimeout(r, 5000 * failures));
        offset = await queryUploadOffset(uploadUrl, size, accessToken);
        continue;
      }
      if (res.status === 308) {
        const range = res.headers.get("range");
        offset = range ? Number(range.split("-")[1]) + 1 : 0;
        console.log(`[youtube] parçalı yükleme %${((offset / size) * 100).toFixed(0)}`);
        continue;
      }
      const text = await res.text();
      if (res.ok) return text;
      const quotaReason = detectQuotaReason(res.status, text);
      if (quotaReason) throw new YouTubeQuotaError(quotaReason, `YouTube kotası/limiti doldu (${quotaReason}).`);
      if (res.status >= 500 && ++failures <= 5) {
        await new Promise((r) => setTimeout(r, 5000 * failures));
        offset = await queryUploadOffset(uploadUrl, size, accessToken);
        continue;
      }
      throw new Error(`YouTube parçalı yükleme hatası (${res.status}): ${text.slice(0, 500)}`);
    }
    throw new Error("YouTube parçalı yükleme tamamlanmadan bitti.");
  } finally {
    await fh.close();
  }
}

async function queryUploadOffset(uploadUrl: string, size: number, accessToken: string): Promise<number> {
  const res = await fetch(uploadUrl, {
    method: "PUT",
    headers: { authorization: `Bearer ${accessToken}`, "content-length": "0", "content-range": `bytes */${size}` },
    signal: AbortSignal.timeout(60_000),
  });
  if (res.status === 308) {
    const range = res.headers.get("range");
    return range ? Number(range.split("-")[1]) + 1 : 0;
  }
  return 0;
}

export async function refreshAccessToken(creds: YouTubeCredentials): Promise<string> {
  const body = new URLSearchParams({
    client_id: creds.clientId,
    client_secret: creds.clientSecret,
    refresh_token: creds.refreshToken,
    grant_type: "refresh_token",
  });

  const res = await fetchWithRetry(
    "https://oauth2.googleapis.com/token",
    {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
    },
    { retries: 3, timeoutMs: 30_000 },
  );

  const text = await res.text();
  if (!res.ok) {
    if (/invalid_grant/i.test(text)) {
      throw new YouTubeAuthError(
        "YouTube refresh token geçersiz (invalid_grant): token iptal edilmiş ya da süresi dolmuş. " +
          "Google Cloud OAuth ekranı 'Testing' modundaysa tokenlar 7 günde düşer → 'In production' yapın ve " +
          "`npm run youtube:auth` ile yeni token alıp GitHub secret'ını güncelleyin.",
      );
    }
    throw new Error(`YouTube OAuth token yenileme hatası (${res.status}): ${text.slice(0, 400)}`);
  }

  const json = JSON.parse(text) as { access_token?: string };
  if (!json.access_token) {
    throw new Error("YouTube OAuth yanıtında access_token bulunamadı.");
  }
  return json.access_token;
}

export async function uploadVideoToYouTube(
  filePath: string,
  meta: YouTubeUploadMetadata,
  creds: YouTubeCredentials,
): Promise<YouTubeUploadResult> {
  const accessToken = await refreshAccessToken(creds);
  const fileStat = await stat(filePath);
  let enrichedMeta = meta;
  if (process.env.DISABLE_AUTO_I18N !== "1" && Object.keys(meta.localizations || {}).length < 10) {
    try {
      const autoLoc = await buildVideoLocalizations({
        title: meta.title,
        description: meta.description,
        isShort: /#shorts\b/i.test(meta.title) || /#shorts\b/i.test(meta.description),
      });
      if (Object.keys(autoLoc).length > 0) {
        enrichedMeta = {
          ...meta,
          localizations: { ...autoLoc, ...(meta.localizations || {}) },
        };
        console.log(`🌍 [youtube] ${Object.keys(enrichedMeta.localizations!).length} ek dil yerelleştirmesi eklendi.`);
      }
    } catch (err) {
      console.warn(`[youtube] Otomatik yerelleştirme atlandı: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  const payload = buildYouTubeVideoPayload(enrichedMeta);

  const initRes = await fetchWithRetry(
    `https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=${payload.localizations ? "snippet,status,localizations" : "snippet,status"}`,
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${accessToken}`,
        "content-type": "application/json; charset=UTF-8",
        "x-upload-content-length": String(fileStat.size),
        "x-upload-content-type": "video/mp4",
      },
      body: JSON.stringify(payload),
    },
    { retries: 3, timeoutMs: 30_000 },
  );

  if (!initRes.ok) {
    const errText = await initRes.text();
    const quotaReason = detectQuotaReason(initRes.status, errText);
    if (quotaReason) {
      throw new YouTubeQuotaError(quotaReason, `YouTube kotası/limiti doldu (${quotaReason}).`);
    }
    throw new Error(`YouTube resumable init hatası (${initRes.status}): ${errText.slice(0, 500)}`);
  }

  const uploadUrl = initRes.headers.get("location");
  if (!uploadUrl) {
    throw new Error("YouTube resumable init yanıtında Location başlığı eksik.");
  }

  if (fileStat.size > CHUNKED_UPLOAD_THRESHOLD) {
    const finalText = await uploadInChunks(uploadUrl, filePath, fileStat.size, accessToken);
    const up = JSON.parse(finalText) as { id?: string };
    if (!up.id) throw new Error(`YouTube yükleme yanıtında video ID yok: ${finalText.slice(0, 300)}`);
    return { videoId: up.id, url: `https://youtube.com/shorts/${up.id}` };
  }

  const videoBytes = await readFile(filePath);
  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      authorization: `Bearer ${accessToken}`,
      "content-type": "video/mp4",
      "content-length": String(videoBytes.byteLength),
    },
    body: videoBytes,
    signal: AbortSignal.timeout(300_000),
  });

  const uploadText = await uploadRes.text();
  if (!uploadRes.ok) {
    const quotaReason = detectQuotaReason(uploadRes.status, uploadText);
    if (quotaReason) {
      throw new YouTubeQuotaError(quotaReason, `YouTube kotası/limiti doldu (${quotaReason}).`);
    }
    throw new Error(`YouTube video yükleme hatası (${uploadRes.status}): ${uploadText.slice(0, 500)}`);
  }

  const uploaded = JSON.parse(uploadText) as { id?: string };
  if (!uploaded.id) {
    throw new Error(`YouTube yükleme yanıtında video ID yok: ${uploadText.slice(0, 300)}`);
  }

  return {
    videoId: uploaded.id,
    url: `https://youtube.com/shorts/${uploaded.id}`,
  };
}

/**
 * YouTube Shorts videosundaki herkese açık yorumları çeker (A/B anket oylarını saymak için).
 * YOUTUBE_API_KEY varsa onunla, yoksa OAuth access token ile okur.
 */
export async function fetchYouTubeComments(
  videoId: string,
  opts: { apiKey?: string; creds?: YouTubeCredentials },
  maxResults = 100,
): Promise<string[]> {
  const params = new URLSearchParams({
    part: "snippet",
    videoId,
    maxResults: String(maxResults),
    order: "relevance",
    textFormat: "plainText",
  });
  const headers: Record<string, string> = {};

  if (opts.apiKey?.trim()) {
    params.set("key", opts.apiKey.trim());
  } else if (opts.creds) {
    const token = await refreshAccessToken(opts.creds);
    headers.authorization = `Bearer ${token}`;
  } else {
    return [];
  }

  const res = await fetch(`https://www.googleapis.com/youtube/v3/commentThreads?${params.toString()}`, {
    headers,
    signal: AbortSignal.timeout(20_000),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`YouTube yorum okuma hatası (${res.status}): ${text.slice(0, 300)}`);
  }
  const json = JSON.parse(text) as {
    items?: Array<{ snippet?: { topLevelComment?: { snippet?: { textDisplay?: string } } } }>;
  };
  return (json.items || [])
    .map((item) => item.snippet?.topLevelComment?.snippet?.textDisplay?.trim() || "")
    .filter(Boolean);
}

// ─────────── ETKİLEŞİM (yorum yanıtı, ilk yorum, oynatma listesi) — youtube.force-ssl izni gerekir ───────────

export class YouTubeScopeError extends Error {
  constructor() {
    super(
      "YouTube token'ında yorum/oynatma listesi izni (youtube.force-ssl) yok. " +
        "`npm run youtube:auth -- --channel <kanal>` ile yeniden yetkilendirip refresh token secret'ını güncelleyin.",
    );
    this.name = "YouTubeScopeError";
  }
}

async function ytApi<T>(method: "GET" | "POST" | "PUT", path: string, token: string, body?: unknown): Promise<T> {
  const res = await fetchWithRetry(
    `https://www.googleapis.com/youtube/v3/${path}`,
    {
      method,
      headers: { authorization: `Bearer ${token}`, ...(body ? { "content-type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    },
    { retries: 2, timeoutMs: 20_000 },
  );
  const text = await res.text();
  if (!res.ok) {
    const quotaReason = detectQuotaReason(res.status, text);
    if (quotaReason) throw new YouTubeQuotaError(quotaReason, `YouTube kotası doldu (${quotaReason}).`);
    if (res.status === 403 && /insufficientPermissions|ACCESS_TOKEN_SCOPE_INSUFFICIENT|insufficient authentication scopes/i.test(text)) {
      throw new YouTubeScopeError();
    }
    throw new Error(`YouTube API ${method} ${path.split("?")[0]} hatası (${res.status}): ${text.slice(0, 300)}`);
  }
  return (text ? JSON.parse(text) : {}) as T;
}

export type YouTubeCommentThread = {
  threadId: string;
  commentId: string;
  videoId: string;
  author: string;
  authorChannelId: string;
  text: string;
  publishedAt: string;
  likeCount: number;
  replyAuthorChannelIds: string[];
};

/** Kanalın kendi kimliği (kendi yorumlarımızı ayırt etmek için). 1 birim. */
export async function getMyChannelId(token: string): Promise<string> {
  const json = await ytApi<{ items?: Array<{ id: string }> }>("GET", "channels?part=id&mine=true", token);
  return json.items?.[0]?.id ?? "";
}

/** Bir videonun en yeni üst düzey yorumları + mevcut yanıt sahipleri. 1 birim. */
export async function listVideoCommentThreads(videoId: string, token: string, maxResults = 50): Promise<YouTubeCommentThread[]> {
  const params = new URLSearchParams({ part: "snippet,replies", videoId, maxResults: String(maxResults), order: "time", textFormat: "plainText" });
  type Item = {
    id: string;
    snippet: {
      topLevelComment: {
        id: string;
        snippet: { authorDisplayName?: string; authorChannelId?: { value?: string }; textDisplay?: string; publishedAt?: string; likeCount?: number };
      };
    };
    replies?: { comments?: Array<{ snippet?: { authorChannelId?: { value?: string } } }> };
  };
  const json = await ytApi<{ items?: Item[] }>("GET", `commentThreads?${params}`, token);
  return (json.items || []).map((it) => {
    const s = it.snippet.topLevelComment.snippet;
    return {
      threadId: it.id,
      commentId: it.snippet.topLevelComment.id,
      videoId,
      author: s.authorDisplayName || "",
      authorChannelId: s.authorChannelId?.value || "",
      text: (s.textDisplay || "").trim(),
      publishedAt: s.publishedAt || "",
      likeCount: s.likeCount || 0,
      replyAuthorChannelIds: (it.replies?.comments || []).map((c) => c.snippet?.authorChannelId?.value || ""),
    };
  });
}

/** Kendi videomuzdaki bir yoruma yanıt verir. 50 birim. */
export async function replyToYouTubeComment(parentId: string, text: string, token: string): Promise<string> {
  const json = await ytApi<{ id?: string }>("POST", "comments?part=snippet", token, {
    snippet: { parentId, textOriginal: text.slice(0, 1000) },
  });
  return json.id || "";
}

/** Kendi videomuza ilk (üst düzey) yorumu atar. 50 birim. (API sabitlemeye izin vermez.) */
export async function postYouTubeTopLevelComment(videoId: string, text: string, token: string): Promise<string> {
  const json = await ytApi<{ id?: string }>("POST", "commentThreads?part=snippet", token, {
    snippet: { videoId, topLevelComment: { snippet: { textOriginal: text.slice(0, 1000) } } },
  });
  return json.id || "";
}

/** Başlığa göre kanalın oynatma listesini bulur, yoksa herkese açık olarak oluşturur. (liste 1 + oluşturma 50 birim) */
export async function ensureYouTubePlaylist(title: string, description: string, token: string): Promise<string> {
  let pageToken = "";
  for (let i = 0; i < 5; i++) {
    const params = new URLSearchParams({ part: "snippet", mine: "true", maxResults: "50", ...(pageToken ? { pageToken } : {}) });
    const json = await ytApi<{ items?: Array<{ id: string; snippet?: { title?: string } }>; nextPageToken?: string }>(
      "GET",
      `playlists?${params}`,
      token,
    );
    const hit = (json.items || []).find((p) => p.snippet?.title === title);
    if (hit) return hit.id;
    if (!json.nextPageToken) break;
    pageToken = json.nextPageToken;
  }
  const created = await ytApi<{ id?: string }>("POST", "playlists?part=snippet,status", token, {
    snippet: { title: title.slice(0, 150), description: description.slice(0, 5000), defaultLanguage: "en" },
    status: { privacyStatus: "public" },
  });
  return created.id || "";
}

/** Videoyu oynatma listesine ekler. 50 birim. */
export async function addVideoToPlaylist(playlistId: string, videoId: string, token: string): Promise<void> {
  await ytApi("POST", "playlistItems?part=snippet", token, {
    snippet: { playlistId, resourceId: { kind: "youtube#video", videoId } },
  });
}

/** Token'ın bağlı olduğu kanal (kimlik + ad). 1 birim. youtube.force-ssl veya readonly izni gerekir. */
export async function getMyChannel(token: string): Promise<{ id: string; title: string }> {
  const json = await ytApi<{ items?: Array<{ id: string; snippet?: { title?: string } }> }>(
    "GET",
    "channels?part=snippet&mine=true",
    token,
  );
  const it = json.items?.[0];
  return { id: it?.id ?? "", title: it?.snippet?.title ?? "" };
}

/**
 * 16:9 uzun videolar için özel yüksek-CTR kapak görseli (1280×720 JPEG) yükler.
 * 50 birim kota kullanır. Kanal telefon doğrulamasızsa YouTube 403 dönebilir — çağıran güvenli yakalamalıdır.
 */
export async function uploadYouTubeThumbnail(videoId: string, jpegPath: string, token: string): Promise<void> {
  const bytes = await readFile(jpegPath);
  const res = await fetchWithRetry(
    `https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${encodeURIComponent(videoId)}&uploadType=media`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "image/jpeg",
        "Content-Length": String(bytes.byteLength),
      },
      body: bytes,
      signal: AbortSignal.timeout(30_000),
    },
  );
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`YouTube kapak görseli yükleme hatası (${res.status}): ${errText.slice(0, 240)}`);
  }
}

/**
 * channels.status.longUploadsStatus: "allowed" | "eligible" | "disallowed" | "longUploadsUnspecified".
 * Videos over 15 minutes are REJECTED after upload unless this is "allowed" (phone-verified channel).
 */
export async function getLongUploadsStatus(token: string): Promise<string> {
  const j = await ytApi<{ items?: Array<{ status?: { longUploadsStatus?: string } }> }>("GET", "channels?part=status&mine=true", token);
  return j.items?.[0]?.status?.longUploadsStatus ?? "longUploadsUnspecified";
}

export type VideoProcessingState = { uploadStatus: string; rejectionReason?: string; failureReason?: string; processingStatus?: string };
export async function getVideoProcessingState(videoId: string, token: string): Promise<VideoProcessingState> {
  const j = await ytApi<{ items?: Array<{ status?: { uploadStatus?: string; rejectionReason?: string; failureReason?: string }; processingDetails?: { processingStatus?: string } }> }>(
    "GET", `videos?part=status,processingDetails&id=${encodeURIComponent(videoId)}`, token);
  const it = j.items?.[0];
  return {
    uploadStatus: it?.status?.uploadStatus ?? "missing",
    rejectionReason: it?.status?.rejectionReason,
    failureReason: it?.status?.failureReason,
    processingStatus: it?.processingDetails?.processingStatus,
  };
}

/** Polls until YouTube accepts or rejects the upload (rejected/failed → error with the reason). */
export async function waitForAcceptance(videoId: string, token: string, timeoutMs = 15 * 60_000): Promise<VideoProcessingState> {
  const t0 = Date.now();
  let st: VideoProcessingState = { uploadStatus: "uploaded" };
  while (Date.now() - t0 < timeoutMs) {
    st = await getVideoProcessingState(videoId, token);
    if (st.uploadStatus === "rejected" || st.uploadStatus === "failed" || st.uploadStatus === "deleted") {
      throw new Error(`YouTube videoyu reddetti (${videoId}): ${st.uploadStatus} — ${st.rejectionReason ?? st.failureReason ?? "sebep yok"}`);
    }
    if (st.uploadStatus === "processed" || st.processingStatus === "succeeded") return st;
    await new Promise((r) => setTimeout(r, 30_000));
  }
  return st;
}

/** Updates snippet + status of an existing video (e.g. hold a scheduled Short private, or re-schedule it). */
export async function updateVideoSnippetStatus(
  videoId: string,
  meta: { title: string; description: string; tags: string[]; categoryId: string; publishAt?: string },
  token: string,
): Promise<void> {
  await ytApi("PUT", "videos?part=snippet,status", token, {
    id: videoId,
    snippet: { title: meta.title, description: meta.description.slice(0, 5000), tags: meta.tags, categoryId: meta.categoryId, defaultLanguage: "en", defaultAudioLanguage: "en" },
    status: { privacyStatus: "private", ...(meta.publishAt ? { publishAt: meta.publishAt } : {}), selfDeclaredMadeForKids: false, embeddable: true, publicStatsViewable: true },
  });
}

/**
 * Mevcut bir YouTube videosuna çok dilli `localizations` ekler/günceller (50 birim).
 * Videoda `defaultLanguage` eksikse otomatik olarak `snippet.defaultLanguage = "en"` ile birlikte günceller.
 */
export async function updateVideoLocalizations(
  videoId: string,
  localizations: Record<string, { title: string; description: string }>,
  token: string,
): Promise<void> {
  const sanitized = Object.fromEntries(
    Object.entries(localizations)
      .filter(([, v]) => v?.title?.trim())
      .map(([lang, v]) => [lang, { title: v.title.trim().slice(0, 100), description: (v.description || "").trim().slice(0, 5000) }]),
  );
  if (!Object.keys(sanitized).length) return;

  try {
    await ytApi("PUT", "videos?part=localizations", token, {
      id: videoId,
      localizations: sanitized,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (!/defaultLanguage|invalidVideoMetadata|snippet/i.test(msg)) throw err;
    const current = await ytApi<{
      items?: Array<{ snippet?: { title?: string; description?: string; categoryId?: string; tags?: string[] } }>;
    }>("GET", `videos?part=snippet&id=${encodeURIComponent(videoId)}`, token);
    const sn = current.items?.[0]?.snippet;
    if (!sn?.title || !sn?.categoryId) throw err;
    await ytApi("PUT", "videos?part=snippet,localizations", token, {
      id: videoId,
      snippet: {
        title: sn.title.slice(0, 100),
        description: (sn.description || "").slice(0, 5000),
        categoryId: sn.categoryId,
        ...(sn.tags?.length ? { tags: sn.tags } : {}),
        defaultLanguage: "en",
        defaultAudioLanguage: "en",
      },
      localizations: sanitized,
    });
  }
}

/**
 * YouTube kanalının kendisini 2 adımda çok dilli yapar (API kuralı: brandingSettings ve localizations ayrı istekte gönderilir).
 */
export async function updateChannelLocalizations(
  defaultDescription: string,
  localizations: Record<string, { title: string; description: string }>,
  token: string,
): Promise<string> {
  const ch = await ytApi<{
    items?: Array<{
      id: string;
      brandingSettings?: { channel?: Record<string, unknown> };
    }>;
  }>("GET", "channels?part=brandingSettings&mine=true", token);
  const item = ch.items?.[0];
  if (!item?.id) throw new Error("YouTube kanalı bulunamadı.");

  const channelSettings = { ...(item.brandingSettings?.channel || {}) };
  channelSettings.defaultLanguage = "en";
  if (!channelSettings.description && defaultDescription) {
    channelSettings.description = defaultDescription.slice(0, 1000);
  }
  await ytApi("PUT", "channels?part=brandingSettings", token, {
    id: item.id,
    brandingSettings: { channel: channelSettings },
  });

  const sanitized = Object.fromEntries(
    Object.entries(localizations).map(([lang, v]) => [
      lang,
      { title: v.title.trim().slice(0, 100), description: v.description.trim().slice(0, 1000) },
    ]),
  );
  await ytApi("PUT", "channels?part=localizations", token, {
    id: item.id,
    localizations: sanitized,
  });
  return item.id;
}

/**
 * Bir YouTube videosuna `.srt` altyazı kanalı yükler (`captions.insert`, 400 birim).
 */
export async function uploadYouTubeCaption(
  videoId: string,
  language: string,
  name: string,
  srtContent: string,
  token: string,
): Promise<void> {
  const boundary = `ylabs_caption_${Date.now()}`;
  const metadata = JSON.stringify({
    snippet: { videoId, language, name, isDraft: false },
  });
  const body = [
    `--${boundary}`,
    "Content-Type: application/json; charset=UTF-8",
    "",
    metadata,
    `--${boundary}`,
    "Content-Type: application/x-subrip; charset=UTF-8",
    "",
    srtContent,
    `--${boundary}--`,
    "",
  ].join("\r\n");

  const res = await fetchWithRetry(
    "https://www.googleapis.com/upload/youtube/v3/captions?part=snippet&uploadType=multipart",
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": `multipart/related; boundary=${boundary}`,
      },
      body,
    },
    { retries: 2, timeoutMs: 30_000 },
  );
  const text = await res.text();
  if (!res.ok) {
    const quotaReason = detectQuotaReason(res.status, text);
    if (quotaReason) throw new YouTubeQuotaError(quotaReason, `YouTube altyazı kotası doldu (${quotaReason}).`);
    throw new Error(`YouTube altyazı yükleme hatası (${res.status}): ${text.slice(0, 300)}`);
  }
}

/**
 * 8-10 dk Long-Form videolar için kota-güvenli çok dilli `.srt` altyazı yükler (en yüksek ROI 3 dil: es, de, pt).
 * Kota/hata durumunda videoyu engellemeden sessizce atlar.
 */
export async function uploadMultilingualLongformCaptions(
  videoId: string,
  srtPath: string | undefined,
  token: string,
): Promise<number> {
  if (!srtPath || process.env.DISABLE_AUTO_I18N === "1") return 0;
  let enSrt = "";
  try {
    enSrt = await readFile(srtPath, "utf8");
  } catch {
    return 0;
  }
  if (!enSrt.trim()) return 0;

  let uploaded = 0;
  for (const { code, name } of LONGFORM_CAPTION_LANGS) {
    try {
      const translated = await translateSrtContent(enSrt, code);
      if (!translated) continue;
      await uploadYouTubeCaption(videoId, code, name, translated, token);
      uploaded++;
      console.log(`🌐 [captions] ${videoId} → ${code} (${name}) altyazı yüklendi.`);
    } catch (err) {
      if (err instanceof YouTubeQuotaError) {
        console.warn(`[captions] Kota sınırı nedeniyle kalan altyazılar atlandı: ${err.reason}`);
        break;
      }
      console.warn(`[captions] ${code} altyazı uyarısı: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  return uploaded;
}


