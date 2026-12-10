# Reference: `explainer` — 100% kitabedah.id Isometric Cutaway Style

This document is the single source of truth for the `explainer` video type in `aguud-remotion`.
It replicates the **`kitabedah.id`** visual grammar 100% (verified against the 6 reference films in `examples/kitabedah/videos/` and contact sheets in `examples/kitabedah/frames/`), while preserving this repo's **`<CaptionBar />`** and **`<Watermark />`** via `<VideoShell />`.

---

## 1. Format & Pacing

| Property | Spec |
| --- | --- |
| **Canvas** | Vertical 9:16 (`1080 × 1920`, 30 fps) or Landscape 16:9 (`1920 × 1080`, 30 fps) |
| **Target Length** | **Portrait: 45–120 s** (≈ 95–130 words, ~10 tight beats, zero dead air; every scene ≤ 7 s / 210 frames per `flow.md`). **Landscape: 8–10 menit**. |
| **Language** | Casual Indonesian ("nggak", "kayak", "muter", "nempel", "jeglek"). Explain every technical term in one breath. |
| **Audio / Caption / Watermark** | Two-stage Colab VoxCPM2 VO + `flow.md` `<CaptionBar />` + `<Watermark />` + `<SfxTrack />` |
| **Visual Reference** | `examples/kitabedah/summary.md`, `examples/kitabedah/videos/*.mp4`, `examples/kitabedah/frames/*-sheet.png` |

---

## 2. Stage Categories (`object` / `indoor` / `outdoor` / `how-to`)
 
Always pick one category before designing the storyboard or assets, and follow both this core `reference.md` and the chosen `categories/<category>.md`:
 
| Category | Scale | Stage Base | Examples | Spec |
| --- | --- | --- | --- | --- |
| **`object`** | cm – 1 m | Isolated floating product cutaway on `#FBFCFA` | Rice cooker, tumbler, power bank, meteran token | [categories/object.md](categories/object.md) |
| **`indoor`** | 1:1 real room | Full enclosed room (4 walls + floor + ceiling), shot **full-bleed** at eye level | Kipas angin, AC indoor–outdoor, lift, airbag/seatbelt | [categories/indoor.md](categories/indoor.md) |
| **`outdoor`** | 1:1 real site | Continuous ground to frame edges (houses, fence, road, poles, trees), shot **full-bleed** at eye level | Bikin kolam renang, sumur bor/drainase, e-Toll, jalan raya | [categories/outdoor.md](categories/outdoor.md) |
| **`how-to`** | 1:1 real site | DIY build cutaway on full-bleed yard/site (default) or indoor room; step-by-step construction ending in a working system | Cara bikin biogas sendiri di halaman rumah, komposter, sumur bor sederhana, lampu tenaga surya sederhana | [categories/how-to.md](categories/how-to.md) |

---

## 3. Exact Palette (`src/kits/explainer/palette.ts`)

Colors are **strictly semantic, never decorative**. Base objects use neutral MCB light-grey casing tones from `examples/kitabedah/images/film/mcb-jeglek.webp` (`#D6D8D6` main outer casing, `#C8C9C6` inner/shaded walls — **never** near-white `#F2F5FA` that blends into the `#FBFCFA` canvas) so the hero silhouette and active mechanism pop immediately.

