import { spawn } from "node:child_process";
import { stat } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ffmpegPath: string = require("ffmpeg-static");

export type QcReport = {
  ok: boolean;
  fileSizeBytes: number;
  durationSec: number;
  width: number;
  height: number;
  hasH264Video: boolean;
  hasAacAudio: boolean;
  errors: string[];
};

function probeWithFfmpeg(filePath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const p = spawn(ffmpegPath, ["-i", filePath], { stdio: ["ignore", "ignore", "pipe"] });
    let stderr = "";
    p.stderr.on("data", (d) => { stderr += String(d); });
    p.on("error", reject);
    // ffmpeg -i <file> çıktı dosyası verilmediği için 1 ile çıkar, stderr'de stream bilgisi vardır
    p.on("close", () => resolve(stderr));
  });
}

export function parseFfmpegProbe(stderr: string) {
  const durMatch = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  const durationSec = durMatch
    ? Number(durMatch[1]) * 3600 + Number(durMatch[2]) * 60 + Number(durMatch[3])
    : 0;

  const resMatch = stderr.match(/Video:[^\n]*?,\s*(\d{3,4})x(\d{3,4})/);
  const width = resMatch ? Number(resMatch[1]) : 0;
  const height = resMatch ? Number(resMatch[2]) : 0;

  const hasH264Video = /Video:\s*h264/i.test(stderr);
  const hasAacAudio = /Audio:\s*aac/i.test(stderr);

  return { durationSec, width, height, hasH264Video, hasAacAudio };
}

/**
 * Yayın öncesi otomatik kalite kontrol kapısı (Pre-Publish QC Gate).
 * Bozuk, sessiz, yanlış çözünürlüklü veya 60 sn sınırını aşan videoların yayınlanmasını engeller.
 */
export type QcOptions = {
  width?: number;
  height?: number;
  minSec?: number;
  maxSec?: number;
};

/** Varsayılan: dikey YouTube Shorts / Instagram Reels (1080x1920, 12–59.5 sn). */
export const SHORTS_QC: Required<QcOptions> = { width: 1080, height: 1920, minSec: 12, maxSec: 59.5 };

export async function runVideoQc(filePath: string, opts: QcOptions = {}): Promise<QcReport> {
  const cfg = { ...SHORTS_QC, ...opts };
  const errors: string[] = [];
  const st = await stat(filePath);
  const fileSizeBytes = st.size;

  if (fileSizeBytes < 300_000) {
    errors.push(`Dosya boyutu anormal küçük (${Math.round(fileSizeBytes / 1024)} KB) — siyah/bozuk render olabilir.`);
  }

  const stderr = await probeWithFfmpeg(filePath);
  const parsed = parseFfmpegProbe(stderr);

  if (!parsed.hasH264Video) {
    errors.push("H.264 video akışı bulunamadı.");
  }
  if (!parsed.hasAacAudio) {
    errors.push("AAC ses akışı bulunamadı (sessiz video engellendi).");
  }
  if (parsed.width < cfg.width || parsed.height < cfg.height) {
    errors.push(`Minimum çözünürlük ${cfg.width}x${cfg.height}, bulunan: ${parsed.width}x${parsed.height}`);
  }
  if (parsed.durationSec < cfg.minSec || parsed.durationSec > cfg.maxSec) {
    errors.push(`Video süresi sınır dışında (${parsed.durationSec.toFixed(1)}s; ${cfg.minSec}–${cfg.maxSec}s arası olmalı).`);
  }
  if (parsed.durationSec > 0) {
    const ranges = await centerLumaRanges(filePath, parsed.durationSec);
    if (isEmptyCenter(ranges)) {
      errors.push(`Görüntünün ortası boş (3D sahne çizilmemiş; parlaklık aralıkları ${ranges.join("/")}) — yalnızca HUD var, yayın engellendi.`);
    }
  }

  return {
    ok: errors.length === 0,
    fileSizeBytes,
    ...parsed,
    errors,
  };
}

/** Brightness range (YMAX − YMIN) of the frame centre (60% × 40%, below the top HUD) at one timestamp. */
function centerLumaRange(filePath: string, atSec: number): Promise<number> {
  return new Promise((resolve) => {
    const p = spawn(ffmpegPath, ["-hide_banner", "-ss", atSec.toFixed(2), "-i", filePath, "-frames:v", "1", "-vf", "crop=iw*0.6:ih*0.4:iw*0.2:ih*0.3,signalstats,metadata=print", "-f", "null", "-"], { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    p.stderr.on("data", (d) => { err += String(d); });
    p.on("error", () => resolve(-1));
    p.on("close", () => {
      const lo = err.match(/YMIN=(\d+)/), hi = err.match(/YMAX=(\d+)/);
      resolve(lo && hi ? Number(hi[1]) - Number(lo[1]) : -1);
    });
  });
}

export async function centerLumaRanges(filePath: string, durationSec: number): Promise<number[]> {
  const out: number[] = [];
  for (const k of [0.35, 0.55, 0.75]) out.push(await centerLumaRange(filePath, durationSec * k));
  return out;
}

/**
 * A rendered 3D scene always has real contrast in the middle of the frame (measured: 159–252).
 * A scene that drew nothing (e.g. NaN camera) leaves only the flat background there (measured: 4).
 * Empty only when every sample was measured and all are flat; probe failures (-1) never block.
 */
export function isEmptyCenter(ranges: number[]): boolean {
  return ranges.length > 0 && ranges.every((r) => r >= 0 && r < 40);
}
