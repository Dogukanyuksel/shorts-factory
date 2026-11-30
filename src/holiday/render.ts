import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { chromium } from "playwright-core";
import { CHROMIUM_RENDER_ARGS } from "../webgl-helper.js";
import { renderPlaylistToFile, renderShortMusic, SAMPLE_RATE } from "./music.js";
import { findChrome, openHolidayScene, type OpenScene } from "./scene-runner.js";
import {
  getHolidaySeries,
  MASTER_ACT_SECONDS,
  MASTER_SECONDS,
  SHORT_BRIDGE_SECONDS,
  SHORT_BRIDGE_TEXT,
  SHORT_SECONDS,
  type HolidayChannelId,
} from "./series.js";
import { mixShortAudio, synthesizeHolidaySfx } from "./sfx.js";

const require = createRequire(import.meta.url);
const ffmpegPath: string = require("ffmpeg-static");

export const HOLIDAY_OUT = resolve("out", "holiday");
export const holidayDir = (channel: HolidayChannelId) => resolve(HOLIDAY_OUT, channel);

export function runFfmpeg(args: string[]): Promise<void> {
  return new Promise((ok, no) => {
    const p = spawn(ffmpegPath, ["-hide_banner", "-loglevel", "error", ...args], { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    p.stderr.on("data", (d) => { err = (err + String(d)).slice(-1200); });
    p.on("error", no);
    p.on("close", (c) => (c === 0 ? ok() : no(new Error(`ffmpeg exit ${c}: ${err}`))));
  });
}

/** Pipes rendered JPEG frames into an H.264 encoder. */
export async function encodeFrames(
  sc: OpenScene,
  opts: { startFrame: number; frames: number; fps: number; out: string; crf: number; preset: string; label: string; keyEvery: number; onFrame?: (i: number, buf: Buffer) => Promise<void> },
): Promise<void> {
  const ff = spawn(
    ffmpegPath,
    [
      "-hide_banner", "-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", String(opts.fps), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-preset", opts.preset, "-crf", String(opts.crf), "-pix_fmt", "yuv420p", "-profile:v", "high",
      "-g", String(opts.keyEvery), "-keyint_min", String(opts.keyEvery), "-sc_threshold", "0", "-r", String(opts.fps),
      "-video_track_timescale", String(opts.fps * 1000), "-movflags", "+faststart", opts.out,
    ],
    { stdio: ["pipe", "ignore", "pipe"] },
  );
  let ffErr = "";
  ff.stderr.on("data", (d) => { ffErr = (ffErr + String(d)).slice(-800); });
  const done = new Promise<void>((ok, no) => {
    ff.on("error", no);
    ff.on("close", (c) => (c === 0 ? ok() : no(new Error(`ffmpeg pipe ${c}: ${ffErr}`))));
  });
  const batch = 30;
  const t0 = Date.now();
  let lastLog = 0;
  for (let i = 0; i < opts.frames; i += batch) {
    const count = Math.min(batch, opts.frames - i);
    const frames = await sc.renderFrames(opts.startFrame + i, count);
    for (let k = 0; k < frames.length; k++) {
      if (opts.onFrame) await opts.onFrame(i + k, frames[k]);
      if (!ff.stdin.write(frames[k])) await new Promise((ok) => ff.stdin.once("drain", ok));
    }
    const now = Date.now();
    if (now - lastLog > 30_000 || i + count >= opts.frames) {
      lastLog = now;
      const done01 = (i + count) / opts.frames;
      const el = (now - t0) / 1000;
      console.log(`  [${opts.label}] %${(done01 * 100).toFixed(1)} — ${el.toFixed(0)}s geçti, ~${((el / done01) * (1 - done01) / 60).toFixed(1)} dk kaldı`);
    }
  }
  ff.stdin.end();
  await done;
}

/** Instagram corner tag (no "@" — spec §2) rendered once as a transparent PNG via Chromium. */
export async function renderIgTagPng(brandName: string, accentCss: string, out: string, label = "Full 1-Hour 3D Ambience on YouTube:"): Promise<void> {
  const browser = await chromium.launch({ executablePath: findChrome(), args: CHROMIUM_RENDER_ARGS });
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 120 } });
    const safe = brandName.replace(/[<>&"]/g, "");
    await page.setContent(
      `<html><body style="margin:0;background:transparent"><div style="display:inline-block;margin:24px 0 0 40px;padding:10px 22px;border-radius:26px;` +
        `background:rgba(6,9,16,0.62);border:2px solid ${accentCss};font:800 26px -apple-system,'Segoe UI',Roboto,sans-serif;color:#fff;letter-spacing:0.2px">` +
        `${label.replace(/[<>&"]/g, "")} <span style="color:${accentCss}">${safe}</span></div></body></html>`,
    );
    await page.screenshot({ path: out, omitBackground: true });
  } finally {
    await browser.close();
  }
}

