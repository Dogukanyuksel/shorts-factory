# Y-LABS HOLIDAY 3D SERIES — IMPLEMENTATION MAP (ACTIVE: 2026-11-30 → 2027-01-06)

> Spec (verbatim, below the divider) was authored with Antigravity/Gemini and adopted on 2026-11-30.
> This header records **how the pipeline implements it** and the few places where the platform forces a deviation.

| Spec item | Implementation |
|---|---|
| Zero voiceover / zero TTS | `src/holiday/*` never imports `voice.ts`; music is synthesized (`src/holiday/music.ts`) |
| Music: royalty-free / public-domain | Original synthesized arrangements of public-domain carols (Silent Night 1818, Jingle Bells 1857, Deck the Halls, We Wish You a Merry Christmas, O Christmas Tree, Joy to the World 1839). Style per channel: physics piano+pads, explainer acoustic guitar, bio strings+piano (slow), wealth jazz piano + walking bass. No third-party recordings → no Content ID matches. |
| Masters: no SFX, -14 LUFS, seamless | `stitchMaster`: lossless concat of 4 slices + 1-hour playlist (3 s crossfades, new key/tempo/pattern each pass) + **two-pass** loudnorm (-14 LUFS, TP -1.5) + limiter |
| Shorts: music + ASMR SFX synced to formations | Scene emits milestone events (tier locks, ornament pops, orb landings, gear clicks…) → `src/holiday/sfx.ts` (C-pentatonic, consonant with the carol) |
| 1920×1080 30fps, 4 × 15 min CRF 18, `xfade=4s` | `.github/workflows/holiday-master.yml`: 16 parallel runners (4 channels × 4 slices). **Deviation:** transitions are rendered *inside* the 3D scene (8 s particle dissolve/re-form) and slices are joined with stream copy instead of `xfade` — every visual state is a pure function of absolute time, so joins are frame-exact and the 1-hour file is never re-encoded (big CPU saving, no quality loss). |
| 1440×2560 60fps YT / 1080×1920 30fps IG | `renderHolidayShort` writes both; IG version carries the corner tag `Full 1-Hour 3D Ambience on YouTube: <Brand>` (no `@`) |
| Zero-text masters / Shorts: `PART N` (0–2 s) + final 2.8 s bridge | `niches/holiday-3d/scene.html` overlay; vector chevron instead of the 👇 emoji (CI runners may lack an emoji font) |
| Frame-0 hook | Every Short starts mid-formation (35–46 %) with the hero object already moving |
| Master FIRST | `publish-holiday.ts --kind short` refuses to upload a holiday Short until `state/holiday.json` has that channel's master; until then the slot falls back to regular content |
| Interleaved order | Shorts 1→8 exactly as listed below; `HOLIDAY_SHORTS_PER_DAY` (repo variable, default **1**) → the other daily slot keeps regular content flowing |
| Never publish immediately, fixed daily hour | Shorts upload `private` + `publishAt` = channel slot (2 fixed daily US prime-time slots per channel: physics 16:47 & 21:17, explainer 16:53 & 21:23, bio 16:59 & 21:29, wealth 17:05 & 21:35 UTC; ≥ 90 min processing buffer). The master job dispatches the channel's Shorts workflow the moment its master is live. |
| Auto-pinned comment | Comment text from §2 is posted by the channel as soon as the Short is live (next slot run). **Platform limit:** the YouTube Data API cannot *pin* comments or set the **Related Video** field → a Telegram message with a one-click Studio link is sent for each Short. |
| IG `Comment CHRISTMAS` funnel | Caption trigger + automatic public reply with the master link to every `CHRISTMAS` comment (≤ 15 / run, de-duplicated in `state/holiday.json`) |
| Titles ≤ 50 chars, zero hashtags in title | Enforced by tests; uploads use `preserveText` so `#shorts` is **not** appended and description hashtags stay |
| Localized metadata (FR/DE/ES/TR) | Master upload sends `localizations` (title + full description with chapters) |
| Thumbnail | `renderMasterThumbnail`: clean Act-1 hero render, thin channel-accent frame, zero text |
| 3D-only gate | Scene is Three.js (`data-engine="three"`), `assertThreeJsScene` runs before every render |

**Season switch:** repo variable `HOLIDAY_MODE` = `auto` (default, window above) | `on` | `off`.
**Fully autonomous:** *Holiday 1-Hour Master* starts by itself when the engine lands on `main` and re-checks daily at 02:13 UTC; it only renders in-season channels that have YouTube secrets and no master yet (manual dispatch remains available for `force` re-renders).
**Local QA:** `npx tsx src/holiday/preview.ts --channel bio --short 4 --times 0,10,28` · `npx tsx src/render-holiday.ts --channel wealth --short 1`.

