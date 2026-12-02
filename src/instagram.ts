import { spawn } from "node:child_process";
import { readFile, stat, unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import ffmpegStatic from "ffmpeg-static";
import { fetchWithRetry } from "./devops.js";

export type InstagramCredentials = {
  igUserId: string;
  accessToken: string;
};

export type InstagramUploadResult = {
  mediaId: string;
  containerId: string;
};

const GRAPH_VERSION = "v21.0";
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;

/** Instagram'da "…devamı"ndan önce görünen karakter sayısı (yaklaşık). */
export const IG_PREVIEW_CHARS = 125;

export function buildInstagramCaption(title: string, description: string): string {
  // YouTube'a özel #shorts etiketini temizle, Instagram Reels için temiz İngilizce caption üret
  const cleanTitle = title.replace(/#shorts\b/gi, "").replace(/\s{2,}/g, " ").trim();
  const cleanDesc = description.replace(/#shorts\b/gi, "#reels").trim();

  // İLK 125 KARAKTER KURALI: "…devamı"ndan önce başlık + merak/görev cümlesi görünsün.
  // Açıklamanın ilk anlamlı cümlesini (hashtag/anket olmayan) başlığın hemen altına al.
  const lines = cleanDesc.split("\n");
  const hookIdx = lines.findIndex((l) => l.trim() && !/^\s*(#|vote next|✨)/i.test(l));
  let hook = "";
  let rest = cleanDesc;
  if (hookIdx >= 0) {
    const line = lines[hookIdx].trim();
    const budget = IG_PREVIEW_CHARS - cleanTitle.length - 1;
    // Son tam cümleyi (". ? ! 👇" ile biten) bütçeye sığdır; sığmazsa bu alanı boş bırak
    const sentences = line.match(/[^.?!👇]+[.?!👇]+|[^.?!👇]+$/gu) || [line];
    for (const s of sentences) {
      if ((hook + s).trim().length > budget) break;
      hook += s;
    }
    hook = hook.trim();
    if (hook) {
      const remaining = line.slice(line.indexOf(hook) + hook.length).trim();
      lines[hookIdx] = remaining;
      rest = lines.join("\n").replace(/^\s*\n+/, "").replace(/\n{3,}/g, "\n\n").trim();
    }
  }

  // Takipçi kazanımı: açık takip çağrısı (yoksa ekle) — referans viral hesapların ortak kalıbı
  const followCta = /follow for/i.test(cleanDesc) ? "" : "\n\n✨ Follow for a new one every day";
  const head = hook ? `${cleanTitle}\n${hook}` : cleanTitle;
  const combined = `${head}${rest ? `\n\n${rest}` : ""}${followCta}`;
  return combined.slice(0, 2200);
}

async function waitForContainerReady(
  containerId: string,
  accessToken: string,
  maxWaitMs = 180_000,
): Promise<void> {
  const deadline = Date.now() + maxWaitMs;
  while (Date.now() < deadline) {
    const url = `${GRAPH_BASE}/${encodeURIComponent(containerId)}?fields=status_code,status`;
    const res = await fetchWithRetry(
      url,
      { headers: { Authorization: `Bearer ${accessToken}` } },
      { retries: 2, timeoutMs: 20_000 },
    );
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`Instagram container durum sorgusu hatası (${res.status}): ${text.slice(0, 400)}`);
    }
    const json = JSON.parse(text) as { status_code?: string; status?: string };
    if (json.status_code === "FINISHED") return;
    if (json.status_code === "ERROR" || json.status_code === "EXPIRED") {
      throw new Error(`Instagram Reels işleme başarısız (${json.status_code}): ${json.status || text}`);
    }
    await new Promise((r) => setTimeout(r, 5_000));
  }
  throw new Error("Instagram Reels container zaman aşımına uğradı.");
}

async function transcodeForInstagramReels(inputPath: string): Promise<string | null> {
  const ffmpegPath = (ffmpegStatic as unknown as string) || "ffmpeg";
  const outPath = join(tmpdir(), `ig-reels-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.mp4`);
  try {
    await new Promise<void>((ok, no) => {
      const p = spawn(
        ffmpegPath,
        [
          "-y",
          "-i", inputPath,
          "-vf", "scale=1080:1920:flags=lanczos,setsar=1,format=yuv420p",
          "-r", "30",
          "-c:v", "libx264",
          "-profile:v", "high",
          "-level", "4.0",
          "-preset", "fast",
          "-crf", "18",
          "-maxrate", "7M",
          "-bufsize", "14M",
          "-c:a", "aac",
          "-b:a", "128k",
          "-ar", "48000",
          "-ac", "2",
          "-movflags", "+faststart",
          outPath,
        ],
        { stdio: ["ignore", "ignore", "pipe"] },
      );
      let err = "";
      p.stderr.on("data", (d) => { err = (err + String(d)).slice(-500); });
      p.on("error", no);
      p.on("close", (c) => (c === 0 ? ok() : no(new Error(`ffmpeg ig-transcode exit ${c}: ${err}`))));
    });
    return outPath;
  } catch (err) {
    console.warn("[instagram] IG-safe transcode uyarısı, orijinal dosya ile devam ediliyor:", err instanceof Error ? err.message : String(err));
    await unlink(outPath).catch(() => {});
    return null;
  }
}

/**
 * Meta Graph API Resumable Upload ile doğrudan yerel MP4 dosyasını Instagram Reels olarak yayınlar.
 * Harici dosya sunucusu / S3 gerektirmez. 2K 60fps YouTube master'larını Meta uyumlu 1080p 30fps Level-4.0 MP4'e çevirir.
 */
export async function uploadReelToInstagram(
  filePath: string,
  caption: string,
  creds: InstagramCredentials,
): Promise<InstagramUploadResult> {
  const igTmpPath = await transcodeForInstagramReels(filePath);
  const uploadPath = igTmpPath ?? filePath;
  try {
    const fileStat = await stat(uploadPath);
    const videoBytes = await readFile(uploadPath);

  // 1) Resumable Reels container başlat
  // 1-3) Container oluştur, binary yükle ve işlemeyi bekle (Meta geçici 400 ProcessingFailedError için 3 deneme)
  let containerId = "";
  let lastUploadErr: unknown = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const initBody = new URLSearchParams({
        media_type: "REELS",
        upload_type: "resumable",
        caption,
        share_to_feed: "true",
        access_token: creds.accessToken,
      });

      const initRes = await fetch(`${GRAPH_BASE}/${encodeURIComponent(creds.igUserId)}/media`, {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: initBody,
        signal: AbortSignal.timeout(30_000),
      });
      const initText = await initRes.text();
      if (!initRes.ok) {
        throw new Error(`Instagram Reels init hatası (${initRes.status}): ${initText.slice(0, 500)}`);
      }

      const initJson = JSON.parse(initText) as { id?: string; uri?: string };
      if (!initJson.id || !initJson.uri) {
        throw new Error(`Instagram init yanıtında id/uri eksik: ${initText.slice(0, 300)}`);
      }

      const uploadRes = await fetch(initJson.uri, {
        method: "POST",
        headers: {
          Authorization: `OAuth ${creds.accessToken}`,
          offset: "0",
          file_size: String(fileStat.size),
          "content-type": "application/octet-stream",
        },
        body: videoBytes,
        signal: AbortSignal.timeout(300_000),
      });
      const uploadText = await uploadRes.text();
      if (!uploadRes.ok) {
        throw new Error(`Instagram Reels binary yükleme hatası (${uploadRes.status}): ${uploadText.slice(0, 500)}`);
      }

      await waitForContainerReady(initJson.id, creds.accessToken);
      containerId = initJson.id;
      lastUploadErr = null;
      break;
    } catch (err) {
      lastUploadErr = err;
      if (attempt < 3) {
        const waitMs = attempt * 6000;
        console.warn(`[instagram] Deneme ${attempt}/3 başarısız, ${waitMs / 1000}s sonra yeni container ile tekrar deneniyor...`);
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }
  }
  if (!containerId) {
    throw lastUploadErr instanceof Error ? lastUploadErr : new Error(String(lastUploadErr));
  }

  // 4) Reels'i yayınla
  const pubBody = new URLSearchParams({
    creation_id: containerId,
    access_token: creds.accessToken,
  });
  const pubRes = await fetch(`${GRAPH_BASE}/${encodeURIComponent(creds.igUserId)}/media_publish`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: pubBody,
    signal: AbortSignal.timeout(30_000),
  });
  const pubText = await pubRes.text();
  if (!pubRes.ok) {
    throw new Error(`Instagram Reels publish hatası (${pubRes.status}): ${pubText.slice(0, 500)}`);
  }
  const pubJson = JSON.parse(pubText) as { id?: string };
  if (!pubJson.id) {
    throw new Error(`Instagram publish yanıtında media ID yok: ${pubText.slice(0, 300)}`);
  }

  return { mediaId: pubJson.id, containerId };
  } finally {
    if (igTmpPath) {
      await unlink(igTmpPath).catch(() => {});
    }
  }
}

/**
 * Yayınlanan Instagram Reels videosuna otomatik ilk yorum (A/B anketi) atar.
 */
export async function postInstagramComment(
  mediaId: string,
  message: string,
  creds: InstagramCredentials,
): Promise<string> {
  const body = new URLSearchParams({
    message: message.slice(0, 1000),
    access_token: creds.accessToken,
  });
  const res = await fetch(`${GRAPH_BASE}/${encodeURIComponent(mediaId)}/comments`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
    signal: AbortSignal.timeout(20_000),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Instagram yorum hatası (${res.status}): ${text.slice(0, 400)}`);
  }
  const json = JSON.parse(text) as { id?: string };
  return json.id || "";
}

/**
 * Instagram Reels videosundaki son yorumları çeker (A/B anket oylarını saymak için).
 */
export async function fetchInstagramComments(
  mediaId: string,
  creds: InstagramCredentials,
  limit = 100,
): Promise<string[]> {
  const url = `${GRAPH_BASE}/${encodeURIComponent(mediaId)}/comments?fields=text&limit=${limit}`;
  const res = await fetchWithRetry(
    url,
    { headers: { Authorization: `Bearer ${creds.accessToken}` } },
    { retries: 2, timeoutMs: 20_000 },
  );
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Instagram yorum okuma hatası (${res.status}): ${text.slice(0, 400)}`);
  }
  const json = JSON.parse(text) as { data?: Array<{ text?: string }> };
  return (json.data || []).map((c) => (c.text || "").trim()).filter(Boolean);
}

