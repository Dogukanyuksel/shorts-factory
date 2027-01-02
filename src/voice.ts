import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { fetchWithRetry } from "./devops.js";
import { applyPhoneticOverrides } from "./phonetic-overrides.js";

export type VoiceChannelId = "physics" | "explainer" | "wealth" | "bio";

export interface KokoroVoiceConfig {
  voice:
    | "af_heart"
    | "af_alloy"
    | "af_aoede"
    | "af_bella"
    | "af_jessica"
    | "af_kore"
    | "af_nicole"
    | "af_nova"
    | "af_river"
    | "af_sarah"
    | "af_sky"
    | "am_adam"
    | "am_echo"
    | "am_eric"
    | "am_fenrir"
    | "am_liam"
    | "am_michael"
    | "am_onyx"
    | "am_puck"
    | "am_santa";
  speed: number;
  label: string;
}

/**
 * Y-LABS OS v2.2 — 4 kanal = 4 benzersiz ABD İngilizcesi nöral imza ses (2 Erkek + 2 Kadın, $0/ay Kokoro-82M).
 * - Kinetic Lab (physics): am_fenrir (Erkek, C+)
 * - Clear Mechanics (explainer): am_michael (Erkek, C+)
 * - Wealth Mechanics (wealth): af_bella (Kadın, Grade A- — keskin finans analisti)
 * - Bio Mechanics (bio): af_heart (Kadın, Grade A — sıcak tıp/biyoloji anlatıcısı)
 */
export const KOKORO_CHANNEL_VOICES: Record<VoiceChannelId, KokoroVoiceConfig> = {
  physics: {
    voice: "am_fenrir",
    speed: 1.07,
    label: "Fenrir (US Male — Energetic Science)",
  },
  explainer: {
    voice: "am_michael",
    speed: 1.05,
    label: "Michael (US Male — Engineering Documentary)",
  },
  wealth: {
    voice: "af_bella",
    speed: 1.06,
    label: "Bella (US Female, Grade A- — Sharp Financial Analyst)",
  },
  bio: {
    voice: "af_heart",
    speed: 1.06,
    label: "Heart (US Female, Grade A — Warm Medical Narrator)",
  },
};

/**
 * Uzun videolarda (6-8 dk 4-Perdeli Derin Belgesel) 2. Perdede kulak yorgunluğunu kırmak için
 * karşı cinsiyette yardımcı belgesel anlatıcısı (Co-Host). Shorts'larda kullanılmaz; marka sesi sabit kalır.
 */
export const KOKORO_COHOST_VOICES: Record<VoiceChannelId, KokoroVoiceConfig> = {
  physics: {
    voice: "af_nova",
    speed: 1.02,
    label: "Nova (Co-Host — Physics Act 2)",
  },
  explainer: {
    voice: "af_sarah",
    speed: 1.0,
    label: "Sarah (Co-Host — Engineering Act 2)",
  },
  wealth: {
    voice: "am_adam",
    speed: 0.99,
    label: "Adam (Co-Host — Wealth Act 2)",
  },
  bio: {
    voice: "am_eric",
    speed: 1.0,
    label: "Eric (Co-Host — Bio Act 2)",
  },
};

export type VoiceRole = "primary" | "cohost";

const OPENAI_CHANNEL_VOICES: Record<VoiceChannelId, { voice: string; instructions: string }> = {
  physics: {
    voice: "ash",
    instructions: "Crisp, high-energy science narrator. Short pauses before shocking reveals. Clear American English.",
  },
  explainer: {
    voice: "onyx",
    instructions: "Authoritative engineering documentary narrator. Measured, precise pacing. Clear American English.",
  },
  wealth: {
    voice: "shimmer",
    instructions: "Calm, sharp financial analyst narrator. Confident, clear numerical emphasis. Clear American English.",
  },
  bio: {
    voice: "nova",
    instructions: "Warm, engaging medical & human-body documentary narrator. Vivid, clear American English.",
  },
};

