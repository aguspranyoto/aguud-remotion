# Reference: `explainer-3d` — 100% kitabedah.id Photo-Measured `forma-3d` Cutaway Style

This document defines the `explainer-3d` video type in `aguud-remotion`.
It uses the **exact `kitabedah.id` visual grammar** (`types/explainer/reference.md` + `src/kits/explainer/`), powered by **Photo-Measured `forma-3d` `.glb` cutaway models** rendered inside `<BlenderScene3D />` + `<BlenderModel />`, while preserving this repo's **`<CaptionBar />`** and **`<Watermark />`**.

---

## 1. Format & Pacing

| Property | Spec |
| --- | --- |
| **Canvas** | Vertical 9:16 (`1080 × 1920`, 30 fps) or Landscape 16:9 (`1920 × 1080`, 30 fps) |
| **Target Length** | **Portrait: 45–120 s** (≈ 95–130 words, ~10 tight beats; every scene ≤ 5 s / 150 frames per `flow.md`). **Landscape: 8–10 menit**. |
| **Language** | Casual Indonesian, 1-breath explanations, zero filler |
| **2D HUD Kit** | `src/kits/explainer/` (`KitabedahStage`, `KitabedahHeader`, `KitabedahHud`, `TelemetryBar`, `PartTag`, `ImpactStamp`, `MicroDataCard`, `CompactChecklistCard`) |
| **3D Kit** | `forma-3d` (`.forma` → `.glb`) + `src/kits/blender/` (`BlenderScene3D`, `BlenderModel`, `BlenderClip`) |
| **Preserved Core** | `<VideoShell />` with `<CaptionBar />` + `<Watermark />` + `<SfxTrack />` (unchanged) |

---

## 2. Stage Categories (`object` / `indoor` / `outdoor` / `how-to`)
 
Always pick one category before designing the storyboard or `.forma` model, and follow both this core `reference.md` and the chosen `categories/<category>.md`:
 
| Category | Scale & Lens | Stage Base | Examples | Spec |
| --- | --- | --- | --- | --- |
| **`object`** | cm – 1 m (`fov={28}`) | Isolated floating product cutaway on `#FBFCFA` | Rice cooker, tumbler, power bank, meteran token | [categories/object.md](categories/object.md) |
| **`indoor`** | 1:1 real room (`fov={48}`–`52`) | Full enclosed room (4 walls + floor + ceiling), camera **inside** full-bleed | Kipas angin, AC indoor–outdoor, lift, airbag/seatbelt | [categories/indoor.md](categories/indoor.md) |
| **`outdoor`** | 1:1 real site (`fov={48}`–`52`) | Continuous terrain + real-scale houses/road/poles/trees, eye-level full-bleed | Bikin kolam renang, sumur bor/drainase, e-Toll, jalan raya | [categories/outdoor.md](categories/outdoor.md) |
| **`how-to`** | 1:1 real site (`fov={48}`–`52`) | DIY build cutaway on full-bleed yard/site (default) or indoor room; step-by-step construction ending in a working system | Cara bikin biogas sendiri di halaman rumah, komposter, sumur bor sederhana, lampu tenaga surya sederhana | [categories/how-to.md](categories/how-to.md) |

---

## 3. Photo-to-3D Model Pipeline (`forma-3d`, Wajib agar Kualitas Model Realistis)

Never build complex real-world housings from rough guesswork. Follow this 4-step **Search Real Product Image → Measure → `forma-3d` Cutaway `.glb`** pipeline:

### Step 1 — Search Foto Produk Asli & Ukur Proporsi (WAJIB)
- Search real product photos (front view, side view, 3/4 isometric view, and internal teardown/diagram photos) via `search_web`, browser, or Magnific MCP (`mcp__magnific__stock_search` → `stock_download`) to lock exact real-world proportions and internal part layout.
- Save downloaded reference photos to `public/videos/<slug>-explainer-3d/refs/` (`real-front.jpg`, `real-34.jpg`, `real-teardown.jpg`).
- Measure exact ratios (height:width:depth, wall thickness, bezel depth, port diameters, shaft/gear placement) directly from the photos before writing a single line of `.forma`.