export type HolidayShortRender = { ytPath: string; igPath: string; previewJpg: string; events: number };

/**
 * Renders one interleaved holiday Short:
 *  - YouTube master: 1440×2560 60fps (2K → VP9 tier), music + synced ASMR SFX, -14 LUFS
 *  - Instagram: 1080×1920 30fps Level-4.0 + subtle corner tag
 */
export async function renderHolidayShort(channel: HolidayChannelId, n: number, opts: { fps?: number; seconds?: number } = {}): Promise<HolidayShortRender> {
  const sr = getHolidaySeries(channel);
  const sh = sr.shorts[n - 1];
  if (!sh) throw new Error(`Short ${n} bulunamadı (${channel})`);
  const fps = opts.fps ?? 60;
  const seconds = opts.seconds ?? SHORT_SECONDS;
  const dir = holidayDir(channel);
  await mkdir(dir, { recursive: true });
  const base = join(dir, `short-${String(n).padStart(2, "0")}`);
  const raw = `${base}.raw.mp4`, pcm = `${base}.pcm`, tag = `${base}.igtag.png`;
  const ytPath = `${base}.mp4`, igPath = `${base}-ig.mp4`, previewJpg = `${base}-preview.jpg`;

  console.log(`[holiday] ${sr.brandName} — Short ${n}: "${sh.title}" (${seconds}s @ ${fps}fps)`);
  const sc = await openHolidayScene({
    channel, mode: "short", width: 1080, height: 1920, fps, seconds, short: n, seed: 2026,
    badge: `PART ${n}`, bridge: SHORT_BRIDGE_TEXT, trigger: sh.trigger, accentCss: sr.accentCss, bridgeSeconds: SHORT_BRIDGE_SECONDS,
  });
  let events = 0;
  try {
    const frames = Math.round(seconds * fps);
    const previewAt = Math.round(fps * Math.min(seconds - SHORT_BRIDGE_SECONDS - 1, 18));
    await encodeFrames(sc, {
      startFrame: 0, frames, fps, out: raw, crf: 14, preset: "veryfast", label: `short-${n}`, keyEvery: fps,
      onFrame: async (i, buf) => { if (i === previewAt) await writeFile(previewJpg, buf); },
    });
    const ev = await sc.events();
    events = ev.length;
    const music = renderShortMusic(channel, n, seconds);
    const sfx = synthesizeHolidaySfx(ev, seconds);
    await writeFile(pcm, mixShortAudio(music, sfx));
  } finally {
    await sc.close();
  }
  await runFfmpeg([
    "-y", "-i", raw, "-f", "s16le", "-ar", String(SAMPLE_RATE), "-ac", "2", "-i", pcm,
    "-vf", "scale=1440:2560:flags=lanczos,setsar=1,format=yuv420p",
    "-c:v", "libx264", "-profile:v", "high", "-level", "5.1", "-preset", "medium", "-crf", "16",
    "-maxrate", "24M", "-bufsize", "48M", "-g", String(fps * 2), "-keyint_min", String(fps), "-sc_threshold", "0", "-r", String(fps),
    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-shortest", "-movflags", "+faststart",
    ytPath,
  ]);
  await renderIgTagPng(sr.brandName, sr.accentCss, tag);
  await runFfmpeg([
    "-y", "-i", raw, "-f", "s16le", "-ar", String(SAMPLE_RATE), "-ac", "2", "-i", pcm, "-i", tag,
    "-filter_complex", "[0:v]scale=1080:1920:flags=lanczos,setsar=1[v];[v][2:v]overlay=0:128:format=auto,format=yuv420p[out]",
    "-map", "[out]", "-map", "1:a", "-r", "30",
    "-c:v", "libx264", "-profile:v", "high", "-level", "4.0", "-preset", "medium", "-crf", "18", "-maxrate", "7M", "-bufsize", "14M",
    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.84:level=false", "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2", "-shortest", "-movflags", "+faststart",
    igPath,
  ]);
  await Promise.all([raw, pcm, tag].map((p) => rm(p, { force: true })));
  console.log(`[holiday] TAMAM: ${ytPath} (+ IG: ${igPath}, ${events} SFX olayı)`);
  return { ytPath, igPath, previewJpg, events };
}

