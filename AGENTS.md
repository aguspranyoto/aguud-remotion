# Video Generation Rules

Every time you generate, design, or edit a video or Remotion composition in this workspace, you MUST read and apply the relevant skills below before writing code:

1. **Remotion (`remotion-dev/skills`)**
   - Always start by reading `/Users/aguud/.gemini/config/skills/remotion-best-practices/SKILL.md`.
   - Load the specialized Remotion skills relevant to the task:
     - `/Users/aguud/.gemini/config/skills/remotion-markup/SKILL.md` (compositions, animations, layout, typography, media, audio, fonts, timing)
     - `/Users/aguud/.gemini/config/skills/remotion-create/SKILL.md` (creating new compositions/projects)
     - `/Users/aguud/.gemini/config/skills/remotion-elements/SKILL.md` (reusable Elements components)
     - `/Users/aguud/.gemini/config/skills/remotion-captions/SKILL.md` (captions and subtitles)
     - `/Users/aguud/.gemini/config/skills/remotion-maps/SKILL.md` (map animations)
     - `/Users/aguud/.gemini/config/skills/remotion-multimedia/SKILL.md` (Mediabunny / multimedia)
     - `/Users/aguud/.gemini/config/skills/remotion-interactivity/SKILL.md` (editable Studio layers/timing/styles)
     - `/Users/aguud/.gemini/config/skills/remotion-render/SKILL.md` (rendering/exporting)
     - `/Users/aguud/.gemini/config/skills/remotion-studio/SKILL.md` (previewing in Studio)

2. **Anatomy (`wheresryan22/anatomy`)**
   - Read `/Users/aguud/.gemini/config/skills/anatomy/SKILL.md` whenever illustrating technical concepts, systems, algorithms, or mechanisms as crafted isometric physical objects or interactive diagrams.

3. **Anatomy Reveal (`annnguyentt/anatomy-reveal-skill`)**
   - Read `/Users/aguud/.gemini/config/skills/anatomy-reveal/SKILL.md` whenever creating exploded views, teardowns, dissections, or product-reveal motion videos of physical objects.

4. **Hairline (`lucasmarkes/hairline`)**
   - Read `/Users/aguud/.gemini/config/skills/hairline-create/SKILL.md` when creating new isometric hairline line-art figures.
   - Read `/Users/aguud/.gemini/config/skills/hairline-adopt/SKILL.md` when adapting an existing SVG (icon, logo, or illustration) into an isometric hairline figure.
   - Use the installed `@lucasmarkes/hairline` package (`@lucasmarkes/hairline/react` or `@lucasmarkes/hairline`) when incorporating any of the 33 built-in isometric line figures into Remotion compositions.

---

## Type-to-Skill Mapping & `.forma` Anatomy Rule

1. **`explainer` (2D)**
   - Use `src/kits/anatomy/` (**Anatomy** + **Anatomy Reveal** isometric 4-tone SVG) + `@lucasmarkes/hairline` + **Remotion** (`remotion-markup`, `remotion-interactivity`).

2. **`explainer-3d` (3D `.forma`)**
   - Always combine **`forma` + `forma-cad-pro`** with **Anatomy**, **Anatomy Reveal**, and **Remotion Interactivity**:
     - **Anatomy Craft & Decomposition:** Decompose every hero object into named, realistic sub-assemblies (grip pads, base caps, gaskets, fasteners, threads, knurls, inner chambers) so every part can animate and explode cleanly.
     - **Anatomy Light-Theme Material Palette (MANDATORY for `.forma` main objects — matches `src/kits/anatomy/iso.css` & `src/videos/test-tumbler-object-3d/TumblerAnatomy.tsx`):**
       - Outer brushed steel / main housing: `#E4E7EC` → sRGB `(0.89, 0.91, 0.93)`
       - Inner steel / recessed chassis: `#D6D9DF` → sRGB `(0.84, 0.85, 0.87)`
       - Burnished copper / thermal shield: `#E59862` → sRGB `(0.90, 0.60, 0.38)`
       - Water / coolant / magnet: `#3E63DD` → sRGB `(0.24, 0.39, 0.87)`
       - Frosted glass / ice: `#E0F1FD` → sRGB `(0.88, 0.95, 0.99)`
       - Matte charcoal rubber / lid / grip / dark trim: `#373B44` / `#2B2E35` → sRGB `(0.22, 0.23, 0.27)` / `(0.17, 0.18, 0.21)`
       - Silicone gasket / PCB / safe active: `#30A46C` → sRGB `(0.19, 0.64, 0.42)`
       - Recessed cavity / vacuum tint: `#ECEFF5` → sRGB `(0.93, 0.94, 0.96)`
     - **Anatomy Reveal Choreography:** Continuous eased 3D camera beats (`Easing.bezier` / `Easing.spring`) — establish orbit → monotonic cutaway peel → whip-zoom macro → staggered exploded teardown across all named CAD parts → implode hero settle.
     - **Remotion Interactivity:** Wrap HUD/overlays in `<Interactive.Div name="...">`, keep `interpolate()` (`scale`/`translate`/`opacity`) inline, and keep `<Composition>` metadata inline in `src/Root.tsx`.

