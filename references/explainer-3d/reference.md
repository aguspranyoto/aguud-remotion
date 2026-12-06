# Reference: `explainer-3d` — 3D Blender + Remotion educational explainer short

This file describes the visual, 3D, and technical material for the `explainer-3d` video type. It keeps the **exact editorial identity** of `references/explainer/reference.md` (warm cream paper palette, Inter Tight typography, top-left headlines, info cards, yellow callouts, gauges, checklists, Indonesian casual voice, and ending), while upgrading the **world, main object, and internal components into real 3D rendered with Blender (pre-rendered clips via `<BlenderClip />` or exported `.glb` models via `<BlenderScene3D />` + `<BlenderModel />`)** inside `aguud-remotion`.

---

## 1. What this format is

|          |                                                                                                                                    |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Format   | Vertical 9:16, 1080 × 1920 px. **Deliverable can be 16:9, 1920 × 1080**                                                  |
| Length   | ≈ 55–110 s at 30 fps (every scene ≤ 5 s per `flow.md`)                                                                             |
| Language | Indonesian, casual Jakarta speech ("nggak", "kayak", "bikin", "pakai")                                                             |
| Genre    | Educational short-form "how it works" explainer reel with 3D product/diagram cutaways and crisp 2D HUD overlays                    |
| Method   | **Real 3D (Three.js WebGL2)** for the room, hero object, and detailed internal components + **2D Canvas HUD** composited on top    |
| Audio    | Two-stage Colab VoxCPM2 VO + `flow.md` §3 caption bar + `mix.py` SFX                                                               |
| Ending   | No logo (other than `flow.md` watermark), no CTA, no handle. Ends on `"selamat! kamu sudah tahu {video title}"` with energy after `!` |

---

## 2. Motlab + Three.js architecture (Page contract)

Follow `motlab`'s `template-three.html` pattern so every scene works seamlessly in `motlab edit`, `motlab stills`, and Export:

- **Import map (Three.js 0.186.1 via CDN):**
  ```html
  <script type="importmap">{ "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.min.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/"
  } }</script>
  ```
- **Two-layer composite onto `<canvas id="c">`:**
  1. Three.js renders the 3D world into its own offscreen `THREE.WebGLRenderer({ antialias: true, alpha: true })` sized to `Math.round(W * SCALE)` × `Math.round(H * SCALE)` with `gl.setPixelRatio(1)`.
  2. Each `renderAt(t)` copies `gl.domElement` onto `#c` (`ctx.drawImage(gl.domElement, 0, 0)`), then draws the crisp 2D HUD layer (headline, eyebrow, pill badge, info cards, callout leader lines, gauges, checklists, caption bar, and bottom-right watermark) using the shared 2D kit (`lib.js`).
- **Strictly deterministic `t`:** Every 3D transform, cutaway slide, particle/bubble position, camera orbit, and `AnimationMixer` (`mixer.setTime(t)`) must be a pure function of `t` (or `t + S.globalStart`). Never use `THREE.Clock`, `Date.now()`, or `delta`.
- **3D-to-2D callout tracking:** Project any 3D component anchor `vec3` into 2D canvas coordinates (`v.project(cam)` → `x = (v.x * 0.5 + 0.5) * W`, `y = (-v.y * 0.5 + 0.5) * H`) so 2D yellow callout leader lines stay pinned to the moving 3D part.
- **No humans or animals in code:** Follow `flow.md` Visual rules (no coded/3D-modeled people, hands, faces, pets, or creatures).

---

## 3. Palette (identical to `explainer`)