| Role | Hex | Meaning / Usage |
| --- | --- | --- |
| **Studio Canvas** | `#FBFCFA` | Pure bright off-white studio backdrop. **NO cream/beige tint, NO paper grain, NO vignette.** |
| **Main Object Casing** | `#D6D8D6` / `#C8C9C6` | Neutral MCB light-grey outer casing (`#D6D8D6`) & shaded/inner walls (`#C8C9C6`) matching `examples/kitabedah/images/film/mcb-jeglek.webp`. **NEVER use near-white `#F2F5FA` that blends into `#FBFCFA`.** |
| **Floating Card** | `#FFFFFF` | Clean floating cards (`MicroDataCard`, `InspectorCard`) with subtle `#E8E8E3` border & soft shadow |
| **Dark Card / Tag** | `#1F2024` / `#2B2B30` | `CompactChecklistCard` & dark `PartTag` pills |
| **Primary Ink** | `#16171B` | Headline, normal telemetry counter, crisp technical outlines |
| **Muted / Unit / Axis** | `#6C6E76` / `#8A8A8F` | Telemetry units (`m³`, `rpm`, `°C`, `A`, `kWh`), sparkline labels, neutral status pills (`GERAK LAMBAT 8×`, `SIAP`, `PADAM`) |
| **Red (Heat / Electric / Alert)** | `#E5484D` | Headline key phrase, live current, heat, overload/danger status pills (`GAS POL`, `BEBAN LEBIH`, `BERTEKANAN`, `MASAK`, `AIR HABIS`, `KORSLETING`), red `ImpactStamp` |
| **Hot Orange (Overheat)** | `#F2461C` | Hotter-than-normal thermal glow |
| **Blue (Magnet / Water / Cold)** | `#3E63DD` | Magnet (`MAGNET →`), water flow, cold/coolant, blue `ImpactStamp` (`PSSST!`, `+ DISPENSER`) |
| **Green (Safe / Warm / Active)** | `#30A46C` | Safe/active status pills (`KERAN DIBUKA`, `STASIONER`, `HANGAT`, `AMAN`, `MENDIDIH`, `MENYALA`), checklist checkmarks |
| **Yellow (Active Part Now)** | `#FFD93B` | **THIS PART RIGHT NOW** — highlights the exact component currently being narrated, comic `ImpactStamp` (`NGEEENG!`, `GIGIT!`, `JEGLEK!`), key count/ratio chips (`2 PUTARAN`, `1,16 : 1`) |
| **Amber (Slow Motion)** | `#E59A19` | `GERAK LAMBAT` status pill |

---

## 4. Typography (`src/core/fonts.ts`)

Only **two** font families:
1. **`Inter`** (`INTER`, weights 500–900) — Headlines, `PartTag`, `ImpactStamp`, card body.
   - **Headline (`<KitabedahHeader />`):** Left-aligned, **sentence case**, max 2 lines (supports explicit `\n` breaks via `whiteSpace: "pre-line"` to avoid orphan words), `56 px` (9:16) / `46 px` (16:9), weight `800`, tracking `-0.025em`. Key phrase highlighted in `#E5484D`. **NO uppercase eyebrow. NO orange `ILUSTRASI` badge.**
2. **`JetBrains Mono`** (`JETBRAINS_MONO`, weights 500–800, `tabular-nums`) — Live telemetry readout (`66 px`), units (`26 px`), sparkline threshold labels (`14 px`), `StatusPill` uppercase text, sub-readouts (`20 km/h`, `1250 W`, `MENIT 33`), code strips.

---

## 5. Frame Blocking (9:16 — `1080 × 1920`)

1. **Top HUD (`y = 108 → 410`, inside `<KitabedahHud />`):**
   - `<KitabedahHeader />` (1–2 lines)
   - `<TelemetryBar />` directly underneath: **Left** live tabular counter + unit, **Center** optional real-time sparkline with dotted threshold lines, **Right** semantic `StatusPill` + optional sub-readout/ratio pill.
   - Backed by `<KitabedahStage />`'s crisp vertical `#FBFCFA → transparent` gradient fade (`430 px` tall on 9:16 / `280 px` on 16:9; solid `#FBFCFA` from `0% → 68%`, easing through `rgba(251,252,250,0.42)` at `86%` to `0` at `100%`) so the HUD stays legible without washing out cards or stamps starting at `y ≈ 410–530`. For darkroom/power-outage beats, pass `dimOpacity` (e.g. `0.56`) to `<KitabedahStage />` so the entire stage dims evenly without a white top band.
2. **Main Object Safe Zone (`y = 440 → 1520`, strictly ABOVE `<CaptionBar />`):**
   - **NEVER let the main hero object extend under or behind `<CaptionBar />` (`y ≈ 1585–1675`), and NEVER change `<CaptionBar />` position.** Always lift/scale the hero object so its full silhouette (or focal cutaway) sits cleanly in the middle safe zone (`y ≈ 440–1520`) with breathing room above the caption bar.
   - Layered cutaway renders or crisp isometric vector/canvas assemblies with smooth camera push-in, pan, and in-place cutaway reveal.
   - **No-blink cutaway peel:** Saat scene membuka/mencopot casing (`Shell_Front`, `Bus_Front`), langsung tampilkan casing dalam kondisi **transparan sejak frame 0** (mis. `opacity` monotonik `0.22 → 0.0`, **tanpa** mulai dari `1.0` solid dan **tanpa** spring overshoot) agar casing tidak pernah berkedip antara warna solid dan transparan.
   - **Physics-coupled numbers:** Telemetry values are computed from the exact same state variable driving part motion.
