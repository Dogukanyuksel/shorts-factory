/**
 * Crisp, satisfying ASMR/pop SFX for holiday Shorts (never used in 1-hour masters).
 * Pitches follow C-major pentatonic so every pop/chime is consonant with the carol bed.
 */
import { SAMPLE_RATE } from "./music.js";
import type { SceneEvent } from "./scene-runner.js";

const PENTA = [0, 2, 4, 7, 9];
const pentaHz = (idx: number, baseMidi = 72) => {
  const oct = Math.floor(idx / 5), deg = PENTA[((idx % 5) + 5) % 5];
  return 440 * Math.pow(2, (baseMidi + oct * 12 + deg - 69) / 12);
};

function rand(seed: number) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 * 2 - 1; };
}

function put(L: Float32Array, R: Float32Array, start: number, len: number, pan: number, fn: (i: number, t: number) => number) {
  const gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < len && start + i < L.length; i++) {
    if (start + i < 0) continue;
    const v = fn(i, i / SAMPLE_RATE);
    L[start + i] += v * gl; R[start + i] += v * gr;
  }
}

export function synthesizeHolidaySfx(events: SceneEvent[], seconds: number): Float32Array[] {
  const n = Math.ceil(seconds * SAMPLE_RATE);
  const L = new Float32Array(n), R = new Float32Array(n);
  events.forEach((e, k) => {
    const start = Math.floor(e.t * SAMPLE_RATE);
    const p = e.pitchIndex ?? 0;
    const g = Math.max(0.2, Math.min(1, e.intensity ?? 0.7));
    const pan = Math.sin(k * 1.7) * 0.45;
    const rnd = rand(k * 7919 + 17);
    const f = pentaHz(p);
    switch (e.type) {
      case "pop": {
        // bubbly pop: fast downward pitch blip + tiny click
        put(L, R, start, 0.16 * SAMPLE_RATE, pan, (i, t) => {
          const ff = f * 1.6 * (1 + 1.8 * Math.exp(-t * 60));
          return (Math.sin(2 * Math.PI * ff * t) * Math.exp(-t * 32) + rnd() * Math.exp(-t * 900) * 0.4) * 0.5 * g;
        });
        break;
      }
      case "chime":
      case "crystal": {
        const ratios = e.type === "crystal" ? [1, 2.0, 3.01, 4.2] : [1, 2.76, 5.4, 8.93];
        const amps = [1, 0.45, 0.22, 0.1];
        put(L, R, start, 2.6 * SAMPLE_RATE, pan, (_i, t) => {
          let s = 0;
          for (let j = 0; j < 4; j++) s += Math.sin(2 * Math.PI * f * ratios[j] * t) * amps[j] * Math.exp(-t * (1.6 + j * 2.2));
          return s * 0.32 * g * Math.min(1, t * 400);
        });
        break;
      }
      case "sparkle":
      case "shimmer": {
        const count = e.type === "sparkle" ? 6 : 4;
        for (let j = 0; j < count; j++) {
          const fj = pentaHz(p + j * 2, 84);
          const sj = start + Math.floor(j * 0.055 * SAMPLE_RATE);
          put(L, R, sj, 0.9 * SAMPLE_RATE, pan + (j % 2 ? 0.3 : -0.3), (_i, t) =>
            Math.sin(2 * Math.PI * fj * t) * Math.exp(-t * 6) * 0.13 * g * Math.min(1, t * 600));
        }
        break;
      }
      case "click": {
        // mechanical gear click: noise transient + resonant metallic ping
        put(L, R, start, 0.12 * SAMPLE_RATE, pan, (_i, t) =>
          (rnd() * Math.exp(-t * 700) * 0.7 + Math.sin(2 * Math.PI * 2650 * t) * Math.exp(-t * 90) * 0.35 + Math.sin(2 * Math.PI * f * 2 * t) * Math.exp(-t * 40) * 0.2) * 0.55 * g);
        break;
      }
      case "clink": {
        // glass clink: high inharmonic partials
        const fr = [2100, 3410, 5230, 7010].map((x) => x * (1 + p * 0.02));
        put(L, R, start, 1.4 * SAMPLE_RATE, pan, (_i, t) => {
          let s = 0;
          fr.forEach((fx, j) => { s += Math.sin(2 * Math.PI * fx * t) * Math.exp(-t * (3 + j * 2.5)) / (j + 1); });
          return s * 0.22 * g * Math.min(1, t * 2000);
        });
        break;
      }
      case "drop": {
        // water drop: rising sine blip
        put(L, R, start, 0.22 * SAMPLE_RATE, pan, (_i, t) => {
          const ff = f * (0.8 + 1.4 * (1 - Math.exp(-t * 40)));
          return Math.sin(2 * Math.PI * ff * t) * Math.exp(-t * 18) * 0.42 * g * Math.min(1, t * 900);
        });
        break;
      }
      case "whoosh":
      case "steam": {
        const dur = e.type === "steam" ? 1.6 : 1.1;
        let lp = 0, lp2 = 0;
        put(L, R, start, dur * SAMPLE_RATE, pan, (_i, t) => {
          const env = Math.sin(Math.PI * Math.min(1, t / dur)) ** 2;
          const cut = e.type === "steam" ? 0.35 : 0.05 + 0.25 * (t / dur);
          lp += (rnd() - lp) * cut;
          lp2 += (lp - lp2) * cut;
          return (lp - lp2 * 0.6) * env * (e.type === "steam" ? 0.5 : 0.75) * g;
        });
        break;
      }
      default:
        break;
    }
  });
  return [L, R];
}

/** Music bed + SFX → interleaved s16le stereo (soft-clipped; final -14 LUFS normalize happens in ffmpeg). */
export function mixShortAudio(music: Float32Array[], sfx: Float32Array[]): Buffer {
  const n = Math.min(music[0].length, sfx[0].length);
  const out = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    const l = Math.tanh(music[0][i] * 0.62 + sfx[0][i] * 0.95);
    const r = Math.tanh(music[1][i] * 0.62 + sfx[1][i] * 0.95);
    out.writeInt16LE(Math.round(l * 32000), i * 4);
    out.writeInt16LE(Math.round(r * 32000), i * 4 + 2);
  }
  return out;
}