---

# Y-LABS HOLIDAY 3D SERIES — 1-HOUR ZERO-TEXT AMBIENCE + INTERLEAVED SHORTS FUNNEL

> **Execution Mode:** `ZERO-TOLERANCE PRINCIPAL ENGINEER MODE` (`AGENTS.md §4`). End-to-End Verification (`npm run typecheck && npm test` + Chrome WebGL visual QA), zero placeholders (`// TODO`), zero nested arrow functions inside `page.evaluate()`, and a mandatory 2-line Self-Audit Report on delivery.

---

## 1. STRICT AUDIO & VISUAL RULES (ZERO VOICEOVER)
- **NO VOICEOVER / NO TTS ANYWHERE:** Neither the 1-Hour Master videos nor the Shorts will have any spoken narration (`Kokoro-82M` is completely bypassed for this holiday series).
- **1-Hour Master Video Audio (`1920×1080`, 30fps):**
  - **ONLY soft, royalty-free / public-domain / anonymous Christmas instrumental background music** (piano, ambient winter pads, soft acoustic/jazz depending on channel).
  - **NO sound effects (SFX)** in the 1-hour video—pure, uninterrupted relaxation for TV/monitor backgrounds. Normalized to `-14 LUFS`, seamless crossfades.
- **Shorts Audio (`1440×2560`, 60fps YT / `1080×1920`, 30fps IG):**
  - Soft royalty-free/anonymous Christmas instrumental background music **+ crisp, satisfying ASMR/pop sound effects** (soft pops, crystalline chimes, gear clicks, sparkle whooshes synced to every visual formation).
- **Zero-Text Master Rule:**
  - **1-Hour Master Videos:** **100% ZERO TEXT, ZERO HUD, ZERO WATERMARKS.** Pure 3D visual feast.
  - **Shorts:** Minimal top safe-zone badge (`0–2.0s` only, e.g., `PART 1`) + final 2.5–3.0s silent visual bridge (`👇 FULL 1-HOUR 3D VERSION` + one-word comment trigger).

---

## 2. PUBLISHING ORDER & INTERLEAVED ROLLOUT STRATEGY
1. **Step 1 — Publish 1-Hour Master Videos FIRST:**
   - Upload and publish each channel's 1-Hour Master video **before** any Holiday Short goes live.
   - This guarantees every single Short has a live **Related Video** link and **Auto-Pinned Comment** pointing directly to the 1-Hour Master video from Minute 1.
2. **Step 2 — Interleaved ("Aralıklı") Shorts Release:**
   - Do NOT publish the same object 3 days in a row. Alternate between separate elements (e.g., *Tree → Santa → Tree Ornaments → Reindeer → Grand Convergence*) so viewers stay hooked waiting for the pieces to unite.
   - **Auto-Pinned Comment (Every Short):** *"Want to see them all unite right now without waiting? Watch the full 1-Hour Zero-Text 3D Ambience 👉 [1-HOUR_VIDEO_URL]"*
   - **Instagram Reels Funnel:** Publish interleaved Shorts to IG Reels (`1080×1920 30fps Level-4.0`) with caption trigger: *"Comment `CHRISTMAS` for the full 1-Hour 3D YouTube link."* + subtle corner tag `Full 1-Hour 3D Ambience on YouTube: [CHANNEL_NAME]` (no `@` prefix per IG policy).

---

## 3. CHANNEL-BY-CHANNEL 3D SCENES & INTERLEAVED SHORTS ROADMAP

### A. `physics` — Kinetic Lab HQ (`#0B0F19` BG, `#00F0FF` Cyan, `#FFD60A` Gold, `#FF3B30` Red)
**Theme:** 100,000 Glowing Particles Self-Organizing via 3D Vector Fields (`THREE.Points` + additive glow).
- **1-Hour Master Title:** `Christmas Tree & Santa 3D (1 Hour) | Relaxing Christmas Ambience & Soft Music`
- **1-Hour Audio:** Soft anonymous winter piano + ethereal ambient pads (no SFX).
- **1-Hour 4-Act Continuous Evolution (4 × 15 min, Zero-Loop, FFmpeg `xfade=4s`):**
  - `00–15m`: Particle Christmas Tree forms, ornaments ignite, gentle rotation.
  - `15–30m`: Particle Santa & Sleigh + Reindeer assemble in starry space.
  - `30–45m`: Giant 3D Glass Particle Snow Globe forms with a luminous couple inside.
  - `45–60m`: Grand Finale — Santa's sleigh glides around the glowing Tree under falling particle snow.
