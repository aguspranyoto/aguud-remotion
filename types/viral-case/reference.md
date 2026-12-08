# Reference: Dark-Desk Archival Stop-Motion Dossier (`ref.mp4`) — Viral-case

This file describes the visual look of the **dark-desk archival stop-motion paper-dossier** style extracted from `ref.mp4` (3840 × 2160, 30 fps, 44 s, 10 tactile desk-collage tableaux), graded for a **true-crime / viral-case evidence-desk mood** so it can be rebuilt cleanly in `aguud-remotion` without opening the source video. It is a description of **material**, not instructions.

**About the source (`ref.mp4`):** Every shot is an **overhead flat-lay stop-motion desk composition** built from physical archival paper craft: manila evidence folders with center spine creases, vintage maps, aged newsprint clippings, silver-gelatin B&W photographic cutouts with crisp off-white (or thin crimson) scissor-cut rims, translucent masking tape, antique brass pushpins, taut red cotton string, folded crimson construction-paper arrows, 35mm film strips, tied shipping tags, graph-paper pads, boxed rubber stamps, and typewriter label strips. Viral-case keeps **100 % of `ref.mp4`'s physical dossier mechanics and stepped stop-motion cadence (~10–12 fps)**, staged on **low-key dark archival desk surfaces** (charcoal desk mat, smoked slate evidence board, deep espresso ledger) so cream clippings, typewriter strips, B&W cutouts, brass pushpins, and crimson string pop with true-crime tension.

---

## 0. Non-negotiables (visuals from `ref.mp4`; workflow, captions, research & watermark from `flow.md`)

All **visuals** (physical paper craft, archival photography, brass pins & red string, typography, layout, and stepped stop-motion language) come strictly from `ref.mp4` (with dark-desk lighting for viral-case mood).

Four production-house rules from `flow.md` still apply verbatim:

1. **Voice-over flow.** See `flow.md` — two-stage Colab VoxCPM2 workflow (AI stops after `script.txt`, user supplies per-line WAVs + `audio_concat.wav` + `raw_whisper.json`, AI syncs scene timing to audio; all numbers spelled out in Indonesian words, English/acronyms written phonetically).
2. **Caption bar.** See `flow.md` — single-line near-black rounded bar (`#1F1F1E`, radius 24, max 4 words per chunk, current word yellow chip `#F4D44C` with dark text, other words `#FFFFFF`, soft drop shadow to separate cleanly from the evidence desk).
3. **Watermark & thumbnail.** See `flow.md` — frame 0 is a dedicated 1-frame `<ThumbnailFrame />`; every deliverable scene draws `<Watermark />` last on top (bottom-right `aguud-media-blue-on-white.png` ~90 × 90 px on 1080 × 1920, bottom-left `@aguud` pill badge, 40 px margin).
4. **Scene duration & visual rules.** See `flow.md` — every scene **≤ 5 s** (≤ 150 frames at 30 fps); same visual rules as investigation, **PLUS the `viral-case` silhouette exception**: humans/animals are allowed in code strictly as flat single-colour paper-cutout silhouettes (`<SilhouetteCutout />`, crisp scissor-cut paper rim + overhead drop shadow, no faces/features/shading) with a small ALL-CAPS typewriter name label directly above each one; humans/animals are otherwise allowed only when sourced from a real news screenshot, Magnific stock asset, or Pixabay clip (treated as B&W archival paper cutouts).

---

## 1. What the deliverable is

