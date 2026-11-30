/**
 * "YOUR NAME IN 3D" comment game (Kinetic Lab + Clear Mechanics).
 *   tsx src/publish-namegame.ts --channel physics   → writes handled=true|false to $GITHUB_OUTPUT
 *
 * Every day, per platform SEPARATELY:
 *   YouTube  → the name written most in YouTube comments since the last name video becomes today's YouTube Short
 *   Instagram→ the name written most in Instagram comments becomes today's Reel
 * One vote per commenter, real given names only (allow-list), a name is featured once per platform.
 * No votes yet → a "Comment your name" launch video (at most every 3 days).
 *
 * Policy: YouTube's fake-engagement / contest rules forbid making a subscription a CONDITION for a reward,
 * and neither API can verify who follows/subscribes. So the CTA invites ("subscribe so you don't miss
 * your name tomorrow") but never requires — keeps the channels safe for the YPP human review.
 */
import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { assertUploadChannel, ChannelMismatchError } from "./channel-guard.js";
import { resolveMetaToken } from "./devops.js";
import { getHolidaySeries } from "./holiday/series.js";
import { fetchInstagramCommentsDetailed, getInstagramUsername, postInstagramComment, uploadReelToInstagram, type InstagramCredentials } from "./instagram.js";
import { leastUsedAmericanName, tallyNames, type Vote } from "./namegame/names.js";
import { isHolidaySeasonActive } from "./holiday/series.js";
import { renderNameShort, type NameGameChannel } from "./namegame/render.js";
import { buildYouTubeNetworkFooter } from "./network-links.js";
import { runPolicyGuard } from "./policy-guard.js";
import { runVideoQc } from "./qc.js";
import { syncPublishedStateFromRemote } from "./state-sync.js";
import { getMyChannelId, listVideoCommentThreads, postYouTubeTopLevelComment, refreshAccessToken, uploadVideoToYouTube, type YouTubeCredentials } from "./youtube.js";
import { activeBlock, formatTrTime, loadQuotaState, quotaKey, recordQuotaBlock, writeLastError, writePublishNotice, YouTubeQuotaError } from "./youtube-quota.js";
import { resolveHolidayYouTubeCreds } from "./publish-holiday.js";

export const NAMEGAME_STATE_PATH = resolve("state", "namegame.json");
const LOOKBACK_H = 72;

export type Platform = "youtube" | "instagram";
export interface NameRecord {
  id: string;
  channel: NameGameChannel;
  platform: Platform;
  /** folded name (or "__launch__") */
  name: string;
  display: string;
  votes: number;
  videoId: string;
  url: string;
  instagramMediaId?: string;
  publishedAt: string;
  [k: string]: unknown;
}
export interface NameState { published: NameRecord[]; removedVideoIds?: string[] }

export async function loadNameState(path = NAMEGAME_STATE_PATH): Promise<NameState> {
  if (!existsSync(path)) return { published: [] };
  const p = JSON.parse(await readFile(path, "utf8")) as Partial<NameState>;
  return { published: p.published ?? [], ...(p.removedVideoIds ? { removedVideoIds: p.removedVideoIds } : {}) };
}
async function saveNameState(st: NameState): Promise<void> {
  await mkdir(dirname(NAMEGAME_STATE_PATH), { recursive: true });
  await writeFile(NAMEGAME_STATE_PATH, `${JSON.stringify(st, null, 2)}\n`, "utf8");
}

/** off (default — cancelled Nov 30 2026, narrated Shorts kept for retention) · on · auto = holiday window only. */
export function isNameGameActive(env: NodeJS.ProcessEnv = process.env, now: Date = new Date()): boolean {
  const mode = (env.NAME_GAME_MODE || "off").trim().toLowerCase();
  if (mode === "off") return false;
  if (mode === "on") return true;
  return isHolidaySeasonActive(now, { ...env, HOLIDAY_MODE: "auto" });
}
export function nameVideosToday(st: NameState, channel: NameGameChannel, now = new Date()): number {
  const day = now.toISOString().slice(0, 10);
  return new Set(st.published.filter((r) => r.channel === channel && r.publishedAt.slice(0, 10) === day).map((r) => r.publishedAt.slice(0, 13))).size;
}
export function lastOn(st: NameState, channel: NameGameChannel, platform: Platform): NameRecord | undefined {
  return st.published.filter((r) => r.channel === channel && r.platform === platform).sort((a, b) => a.publishedAt.localeCompare(b.publishedAt)).at(-1);
}
export function featuredNames(st: NameState, channel: NameGameChannel, platform: Platform): string[] {
  return st.published.filter((r) => r.channel === channel && r.platform === platform && r.name !== LAUNCH).map((r) => r.name);
}
export const LAUNCH = "__launch__";
export const LAUNCH_TEXT = "YOUR NAME?";

