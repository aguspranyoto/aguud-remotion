# Reference: `explainer` — 100% kitabedah.id Isometric Cutaway Style

This document is the single source of truth for the `explainer` video type in `aguud-remotion`.
It replicates the **`kitabedah.id`** visual grammar 100% (verified against the 6 reference films in `kitabedah/videos/` and contact sheets in `kitabedah/frames/`), while preserving this repo's **`<CaptionBar />`** and **`<Watermark />`** via `<VideoShell />`.

---

## 1. Format & Pacing

| Property | Spec |
| --- | --- |
| **Canvas** | Vertical 9:16 (`1080 × 1920`, 30 fps) or Landscape 16:9 (`1920 × 1080`, 30 fps) |
| **Target Length** | **35–45 s** (≈ 95–130 words, ~10 tight beats, zero dead air; every scene ≤ 5 s / 150 frames per `flow.md`) |
| **Language** | Casual Indonesian ("nggak", "kayak", "muter", "nempel", "jeglek"). Explain every technical term in one breath. |
| **Audio / Caption / Watermark** | Two-stage Colab VoxCPM2 VO + `flow.md` `<CaptionBar />` + `<Watermark />` + `<SfxTrack />` |
| **Visual Reference** | `kitabedah/summary.md`, `kitabedah/videos/*.mp4`, `kitabedah/frames/*-sheet.png` |

---

## 2. Exact Palette (`src/kits/explainer/palette.ts`)

Colors are **strictly semantic, never decorative**. Base objects stay neutral (studio white, brushed aluminium, muted steel/brass) so the active mechanism pops immediately.

| Role | Hex | Meaning / Usage |
| --- | --- | --- |
| **Studio Canvas** | `#FBFCFA` | Pure bright off-white studio backdrop. **NO cream/beige tint, NO paper grain, NO vignette.** |
| **Floating Card** | `#FFFFFF` | Clean micro-cards (`MicroDataCard`) with subtle `#E8E8E3` border & soft shadow |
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

## 3. Typography (`src/core/fonts.ts`)

Only **two** font families:
1. **`Inter`** (`INTER`, weights 500–900) — Headlines, `PartTag`, `ImpactStamp`, card body.
   - **Headline (`<KitabedahHeader />`):** Left-aligned, **sentence case**, max 2 lines, `56 px` (9:16) / `46 px` (16:9), weight `800`, tracking `-0.025em`. Key phrase highlighted in `#E5484D`. **NO uppercase eyebrow. NO orange `ILUSTRASI` badge.**
2. **`JetBrains Mono`** (`JETBRAINS_MONO`, weights 500–800, `tabular-nums`) — Live telemetry readout (`66 px`), units (`26 px`), sparkline threshold labels (`14 px`), `StatusPill` uppercase text, sub-readouts (`20 km/h`, `1250 W`, `MENIT 33`), code strips.

---

## 4. Frame Blocking (9:16 — `1080 × 1920`)

1. **Top HUD (`y = 108 → 370`, inside `<KitabedahHud />`):**
   - `<KitabedahHeader />` (1–2 lines)
   - `<TelemetryBar />` directly underneath: **Left** live tabular counter + unit, **Center** optional real-time sparkline with dotted threshold lines, **Right** semantic `StatusPill` + optional sub-readout/ratio pill.
   - Backed by `<KitabedahStage />`'s soft vertical `#FBFCFA → transparent` gradient fade (`440 px`) so the HUD stays 100% crisp over zoomed cutaways.
2. **Full-Bleed Isometric Cutaway Stage (`y = 360 → 1920`):**
   - Layered cutaway renders (exported from our Image-to-3D / Blender pipeline) or crisp isometric vector/canvas assemblies with smooth camera push-in, pan, and in-place cutaway reveal.
   - **Physics-coupled numbers:** Telemetry values are computed from the exact same state variable driving part motion.
3. **In-Scene Overlays (synced to spoken words):**
   - `<PartTag />` — compact dark `#2B2B30` (or blue/yellow) pill with `→`/`←` arrow placed right next to the part. **NO long leader-line yellow boxes.**
   - `<ImpactStamp />` — tilted thick-outline comic stamp (`NGEEENG!`, `GIGIT!`, `JEGLEK!`, `TANPA INTERNET`, `LEWAT BATAS!`, `PSSST!`) paired with micro `shakePx` on `<KitabedahStage />` and SFX.
   - `<MicroDataCard />` / `<CompactChecklistCard />` — used **only** for abstract data that cannot be drawn on the object itself (e.g., `1 m³ = 1.000 liter` conversion, token decryption readout, or 3-item safety checklist).
4. **Preserved Repo Core (always on top via `<VideoShell />`):**
   - `<CaptionBar />` (`y ≈ 1595–1685`) — kept 100% unchanged.
   - `<Watermark />` (bottom-left `@aguud` + bottom-right logo) — kept 100% unchanged.

---

## 5. High-Quality Cutaway Asset Creation (Image-to-3D First)

To match `kitabedah.id`'s solid, proportioned, non-AI-slop look:
1. **Start from real product photos** (no brand logos) to measure real proportions and internal layout.
2. **Convert image → 3D model** via **Blender MCP `generate_3d(image=<path_or_url>)`** (see `flow.md` & `references/explainer-3d/reference.md`) or build precision mechanical internals in Blender / `forma-3d`, slice a clean cutaway, apply `kitabedah` semantic colors + crisp `#16171B` outlines, and inspect every joint at **4× zoom**.
3. Render clean orthographic/isometric PNG/WebP layers (base cutaway + removable front shell + animated internal parts) with transparent background for 2D `explainer` compositing, or load the `.glb` directly in `explainer-3d`.
