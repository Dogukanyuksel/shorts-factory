import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium, type Browser, type Page } from "playwright-core";
import { assertThreeJsScene, attachLocalEngines, CHROMIUM_RENDER_ARGS } from "../webgl-helper.js";
import type { HolidayChannelId } from "./series.js";

export const HOLIDAY_SCENE_PATH = resolve("niches", "holiday-3d", "scene.html");

const CHROME_CANDIDATES = [
  process.env.CHROMIUM_BIN,
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter((x): x is string => Boolean(x));

export function findChrome(): string | undefined {
  return CHROME_CANDIDATES.find((p) => existsSync(p));
}

export type HolidaySceneConfig = {
  channel: HolidayChannelId;
  mode: "short" | "master" | "name";
  /** name mode: the voted name rendered in 3D */
  text?: string;
  /** overrides the bridge second line (default: Comment "<trigger>") */
  line2?: string;
  width: number;
  height: number;
  fps: number;
  /** Shorts: clip length. Ignored for master. */
  seconds: number;
  /** Shorts: 1..8 */
  short?: number;
  masterSeconds?: number;
  seed: number;
  quality?: number;
  badge?: string;
  bridge?: string;
  trigger?: string;
  accentCss?: string;
  bridgeSeconds?: number;
};

export type SceneEvent = { t: number; type: string; pitchIndex?: number; intensity?: number };

export type OpenScene = {
  browser: Browser;
  page: Page;
  /** Renders `count` frames starting at absolute frame index `start`; returns JPEG buffers. */
  renderFrames: (start: number, count: number) => Promise<Buffer[]>;
  events: () => Promise<SceneEvent[]>;
  close: () => Promise<void>;
};

/** Launches headless Chromium (SwiftShader WebGL), loads the 3D-only holiday scene and calls init(cfg). */
export async function openHolidayScene(cfg: HolidaySceneConfig): Promise<OpenScene> {
  await assertThreeJsScene(HOLIDAY_SCENE_PATH, `holiday-${cfg.channel}`);
  const browser = await chromium.launch({ executablePath: findChrome(), args: CHROMIUM_RENDER_ARGS });
  const page = await browser.newPage({ viewport: { width: cfg.width, height: cfg.height } });
  const pageErrors: string[] = [];
  page.on("pageerror", (e) => pageErrors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") pageErrors.push(m.text());
  });
  await attachLocalEngines(page);
  await page.setContent(await readFile(HOLIDAY_SCENE_PATH, "utf8"));
  await page.waitForFunction("window.ready === true", null, { timeout: 60_000 });
  await page.evaluate((c) => (globalThis as unknown as { init: (x: unknown) => void }).init(c), cfg);
  if (pageErrors.length) {
    await browser.close();
    throw new Error(`[holiday-scene] WebGL sahne hatası: ${pageErrors.join(" | ").slice(0, 600)}`);
  }
  return {
    browser,
    page,
    async renderFrames(start, count) {
      const frames: string[] = await page.evaluate(
        ([s, n]) => (globalThis as unknown as { renderBatch: (a: number, b: number) => string[] }).renderBatch(s, n),
        [start, count] as const,
      );
      if (pageErrors.length) throw new Error(`[holiday-scene] render hatası: ${pageErrors.join(" | ").slice(0, 600)}`);
      return frames.map((b64) => Buffer.from(b64, "base64"));
    },
    async events() {
      return page.evaluate(() => (globalThis as unknown as { getEvents: () => SceneEvent[] }).getEvents());
    },
    async close() {
      await browser.close();
    },
  };
}