|          |                                                                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Format   | **Vertical 9:16, 1080 × 1920 (primary)**, with a **16:9 (`1920 × 1080`)** native desk-spread layout matching `ref.mp4` — see §7 & §7a                        |
| Length   | **Portrait: ~45–120 s** at 30 fps (~10–12 tactile evidence-desk tableaux, each 3.5–5 s, never > 5 s per `flow.md`). **Landscape: 8–10 menit**.                                                          |
| Language | Indonesian, casual Jakarta speech                                                                                                                            |
| Genre    | Viral-case dramatization / true-crime & viral news-claim explainer, with on-screen captions read as if spoken                                                |
| Method   | Top-down dark-desk physical archival stop-motion dossier: dark evidence-desk mats layered with aged manila folders, vintage maps, B&W archival cutouts with white/red rims, brass pushpins + taut crimson string, folded red paper arrows, typewriter label strips, stacked paper-tab charts, and boxed rubber stamps |
| Audio    | Voice-over + tactile paper-rustle, folder-slide, pin-tack, typewriter-key, and stamp-thud foley. See `flow.md` for `<SfxTrack />` (default volume `0.35`).   |
| Ending   | Quiet, weighty case-file verdict tableau (stitched/annotated evidence artifact or map + single typewriter label strip underlined by red yarn, no end-screen CTA) |

The hook opens in **≤ 3 s** as a case dossier lays out the viral incident on the dark evidence desk, pinning the news clipping and date strip into place. The body unpacks the case beat by beat — **viral claim → origin/timeline → location map → escalation/data → contradiction/fissure → key evidence → verdict** — with every scene advancing the physical desk assembly.

**Research capture: one screenshot holding the headline and its cover photo, taken during research.** Before building, open the viral news URL in a desktop browser (`devicePixelRatio 2`), and screenshot a single frame that contains both the headline block (publisher masthead + headline + author + date/time if visible) and the cover photo below or beside it. **NEVER run raw `chrome-headless-shell --screenshot` CLI commands** (they hang indefinitely on ad/analytics connections) — always capture with `node scripts/capture-news.mjs "<url>" "public/videos/<slug>-viral-case/assets/news-clipping.png"` (CDP + ad-blocking + 20 s hard timeout) or the interactive `browser` subagent. Save the PNG (≥ 1600 px wide) into the project's `refs/`, then copy what the scene uses into `public/videos/<slug>-viral-case/assets/`. The screenshot is **material, not layout**: treat it as a **torn archival newsprint clipping** (desaturated/lightly aged so the cream newsprint pops cleanly off the dark evidence desk), pinned with translucent masking tape or antique brass pushpins, linked by red cotton string, and annotated with a typewriter label strip or boxed rubber stamp. Humans and animals inside the real news screenshot are allowed per `flow.md`. Credit the source (publisher/website or researcher name) + year published/created on a typewriter label strip or tied shipping tag (e.g. `KOMPAS.COM · 2024`, `POLRI.GO.ID · 2024`, `PRATAMA ET AL. · 2023`), never inside a giant poster headline.

---

## 2. Palette (low-key dark archival desk + warm cream paper artifacts + surgical crimson)

All physical paper materials, B&W halftone cutouts, brass pushpins, and crimson string come directly from `ref.mp4` — staged over **moody dark archival desk grounds** (never pure flat neon-black, always textured matte dark paper/mat/wood) so every cream folder, typewriter strip, and news clipping commands immediate contrast.

### Dark evidence-desk base surfaces (rotate subtly per beat)

| Beat role / mood                        | Dark desk surface name        | Primary hex           | Physical detail                                                       |
| --------------------------------------- | ----------------------------- | --------------------- | --------------------------------------------------------------------- |
| Hook / Case Opening                     | Aged Charcoal Desk Mat        | `#1E1C1A` / `#262320` | Subtle matte paper grain + soft tungsten overhead falloff at corners  |
| Origin / Timeline / Location            | Deep Espresso Ledger Desk     | `#261E18` / `#2E241D` | Warm dark tabletop beneath open manila folder & vintage map           |
| Escalation / Conflict / Contradiction   | Dark Oxblood Evidence Board   | `#2E1614` / `#3B1A17` | Deep muted crimson-brown mat under torn map fissures & red string     |
| Investigation / Official Data / Records | Smoked Slate Archival Mat     | `#1D2226` / `#252C31` | Cool dark slate backing under stacked paper-tab charts & ledgers      |
| Climax / Verdict / Case Closed          | Deep Ink Archival Desk        | `#151516`             | Quiet dark surface letting stitched parchment & red yarn stand alone  |

