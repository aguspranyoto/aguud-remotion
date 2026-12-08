# Reference: Archival Stop-Motion Dossier (`ref.mp4`) — Investigation

This file describes the visual look of the **archival stop-motion paper-dossier documentary** style extracted from `ref.mp4` (3840 × 2160, 30 fps, 44 s, 10 tactile desk-collage tableaux) so it can be rebuilt cleanly in `aguud-remotion` without opening the source video. It is a description of **material**, not instructions.

**About the source (`ref.mp4`):** Every shot is an **overhead flat-lay stop-motion desk composition** built from physical archival paper craft: open manila dossier folders with center spine creases, vintage topographic maps, aged newsprint spreads, silver-gelatin B&W photographic cutouts with crisp white (or thin crimson) scissor-cut rims, translucent masking tape, antique brass pushpins, taut red cotton string, folded crimson construction-paper arrows, 35mm film strips, shipping tags, graph-paper pads, rubber stamps, and typewriter label strips. Pieces assemble progressively on screen in **stepped stop-motion beats (~10–12 fps on a 30 fps timeline)**, keeping the frame restrained, tactile, and documentary-grade.

---

## 0. Non-negotiables (visuals from `ref.mp4`; workflow, captions, research & watermark from `flow.md`)

All **visuals** (palette, physical paper grounds, typography, archival props, map/string mechanics, layout, and stop-motion language) come strictly from `ref.mp4`.

Four production-house rules from `flow.md` still apply verbatim:

1. **Voice-over flow.** See `flow.md` — two-stage Colab VoxCPM2 workflow (AI stops after `script.txt`, user supplies per-line WAVs + `audio_concat.wav` + `raw_whisper.json`, AI syncs scene timing to audio; all numbers spelled out in Indonesian words, English/acronyms written phonetically).
2. **Caption bar.** See `flow.md` — single-line near-black rounded bar (`#1F1F1E`, radius 24, max 4 words per chunk, current word yellow chip `#F4D44C` with dark text, other words `#FFFFFF`, soft drop shadow to separate cleanly from archival paper grain).
3. **Watermark & thumbnail.** See `flow.md` — frame 0 is a dedicated 1-frame `<ThumbnailFrame />`; every deliverable scene draws `<Watermark />` last on top (bottom-right `aguud-media-blue-on-white.png` ~90 × 90 px on 1080 × 1920, bottom-left `@aguud` pill badge, 40 px margin).
4. **Scene duration & visual rules.** See `flow.md` — every scene **≤ 5 s** (≤ 150 frames at 30 fps); never draw humans or animals in code (build code-drawn scenes with documents, maps, charts, devices, artifacts, props, and typography; humans and animals are allowed only when sourced from a real news screenshot, Magnific stock asset, or Pixabay clip, then treated as B&W archival paper cutouts).

---

## 1. What the deliverable is

|          |                                                                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Format   | **Vertical 9:16, 1080 × 1920 (primary)**, with a **16:9 (`1920 × 1080`)** native desk-spread layout matching `ref.mp4` — see §7 & §7a                        |
| Length   | **Portrait: ~45–120 s** at 30 fps (~10–12 tactile archival tableaux, each 3.5–5 s, never > 5 s per `flow.md`). **Landscape: 8–10 menit**.                                                               |
| Language | Indonesian, casual Jakarta speech                                                                                                                            |
| Genre    | Educational investigation / fact-check / viral news-claim explainer, with on-screen captions read as if spoken                                               |
| Method   | Top-down physical archival stop-motion paper dossier: open manila folders, vintage maps, B&W archival cutouts with white/red rims, brass pushpins + red cotton string, folded red paper arrows, typewriter label strips, stacked paper-tab charts, and boxed rubber stamps |
| Audio    | Voice-over + tactile paper-rustle, folder-slide, pin-tack, typewriter-key, and stamp-thud foley. See `flow.md` for `<SfxTrack />` (default volume `0.35`).   |
| Ending   | Quiet, weighty archival verdict tableau (stitched/annotated evidence artifact or map + single typewriter label strip with red yarn underline, no end-screen CTA) |

The hook opens in **≤ 3 s** as a dossier folder or map spread lays out the viral claim on the desk, pinning the headline clipping and date strip into place. The body unpacks the investigation beat by beat — **claim → origin/timeline → map/territory → data escalation → contradiction/fissure → mechanism/media → verdict** — with every scene advancing the physical desk assembly.

