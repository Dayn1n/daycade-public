# DayCade — Static GitHub Pages Showcase (720p 60Hz HD)

A self-contained, **zero-ROM** interactive showcase site ready to publish straight to GitHub Pages.

## What's Inside `site/`

- `index.html`, `styles.css`, `app.js`, `audio-mixer.js`, `xray-overlay.js`, `.nojekyll` — zero build tools, zero external CDNs, zero ROMs, single hardware-decoded `<video>` pipeline with zero-idle-rAF UI updates.
- `assets/sf3_p1.mp4`..`sf3_p4.mp4` + `assets/sf3_manifest.json` (`1280×720 @ 60 FPS`, 2s keyframes) — Full uncut 12-stage **Street Fighter III: 3rd Strike** Arcade 1CC from Coin-In & Fighter Select through Final Boss Gill, segmented seamlessly across stage boundaries so every file stays under 50 MB.
- `assets/sf3_p1.xrt.gz`..`sf3_p4.xrt.gz` — Compact 60 Hz vector X-Ray telemetry tracks rendered on a native-DPI `<canvas>` overlay (`xray-overlay.js`) synced via `requestVideoFrameCallback` for 0 ms instant X-Ray toggling with crisp CPS-3 pushboxes, hurtboxes, hitboxes, projectiles, 60 Hz P1 input tape, and live frame advantage.
- `assets/spf2tu_p1.mp4`..`spf2tu_p4.mp4` + `assets/spf2tu_manifest.json` (`1280×720 @ 60 FPS`, clean 4:3 arcade geometry) — Full uncut 9-stage **Super Puzzle Fighter II Turbo** Morrigan HARD Mode Arcade 1CC (`334,210` pts).
- `assets/ai_vs_ai_showcase.mp4` + `assets/ai_vs_ai_manifest.json` (`1280×720 @ 60 FPS`) — **AI vs AI** model-vs-model reel: Dudley (SA3) vs Makoto (SA2), Inhuman Ken vs Chun-Li mirror, Inhuman Ken vs Tournament Ryu, full 15/15 Evo #37 Daigo Parry + 12-hit Shippu K.O., and Puzzle Fighter Hybrid LSTM vs 2-Ply Grandmaster.
- `assets/daigo_xray_cut.mp4` + `assets/evo37_manifest.json` (`1280×720 @ 60 FPS`) — **Evo #37 X-Ray Director's Cut**: instant 60 FPS live CPS-3 ROM hitbox X-Ray of the 15/15 Daigo Parry + 12-hit Shippu K.O., followed by a slow-mo Windows XP Notepad plain-English breakdown.
- `assets/sf3_bgm.mp3`, `assets/sf3_kobu_bgm.mp3`, & `assets/spf2tu_bgm.mp3` — Clean CPS-3 (Jazzy NYC '99, Kobu) & CPS-2 (Puzzle Fighter) QSound stage BGM loops for real-time soundtrack swapping.

## Deploy to GitHub Pages

1. Stage `site/` into the public GitHub Pages repository root (every file stays `< 50 MB`, total bundle well under GitHub Pages' 1 GB limit).
2. All paths are relative (`./assets/...`) and `.nojekyll` is included, so it works on both user pages and project subpaths.