const VOTE_STOPWORDS = new Set([
  "the", "and", "for", "with", "from", "into", "your", "you", "this", "that", "inside", "how", "what", "why",
  "does", "work", "works", "vs", "versus", "one", "sync", "effect", "test", "real", "full", "physics",
]);

function voteTokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
}

/** Şık adının ayırt edici anahtar kelimeleri (≥4 harf, tekil, dolgu kelimeleri hariç). */
function labelKeywords(label: string): Set<string> {
  return new Set(voteTokens(label).filter((w) => w.length >= 4 && !VOTE_STOPWORDS.has(w) && !/^\d+$/.test(w)));
}

/** Yorumda tek harfli A/B oyu var mı? ("A", "a!", "A please", "definitely A", "A 🔥", "AAA", "Team B") */
function letterVote(raw: string, letter: "A" | "B"): boolean {
  const lower = letter.toLowerCase();
  const words = raw.replace(/[^A-Za-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
  if (words.length === 0) return false;
  const isLetter = (w: string) => new RegExp(`^${letter}+$`).test(w);
  // Çok kısa yorum: küçük harf de olur ("a!", "b pls")
  if (words.length <= 2 && words.some((w) => new RegExp(`^(${letter}+|${lower}+)$`).test(w))) return true;
  if (letter === "B") return words.some(isLetter);
  // "A" cümle başında büyük harfli artikel olabilir ("A great video"): yalnız ilk kelime değilse say
  return words.slice(1).some(isLetter);
}

/**
 * Yorumlardaki A ve B oylarını sayar (kendi "VOTE NEXT..." bot yorumumuzu otomatik eler).
 * Kabul edilenler: tek harf (A / a! / AAA / "A please" / "definitely A"), "option A" / "vote A",
 * ve şık adındaki ayırt edici bir kelime (büyük/küçük harf ve tekil/çoğul fark etmez: "metronomes", "monty hall").
 */
export function tallyABVotes(
  comments: string[],
  labelA: string,
  labelB: string,
): { votesA: number; votesB: number; winner: "A" | "B" | null } {
  let votesA = 0;
  let votesB = 0;
  const kwA = labelKeywords(labelA);
  const kwB = labelKeywords(labelB);
  for (const w of [...kwA]) if (kwB.has(w)) { kwA.delete(w); kwB.delete(w); }

  for (const raw of comments) {
    const t = raw.trim();
    const low = t.toLowerCase();
    // Kendi anket yorumumuzu sayma
    if (low.includes("vote next") || (low.includes("a)") && low.includes("b)"))) continue;

    const toks = new Set(voteTokens(t));
    const pickA =
      letterVote(t, "A") ||
      /\b(option|vote|team|pick|choose)\s*a\b|^a\)/i.test(low) ||
      [...kwA].some((w) => toks.has(w));
    const pickB =
      letterVote(t, "B") ||
      /\b(option|vote|team|pick|choose)\s*b\b|^b\)/i.test(low) ||
      [...kwB].some((w) => toks.has(w));

    if (pickA && !pickB) votesA++;
    else if (pickB && !pickA) votesB++;
  }

  if (votesA === 0 && votesB === 0) return { votesA, votesB, winner: null };
  return { votesA, votesB, winner: votesB > votesA ? "B" : "A" };
}

