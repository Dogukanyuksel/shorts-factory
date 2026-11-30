import { mkdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { encodeFrames, renderIgTagPng, runFfmpeg } from "../holiday/render.js";
import { renderShortMusic, SAMPLE_RATE } from "../holiday/music.js";
import { openHolidayScene } from "../holiday/scene-runner.js";
import { getHolidaySeries, isHolidaySeasonActive } from "../holiday/series.js";
import { mixShortAudio, synthesizeHolidaySfx } from "../holiday/sfx.js";

export type NameGameChannel = "physics" | "explainer";
export const NAME_SHORT_SECONDS = 30;
export const NAME_BRIDGE = "COMMENT YOUR NAME";
export const NAME_BRIDGE_LINE2 = "Most-written name = tomorrow's 3D";

/** "Your Name in 3D": YouTube 1440×2560 60fps + Instagram 1080×1920 30fps (corner tag, no "@"). */
export async function renderNameShort(channel: NameGameChannel, text: string): Promise<{ ytPath: string; igPath: string }> {
  const sr = getHolidaySeries(channel);
  const fps = 60;
  const seconds = NAME_SHORT_SECONDS;
  const dir = resolve("out", "namegame", channel);
  await mkdir(dir, { recursive: true });
  const slug = text.normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase() || "name";
  const base = join(dir, `name-${slug}`);
  const raw = `${base}.raw.mp4`, pcm = `${base}.pcm`, tag = `${base}.igtag.png`;
  const ytPath = `${base}.mp4`, igPath = `${base}-ig.mp4`;
  console.log(`[namegame] ${sr.brandName} — "${text}" 3D isim videosu render ediliyor...`);
  const sc = await openHolidayScene({
    channel, mode: "name", text, width: 1080, height: 1920, fps, seconds, seed: 2027,
    badge: "YOUR NAME IN 3D", bridge: NAME_BRIDGE, line2: NAME_BRIDGE_LINE2, accentCss: sr.accentCss, bridgeSeconds: 3.2,
  });
  try {
    await encodeFrames(sc, { startFrame: 0, frames: seconds * fps, fps, out: raw, crf: 14, preset: "veryfast", label: `name-${slug}`, keyEvery: fps });
    const ev = await sc.events();
    const music = renderShortMusic(channel, 1 + (slug.length % 6), seconds, { melody: isHolidaySeasonActive() });
    await writeFile(pcm, mixShortAudio(music, synthesizeHolidaySfx(ev, seconds)));
  } finally {
    await sc.close();
  }
  await runFfmpeg([
    "-y", "-i", raw, "-f", "s16le", "-ar", String(SAMPLE_RATE), "-ac", "2", "-i", pcm,
    "-vf", "scale=1440:2560:flags=lanczos,setsar=1,format=yuv420p",
    "-c:v", "libx264", "-profile:v", "high", "-level", "5.1", "-preset", "medium", "-crf", "16", "-maxrate", "24M", "-bufsize", "48M",
    "-g", String(fps * 2), "-keyint_min", String(fps), "-sc_threshold", "0", "-r", String(fps),
    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
    "-shortest", "-movflags", "+faststart", ytPath,
  ]);
  await renderIgTagPng(sr.brandName, sr.accentCss, tag, "More 3D on YouTube:");
  await runFfmpeg([
    "-y", "-i", raw, "-f", "s16le", "-ar", String(SAMPLE_RATE), "-ac", "2", "-i", pcm, "-i", tag,
    "-filter_complex", "[0:v]scale=1080:1920:flags=lanczos,setsar=1[v];[v][2:v]overlay=0:128:format=auto,format=yuv420p[out]",
    "-map", "[out]", "-map", "1:a", "-r", "30",
    "-c:v", "libx264", "-profile:v", "high", "-level", "4.0", "-preset", "medium", "-crf", "18", "-maxrate", "7M", "-bufsize", "14M",
    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false", "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2",
    "-shortest", "-movflags", "+faststart", igPath,
  ]);
  await Promise.all([raw, pcm, tag].map((p) => rm(p, { force: true })));
  return { ytPath, igPath };
}
