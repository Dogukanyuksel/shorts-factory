/**
 * Holiday instrumental music synthesizer — 100% original renditions of PUBLIC-DOMAIN carols
 * (compositions pre-1900; the recordings are synthesized here, so no third-party recording / Content ID risk).
 * Channel styles: physics = soft piano + ambient pads, explainer = warm acoustic guitar,
 * bio = sleep-friendly strings & piano, wealth = hotel-lobby jazz piano with walking bass.
 * Pure function of (channel, variant) → deterministic; 1-hour playlists stream to disk song by song.
 */
import { open } from "node:fs/promises";
import type { HolidayChannelId } from "./series.js";

export const SAMPLE_RATE = 48000;

type Note = [midi: number, beats: number];
type Chord = [root: number, quality: "M" | "m" | "7"];
export interface Song {
  name: string;
  beatsPerBar: number;
  bpm: number;
  pickup: number;
  transpose: number;
  melody: Note[];
  chords: Chord[];
}

const C = 60, D = 62, E = 64, F = 65, G = 67, A = 69, B = 71;
const C5 = 72, D5 = 74, E5 = 76, F5 = 77, Fs5 = 78, G5 = 79, A5 = 81, B5 = 83, C6 = 84;
const cM: Chord = [48, "M"], fM: Chord = [53, "M"], gM: Chord = [55, "M"], g7: Chord = [55, "7"], d7: Chord = [50, "7"], aMin: Chord = [57, "m"];