### Step 2 — Ubah Foto Referensi Jadi Model 3D (`forma-3d` + `forma-cad-pro` + `anatomy` + `anatomy-reveal`)
- Write declarative `Forma-Pipe` source in `src/videos/<slug>-explainer-3d/<model>.forma` following **`forma`** + **`forma-cad-pro`** + **`anatomy`** craft rules:
  - **3-Tier CAD Detail (Macro / Meso / Micro):** beveled multi-shell housings with solid wall thickness, gaskets, recessed bezels, fasteners via `inst()`, precision gears/impellers/coils/valves, threads/knurls, PCB SMD parts, and `bezier`+`tube` wires.
  - **In-place cutaway:** Split the outer housing into `Shell_Back` (cutaway body) and `Shell_Front` (removable cutaway cap) so `Shell_Front` can slide/fade away cleanly in Remotion.
  - **Named animatable parts:** Name every moving component cleanly (`Shell_Front`, `Shell_Back`, `Impeller`, `Magnet_Lower`, `Magnet_Upper`, `Gear_Train`, `Active_Part`) with origins aligned to rotational/sliding/explode axes so **Anatomy Reveal** staggered teardowns work cleanly.
  - **Anatomy Light-Theme Material Palette (MANDATORY untuk object utama di `.forma` — mengikuti `src/kits/anatomy/iso.css` & `src/videos/test-tumbler-object-3d/TumblerAnatomy.tsx`):**
    - Outer brushed steel / main housing (`Shell_Front`, `Shell_Back`): `(0.89, 0.91, 0.93)` (`#E4E7EC`) — solid & crisp against `#FBFCFA`.
    - Inner steel / recessed chassis (`Inner_Wall`, `Base_Cap_Steel`, `Neck_Thread_Collar`): `(0.84, 0.85, 0.87)` (`#D6D9DF`) — clean depth separation inside cutaways.
    - Burnished copper / thermal shield / coils: `(0.90, 0.60, 0.38)` (`#E59862`).
    - Water / coolant / magnet: `(0.24, 0.39, 0.87)` (`#3E63DD`).
    - Frosted glass / ice: `(0.88, 0.95, 0.99)` (`#E0F1FD`).
    - Matte charcoal rubber / lid / grip / dark trim: `(0.22, 0.23, 0.27)` (`#373B44`) / `(0.17, 0.18, 0.21)` (`#2B2E35`).
    - Silicone gasket / PCB / safe active: `(0.19, 0.64, 0.42)` (`#30A46C`).
    - Recessed cavity / vacuum tint: `(0.93, 0.94, 0.96)` (`#ECEFF5`).
    - Semantic highlights: `#E5484D` heat/electric, `#F2461C` overheat, `#3E63DD` magnet/water/signal, `#30A46C` safe/warm, `#FFD93B` active part. Zero brand logos.

### Step 3 — Export `.glb`, `--critique` & 4× Zoom Joint QA
- Compile & export all named parts into a single Y-up `.glb` + high-res 4-view preview inside `out/<slug>-explainer-3d/qa/`:
  ```bash
  npx forma-3d eval --strict --critique --scene --out public/videos/<slug>-explainer-3d/models/<model>.glb --render out/<slug>-explainer-3d/qa/<model>-preview.png --size 1024 < src/videos/<slug>-explainer-3d/<model>.forma
  ```
- Inspect `out/<slug>-explainer-3d/qa/<model>-preview.png` and verify every joint/seam at **4× zoom** — zero floating parts, zero clipping, zero z-fighting, and proportions must match the real product photos in `refs/`.
- **Shared Reusable Models (`src/models/` → `public/models/`):** Always save any reusable `.forma` model (and its compiled `.glb`) to the shared models folder (`src/models/<name>.forma` → `public/models/<name>.glb`), such as `house1`, `tree1`, `chair1`, `desk1`. When saving a model type for the first time, append suffix `1` (e.g., `chair1`); if a model of that type already exists, increment the number (`chair2`, `chair3`, etc.).
- *(Optional Blender fallback only for organic sculpting or custom UV painting that `forma-3d` cannot express; still export `+Y Up` `.glb` into `models/`.)*