### Physical paper, hardware & surgical accent swatches (directly from `ref.mp4`)

| Role                                     | Hex / Value                         | Where it lands                                                                  |
| ---------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------- |
| Open manila dossier / aged parchment     | `#D9D2BE` / `#D7CBB7`               | Layered folders, case sheets, index cards, and milestone cards on the dark desk |
| Kraft folder cover / tab                 | `#BCA887` / `#B29266`               | Closed case folders, stacked data-chart tabs, worn archival envelopes           |
| Typewriter label / memo strip paper      | `#D0CBC2` / `#E2DDD2`               | Cut paper strips carrying dates, case titles, and short documentary callouts    |
| Archival newsprint clipping              | `#BBB3A7` / `#CCC6BA`               | Torn news screenshots, background newspaper columns, ledger scraps              |
| Scissor-cut paper border                 | `#F0ECE1`                           | Crisp 3–6 px off-white paper rim around every B&W archival cutout & silhouette  |
| Archival charcoal ink                    | `#1C1B19`                           | Typewriter text, stencil titles, B&W photo blacks, stitched thread, map lines   |
| **Surgical Signal Red (primary accent)** | `#B62E22` / `#C0412D` / `#AD2014`   | Red cotton string, torn map chasm, folded paper arrows, red pin dots, yarn underline, focal cutout outline |
| Translucent masking tape                 | `#C5AD6C` (65–80 % opacity)         | Torn-end yellowed paper tape pinning clippings, maps, and date strips           |
| Antique brass pushpin / thumbtack        | `#9A7B3E` → `#5D4623`               | Metallic radial highlight + dark cast shadow anchoring red string and photos    |
| Archival rubber stamp ink                | `#C0412D` (red) or `#6B5E8A` (slate) | Rectangular boxed stamps (`KASUS VIRAL`, `TERBUKTI`, `ARSIP`, `VONIS`)          |
| Overhead physical drop shadow            | `rgba(6, 5, 4, 0.45–0.55)`          | Deeper directional overhead desk shadow (`+8/+12 px`, blur `12–18 px`)          |

### Physical lighting, brightness & photo-first collage discipline

- **Photo-first, NOT text cards:** Every scene must be **~80 % real silver-gelatin B&W documentary photography, real vintage map textures, and physical archival props** (`ArchivalCutout`, `NewsClipping`, `WallCalendarFlip`, `DossierFolderCover`, `FilmStrip`, `StackedTabChart`, `TornMapFissure`) and **~20 % compact taped typewriter strips** (`22–32 px`). **NEVER** build scenes from giant centered PowerPoint-style text boxes.
- **Crisp archival paper brightness (no muddy dark brown):** Keep the stacked vintage newspapers, worn brown manila folders, and aged parchment clearly legible (`brightness(0.84–0.92)` with a moody desk-lamp corner vignette rather than crushing the paper into dark mud), so printed newspaper columns, coffee stains, and crimson red accents pop just like `vox-style-ref/frames`.
- **Asymmetric overlapping collage blocking:** Place photos, maps, silhouettes, and props at overlapping coordinates and gentle `±1–4°` tilts (never rigid centered vertical stacks), with every `<FoldedRedArrow />` sweeping directly from source to target.
- **No neon glow, no glossy 3D, no pop-art vector shapes.**

---

## 3. Typography (typewriter strips, military stencil dates & boxed stamps)

Identical to `ref.mp4` — documentary case-file typography, never loud oversized pop-art banners:

- **Typewriter label face (primary — 80 % of on-screen text):** Monospaced mechanical typewriter (`Courier Prime`, `Special Elite`, or `IBM Plex Mono`), ALL-CAPS, `#1C1B19` ink on a narrow cut or torn `#D0CBC2` paper strip taped or pinned onto the dark desk / manila folder.
- **Stencil / condensed milestone face (case folder covers & key dates only):** Heavy condensed grotesque or military stencil (`Oswald` 700, `Anton`, `Bebas Neue`, or stencil display) with subtle ink-stamp wear — stamped onto an aged paper sheet (`JAN 2024`) or inside a black rectangular border on a kraft case folder (`BERKAS KASUS`).
- **Boxed archival stamp face:** Thin condensed sans or mono inside a rectangular border (`TERBUKTI`, `TERSANGKA`, `ARSIP KASUS`, `VONIS`), tilted `±4–12°`.

| Element                                   | Size (1080-wide 9:16)            | Weight  | Tracking | Treatment                                                                    |
| ----------------------------------------- | -------------------------------- | ------- | -------- | ---------------------------------------------------------------------------- |
| Typewriter label strip (dates/callouts)   | **26–36 px**, 1 line, 2–5 words  | 500–700 | +4 to +8 % | Dark ink `#1C1B19` on cut `#D0CBC2` paper strip + masking tape or red yarn underline |
| Stencil / stamped case card (`JAN 2024`)  | **72–110 px**, 1–2 lines         | 700–800 | −1 %     | Worn charcoal ink stamped onto an aged cream sheet or kraft folder cover     |
| Stacked paper-tab chart value (`2024: 68%`) | **24–30 px**, 1 line           | 600     | +2 %     | Typewriter numerals printed along each ascending torn-paper bar strip        |
| Silhouette name tag (`RIZAL`, `SAKSI A`)  | **18–22 px**, ALL-CAPS           | 700     | +8 %     | Small taped typewriter strip directly above each `<SilhouetteCutout />`      |
| Shipping tag / source + year strip        | **18–22 px**, ALL-CAPS           | 500     | +6 %     | Typewriter ink on torn tag with red eyelet string + brass pin (`SUMBER: KOMPAS · 2024`) |
| Boxed archival rubber stamp               | **20–26 px**, ALL-CAPS           | 700     | +10 %    | Single-line rectangular border, slightly worn crimson or purple-slate ink    |

Rules observed in `ref.mp4`:
- **No floating naked text on the dark desk.** Every word lives on a physical paper carrier — a taped typewriter strip, shipping tag, manila folder cover, stacked chart tab, or boxed stamp.
- **Keep the top 100 px clear** (9:16) so platform UI never overlaps the top date strip or folder edge.

---

## 4. Caption bar

See `flow.md` — the single-line near-black rounded caption bar (`#1F1F1E`, max 4 words, current word yellow chip `#F4D44C`) sits cleanly at the lower safe zone (`y 1595 → 1685` on 9:16; `y 890 → 1050` on 16:9) with a soft drop shadow.

---

## 5. Recurring physical components & visual grammar (from `ref.mp4`)