type KokoroInstance = {
  generate: (
    text: string,
    opts: { voice: KokoroVoiceConfig["voice"]; speed?: number },
  ) => Promise<{ save: (path: string) => Promise<void>; audio?: Float32Array; sampling_rate?: number }>;
};

/**
 * Kokoro tek seferde ~510 fonem token'ından sonrasını SESSİZCE keser (uzun anlatımın son cümleleri kaybolur).
 * Uzun metni cümle sınırlarından ≤ maxChars parçalara böler; kısa metin tek parça kalır (davranış değişmez).
 */
export function splitForTts(text: string, maxChars = 280): string[] {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean ? [clean] : [];
  const sentences = clean.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let cur = "";
  for (const sentence of sentences) {
    if (cur && (cur.length + 1 + sentence.length) > maxChars) {
      chunks.push(cur);
      cur = sentence;
    } else {
      cur = cur ? `${cur} ${sentence}` : sentence;
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
}

/** Float32 mono örnekleri 16-bit PCM WAV olarak kodlar. */
export function encodeWav16(samples: Float32Array, sampleRate: number): Buffer {
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + samples.length * 2, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  return buf;
}

let kokoroSingleton: Promise<KokoroInstance> | null = null;

async function getKokoro(): Promise<KokoroInstance> {
  if (!kokoroSingleton) {
    kokoroSingleton = (async () => {
      const cacheDir = process.env.KOKORO_CACHE_DIR?.trim() || join(homedir(), ".cache", "kokoro-82m");
      await mkdir(cacheDir, { recursive: true });
      const transformers = await import("@huggingface/transformers");
      transformers.env.cacheDir = cacheDir;
      const { KokoroTTS } = await import("kokoro-js");
      const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
        dtype: "q8",
        device: "cpu",
      });
      return tts as unknown as KokoroInstance;
    })().catch((err) => {
      kokoroSingleton = null;
      throw err;
    });
  }
  return kokoroSingleton;
}

function resolveKokoroConfig(channel: VoiceChannelId, role: VoiceRole = "primary"): KokoroVoiceConfig {
  const table = role === "cohost" ? KOKORO_COHOST_VOICES : KOKORO_CHANNEL_VOICES;
  const base = table[channel] || table.explainer;
  if (role === "primary") {
    const envKey = `KOKORO_VOICE_${channel.toUpperCase()}`;
    const override = process.env[envKey]?.trim();
    if (override) {
      return { ...base, voice: override as KokoroVoiceConfig["voice"] };
    }
  }
  return base;
}