export const SONGS: Song[] = [
  {
    name: "Silent Night", beatsPerBar: 3, bpm: 58, pickup: 0, transpose: 0,
    melody: [
      [G, 1.5], [A, 0.5], [G, 1], [E, 3], [G, 1.5], [A, 0.5], [G, 1], [E, 3],
      [D5, 2], [D5, 1], [B, 3], [C5, 2], [C5, 1], [G, 3],
      [A, 2], [A, 1], [C5, 1.5], [B, 0.5], [A, 1], [G, 1.5], [A, 0.5], [G, 1], [E, 3],
      [A, 2], [A, 1], [C5, 1.5], [B, 0.5], [A, 1], [G, 1.5], [A, 0.5], [G, 1], [E, 3],
      [D5, 2], [D5, 1], [F5, 1.5], [D5, 0.5], [B, 1], [C5, 3], [E5, 3],
      [C5, 1.5], [G, 0.5], [E, 1], [G, 1.5], [F, 0.5], [D, 1], [C, 6],
    ],
    chords: [cM, cM, cM, cM, gM, gM, cM, cM, fM, fM, cM, cM, fM, fM, cM, cM, gM, gM, cM, cM, cM, g7, cM, cM],
  },
  {
    name: "Jingle Bells", beatsPerBar: 4, bpm: 96, pickup: 0, transpose: 0,
    melody: [
      [G, 1], [E5, 1], [D5, 1], [C5, 1], [G, 3], [G, 0.5], [G, 0.5], [G, 1], [E5, 1], [D5, 1], [C5, 1], [A, 4],
      [A, 1], [F5, 1], [E5, 1], [D5, 1], [B, 4], [G5, 1], [G5, 1], [F5, 1], [D5, 1], [E5, 4],
      [G, 1], [E5, 1], [D5, 1], [C5, 1], [G, 4], [G, 1], [E5, 1], [D5, 1], [C5, 1], [A, 3], [A, 1],
      [A, 1], [F5, 1], [E5, 1], [D5, 1], [G5, 1], [G5, 1], [G5, 1], [G5, 1], [A5, 1], [G5, 1], [F5, 1], [D5, 1], [C5, 2], [G5, 2],
      [E5, 1], [E5, 1], [E5, 2], [E5, 1], [E5, 1], [E5, 2], [E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5], [E5, 4],
      [F5, 1], [F5, 1], [F5, 1.5], [F5, 0.5], [F5, 1], [E5, 1], [E5, 1], [E5, 0.5], [E5, 0.5], [E5, 1], [D5, 1], [D5, 1], [E5, 1], [D5, 2], [G5, 2],
      [E5, 1], [E5, 1], [E5, 2], [E5, 1], [E5, 1], [E5, 2], [E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5], [E5, 4],
      [F5, 1], [F5, 1], [F5, 1], [F5, 1], [F5, 1], [E5, 1], [E5, 1], [E5, 0.5], [E5, 0.5], [G5, 1], [G5, 1], [F5, 1], [D5, 1], [C5, 4],
    ],
    chords: [cM, cM, cM, fM, fM, gM, gM, cM, cM, cM, cM, fM, fM, gM, g7, cM, cM, cM, cM, cM, fM, cM, d7, gM, cM, cM, cM, cM, fM, cM, g7, cM],
  },
  {
    name: "We Wish You a Merry Christmas", beatsPerBar: 3, bpm: 100, pickup: 1, transpose: -5,
    melody: [
      [G, 1], [C5, 1], [C5, 0.5], [D5, 0.5], [C5, 0.5], [B, 0.5], [A, 1], [A, 1], [A, 1],
      [D5, 1], [D5, 0.5], [E5, 0.5], [D5, 0.5], [C5, 0.5], [B, 1], [G, 1], [G, 1],
      [E5, 1], [E5, 0.5], [F5, 0.5], [E5, 0.5], [D5, 0.5], [C5, 1], [A, 1], [G, 0.5], [G, 0.5], [A, 1], [D5, 1], [B, 1], [C5, 2], [G, 1],
      [C5, 1], [C5, 1], [C5, 1], [B, 2], [B, 1], [C5, 1], [B, 1], [A, 1], [G, 2], [D5, 1],
      [E5, 1], [D5, 1], [C5, 1], [G5, 1], [G, 1], [G, 0.5], [G, 0.5], [A, 1], [D5, 1], [B, 1], [C5, 3],
    ],
    chords: [cM, fM, d7, gM, [52, "7"], aMin, fM, cM, cM, gM, aMin, gM, cM, cM, gM, cM],
  },
  {
    name: "Deck the Halls", beatsPerBar: 4, bpm: 92, pickup: 0, transpose: -12,
    melody: [
      [G5, 1.5], [F5, 0.5], [E5, 1], [D5, 1], [C5, 1], [D5, 1], [E5, 1], [C5, 1], [D5, 0.5], [E5, 0.5], [F5, 0.5], [D5, 0.5], [E5, 1.5], [D5, 0.5], [C5, 1], [B, 1], [C5, 2],
      [G5, 1.5], [F5, 0.5], [E5, 1], [D5, 1], [C5, 1], [D5, 1], [E5, 1], [C5, 1], [D5, 0.5], [E5, 0.5], [F5, 0.5], [D5, 0.5], [E5, 1.5], [D5, 0.5], [C5, 1], [B, 1], [C5, 2],
      [D5, 1.5], [E5, 0.5], [F5, 1], [D5, 1], [E5, 1.5], [F5, 0.5], [G5, 1], [D5, 1], [E5, 0.5], [Fs5, 0.5], [G5, 1], [A5, 0.5], [B5, 0.5], [C6, 1], [B5, 1], [A5, 1], [G5, 2],
      [G5, 1.5], [F5, 0.5], [E5, 1], [D5, 1], [C5, 1], [D5, 1], [E5, 1], [C5, 1], [A5, 0.5], [A5, 0.5], [A5, 0.5], [A5, 0.5], [G5, 1.5], [F5, 0.5], [E5, 1], [D5, 1], [C5, 2],
    ],
    chords: [cM, cM, gM, cM, cM, cM, gM, cM, gM, cM, [50, "M"], gM, cM, cM, fM, cM],
  },
  {
    name: "O Christmas Tree", beatsPerBar: 3, bpm: 72, pickup: 1, transpose: 0,
    melody: [
      [G, 1], [C5, 0.75], [C5, 0.25], [C5, 1.5], [D5, 0.5], [E5, 0.75], [E5, 0.25], [E5, 1.5], [E5, 0.5], [D5, 0.5], [E5, 0.5], [F5, 1], [B, 1], [D5, 1], [C5, 1], [G, 1],
      [C5, 0.75], [C5, 0.25], [C5, 1.5], [D5, 0.5], [E5, 0.75], [E5, 0.25], [E5, 1.5], [E5, 0.5], [D5, 0.5], [E5, 0.5], [F5, 1], [B, 1], [D5, 1], [C5, 2],
    ],
    chords: [cM, cM, g7, cM, cM, cM, g7, cM],
  },
  {
    name: "Joy to the World", beatsPerBar: 4, bpm: 80, pickup: 0, transpose: -12,
    melody: [
      [C6, 1], [B5, 0.75], [A5, 0.25], [G5, 1.5], [F5, 0.5], [E5, 1], [D5, 1], [C5, 1.5], [G5, 0.5],
      [A5, 1.5], [A5, 0.5], [B5, 1.5], [B5, 0.5], [C6, 1.5], [C6, 0.5], [C6, 0.5], [B5, 0.5], [A5, 0.5], [G5, 0.5],
      [G5, 0.75], [F5, 0.25], [E5, 1], [E5, 0.5], [E5, 0.5], [E5, 0.5], [E5, 0.5], [E5, 0.25], [F5, 0.25], [G5, 1.5], [F5, 0.25], [E5, 0.25], [D5, 0.5], [D5, 0.5], [D5, 0.5],
      [D5, 0.25], [E5, 0.25], [F5, 1.5], [E5, 0.25], [D5, 0.25], [C5, 0.5], [C6, 1], [A5, 0.5], [G5, 0.75], [F5, 0.25], [E5, 0.5], [F5, 0.5], [E5, 1], [D5, 0.5], [C5, 4],
    ],
    chords: [cM, cM, gM, cM, cM, gM, gM, fM, cM],
  },
];

