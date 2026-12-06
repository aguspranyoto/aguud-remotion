# Reference: `explainer-3d` — 100% kitabedah.id Image-to-3D Cutaway Style

This document defines the `explainer-3d` video type in `aguud-remotion`.
It uses the **exact `kitabedah.id` visual grammar** (`references/explainer/reference.md` + `src/kits/explainer/`), powered by **Image-to-3D + Blender cutaway `.glb` models** rendered inside `<BlenderScene3D />` + `<BlenderModel />`, while preserving this repo's **`<CaptionBar />`** and **`<Watermark />`**.

---

## 1. Format & Pacing

| Property | Spec |
| --- | --- |
| **Canvas** | Vertical 9:16 (`1080 × 1920`, 30 fps) or Landscape 16:9 (`1920 × 1080`, 30 fps) |
| **Target Length** | **35–45 s** (≈ 95–130 words, ~10 tight beats; every scene ≤ 5 s / 150 frames per `flow.md`) |
| **Language** | Casual Indonesian, 1-breath explanations, zero filler |
| **2D HUD Kit** | `src/kits/explainer/` (`KitabedahStage`, `KitabedahHeader`, `KitabedahHud`, `TelemetryBar`, `PartTag`, `ImpactStamp`, `MicroDataCard`, `CompactChecklistCard`) |
| **3D Kit** | `src/kits/blender/` (`BlenderScene3D`, `BlenderModel`, `BlenderClip`) |
| **Preserved Core** | `<VideoShell />` with `<CaptionBar />` + `<Watermark />` + `<SfxTrack />` (unchanged) |

---

## 2. Image-to-3D Model Pipeline (Wajib agar Kualitas Model Realistis)

Never build complex real-world housings from crude primitive boxes when a real product silhouette is needed. Follow this 4-step **Image → 3D Model → Cutaway `.glb`** pipeline:

### Step 1 — Foto Produk Asli / Clean Studio Reference Image
- Collect real product photo(s) (front, 3/4 isometric, and internal diagram/teardown photo) to lock real proportions and internal parts.
- If the photo has clutter or brand logos, generate a clean, logo-free studio product reference image (using `image-generator` or Blender MCP `generate_image`) on a plain neutral background from a crisp 3/4 angle.
- Save the reference image to `public/videos/<slug>-explainer-3d/refs/product-ref.png`.

### Step 2 — Ubah Gambar Jadi 3D Model (`generate_3d(image=...)`)
- Call Blender MCP **`generate_3d`** passing the absolute path of the reference image:
  ```text
  generate_3d(image="/abs/path/to/product-ref.png", name="<HeroObject>", provider="auto")
  ```
  *(Supports Tripo, Hunyuan3D, Hyper3D, Meshy via Blender MCP.)*
- Use Image-to-3D for the **outer body / complex organic or molded housings** (water meter body, rice cooker shell, scooter CVT casing, pressure cooker pot, prepaid meter enclosure) so proportions and silhouettes match the real object.
- For **precision moving internal mechanisms** (impellers, gears, magnetic couplings, rollers, V-belts, bimetal strips, solenoid coils, valves, PCBs), model them cleanly in Blender (`execute_blender_code`) or `forma-3d` measured directly against the Image-to-3D shell's bounding box so every shaft, gear tooth, and wall fits tightly.

### Step 3 — Clean Cutaway, Part Naming, Semantic Coloring & 4× Joint Inspection
Inside Blender (`execute_blender_code` + `look`):
1. **In-place cutaway:** Separate the outer shell into `Shell_Back` (or `Body_Cutaway`) and `Shell_Front` (removable cutaway cap) using clean Boolean slices with solid wall thickness — never paper-thin open faces.
2. **Name every animatable part** in the Outliner (`Shell_Front`, `Shell_Back`, `Impeller`, `Magnet_Lower`, `Magnet_Upper`, `Gear_Train`, `Active_Part`) and set each rotating part's Origin to its exact rotational axis.
3. **Apply `kitabedah` semantic colors** (neutral matte/semi-matte base materials + `#E5484D` heat/electric, `#F2461C` overheat, `#3E63DD` magnet/water, `#30A46C` safe/warm, `#FFD93B` active highlighted part). Remove all brand logos.
4. **4× Zoom Joint Check:** Inspect every connection/seam in Blender with `look` at close range before exporting — zero floating parts, zero clipping, zero z-fighting.
5. **Export `.glb`:** Export `glTF Binary (.glb)` (`+Y Up: ON`, `Apply Modifiers: ON`) to `public/videos/<slug>-explainer-3d/models/<model>.glb`.

### Step 4 — Frame-Accurate Remotion Rendering (`<BlenderScene3D />` + `<BlenderModel />`)
- Render `<BlenderScene3D>` inside `<KitabedahStage hud={...}>` so `#FBFCFA` studio white sits behind the transparent 3D canvas and the top soft gradient fade keeps `KitabedahHeader` + `TelemetryBar` razor-sharp.
- **Studio Lighting (built into `<BlenderScene3D />`):** Pure neutral white studio rig (`#FFFFFF` / `#FBFCFA` / `#D8DCE2`), `NoToneMapping`, `SRGBColorSpace` — zero warm beige tint, zero plastic glare.
- **Isometric Camera:** Default low-FOV lens (`fov={28}` portrait / `22` landscape) gives the clean parallel isometric feel of `kitabedah.id`.
- **Technical Ink Outlines (`kitabedahLook={true}`, default):** Normalizes materials to clean semi-matte (`roughness=0.88`, `metalness=0.05`) and adds crisp `#16171B` crease lines (`opacity=0.44`).
- **Physics-Coupled Animation & Semantic Highlighting:**
  - Drive every camera move (`cameraPosition`, `cameraLookAt`), cutaway peel (`parts.Shell_Front.opacity` / `positionOffset`), spinning/moving internal part (`rotationOffset`, `positionOffset`), and active part highlight (`parts.Impeller.highlightColor = "#FFD93B"`) strictly from `useCurrentFrame()` / `interpolate()` / `spring()`.
  - Compute `<TelemetryBar />` numbers and sparkline points from the **exact same state variable** as the 3D motion so visuals and numbers stay 100% locked together.

---

## 3. Palette, Typography, Layout & Overlays

100% identical to `references/explainer/reference.md` §§2–4:
- Canvas: `#FBFCFA` (zero grain, zero vignette)
- Fonts: `Inter` (headlines, tags, stamps) + `JetBrains Mono` (tabular telemetry, sparkline, status pills)
- HUD: `<KitabedahHud>` → `<KitabedahHeader>` + `<TelemetryBar>`
- Overlays: `<PartTag>`, `<ImpactStamp>`, `<MicroDataCard>`, `<CompactChecklistCard>`
- Core (kept untouched): `<CaptionBar />` + `<Watermark />` via `<VideoShell />`
