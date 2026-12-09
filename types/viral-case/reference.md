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
   - Capture at least **2 distinct** clean desktop screenshots (`deviceScaleFactor: 2`), each holding a headline block and cover photo, using `node scripts/capture-news.mjs "<direct-news-url>" "public/videos/<slug>-viral-case/assets/news-clipping-1.png" 1100 1200` (and `news-clipping-2.png`, …) (or the interactive `browser` subagent — **never** raw `chrome-headless-shell --screenshot`). Visually inspect each PNG with `read_file`. Topics may differ; a screenshot may be captured when discussing a specific detail of the topic. More than 2 screenshots are allowed.
   - Render with `<NewsClipping />` wrapped inside `<FoldedPaperReveal />` (max 3 total uses per screenshot, never within a 2-scene radius). Use at least 2 distinct news headline screenshots per video (more than 2 allowed).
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
| `gridDot`          | `rgba(20, 20, 18, 0.78)`     | Centered unclipped `84 px` intersection dots (`r=3.1`, faded analog ink + `1.7 px` RGB offset) |
| `gridLine`         | `rgba(24, 24, 22, 0.22)`     | Broken/faded dashed hairlines (`strokeDasharray="7 3 13 4 4 3"`, SVG `feTurbulence` + `feDisplacementMap` + `feGaussianBlur`) |
| `highlighter`      | `#C8FF3D`                    | Neon lime-yellow marker highlight sweeps (`<HighlighterSweep />`)     |
| `markerRed`        | `#C81D25`                    | Urgent red marker circles, underlines, vertical dividers, squiggles   |
| `stampBlue`        | `#1D4ED8`                    | Circular `@aguud` double-ring rubber stamp accessory (`<FadedArchiveStamp />`) |
| `inkBlack`         | `#141413`                    | Stark matte black evidence/stat/quote cards, label strips, serif ink  |
| `inkMuted`         | `#3E3E3A`                    | Secondary body copy and subtitles                                     |
| `cardText`         | `#F5F5F2`                    | Crisp off-white text inside black cards and `<InkLabelStrip />`       |
| `paperFoldFront`   | `#F4F3EE`                    | Creased white paper flaps & archival sheet backing for transparent cutouts |
| `chromaticRed/Cyan`| `rgba(210,32,38,0.45)` / `rgba(0,196,202,0.40)` | Subtle 1–2 px RGB print misregistration on headlines & grid dots |

---

## 3. Typography & Print Finish

- **Editorial Serif Headlines & Giant Years:** `MERRIWEATHER` (`700`/`900`) and `PLAYFAIR_DISPLAY` (`700`/`900`) rendered with `<FoldedTextReveal />` and subtle RGB chromatic fringe.
- **Evidence Stats, Cards & Label Strips:** `INTER_TIGHT` (`700`/`800`) and `INTER` (`500`/`600`) for `<EditorialStatCard />`, `<FactStackCard />`, `<InkLabelStrip />`, and `<SplitCompareBoard />`.
- **Silhouette & Source Labels:** `COURIER_PRIME` (`700`, ALL-CAPS) on `<SilhouetteCutout />` taped strips and `<NewsClipping />` (`SUMBER: PUBLISHER · YEAR`).
- **Print Texture:** Oversized SVG dot-grid canvas (`bleed 45%`), radial lighting vignette, and subtle `4.5%` archival paper grain.

### Minimum Font Size Rules (9:16 Portrait)

| Role | Minimum Size | Examples |
| --- | --- | --- |
| Kickers, labels, credits, attributions | **`≥ 32 px`** | `POSISI`, `PERAN`, `KUBU A`, `SUMBER: ...`, `— Attribution` |
| Body, sublabels, card details | **`≥ 36 px`** | `Riset & inovasi maju`, `FactStack` sublabels, `context` |
| Card / section titles | **`≥ 52 px`** | `EditorialQuoteCard`, `Kenyang` / `Pintar`, `Satu Kesimpulan` |
| Hero headlines & big stats | **`≥ 72 px`** | `Babak 1`, `438`, `PINTAR`, `SAMA-SAMA DIBUTUHKAN` |

---

## 4. Must-Have Motion Language (`cameraRig.ts`, `DotGridStage.tsx`, `FoldedPaperReveal.tsx`, `FoldedTextReveal.tsx`)