1. **Dark Evidence Desk + Layered Manila Dossier** — dark matte desk surface (`#1E1C1A` / `#261E18` / `#1D2226`) with open cream manila folders (`#D9D2BE`), kraft tabs (`#BCA887`), and torn newsprint columns layered physically on top.
2. **B&W Archival Paper Cutouts** — desaturated high-contrast B&W photographs or objects (cameras, CRT TVs, phones, buildings, vehicles, official documents) with a crisp **3–6 px off-white scissor-cut rim** (or thin `#B62E22` crimson contour outline on the focal subject) and deep overhead drop shadow.
3. **Paper-Cutout Silhouettes (viral-case ONLY)** — flat single-colour paper-cutout human/animal shapes (`<SilhouetteCutout />`) with a crisp scissor-cut off-white rim and overhead shadow, **always** paired with a small taped ALL-CAPS typewriter name strip directly above (`KORBAN`, `TERSANGKA`, `SAKSI`) and connected to evidence via brass pushpins and red cotton string.
4. **Vintage Cartographic Map & Red String Network** — muted tan-and-slate maps with antique brass pushpins (`#9A7B3E`) connected by taut **crimson cotton string (`#B62E22`)** tracing locations, suspects, or viral spread hubs.
5. **Torn Map / Document Fissure (The Red Chasm)** — a map or dossier sheet physically ripped vertically down the middle to reveal raw **crimson paper (`#C0412D`)** underneath — marking the turning point, contradiction, or crime-scene break.
6. **Stacked Torn-Paper Step Chart** — ascending horizontal strips of manila, newsprint, and map paper stacked like index tabs with typewriter figures, crowned with a red pushpin dot and string-tied callout strip.
7. **Folded Crimson Paper Arrows** — creased crimson construction-paper arrows (`#A53A29` / `#C0412D`) sweeping across maps, evidence photos, or cityscapes.
8. **Torn-Paper News Evidence Clipping** — the real viral news screenshot (captured during research per §1) cropped as an aged newsprint clipping pinned onto the dark desk with masking tape or brass pins, stamped (`KASUS VIRAL` / `CEK FAKTA`), and wired with red string.
9. **Archival Media Artifacts** — 35mm B&W film strip, tied shipping tag with red eyelet string, vintage CRT TV / phone cutout with graph paper inside the screen, flipping tear-off calendar pages, and closed kraft dossier covers (`BERKAS KASUS`).
10. **Stitched / Charred Verdict Artifact** — closing payoff piece: a torn parchment map or evidence sheet with **black zigzag hand-stitching** across the tear, taped index cards, and a single typewriter label strip underlined by a strand of **red yarn**.

---

## 6. Illustration / image language

- **Physical archival photography & printed paper ONLY — NOT vector flat-art, NOT 3D/CGI, NOT bright comic collage.** Every element must read as real scanned paper, vintage print, cartography, or silver-gelatin B&W photography arranged by hand on a dimly lit evidence desk.
- **Physical Z-stacking & overhead shadows.** Depth comes strictly from paper stacking (dark desk mat → aged newsprint → manila folder → map/photo plate → taped clippings → cutouts/silhouettes → brass pins & taut red string on top).
- **Monochrome + dark desk discipline.** Keep photos B&W or desaturated sepia-grey so **warm cream paper** and **surgical crimson (`#B62E22`)** drive all visual hierarchy.
- **Respect `flow.md` Visual rules + viral-case silhouette exception:** code-drawn humans/animals are allowed ONLY as flat single-colour paper-cutout silhouettes (`<SilhouetteCutout />` — solid paper shape, scissor-cut edge + drop shadow, no faces/features/shading) with a small taped ALL-CAPS typewriter name label directly above each one. Real news screenshots, Magnific stock assets, or Pixabay clips may contain humans/animals when sourced and treated as B&W archival paper cutouts.

---

## 7. Stage layout (9:16 primary, 1080 × 1920)

| Zone                           | Content                                                                                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `y 0 → 100`                    | Top safe margin (dark desk mat edge, folder tab, or newsprint corner — no critical text)             |
| `x 50 → 1030`, `y 110 → 260`   | **Top case-file header zone**: taped typewriter date/case strip (`KASUS SILVA · 2024`) + optional boxed rubber stamp (`ARSIP KASUS`) — compact, documentary scale |
| `x 40 → 1040`, `y 270 → 1470`  | **Main dark-desk evidence stage**: layered manila dossier, torn news clipping, vintage map + brass pins & red string, B&W photo cutouts / labeled silhouettes, stacked paper-tab chart, torn red fissure, or folded crimson arrow |
| `x 60 → 1020`, `y 1475 → 1560` | **Archival source + year tag** (torn typewriter strip or tied shipping tag, e.g. `SUMBER: KOMPAS.COM · 2024`) |
| `y 1595 → 1685`                | **Caption bar** — see `flow.md` (single-line `#1F1F1E` bar, max 4 words, `#F4D44C` active word chip) |
| `y 1685 → 1920`                | Bottom safe margin for platform UI; **watermark** bottom-right (`aguud-media-blue-on-white.png`, ~90 × 90 px) + `@aguud` pill bottom-left, drawn last |