export const segmentPath = (channel: HolidayChannelId, seg: number) => join(holidayDir(channel), `master-seg-${seg}.mp4`);

/**
 * Renders one time-slice of the 1-hour master (default 4 × 15 min). Because every visual state is a
 * pure function of absolute time, slices from different machines concatenate seamlessly (stream copy).
 * `limitSeconds` renders only the first N seconds of the slice (CI smoke tests).
 */
export async function renderMasterSegment(
  channel: HolidayChannelId,
  seg: number,
  opts: { segments?: number; fps?: number; limitSeconds?: number; quality?: number } = {},
): Promise<string> {
  const segments = opts.segments ?? MASTER_SECONDS / MASTER_ACT_SECONDS;
  const fps = opts.fps ?? 30;
  if (MASTER_SECONDS % segments !== 0 || seg < 0 || seg >= segments) throw new Error(`Geçersiz segment ${seg}/${segments}`);
  const segSeconds = MASTER_SECONDS / segments;
  const frames = Math.round((opts.limitSeconds ? Math.min(opts.limitSeconds, segSeconds) : segSeconds) * fps);
  await mkdir(holidayDir(channel), { recursive: true });
  const out = segmentPath(channel, seg);
  console.log(`[holiday-master] ${channel} segment ${seg + 1}/${segments}: ${(frames / fps / 60).toFixed(1)} dk @ ${fps}fps 1920×1080`);
  const sc = await openHolidayScene({ channel, mode: "master", width: 1920, height: 1080, fps, seconds: segSeconds, masterSeconds: MASTER_SECONDS, seed: 2026, quality: opts.quality });
  try {
    await encodeFrames(sc, {
      startFrame: Math.round(seg * segSeconds * fps), frames, fps, out, crf: 18, preset: "medium", label: `${channel}-seg${seg}`, keyEvery: fps * 2,
    });
  } finally {
    await sc.close();
  }
  return out;
}

