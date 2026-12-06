# Reference: `explainer-3d` — Blender `.glb` + Remotion educational explainer short

This file describes the visual, 3D, and technical material for the `explainer-3d` video type. It keeps the **exact editorial identity** of `references/explainer/reference.md` (warm cream paper palette, Inter Tight typography, top-left headlines, info cards, yellow callouts, gauges, checklists, Indonesian casual voice, and ending), while modeling & texturing the **3D hero object and internal cutaway assemblies in Blender**, exporting to **`.glb`**, and animating camera + per-part motion frame-by-frame inside **`aguud-remotion`** using `<BlenderScene3D />` and `<BlenderModel />`.

---

## 1. What this format is

|          |                                                                                                                                      |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Format   | Vertical 9:16, 1080 × 1920 px. **Deliverable can be 16:9, 1920 × 1080**                                                              |
| Length   | ≈ 55–110 s at 30 fps (every scene ≤ 5 s per `flow.md`)                                                                               |
| Language | Indonesian, casual Jakarta speech ("nggak", "kayak", "bikin", "pakai")                                                               |
| Genre    | Educational short-form "how it works" explainer reel with 3D Blender product/diagram cutaways and crisp 2D HUD overlays              |
| Method   | **Blender `.glb` models** rendered inside `@remotion/three` (`<BlenderScene3D />` + `<BlenderModel />`) + **2D React HUD** on top   |
| Audio    | Two-stage Colab VoxCPM2 VO + `parseWhisperLines()` `<CaptionBar />` + `<SfxTrack />`                                                 |
| Ending   | No logo (other than `flow.md` watermark), no CTA, no handle. Ends on `"selamat! kamu sudah tahu {video title}"` with energy after `!` |

---

## 2. Blender `.glb` → Remotion Architecture

Every `explainer-3d` video uses the shared Blender kit in `src/kits/blender/`:

1. **Modeling & Texturing in Blender:**
   - Model the hero object and its internal parts (coils, fans, valves, pistons, housings) in Blender with clean bevels and Principled BSDF materials matching the editorial palette below.
   - **Name every animatable part clearly in the Outliner** (e.g. `Front_Cover`, `Back_Housing`, `Fan_Rotor`, `Copper_Coil`, `Status_LED`) and set each rotating/sliding part's **Origin** to its pivot point before exporting.
   - **Export settings (glTF 2.0 `.glb`):**
     - Format: `glTF Binary (.glb)`
     - Include: `Selected Objects` (or scene collection), `Apply Modifiers: ON`
     - Transform: `+Y Up: ON`
     - Data → Materials: `Export` (bake procedural shaders to textures if needed)
     - Animation: optional — export NLA/keyframe clips if you want to scrub them via `clipName` + `clipTimeSec`
   - Save `.glb` files into `public/videos/<slug>-explainer-3d/models/`.

2. **Frame-accurate Animation in Remotion (`<BlenderScene3D />` + `<BlenderModel />`):**
   - Place `<BlenderScene3D cameraPosition={...} cameraLookAt={...}>` inside `<PaperStage>` so the warm cream paper backdrop & grain show cleanly behind the 3D model.
   - Load the `.glb` via `<BlenderModel src="videos/<slug>-explainer-3d/models/hero.glb" parts={{ ... }} />`.
   - Drive **every** camera move (`cameraPosition`, `cameraLookAt`), cutaway slide/fade (`parts.Front_Cover.positionOffset`, `parts.Front_Cover.opacity`), spinning part (`parts.Fan_Rotor.rotationOffset`), and optional embedded glTF clip (`clipTimeSec`) purely from `useCurrentFrame()` / `interpolate()` / `spring()`. Never use `THREE.Clock` or `Date.now()`.
   - Layer 2D HUD components (`ExplainerHeader`, `InfoCard`, `GaugeCard`, `ChecklistCard`, `CalloutLabel`, `SpeechBubble`) on top inside `<PaperStage>`, wrapped by `<VideoShell />` (Thumbnail frame 0, VO at frame 1, `<CaptionBar />`, `<SfxTrack />`, `<Watermark />`).

3. **No humans or animals:** Follow `flow.md` Visual rules (no coded or 3D-modeled people, hands, faces, pets, or creatures).

---

## 3. Palette (identical to `explainer`)