- **Interleaved Shorts Sequence (With Pop/Sparkle SFX):**
  - `Short 1`: **Christmas Tree Base** — 100k particles spiral into the bare 3D tree silhouette.
  - `Short 2`: **Santa Claus** — Starlight particles gather to form 3D Santa & Sleigh.
  - `Short 3`: **Tree Ornaments & Star** — Gold/red light particles pop onto the tree and crown star ignites.
  - `Short 4`: **Reindeer Team** — Glowing particle reindeer assemble in front of the sleigh.
  - `Short 5 (Convergence #1)`: **The Grand Union** — Sleigh & reindeer lift off and glide in orbit around the fully lit spinning Tree.
  - `Short 6`: **Snow Globe Shell** — Translucent particle dome and base crystallize.
  - `Short 7`: **Inside the Globe** — Miniature glowing couple & winter pines form inside the globe.
  - `Short 8 (Convergence #2)`: **The Snow Dance** — Snow swirls inside the globe as the luminous couple begins slow-dancing.

### B. `explainer` — Clear Mechanics (`#141414` BG, `#FF9500` Amber, Brass & Ice Steel)
**Theme:** Cozy Clockwork Brass & Steel Mechanical Christmas Workshop (PBR brushed brass, gears, warm tungsten bulbs).
- **1-Hour Master Title:** `Mechanical Christmas 3D Workshop (1 Hour) | Soft Holiday Ambience & Music`
- **1-Hour Audio:** Soft anonymous acoustic Christmas melody + gentle warm ambience (no harsh SFX).
- **1-Hour 4-Act Continuous Evolution (4 × 15 min, Zero-Loop):**
  - `00–15m`: Clockwork Brass Christmas Tree gears stack and illuminate.
  - `15–30m`: X-Ray Mechanical Polar Express locomotive assembles on tracks.
  - `30–45m`: Mechanical Snow Globe Music Box winds up with miniature clockwork dancers.
  - `45–60m`: Full Workshop in motion — spinning Gear Tree, circling Polar Train, and dancing Music Box.
- **Interleaved Shorts Sequence (With Crisp Mechanical Click/Chime SFX):**
  - `Short 1`: **Clockwork Tree Frame** — Brass gear tiers lock into a cone.
  - `Short 2`: **Polar Train Chassis** — X-ray steel wheels and boiler assemble.
  - `Short 3`: **Tree Lights & Brass Star** — Warm filament bulbs pop on and gears begin spinning.
  - `Short 4`: **Train Pistons & Steam** — Pistons engage and firebox glows.
  - `Short 5 (Convergence #1)`: **Workshop Alive** — The Mechanical Polar Train circles the spinning Clockwork Tree.
  - `Short 6`: **Music Box Globe** — Ornate brass base and glass dome lock together.
  - `Short 7`: **Clockwork Couple** — Miniature brass-and-crystal dancing couple rises inside the globe.
  - `Short 8 (Convergence #2)`: **The Music Box Waltz** — Key winds up, snow falls, and the couple waltzes smoothly.

### C. `bio` — Bio Mechanics (`#0D1117` BG, `#34C759` Emerald, `#FF2D55` Crimson, Ice Blue)
**Theme:** Bioluminescent Winter Forest & Macro Crystal Snow Globe (subsurface glow, organic frost, calm Aurora).
- **1-Hour Master Title:** `Bioluminescent Winter 3D Forest (1 Hour) | Relaxing Christmas Sleep Music`
- **1-Hour Audio:** Soft anonymous sleep-friendly winter strings & piano (no SFX).
- **1-Hour 4-Act Continuous Evolution (4 × 15 min, Zero-Loop):**
  - `00–15m`: Bioluminescent winter pine grows from glowing roots with crimson berries.
  - `15–30m`: Macro 3D ice crystals and frosted ferns bloom in slow motion.
  - `30–45m`: Crystal Ice Snow Globe forms containing a glowing winter couple beneath a mini aurora.
  - `45–60m`: Panoramic bioluminescent forest pulsing gently under the Northern Lights.