**Research capture: one screenshot holding the headline and its cover photo, taken during research.** Before building, open the viral news URL in a desktop browser (`devicePixelRatio 2`), and screenshot a single frame that contains both the headline block (publisher masthead + headline + author + date/time if visible) and the cover photo below or beside it. **NEVER run raw `chrome-headless-shell --screenshot` CLI commands** (they hang indefinitely on ad/analytics connections) — always capture with `node scripts/capture-news.mjs "<url>" "public/videos/<slug>-investigation/assets/news-clipping.png"` (CDP + ad-blocking + 20 s hard timeout) or the interactive `browser` subagent. Save the PNG (≥ 1600 px wide) into the project's `refs/`, then copy what the scene uses into `public/videos/<slug>-investigation/assets/`. The screenshot is **material, not layout**: treat it as a **torn archival newsprint clipping** (desaturated/lightly warm-toned to sit naturally on the manila dossier), pinned onto the folder with translucent masking tape or antique brass pushpins, linked by red cotton string, and annotated with a typewriter label strip or boxed rubber stamp. Humans and animals inside the real news screenshot are allowed per `flow.md`. Credit the source (publisher/website or researcher name) + year published/created on a typewriter label strip or archival tag (e.g. `KOMPAS.COM · 2024`, `KEMKES.GO.ID · 2026`, `PRATAMA ET AL. · 2023`), never inside a giant poster headline.

---

## 2. Palette (restrained warm archival paper + monochrome B&W + ONE surgical crimson accent)

Unlike saturated pop-art collages, **`ref.mp4` uses a calm, cohesive archival paper palette** across the entire film (~90 % warm paper, kraft, muted cartography, and monochrome B&W photography; ~10 % surgical crimson red for focus, connections, and escalation).

### Sampled surface & paper grounds (rotate subtly per scene)

| Surface role                             | Material name               | Primary hex           | Visual detail                                                         |
| ---------------------------------------- | --------------------------- | --------------------- | --------------------------------------------------------------------- |
| Open dossier interior (primary ground)   | Manila Folder Cream         | `#D9D2BE`             | Soft center spine crease, subtle folder tab at edge, newsprint beneath |
| Folder cover / backing tab               | Warm Kraft Manila           | `#BCA887` / `#B29266` | Fiber speckles, faint age stains, worn creased corners                |
| Archival ledger / newsprint base         | Cold Archival Newsprint     | `#BBB3A7` / `#CCC6BA` | Faint fold creases, subtle print bleed-through from reverse side      |
| Vintage map spread                       | Cartographic Tan & Slate    | `#B29E81` / `#A49F8F` | Muted tan landmass, dusty slate-grey water, fine contour & grid lines |
| Desk / ceramic tray / memo base          | Warm Archival Off-White     | `#D5D1C5` / `#CFCBC0` | Clean physical tabletop or enamel tray holding maps & folders         |
| Archival photo plate (selective beats)   | Muted Sepia / Olive B&W     | `#989885` / `#6E6C63` | Desaturated archival photograph forming a full-bleed stage under cutouts |

### Constant archival ink, hardware & surgical accent swatches

| Role                                     | Hex / Value                         | Where it lands                                                                  |
| ---------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------- |
| Archival charcoal ink                    | `#1C1B19`                           | Typewriter text, stencil dates, B&W photo blacks, stitched thread, map lines    |
| Typewriter label / memo strip paper      | `#D0CBC2` / `#E2DDD2`               | Cut paper strips carrying dates, locations, and short documentary callouts      |
| Scissor-cut paper border                 | `#F0ECE1`                           | Crisp 3–6 px off-white paper rim around every B&W archival cutout               |
| **Surgical Signal Red (primary accent)** | `#B62E22` / `#C0412D` / `#AD2014`   | Red cotton string, torn map chasm, folded paper arrows, red pin dots, yarn underline, key cutout outline |
| Translucent masking tape                 | `#C5AD6C` (65–80 % opacity)         | Torn-end yellowed paper tape pinning clippings, maps, and date strips           |
| Antique brass pushpin / thumbtack        | `#9A7B3E` → `#5D4623`               | Metallic radial highlight + dark pin shadow anchoring red string and photos     |
| Archival rubber stamp ink                | `#5B527A` (65–75 %) or `#2A2825`    | Faint rectangular boxed stamps (`ARSIP`, `DATA RESMI`, `TERVERIFIKASI`)         |
| Overhead physical drop shadow            | `rgba(22, 18, 14, 0.30–0.38)`       | Soft directional top-left overhead shadow (`+6/+10 px`, blur `10–16 px`)        |