export function songBeats(song: Song): { melody: number; chords: number } {
  return { melody: song.melody.reduce((a, n) => a + n[1], 0), chords: song.pickup + song.chords.length * song.beatsPerBar };
}

/* ------------------------------------------------------------------ */
/* Voices                                                               */
/* ------------------------------------------------------------------ */
const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
type Buf = { L: Float32Array; R: Float32Array };

function addPiano(buf: Buf, t0: number, dur: number, midi: number, vel: number, pan: number, bright = 1) {
  const f = mtof(midi);
  const start = Math.floor(t0 * SAMPLE_RATE);
  const len = Math.min(buf.L.length - start, Math.floor((dur + 1.6) * SAMPLE_RATE));
  if (len <= 0 || start < 0) return;
  const gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  const offAt = dur * SAMPLE_RATE;
  const parts = midi > 84 ? 3 : 6;
  for (let n = 1; n <= parts; n++) {
    const fn = n * f * Math.sqrt(1 + 0.00035 * n * n);
    if (fn > 16000) break;
    const amp = vel * Math.pow(n, -1.25) * (n === 1 ? 1 : bright) * 0.16;
    const dec = 1.1 + n * 0.55 + (midi - 60) * 0.03;
    const w = (2 * Math.PI * fn) / SAMPLE_RATE;
    const ph = n * 0.7;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      let env = Math.exp(-dec * t) * Math.min(1, i / 180);
      if (i > offAt) env *= Math.exp(-(i - offAt) / (0.18 * SAMPLE_RATE));
      const v = Math.sin(w * i + ph) * amp * env;
      buf.L[start + i] += v * gl; buf.R[start + i] += v * gr;
    }
  }
}
function addPad(buf: Buf, t0: number, dur: number, midi: number, vel: number, pan: number, attack = 1.2) {
  const f = mtof(midi);
  const start = Math.floor(t0 * SAMPLE_RATE);
  const rel = 1.8;
  const len = Math.min(buf.L.length - start, Math.floor((dur + rel) * SAMPLE_RATE));
  if (len <= 0 || start < 0) return;
  const detune = [0.997, 1.0, 1.0035];
  const off = dur * SAMPLE_RATE;
  for (let k = 0; k < 3; k++) {
    const pk = pan + (k - 1) * 0.5;
    const gl = Math.cos((clampPan(pk) + 1) * Math.PI / 4), gr = Math.sin((clampPan(pk) + 1) * Math.PI / 4);
    const w1 = (2 * Math.PI * f * detune[k]) / SAMPLE_RATE;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      let env = Math.min(1, t / attack);
      if (i > off) env *= Math.max(0, 1 - (i - off) / (rel * SAMPLE_RATE));
      const s = Math.sin(w1 * i + k) + 0.28 * Math.sin(2 * w1 * i + k * 2) + 0.1 * Math.sin(3 * w1 * i);
      const v = s * vel * env * 0.045 * (1 + 0.15 * Math.sin(t * 0.7 + k));
      buf.L[start + i] += v * gl; buf.R[start + i] += v * gr;
    }
  }
}
const clampPan = (p: number) => Math.max(-1, Math.min(1, p));
function addStrings(buf: Buf, t0: number, dur: number, midi: number, vel: number, pan: number) {
  const f = mtof(midi);
  const start = Math.floor(t0 * SAMPLE_RATE);
  const rel = 0.9;
  const len = Math.min(buf.L.length - start, Math.floor((dur + rel) * SAMPLE_RATE));
  if (len <= 0 || start < 0) return;
  const gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  const off = dur * SAMPLE_RATE;
  let ph = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const vib = 1 + 0.004 * Math.sin(2 * Math.PI * 5.1 * t) * Math.min(1, t / 0.6);
    ph += (2 * Math.PI * f * vib) / SAMPLE_RATE;
    let env = Math.min(1, t / 0.35);
    if (i > off) env *= Math.max(0, 1 - (i - off) / (rel * SAMPLE_RATE));
    const s = Math.sin(ph) + 0.45 * Math.sin(2 * ph) + 0.25 * Math.sin(3 * ph) + 0.12 * Math.sin(4 * ph) + 0.06 * Math.sin(5 * ph);
    const v = s * vel * env * 0.06;
    buf.L[start + i] += v * gl; buf.R[start + i] += v * gr;
  }
}
/** Karplus–Strong nylon/steel string with a seeded excitation (deterministic). */
function addPluck(buf: Buf, t0: number, dur: number, midi: number, vel: number, pan: number, seed: number) {
  const f = mtof(midi);
  const start = Math.floor(t0 * SAMPLE_RATE);
  const len = Math.min(buf.L.length - start, Math.floor((dur + 1.2) * SAMPLE_RATE));
  if (len <= 0 || start < 0) return;
  const N = Math.max(2, Math.round(SAMPLE_RATE / f));
  const line = new Float32Array(N);
  let s = (seed * 2654435761) >>> 0;
  for (let i = 0; i < N; i++) { s = (s * 1664525 + 1013904223) >>> 0; line[i] = (s / 4294967296) * 2 - 1; }
  for (let p = 0; p < 2; p++) for (let i = 1; i < N; i++) line[i] = 0.5 * (line[i] + line[i - 1]);
  const gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  const damp = 0.996 - Math.max(0, midi - 60) * 0.0004;
  const off = dur * SAMPLE_RATE;
  let idx = 0;
  for (let i = 0; i < len; i++) {
    const nxt = (idx + 1) % N;
    const out = line[idx];
    line[idx] = damp * 0.5 * (line[idx] + line[nxt]);
    idx = nxt;
    let env = Math.min(1, i / 40);
    if (i > off) env *= Math.exp(-(i - off) / (0.12 * SAMPLE_RATE));
    const v = out * vel * env * 0.22;
    buf.L[start + i] += v * gl; buf.R[start + i] += v * gr;
  }
}
function addBass(buf: Buf, t0: number, dur: number, midi: number, vel: number) {
  const f = mtof(midi);
  const start = Math.floor(t0 * SAMPLE_RATE);
  const len = Math.min(buf.L.length - start, Math.floor((dur + 0.25) * SAMPLE_RATE));
  if (len <= 0 || start < 0) return;
  const w = (2 * Math.PI * f) / SAMPLE_RATE;
  const off = dur * SAMPLE_RATE;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    let env = Math.min(1, i / 120) * Math.exp(-2.2 * t);
    if (i > off) env *= Math.exp(-(i - off) / (0.05 * SAMPLE_RATE));
    const v = (Math.sin(w * i) + 0.35 * Math.sin(2 * w * i) + 0.08 * Math.sin(3 * w * i)) * vel * env * 0.2;
    buf.L[start + i] += v; buf.R[start + i] += v;
  }
}
function addCelesta(buf: Buf, t0: number, midi: number, vel: number, pan: number) {
  const f = mtof(midi);
  const start = Math.floor(t0 * SAMPLE_RATE);
  const len = Math.min(buf.L.length - start, Math.floor(2.2 * SAMPLE_RATE));
  if (len <= 0 || start < 0) return;
  const gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  const ratios = [1, 2.76, 5.4], amps = [1, 0.35, 0.12], decs = [2.4, 4.5, 8];
  for (let k = 0; k < 3; k++) {
    const w = (2 * Math.PI * f * ratios[k]) / SAMPLE_RATE;
    for (let i = 0; i < len; i++) {
      const v = Math.sin(w * i) * amps[k] * vel * 0.07 * Math.exp(-decs[k] * i / SAMPLE_RATE) * Math.min(1, i / 60);
      buf.L[start + i] += v * gl; buf.R[start + i] += v * gr;
    }
  }
}