3. **`investigation` & `viral-case` (Dot-Grid Editorial & Folded-Paper Documentary)**
   - Always follow `types/investigation/reference.md` / `types/viral-case/reference.md` (visual reference: `ref-viral-case-and-investigation/frames/`) using `src/kits/investigation/` and `src/kits/viral-case/`:
     - **Faded `84 px` Infinite Dot-Grid (`<DotGridWorldCanvas />`):** Centered unclipped dots (`r=3.1`) + broken dashed hairlines + SVG `feTurbulence` / `feDisplacementMap` / `feGaussianBlur` faded analog ink texture + subtle RGB chromatic fringe.
     - **1:1 Camera & Opposite-Drag Pre-Mounting:** Unique `(x, y)` world coordinates per beat; mount incoming beats ~28 frames early (`delayFrames: 0–6`) so destination components are already present and glide in opposite to camera drag.
     - **Deep Zoom-In & True Zoom-Out:** Keep zoom-in focal blocks compact (`~396–410 px`, e.g. `scale(0.45)` of `880 px`) so camera zooms `1.0× → 2.10×–2.15×` with zero clipping; zoom-out beats start tightly zoomed (`1.62×–1.65×`, outer edges outside frame) and pull back to `1.0×`. Complete zoom transitions in **~30–50 frames (2× snappy speed)** followed by a reading hold, with velocity-coupled motion blur (`maxBlurPx: 3.2`).
     - **Folded & Stepped Reveals:** 12 fps stop-motion origami unfold (`<FoldedPaperReveal />`, transparent PNG cutouts mounted on `#F4F3EE` archival sheet) + 15 fps stepped ink unmask (`<FoldedTextReveal />`).
     - **Reusable 100%-Opacity Accessories (`<EditorialAccessories />`):** Bold scale, `opacity: 1` (never faint), keeping red editorial stamps (`ARSIP`, `VIRAL`, `FAKTA`, `PIDATO`, `#C81D25`) across beats and inserting the **blue (`#1D4ED8`) circular `@aguud` double-ring stamp** (`showAguudStamp`) **exactly once per video (min 1×, max 1×)**, keeping `y: 1560–1920` clear for `<CaptionBar />` and `<Watermark />`.
     - **Layout & Minimum Font Size Rules:** Prioritize **`flex-col`** on portrait (`9:16`) and **`flex-row`** on landscape (`16:9`). Portrait minimum font sizes: **`≥ 32 px`** for kickers/labels/credits (`POSISI`, `PERAN`, `SUMBER`), **`≥ 36 px`** for body/detail copy (`Riset & inovasi maju`), **`≥ 52 px`** for card titles, **`≥ 72 px`** for hero headlines & stats.

3. **`investigation` & `viral-case` (Dot-Grid Editorial & Folded-Paper Documentary)**
   - Always follow `types/investigation/reference.md` / `types/viral-case/reference.md` (visual reference: `ref-viral-case-and-investigation/frames/`) using `src/kits/investigation/` and `src/kits/viral-case/`:
     - **Faded `84 px` Infinite Dot-Grid (`<DotGridWorldCanvas />`):** Centered unclipped dots (`r=3.1`) + broken dashed hairlines + SVG `feTurbulence` / `feDisplacementMap` / `feGaussianBlur` faded analog ink texture + subtle RGB chromatic fringe.
     - **1:1 Camera & Opposite-Drag Pre-Mounting:** Unique `(x, y)` world coordinates per beat; mount incoming beats ~28 frames early (`delayFrames: 0–6`) so destination components are already present and glide in opposite to camera drag.
     - **Deep Zoom-In & True Zoom-Out:** Keep zoom-in focal blocks compact (`~396–410 px`, e.g. `scale(0.45)` of `880 px`) so camera zooms `1.0× → 2.10×–2.15×` with zero clipping; zoom-out beats start tightly zoomed (`1.62×–1.65×`, outer edges outside frame) and pull back to `1.0×`. Complete zoom transitions in **~30–50 frames (2× snappy speed)** followed by a reading hold, with velocity-coupled motion blur (`maxBlurPx: 3.2`).
     - **Folded & Stepped Reveals:** 12 fps stop-motion origami unfold (`<FoldedPaperReveal />`, transparent PNG cutouts mounted on `#F4F3EE` archival sheet) + 15 fps stepped ink unmask (`<FoldedTextReveal />`).
     - **Reusable 100%-Opacity Accessories (`<EditorialAccessories />`):** Bold scale, `opacity: 1` (never faint), keeping red editorial stamps (`ARSIP`, `VIRAL`, `FAKTA`, `PIDATO`, `#C81D25`) across beats and inserting the **blue (`#1D4ED8`) circular `@aguud` double-ring stamp** (`showAguudStamp`) **exactly once per video (min 1×, max 1×)**, keeping `y: 1560–1920` clear for `<CaptionBar />` and `<Watermark />`.
     - **Layout & Minimum Font Size Rules:** Prioritize **`flex-col`** on portrait (`9:16`) and **`flex-row`** on landscape (`16:9`). Portrait minimum font sizes: **`≥ 32 px`** for kickers/labels/credits (`POSISI`, `PERAN`, `SUMBER`), **`≥ 36 px`** for body/detail copy (`Riset & inovasi maju`), **`≥ 52 px`** for card titles, **`≥ 72 px`** for hero headlines & stats.