| Role                     | Hex                                                      | Blender / HUD usage                                                            |
| ------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Paper / backdrop         | `#F0E6DD` (top `#F6EDE3`)                                | `<PaperStage>` warm cream backdrop behind transparent `<BlenderScene3D>`       |
| Ink (headline, outline)  | `#1E1E1E` / `#2A2A26`                                    | 2D headlines, card borders, automatic `#2A2A26` edge creases on `.glb` meshes  |
| Accent red-orange        | `#E0483B`                                                | Emphasised headline words, heat/pressure glow, valves, gaskets, warning badges |
| Highlight yellow         | `#F4D44C`                                                | Callout pills, checkboxes, active caption chip                                 |
| Cool blue                | `#2F8DC7`                                                | Water/cold flow, info cards, blue badges                                       |
| Ice light blue           | `#8AD6F2` / `#A6BFD1`                                    | Cold air streams, frosted fins, vapour accents                                 |
| Wall grey-blue           | `#E4E2DC` / `#CCD1D0`                                    | Room walls / neutral architectural surfaces                                    |
| Card white               | `#FDFBF7`                                                | Floating 2D info cards, gauges, checklists, speech bubbles, appliance shells   |
| Wood                     | `#CBAA7F` / `#B9935F`                                    | Floor planks, desk/counter tabletops                                           |
| Copper                   | `#D68F5B`                                                | Pipes, coils, windings, heat exchangers                                        |
| Brushed steel / dark     | `#9FA7A8` / `#4B5253`                                    | Appliance bodies, compressors, housings, fasteners                             |
| Orange "ILUSTRASI" badge | `#BF650B`                                                | Right-aligned pill badge on eyebrow line                                       |

---

## 4. Typography & 2D HUD components (identical to `explainer`)

Keep every 2D HUD rule from `references/explainer/reference.md` §§3–5 and `flow.md` unchanged:

- **Font:** `Inter Tight` (loaded via `src/core/fonts.ts`).
- **Headline & Eyebrow:** `<ExplainerHeader />` top-left (58–62 px weight 800, key phrase `#E0483B`, eyebrow uppercase `+16%` tracking, right-aligned pill badge).
- **Recurring 2D HUD components (`src/kits/explainer/`):** `<InfoCard />`, `<GaugeCard />`, `<BarComparisonCard />`, `<ChecklistCard />`, `<CalloutLabel />`, `<SpeechBubble />`.
- **Caption bar & Watermark:** Enforced automatically by `<VideoShell />`.

---

## 5. 3D Visual Language — Matte Editorial Look & Cutaways

- **Matte editorial lighting (built into `<BlenderScene3D />`):**
  - `THREE.NoToneMapping` + `THREE.SRGBColorSpace` with soft ambient (`#FFFBF5`), hemisphere (`#FAF6F0` / `#CFC2B2`), and diffuse directional key light (`#FFF8EE`) — zero harsh specular lamp glare.
  - `<BlenderModel matteEditorial />` (enabled by default) normalizes opaque materials (`roughness = 1`, `metalness = 0`, `envMapIntensity = 0`) and adds subtle `#2A2A26` `EdgesGeometry` crease lines so Blender exports blend seamlessly with the flat editorial HUD. Set `matteEditorial={false}` if a specific `.glb` needs metallic/glossy PBR shading.
- **Cutaway convention (3D):**
  - Split the hero shell in Blender into `Back_Housing` + `Front_Cover` (and internal parts like `Copper_Coil`, `Fan_Rotor`).
  - Animate `parts={{ Front_Cover: { positionOffset: [0, 0, slideZ], opacity: 1 - cutaway } }}` so the front casing smoothly slides/fades away in-place while the camera gently dollies closer to reveal the internals.

---

## 6. Camera, Pacing & Scene Continuity

- **FOV:** Defaults automatically inside `<BlenderScene3D />` to `50°` for 9:16 portrait and `34°` for 16:9 landscape.
- **Frame blocking (9:16, 1080 × 1920):**
  - Top `0 → 260 px`: `<ExplainerHeader />`
  - Upper-mid `275 → 520 px`: optional `<InfoCard />` / `<GaugeCard />` / `<ChecklistCard />`
  - Center-lower stage `540 → 1520 px`: Blender `.glb` hero / cutaway
  - Bottom `1595 → 1685 px`: `<CaptionBar />`; `1685 → 1920 px` clear except `<Watermark />`
- **Continuous one-way camera moves:** Every scene has a gentle dolly-in, pull-back, or slow 8°–18° orbit driven by `interpolate(frame, [0, duration], ...)` — never static, never reversing mid-shot.
- **Scene length:** Strictly ≤ 5 s (`150` frames at 30 fps) per scene (`flow.md`).

---

## 7. Voice-over & Sound

- Voice-over follows `flow.md` (two-stage Colab VoxCPM2 workflow; AI stops after `script.txt` in Stage 1, resumes in Stage 2).
- Word timings parsed via `parseWhisperLines()` (`src/core/whisper.ts`); SFX cues placed via `sfxCues` in `<VideoShell />`.