const TITLES: Record<NameGameChannel, string[]> = {
  physics: ["{N} in 100,000 Glowing Particles", "100,000 Particles Spell {N}", "Your Name in 3D Particles: {N}"],
  explainer: ["{N}, Built From 1,000 Brass Gears", "1,000 Brass Gears Assemble {N}", "Your Name in Brass Gears: {N}"],
};
const LAUNCH_TITLES: Record<NameGameChannel, string> = {
  physics: "Comment Your Name — It Could Be Next in 3D",
  explainer: "Your Name in 1,000 Brass Gears? Comment It",
};
export function buildNameTitle(channel: NameGameChannel, display: string, index: number): string {
  const t = TITLES[channel][index % TITLES[channel].length].replace("{N}", display);
  return t.length <= 50 ? t : `${display} in 3D`.slice(0, 50);
}
export function buildNameDescription(display: string, votes: number, platform: Platform, brand: string, kickoff = false): string {
  const yt = platform === "youtube";
  const head = kickoff
    ? `Kickoff pick: ${display} — the least-used American name in today's comments. From tomorrow, YOU decide. 🎉`
    : `${display} was the most-written name in our ${yt ? "YouTube" : "Instagram"} comments${votes > 1 ? ` (${votes} votes)` : ""} — so here it is in real-time 3D. 🎉`;
  const rules = [
    "📜 HOW IT WORKS",
    "1️⃣ Comment ONLY your first name",
    yt ? "2️⃣ Subscribe 🔔 so you catch your name when it drops" : "2️⃣ Follow ➕ so you catch your name when it drops",
    "3️⃣ One vote per account — repeats are ignored",
    `🤖 Votes are counted automatically by our system — no manual picks. The most-written name becomes tomorrow's ${yt ? "video" : "Reel"}.`,
  ].join("\n");
  return `${head}\n\n${rules}\n\n${brand} original real-time 3D simulation.\n\n#yourname #3d #satisfying`;
}
export const NAME_RULES_COMMENT: Record<Platform, string> = {
  youtube: "💬 Comment ONLY your first name ↓ · 🔔 Subscribe to catch yours · 1 vote per account · 🤖 counted automatically — the most-written name is tomorrow's 3D video!",
  instagram: "💬 Comment ONLY your first name ↓ · ➕ Follow to catch yours · 1 vote per account · 🤖 counted automatically — the most-written name is tomorrow's 3D Reel!",
};

function resolveIg(channel: NameGameChannel): InstagramCredentials | null {
  const igUserId = process.env.IG_USER_ID?.trim() || process.env[`IG_USER_ID_${channel.toUpperCase()}`]?.trim() || "";
  const accessToken = resolveMetaToken(channel);
  return igUserId && accessToken ? { igUserId, accessToken } : null;
}

type ChannelRecord = { id: string; channel?: string; videoId?: string; instagramMediaId?: string; publishedAt?: string };
async function recentPosts(channel: NameGameChannel): Promise<ChannelRecord[]> {
  const out: ChannelRecord[] = [];
  for (const f of ["published.json", "holiday.json", "namegame.json"]) {
    const p = resolve("state", f);
    if (!existsSync(p)) continue;
    const j = JSON.parse(await readFile(p, "utf8")) as { published?: ChannelRecord[] };
    out.push(...(j.published ?? []).filter((r) => r.channel === channel));
  }
  const cutoff = Date.now() - LOOKBACK_H * 3_600_000;
  const seen = new Set<string>();
  return out.filter((r) => Date.parse(r.publishedAt ?? "") > cutoff && !seen.has(r.id) && (seen.add(r.id), true));
}

async function collectYouTubeVotes(creds: YouTubeCredentials, posts: ChannelRecord[], since: number): Promise<Vote[]> {
  const token = await refreshAccessToken(creds);
  const me = await getMyChannelId(token).catch(() => "");
  const votes: Vote[] = [];
  for (const p of posts.filter((r) => r.videoId)) {
    try {
      for (const t of await listVideoCommentThreads(p.videoId!, token, 100)) {
        if (t.authorChannelId && t.authorChannelId !== me && Date.parse(t.publishedAt) > since) votes.push({ author: t.authorChannelId, text: t.text, at: t.publishedAt });
      }
    } catch (err) {
      console.warn(`[namegame] YT yorumları okunamadı (${p.videoId}):`, err instanceof Error ? err.message.slice(0, 160) : err);
    }
  }
  return votes;
}
async function collectInstagramVotes(ig: InstagramCredentials, posts: ChannelRecord[], since: number): Promise<Vote[]> {
  const me = await getInstagramUsername(ig).catch(() => "");
  const votes: Vote[] = [];
  for (const p of posts.filter((r) => r.instagramMediaId)) {
    try {
      for (const c of await fetchInstagramCommentsDetailed(p.instagramMediaId!, ig, 50)) {
        if (c.username && c.username !== me && Date.parse(c.timestamp) > since) votes.push({ author: c.username, text: c.text, at: c.timestamp });
      }
    } catch (err) {
      console.warn(`[namegame] IG yorumları okunamadı (${p.instagramMediaId}):`, err instanceof Error ? err.message.slice(0, 160) : err);
    }
  }
  return votes;
}