1. **1:1 Infinite Faded Dot-Grid World & Camera (`<DotGridWorldCanvas />` + `<DotGridBeat />`):**
   - **Unique world `(x, y)` per beat + Pre-mounted Opposite-Drag + Direction Variety:** Give every beat its own unique `(x, y)` cell on the infinite `84 px` faded dot-grid canvas (`feTurbulence` + `feDisplacementMap` + `feGaussianBlur` + centered unclipped dots). Mount incoming beats **~28 frames early** with fast primary reveals (`delayFrames: 0–6`) so destination components are **already present** at `(x, y)` during camera drags and glide in opposite to the camera movement. **Never drag the camera in the same direction more than 2 times in a row (max 2 consecutive drags in the same direction, then switch to left/right/up/down/diagonal), and ensure every video uses a distinct, randomized camera drag path rather than a fixed repeating pattern.**
   - **Deep Zoom-In Math (Zero Clipping):** Keep zoom-in focal blocks compact at `~396–410 px` world width (`scale(0.45)` of `880 px`) so the camera can zoom dramatically **`1.0× → 2.10×–2.15×`** without clipping left/right edges.
   - **True Zoom-Out Math:** Start tightly zoomed in (**`1.62×–1.65×`**, outer edges intentionally outside the frame) and pull back to `1.0×` to reveal the full spread.
   - **Fast 2× Snappy Zoom Timing & Motion Blur:** Complete zoom-in and zoom-out transitions in **~30–50 frames** followed by a clean reading hold, using `whip` S-curve easing (`Easing.bezier(0.78, 0, 0.22, 1)`) and velocity-coupled motion blur (`maxBlurPx: 3.2`).
   - **Standalone single-scene fallback:** `<DotGridStage />` also uses the infinite faded dot-grid renderer and velocity-coupled motion blur. Never repeat the exact same camera move on adjacent scenes.
2. **Animate Anything — 12 fps Origami Fold & 15 fps Stepped Ink:**
    - **Images, news clippings, silhouettes & cards (`<FoldedPaperReveal />`):** 12 fps stop-motion origami unfold (closed multi-facet packet → attached triangular flaps sharing exact polygonal opening vertices → jagged `tornEdges` settle + gentle micro-breathing). Mount transparent PNG cutouts on a solid `#F4F3EE` archival sheet so flaps never float over transparency. **Folded-paper animation duration is extended by +2 s on top of the base timing.**
   - **All text (`<FoldedTextReveal />`):** 15 fps stepped editorial ink/paper unmask reveal with subtle RGB chromatic fringe — never static text.
   - **Editorial marks (`EditorialMarks.tsx`):** `<HighlighterSweep />` sweeps left-to-right, `<RedMarkerStroke />` and `<DashedGuidePath />` draw on via `strokeDashoffset`, and `<InkLabelStrip />` wipes open.
   - **Reusable 100%-Opacity Accessories (`EditorialAccessories.tsx`):** Render `<EditorialAccessories />` (`<ArchiveHeaderBar />`, `<CropMarks />`, `<SideRulerTicks />`, `<VerticalBarcode />`, `<FadedArchiveStamp />`, `<WashiTapeStrip />`, `<MarginDoodle />`) at bold scale and **`opacity: 1` (100%, never faint)** on every beat. Keep red editorial stamps (`ARSIP`, `VIRAL`, `FAKTA`, `KASUS`, `DATA`, `BUKTI`, `#C81D25`) across beats, and insert the **blue (`#1D4ED8`) circular `@aguud` double-ring stamp** (`showAguudStamp`) **exactly once per video (min 1×, max 1×)**, keeping `y: 1560–1920` clear for `<CaptionBar />` and `<Watermark />`.

---

## 5. Stage Layout (9:16 primary, 1080 × 1920; 16:9 `1920 × 1080`)

- **Portrait (`9:16`, `1080 × 1920`) — `flex-col` priority:** Prioritize **`flex-col`** vertical stacking and bold mobile-scale typography (`52–112 px` headlines/quotes/stats) so every beat fills **65%–80%** of the `y 110 → 1530` safe zone with zero awkward empty voids.
  - `y 0 → 100`: Top safe margin (dot-grid + dashed guide paths).
  - `y 110 → 360`: Editorial headline zone (`<HighlighterSweep />` + `<FoldedTextReveal />` serif title / year + `<InkLabelStrip />` kicker).
  - `y 370 → 1540`: Main unfolded documentary stage (`<FoldedPaperReveal />` wrapping `<NewsClipping />`, `<SilhouetteCutout />`, archival/AI cutouts, `<EditorialStatCard />`, `<FactStackCard />`, `<EditorialQuoteCard />`, or stacked `<SplitCompareBoard />`, annotated with `<RedMarkerStroke />`).
  - `y 1595 → 1685`: `<CaptionBar />` — see `flow.md`.
  - `y 1685 → 1920`: Bottom safe margin + `<Watermark />` drawn last.
- **Landscape (`16:9`, `1920 × 1080`) — `flex-row` priority:** Prioritize **`flex-row`** side-by-side editorial spreads (headline + photo/silhouette left, `<FactStackCard />` or `<SplitCompareBoard />` right) with `<CaptionBar />` at `y 890 → 1050`.
