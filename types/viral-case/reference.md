# Reference: Dot-Grid Editorial & Folded-Paper Documentary Shorts — Viral-Case

This file describes the visual look for **`viral-case`** shorts in `aguud-remotion`, modeled **visually only** after the reference frames in `ref-viral-case-and-investigation/frames/`. It is a description of **material**, not instructions.

**About the style:** Every shot lives on a tactile **archival dot-grid paper canvas** (`<DotGridStage />`) that physically **zooms in, zooms out, and drags side-to-side** with the camera (`cameraRig.ts`). For `viral-case` storytelling, the editorial look leans into sharp documentary contrast — bold serif headlines (`MERRIWEATHER` / `PLAYFAIR_DISPLAY`), neon lime-yellow marker sweeps (`<HighlighterSweep />`), urgent crimson marker circles/underlines/dividers (`<RedMarkerStroke />`), dashed guide paths (`<DashedGuidePath />`), stark matte-black evidence/stat/quote cards (`<EditorialStatCard />`, `<FactStackCard />`, `<EditorialQuoteCard />`, `<SplitCompareBoard />`), and **3D folded-paper reveals** (`<FoldedPaperReveal />` & `<FoldedTextReveal />`) for every image, news clipping, silhouette, and text block.

---

## 0. Non-negotiables (workflow, captions, research, screenshot, asset generation & watermark from `flow.md`)

All **visuals** (dot-grid paper background, typography, folded-paper reveals, highlighter sweeps, red marker strokes, matte-black cards, and camera motion) come from `ref-viral-case-and-investigation/frames/`.

Six production-house rules from `flow.md` still apply verbatim:

1. **Voice-over flow.** See `flow.md` — two-stage Colab VoxCPM2 workflow (AI stops after `script.txt`, user supplies per-line WAVs + `audio_concat.wav` + `raw_whisper.json`, AI syncs scene timing to audio; all numbers spelled out in Indonesian words, English/acronyms written phonetically).
2. **Caption bar.** See `flow.md` — `<CaptionBar />` driven by `raw_whisper.json`: single-line near-black rounded bar (`#1F1F1E`, radius 24, max 4 words per chunk, current word yellow chip `#F4D44C` with dark text, other words `#FFFFFF`, soft drop shadow).
3. **Watermark & thumbnail.** See `flow.md` — frame 0 is a dedicated 1-frame `<ThumbnailFrame />`; every deliverable scene draws `<Watermark />` last on top (bottom-right `aguud-media-blue-on-white.png` ~90 × 90 px on 1080 × 1920, bottom-left `@aguud` pill badge, 40 px margin).
4. **Research & real news screenshot flow.** See `flow.md`:
   - Collect facts from credible sources and credit source + year on screen and in VO.
   - Capture one clean desktop screenshot (`deviceScaleFactor: 2`) holding both the headline block and cover photo using `node scripts/capture-news.mjs "<direct-news-url>" "public/videos/<slug>-viral-case/assets/news-clipping.png" 1100 1200` (or the interactive `browser` subagent — **never** raw `chrome-headless-shell --screenshot`). Visually inspect the PNG with `read_file`.
   - Render with `<NewsClipping />` wrapped inside `<FoldedPaperReveal />` (max 3 total uses, never within a 2-scene radius).
5. **AI image generation, asset sourcing & `viral-case` silhouette exception.** See `flow.md`:
   - Native AI image generation is encouraged for props, objects, textures, and editorial scenes (**strictly NO humans and NO animals**). Prompt for subjects isolated on a flat `#FFFFFF` background with no cast shadow, remove backgrounds offline via Python `rembg` (`uv run --with "rembg[cpu]" --with pillow ...`), and visually QA both PNGs before wiring into Remotion inside `<FoldedPaperReveal />`.
   - **`viral-case` silhouette exception:** Humans/animals are allowed in code strictly as flat single-colour paper-cutout silhouettes (`<SilhouetteCutout />`, crisp scissor-cut `#FAF6EC` or `#D13B2E` paper rim + drop shadow, no faces/features/shading) with a small taped ALL-CAPS name label directly above each one, animated in via `<FoldedPaperReveal />`. Humans/animals are otherwise allowed only when sourced from a real news screenshot, Magnific stock asset, or Pixabay clip (`<Video>`).
