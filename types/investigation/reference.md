# Reference: Vox-Style Paper-Collage Shorts (`vox-director`) — Investigation

This file describes the visual look of the **Vox-style paper-collage shorts** from [`Alisa0808/vox-director`](https://github.com/Alisa0808/vox-director) (`showcase-money.mp4` 9:16 vertical short, plus `showcase-silicon-valley.mp4` and `showcase-football.mp4` 16:9 references, `styles.py`, `prompt-guide.md`, `beat-layer.md`, and `motion.py`) so it can be rebuilt cleanly in `aguud-remotion` without opening the source videos. It is a description of **material**, not instructions.

**About the source:** `vox-director` produces bold, punchy, hand-assembled **mixed-media paper-collage shorts** where every narrative beat is a vivid, high-contrast collage poster that comes alive: bold flat colored paper grounds that shift per beat, torn-paper ALL-CAPS headline banners, scissor-cut printed/halftone cut-outs with white borders and real paper drop shadows, newspaper clippings, washi tape, distressed ink stamps, radiating sunburst rays, and scattered geometric paper scraps. Each beat splits into **two short shots** — a `WIDE` establishing collage with the headline banner, followed by a `CLOSE`/`DETAIL` cut-in on the same colored paper ground with no headline banner.

---

## 0. Non-negotiables (visuals from `vox-director`; workflow, captions & watermark from `flow.md`)

All **visuals** (palette, backgrounds, typography, collage components, print textures, layout, and motion language) come directly from the `vox-director` paper-collage shorts style — this style is **no longer** re-skinned onto the explainer's monotone cream palette.

Four production-house rules from `flow.md` still apply verbatim:

1. **Voice-over flow.** See `flow.md` §2 — two-stage Colab VoxCPM2 workflow (AI stops after `script.txt`, user supplies per-line WAVs + `audio_concat.wav` + `raw_whisper.json`, AI syncs scene timing to audio). Do not use `vox-director`'s Atlas Cloud TTS/music pipeline.
2. **Caption bar.** See `flow.md` §3 — single-line near-black rounded bar (`#1F1F1E`, max 4 words, current word yellow chip `#F4D44C`, soft drop shadow to separate from collage grain). Do **not** use `vox-director`'s multi-line outlined subtitle style.
3. **Watermark.** See `flow.md` §Watermark — every deliverable scene draws `aguud-media-blue-on-white.png` at the **bottom-right corner** (~90 × 90 px on 1080 × 1920, ~40 px margin from right and bottom edges), drawn last so it stays on top. Do **not** include `"Made with Atlas Cloud"`.
4. **Scene duration & visual rules.** See `flow.md` §Scene rule (every scene ≤ 5 s) and §Visual rules (never draw humans or animals in code — build code-drawn scenes with objects, documents, artifacts, screens, charts, maps, props, and typography; humans and animals are allowed only when sourced from a real news screenshot, Magnific stock asset, or Pixabay clip).

---

## 1. What the deliverable is

|          |                                                                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Format   | **Vertical 9:16, 1080 × 1920 (primary)** (matching `showcase-money.mp4`), with a 16:9 (`1920 × 1080`) recut always possible — see §7a                        |
| Length   | ~55–65 s at 30 fps (~6 narrative beats × 2 shots = ~12 shots, each shot 3–5 s, never > 5 s per `flow.md`)                                                    |
| Language | Indonesian, casual Jakarta speech                                                                                                                            |
| Genre    | Educational investigation / viral news-claim explainer, with on-screen captions read as if spoken                                                            |
| Method   | Hand-cut mixed-media paper collage: bold flat per-beat color paper grounds, torn-paper ALL-CAPS headline banners, scissor-cut printed/halftone cut-outs with white paper edges & real drop shadows, newspaper clippings, washi tape, ink stamps, geometric scraps, and sunburst rays |
| Audio    | Voice-over + tactile paper/stamp/whoosh foley. For captions & SFX, see `flow.md` §3–4.                                                                       |
| Ending   | Verdict / payoff montage poster (key artifacts arrayed over radiating gold sunburst rays, no channel handle or end-screen CTA)                               |

The hook lands in **≤ 3 s** with a bold, punchy claim or provocative question on a torn-paper banner. The body unpacks the viral claim beat by beat — **claim → context/origin → evidence → mechanism/data → modern/hidden detail → verdict** — with every beat shifting to a new bold flat paper ground and cutting from `WIDE` (headline) to `CLOSE`/`DETAIL` (no headline).

**Research capture: one screenshot holding the headline and its cover photo, taken during research.** Before building, open the viral news URL in a desktop browser (`devicePixelRatio 2`), and screenshot a single frame that contains both the headline block (publisher masthead + headline + date/time if visible) and the cover photo below or beside it. Save the PNG (≥ 1600 px wide) into the project's `refs/`, then copy what the scene uses into `assets/` (the viewer/renderer only serves the project folder). The screenshot is **material, not layout**: the scene cuts it out as a **torn-edge broadsheet newspaper clipping** with aged newsprint/halftone print tone, pinned onto the bold flat colored ground with angled washi tape, and accented with a distressed red ink stamp, yellow/red paper strip, or torn arrow scrap. Humans and animals inside the real news screenshot are allowed per `flow.md` §Visual rules. Credit the source (publisher/website or researcher name) + year published/created on a printed dateline strip or stamp (e.g. `KOMPAS.COM, 2024`, `KEMKES.GO.ID, 2026`, `PRATAMA ET AL., 2023`), never in the main banner headline.

---

## 2. Palette (bold flat per-beat paper grounds + retro/editorial print collage)

Unlike a single-color cream document, **`vox-director` assigns one bold, flat, saturated paper background color per beat** so the palette travels with the story's emotional arc. Busy or photographic backgrounds are never used — a single flat paper ground makes the layered cut-out silhouettes pop with maximum contrast.

### Per-beat background color arc (default `american-retro` / editorial progression)

| Beat role / mood                        | Paper ground name           | Primary hex           | Companion highlight / scrap accent          |
| --------------------------------------- | --------------------------- | --------------------- | ------------------------------------------- |
| Beat 1 · Hook / Origin / Viral Claim    | Earthy Clay Tan / Kraft     | `#C8A27A` / `#D4B483` | Vermilion `#D13B2E`, Cobalt `#2962A8`       |
| Beat 2 · Discovery / Value / Context    | Warm Gold Amber / Mustard   | `#E5A93B` / `#F2B830` | Charcoal `#1C1B19`, Teal `#3FA796`          |
| Beat 3 · Twist / Urgency / Conflict     | Imperial Deep Red           | `#B8322A` / `#C9382E` | Newsprint Cream `#F2EAD8`, Gold `#F2C14E`   |
| Beat 4 · System / Institution / Data    | Cold Steel Blue / Slate     | `#4E7A96` / `#3B6E8C` | Coral `#E86A33`, Cream `#F2EAD8`            |
| Beat 5 · Modern / Digital / Deep Dive   | Dark Charcoal + Neon Accent | `#1E2226`             | Neon Cyan `#2CE6D2`, Electric Orange `#F58A1F` |
| Beat 6 · Verdict / Payoff / Big Picture | Deep Ink Black + Gold Rays  | `#18181A`             | Sunburst Gold `#F2C14E`, Vermilion `#D93829` |

*(Alternative flat grounds seen in the 16:9 showcases: Aged Newsprint Cream `#E9E1D0`, Sage/Olive Green `#6F8E77`, Burnt Terracotta `#C8553D`, Slate Navy `#264653`.)*

### Shared collage material & accent swatches (constant across all beats)

| Role                               | Hex / Value                         | Where it lands                                                               |
| ---------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------- |
| Torn-paper banner / newsprint      | `#F2EAD8`                           | Headline banners, newspaper clippings, receipts, ledger scraps               |
| Cut-out paper edge / border        | `#FAF6EC`                           | 4–10 px scissor-cut or torn white/cream rim around every subject cut-out     |
| Deep print ink                     | `#1C1B19`                           | Primary ALL-CAPS headline type, halftone dots, engraving lines, frames       |
| Secondary headline / stamp red     | `#D13B2E` / `#C83226`               | Contrasting headline word/line, rubber stamps, red seal, torn arrows         |
| Cobalt / federal blue accent       | `#2962A8`                           | Geometric triangles/circles, alternating headline accent, halftone strips    |
| Mustard / sunburst gold            | `#F2C14E`                           | Sunburst rays, highlight strips, circular sticker badges, chart accents      |
| Teal / mint scrap                  | `#3FA796`                           | Zigzags, washi tape variants, secondary data bars, geometric confetti        |
| Washi / masking tape               | `#E8D5B7` (75–85 % opacity)         | Angled translucent tape strips pinning clippings and banners                 |
| Real paper drop shadow             | `rgba(15, 12, 10, 0.35–0.42)`       | Cast beneath every cut-out, banner, and clipping (offset `+8/+12 px`, blur `12–18 px`) |

### Print texture & finish

- **Paper grain:** Fine uncoated paper noise at 4–6 % opacity across the whole frame, plus subtle paper fiber/newsprint flecks on clippings.
- **Halftone / Ben-Day dots:** Visible coarse halftone dot patterns in shadows, accent strips, and background vignettes.
- **Slight print misregistration:** 1–2 px offset ink plates (e.g. cyan/red or black/cream edge slip) on printed illustrations, stamps, and geometric blocks so everything reads as tactile printed matter, never sterile digital vector art.

### Optional topic-matched theme presets (from `vox-director` `styles.THEME_PRESETS`)

The collage mechanics (torn edges, cut-outs, drop shadows, tape, halftone, flat ground) stay identical; only the surface idiom/palette shifts when a topic calls for it:

| Preset                  | Palette bias                              | Type feel                        | Best fit                                |
| ----------------------- | ----------------------------------------- | -------------------------------- | --------------------------------------- |
| `american-retro` (default) | Bold retro primaries (red, mustard, teal, clay, steel blue) | Heavy wood-type / condensed slab | General investigations, economy, viral myths |
| `newsprint-editorial`   | Aged cream, deep red, mustard, charcoal   | Bold condensed broadsheet caps   | Breaking news, policy, tech/AI exposés  |
| `swiss-modern`          | Cream/white + 2 bold flat colors + red    | Tight grotesque caps             | Data-heavy, finance, systems            |
| `punk-zine`             | High-contrast B&W photocopy + 1 neon spot | Ransom-note mismatched cut letters | Culture, scams, controversial claims  |
| `soviet-constructivist` | Red, black, cream on strong diagonals     | Bold condensed gothic diagonals  | Industry, power, historical conflict    |
| `atomic-age`            | Teal, orange, cream + starbursts          | Geometric caps + retro accents   | Science, space, health tech             |
| `70s-groovy`            | Mustard, rust, avocado, cream (riso)      | Bulbous display serif            | Food, lifestyle, nostalgia              |

---

## 3. Typography

Two functional roles — **poster-scale cut-out display type** for the torn-paper banner, and **printed-matter micro-type** inside clippings, stamps, and datelines:

- **Banner display face (primary):** Heavy condensed grotesque, wood-type, or heavy slab (`Anton`, `Bebas Neue`, `Impact`, `Oswald Heavy`, `Archivo Black`, or `Barlow Condensed` 800–900). Always **ALL-CAPS**, very tight tracking (`−1 %` to `−2 %`), tight line-height (`0.92–1.02`), bold solid ink with optional slight paper texture overlay.
- **Printed-matter / clipping face (secondary):** Tight grotesque (`Inter Tight` / `Archivo Narrow`) for datelines, labels, and chart values, plus distressed typewriter/serif (`Courier Prime` / `Playfair Display`) strictly inside torn newspaper clippings, receipts, and ledger scraps.

| Element                                   | Size (1080-wide 9:16)            | Weight  | Tracking | Colour / treatment                                                      |
| ----------------------------------------- | -------------------------------- | ------- | -------- | ----------------------------------------------------------------------- |
| Torn-paper banner headline (Shot A only)  | **96–130 px**, 1–2 lines, 2–4 words | 800–900 | −1 to −2 % | **Two-tone ALL-CAPS**: ink `#1C1B19` + one word/line in accent red `#C83226`, cobalt `#2962A8`, or teal; or white knockout on dark torn strip |
| Giant cut-out numeral / year (`1863`, `68%`) | **120–180 px**                | 900     | −3 %     | Bold ink or red with cream cut-out border + paper drop shadow           |
| Rubber stamp / circular sticker badge     | **22–30 px**, ALL-CAPS           | 800     | +8 %     | Distressed ink on contrasting stamp/sticker (`NEW!`, `FAKTA`, `HOAKS`, `DATA 2024`) |
| Printed dateline / source + year strip    | **18–22 px**, ALL-CAPS           | 700     | +10 %    | Dark ink on small torn cream/kraft strip (`SUMBER: BPS.GO.ID · 2024`)   |
| Clipping / receipt / chart label          | **20–26 px**, ALL-CAPS           | 700     | +6 %     | Charcoal ink or stamp red on aged newsprint                             |
| Background newspaper filler columns       | **13–16 px**                     | 400–600 | 0        | Muted dark ink (`rgba(28,27,25,0.45–0.65)`) for texture only            |

Rules seen across every `vox-director` film:

- **Headline appears ONLY on Shot A (`WIDE`).** Shot B (`CLOSE`/`DETAIL`) has **no** big headline banner (only a small seal, stamp, or dateline scrap) so the close-up artifact owns the frame.
- **2–4 punchy ALL-CAPS words max** per banner (`BEFORE MONEY`, `PAPER PROMISES`, `BANKS & PLASTIC`, `THE RULES`, `GONE GLOBAL`, `WHAT IS MONEY?`). Never a full sentence.
- **No corner furniture.** There is no tiny top-left kicker, top-right running head, bottom-left colophon, or bottom-right folio. The torn-paper banner + stamp + clippings establish the publication feel.
- **Keep the top 100 px clear** (9:16) so platform UI never overlaps the headline banner.

---

## 4. Caption bar

For captions, see `flow.md` §3. The near-black rounded caption bar (`#1F1F1E`, max 4 words, current word yellow chip `#F4D44C`) sits over the bold collage ground with a soft drop shadow (blur ~24, y ~12, ~10–14 % opacity) so it stays crisp above paper grain and clippings.

---

## 5. Recurring layout & collage components

1. **Bold flat paper ground** — full-bleed saturated matte paper color (one per beat) with subtle 4–6 % paper grain, light edge vignette, and faint halftone dot texture. Never a photographic background or smooth modern gradient.
2. **Torn-paper headline banner** — irregular hand-torn cream/newsprint strip (`#F2EAD8`) with jagged deckled top and bottom edges, tilted `±1–3°`, real paper drop shadow, pinned at 1–2 corners by angled translucent washi tape. Carries the 2–4 word ALL-CAPS two-tone headline.
3. **Hand-cut layered subject cut-outs** — every hero object, artifact, coin, document, device, map, or prop is rendered as a **separate cut-out piece** with a visible **4–10 px white/cream scissor-cut or torn border**, printed engraving/woodblock/halftone surface texture, and a soft cast paper drop shadow (`+8/+12 px` offset, `12–18 px` blur). Distinct layers overlap physically in Z-depth so they can parallax.
4. **Newspaper clipping scraps & broadsheet fragments** — torn pieces of aged newsprint columns, vintage headlines, receipts, ledgers, and dateline headers tucked behind or beside hero objects at `±3–12°` rotation.
5. **Washi tape / masking tape corners** — semi-transparent beige, striped, or colored paper tape strips with serrated torn ends, placed diagonally (`±30–50°`) across corners of clippings, news screenshots, and banners.
6. **Scattered geometric paper scraps & print accents** — small cut-out paper **triangles, circles, zigzags/squiggles, chevrons (`>>>`), dashed torn arrows, and halftone dot patches** in contrasting flat colors (cobalt blue, vermilion red, mustard yellow, teal, coral) distributed around the margins to create rhythm and foreground/background parallax.
7. **Radiating sunburst / halftone rays** — bold alternating flat rays or halftone radial bursts expanding behind the hero cut-out on discovery, climax, or verdict beats (rotating slowly at ~12–18 °/s).
8. **Distressed ink rubber stamp & circular serrated seal** — angled (`±10–16°`) rubber-stamp mark (`FAKTA`, `HOAKS`, `TERBUKTI`, `PAID`, `BANNED`, `DATA 2024`) or serrated paper sticker (`NEW!`, `PENTING!`) with slight ink-bleed distress, slapped onto the headline banner corner or evidence clipping.
9. **Torn-paper news evidence clipping** — the viral news screenshot (captured during research per §1) cropped and framed as a **torn broadsheet clipping** with newsprint/halftone tone, pinned with masking tape, plus a red ink underline, stamp, or torn arrow pointing to the claim.
10. **Printed infographic & data cut-outs** — statistics, comparisons, timelines, and maps built strictly as **cut-out paper pieces**: oversized wood-type/stencil numerals (`1863`, `1930`, `68%`), torn-paper bar strips, screenprint/halftone maps with pinned paper markers and dashed routes, vintage receipt/price-tag callouts (`RP 500 RB`), or ledger tables. Every data cut-out carries a **printed source + year dateline strip** (`SUMBER: BPS.GO.ID · 2024`).
11. **Digital / tech neon-collage variant** — for online/social/modern beats: dark charcoal paper ground (`#1E2226`), cut-out smartphone/screen/chip with bright neon cyan (`#2CE6D2`) and electric orange (`#F58A1F`) halftone glow, binary/code newsprint strips, and jagged paper lightning/spark accents.
12. **Verdict montage / scrapbook finale** — on the closing payoff beat, 3–5 key cut-out artifacts from earlier beats assemble together in a row or radial cluster over bold gold sunburst rays on a deep ink ground (or tilted collage cards settling into a scrapbook grid).

---

## 6. Illustration / image language

- **Printed paper cut-outs ONLY — NOT 3D, NOT CGI, NOT glossy photoreal, NOT clean SaaS vector UI.** Every visual element must read as physical printed matter (engraving, woodblock, vintage lithograph, screenprint, risograph, newsprint photo, or bold flat-ink print) cut out with scissors or torn by hand and glued onto colored paper.
- **Physical layer separation is everything.** Never blend subjects seamlessly into the background. Give every piece a crisp scissor-cut or rough torn edge, a subtle cream/white paper rim, and a real paper drop shadow so foreground, midground, and background separate cleanly and parallax naturally.
- **Flat, even scanned-document lighting.** Avoid 3D specular shading, glossy gradients, lens flares, or realistic camera bokeh. Depth comes solely from **paper stacking, drop shadows, scale contrast, and layer parallax**.
- **Color comes from the flat paper ground + limited bold print inks** (2–4 punchy colors per beat), not full-spectrum photographic gradients. Archival/news photos used as cut-outs are tinted with warm newsprint, sepia, or duotone halftone so they lock into the collage world.
- **Respect `flow.md` Visual rules:** never draw humans or animals in code. Tell code-drawn scenes with objects, artifacts, documents, screens, coins, machines, maps, charts, stamps, and typography. Real news screenshots, Magnific stock assets, or Pixabay clips may contain humans/animals when sourced and treated as torn-paper photographic/newsprint cut-outs.

---

## 7. Stage layout (9:16 primary, 1080 × 1920)

### Shot A — `WIDE` establishing collage (with torn-paper headline banner)

| Zone                           | Content                                                                                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `y 0 → 100`                    | Top safe margin (flat colored paper ground + stray edge of background tape/halftone only)            |
| `x 50 → 1030`, `y 110 → 390`   | **Torn-paper headline banner** (tilted ±1–3°, 2–4 ALL-CAPS words in two-tone ink) + corner stamp/sticker |
| `x 40 → 1040`, `y 410 → 1480`  | **Hero layered collage stage**: 1 focal hero cut-out (45–65 % canvas width) + 2–4 supporting prop/clipping cut-outs layered with drop shadows, sunburst/halftone backing, and scattered geometric scraps in the margins |
| `x 60 → 1020`, `y 1480 → 1560` | **Printed source + year dateline strip** (when citing news/data)                                     |
| `y 1595 → 1685`                | **Caption bar** — see `flow.md` §3 (soft drop shadow to float cleanly over collage grain)            |
| `y 1685 → 1920`                | Bottom safe margin for platform UI; **watermark** at bottom-right (`aguud-media-blue-on-white.png`, ~90 × 90 px, ~40 px margin, drawn last) |

### Shot B — `CLOSE` / `DETAIL` cut-in (NO big headline banner)

| Zone                           | Content                                                                                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `y 0 → 120`                    | Top safe margin (flat paper ground + corner newspaper scrap or small seal stamp)                     |
| `x 40 → 1040`, `y 130 → 1520`  | **Tight hero detail cut-out** (filling 65–85 % of stage width) — zoomed artifact, zoomed news clipping detail, close-up stamp/chart/device — framed by torn clippings, washi tape, and geometric scraps on the **exact same beat background color** |
| `y 1595 → 1685`                | **Caption bar** — see `flow.md` §3                                                                   |
| `y 1685 → 1920`                | Bottom safe margin + **watermark** bottom-right                                                      |

---

## 7a. 16:9 recut (1920 × 1080)

Matching `showcase-silicon-valley.mp4` and `showcase-football.mp4`, the 16:9 version uses the exact same collage language with horizontal poster blocking:

- **Shot A (`WIDE`):** Torn-paper headline banner sits **top-left or top-center** (`y 50 → 230`, keeping top `40 px` clear), with the hero cut-out cluster across the center/right (`y 220 → 860`) and supporting newspaper clippings, stamps, and geometric scraps balancing the opposite side.
- **Shot B (`CLOSE`/`DETAIL`):** No big headline banner; the zoomed cut-out artifact fills the center stage (`y 70 → 870`) flanked by torn clippings, rulers/receipts, tape, and halftone accents.
- **Caption bar:** `y 890 → 1050` per `flow.md` §3; watermark scales proportionally at bottom-right.

---

## 8. Shot-by-shot (6 beats × 2 shots = 12 shots, ≤ 5 s each)

Times assume 30 fps at ~56–60 s (every shot **≤ 5 s** per `flow.md`). Each beat has a **Shot A (`WIDE` + torn-paper headline banner)** and a **Shot B (`CLOSE`/`DETAIL`, no headline banner)** on the **same bold flat background color**, with narration flowing smoothly across the hard cut. Adjacent shots **never repeat the same camera move**; `static` is reserved for the payoff/verdict.

The Indonesian copy below is a worked example of an investigation short (a viral health/tech claim) — the same 6-beat × 2-shot structure applies to any viral news topic.

| Shot / time      | Size     | Bg paper color             | Camera move | Banner headline (Shot A only) | Collage picture & element motion                                                                                                                                      | Spoken line (VO)                           |
| ---------------- | -------- | -------------------------- | ----------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `1a` · 0 → 4.5 s | `WIDE`   | Earthy Clay Tan `#C8A27A`  | `push_in`   | **KLAIM** VIRAL               | Torn-paper headline banner slaps in top with red `VIRAL!` stamp. Cut-out viral news screenshot clipping pinned with washi tape, torn red arrow scrap, scattered blue/red triangles & halftone strips drifting in parallax | lagi rame banget kabar soal klaim ini |
| `1b` · 4.5 → 9 s | `CLOSE`  | Earthy Clay Tan `#C8A27A`  | `parallax`  | *(none)*                      | Tight cut-in on the torn news headline clipping; red ink underline strokes across the claim phrase, `CEK FAKTA` stamp slaps onto the corner, geometric scraps bob    | katanya cuma butuh satu cara instan |
| `2a` · 9 → 14 s  | `WIDE`   | Warm Gold Amber `#E5A93B`  | `pan`       | **AWAL** CERITANYA            | Sunburst halftone rays rotate slowly behind a vintage document/origin artifact cut-out + screenprint map scrap with pinned location marker and torn dateline `2021`   | ternyata cerita ini mulai dari tahun dua ribu dua satu |
| `2b` · 14 → 18.5 s | `CLOSE` | Warm Gold Amber `#E5A93B`  | `tilt`      | *(none)*                      | Tight cut-in on the map pin + vintage receipt/report clipping with bold stencil year `2021` popping in and dashed red paper route drawing across                      | waktu satu unggahan mulai nyebar luas |
| `3a` · 18.5 → 23.5 s | `WIDE` | Imperial Deep Red `#B8322A`| `push_in`   | **TAPI** FAKTANYA             | Bold cream torn banner + `HOAKS?` red-on-cream stamp. Giant cut-out `X` / warning seal, stacked official report clippings flying in from opposite edges with drop shadows | tapi pas dicek ke data resminya |
| `3b` · 23.5 → 28 s | `CLOSE`  | Imperial Deep Red `#B8322A`| `element`   | *(none)*                      | Close-up of the official report paragraph; one torn paper bar strip slides in to reveal the contradiction, halftone dots pulse, tape corners flutter                 | isinya malah beda jauh sama judulnya |
| `4a` · 28 → 33 s | `WIDE`   | Cold Steel Blue `#4E7A96`  | `pull_out`  | **ANGKA** ASLINYA             | Printed infographic cut-out: oversized wood-type numeral `68%` + three torn-paper bar strips growing from zero, ledger-book scraps, printed dateline `SUMBER: BPS.GO.ID · 2024` | menurut data be pe es dua ribu dua puluh empat |
| `4b` · 33 → 37.5 s | `CLOSE`  | Cold Steel Blue `#4E7A96`  | `pan`       | *(none)*                      | Tight cut-in on a vintage receipt / ledger breakdown comparing claim vs. real figure; `TERBUKTI` / stat stamp slaps on, paper arrow scrap flies across frame once    | angkanya nggak sampai sepertiga dari klaimnya |
| `5a` · 37.5 → 42.5 s | `WIDE` | Dark Charcoal `#1E2226`    | `parallax`  | **KENAPA** NYEBAR?            | Dark neon-collage beat: cut-out smartphone screen showing viral reposts with neon cyan `#2CE6D2` & orange `#F58A1F` halftone glow, binary/feed newsprint strips, zigzag sparks | terus kenapa masih banyak yang percaya? |
| `5b` · 42.5 → 47 s | `CLOSE`  | Dark Charcoal `#1E2226`    | `push_in`   | *(none)*                      | Close-up of the phone notification/share counter cut-out ticking up with glowing neon halftone burst and cut-out share icons scattering outward                       | karena yang beredar cuma potongan judulnya |
| `6a` · 47 → 52 s | `WIDE`   | Deep Ink `#18181A` + Gold  | `pull_out`  | **JADI** YANG BENER?          | Payoff montage: bold rotating gold sunburst rays (`#F2C14E`); key cut-out artifacts from beats 1–5 (news clipping, map, report, stat, phone) fly in and line up cleanly | jadi dari semua bukti yang ada |
| `6b` · 52 → 56.5 s | `CLOSE` | Deep Ink `#18181A` + Gold  | `static`    | *(none)*                      | Locked-off static payoff: verdict stamp (`CEK SUMBERNYA!`) slaps firmly over the assembled evidence montage; subtle paper breathing & gold halftone shimmer settle    | selalu cek sumber aslinya sebelum percaya |

---

## 9. Motion, camera & pacing notes

Motion in `vox-director` has **two independent axes** — **camera move** and **element motion** — plus strict flat-2D dimensionality:

### Axis 1 — Camera move (flat-safe vocabulary; ONE move per shot)

- **Allowed tokens:** `static` · `push_in` (slow uniform scale-up) · `pull_out` (slow uniform scale-down) · `pan` (horizontal translate) · `tilt` (vertical translate) · `parallax` (fg/mid/bg layers drift at distinct speeds) · `element` (camera locked while one hero cut-out slides/hinges in).
- **Anti-monotony rule:** **Never use the same camera move on two adjacent shots.** Alternate families (scale ↔ translate ↔ parallax ↔ static) and reserve `static` for the final payoff/verdict so the sudden stillness lands with weight.
- **Dimensional lock:** Uniform translate + uniform scale only. Never tilt text into 3D perspective, never warp/bend flat paper, and never use sudden mid-shot zoom snaps or jump-cuts.

### Axis 2 — Element motion (the energy engine)

Rich, layered cut-out motion is what makes the collage feel alive — animate **several elements per shot** as rigid paper pieces:

- **Entrances (from `motion.py`):**
  - `fly_in`: cut-out enters from off-edge with slight spin (`±6–10°`) and `back` overshoot settle (`0.4–0.7 s`).
  - `slap`: starts at `1.45–1.5×` scale and slams down to `1.0×` with `back` overshoot (`0.22–0.3 s`) — signature move for rubber stamps, stickers, and torn headline banners.
  - `drop`: falls from top with `bounce` settle (`0.6–0.8 s`) — great for coins, heavy props, or stacked documents.
  - `pop_settle`: pops in place at `1.3×` scale with slight rotation, easing smoothly down to `1.0×` (`0.4–0.5 s`).
- **Continuous "living paper" idle:**
  - Gentle rigid `sway` (`±0.8–2°` via `sin(t * 1.3)`) and subtle `pulse` (`±1–2 %` scale via `sin(t * 2.1)`).
  - Multi-layer drop-shadow parallax (foreground scraps shift 1.4–1.8× faster than midground hero, background halftone/rays shift 0.4×).
  - Rotating sunburst rays (~12–18 °/s), pulsing halftone dot opacity, fluttering tape corners, and crisp 12–15 fps stepped stop-motion wiggle on small geometric scraps.
- **Occasional hero traveling element:** On 1–2 key beats only (never every shot), send a single cut-out paper object (a torn arrow, paper plane, coin, or notification scrap) flying across the frame for extra punch.

### Cuts, transitions & foley

- **Cuts:** Hard cuts every **3–5 s** (never > 5 s per `flow.md`). Between major act/color shifts, an optional fast directional **whip-slide** (`0.25–0.3 s` `slideright`/`slideleft`/`slideup`, as in `mg_scrapbook.py`) adds kinetic snap.
- **Foley:** Crisp paper tears/slides on cut-out `fly_in`, punchy rubber-stamp/thud on `slap`, typewriter/cash-register ticks on numbers, light whoosh on whip-slides.

---

## 10. Copy deck (worked example, verbatim Indonesian) & source citation rule

Banner headlines (ALL-CAPS, 2–4 words, Shot A only): `KLAIM VIRAL` · `AWAL CERITANYA` · `TAPI FAKTANYA` · `ANGKA ASLINYA` · `KENAPA NYEBAR?` · `JADI YANG BENER?`

Stamps & sticker badges: `VIRAL!` · `CEK FAKTA` · `HOAKS?` · `TERBUKTI` · `DATA 2024` · `CEK SUMBERNYA!`

Spoken lines (for caption bars, see `flow.md` §3): `lagi rame banget kabar soal klaim ini` · `katanya cuma butuh satu cara instan` · `ternyata cerita ini mulai dari tahun dua ribu dua satu` · `waktu satu unggahan mulai nyebar luas` · `tapi pas dicek ke data resminya` · `isinya malah beda jauh sama judulnya` · `menurut data be pe es dua ribu dua puluh empat` · `angkanya nggak sampai sepertiga dari klaimnya` · `terus kenapa masih banyak yang percaya?` · `karena yang beredar cuma potongan judulnya` · `jadi dari semua bukti yang ada` · `selalu cek sumber aslinya sebelum percaya`

Data and claim sources must always include **both the source identity (website/domain, publisher/institution, or researcher name) and the year the data was created or published**:
- **On screen:** rendered as a tactile **printed dateline strip or clipping sub-line** (`SUMBER: KOMPAS.COM · 2024`, `SUMBER: WHO.INT · DATA 2023`, `SUMBER: SANTOSO & PUTRI · 2025`), never inside the giant torn-paper banner headline. When data collection year and publication year differ, note both or prioritize the published/latest dataset year (`BPS.GO.ID · DATA 2024, PUBLIKASI 2025`).
- **In the voice-over:** speak the source and year naturally alongside the claim or statistic (e.g. `menurut data Kemenkes dua ribu dua puluh enam`, `catatan be pe es dua ribu dua puluh empat`, `riset Santoso tahun dua ribu dua puluh lima` — with years spelled out as words and acronyms written phonetically for TTS per `flow.md` §2).

---

## 11. Things that are _not_ in the reference

- **No monotone cream-only background rule** — the old `vox.mp4` cream-and-monochrome magazine look is replaced; each beat uses its own bold flat paper color ground.
- **No magazine corner furniture** — no tiny top-left kicker square, top-right running head, bottom-left colophon, or bottom-right folio, and no Playfair Display sentence-case headlines with yellow highlighter blocks.
- **No 3D renders, CGI, glossy photoreal lighting, or sleek SaaS vector UI** — every asset is a flat, tactile, scissor-cut or torn printed paper piece with real drop shadows and halftone/newsprint grain.
- **No code-drawn humans or animals** — follows `flow.md` §Visual rules (humans/animals appear only inside real news screenshots, Magnific stock assets, or Pixabay clips).
- **No `vox-director` burned multi-line subtitles or `"Made with Atlas Cloud"` watermark** — the deliverable follows `flow.md` §3 (single-line caption bar) and §Watermark (`aguud-media-blue-on-white.png` bottom-right, drawn last).
- **No single shot > 5 s**, no repeated camera moves on adjacent shots, and no uncredited stats or claims (every number/finding must carry source + year both on screen and in VO).

---

## 12. Voice-over

See `flow.md` §2 — voice-over follows the two-stage Colab VoxCPM2 workflow. Alongside the visuals, the voice-over script must explicitly state the **data source (website/institution or researcher name) and the year created/published** whenever citing numbers, findings, or viral news claims (years spelled out as words and acronyms written phonetically per `flow.md` §2).