3. **In-Scene Overlays (synced to spoken words — NEVER cover the main object):**
   - **Find empty negative space for EVERY overlay:** Place `<InspectorCard />`, `<MicroDataCard />`, `<CompactChecklistCard />`, `<ImpactStamp />`, and `<PartTag />` strictly in **empty whitespace** (e.g., upper whitespace between HUD & hero, or open side whitespace) — **never** stack a card or stamp on top of the main hero object.
   - `<PartTag />` — compact dark `#2B2B30` (or blue/yellow/red) pill with `→`/`←` arrow placed in open space beside the part. Pass `instant` on frame-0 thumbnails so tags render at full opacity immediately. **NO long leader-line yellow boxes.**
   - `<ImpactStamp />` — tilted thick-outline comic stamp (`NGEEENG!`, `GIGIT!`, `JEGLEK!`, `TANPA INTERNET`, `LEWAT BATAS!`, `PSSST!`) placed in open space, paired with micro `shakePx` on `<KitabedahStage />` and SFX.
   - `<InspectorCard />` / `<MicroDataCard />` / `<CompactChecklistCard />` — used for abstract software/crypto/internal-state data that cannot be drawn on the hardware itself (use `<InspectorCard eyebrow="..." tone="..." verdict="..." />` for rich internal-state modals like `DI DALAM OTAK METERAN`), placed in dedicated empty space (shift the hero down/aside if needed so card and focal hardware never overlap).
4. **Preserved Repo Core (always on top via `<VideoShell />`):**
   - `<CaptionBar />` (`y ≈ 1585–1675`) — kept 100% unchanged. **NEVER move `<CaptionBar />`.**
   - `<Watermark />` (bottom-left `@aguud` + bottom-right logo) — kept 100% unchanged.

---

## 6. Photo-to-2D Isometric Cutaway Pipeline (WAJIB)

To match `kitabedah.id`'s solid, proportioned, non-AI-slop look, **never draw complex objects from imagination** — always start from real product photos and convert them into a measured 2D isometric cutaway design:

1. **Step 1 — Search Real Product Images:**
   - Search real product photos (front view, side view, 3/4 isometric view, and internal teardown/diagram photos) via `search_web`, browser, or Magnific MCP (`mcp__magnific__stock_search` → `stock_download`).
   - Save collected photos to `public/videos/<slug>-explainer/refs/` (`real-front.jpg`, `real-34.jpg`, `real-teardown.jpg`) and measure real proportions (aspect ratios, wall thickness, port/fastener layout, internal parts).
2. **Step 2 — Convert Image → 2D Isometric Cutaway Design:**
   - Rebuild the object in clean **isometric 3/4 perspective** (parallel lines, 3-tone directional shaded forms, crisp `#16171B` ink outlines, zero brand logos) as multi-layer SVG/React components or layered transparent PNG/WebP assets:
     - `Base_Cutaway` / `Shell_Back` (interior housing & cross-section with solid wall thickness)
     - `Shell_Front` (removable front casing for smooth in-place cutaway reveal)
     - Individual animatable internal parts (`Impeller`, `Magnet`, `Gear`, `Bimetal`, `Roller`, `Valve`, etc.) + animated marching-dashes flow paths (electric current `#E5484D`, water `#3E63DD`) driven by `useCurrentFrame()` and coupled 1:1 to `<TelemetryBar />` numbers.
   - Apply `kitabedah` semantic colors only (MCB light-grey base `#D6D8D6` / `#C8C9C6` contrasting cleanly against `#FBFCFA` + `#E5484D` heat/electric, `#F2461C` overheat, `#3E63DD` magnet/water, `#30A46C` safe/warm, `#FFD93B` active part).
3. **Step 3 — 4× Zoom Joint QA:**
   - Inspect every joint, shaft, wall edge, and overlap at **4× zoom** before rendering — zero floating parts, zero broken seams, zero logo marks.