/* ------------------------------------------------------------------ */
/* Reverb (Schroeder/Freeverb-lite, stereo)                             */
/* ------------------------------------------------------------------ */
function reverb(buf: Buf, wet: number, room: number) {
  const n = buf.L.length;
  const combs = [1557, 1617, 1491, 1422, 1277, 1356];
  const aps = [556, 441, 341];
  for (const [ch, spread] of [[buf.L, 0], [buf.R, 23]] as const) {
    const dry = Float32Array.from(ch);
    const acc = new Float32Array(n);
    for (const len0 of combs) {
      const len = len0 + spread;
      const line = new Float32Array(len);
      let idx = 0, filt = 0;
      for (let i = 0; i < n; i++) {
        const out = line[idx];
        filt = out * 0.72 + filt * 0.28;
        line[idx] = dry[i] * 0.015 + filt * room;
        idx = (idx + 1) % len;
        acc[i] += out;
      }
    }
    for (const len0 of aps) {
      const len = len0 + spread;
      const line = new Float32Array(len);
      let idx = 0;
      for (let i = 0; i < n; i++) {
        const bufOut = line[idx];
        const input = acc[i];
        line[idx] = input + bufOut * 0.5;
        acc[i] = bufOut - input;
        idx = (idx + 1) % len;
      }
    }
    for (let i = 0; i < n; i++) ch[i] = dry[i] * (1 - wet * 0.4) + acc[i] * wet;
  }
}

