import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { openHolidayScene } from "./scene-runner.js";
import { getHolidaySeries, SHORT_BRIDGE_TEXT, SHORT_SECONDS } from "./series.js";

/** Görsel QA: belirli zamanlardaki kareleri JPEG olarak out/holiday-preview/ altına yazar. */
async function main() {
  const arg = (n: string, fb: string) => { const i = process.argv.indexOf(`--${n}`); return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fb; };
  const channel = arg("channel", "physics");
  const mode = arg("mode", "short") as "short" | "master";
  const shortN = Number(arg("short", "1"));
  const scale = Number(arg("scale", "0.5"));
  const times = arg("times", "0,5,15,29.5").split(",").map(Number);
  const sr = getHolidaySeries(channel);
  const sh = sr.shorts[shortN - 1];
  const width = Math.round((mode === "short" ? 1080 : 1920) * scale);
  const height = Math.round((mode === "short" ? 1920 : 1080) * scale);
  const fps = mode === "short" ? 60 : 30;
  const outDir = resolve("out", "holiday-preview");
  await mkdir(outDir, { recursive: true });
  const sc = await openHolidayScene({
    channel: sr.channel, mode, width, height, fps, seconds: SHORT_SECONDS, short: shortN, seed: 2026,
    badge: `PART ${shortN}`, bridge: SHORT_BRIDGE_TEXT, trigger: sh.trigger, accentCss: sr.accentCss,
  });
  try {
    for (const t of times) {
      const t0 = Date.now();
      const [buf] = await sc.renderFrames(Math.round(t * fps), 1);
      const name = `${channel}-${mode}${mode === "short" ? shortN : ""}-t${t}.jpg`;
      await writeFile(resolve(outDir, name), buf);
      console.log(`${name} (${Date.now() - t0} ms)`);
    }
    if (mode === "short") {
      const ev = await sc.events();
      console.log(`events=${ev.length}: ${ev.map((e) => `${e.t.toFixed(2)}:${e.type}`).join(" ")}`);
    }
  } finally {
    await sc.close();
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