### Physical lighting, brightness & photo-first collage discipline

- **Photo-first, NOT text cards:** Every scene must be **~80 % real silver-gelatin B&W documentary photography, real vintage map textures, and physical archival props** (`ArchivalCutout`, `NewsClipping`, `WallCalendarFlip`, `DossierFolderCover`, `FilmStrip`, `StackedTabChart`, `TornMapFissure`) and **~20 % compact taped typewriter strips** (`22–32 px`). **NEVER** build scenes from giant centered PowerPoint-style text boxes.
- **Overhead studio softbox light:** Bright, crisp warm archival paper (`#D9D2BE` manila, `#BCA887` kraft, `#CCC6BA` vintage newsprint) so newspaper columns, coffee stains, folder creases, brass pushpins, and red string pop cleanly.
- **Asymmetric overlapping collage blocking:** Overlap photos, maps, charts, and props at gentle `±1–4°` tilts (never rigid centered vertical stacks), with every `<FoldedRedArrow />` sweeping directly from source to target.
- **No neon, no glowing UI, no glossy 3D, no saturated pop-art backgrounds.**

---

## 3. Typography (typewriter strips, military stencil dates & boxed stamps)

`ref.mp4` never uses loud oversized two-tone pop banners. Information is delivered like a **classified documentary file**:

- **Typewriter label face (primary — 80 % of on-screen text):** Monospaced mechanical typewriter (`Courier Prime`, `Special Elite`, or `IBM Plex Mono`), ALL-CAPS, `#1C1B19` ink on a narrow cut or torn `#D0CBC2` paper strip pinned with masking tape or a brass tack.
- **Stencil / condensed milestone face (hero dates & dossier covers only):** Heavy condensed grotesque or military stencil (`Oswald` 700, `Anton`, `Bebas Neue`, or stencil display) with subtle ink-stamp wear — used ONLY on a physical aged paper sheet (`JAN 2024`) or stamped inside a black rectangular border on a manila folder cover (`LAPORAN RESMI`).
- **Boxed archival stamp face:** Thin condensed sans or mono inside a single/double rectangular border (`ARSIP`, `CEK FAKTA`, `DATA 2024`), tilted `±4–12°`.

| Element                                   | Size (1080-wide 9:16)            | Weight  | Tracking | Treatment                                                                    |
| ----------------------------------------- | -------------------------------- | ------- | -------- | ---------------------------------------------------------------------------- |
| Typewriter label strip (dates/callouts)   | **26–36 px**, 1 line, 2–5 words  | 500–700 | +4 to +8 % | Dark ink `#1C1B19` on cut `#D0CBC2` paper strip + masking tape or red yarn underline |
| Stencil / stamped milestone (`JAN 2024`)  | **72–110 px**, 1–2 lines         | 700–800 | −1 %     | Worn charcoal ink stamped onto a full aged paper card or manila folder cover |
| Stacked paper-tab chart value (`2024: 68%`) | **24–30 px**, 1 line           | 600     | +2 %     | Typewriter numerals printed along each ascending torn-paper bar strip        |
| Shipping tag / film-roll metadata strip   | **18–22 px**, ALL-CAPS           | 500     | +6 %     | Typewriter ink on torn tag with red eyelet string + brass pin (`SUMBER: BPS · 2024`) |
| Boxed archival rubber stamp               | **20–26 px**, ALL-CAPS           | 700     | +10 %    | Single-line rectangular border, slightly faded charcoal or purple-slate ink  |
| Background newsprint filler columns       | **12–14 px**                     | 400     | 0        | Muted dark ink (`rgba(28,27,25,0.40–0.55)`) peeking from under the folder    |

