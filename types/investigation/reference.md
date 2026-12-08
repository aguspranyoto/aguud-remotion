# Reference: Vox-Style Paper-Collage Shorts (`vox-director`) — Investigation

This file describes the visual look of the **Vox-style paper-collage shorts** from [`Alisa0808/vox-director`](https://github.com/Alisa0808/vox-director) (`styles.py`, `prompt-guide.md`, `beat-layer.md`, `motion.py`, `confetti.py`, and `mg_scrapbook.py`) so it can be rebuilt cleanly in `aguud-remotion`. It is a description of **material**, not instructions.

**About the source:** `vox-director` produces bold, punchy, hand-assembled **mixed-media paper-collage shorts** where every narrative beat is a vivid, high-contrast collage poster that comes alive: bold flat colored paper grounds that shift per beat, torn-paper ALL-CAPS headline banners (`ANTON`), scissor-cut printed/halftone cut-outs with `#FAF6EC` white paper borders and real paper drop shadows, newspaper clippings, angled washi tape, distressed ink stamps & circular red seals, radiating sunburst rays, drifting paper confetti, and scattered geometric paper scraps. Each beat splits into **two short shots** — a `WIDE` establishing collage with the torn-paper headline banner, followed by a `CLOSE`/`DETAIL` cut-in on the same colored paper ground with no headline banner.

---

## 0. Non-negotiables (visuals from `vox-director`; workflow, captions, research & watermark from `flow.md`)

All **visuals** (palette, backgrounds, typography, collage components, print textures, layout, and `motion.py` choreography) come directly from `Alisa0808/vox-director`.

Four production-house rules from `flow.md` still apply verbatim:

1. **Voice-over flow.** See `flow.md` — two-stage Colab VoxCPM2 workflow (AI stops after `script.txt`, user supplies per-line WAVs + `audio_concat.wav` + `raw_whisper.json`, AI syncs scene timing to audio; all numbers spelled out in Indonesian words, English/acronyms written phonetically).
2. **Caption bar.** See `flow.md` — single-line near-black rounded bar (`#1F1F1E`, radius 24, max 4 words per chunk, current word yellow chip `#F4D44C` with dark text, other words `#FFFFFF`, soft drop shadow to separate cleanly from collage grain).
3. **Watermark & thumbnail.** See `flow.md` — frame 0 is a dedicated 1-frame `<ThumbnailFrame />`; every deliverable scene draws `<Watermark />` last on top (bottom-right `aguud-media-blue-on-white.png` ~90 × 90 px on 1080 × 1920, bottom-left `@aguud` pill badge, 40 px margin).
4. **Scene duration & visual rules.** See `flow.md` — every scene **≤ 5 s** (≤ 150 frames at 30 fps); never draw humans or animals in code (build code-drawn scenes with objects, documents, artifacts, screens, charts, maps, props, and typography; humans and animals are allowed only when sourced from a real news screenshot, Magnific stock asset, or Pixabay clip, treated as scissor-cut collage stickers).

---

## 1. What the deliverable is

|          |                                                                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Format   | **Vertical 9:16, 1080 × 1920 (primary)**, with a **16:9 (`1920 × 1080`)** native layout — see §7 & §7a                                                       |
| Length   | **Portrait: ~45–120 s** at 30 fps (~6–12 narrative beats × 2 shots = ~12–24 shots, each shot 3–5 s, never > 5 s per `flow.md`). **Landscape: 8–10 menit**. |
| Language | Indonesian, casual Jakarta speech                                                                                                                            |
| Genre    | Educational investigation / fact-check / viral news-claim explainer, with on-screen captions read as if spoken                                               |
| Method   | Hand-cut mixed-media paper collage: bold flat per-beat color paper grounds, torn-paper ALL-CAPS headline banners, scissor-cut printed/halftone cut-outs with `#FAF6EC` paper edges & real drop shadows, newspaper clippings, washi tape, ink stamps, geometric scraps, drifting confetti, and sunburst rays |
| Audio    | Voice-over + tactile paper/stamp/whoosh foley. See `flow.md` for `<SfxTrack />` (default volume `0.35`).                                                     |
| Ending   | Verdict / payoff scrapbook montage (`<ScrapbookEnding />` tilted cards arrayed over rotating gold sunburst rays, no channel handle or end-screen CTA)         |

The hook lands in **≤ 3 s** with a bold, punchy claim or provocative question on a torn-paper banner (`<TornBanner />`). The body unpacks the viral claim beat by beat — **claim → context/origin → conflict/contradiction → data/evidence → modern/digital detail → verdict** — with every beat alternating `WIDE` (`TornBanner` present) → `CLOSE`/`DETAIL` (no `TornBanner`, tight focal cutout/stat/clipping).

**Research capture: one screenshot holding the headline and its cover photo, taken during research.** Before building, open the viral news URL in a desktop browser (`devicePixelRatio 2`), and screenshot a single frame that contains both the headline block (publisher masthead + headline + author + date/time if visible) and the cover photo below or beside it. **NEVER run raw `chrome-headless-shell --screenshot` CLI commands** (they hang indefinitely on ad/analytics connections) — always capture with `node scripts/capture-news.mjs "<url>" "public/videos/<slug>-investigation/assets/news-clipping.png"` (CDP + ad-blocking + 20 s hard timeout) or the interactive `browser` subagent. Save the PNG (≥ 1600 px wide) into the project's `refs/`, then copy what the scene uses into `public/videos/<slug>-investigation/assets/`. Render it with `<NewsClipping />` (8 px `#FAF6EC` scissor-cut rim, `#F2EAD8` newsprint mat, angled washi tape, crisp print contrast, `<RubberStamp />`, and `SUMBER: PUBLISHER · YEAR`). Humans and animals inside the real news screenshot are allowed per `flow.md`. Credit the source + year on screen and in VO.

---

## 2. Palette (bold flat per-beat colored paper grounds + shared collage swatches)

Every narrative beat switches to a **bold flat colored paper ground** (`INVESTIGATION_BEATS` in `src/kits/investigation/palette.ts`):

| Beat role                      | Paper Ground Name             | Primary Hex | Accent & Companion                            |
| ------------------------------ | ----------------------------- | ----------- | --------------------------------------------- |
| `hook` · Opening Claim         | Earthy Clay Tan               | `#C8A27A`   | Stamp Red `#D13B2E`, Cobalt `#2962A8`         |
| `context` · Discovery / Origin | Warm Gold Amber / Mustard     | `#E5A93B`   | Ink `#1C1B19`, Teal `#3FA796`                 |
| `conflict` · Twist / Clash     | Imperial Deep Red             | `#B8322A`   | Newsprint `#F2EAD8`, Gold `#F2C14E`           |
| `data` · Institution / Numbers | Cold Steel Blue               | `#4E7A96`   | Coral `#E86A33`, Newsprint `#F2EAD8`          |
| `digital` · Modern / Deep Dive | Dark Charcoal + Neon Accent   | `#1E2226`   | Neon Cyan `#2CE6D2`, Orange `#F58A1F`         |
| `verdict` · Payoff / Montage   | Deep Ink Black + Gold Rays    | `#18181A`   | Sunburst Gold `#F2C14E`, Vermilion `#D93829`  |

### Shared collage swatches (`COLLAGE_SWATCHES`)

- Torn-paper banner / newsprint: `#F2EAD8`
- Scissor-cut paper border: `#FAF6EC` (6–8 px around cutouts)
- Deep print ink: `#1C1B19`
- Stamp red / circular seal: `#D13B2E`
- Cobalt accent: `#2962A8`
- Sunburst gold: `#F2C14E`
- Teal scrap: `#3FA796`
- Washi tape: `rgba(232, 213, 183, 0.82)`
- Paper drop shadow: `0 14px 24px rgba(15, 12, 10, 0.40)`

### Optional theme presets (`VOX_THEME_PRESETS`)
`american-retro` (default) · `newsprint-editorial` · `swiss-modern` · `punk-zine` · `soviet-constructivist` · `atomic-age` · `70s-groovy`.

---

## 3. Typography & Print Finish

- **Headline banners (`<TornBanner />`):** `ANTON` ALL-CAPS (`76–88 px` on 9:16; `68–76 px` on 16:9), two-tone `#1C1B19` + `#D13B2E` accent word, subtle `2 px` print-misregistration shadow, on jagged `#F2EAD8` torn newsprint with angled washi tape and optional circular red seal (`sealText`).
- **Big cut-out stats (`<CutoutStat />`):** `ANTON` (`108 px`) on `#F2EAD8` paper with `#FAF6EC` rim + `COURIER_PRIME` label.
- **Metadata / source strips (`<TypewriterStrip />`, `<ShippingTag />`):** `COURIER_PRIME` ALL-CAPS (`22–30 px`).
- **Print texture:** Uncoated paper grain SVG noise (`~6%`), Ben-Day halftone dot vignette (`~14%`), and halftone dot overlay on photographic cutouts.

---

## 4. Motion & Anti-Monotony Camera Rhythm (`motion.ts` & `beat-layer.md`)

- **Element entrances (`computeEntrance`):** `fly_in` (off-screen with `easeBack` overshoot), `slap` (`1.42× → 1.0×` with `easeBack` snap), `drop` (`easeBounce`), `pop_settle` (`1.28× → 1.0×` smooth focus-pop).
- **Continuous breathing (`computeBreathing`):** Once settled, elements maintain a gentle `±0.5–0.8°` sway and `~1%` scale breath so the collage never feels dead-still.
- **Impact camera shake (`impactShake`):** Exponential-decay sine triggered on heavy slams/stamps.
- **Anti-monotony `cameraMove` alternation:** **Never repeat the same `cameraMove` on adjacent scenes.** Alternate across `push_in` · `pan` · `parallax` · `pull_out` · `tilt` · and reserve `static` for the final payoff/verdict beat.
- **Perpetual tactile energy:** `<GeometricScraps />` around margins + `<PaperConfetti />` gently drifting across the frame (kept clear of `<CaptionBar />` and `<Watermark />`).

---

## 5. Stage layout (9:16 primary, 1080 × 1920)

| Zone                           | Content                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------- |
| `y 0 → 100`                    | Top safe margin                                                                             |
| `y 114 → 280`                  | `<TornBanner />` (on `WIDE` / `title: true` shots only; omitted on `CLOSE` cut-in shots)    |
| `y 290 → 1520`                 | Main layered collage stage (`<NewsClipping />`, `<ArchivalCutout />`, `<CutoutStat />`, `<StackedTabChart />`, `<TornMapFissure />`, `<FoldedRedArrow />`, `<ScrapbookEnding />`) |
| `y 1595 → 1685`                | `<CaptionBar />` — see `flow.md` (single-line `#1F1F1E` bar, max 4 words, `#F4D44C` chip)    |
| `y 1685 → 1920`                | Bottom safe margin + `<Watermark />` drawn last                                             |

### 16:9 Native Spread (`1920 × 1080`)
- Top-left or centered `<TornBanner />` (`y 48 → 200`), split left/right collage cutouts (`x 80 → 920` and `x 960 → 1840`), `<CaptionBar />` at `y 890 → 1050`.
