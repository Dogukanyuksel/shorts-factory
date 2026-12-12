// İzleyici geri bildirimi: state/comments-inbox.json içinde docs/LESSONS.md'de henüz işlenmemiş yorumları listeler.
// Kullanım: npx tsx tools/stock/comments.mts [--all]
// Her yorum için sahne dosyası da gösterilir; haklı eleştiri → sahneyi düzelt → LESSONS.md'ye ders + `processed:` kimliği yaz.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { loadInbox, pendingEntries, processedIdsFromLessons } from "../../src/comment-inbox.ts";

const lessonsPath = resolve("docs", "LESSONS.md");
const processed = processedIdsFromLessons(existsSync(lessonsPath) ? readFileSync(lessonsPath, "utf8") : "");
const inbox = await loadInbox();
const list = process.argv.includes("--all") ? inbox.entries : pendingEntries(inbox, processed);

function sceneFor(jobId: string, channel: string): string {
  const candidates: string[] = [];
  const niche = jobId.replace(/-seed\d+$/, "");
  if (channel === "physics") candidates.push(`niches/${niche}/scene.html`);
  if (jobId.startsWith("explainer-")) candidates.push(`niches/how-it-works/episodes/${jobId.slice("explainer-".length)}.html`);
  candidates.push(`niches/expansion/${jobId}.html`);
  // Türetilmiş Short'lar (narrative-<kanal>-<konu>-short-N-...) uzun video sahnesinden kesilir
  const m = /^narrative-[a-z]+-(.+?)(?:-short-\d+-.+)?$/.exec(jobId);
  if (m) candidates.push(`niches/longform-deep-dive/ (konu: ${m[1]})`);
  return candidates.find((c) => existsSync(resolve(c))) || candidates[candidates.length - 1];
}

console.log(`Gelen kutusu: ${inbox.entries.length} yorum · işlenmiş: ${processed.size} · listelenen: ${list.length}\n`);
for (const e of [...list].sort((a, b) => b.likes - a.likes || Date.parse(b.commentedAt) - Date.parse(a.commentedAt))) {
  console.log(`${e.id}  [${e.channel}] 👍${e.likes}  ${e.commentedAt.slice(0, 10)}`);
  console.log(`  video: ${e.title}  (https://youtu.be/${e.videoId} · ${e.jobId})`);
  console.log(`  sahne: ${sceneFor(e.jobId, e.channel)}`);
  console.log(`  yorum: ${e.text.replace(/\s+/g, " ").slice(0, 400)}\n`);
}