### Step 4 — Frame-Accurate Remotion Rendering (`<BlenderScene3D />` + `<BlenderModel />`)
- Render `<BlenderScene3D>` inside `<KitabedahStage hud={...}>` so `#FBFCFA` studio white sits behind the transparent 3D canvas and the top soft gradient fade keeps `KitabedahHeader` + `TelemetryBar` razor-sharp.
- **Single Persistent 3D Stage (WAJIB untuk performa & transisi kamera mulus):** Pass **satu** `<BlenderScene3D>` ke `<VideoShell persistentStage={...} />` (drive kamera & `parts` dari global `frame`) agar Chromium tidak membuat ulang WebGL context di tiap scene — memangkas waktu render 2–3× dan memungkinkan zoom/pan mulus lintas-beat.
- **3-Tone Directional Studio Lighting (built into `<BlenderScene3D />`):** Balanced studio rig (`ambientLight 0.95`, `hemisphereLight 0.72`, key `directionalLight 1.55`, cool fill `directionalLight 0.38`), `NoToneMapping`, `SRGBColorSpace` — gives crisp 3-tone depth separation while keeping MCB light-grey casings (`#D6D8D6` / `#C8C9C6`) cleanly separated from `#FBFCFA` and PCB greens vibrant (`#38A369`).
- **Isometric Camera:** Default low-FOV lens (`fov={28}` portrait / `22` landscape) gives the clean parallel isometric feel of `kitabedah.id`.
- **Technical Ink Outlines (`kitabedahLook={true}`, default):** Normalizes materials to clean semi-matte (`roughness=0.88`, `metalness=0.05`) and adds crisp `#16171B` crease lines (`24°`, `opacity=0.68`).
- **Anatomy Reveal Choreography & Remotion Interactivity:**
  - Choreograph continuous eased 3D camera beats (`Easing.bezier` / `Easing.spring`) — establish orbit → monotonic cutaway peel → whip-zoom macro → staggered vertical/radial exploded teardown across all named CAD parts → implode hero settle.
  - Wrap HUD/callouts in `<Interactive.Div name="...">` with inline `interpolate()` calls (`opacity`, `scale` with `output: "perceptual-scale"`, `translate`) and keep `<Composition>` metadata inline in `src/Root.tsx`.
- **Physics-Coupled Animation, Blended Highlighting & 3D Flow:**
  - Drive camera (`cameraPosition`, `cameraLookAt`), cutaway peel (`parts.Shell_Front.opacity` / `positionOffset`), moving parts (`rotationOffset`, `positionOffset`), and blended semantic highlights (`parts.Impeller.highlightColor = "#FFD93B"`, 52% lerp + subtle emissive so 3D shading stays intact) strictly from `useCurrentFrame()`.
  - Use `<FlowPath3D points={[...]} color="#E5484D" />` for animated marching-dashes electrical current, fluid flow, or optical rays.
  - Pin `<PartTag />` callouts to 3D parts via `projectWorldToScreen(...)` (pass `instant` on frame-0 thumbnails), and use `<InspectorCard />` for floating internal-state modals.
  - Use `<KitabedahStage dimOpacity={...} />` for full-frame darkroom blackout beats (no top-fade washout).
  - **No-blink cutaway peel:** Saat scene membuka/mencopot casing (`Shell_Front`, `Display_Glass`, `Bus_Front`), langsung tampilkan casing dalam kondisi **transparan sejak frame 0** (mis. `opacity` monotonik `0.22 → 0.0`, **tanpa** mulai dari `1.0` solid dan **tanpa** spring overshoot) agar casing tidak pernah berkedip dari transparan ke warna awal/solid.
  - Compute `<TelemetryBar />` numbers and sparkline points from the **exact same state variable** as the 3D motion so visuals and numbers stay 100% locked together.

---

## 4. Palette, Typography, Layout & Hard Composition Rules

100% identical to `types/explainer/reference.md` §§3–5, plus strict 3D framing rules:
- Canvas: `#FBFCFA` (zero grain, zero vignette)
- Fonts: `Inter` (headlines, tags, stamps) + `JetBrains Mono` (tabular telemetry, sparkline, status pills)
- HUD: `<KitabedahHud>` → `<KitabedahHeader>` (supports explicit `\n` breaks) + `<TelemetryBar>` backed by `<KitabedahStage>` crisp top fade (`430 px` tall on 9:16 / `280 px` on 16:9; solid `#FBFCFA` from `0% → 68%`, easing via `0.42` alpha at `86%` to `0` at `100%`) so the HUD stays legible without washing out cards/stamps at `y ≈ 410–530`. Use `dimOpacity` on `<KitabedahStage>` for darkroom blackout beats.
- **Empty-space overlay rule:** Always place `<PartTag>`, `<ImpactStamp>`, `<InspectorCard>`, `<MicroDataCard>`, and `<CompactChecklistCard>` in **empty negative space** — NEVER cover or overlap the 3D main hero object.
- **Hero framing & CaptionBar safe zone:** Keep the 3D main object cleanly **above `<CaptionBar />`** (`y ≈ 440–1520` on 9:16; **NEVER move `<CaptionBar />`**). Pull the 3D camera back enough so the object is never over-zoomed or cropped into the HUD / caption bar.
- **NO fake moving 3D signal rings:** **Never ever** render floating/moving concentric rings or torus circles pretending to be radio/wireless signals in `explainer-3d`. Communicate signal flow strictly through clean physical hardware, semantic `highlightColor`, and HUD telemetry.
- Core (kept untouched): `<CaptionBar />` + `<Watermark />` via `<VideoShell />`
