# Reference: "Gimana sih cara AC bekerja?" — a flat-vector explainer short

This file describes every pixel-level detail of the reference look, so it can be rebuilt
without opening the source images. It is a description of **material**, not instructions.

---

## 1. What the reference is

|          |                                                                                                                      |
| -------- | -------------------------------------------------------------------------------------------------------------------- |
| Format   | Vertical 9:16, 1080 × 1920 px. **Deliverable can be 16:9, 1920 × 1080**                                    |
| Length   | **≈ 71.7 s** at 30 fps                                                                                              |
| Language | Indonesian, casual Jakarta speech ("nggak", "kayak", "bikin", "remotmu")                                             |
| Genre    | Educational short-form explainer / "how it works" reel, with on-screen captions read as if spoken                    |
| Method   | Flat vector-style illustration with thin dark outlines, on warm paper, animated as diagram-explainer                 |
| Audio    | A voice-over or a beat-driven read is implied, not shown. For captions & SFX, see `flow.md` §3–4. |
| Ending   | No logo, no CTA, no handle. It ends on "selamat! kamu sudah tahu {video title}" — e.g. for this video "selamat! kamu sudah tahu cara AC bekerja" (title: "Gimana sih cara AC bekerja?"; the `!` sits right after `selamat!`, and the VO reads it with energy) |

The topic is the refrigeration cycle of a split air conditioner: it does not "make cold", it **moves heat** from the
indoor unit to the outdoor unit.

---

## 2. Palette

| Role                     | Hex                                                  | Notes                                                                                      |
| ------------------------ | ---------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Paper / background       | `#F0E6DD` (240,230,221)                              | warm cream; subtle paper grain over everything; slight vignette, slightly lighter top-left |
| Ink (headline, outline)  | `#1E1E1E` / `#141414`                                | headline is near-black, outlines are warm dark grey `#2A2A26`                              |
| Accent red-orange        | `#E0483B` (224,72,59)                                | the emphasised words in every title; also thermometer, warning, "WUSSS!"                   |
| Highlight yellow         | `#F4D44C` (244,212,76)                               | callout pills, checkboxes, remotes/accents                                         |
| Cool blue                | `#2F8DC7` (47,141,199)                               | "cold" half of gauges, blue info pills, cold-air dashes in one version                     |
| Ice light blue           | `#8AD6F2` / `#A6BFD1`                                | cold air dashes, frosted coil block (frosted fin block reads `#A6BFD1`)                    |
| Wall grey-blue           | `#CCD1D0` (204,209,208)                              | the room's back wall; side wall a touch darker `#B4BDBD`                                   |
| Card white               | `#FDFBF7` (253,251,247)                              | all floating info cards                                                                    |
| Wood / chipboard         | `#CBAA7F` with diagonal hatch `#B9935F`              | wall edges, floor slab edges, cut-away sides                                               |
| Copper pipe              | `#D68F5B` body, `#B97245` shade, `#E7AE7C` highlight | refrigerant lines everywhere                                                               |
| Steel / machine grey     | `#91999A`, dark `#4B5253`                            | compressor, fan housing, outdoor casing                                                    |
| Orange "ILUSTRASI" badge | `#BF650B` (191,101,10)                               | pill with white bold letterspaced text                                                     |

Grain is visible as fine noise across the whole frame at roughly 4–6 % strength; it makes the cream read as paper and
hides gradient banding on the flat wall.

---

## 3. Typography

One family throughout — a tight geometric grotesque in the Inter Tight / Archivo vein (double-storey `a`, straight-
tailed `y`, very tight tracking, heavy 800 weight for titles). Text is set in **sentence case**, never all-caps except
for labels, and Indonesian words carry no accents.