- **Interleaved Shorts Sequence (With Soft Crystalline/Water-Drop SFX):**
  - `Short 1`: **Glowing Pine Trunk** — Emerald bioluminescent branches weave upward.
  - `Short 2`: **Macro Ice Crystal** — Microscopic frost seed blooms into a 3D snowflake.
  - `Short 3`: **Luminous Berries & Glow** — Crimson & gold organic lights pop along the pine branches.
  - `Short 4`: **Aurora Canopy** — Soft emerald & violet Northern Lights ignite overhead.
  - `Short 5 (Convergence #1)`: **Living Winter Forest** — Glowing pine, falling snow spores, and pulsing Aurora unite.
  - `Short 6`: **Crystal Ice Globe** — Frosted glass sphere forms slowly.
  - `Short 7`: **Luminous Couple Inside** — Two glowing winter silhouettes appear inside the crystal globe.
  - `Short 8 (Convergence #2)`: **Aurora Dance** — Soft snow drifts as the couple dances under miniature Northern Lights.

### D. `wealth` — Wealth Mechanics (`#090D16` Midnight Navy BG, `#FFD60A` Liquid Gold, Crystal)
**Theme:** Luxury Liquid Gold & Obsidian Holiday Showcase (high-gloss PBR gold, crystal refraction, hotel-lobby minimalism).
- **1-Hour Master Title:** `Luxury Gold Christmas 3D Ambience (1 Hour) | Soft Holiday Jazz & Screensaver`
- **1-Hour Audio:** Soft anonymous luxury hotel-lobby Christmas Jazz Piano (no SFX).
- **1-Hour 4-Act Continuous Evolution (4 × 15 min, Zero-Loop):**
  - `00–15m`: Liquid gold rises from obsidian mirror floor into a sculptural Golden Tree.
  - `15–30m`: Crystal spheres filled with golden stardust descend and rotate.
  - `30–45m`: Luxury Gold & Crystal Snow Globe forms with an elegant golden couple inside.
  - `45–60m`: Full Luxury Showcase — rotating Gold Tree, crystal orbs, and golden snow falling on obsidian glass.
- **Interleaved Shorts Sequence (With Soft Glass-Clink/Gold-Shimmer SFX):**
  - `Short 1`: **Liquid Gold Tree** — Molten gold rises and sculpts into a minimalist tree.
  - `Short 2`: **Crystal Orbs** — Transparent glass spheres with gold dust drop into frame.
  - `Short 3`: **Golden Shimmer & Crown** — Warm spotlight ignites reflections and golden star tops the tree.
  - `Short 4`: **Gold-Leaf Snow** — Micro gold flakes drift onto the obsidian mirror floor.
  - `Short 5 (Convergence #1)`: **Luxury Showcase** — Rotating Gold Tree, crystal orbs, and golden snowfall unite.
  - `Short 6`: **Obsidian & Gold Snow Globe** — Sleek gold pedestal and crystal dome form.
  - `Short 7`: **Golden Couple Inside** — Sculptural golden couple forms inside the crystal globe.
  - `Short 8 (Convergence #2)`: **Golden Waltz** — Gold stardust swirls as the couple dances in slow motion.

---

## 4. TECHNICAL & CPU RENDER EXECUTION CHECKLIST
- **3D-Only Gate:** Enforce `assertThreeJsScene` (`src/webgl-helper.ts`). Zero 2D fallbacks.
- **CPU Render Efficiency:** Render each 1-Hour video as **4 separate 15-minute 30fps segments** (`1920×1080`, `CRF 18` H.264), then stitch with FFmpeg `xfade=transition=fade:duration=4` + mix `-14 LUFS` soft anonymous holiday music.
- **Thumbnail Rule:** Clean, dark-studio high-contrast 3D render of the hero Christmas Tree / Snow Globe. Zero cluttered text.

---

## 5. MAXIMUM-REACH HOLIDAY SEO MATRIX (ANTI-SPAM COMPLIANT)

### A. Master 500-Char Tag Pool (1-Hour Videos — Broad + Exact + International)
`christmas, noel, xmas, christmas tree, noel tree, christmas ambience, christmas music, 1 hour christmas, 4k christmas screensaver, christmas background, cozy christmas, santa claus, reindeer, snow globe, christmas snow globe, winter wonderland, holiday ambience, relaxing christmas music, christmas tv background, 3d christmas, christmas lights, christmas fireplace, noel ambience, christmas sleep music, festive background`

### B. Shorts 500-Char Tag Pool (Discovery + Trend)
`christmas, noel, xmas, christmas tree, noel tree, santa claus, reindeer, snow globe, christmas shorts, 3d christmas, satisfying 3d, christmas animation, holiday magic, winter aesthetic, christmas lights, christmas countdown, christmas 2026`