/* ------------------------------------------------------------------ */
/* Arrangements                                                         */
/* ------------------------------------------------------------------ */
const VOICING: Record<Chord[1], number[]> = { M: [0, 4, 7], m: [0, 3, 7], "7": [0, 4, 7, 10] };
const JAZZ: Record<Chord[1], number[]> = { M: [4, 7, 11, 14], m: [3, 7, 10, 14], "7": [4, 10, 14, 16] };
const KEYS = [0, 5, -3, 2, -5, 3, -2, 4];

export interface Variant {
  key: number;
  tempo: number;
  pattern: number;
  repeats: number;
  /** false → harmony-only ambient bed (used outside the holiday season) */
  melody?: boolean;
}

export function variantFor(channel: HolidayChannelId, songIndex: number, pass: number): Variant {
  const base = { physics: 0.86, explainer: 0.92, bio: 0.74, wealth: 0.84 }[channel];
  return {
    key: KEYS[(songIndex * 3 + pass * 5 + channel.length) % KEYS.length],
    tempo: base * (1 + ((pass % 3) - 1) * 0.04),
    pattern: (pass + songIndex) % 3,
    repeats: SONGS[songIndex].melody.reduce((a, n) => a + n[1], 0) < 60 ? 3 : 2,
  };
}

/** Renders one song in the channel's style → stereo float buffers (with reverb tail). */
export function renderSong(channel: HolidayChannelId, song: Song, v: Variant, seed = 1): Buf {
  const spb = 60 / (song.bpm * v.tempo);
  const tr = song.transpose + v.key;
  const beats = songBeats(song);
  const songBeatsTotal = Math.max(beats.melody, beats.chords);
  const total = songBeatsTotal * v.repeats * spb + 4.5;
  const buf: Buf = { L: new Float32Array(Math.ceil(total * SAMPLE_RATE)), R: new Float32Array(Math.ceil(total * SAMPLE_RATE)) };
  let noteSeed = seed;
  for (let rep = 0; rep < v.repeats; rep++) {
    const off = 0.25 + rep * songBeatsTotal * spb;
    const lift = rep === v.repeats - 1 && v.repeats > 1 ? 1 : 0;
    // melody
    let bt = 0;
    (v.melody === false ? [] : song.melody).forEach(([m, b], i) => {
      let t = off + bt * spb;
      const swing = channel === "wealth" && b === 0.5 && Math.abs((bt % 1) - 0.5) < 0.01 ? spb * 0.16 : 0;
      t += swing;
      const dur = b * spb * 0.95;
      const midi = m + tr + (rep === 1 && channel === "bio" ? 12 : 0);
      const vel = 0.62 + 0.1 * Math.sin(i * 0.7) + (rep > 0 ? 0.06 : 0);
      if (channel === "physics") {
        addPiano(buf, t, dur, midi, vel, 0.1);
        if (rep === v.repeats - 1 && i % 2 === 0) addCelesta(buf, t, midi + 12, vel * 0.55, 0.35);
      } else if (channel === "explainer") {
        addPluck(buf, t, dur, midi, vel * 1.1, 0.05, noteSeed++);
        if (lift) addPad(buf, t, dur, midi + 12, vel * 0.25, -0.3, 0.3);
      } else if (channel === "bio") {
        if (rep % 2 === 0) addPiano(buf, t, dur, midi, vel * 0.85, 0, 0.6);
        else addStrings(buf, t, dur, midi, vel * 0.7, 0.15);
      } else {
        addPiano(buf, t, dur, midi, vel, 0.12, 1.1);
      }
      bt += b;
    });
    // harmony
    song.chords.forEach(([root, q], bar) => {
      const t = off + (song.pickup + bar * song.beatsPerBar) * spb;
      const barDur = song.beatsPerBar * spb;
      const r = root + tr;
      const tones = VOICING[q].map((x) => r + x);
      if (channel === "physics") {
        addPad(buf, t, barDur, tones[0] - 12, 0.55, -0.4);
        tones.forEach((m, k) => addPad(buf, t, barDur, m, 0.32, -0.5 + k * 0.5, 1.6));
        const arp = v.pattern === 0 ? [0, 1, 2, 1] : v.pattern === 1 ? [0, 2, 1, 2] : [0, 1, 2, 3 % tones.length];
        const steps = song.beatsPerBar * 2;
        for (let s2 = 0; s2 < steps; s2++) addPiano(buf, t + s2 * spb * 0.5, spb * 0.9, tones[arp[s2 % arp.length] % tones.length] - 12 + (s2 >= steps / 2 && v.pattern === 2 ? 12 : 0), 0.26, -0.35, 0.7);
      } else if (channel === "explainer") {
        addPad(buf, t, barDur, r - 12, 0.35, 0, 1.4);
        const pick = v.pattern === 1 ? [0, 2, 1, 2, 0, 2] : [0, 1, 2, 1, 2, 1];
        const steps = song.beatsPerBar * 2;
        for (let s2 = 0; s2 < steps; s2++) {
          const m = s2 === 0 ? r - 12 : tones[pick[s2 % pick.length] % tones.length];
          addPluck(buf, t + s2 * spb * 0.5, spb * 1.4, m, s2 === 0 ? 0.6 : 0.36, s2 % 2 ? 0.35 : -0.35, noteSeed++);
        }
      } else if (channel === "bio") {
        tones.forEach((m, k) => addStrings(buf, t, barDur * 1.02, m - (k === 0 ? 12 : 0), 0.28, -0.5 + k * 0.5));
        addPad(buf, t, barDur, r - 24, 0.4, 0, 2.2);
        if (v.pattern !== 0) addPiano(buf, t + spb, spb * 2, tones[tones.length - 1] + 12, 0.18, 0.4, 0.5);
      } else {
        const jv = JAZZ[q].map((x) => r + x);
        const hits = song.beatsPerBar === 4 ? (v.pattern === 0 ? [0, 1.5] : [1, 3]) : [0, 2];
        for (const h of hits) jv.forEach((m, k) => addPiano(buf, t + h * spb, spb * 0.9, m, 0.24, -0.25 + k * 0.15, 0.8));
        const walk = [0, q === "m" ? 3 : 4, 7, q === "m" ? 3 : 9];
        const next = song.chords[bar + 1]?.[0] ?? root;
        for (let b2 = 0; b2 < song.beatsPerBar; b2++) {
          const approach = b2 === song.beatsPerBar - 1 ? next + tr - 1 - 24 : r - 24 + walk[b2 % walk.length];
          addBass(buf, t + b2 * spb, spb * 0.9, approach, 0.85);
        }
      }
    });
  }
  const wet = { physics: 0.42, explainer: 0.3, bio: 0.5, wealth: 0.28 }[channel];
  reverb(buf, wet, channel === "bio" ? 0.86 : 0.82);
  normalize(buf, 0.6);
  return buf;
}