6. **Scene duration & SFX.** Every scene **≤ 5 s** (≤ 150 frames at 30 fps). Split longer VO lines across multiple scenes so visuals and camera moves keep changing. Pass `sfxCues` into `<VideoShell />` (`<SfxTrack />`, default volume `0.35`).

---

## 1. What the deliverable is

|          |                                                                                                                                      |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Format   | **Vertical 9:16, 1080 × 1920 (primary)**, with a **16:9 (`1920 × 1080`)** native layout — see §5                                     |
| Length   | **Portrait: ~45–120 s** at 30 fps (~10–24 scenes, each scene ≤ 5 s / ≤ 150 frames). **Landscape: 8–10 menit**.                       |
| Language | Indonesian, casual Jakarta speech                                                                                                    |
| Genre    | Viral-case dramatization / true-crime & viral news-claim explainer, with on-screen captions read as if spoken                        |
| Method   | Archival dot-grid paper stage, kinetic camera zoom & side-to-side drags, 3D folded-paper image & text reveals, lime highlighter sweeps, urgent crimson marker strokes, matte-black evidence/stat/quote cards, and labeled `<SilhouetteCutout />` pieces |
| Audio    | Voice-over + crisp paper-fold, marker-stroke, and camera-whoosh foley (`<SfxTrack />`, volume `0.35`).                               |

The hook lands in **≤ 3 s** with a bold claim or provocative question unfolded with `<FoldedTextReveal />` over a `<HighlighterSweep />`. The body unpacks the case beat by beat — **viral claim → context/origin → conflict/contradiction → data/evidence → raid/verdict → payoff** — alternating tight focal evidence shots with wide comparison/timeline spreads.

---

## 2. Palette & Dot-Grid Paper Background (`DOT_GRID_PALETTE` in `src/kits/investigation/dotGridPalette.ts`)

| Token              | Hex / Value                  | Usage                                                                 |
| ------------------ | ---------------------------- | --------------------------------------------------------------------- |
| `paperBase`        | `#E6E5E0`                    | Primary archival off-white dot-grid paper ground (`<DotGridStage />`) |
| `gridDot`          | `#1A1A18`                    | Crisp `54 px` grid intersection dots (with `1.2 px` RGB print offset) |
| `gridLine`         | `rgba(26, 26, 24, 0.14)`     | Fine graph hairlines connecting grid dots                             |
| `highlighter`      | `#C8FF3D`                    | Neon lime-yellow marker highlight sweeps (`<HighlighterSweep />`)     |
| `markerRed`        | `#C81D25`                    | Urgent red marker circles, underlines, vertical dividers, squiggles   |
| `inkBlack`         | `#141413`                    | Stark matte black evidence/stat/quote cards, label strips, serif ink  |
| `inkMuted`         | `#3E3E3A`                    | Secondary body copy and subtitles                                     |
| `cardText`         | `#F5F5F2`                    | Crisp off-white text inside black cards and `<InkLabelStrip />`       |
| `paperFoldFront`   | `#F4F3EE`                    | Creased white paper flaps during `<FoldedPaperReveal />`              |
| `chromaticRed/Cyan`| `rgba(220,38,38,0.42)` / `rgba(0,206,209,0.42)` | Subtle 1–2 px RGB print misregistration on headlines & grid dots |

---

## 3. Typography & Print Finish

- **Editorial Serif Headlines & Giant Years:** `MERRIWEATHER` (`700`/`900`) and `PLAYFAIR_DISPLAY` (`700`/`900`) rendered with `<FoldedTextReveal />` and subtle RGB chromatic fringe.
- **Evidence Stats, Cards & Label Strips:** `INTER_TIGHT` (`700`/`800`) and `INTER` (`500`/`600`) for `<EditorialStatCard />`, `<FactStackCard />`, `<InkLabelStrip />`, and `<SplitCompareBoard />`.
- **Silhouette & Source Labels:** `COURIER_PRIME` (`700`, ALL-CAPS) on `<SilhouetteCutout />` taped strips and `<NewsClipping />` (`SUMBER: PUBLISHER · YEAR`).
- **Print Texture:** Oversized SVG dot-grid canvas (`bleed 45%`), radial lighting vignette, and subtle `4.5%` archival paper grain.

