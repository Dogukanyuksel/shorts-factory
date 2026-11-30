# Y-LABS install note

- Source: https://github.com/wheresryan22/anatomy @ 1482e8469b0a9e0d8cc18ea2740a01423d29ae80 (MIT, see LICENSE).
- Trimmed for this repo: removed `.git`, CI, evals, tests, `*.test.mjs`, example PDFs, and the community-gallery
  publisher (`scripts/publish.mjs`, `session.mjs`, `fingerprint.mjs`, `references/publish.md`) so nothing is ever
  pushed to a third-party repo or reads session logs.
- Use: isometric SVG/WebGL mechanical figures (Clear Mechanics exploded views, Kinetic Lab rigs, thumbnails).
  Build an example: `node .claude/skills/anatomy/examples/dial-indicator/build.mjs`;
  capture: `CHROME_PATH=/opt/pw-browsers/chromium node .claude/skills/anatomy/scripts/capture.mjs <page.html> --out <png>`.
- Not wired into the publish pipeline (Feature Freeze, CLAUDE.md §1): reference/design tool only.