Rules observed in `ref.mp4`:
- **Modest, documentary typography scale.** Text never shouts over the archival photography; it reads like physical labels attached to evidence.
- **No floating naked text on the canvas.** Every word lives on a physical carrier — a taped paper strip, a shipping tag, a manila folder cover, a calendar page, a stacked chart tab, or a rubber stamp.
- **Keep the top 100 px clear** (9:16) so platform UI never covers the top folder edge or date strip.

---

## 4. Caption bar

See `flow.md` — the single-line near-black rounded caption bar (`#1F1F1E`, max 4 words, current word yellow chip `#F4D44C`) sits cleanly at the lower safe zone (`y 1595 → 1685` on 9:16; `y 890 → 1050` on 16:9) with a soft drop shadow so it separates from the archival paper desk.

---

## 5. Recurring physical components & visual grammar (from `ref.mp4`)

1. **Open Manila Dossier Spread** — full-bleed cream folder interior (`#D9D2BE`) with a soft vertical center fold crease, right-hand die-cut folder tab, and aged newsprint columns peeking out along the left/top margins.
2. **B&W Archival Paper Cutouts** — desaturated high-contrast B&W photographs or engraved objects (cameras, CRT TVs, buildings, vehicles, official seals, documents) with a crisp **3–6 px off-white scissor-cut rim** (or thin `#B62E22` crimson contour outline on the focal subject) and overhead cast shadow.
3. **Vintage Cartographic Map & Red String Network** — muted tan-and-slate maps with antique brass pushpins (`#9A7B3E`) connected by taut **crimson cotton string (`#B62E22`)** — either point-to-point routes or a radial hub-and-spoke network connecting one center pin to 6–10 locations.
4. **Torn Map Fissure (The Red Chasm)** — a vintage map or document physically torn vertically down the middle, pulling apart to expose a vivid **crimson paper layer (`#C0412D`)** underneath — the signature visual for conflict, contradiction, or claim-vs-fact splits.
5. **Stacked Torn-Paper Step Chart** — physical data visualization built from ascending horizontal strips of manila folder, newsprint, and map paper stacked upward like index tabs, each carrying a typewriter stat (`2020: 12 RB` → `2024: 536 RB`), topped with a red pushpin dot and string-tied callout strip (`ANGKA NAIK`).
6. **Folded Crimson Paper Arrows** — bold flat/creased crimson construction-paper arrows (`#A53A29` / `#C0412D`, straight or notched tail) sweeping across maps, documents, or B&W cityscapes with soft paper drop shadows.
7. **Torn-Paper News Evidence Clipping** — the real viral news screenshot (captured during research per §1) treated as an aged newsprint clipping pinned with translucent masking tape (`#C5AD6C`) or brass tacks, paired with a boxed rubber stamp (`ARSIP` / `CEK FAKTA`) and red string callout.
8. **Archival Media Artifacts** — 35mm black-and-white film strip, torn shipping tag with red eyelet string (`ROLL 3 · DATA 2024`), vintage CRT TV cutout with graph paper taped inside its screen, stacked tear-off wall calendar pages flipping to show time passing, and squared graph-paper memo pads with red trend arrows.
9. **Closed Manila Dossier Cover** — worn, stained kraft folder (`#BCA887`) sliding into frame with a bold black-bordered stencil title stamped across its front (`LAPORAN RESMI`).
10. **Stitched / Charred Verdict Map or Artifact** — closing payoff piece: a torn parchment map or evidence cutout with **black zigzag hand-stitching** across a tear, charred/halftone edges, taped index cards, and a single typewriter label strip underlined by a piece of **red yarn**.

---

## 6. Illustration / image language

- **Physical archival photography & printed paper ONLY — NOT vector flat-art, NOT 3D/CGI, NOT bright comic collage.** Every visual piece must read as real scanned paper, vintage print, cartography, or silver-gelatin B&W photography arranged by hand on a desk.
- **Physical Z-stacking & overhead shadows.** Depth comes strictly from real paper stacking (base newsprint → open manila folder → map/photo plate → taped clippings → elevated cutouts → brass pins & taut red string on top).
- **Monochrome discipline.** Convert sourced archival/news photos into crisp warm B&W or low-saturation sepia-grey so that **surgical crimson (`#B62E22`)** remains the undisputed visual anchor in every frame.
- **Respect `flow.md` Visual rules:** never draw humans or animals in code. Tell code-drawn scenes with documents, maps, charts, cameras, TVs, phones, folders, film strips, calendars, stamps, and typography. Real news screenshots, Magnific stock assets, or Pixabay clips may contain humans/animals when sourced and treated as B&W archival paper cutouts with crisp scissor-cut rims.