| Role                     | Hex                                                  | 3D / HUD usage                                                                 |
| ------------------------ | ---------------------------------------------------- | ------------------------------------------------------------------------------ |
| Paper / backdrop         | `#F0E6DD` (top `#F6EDE3`)                            | 3D scene background / studio cyclorama & warm fog                              |
| Ink (headline, outline)  | `#1E1E1E` / `#2A2A26`                                | 2D headlines, card borders, subtle 3D `EdgesGeometry` crease accents           |
| Accent red-orange        | `#E0483B`                                            | Emphasised headline words, heat/pressure glow, valves, gaskets, warning badges |
| Highlight yellow         | `#F4D44C`                                            | Callout pills, checkboxes, spotlight disc, active caption chip                 |
| Cool blue                | `#2F8DC7`                                            | Water/cold flow, info cards, blue badges                                       |
| Ice light blue           | `#8AD6F2` / `#A6BFD1`                                | Cold air streams, frosted fins, vapour particles                               |
| Wall grey-blue           | `#E4E2DC` / `#CCD1D0`                                | 3D room walls (matte plaster/tile, high contrast behind top-left headline)     |
| Card white               | `#FDFBF7`                                            | Floating 2D info cards, gauges, checklists, speech bubbles                     |
| Wood                     | `#CBAA7F` / `#B9935F`                                | 3D floor planks, 3D 4-legged desk/counter tabletop                             |
| Copper                   | `#D68F5B` (matte, `metalness 0, roughness 1`)        | 3D pipes, coils, windings, heat exchangers                                     |
| Brushed steel / dark     | `#9FA7A8` / `#4B5253` (matte, `metalness 0, roughness 1`) | 3D appliance bodies, compressors, pots, housings, fasteners                |
| Orange "ILUSTRASI" badge | `#BF650B`                                            | Right-aligned pill badge on eyebrow line                                       |

---

## 4. Typography & 2D HUD components (identical to `explainer`)

Keep every 2D HUD rule from `references/explainer/reference.md` §§3–5 and `flow.md` §3 unchanged:

- **Font:** `Inter Tight` (sentence case, tight tracking `−2.5 %`, weight `800` for headlines).
- **Headline:** Top-left (`x ≈ 64`, `y ≈ 176`), 58–62 px on 1080-wide, one line whenever possible, key phrase in `#E0483B`. Keep top 60 px clear.
- **Eyebrow + right badge:** Directly under headline (`y ≈ 228`), uppercase 19–21 px `#8C8880` with `+16 %` tracking, generous gap before cards/3D hero; right-aligned pill badge at `xRight = 1016`.
- **Recurring 2D HUD components:** Info cards (uppercase label `14–15 px`, accented value/title **`34–38 px`** weight `800` — clearly smaller than the 58–62 px scene headline, auto-fitted inside card padding with zero overflow — optional subline `17–18 px`), yellow callout pills (pinned to 3D parts via `project()`), numbered callouts (`①`, `②`), speech bubbles, gradient gauge cards, bar-comparison cards, yellow-tick checklist cards, quote cards, and comic sound words (`WUSSS!`, `PSSSH!`, `CETEK!`).
- **Caption bar & Watermark:** Per `flow.md` §3 (dark bar `#1F1F1E` at `y ≈ 1595 → 1685`, max 4 words, yellow chip on spoken word) + `aguud-media-blue-on-white.png` bottom-right (~90 × 90 px, 40 px margins, drawn last).

---

## 5. 3D Visual Language — Lighting, Materials & Detail

### Lighting & renderer (matte, zero specular lamp glare)
- **No specular light reflections / no IBL hotspots:** Do **not** attach `RoomEnvironment` / `PMREMGenerator` environment maps or rim specular lights, so 3D surfaces and screens never show harsh white lamp glare.
- **Matte editorial materials:** Set `roughness: 1, metalness: 0, envMapIntensity: 0` on all opaque 3D `MeshStandardMaterial` surfaces (use `gl.toneMapping = THREE.NoToneMapping`, `gl.outputColorSpace = THREE.SRGBColorSpace`).
- **Soft matte light rig (form + soft ground shadows only):**
  1. Soft `AmbientLight('#FFFBF5', 1.15)` + `HemisphereLight('#FAF6F0', '#CFC2B2', 0.72)` for even, readable editorial tones.
  2. Gentle diffuse `DirectionalLight('#FFF8EE', 0.75)` from upper front-left `(4.5, 7.5, 5.5)` with `gl.shadowMap.enabled = true`, `THREE.PCFShadowMap` (`2048×2048`, `shadow.radius = 5`) for soft contact shadows without specular highlights.