/** Concatenates segments (stream copy — zero re-encode), adds the 1-hour carol playlist and normalizes to -14 LUFS. */
export async function stitchMaster(channel: HolidayChannelId, opts: { segments?: number } = {}): Promise<string> {
  const segments = opts.segments ?? MASTER_SECONDS / MASTER_ACT_SECONDS;
  const dir = holidayDir(channel);
  const list = join(dir, "concat.txt");
  const paths = Array.from({ length: segments }, (_, i) => segmentPath(channel, i));
  for (const p of paths) if (!existsSync(p)) throw new Error(`Eksik master segmenti: ${p}`);
  await writeFile(list, paths.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join("\n") + "\n");
  // Duration from the slices themselves — no intermediate 1-hour video copy (masters can be ~8 GB; runner disks are small)
  let dur = 0;
  for (const p of paths) dur += await probeDurationSec(p);
  console.log(`[holiday-master] ${segments} segment = ${(dur / 60).toFixed(2)} dk — müzik sentezleniyor...`);
  const pcm = join(dir, "master-music.pcm");
  await renderPlaylistToFile(channel, dur, pcm);
  const out = join(dir, "master.mp4");
  const ln = await measureLoudnorm(pcm);
  await runFfmpeg([
    "-y", "-f", "concat", "-safe", "0", "-i", list, "-f", "s16le", "-ar", String(SAMPLE_RATE), "-ac", "2", "-i", pcm,
    "-map", "0:v", "-map", "1:a", "-c:v", "copy",
    "-af", `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${ln.input_i}:measured_TP=${ln.input_tp}:measured_LRA=${ln.input_lra}:measured_thresh=${ln.input_thresh}:offset=${ln.target_offset}:linear=true,alimiter=limit=0.84:level=false`,
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
    "-shortest", "-movflags", "+faststart", out,
  ]);
  await Promise.all([pcm, list].map((p) => rm(p, { force: true })));
  const st = await stat(out);
  console.log(`[holiday-master] TAMAM: ${out} (${(st.size / 1024 / 1024).toFixed(0)} MB)`);
  return out;
}

/** Thumbnail: clean dark-studio hero render (Act 1 fully lit tree), thin channel-accent frame, zero text. */
export async function renderMasterThumbnail(channel: HolidayChannelId): Promise<string> {
  const sr = getHolidaySeries(channel);
  const sc = await openHolidayScene({ channel, mode: "master", width: 1280, height: 720, fps: 30, seconds: 1, masterSeconds: MASTER_SECONDS, seed: 2026 });
  const dir = holidayDir(channel);
  await mkdir(dir, { recursive: true });
  const raw = join(dir, "thumb-raw.jpg"), out = join(dir, "master-thumb.jpg");
  try {
    const [buf] = await sc.renderFrames(Math.round(760 * 30), 1);
    await writeFile(raw, buf);
  } finally {
    await sc.close();
  }
  const hex = sr.accentCss.replace("#", "0x");
  await runFfmpeg(["-y", "-i", raw, "-vf", `eq=contrast=1.06:saturation=1.08,drawbox=x=0:y=0:w=iw:h=ih:color=${hex}@0.95:t=10`, "-q:v", "2", out]);
  await rm(raw, { force: true });
  return out;
}

/** loudnorm pass 1 on raw PCM (audio only → fast even for 1 hour). */
export async function measureLoudnorm(pcm: string): Promise<Record<"input_i" | "input_tp" | "input_lra" | "input_thresh" | "target_offset", string>> {
  const stderr = await new Promise<string>((ok, no) => {
    const p = spawn(ffmpegPath, ["-hide_banner", "-nostats", "-f", "s16le", "-ar", String(SAMPLE_RATE), "-ac", "2", "-i", pcm, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    p.stderr.on("data", (d) => { err += String(d); });
    p.on("error", no);
    p.on("close", (c) => (c === 0 ? ok(err) : no(new Error(`loudnorm ölçümü başarısız: ${err.slice(-400)}`))));
  });
  const m = /\{[\s\S]*\}/.exec(stderr);
  if (!m) throw new Error("loudnorm JSON çıktısı okunamadı");
  const j = JSON.parse(m[0]) as Record<string, string>;
  return { input_i: j.input_i, input_tp: j.input_tp, input_lra: j.input_lra, input_thresh: j.input_thresh, target_offset: j.target_offset };
}

export async function probeDurationSec(file: string): Promise<number> {
  const stderr = await new Promise<string>((ok) => {
    const p = spawn(ffmpegPath, ["-hide_banner", "-i", file], { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    p.stderr.on("data", (d) => { err += String(d); });
    p.on("close", () => ok(err));
  });
  const m = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(stderr);
  if (!m) throw new Error(`Süre okunamadı: ${file}`);
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
}

export async function readJsonIfExists<T>(p: string): Promise<T | null> {
  if (!existsSync(p)) return null;
  return JSON.parse(await readFile(p, "utf8")) as T;
}