---

## 4. Must-Have Motion Language (`cameraRig.ts`, `DotGridStage.tsx`, `FoldedPaperReveal.tsx`, `FoldedTextReveal.tsx`)

1. **1:1 Infinite Dot-Grid World & Camera (`<DotGridWorldCanvas />` + `<DotGridBeat />`):**
   - **Primary multi-beat camera system:** Place every narrative beat at world coordinates `(x, y)` inside `<DotGridWorldCanvas keyframes={...}>` using `<DotGridBeat x={...} y={...}>`. The SVG dot-grid (`54 px` spacing) is mathematically infinite and locked 1:1 to `(x, y, zoom)` via `patternTransform`, so when the camera drags side-to-side (`x: 0 → width → 2 * width`), Beat A physically slides off-screen while Beat B slides in on the exact same unbroken dot grid.
   - **Dramatic Zoom In & Zoom Out:** Animate `zoom` cleanly between wide (`0.75×–1.0×`) and tight detail (`1.35×–1.8×`) centered on any `(x, y)` focal point.
   - **Snappy S-Curve Whip Drags & Velocity Motion Blur:** `computeCameraTrack()` uses S-curve `whip` easing (`Easing.bezier(0.78, 0, 0.22, 1)`) and computes instantaneous velocity to apply subtle optical blur (`0 → 3.2 px`) during fast drags and zooms, snapping razor-sharp at rest.
   - **Standalone single-scene fallback:** `<DotGridStage cameraMove="zoom_in" | "zoom_out" | "drag_left" | "drag_right" | "drag_up" | "drag_down" | "zoom_drag_left" | "zoom_drag_right" />` also uses the infinite dot-grid renderer and velocity-coupled motion blur. Never repeat the exact same camera move on adjacent scenes.
3. **Animate Anything — Folded Effects for Both Images & Text:**
   - **Images, news clippings, silhouettes & cards (`<FoldedPaperReveal />`):** Enter from a 3D creased/folded white paper state (`perspective(1200px)`, expanding polygonal clip-path, peeling triangular paper flaps) and maintain gentle micro-breathing once flat.
   - **All text (`<FoldedTextReveal />`):** Headlines, years, labels, quotes, and body lines unfold word-by-word or line-by-line via 3D paper-crease `rotateX` + `clipPath` unfold — never static text.
   - **Editorial marks (`EditorialMarks.tsx`):** `<HighlighterSweep />` sweeps left-to-right, `<RedMarkerStroke />` and `<DashedGuidePath />` draw on via `strokeDashoffset`, and `<InkLabelStrip />` wipes open.

---

## 5. Stage Layout (9:16 primary, 1080 × 1920; 16:9 `1920 × 1080`)

- `y 0 → 100`: Top safe margin (dot-grid + dashed guide paths).
- `y 110 → 360`: Editorial headline zone (`<HighlighterSweep />` + `<FoldedTextReveal />` serif title / year + `<InkLabelStrip />` kicker).
- `y 370 → 1540`: Main unfolded documentary stage (`<FoldedPaperReveal />` wrapping `<NewsClipping />`, `<SilhouetteCutout />`, archival/AI cutouts, `<EditorialStatCard />`, `<FactStackCard />`, `<EditorialQuoteCard />`, or `<SplitCompareBoard />`, annotated with `<RedMarkerStroke />`).
- `y 1595 → 1685`: `<CaptionBar />` — see `flow.md`.
- `y 1685 → 1920`: Bottom safe margin + `<Watermark />` drawn last.
- **16:9 (`1920 × 1080`):** Wide side-by-side editorial spreads (headline + photo/silhouette left, `<FactStackCard />` or `<SplitCompareBoard />` right) with `<CaptionBar />` at `y 890 → 1050`.