### Main object 3D (Hero)
- **Real 3D geometry, never flat cards:** Build hero objects from layered, beveled Three.js primitives (`RoundedBoxGeometry`, `LatheGeometry`, `ExtrudeGeometry`, `TubeGeometry`, `CylinderGeometry`, `TorusGeometry`) or clean `.glb`/`.gltf` assets.
- **Tactile stylized-realism:** Smooth bevels, distinct material contrast (matte painted shell vs brushed stainless steel vs satin copper vs rubber gaskets vs glass panels), visible functional details (vents, ribs, knobs, screws, seals, handles, displays).
- **Light black ink outlines (required on all opaque 3D models):** Give every opaque 3D mesh (appliances, props, furniture, internal components, cutaway bones/parts — excluding walls/floor planes, water, steam, and ghost shells) a clean, light black `#2A2A26` outline so the 3D world matches the editorial line-art feel of `explainer`:
  - Thin normal-extruded inverted-hull silhouette (`THREE.BackSide` shader, `thickness ≈ 0.008–0.010`, `#2A2A26`, opacity `~0.45–0.50`, `depthWrite: false`) for smooth silhouettes on curved meshes (cylinders, spheres, toruses, bones, tubes).
  - Subtle `EdgesGeometry(geo, 32)` crease lines (`#2A2A26`, opacity `~0.22–0.26`) for crisp mechanical/box edges.

### Detailed components 3D (Cutaways & Exploded Views)
- **Cutaway convention (3D):** To show internals, either:
  - **Slide/peel open** the front casing half smoothly along an axis, OR
  - Switch the outer shell to a **translucent ghost material** (`MeshPhysicalMaterial({ color: '#EAE6DF', transparent: true, opacity: 0.22, roughness: 0.15, depthWrite: false })`) while internal parts render solid and brightly colour-coded.
- **Multi-part internals:** Build actual 3D internal assemblies — copper helical coils (`TubeGeometry` along `CatmullRomCurve3`), finned radiators (`InstancedMesh`), rotating 3D fan blades/impellers, springs, valves, gaskets, glowing heating elements (`emissive`), translucent liquid volumes, and 3D molecular/structural diagrams (spheres + bonds, mineral lattices, helical strands).
- **3D motion cues (never dead still):** Animated 3D arrow cones/tubes flowing along paths, instanced rising 3D bubbles/steam puffs, expanding translucent heat rings, vibrating molecules, and rotating mechanical parts.

---

## 6. Camera, Pacing & Scene Continuity

- **PerspectiveCamera:** `fov = 48`–`54` on `9:16` portrait (Three.js FOV is vertical, so `50°` vertical gives a natural ~30° horizontal product view), and `fov = 32`–`36` on `16:9` landscape.
- **Frame blocking (9:16, 1080 × 1920):**
  - Top `0 → 260 px`: Headline + eyebrow + badge (keep clean wall/backdrop behind).
  - Upper-mid `275 → 520 px`: Info card / gauge / checklist (optional per beat).
  - Center-lower stage `540 → 1520 px`: 3D hero object / cutaway / component close-up (aim `cam.lookAt` slightly below/above center as needed so the hero sits squarely in this window).
  - Bottom `1595 → 1685 px`: Caption bar; `1685 → 1920 px` clear except bottom-right watermark.
- **Continuous one-way camera moves:** Every scene has a gentle 3D dolly-in, pull-back, or slow 8°–18° orbit — never static, never reversing mid-shot.
- **Main object ↔ Detailed component continuity (prefer in-place 3D cutaway first):**
  - **In-place 3D cutaway + gentle dolly-in (preferred when feasible):** Whenever an internal mechanism can be shown legibly inside the main 3D object, **do not jump to a separate scene**. Build the hero shell as a **solid back half + animated front cutaway half** (`cutaway: 0 → 1` smoothly fading/sliding the front shell open) while gently dollying the 3D camera closer to the revealed interior — preserving the room, lighting, and spatial continuity.
  - **Main object → Separate detailed component (3D zoom + fade, for extreme/micro close-ups only):** When a component is too small or microscopic for the hero cutaway (e.g. water molecules, bone histology, tiny gasket/valve cross-section), smoothly **dolly/zoom in** (`cam.position` + `cam.lookAt` aimed at the target component) over the final `~0.4–0.6 s`, then transition with a **fade** (`{ "type": "fade", "duration": 0.35 }` in `project.json`) into the detailed 3D component scene.
  - **Detailed component → Main object:** When returning from a separate detailed 3D component back to the main 3D object, smoothly **dolly/zoom out** over the final `~0.4–0.6 s` and **fade** (`~0.35 s`) back into the main 3D object scene (opening with a matching pull-out settle).
- **Scene length:** Strictly ≤ 5 s per scene (`flow.md`).

---

## 7. Voice-over & Sound

- Voice-over follows `flow.md` §2 (two-stage Colab VoxCPM2 workflow; AI stops after `script.txt` in Stage 1, resumes in Stage 2).
- SFX generated with `mix.py` from `window.EVENTS`, ducked under `audio/audio_concat.wav`.