function normalize(buf: Buf, target: number) {
  let peak = 1e-6;
  for (let i = 0; i < buf.L.length; i++) peak = Math.max(peak, Math.abs(buf.L[i]), Math.abs(buf.R[i]));
  const g = target / peak;
  for (let i = 0; i < buf.L.length; i++) { buf.L[i] *= g; buf.R[i] *= g; }
}

/** Short-form bed: a single song (rotates per short) from bar 1, `seconds` long, 1.5s fade-out. */
export function renderShortMusic(channel: HolidayChannelId, shortN: number, seconds: number, opts: { melody?: boolean } = {}): Float32Array[] {
  const idx = (shortN - 1) % SONGS.length;
  const v = { ...variantFor(channel, idx, 0), key: 0, repeats: 2, melody: opts.melody };
  const b = renderSong(channel, SONGS[idx], v, shortN * 101);
  const n = Math.ceil(seconds * SAMPLE_RATE);
  const L = new Float32Array(n), R = new Float32Array(n);
  const fade = 1.5 * SAMPLE_RATE;
  for (let i = 0; i < n && i < b.L.length; i++) {
    const g = i > n - fade ? (n - i) / fade : 1;
    L[i] = b.L[i] * g; R[i] = b.R[i] * g;
  }
  return [L, R];
}

