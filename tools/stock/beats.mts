// Kinetic Lab (physics) anlatı zamanlaması: render.ts anlatımı TEK ses izi olarak sentezler (+0.25 s giriş).
// Sahnedeki B{} vuruş zamanları ve altyazı geçişleri bu ölçümden alınır.
//
//   npx tsx tools/stock/beats.mts '["Satır 1.", "Satır 2.", ...]'
//
// Çıktı: toplam süre + her satırın başlangıç saniyesi (B{} için) + karakter sayısı.
// Video süresi (catalog `seconds`) = ceil(toplam + 0.25 + 1.5). Hedef toplam ≈ 28–32 s; uzunsa metni kısalt.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import ffmpegPath from "ffmpeg-static";
import { synthesizeVoice } from "../../src/voice.ts";

const lines: string[] = JSON.parse(process.argv[2] ?? "[]");
if (!Array.isArray(lines) || lines.length === 0) {
  console.error("Kullanım: npx tsx tools/stock/beats.mts '[\"line 1\", \"line 2\"]'");
  process.exit(2);
}
mkdirSync("out/beats", { recursive: true });
const dur = (f: string): number => {
  const e = execFileSync("bash", ["-c", `"${ffmpegPath}" -i "${f}" 2>&1 | grep Duration || true`]).toString();
  const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(e);
  if (!m) throw new Error(`Süre okunamadı: ${f}`);
  return Number(m[3]) + 60 * Number(m[2]);
};
const per: number[] = [];
for (let i = 0; i < lines.length; i++) per.push(dur(await synthesizeVoice(lines[i], `out/beats/line-${i}.mp3`, "physics")));
const full = dur(await synthesizeVoice(lines.join(" "), "out/beats/full.mp3", "physics"));
const sum = per.reduce((a, b) => a + b, 0);
let acc = 0;
const starts = per.map((d) => {
  const s = acc;
  acc += d;
  return Number((0.25 + (s * full) / sum).toFixed(2));
});
console.log(JSON.stringify({ full: Number(full.toFixed(2)), starts, chars: lines.join(" ").length, seconds: Math.ceil(full + 0.25 + 1.5) }));
