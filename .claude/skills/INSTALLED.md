# Installed agent skills (Y-LABS)

| Skill | Source (license) | Used for |
|---|---|---|
| anatomy | wheresryan22/anatomy @1482e84 (MIT) — gallery publisher removed | Isometric mechanism figures → long-form blueprint thumbnails (`src/anatomy-thumb.ts`) |
| 3dviz-pro-max | viettranx/3dviz-pro-max `skills/3dviz-pro-max` (MIT) | Three.js 3D scene/explainer craft (object knowledge, composition, rigs) |
| ffmpeg-skill | kajisho5/ffmpeg-skill (MIT), stdlib Python, no cloud | Local FFmpeg edits, captions, loudness, platform export checks |
| yt-audit, yt-chapters, yt-comment, yt-edit, yt-package, yt-plan, yt-retention, yt-script, yt-seo, yt-shorts, yt-viral | Jakeschincariol/youtube-agent-skill (MIT) | Title/thumbnail lint (`yt-package/title.py`), hooks (`yt-script/hookscore.py`), SEO, chapters, retention |
| find-skills | vercel-labs/skills (`npx skills add`) | Discovering more skills (skills.sh is blocked by this environment's network; GitHub search works) |

Rejected after review: lemo-wake (CC-BY-NC — no commercial use), vox-director (paid Atlas Cloud API),
simon-skills / sweety-handdraw-video / hand-drawn-video-prompts (paid Chinese TTS / image-gen), kid-papercraft
(copyrighted kids' IPs), stickman-video-director (no license, 732 MB), claude-motion-design (personal pipeline,
paid TTS + stock), claude-animated-shorts (cartoon style + Remotion licence), social-media-research-skills
(paid ScrapeCreators API), OpenMontage (AGPL), webgpu-claude-skill (no license).