// ─────────── ETKİLEŞİM: kendi Reels'lerimizdeki yorumlara yanıt ───────────

export type InstagramComment = {
  id: string;
  username: string;
  text: string;
  timestamp: string;
  replyUsernames: string[];
};

/** Hesabın kendi kullanıcı adı (kendi yorumlarımızı ayırt etmek için). */
export async function getInstagramUsername(creds: InstagramCredentials): Promise<string> {
  const res = await fetchWithRetry(
    `${GRAPH_BASE}/${encodeURIComponent(creds.igUserId)}?fields=username`,
    { headers: { Authorization: `Bearer ${creds.accessToken}` } },
    { retries: 2, timeoutMs: 20_000 },
  );
  const text = await res.text();
  if (!res.ok) throw new Error(`Instagram kullanıcı adı okunamadı (${res.status}): ${text.slice(0, 300)}`);
  return (JSON.parse(text) as { username?: string }).username || "";
}

/** Bir Reels'in yorumları + her yoruma kimlerin yanıt verdiği. */
export async function fetchInstagramCommentsDetailed(mediaId: string, creds: InstagramCredentials, limit = 50): Promise<InstagramComment[]> {
  const url = `${GRAPH_BASE}/${encodeURIComponent(mediaId)}/comments?fields=id,text,username,timestamp,replies{username}&limit=${limit}`;
  const res = await fetchWithRetry(url, { headers: { Authorization: `Bearer ${creds.accessToken}` } }, { retries: 2, timeoutMs: 20_000 });
  const text = await res.text();
  if (!res.ok) throw new Error(`Instagram yorum okuma hatası (${res.status}): ${text.slice(0, 300)}`);
  const json = JSON.parse(text) as {
    data?: Array<{ id?: string; text?: string; username?: string; timestamp?: string; replies?: { data?: Array<{ username?: string }> } }>;
  };
  return (json.data || [])
    .filter((c) => c.id && c.text)
    .map((c) => ({
      id: c.id!,
      username: c.username || "",
      text: (c.text || "").trim(),
      timestamp: c.timestamp || "",
      replyUsernames: (c.replies?.data || []).map((r) => r.username || ""),
    }));
}

/** Kendi Reels'imizdeki bir yoruma yanıt verir (instagram_manage_comments izni gerekir). */
export async function replyToInstagramComment(commentId: string, message: string, creds: InstagramCredentials): Promise<string> {
  const body = new URLSearchParams({ message: message.slice(0, 1000), access_token: creds.accessToken });
  const res = await fetch(`${GRAPH_BASE}/${encodeURIComponent(commentId)}/replies`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
    signal: AbortSignal.timeout(20_000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Instagram yanıt hatası (${res.status}): ${text.slice(0, 300)}`);
  return (JSON.parse(text) as { id?: string }).id || "";
}