### C. Natural Description Template (Zero Keyword Stuffing)
> Relax and transform your TV or monitor with this 1-Hour 3D **Christmas & Noel** visual ambience. Watch a glowing **Christmas Tree (Noel Tree)**, **Santa Claus**, **Reindeer**, and a magical **Christmas Snow Globe** slowly form and evolve in real-time 3D—accompanied by soft, royalty-free **Christmas instrumental music**.
>
> Designed as a zero-text, zero-loop **4K Christmas Screensaver** and **Cozy Holiday Background** for studying, sleeping, holiday parties, or relaxing at home.
>
> **Chapters:**
> 00:00 Christmas Tree Evolution
> 15:00 Santa & Winter Magic
> 30:00 The Christmas Snow Globe
> 45:00 Grand Holiday Finale
>
> `#christmas #noel #christmastree #christmasambience`

### D. Multi-Language Title & Description Localization (YouTube API / Studio)
Since 1-Hour videos have zero text and zero voiceover, add localized metadata for Tier-1 Europe + global reach:
- **EN (Primary):** `Christmas Tree & Santa 3D (1 Hour) | Relaxing Christmas Ambience & Soft Music`
- **FR (`Noël`):** `Sapin de Noël 3D & Père Noël (1 Heure) | Ambiance de Noël & Musique Douce`
- **DE (`Weihnachten`):** `Weihnachtsbaum 3D & Schneekugel (1 Stunde) | Entspannende Weihnachtsmusik`
- **ES (`Navidad`):** `Árbol de Navidad 3D (1 Hora) | Música Navideña Relajante y Ambiente`
- **TR (`Yılbaşı / Noel`):** `Yılbaşı Ağacı & Kar Küresi 3D (1 Saat) | Rahatlatıcı Noel ve Yılbaşı Fon Müziği`

---

## 6. SHORTS RETENTION, PACKAGING & 48-HOUR OPTIMIZATION PROTOCOL

### A. Mandatory Universal Rules (Enforce on ALL Shorts)
1. **Frame-0 Hook Rule (Zero Dead Air / Zero Dark Fade-In):**
   - In the Shorts feed, thumbnails are invisible—the video auto-plays at `0.0s`.
   - NEVER open with a black screen, empty background, or slow fade-in. Frame `0` MUST immediately display the brightest, high-contrast 3D object already in motion to maximize *Stayed to Watch* (`> 75%` target).
2. **Zero Mid-Video "Subscribe" Interruptions:**
   - Mid-video subscribe prompts cause sharp retention drop-offs. Strictly prohibited in all Shorts and long-form videos.
3. **Related Video Link + Fixed Daily Schedule:**
   - Every Short MUST link its **Related Video** field directly to the channel's 1-Hour Master Ambience video (or flagship 8–10m long-form video).
   - **Never publish immediately.** Schedule uploads at a **fixed daily US prime-time hour** per channel so YouTube finishes HD/VP9 processing before release and learns a consistent publishing rhythm.
4. **Short, Clean Titles (Max 50 Characters, Zero Hashtags):**
   - Keep Shorts titles **≤ 50 characters** with front-loaded curiosity/action words and **ZERO hashtags in the title** (keep hashtags strictly in the description).
5. **Never Delete Stalled Shorts + 48-Hour Diagnostic Rule:**
   - Do NOT delete Shorts that stall at `1,000–2,000` views—when a later Short breaks out, it pulls older catalog Shorts up with it.
   - Audit every Short **48 hours post-publish** on only 2 core metrics:
     - **Stayed to Watch (`> 75%` target)**
     - **Exact Drop-Off Second on the Retention Curve** — use this exact timestamp to tighten pacing in the next episode.

### B. Y-LABS Adapted Engagement & Branding Rules
1. **One-Word Comment Trigger (End-of-Short):**
   - **For Narrated 3D Shorts:** Ask viewers to comment a single specific word at the end (e.g., *"Comment `10`"*, *"Comment `CORE`"*).
   - **For Silent/Music Holiday Shorts:** Display a clean, minimal text cue in the final `2.0s` (e.g., `Comment "TREE"` / `Comment "SANTA"` / `Comment "GLOBE"`) paired with the auto-pinned comment to spike engagement signals without breaking the aesthetic.
2. **Consistent Branded Series Thumbnails (Channel Page & Search):**
   - Even though Shorts thumbnails don't show in the swipe feed, they drive clicks on the channel's Shorts tab, Search, and Suggested panels.
   - Maintain a **consistent, premium dark-studio series template** per channel using each channel's signature accent border/lighting (`#00F0FF` Cyan for Kinetic Lab, `#FF9500` Amber for Clear Mechanics, `#34C759` Emerald for Bio Mechanics, `#FFD60A` Gold for Wealth Mechanics) framing the hero 3D object—no cartoon faces or cluttered clickbait graphics.