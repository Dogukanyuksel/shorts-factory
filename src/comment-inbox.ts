import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

/**
 * YORUM GELEN KUTUSU — izleyici geri bildiriminden öğrenme döngüsünün ilk halkası.
 *
 * engage.ts kendi videolarımıza gelen yorumların METNİNİ, video kimliğini ve kanalını buraya yazar
 * (kullanıcı adı / kanal kimliği gibi kişisel veri YAZILMAZ). Stok üretim oturumu
 * (`docs/STOCK-PRODUCTION.md` §0) `tools/stock/comments.mts` ile işlenmemiş yorumları okur, haklı
 * eleştirileri sahnede düzeltir ve `docs/LESSONS.md` dosyasına ders + işlenen yorum kimliği olarak yazar.
 */

export const INBOX_PATH = resolve("state", "comments-inbox.json");
const MAX_ENTRIES = 600;
const MAX_TEXT = 1000;

export type InboxEntry = {
  /** "yt:<commentId>" veya "ig:<commentId>" — engagement.json repliedIds ile aynı biçim */
  id: string;
  platform: "youtube" | "instagram";
  channel: string;
  videoId: string;
  /** Yayın kaydının iş kimliği (ör. cannon-fire-vs-drop-seed313) — hangi sahnenin düzeltileceğini gösterir */
  jobId: string;
  title: string;
  text: string;
  likes: number;
  commentedAt: string;
  seenAt: string;
};

export type Inbox = { entries: InboxEntry[] };

export function emptyInbox(): Inbox {
  return { entries: [] };
}

/** Kimliğe göre ekler; aynı yorum tekrar gelirse yalnızca beğeni sayısını günceller. */
export function addToInbox(inbox: Inbox, entry: InboxEntry): boolean {
  const prev = inbox.entries.find((e) => e.id === entry.id);
  if (prev) {
    prev.likes = Math.max(prev.likes, entry.likes);
    return false;
  }
  inbox.entries.push({ ...entry, text: entry.text.slice(0, MAX_TEXT) });
  return true;
}

/** İki kopyayı kimliğe göre birleştirir (safe-git-push yarışında hiçbir yorum kaybolmaz), en yeni MAX_ENTRIES kalır. */
export function mergeInbox(remote: Partial<Inbox>, local: Partial<Inbox>): Inbox {
  const out = emptyInbox();
  for (const e of [...(remote.entries || []), ...(local.entries || [])]) {
    if (e && typeof e.id === "string") addToInbox(out, e);
  }
  out.entries.sort((a, b) => Date.parse(a.commentedAt) - Date.parse(b.commentedAt));
  out.entries = out.entries.slice(-MAX_ENTRIES);
  return out;
}

export async function loadInbox(path = INBOX_PATH): Promise<Inbox> {
  if (!existsSync(path)) return emptyInbox();
  try {
    return mergeInbox({}, JSON.parse(await readFile(path, "utf8")) as Partial<Inbox>);
  } catch {
    return emptyInbox();
  }
}

export async function saveInbox(inbox: Inbox, path = INBOX_PATH): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${JSON.stringify(mergeInbox({}, inbox), null, 2)}\n`, "utf8");
}

/** docs/LESSONS.md içindeki `processed:` satırlarından işlenmiş yorum kimliklerini çıkarır. */
export function processedIdsFromLessons(markdown: string): Set<string> {
  const ids = new Set<string>();
  for (const m of markdown.matchAll(/\b((?:yt|ig):[A-Za-z0-9_-]+)/g)) ids.add(m[1]);
  return ids;
}

export function pendingEntries(inbox: Inbox, processed: Set<string>): InboxEntry[] {
  return inbox.entries.filter((e) => !processed.has(e.id));
}