| Element                   | Size (1080-wide)                                          | Weight | Tracking | Colour                                  |
| ------------------------- | --------------------------------------------------------- | ------ | -------- | --------------------------------------- |
| Headline                  | ~58–62 px, one line, left aligned, x ≈ 64, baseline ≈ 208 | 800    | ≈ −2.5 % | ink, with the key phrase in red         |
| Eyebrow (all caps)        | 19–21 px                                                  | 600    | +16 %    | `#8C8880` warm grey                     |
| Pills, callout labels     | 18–20 px, UPPERCASE                                       | 800    | +10 %    | ink on yellow, white on blue/orange/red |
| Card label (uppercase)    | 15–16 px                                                  | 600    | +14 %    | `#8E8A82`                               |
| Card value                | 56–64 px                                                  | 800    | −3 %     | accent (blue/red)                       |
| Card sub-line             | 18–19 px                                                  | 500    | 0        | `#8E8A82`                               |
| Big sound word ("WUSSS!") | ~120 px, slight rotation, thick red outline, cream fill   | 900    | −4 %     | `#E0483B` stroke                        |

Rules seen in every frame:

- The headline is always **top-left**, never centred, and sits on one line whenever possible. The red part is the last
  or the key words ("… kayak **oven**", "AC **nggak bikin** dingin?", "Langkah 1: **unit dalam**", "Biar adem **dan
  hemat**").
- The eyebrow sits directly under the headline, uppercase, wide tracking, and names the category of the beat:
  `KONDISI`, `SISTEM AC SPLIT`, `EVAPORATOR`, `REFRIGERAN R32`, `UNIT LUAR`, `KONDENSOR + PIPA KAPILER`, `MITOS`,
  `LANGKAHNYA`. Keep a generous vertical gap between headline, eyebrow, and the first content component below it (about 2× the old tight spacing) so the stack breathes.
- A pill badge sits at the right edge on the eyebrow line: orange `ILUSTRASI`, blue `TEKANAN 1 ATM`, red `ANGIN PANAS`,
  orange `DITERJEMAHKAN`.
- Nothing is set in the top 60 px, so a platform's own UI never covers text.

---

## 4. Caption bar

For captions, see `flow.md` §3.

---

## 5. Recurring layout components

1. **Info card** — white, radius 18–20, soft drop shadow (blur ~22, offset y ~10, ~14 % opacity). Contains an
   uppercase label (`14–15 px`), an accented value/title (**`34–38 px`**, weight `800`, clearly smaller than the 58–62 px headline, auto-fitted inside card padding with zero overflow), and optionally a source/sub line (`17–18 px`). Examples: `SUHU KAMAR 33°` (red, with a
   thermometer icon at left), `TITIK DIDIH R32 −51,6 °C` (blue, sub "di tekanan udara biasa (1 atm) · Daikin, 2024").
2. **Callout label** — yellow rounded pill, uppercase, connected to the part by a thin dark leader line ending in a
   small filled circle. Seen: `EVAPORATOR`, `KIPAS`, `UDARA ADEM` (blue pill), `KONDENSOR`, `MOTOR`, `RUANG KOMPRESI`,
   `PIPA KAPILER`, `ANGIN PANAS` (red pill), `MENDIDIH JADI GAS` (blue pill).
3. **Numbered labels** — yellow circle with a number, joined to a yellow pill by a leader line: `① UNIT DALAM`,
   `② UNIT LUAR`.
4. **Speech bubble** — white rounded rect with a triangular tail and a 3 px dark outline, text bold ~30 px. Two appear
   side by side over the room ("Ada es di dalamnya?", "Bikin udara baru?").
5. **Gauge card** — label `SUHU GAS REFRIGERAN`, a horizontal rounded track with a blue→purple→red gradient filling
   from the left, a thin vertical marker, end captions `DINGIN` / `PANAS` and a middle caption `UDARA LUAR`. The
   gradient fill length and the marker position animate to show the gas heating up.
6. **Bar-comparison card** — `KECEPATAN DINGINNYA`, two rows `16 °C` and `25 °C`, each with a blue rounded bar of the
   **same length** (the point being: 16 °C is not faster).
7. **Checklist card** — `LANGKAHNYA` eyebrow; four rows with square checkboxes that tick yellow one at a time, a
   right-aligned source credit in small grey caps per row (KEMENTERIAN ESDM, SAMSUNG, U.S. DOE), thin divider lines.
8. **Quote card** — uppercase source line `U.S. DEPARTMENT OF ENERGY · ENERGY SAVER`, a bold quoted sentence, and a
   small grey attribution line below.
9. **Thermometer icon** — simple red bulb + stem, in the temp card.

---

## 6. Illustration language

- **Flat fills + thin outline.** Every shape is a flat colour closed by a 3–3.5 px warm dark-grey stroke. No cast
  shadows inside the art except a very soft contact shadow under the outdoor unit and the floating remote.
- **Shading is one gradient step**, not painterly: the AC body has a light-to-light-grey vertical gradient, walls have
  a subtle darker right side, copper pipe has one darker underside and one lighter top edge.
- **The main object is always 2.5D.** Whichever object the shot is about — the unit, the compressor, the copper
  pipe, the microwave, the table it sits on — is a box or cylinder seen from the front-left, with a front plane, a
  visible top face and a right side face. All edges stay parallel; there is no true perspective grid. A flat,
  straight-on drawing is only acceptable for small supporting icons and overlays, never for the hero object of a shot.
- **Room & scene backgrounds always overflow full-bleed.** Whenever a scene shows the main hero object in an environment (room, kitchen, desk, street, etc. — e.g. microwave on a desk in Scene 1), the wall, floor, and environment layers extend past all four edges of the canvas (`-60 → W+60`, `-60 → H+80`) so there is never a floating cut-away diorama box or exposed plinth edge.
- **Pseudo-3D ("2.5D")**: hero objects, furniture (regular 4-legged desks, tables, machines), and cut-aways are boxes or cylinders seen from the front-left with parallel edges (front + top + right side faces, no true perspective grid).
- **Cut-away convention**: the unit's shell stays as a thin outline while internals are drawn solid on top, so you see
  "through" the plastic. A diagonal-hatched chipboard/brick pattern marks cross-sections.
- **Materials are colour-coded**: copper = pipes, blue/white fin block = cold evaporator, grey fin block = condenser,
  dark grey cylinder = compressor, green PCB = electronics.
- **Motion in the diagram** is shown with dashed animated arrows and moving dots, never with motion blur:
  orange dashed arrows = heat going in; blue dashed lines = cold air going out; light-blue dashed droplets = refrigerant
  flow; red dashed rings expanding from the fan = heat being blown out; small blue/orange dots travelling along pipes;
  white bubbles rising inside the liquid; orange squiggles rising from a hot surface.
- **Frost/condensation** is shown by pale blue fog over fins and a light blue fill in pipes.

---

## 7. Motion and pacing notes

- **Each diagram beat holds one static composition** while its overlays animate in; the camera adds a slow 2–5 % push
  (or a pull-back) so nothing is ever dead still. Machines always move: fan spins, bubbles rise, dashed arrows flow,
  heat rings expand.
- **Overlay entrances** are staggered: card/label pops with a small overshoot (`backOut`), leader line draws on from
   the pill to the part, then the next overlay element lights up. Roughly 0.25 s per element, 0.12–0.2 s apart.
- **Scene changes** are mostly hard cuts on a beat, but the camera is continuous where the subject is the same object
  (indoor unit in the room → indoor unit cut-away; coils → sanitizer card → compressor; outdoor unit → close-up →
  capillary). One visible transition is the pull-back from the close room to the full split diagram, and one is a
  light/streak wipe low in the frame (≈ frame 0350) with a soft horizontal cyan streak.
- **Main object ↔ Detailed component continuity (prefer in-place cutaway first):**
  - **In-place cutaway + gentle zoom (preferred when feasible):** Whenever an internal mechanism can be shown legibly inside the hero object, **do not jump to a separate scene**. Keep the main object on stage, smoothly peel/fade open its front casing into a cutaway while gently zooming in on the revealed interior so spatial continuity stays unbroken.
  - **Main object → Separate detailed component (zoom + fade, for extreme/micro close-ups only):** When a part is too small or microscopic to fit inside the main object's cutaway (e.g. molecules, tissue cross-section, tiny gasket/valve), smoothly **zoom in** toward the target component during the final `~0.4–0.6 s` of the main-object scene, then transition with a **fade** (`{ "type": "fade", "duration": 0.35 }` in `project.json`) into the detailed-component scene.
  - **Detailed component → Main object:** When returning from a separate detailed component back to the main object, smoothly **zoom out** during the final `~0.4–0.6 s` of the detailed scene and **fade** (`~0.35 s`) back into the main-object scene (settling gently out of the pull-back).
- **Pacing** ≈ 3–6 s per beat: hook (0–5 s), question (5–12 s), system overview (12–20 s), step 1 (20–28 s), why it
  boils (28–37 s), step 2 (37–44 s), step 3 (44–52 s), myth (52–60 s), checklist (60–68 s), closing line (68–72 s).

---

## 8. Copy deck (verbatim Indonesian)

Headlines: `Kamar panas kayak oven` · `AC nggak bikin dingin?` · `Tukang angkut panas` · `Langkah 1: unit dalam` ·
`Mendidih di −52 °C` · `Langkah 2: kompresor` · `Langkah 3: buang panas` · `16 °C biar cepat dingin?` ·
`Biar adem dan hemat` · `Selamat! kamu sudah tahu`

Spoken lines (for caption bars, see `flow.md` §3): `kamarmu panas kayak oven.` ·
`Kamu pencet remot…` · `adem itu datang dari mana?` · `Kita bongkar.` ·
`AC itu sebenarnya tukang angkut panas.` · `Pertama,` · `panasnya keserap,` · `yang keluar tinggal adem.` ·
`Refrigeran R32 mendidih di -52 derajat.` · `dan mendidih itu nyedot panas.` ·
`Kayak hand sanitizer bikin tangan dingin.` · `gasnya dipompa ke unit luar,` · `sampai lebih panas dari udara luar.` ·
`Ketiga,` · `kipas luar ngebuang panas itu.` · `Makanya anginnya terasa panas.` · `tekanannya anjlok,` ·
`pasang 16 derajat biar cepat dingin?` · `Kata Departemen Energi Amerika,` · `pasang di 25 derajat,` ·
`Unit luar jangan ditutupin.` · `selamat! kamu sudah tahu cara AC bekerja` (the `!` sits right after `selamat!`, and the VO reads it with energy)

Labels: `KONDISI` · `SISTEM AC SPLIT` · `EVAPORATOR` · `REFRIGERAN R32` · `UNIT LUAR` · `KONDENSOR + PIPA KAPILER` ·
`MITOS` · `LANGKAHNYA` · `ILUSTRASI` · `TEKANAN 1 ATM` · `ANGIN PANAS` · `DITERJEMAHKAN` · `UNIT DALAM` · `UNIT LUAR` ·
`UDARA ADEM` · `KIPAS` · `KONDENSOR` · `MOTOR` · `RUANG KOMPRESI` · `PIPA KAPILER` · `MENDIDIH JADI GAS` ·
`SUHU KAMAR` · `TITIK DIDIH R32` · `SUHU GAS REFRIGERAN` · `DINGIN` · `UDARA LUAR` · `PANAS` · `KECEPATAN DINGINNYA` ·
`SAMA KAYAK HAND SANITIZER` · `U.S. DEPARTMENT OF ENERGY · ENERGY SAVER` · `KEMENTERIAN ESDM` · `SAMSUNG` · `U.S. DOE`

Bubbles: `Ada es di dalamnya?` · `Bikin udara baru?`

Sources printed in the reference: Daikin, 2024 · U.S. Department of Energy (Energy Saver) · Kementerian ESDM · Samsung.

---

## 9. Things that are _not_ in the reference

- No music or sound is visible; no logo, watermark, account handle, or end card.
- No live-action footage, no 3D renders — it is all vector line art.
- No vertical-only element: the 9:16 reference is recomposable to 16:9.
- No transitions fancier than cuts, one pull-back, and one light-streak wipe.
- No numbers or claims beyond: 32/33 °C room, −51.6 °C boiling point at 1 atm, 16 °C vs 25 °C setting. The `−6,9 °C`
  card at frame 0900 contradicts the −51.6 °C card later; treat it as a glitch and use **−51,6 °C at 1 atm**.

---

## 10. Voice-over

See `flow.md` §2 — voice-over follows the two-stage Colab VoxCPM2 workflow (AI stops after `script.txt`, user supplies generated VO audio, AI resumes). This file describes visuals only.