async function mirrorYouTube(rec: NameRecord): Promise<void> {
  const path = resolve("state", "published.json");
  const parsed = existsSync(path) ? (JSON.parse(await readFile(path, "utf8")) as { published?: Array<Record<string, unknown>> }) : {};
  const list = parsed.published ?? [];
  if (!list.some((r) => r.id === rec.id)) list.push({ id: rec.id, channel: rec.channel, title: rec.display, videoId: rec.videoId, url: rec.url, publishedAt: rec.publishedAt });
  await writeFile(path, `${JSON.stringify({ ...parsed, published: list }, null, 2)}\n`, "utf8");
}

async function run(channel: NameGameChannel, dryRun: boolean): Promise<boolean> {
  if (!isNameGameActive()) return false;
  const sr = getHolidaySeries(channel);
  syncPublishedStateFromRemote(NAMEGAME_STATE_PATH);
  const st = await loadNameState();
  const perDay = Math.max(1, Math.min(2, Number(process.env.NAME_GAME_PER_DAY) || 1));
  if (!dryRun && nameVideosToday(st, channel) >= perDay) {
    console.log(`[namegame] ${sr.brandName}: bugünün isim videosu zaten yayında — normal içerik.`);
    return false;
  }
  const creds = resolveHolidayYouTubeCreds(channel);
  const hasYt = Boolean(creds.clientId && creds.clientSecret && creds.refreshToken);
  const ig = resolveIg(channel);
  if (!dryRun && hasYt) {
    const block = activeBlock(await loadQuotaState(), quotaKey(creds.clientId));
    if (block) {
      console.log(`[namegame] YouTube kotası dolu (${block.reason}) — atlanıyor.`);
      return false;
    }
    try {
      await assertUploadChannel(channel, creds);
    } catch (err) {
      if (err instanceof ChannelMismatchError) {
        await writePublishNotice(`🔒 ${err.message}`);
        return false;
      }
      throw err;
    }
  }

  const posts = await recentPosts(channel);
  const sinceOf = (pf: Platform) => Math.max(Date.now() - LOOKBACK_H * 3_600_000, Date.parse(lastOn(st, channel, pf)?.publishedAt ?? "") || 0);
  const ytVotes = hasYt ? await collectYouTubeVotes(creds, posts, sinceOf("youtube")) : [];
  const igVotes = ig ? await collectInstagramVotes(ig, posts, sinceOf("instagram")) : [];
  const ytT = tallyNames(ytVotes, featuredNames(st, channel, "youtube"));
  const igT = tallyNames(igVotes, featuredNames(st, channel, "instagram"));
  console.log(`[namegame] YouTube: ${ytVotes.length} yorum → ${ytT.winner ?? "-"} (${ytT.votes}) | Instagram: ${igVotes.length} yorum → ${igT.winner ?? "-"} (${igT.votes})`);

  const launchDue = (pf: Platform) => {
    const last = lastOn(st, channel, pf);
    return !last || Date.now() - Date.parse(last.publishedAt) > 3 * 86_400_000;
  };
  // Kickoff (first video on a platform, or no votes for 3 days): least-used American name in today's comments
  const kickoff = (pf: Platform) => {
    const k = leastUsedAmericanName([...ytVotes, ...igVotes], featuredNames(st, channel, pf));
    return { platform: pf, name: k.name, display: k.display, votes: 0, kickoff: true };
  };
  const plan: Array<{ platform: Platform; name: string; display: string; votes: number; kickoff?: boolean }> = [];
  if (hasYt || dryRun) {
    if (ytT.winner && lastOn(st, channel, "youtube")) plan.push({ platform: "youtube", name: ytT.winner, display: ytT.display!, votes: ytT.votes });
    else if (launchDue("youtube")) plan.push(kickoff("youtube"));
  }
  if (ig || dryRun) {
    if (igT.winner && lastOn(st, channel, "instagram")) plan.push({ platform: "instagram", name: igT.winner, display: igT.display!, votes: igT.votes });
    else if (launchDue("instagram")) plan.push(kickoff("instagram"));
  }
  if (!plan.length) {
    console.log("[namegame] Yeni isim oyu yok ve davet videosu yakın zamanda atıldı — normal içerik.");
    return false;
  }

  const renders = new Map<string, { ytPath: string; igPath: string }>();
  for (const it of plan) {
    if (!renders.has(it.display)) {
      const r = await renderNameShort(channel, it.display);
      const qc = await runVideoQc(r.ytPath);
      if (!qc.ok) throw new Error(`QC Gate REDDETTİ (isim videosu ${it.display}): ${qc.errors.join(" | ")}`);
      renders.set(it.display, r);
    }
  }
  if (dryRun) {
    for (const it of plan) console.log(`[namegame] DRY-RUN ${it.platform}: ${it.display} → ${renders.get(it.display)!.ytPath}`);
    return true;
  }

  let handled = false;
  const ytCount = st.published.filter((r) => r.channel === channel && r.platform === "youtube").length;
  for (const it of plan) {
    const r = renders.get(it.display)!;
    const isLaunch = it.name === LAUNCH;
    const description = buildNameDescription(it.display, it.votes, it.platform, sr.brandName, Boolean(it.kickoff));
    const now = new Date().toISOString();
    if (it.platform === "youtube") {
      const title = isLaunch ? LAUNCH_TITLES[channel] : buildNameTitle(channel, it.display, ytCount);
      void LAUNCH_TEXT;
      const recent = st.published.filter((x) => x.channel === channel).map((x) => (x.name === LAUNCH ? LAUNCH_TITLES[channel] : buildNameTitle(channel, x.display, 0)));
      const pol = runPolicyGuard({ channel, title, description, recentTitles: recent.filter((t) => t !== title).slice(-20) });
      if (!pol.ok) {
        console.warn(`[namegame] Politika kapısı YouTube isim videosunu atladı: ${pol.errors.join(" | ")}`);
        continue;
      }
      try {
        const up = await uploadVideoToYouTube(r.ytPath, {
          title, description: `${description}\n\n${buildYouTubeNetworkFooter(channel)}`, tags: ["your name", "name in 3d", "3d", "satisfying", "custom name", "christmas"],
          categoryId: sr.categoryId, privacyStatus: "public", preserveText: true,
        }, creds);
        const rec: NameRecord = { id: `name-${channel}-youtube-${now.slice(0, 10)}-${it.name}`, channel, platform: "youtube", name: it.name, display: it.display, votes: it.votes, videoId: up.videoId, url: `https://youtube.com/shorts/${up.videoId}`, publishedAt: now };
        st.published.push(rec);
        await saveNameState(st);
        await mirrorYouTube({ ...rec, display: title });
        handled = true;
        console.log(`✅ [namegame] YouTube: ${rec.url}`);
        const token = await refreshAccessToken(creds);
        await postYouTubeTopLevelComment(up.videoId, NAME_RULES_COMMENT.youtube, token).catch(() => "");
      } catch (err) {
        if (err instanceof YouTubeQuotaError) {
          const b = await recordQuotaBlock(quotaKey(creds.clientId), err.reason, channel);
          await writePublishNotice(`⏸️ ${channel} isim videosu kotaya takıldı; ${formatTrTime(b.until)} sonra devam.`);
          continue;
        }
        throw err;
      }
    } else if (ig) {
      try {
        const cap = `${it.display} in 3D 🎉\n\n${description}\n\nMore 3D on YouTube: ${sr.brandName}`;
        const res = await uploadReelToInstagram(r.igPath, cap, ig);
        const rec: NameRecord = { id: `name-${channel}-instagram-${now.slice(0, 10)}-${it.name}`, channel, platform: "instagram", name: it.name, display: it.display, votes: it.votes, videoId: "", url: "", instagramMediaId: res.mediaId, publishedAt: now };
        st.published.push(rec);
        await saveNameState(st);
        handled = true;
        console.log(`✅ [namegame] Instagram: ${res.mediaId}`);
        await postInstagramComment(res.mediaId, NAME_RULES_COMMENT.instagram, ig).catch(() => "");
      } catch (err) {
        console.error("[namegame] Instagram uyarısı:", err instanceof Error ? err.message : err);
      }
    }
  }
  return handled;
}

async function main() {
  const i = process.argv.indexOf("--channel");
  const ch = i >= 0 ? process.argv[i + 1] : "physics";
  if (ch !== "physics" && ch !== "explainer") throw new Error("İsim oyunu yalnızca physics ve explainer kanallarında çalışır");
  const dryRun = process.argv.includes("--dry-run") || process.env.DRY_RUN === "true";
  let handled = false;
  try {
    handled = await run(ch, dryRun);
  } finally {
    if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `handled=${handled}\n`);
    console.log(`[namegame] handled=${handled}`);
  }
}

const isDirectRun = process.argv[1]?.endsWith("publish-namegame.ts") || process.argv[1]?.endsWith("publish-namegame.js");
if (isDirectRun) {
  main().catch(async (e) => {
    console.error("[namegame] HATA:", e);
    await writeLastError(e);
    process.exit(1);
  });
}
