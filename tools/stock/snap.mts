// Kare kontrolü: bir 3D sahneyi headless Chromium (SwiftShader WebGL) ile verilen saniyelerde render eder,
// her kareyi PNG olarak kaydeder ve tek bir yan yana "contact sheet" üretir. Konsol hatalarını raporlar.
//
//   npx tsx tools/stock/snap.mts <scene.html> <out-prefix> [--duration 33] [--times 0.3,5,10,15,20,25,31]
//
// Çıktı: <out-prefix>-<t>.png ve <out-prefix>-sheet.png (yarı çözünürlük, Read aracıyla incelenir).
// Not: Pipeline'ın gerçek satır zamanlamaları yerine sahnenin eşit-segment yedeği kullanılır
// (expansion/explainer sahnelerinde satır = süre / 6). Fizik sahneleri kendi ölçülmüş B{} zamanlarını kullanır.
import { chromium } from "playwright-core";
import { readFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { execFileSync } from "node:child_process";
import ffmpegPath from "ffmpeg-static";
import { attachLocalEngines } from "../../src/webgl-helper.ts";

function findChrome(): string {
  const root = "/opt/pw-browsers";
  if (existsSync(root)) {
    for (const d of readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().reverse()) {
      for (const rel of ["real/chrome-linux64/chrome", "chrome-linux64/chrome", "chrome-linux/chrome"]) {
        const p = join(root, d, rel);
        if (existsSync(p)) return p;
      }
    }
  }
  throw new Error("Chromium bulunamadı (/opt/pw-browsers altında chrome-linux64/chrome yok).");
}

const args = process.argv.slice(2);
const scene = args[0];
const outPrefix = args[1];
if (!scene || !outPrefix) {
  console.error("Kullanım: npx tsx tools/stock/snap.mts <scene.html> <out-prefix> [--duration 33] [--times 0.3,5,...]");
  process.exit(2);
}
const opt = (name: string, def: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const duration = Number(opt("duration", "33"));
const times = opt("times", "0.3,5,10,15,20,25,31").split(",").map(Number);
mkdirSync(dirname(outPrefix), { recursive: true });

const browser = await chromium.launch({
  executablePath: findChrome(),
  args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
const errors: string[] = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
await attachLocalEngines(page);
await page.route("https://local.shorts/scene.html", (r) => r.fulfill({ contentType: "text/html", body: readFileSync(scene, "utf8") }));
await page.goto("https://local.shorts/scene.html");
try {
  await page.waitForFunction("window.ready === true", null, { timeout: 30000 });
} catch {
  console.log("ERRORS: sahne hazır olmadı (window.ready). Muhtemel sözdizimi hatası / eksik </script>.", errors.join("\n"));
  await browser.close();
  process.exit(1);
}
await page.evaluate(`window.initScene({width:540,height:960,fps:30,duration:${duration}})`);
const files: string[] = [];
for (const t of times) {
  await page.evaluate(`window.renderFrame(${t})`);
  const f = `${outPrefix}-${t}.png`;
  await page.locator("canvas").screenshot({ path: f });
  files.push(f);
}
await browser.close();
const inputs = files.flatMap((f) => ["-i", f]);
const sheet = `${outPrefix}-sheet.png`;
const filter = files.length > 1 ? `hstack=inputs=${files.length},scale=iw/2:-1` : "scale=iw/2:-1";
execFileSync(ffmpegPath as unknown as string, ["-y", "-loglevel", "error", ...inputs, "-filter_complex", filter, sheet]);
console.log(`SHEET: ${sheet}`);
console.log("ERRORS:", errors.length ? errors.join("\n") : "none");
process.exit(errors.length ? 1 : 0);