---

## 7. Stage layout (9:16 primary, 1080 × 1920)

| Zone                           | Content                                                                                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `y 0 → 100`                    | Top safe margin (archival desk edge, newsprint peek, or folder top edge — no critical text)          |
| `x 50 → 1030`, `y 110 → 260`   | **Top archival header zone**: taped typewriter date/location strip (`8 MARET 2024`) + optional boxed rubber stamp (`ARSIP`) — compact, never a giant 130 px banner |
| `x 40 → 1040`, `y 270 → 1470`  | **Main archival desk stage**: open folder spread, vintage map + brass pins & red string, B&W photo cutouts, stacked paper-tab chart, torn red fissure, or folded crimson arrow |
| `x 60 → 1020`, `y 1475 → 1560` | **Archival source + year tag** (torn typewriter strip or shipping tag, e.g. `SUMBER: BPS.GO.ID · 2024`) |
| `y 1595 → 1685`                | **Caption bar** — see `flow.md` (single-line `#1F1F1E` bar, max 4 words, `#F4D44C` active word chip) |
| `y 1685 → 1920`                | Bottom safe margin for platform UI; **watermark** bottom-right (`aguud-media-blue-on-white.png`, ~90 × 90 px) + `@aguud` pill bottom-left, drawn last |

---

## 7a. 16:9 native desk spread (1920 × 1080 — matching `ref.mp4`)

`ref.mp4` is natively 16:9, where the open manila folder or desk spread works like a two-page documentary folio:

- **Left half (`x 80 → 920`):** Newsprint/map anchor, B&W archival scene plate, stacked paper-tab chart, or manila dossier cover.
- **Right half (`x 960 → 1840`):** Focal cutout prop, radial pin-and-string map, large stamped milestone card (`JAN 2024`), or calendar stack, with the typewriter strip pinned top-left or top-right (`y 60 → 170`).
- **Caption bar:** `y 890 → 1050` per `flow.md`; watermark scales proportionally at bottom-right and bottom-left.

---

## 8. Shot-by-shot (10–12 archival tableaux, 3.5–5 s each)