---

## 7a. 16:9 native desk spread (1920 × 1080 — matching `ref.mp4`)

- **Left half (`x 80 → 920`):** Dark desk mat with torn news clipping, B&W archival plate, stacked paper-tab chart, or closed kraft case folder (`BERKAS KASUS`).
- **Right half (`x 960 → 1840`):** Focal cutout prop or labeled silhouette network, radial brass-pin & red-string map, or stamped milestone card (`JAN 2024`), with the typewriter strip pinned top-left or top-right (`y 60 → 170`).
- **Caption bar:** `y 890 → 1050` per `flow.md`; watermark scales proportionally at bottom-right and bottom-left.

---

## 8. Shot-by-shot (10–12 dark-desk tableaux, 3.5–5 s each)

Times assume 30 fps at ~45–54 s (every scene **≤ 5 s** per `flow.md`, matching `ref.mp4`'s ~4.3–4.4 s cadence). Each shot is a distinct physical evidence-desk tableau that assembles progressively in stepped stop-motion beats.

The Indonesian copy below is a worked example of a viral-case short (e.g. `KASUS SILVA`) — the same archival dark-desk dossier progression applies to any viral case.

| Shot / time        | Dark desk surface                 | Primary visual tableau & stop-motion assembly                                                                                                     | Spoken line (VO)                           |
| ------------------ | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `01` · 0 → 4.4 s   | Charcoal Desk Mat `#1E1C1A`       | Open manila folder lays onto dark desk; torn viral news screenshot clipping pins center; typewriter strip (`KASUS SILVA`) tapes top-left; mini location map pinned top-right with red string & star | lagi rame banget kabar soal kasus ini |
| `02` · 4.4 → 8.8 s | Deep Espresso Desk `#261E18`      | B&W archival photo plate + 35mm film strip slide in; shipping tag (`SUMBER: KOMPAS · 2024`) ties with red eyelet string; `ARSIP KASUS` boxed stamp lands | katanya korban dikeroyok sampai meninggal |
| `03` · 8.8 → 13.2 s | Dark Oxblood Board `#2E1614`     | Vintage area map tears vertically down the center exposing raw crimson paper (`#C0412D`); brass pushpin tacks the scene; red string stretches to `AWAL KEJADIAN` strip | ternyata cerita ini mulai dari tahun dua ribu dua empat |
| `04` · 13.2 → 17.6 s | Smoked Slate Mat `#1D2226`      | Stacked torn-paper timeline strips build upward step by step with typewriter dates; red pin + string tag (`TERSEBAR LUAS`) snaps to the peak | waktu satu unggahan mulai nyebar luas |
| `05` · 17.6 → 22.0 s | Charcoal Desk Mat `#1E1C1A`     | Labeled `<SilhouetteCutout />` pieces (`SAKSI`, `TERSANGKA`) pop onto a B&W location plate with scissor-cut rims; brass pins + red cotton string connect them to a taped clue card | tapi pas dicek ke data resminya |
| `06` · 22.0 → 26.4 s | Deep Espresso Desk `#261E18`    | Creased map unfolds; brass pins tack 6–8 points as crimson strings radiate from one central hub; stamped milestone sheet (`2024`) tapes onto right side | isinya malah beda jauh sama judulnya |
| `07` · 26.4 → 30.8 s | Smoked Slate Mat `#1D2226`      | Vintage CRT TV / phone cutout pops over squared graph paper; wall-calendar pages flip in stop-motion; red string connects pins; red arrow points to the official tally | menurut data kepolisian dua ribu dua puluh empat |
| `08` · 30.8 → 35.2 s | Dark Oxblood Board `#2E1614`    | Closed kraft dossier (`BERKAS POLISI`) slides in from left; bold folded crimson paper arrow sweeps right toward the key evidence cutout & brass pins | pelakunya diduga lebih dari satu orang |
| `09` · 35.2 → 39.6 s | Charcoal Desk Mat `#1E1C1A`     | Torn B&W cityscape/evidence photo lays across open folder; wide crimson arrow sweeps in from top-left; red string triangulates 3 brass pins; `TERBUKTI` boxed stamp lands | karena yang beredar cuma potongan judulnya |
| `10` · 39.6 → 44.0 s | Deep Ink Desk `#151516`         | Torn parchment map/case sheet with black zigzag hand-stitching across the split; 3 taped index cards bottom-left; typewriter strip (`CEK SUMBERNYA`) underlined by red yarn | selalu cek sumber aslinya sebelum percaya |

---

## 9. Motion, stop-motion cadence & pacing notes

Motion is **100 % physical stop-motion paper craft** matching `ref.mp4`:

### 1. Stepped Stop-Motion Cadence (The Signature Feel)
- **Animate on 2s or 3s (~10–12 fps effective cadence on a 30 fps timeline):** Quantize element position, rotation, and scale updates to every 2–3 frames (`Math.floor(frame / 3) * 3`) so paper cutouts, unfolding maps, flipping calendar pages, and sliding folders feel genuinely shot under an overhead stop-motion camera.
- **Subtle tactile hold:** Once pieces settle, a tiny `±0.4°` stepped micro-wiggle at 6–8 fps keeps the desk feeling hand-shot without distracting from readability.

### 2. Progressive 4-Beat Desk Assembly + Per-Scene Animated Paper Background (per ~4.3 s shot)
Every shot uses a **per-scene animated multi-layered paper stack background** (`<NoirStage stackVariant={0|1|2|3} />` built from real photographic textures in `public/assets/archival-desk/`: `newspaper-1.jpg`, `newspaper-2.jpg`, `manila-brown.jpg`, `kraft-smooth.jpg`, `kraft-crumpled.jpg`, `parchment-1.jpg`, `parchment-2.jpg`, graded under low-key tungsten desk-lamp lighting) — **never** a single static flat background:
- **Background Enter (0.0 → 0.4 s, frames 0–12, stepped on 3s):** Vintage newspaper spread slides in from left/top, torn kraft paper slides in from bottom-right, the worn brown manila dossier folder slides or unfolds from center spine (`stackVariant` rotates `0 → 1 → 2 → 3` per scene so adjacent scenes never repeat the same background or entry direction), and the taped newspaper corner scrap slaps down.
- **Beat B (0.5 → 1.6 s):** Primary B&W cutouts, torn news clipping, or labeled silhouettes pop in / unfold along creases; map tears open on conflict beats.
- **Beat C (1.6 → 2.6 s):** Red connective layer activates — brass pushpins tack down, red cotton strings stretch taut pin-to-pin, folded crimson arrows sweep directly from source to target (vertical `90°` between stacked cards or overlaid along the real map route — never pointing into empty space), or stacked paper-tab strips build upward step by step.
- **Beat D (2.6 → 3.5 s):** Typewriter label strips tape down, shipping tags settle, and boxed rubber stamps land firmly — holding cleanly before the exit sweep.
- **Background Exit (last 9 frames of scene, stepped on 3s):** Manila folder sweeps/folds off the dark desk while newspaper and kraft layers pull away in opposite directions so every cut feels like physical evidence files changing on a late-night desk.

### 3. Camera & Transitions
- **Camera:** Locked overhead rostrum camera with at most a **subtle slow drift/push-in (2–4 % scale over 4 s)** — never dizzying pans, never 3D perspective text tilts, never zoom snaps.
- **Transitions:** Clean hard cuts between dark-desk tableaux, or physical paper transitions (kraft folder sliding in from left, map unfolding from center crease, calendar page flipping).
- **Foley (`<SfxTrack />`):** Crisp paper slide/rustle on folder entrances, sharp paper tear on map fissures, metallic tack/click on brass pushpins, dry typewriter clacks on label strips, punchy rubber-stamp thud on verdict seals.

---

## 10. Copy deck (worked example, verbatim Indonesian) & source citation rule

Typewriter label strips (ALL-CAPS, 2–5 words): `KASUS SILVA` · `AWAL KEJADIAN` · `TERSEBAR LUAS` · `DATA RESMI` · `FAKTA BARU` · `CEK SUMBERNYA`

Stamped dossier covers & milestone cards: `BERKAS KASUS` · `BERKAS POLISI` · `DATA 2024`

Boxed archival rubber stamps: `ARSIP KASUS` · `TERBUKTI` · `TERSANGKA` · `VONIS`

Spoken lines (for caption bars, see `flow.md`): `lagi rame banget kabar soal kasus ini` · `katanya korban dikeroyok sampai meninggal` · `ternyata cerita ini mulai dari tahun dua ribu dua empat` · `waktu satu unggahan mulai nyebar luas` · `tapi pas dicek ke data resminya` · `isinya malah beda jauh sama judulnya` · `menurut data kepolisian dua ribu dua puluh empat` · `pelakunya diduga lebih dari satu orang` · `karena yang beredar cuma potongan judulnya` · `selalu cek sumber aslinya sebelum percaya`

Data and claim sources must always include **both the source identity (website/domain, publisher/institution, or researcher name) and the year the data was created or published**:
- **On screen:** rendered as a physical **typewriter label strip, tied shipping tag, or archival clipping credit** (`SUMBER: KOMPAS.COM · 2024`, `SUMBER: POLRI.GO.ID · 2024`, `SUMBER: SANTOSO & PUTRI · 2025`). When data collection year and publication year differ, note both or prioritize the published/latest dataset year (`BPS.GO.ID · DATA 2024, PUBLIKASI 2025`).
- **In the voice-over:** speak the source and year naturally alongside the claim or statistic (e.g. `menurut data kepolisian dua ribu dua puluh empat`, `catatan be pe es dua ribu dua puluh empat`, `riset Santoso tahun dua ribu dua puluh lima` — with years spelled out as words and acronyms written phonetically for TTS per `flow.md`).

---

## 11. Things that are _not_ in the reference

- **No loud saturated pop-art collage backgrounds or neon cyan/orange glows** — grounds are always dark matte archival desk surfaces layered with warm cream manila folders, kraft tabs, vintage maps, and newsprint.
- **No giant two-tone torn-paper poster banners, sunburst rays, or geometric confetti scraps** (no floating triangles, squiggles, zigzags, or chevrons).
- **No 3D renders, CGI, glossy photoreal lighting, or sleek SaaS vector UI** — every asset reads as physical paper, archival photography, brass hardware, and cotton thread shot under a low-key overhead rostrum camera.
- **Silhouette people/animals (viral-case ONLY):** code-drawn humans/animals allowed strictly as flat single-colour paper-cutout silhouettes (`<SilhouetteCutout />`) with a taped ALL-CAPS typewriter name label directly above each one (see §6) — plus sourced real news screenshots, Magnific stock assets, or Pixabay clips treated as B&W archival cutouts.
- **No single scene > 5 s**, no floating text without a physical paper carrier, and no uncredited stats or claims (every number/finding must carry source + year both on screen and in VO).

---

## 12. Voice-over

See `flow.md` — voice-over follows the two-stage Colab VoxCPM2 workflow. Alongside the visuals, the voice-over script must explicitly state the **data source (website/institution or researcher name) and the year created/published** whenever citing numbers, findings, or viral news claims (years spelled out as words and acronyms written phonetically per `flow.md`).