/**
 * 1-hour playlist streamed to a raw s16le stereo PCM file. Songs cycle with a new key/tempo/pattern on
 * every pass (zero identical repeats), crossfaded 3s, with a 4s fade-in and 6s fade-out.
 */
export async function renderPlaylistToFile(channel: HolidayChannelId, seconds: number, outPath: string, log = console.log): Promise<void> {
  const fh = await open(outPath, "w");
  const total = Math.ceil(seconds * SAMPLE_RATE);
  const xf = 3 * SAMPLE_RATE;
  let written = 0;
  let tail: Buf | null = null;
  let pass = 0, songIdx = 0;
  try {
    while (written < total) {
      const order = (songIdx + pass * 2) % SONGS.length;
      const song = SONGS[order];
      const buf = renderSong(channel, song, variantFor(channel, order, pass), pass * 97 + order);
      if (tail) {
        for (let i = 0; i < xf && i < buf.L.length; i++) {
          const k = i / xf;
          buf.L[i] = buf.L[i] * k + tail.L[i] * (1 - k);
          buf.R[i] = buf.R[i] * k + tail.R[i] * (1 - k);
        }
      }
      const bodyLen = Math.max(0, buf.L.length - xf);
      const take = Math.min(bodyLen, total - written);
      const out = Buffer.alloc(take * 4);
      for (let i = 0; i < take; i++) {
        const gi = written + i;
        let g = 1;
        if (gi < 4 * SAMPLE_RATE) g = gi / (4 * SAMPLE_RATE);
        if (gi > total - 6 * SAMPLE_RATE) g = Math.max(0, (total - gi) / (6 * SAMPLE_RATE));
        out.writeInt16LE(Math.round(Math.tanh(buf.L[i] * g) * 32000), i * 4);
        out.writeInt16LE(Math.round(Math.tanh(buf.R[i] * g) * 32000), i * 4 + 2);
      }
      await fh.write(out);
      written += take;
      tail = { L: buf.L.subarray(bodyLen), R: buf.R.subarray(bodyLen) };
      log(`[holiday-music] ${channel}: ${song.name} (pass ${pass + 1}) → ${(written / SAMPLE_RATE / 60).toFixed(1)} / ${(seconds / 60).toFixed(0)} dk`);
      songIdx++;
      if (songIdx % SONGS.length === 0) pass++;
    }
  } finally {
    await fh.close();
  }
}
