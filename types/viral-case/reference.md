# Reference: Vox-Style Dark-Mood Paper-Collage Shorts (`vox-director`) — Viral-Case

This file describes the visual look of the **dark-mood Vox-style mixed-media paper-collage shorts** adapted from [`Alisa0808/vox-director`](https://github.com/Alisa0808/vox-director) (`styles.py`, `prompt-guide.md`, `beat-layer.md`, `motion.py`, `confetti.py`, and `mg_scrapbook.py`) for **true-crime / viral-case** stories in `aguud-remotion`. It is a description of **material**, not instructions.

**About the style:** Every shot uses `vox-director`'s tactile, punchy **mixed-media paper-collage** mechanics — torn-paper ALL-CAPS `ANTON` headline banners (`<TornBanner />`), crisp `#FAF6EC` 8 px scissor-cut rims, halftone photographic cutouts, real paper drop shadows, angled washi tape, distressed ink stamps & circular red seals, scattered geometric paper scraps (`<GeometricScraps />`), drifting paper confetti (`<PaperConfetti />`), and rotating gold sunburst payoff rays — staged on **deep, dark-graded colored paper grounds** (`<NoirStage />`) so cream newsprint, crimson accents, and neon/gold highlights command immediate true-crime tension.

---

## 0. Non-negotiables (visuals from `vox-director`; workflow, captions, research & watermark from `flow.md`)

All **visuals** (palette, backgrounds, typography, collage components, print textures, layout, and `motion.py` choreography) come from `Alisa0808/vox-director` (graded to dark-mood paper grounds for `viral-case`).

Four production-house rules from `flow.md` still apply verbatim:

1. **Voice-over flow.** See `flow.md` — two-stage Colab VoxCPM2 workflow (AI stops after `script.txt`, user supplies per-line WAVs + `audio_concat.wav` + `raw_whisper.json`, AI syncs scene timing to audio; all numbers spelled out in Indonesian words, English/acronyms written phonetically).
2. **Caption bar.** See `flow.md` — single-line near-black rounded bar (`#1F1F1E`, radius 24, max 4 words per chunk, current word yellow chip `#F4D44C` with dark text, other words `#FFFFFF`, soft drop shadow to separate cleanly from collage grain).
3. **Watermark & thumbnail.** See `flow.md` — frame 0 is a dedicated 1-frame `<ThumbnailFrame />`; every deliverable scene draws `<Watermark />` last on top (bottom-right `aguud-media-blue-on-white.png` ~90 × 90 px on 1080 × 1920, bottom-left `@aguud` pill badge, 40 px margin).
4. **Scene duration & visual rules.** See `flow.md` — every scene **≤ 5 s** (≤ 150 frames at 30 fps); same visual rules as investigation, **PLUS the `viral-case` silhouette exception**: humans/animals are allowed in code strictly as flat single-colour paper-cutout silhouettes (`<SilhouetteCutout />`, crisp scissor-cut `#FAF6EC` or `#D13B2E` paper rim + real drop shadow, no faces/features/shading) with a small taped ALL-CAPS name label directly above each one; humans/animals are otherwise allowed only when sourced from a real news screenshot, Magnific stock asset, or Pixabay clip.

---

## 1. What the deliverable is

|          |                                                                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Format   | **Vertical 9:16, 1080 × 1920 (primary)**, with a **16:9 (`1920 × 1080`)** native layout — see §5                                                             |
| Length   | **Portrait: ~45–120 s** at 30 fps (~6–12 narrative beats × 2 shots = ~12–24 shots, each shot 3–5 s, never > 5 s per `flow.md`). **Landscape: 8–10 menit**. |
| Language | Indonesian, casual Jakarta speech                                                                                                                            |
| Genre    | Viral-case dramatization / true-crime & viral news-claim explainer, with on-screen captions read as if spoken                                                |
| Method   | Dark-mood mixed-media paper collage: deep per-beat colored paper grounds, torn-paper ALL-CAPS headline banners, scissor-cut halftone cutouts & labeled `<SilhouetteCutout />` pieces, news clippings, angled washi tape, circular red seals, geometric scraps, drifting confetti, and gold sunburst payoff rays |
| Audio    | Voice-over + tactile paper/stamp/whoosh foley. See `flow.md` for `<SfxTrack />` (default volume `0.35`).                                                     |
| Ending   | Verdict / payoff scrapbook montage (`<ScrapbookEnding />` tilted cards over rotating gold sunburst rays, no channel handle or end-screen CTA)                |

The hook lands in **≤ 3 s** with a bold, punchy claim or provocative question on a torn-paper banner (`<TornBanner />`). The body unpacks the case beat by beat — **viral claim → context/origin → conflict/contradiction → data/evidence → raid/verdict → payoff** — alternating `WIDE` (`TornBanner` present) → `CLOSE`/`DETAIL` (no `TornBanner`, tight focal cutout/stat/clipping).

**Research capture: one screenshot holding the headline and its cover photo, taken during research.** Before building, open the viral news URL in a desktop browser (`devicePixelRatio 2`), and screenshot a single frame that contains both the headline block (publisher masthead + headline + author + date/time if visible) and the cover photo below or beside it. **NEVER run raw `chrome-headless-shell --screenshot` CLI commands** (they hang indefinitely on ad/analytics connections) — always capture with `node scripts/capture-news.mjs "<url>" "public/videos/<slug>-viral-case/assets/news-clipping.png"` (CDP + ad-blocking + 20 s hard timeout) or the interactive `browser` subagent. Save the PNG (≥ 1600 px wide) into the project's `refs/`, then copy what the scene uses into `public/videos/<slug>-viral-case/assets/`. Render it with `<NewsClipping />` (8 px `#FAF6EC` scissor-cut rim, `#F2EAD8` newsprint mat, angled washi tape, crisp print contrast, `<RubberStamp />`, and `SUMBER: PUBLISHER · YEAR`). Humans and animals inside the real news screenshot are allowed per `flow.md`. Credit the source + year on screen and in VO.

---

## 2. Palette (`VIRAL_CASE_BEATS` in `src/kits/viral-case/palette.ts`)

| Beat role                      | Dark Paper Ground             | Primary Hex | Accent & Companion                            |
| ------------------------------ | ----------------------------- | ----------- | --------------------------------------------- |
| `hook` · Opening Case          | Deep Espresso Clay            | `#241A12`   | Crimson `#E04A3A`, Steel Blue `#5B8DD6`       |
| `context` · Origin / Timeline  | Dark Amber / Mustard Ink      | `#3A2A0E`   | Newsprint `#F2EAD8`, Teal `#4ABFAE`           |
| `conflict` · Twist / Violence  | Deep Crimson Oxblood          | `#431210`   | Newsprint `#F2EAD8`, Gold `#F2C14E`           |
| `data` · Losses / Route / Tally| Deep Steel Navy               | `#1A2736`   | Coral `#F07A45`, Newsprint `#F2EAD8`          |
| `digital` · Raid / Court / Now | Charcoal Ink + Neon Accent    | `#121417`   | Neon Cyan `#2CE6D2`, Orange `#F58A1F`         |
| `verdict` · Payoff / Montage   | Deep Ink Black + Gold Rays    | `#0E0E10`   | Sunburst Gold `#F2C14E`, Vermilion `#D93829`  |

Shared collage swatches (`COLLAGE_SWATCHES`): `#F2EAD8` newsprint, `#FAF6EC` scissor-cut rim, `#1C1B19` ink, `#D13B2E` stamp/seal red, `#F2C14E` gold, `rgba(232, 213, 183, 0.82)` washi tape, `0 18px 30px rgba(10, 8, 6, 0.52)` paper shadow.

---

## 3. Typography & Print Finish

- **Headline banners (`<TornBanner />`):** `ANTON` ALL-CAPS (`76–88 px` on 9:16; `68–76 px` on 16:9), two-tone `#1C1B19` + `#D13B2E` accent word, on jagged `#F2EAD8` torn newsprint with angled washi tape and optional circular red seal (`sealText`).
- **Big cut-out stats (`<CutoutStat />`):** `ANTON` (`108 px`) on `#F2EAD8` paper with `#FAF6EC` rim + `COURIER_PRIME` label.
- **Silhouette labels (`<SilhouetteCutout />`):** `COURIER_PRIME` ALL-CAPS (`20 px`) on taped `#F2EAD8` paper strip directly above each flat single-colour silhouette.
- **Print texture:** Uncoated paper grain (`~6%`), Ben-Day halftone vignette (`~14%`), dark vignette for mood, and halftone dots on photographic cutouts.

---

## 4. Motion & Anti-Monotony Camera Rhythm (`motion.ts` & `beat-layer.md`)

- **Element entrances (`computeEntrance`):** `fly_in` (`easeBack`), `slap` (`1.42× → 1.0×` `easeBack`), `drop` (`easeBounce`), `pop_settle` (`1.28× → 1.0×`).
- **Continuous breathing (`computeBreathing`):** Gentle `±0.5–0.8°` sway and `~1%` scale breath once settled.
- **Impact camera shake (`impactShake`):** Exponential-decay sine on heavy slams/stamps.
- **Anti-monotony `cameraMove` alternation:** **Never repeat the same `cameraMove` on adjacent scenes.** Alternate across `push_in` · `pan` · `parallax` · `pull_out` · `tilt` · and reserve `static` for the final payoff/verdict beat.
- **Perpetual tactile energy:** `<GeometricScraps />` around margins + `<PaperConfetti />` gently drifting across the frame (kept clear of `<CaptionBar />` and `<Watermark />`).

---

## 5. Stage layout (9:16 primary, 1080 × 1920; 16:9 `1920 × 1080`)

- `y 0 → 100`: Top safe margin.
- `y 114 → 280`: `<TornBanner />` (`WIDE` / `title: true` shots only; omitted on `CLOSE` cut-in shots).
- `y 290 → 1520`: Main layered collage stage (`<NewsClipping />`, `<ArchivalCutout />`, `<SilhouetteCutout />`, `<CutoutStat />`, `<StackedTabChart />`, `<TornMapFissure />`, `<FoldedRedArrow />`, `<ScrapbookEnding />`).
- `y 1595 → 1685`: `<CaptionBar />` — see `flow.md`.
- `y 1685 → 1920`: Bottom safe margin + `<Watermark />` drawn last.
