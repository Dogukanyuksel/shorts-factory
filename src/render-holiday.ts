/**
 * Holiday 3D Series render CLI.
 *   Short:          tsx src/render-holiday.ts --channel physics --short 3
 *   Master slice:   tsx src/render-holiday.ts --channel physics --segment 0 [--segments 4] [--limit-seconds 20]
 *   Master stitch:  tsx src/render-holiday.ts --channel physics --stitch [--segments 4]
 *   Thumbnail:      tsx src/render-holiday.ts --channel physics --thumbnail
 */
import { renderHolidayShort, renderMasterSegment, renderMasterThumbnail, stitchMaster } from "./holiday/render.js";
import { getHolidaySeries } from "./holiday/series.js";

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}
const has = (name: string) => process.argv.includes(`--${name}`);

async function main() {
  const channel = getHolidaySeries(arg("channel") || "physics").channel;
  const segments = Number(arg("segments") || 4);
  if (arg("short")) {
    await renderHolidayShort(channel, Number(arg("short")), { fps: Number(arg("fps") || 60) });
  } else if (arg("segment") !== undefined) {
    const limit = arg("limit-seconds") ? Number(arg("limit-seconds")) : undefined;
    await renderMasterSegment(channel, Number(arg("segment")), { segments, fps: Number(arg("fps") || 30), limitSeconds: limit });
  } else if (has("stitch")) {
    await stitchMaster(channel, { segments });
  } else if (has("thumbnail")) {
    console.log(await renderMasterThumbnail(channel));
  } else {
    throw new Error("Kullanım: --short N | --segment I | --stitch | --thumbnail (+ --channel)");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