function runBin(bin: string, args: string[]): Promise<void> {
  return new Promise((ok, no) => {
    const p = spawn(bin, args, { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    p.stderr.on("data", (d) => { err = (err + String(d)).slice(-500); });
    p.on("error", no);
    p.on("close", (c) => (c === 0 ? ok() : no(new Error(`${bin} exit ${c}: ${err}`))));
  });
}

/**
 * Y-LABS OS v2.2 Çoklu Nöral Seslendirme Motoru:
 * 1) OPENAI_API_KEY tanımlıysa: kanal başına 4 farklı OpenAI nöral belgesel sesi
 * 2) Varsayılan $0/ay birincil: Kokoro-82M (Apache-2.0, 2 Erkek + 2 Kadın imza ses + uzun videoda 2. Perde Co-Host)
 * 3) Yedek nöral API: haber.yukselmedya.com (3 deneme + üstel bekleme)
 * 4) Üretimde robotik `espeak-ng` YASAKTIR (yalnızca DRY_RUN=true veya ALLOW_ROBOTIC_TTS=true yerel testte).
 */
export async function synthesizeVoice(
  text: string,
  outFile: string,
  channel: VoiceChannelId = "explainer",
  opts: { role?: VoiceRole } = {},
): Promise<string> {
  const role: VoiceRole = opts.role ?? "primary";
  const spokenText = applyPhoneticOverrides(text);
  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  if (openaiKey) {
    try {
      const cfg = OPENAI_CHANNEL_VOICES[channel] || OPENAI_CHANNEL_VOICES.explainer;
      const r = await fetchWithRetry(
        "https://api.openai.com/v1/audio/speech",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${openaiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "gpt-4o-mini-tts",
            voice: cfg.voice,
            input: spokenText,
            instructions: cfg.instructions,
            response_format: "mp3",
          }),
        },
        { retries: 2, baseDelayMs: 1500, timeoutMs: 25_000 },
      );
      if (r.ok) {
        const buf = Buffer.from(await r.arrayBuffer());
        if (buf.length > 400) {
          await writeFile(outFile, buf);
          return outFile;
        }
      }
    } catch (err) {
      console.warn(`[voice] OpenAI TTS uyarısı (${channel}), Kokoro-82M'e geçiliyor:`, err instanceof Error ? err.message : String(err));
    }
  }

  if (process.env.DISABLE_KOKORO !== "true") {
    try {
      const tts = await getKokoro();
      const cfg = resolveKokoroConfig(channel, role);
      const wavOut = outFile.endsWith(".wav") ? outFile : `${outFile}.wav`;
      const parts = splitForTts(spokenText);
      if (parts.length > 1) {
        // Uzun anlatım: cümle gruplarını ayrı üret, aralarına 200 ms nefes payı koyup birleştir (kesilme olmaz)
        const pieces: Float32Array[] = [];
        let rate = 24000;
        for (const part of parts) {
          const a = await tts.generate(part, { voice: cfg.voice, speed: cfg.speed });
          if (!a.audio) throw new Error("Kokoro ham ses verisi döndürmedi");
          rate = a.sampling_rate || rate;
          pieces.push(a.audio);
        }
        const gap = Math.round(rate * 0.2);
        const total = pieces.reduce((n, x) => n + x.length, 0) + gap * (pieces.length - 1);
        const merged = new Float32Array(total);
        let off = 0;
        pieces.forEach((x, i) => {
          merged.set(x, off);
          off += x.length + (i < pieces.length - 1 ? gap : 0);
        });
        await writeFile(wavOut, encodeWav16(merged, rate));
        return wavOut;
      }
      const audio = await tts.generate(spokenText, { voice: cfg.voice, speed: cfg.speed });
      await audio.save(wavOut);
      return wavOut;
    } catch (err) {
      console.warn(
        `[voice] Kokoro-82M uyarısı (${channel}/${role}), yedek nöral API'ye geçiliyor:`,
        err instanceof Error ? err.message : String(err),
      );
    }
  }

  try {
    const fallbackCfg = role === "cohost" ? KOKORO_COHOST_VOICES[channel] : KOKORO_CHANNEL_VOICES[channel];
    const fallbackSes = fallbackCfg.voice.startsWith("af_") ? "kadin" : "erkek";
    const r = await fetchWithRetry(
      "https://haber.yukselmedya.com/api/v1/ses",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ metin: spokenText, ses: fallbackSes, dil: "en" }),
      },
      { retries: 3, baseDelayMs: 2000, timeoutMs: 25_000 },
    );
    if (r.ok) {
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length > 400) {
        await writeFile(outFile, buf);
        return outFile;
      }
    }
  } catch (err) {
    console.warn(`[voice] Yedek nöral TTS başarısız (${channel}): ${err instanceof Error ? err.message : String(err)}`);
  }

  if (process.platform === "darwin") {
    const aiff = `${outFile}.aiff`;
    await runBin("say", ["-v", "Samantha", "-r", "195", "-o", aiff, spokenText]);
    return aiff;
  }

  const allowRobotic = process.env.DRY_RUN === "true" || process.env.ALLOW_ROBOTIC_TTS === "true";
  if (!allowRobotic) {
    throw new Error(
      `[voice] Nöral TTS başarısız ve üretimde robotik espeak-ng YASAK (${channel}). ` +
        `Yayın iptal edildi — kaliteli sesle sonraki slotta tekrar denenecek.`,
    );
  }

  const wav = `${outFile}.wav`;
  try {
    await runBin("espeak-ng", ["-v", "en-us", "-s", "170", "-w", wav, spokenText]);
    return wav;
  } catch {
    await runBin("espeak", ["-v", "en-us", "-s", "170", "-w", wav, spokenText]);
    return wav;
  }
}