Times assume 30 fps at ~45–54 s (every scene **≤ 5 s** per `flow.md`, matching `ref.mp4`'s ~4.3–4.4 s cadence). Instead of repeating WIDE/CLOSE pairs on loud colored grounds, **each shot is a distinct physical desk tableau** that assembles progressively in stop-motion beats as the narration unfolds.

The Indonesian copy below is a worked example of an investigation short — the same archival dossier progression applies to any fact-check or investigative topic.

| Shot / time        | Base surface                     | Primary visual tableau & stop-motion assembly                                                                                                     | Spoken line (VO)                           |
| ------------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `01` · 0 → 4.4 s   | Open Manila Folder `#D9D2BE`     | B&W news/context photo lays flat; focal cutout prop + camera pop in (stepped); typewriter date strip (`MARET 2024`) tapes top-left; mini map pinned top-right with red string & star | lagi rame banget kabar soal klaim ini |
| `02` · 4.4 → 8.8 s | Kraft Folder + Newsprint `#BCA887` | Torn viral news screenshot clipping pins onto the spread; 35mm film strip slides in bottom; shipping tag (`SUMBER: KOMPAS · 2024`) ties with red eyelet string; `ARSIP` stamp lands | katanya cuma butuh satu cara instan |
| `03` · 8.8 → 13.2 s | Vintage Map + Red Chasm `#C0412D` | Full-bleed vintage map tears vertically down the middle exposing crimson paper underneath; brass pushpin tacks the location; red string stretches to `ESKALASI` typewriter strip | ternyata cerita ini mulai dari tahun dua ribu dua satu |
| `04` · 13.2 → 17.6 s | Open Ledger Spread `#D9D2BE`    | Stacked torn-paper step chart builds upward row by row (`2021` → `2024`) with typewriter figures; red pin + string tag (`ANGKA NAIK`) snaps to the peak | waktu unggahan itu makin cepat nyebar luas |
| `05` · 17.6 → 22.0 s | Archival Photo Plate `#989885`  | Muted B&W location plate; pinned Polaroid/photo with brass tack top-left, folded city map bottom-left, two typewriter label strips tape across center | tapi pas dicek ke data resminya |
| `06` · 22.0 → 26.4 s | Creased Map Spread `#D7CBB7`    | Vintage map unfolds; brass pins pop onto 8–10 points as crimson cotton strings radiate from one central hub; stamped card (`DATA 2024`) tapes onto right half | isinya malah beda jauh sama judulnya |
| `07` · 26.4 → 30.8 s | Newsprint + Graph Pad `#D5D1C5` | Vintage CRT TV cutout pops in over squared graph paper; wall-calendar pages flip in stop-motion; red string links pins; red down-arrow marks the gap | menurut data be pe es dua ribu dua puluh empat |
| `08` · 30.8 → 35.2 s | Enamel Desk Tray `#CFCBC0`      | Folded map taped onto tray; closed kraft dossier (`LAPORAN RESMI`) slides in left; bold crimson paper arrow points right toward key evidence cutout | angkanya nggak sampai sepertiga dari klaimnya |
| `09` · 35.2 → 39.6 s | Open Folder + B&W City `#D9D2BE` | Torn B&W cityscape/evidence photo lays across folder; wide folded crimson arrow sweeps in from top-left; red string triangulates 3 brass pins; `DATA TERVERIFIKASI` purple-slate stamp lands | karena yang beredar cuma potongan judulnya |
| `10` · 39.6 → 44.0 s | Cold Archival Newsprint `#BBB3A7` | Torn parchment map/artifact with black zigzag hand-stitching across the split; 3 taped index cards bottom-left; typewriter strip (`CEK SUMBERNYA`) underlined by red yarn | selalu cek sumber aslinya sebelum percaya |

---

## 9. Motion, stop-motion cadence & pacing notes

Motion in `ref.mp4` is **physical stop-motion paper craft**, NOT smooth digital UI motion:

### 1. Stepped Stop-Motion Cadence (The Signature Feel)
- **Animate on 2s or 3s (~10–12 fps effective cadence on a 30 fps timeline):** Quantize element position, rotation, and scale updates to every 2–3 frames (`Math.floor(frame / 3) * 3`) so paper cutouts, unfolding maps, flipping calendar pages, and sliding folders feel genuinely photographed under a stop-motion rostrum camera.
- **Micro paper jitter (optional subtle life):** Once settled, a tiny `±0.4°` rotation or `±1 px` stepped jitter at 6–8 fps keeps the desk feeling hand-shot without distracting from readability.

### 2. Progressive 4-Beat Desk Assembly + Per-Scene Animated Paper Background (per ~4.3 s shot)
Every shot uses a **per-scene animated multi-layered paper stack background** (`<DossierStage stackVariant={0|1|2|3} />` built from real photographic textures in `public/assets/archival-desk/`: `newspaper-1.jpg`, `newspaper-2.jpg`, `manila-brown.jpg`, `kraft-smooth.jpg`, `kraft-crumpled.jpg`, `parchment-1.jpg`, `parchment-2.jpg`) — **never** a single static flat background:
- **Background Enter (0.0 → 0.4 s, frames 0–12, stepped on 3s):** Vintage newspaper spread slides in from left/top, torn kraft paper slides in from bottom-right, the worn brown manila dossier folder slides or unfolds from center spine (`stackVariant` rotates `0 → 1 → 2 → 3` per scene so adjacent scenes never share the same background or entry direction), and the taped newspaper corner scrap slaps down.
- **Beat B (0.5 → 1.6 s):** Primary B&W cutouts, news clipping, or map pop in / unfold along creases; map tears open on conflict beats.
- **Beat C (1.6 → 2.6 s):** Red connective layer activates — brass pushpins tack down, red cotton strings stretch taut pin-to-pin, folded crimson arrows sweep directly from source to target (vertical `90°` between stacked cards or overlaid along the real map route — never pointing into empty space), or stacked chart strips build upward step by step.
- **Beat D (2.6 → 3.5 s):** Typewriter label strips tape down, shipping tags settle, and boxed rubber stamps land firmly — holding cleanly before the exit sweep.
- **Background Exit (last 9 frames of scene, stepped on 3s):** Manila folder sweeps/folds off the desk while newspaper and kraft layers pull away in opposite directions so every cut feels like physical papers changing on a documentary desk.

### 3. Camera & Transitions
- **Camera:** Locked overhead rostrum camera with at most a **very subtle slow drift/push-in (2–4 % scale over 4 s)** — never dizzying pans, never 3D perspective text tilts, never zoom snaps.
- **Transitions:** Clean hard cuts between distinct desk surfaces, or physical paper-craft transitions (manila folder sliding in from left, map unfolding from center crease, calendar page flipping).
- **Foley (`<SfxTrack />`):** Crisp paper slide/rustle on folder entrances, soft paper tear on map fissures, sharp tack/click on brass pushpins, dry typewriter clacks on label strips, muted rubber-stamp thud on verdict seals.

---

## 10. Copy deck (worked example, verbatim Indonesian) & source citation rule

Typewriter label strips (ALL-CAPS, 2–5 words): `MARET 2024` · `ESKALASI` · `ANGKA NAIK` · `DATA RESMI` · `BEDA JAUH` · `CEK SUMBERNYA`

Stamped dossier covers & milestone cards: `DATA 2024` · `LAPORAN RESMI` · `30 APRIL 2024`

Boxed archival rubber stamps: `ARSIP` · `CEK FAKTA` · `DATA TERVERIFIKASI`

Spoken lines (for caption bars, see `flow.md`): `lagi rame banget kabar soal klaim ini` · `katanya cuma butuh satu cara instan` · `ternyata cerita ini mulai dari tahun dua ribu dua satu` · `waktu unggahan itu makin cepat nyebar luas` · `tapi pas dicek ke data resminya` · `isinya malah beda jauh sama judulnya` · `menurut data be pe es dua ribu dua puluh empat` · `angkanya nggak sampai sepertiga dari klaimnya` · `karena yang beredar cuma potongan judulnya` · `selalu cek sumber aslinya sebelum percaya`

Data and claim sources must always include **both the source identity (website/domain, publisher/institution, or researcher name) and the year the data was created or published**:
- **On screen:** rendered as a physical **typewriter label strip, shipping tag, or archival clipping credit** (`SUMBER: KOMPAS.COM · 2024`, `SUMBER: WHO.INT · DATA 2023`, `SUMBER: SANTOSO & PUTRI · 2025`). When data collection year and publication year differ, note both or prioritize the published/latest dataset year (`BPS.GO.ID · DATA 2024, PUBLIKASI 2025`).
- **In the voice-over:** speak the source and year naturally alongside the claim or statistic (e.g. `menurut data Kemenkes dua ribu dua puluh enam`, `catatan be pe es dua ribu dua puluh empat`, `riset Santoso tahun dua ribu dua puluh lima` — with years spelled out as words and acronyms written phonetically for TTS per `flow.md`).

---

## 11. Things that are _not_ in the reference

- **No loud saturated flat-color backgrounds** — no per-beat pop-art mustard, imperial red, steel blue, or neon cyan/orange grounds. Grounds are always physical archival paper, kraft folders, vintage maps, newsprint, or muted archival photo plates.
- **No giant two-tone torn-paper poster banners, sunburst rays, or geometric confetti scraps** (no floating triangles, squiggles, zigzags, or chevrons).
- **No 3D renders, CGI, glossy photoreal lighting, or sleek SaaS vector UI** — every asset reads as physical paper, archival photography, brass hardware, and cotton thread shot under an overhead rostrum camera.
- **No code-drawn humans or animals** — follows `flow.md` Visual rules (humans/animals appear only inside real news screenshots, Magnific stock assets, or Pixabay clips, treated as B&W archival paper cutouts).
- **No single scene > 5 s**, no floating text without a physical paper carrier, and no uncredited stats or claims (every number/finding must carry source + year both on screen and in VO).

---

## 12. Voice-over

See `flow.md` — voice-over follows the two-stage Colab VoxCPM2 workflow. Alongside the visuals, the voice-over script must explicitly state the **data source (website/institution or researcher name) and the year created/published** whenever citing numbers, findings, or viral news claims (years spelled out as words and acronyms written phonetically per `flow.md`).
