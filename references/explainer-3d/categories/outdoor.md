# Category: `outdoor` — Outdoor Site & Earth-Block Diorama (3D / `forma-3d`)

Extends `references/explainer-3d/reference.md`. All core `forma-3d` → `.glb` pipeline rules, `<BlenderScene3D />` lighting, `kitabedahLook={true}`, HUD, `<CaptionBar />`, and `<Watermark />` rules apply unchanged.

---

## 1. When to Use
- **Scale:** ~10–100 m.
- **Scope:** Outdoor sites, infrastructure, road/neighborhood context, or step-by-step construction with surrounding elements (houses, roads, utility poles, trees) and/or underground layers.
- **Examples:** Cara bikin kolam renang (rumah, jalan, tiang listrik, pohon, galian & pipa), sumur bor / drainase, gerbang e-Toll, TWS noise cancelling di jalan raya.

## 2. `.forma` Earth-Block & Context Structure
- **`Terrain_Slab`:** Isometric earth block with cutaway front faces showing soil/gravel strata and a carved cavity for underground hero structures (pool basin, pipes, pump room, foundations).
- **Grouped Context Parts:** Group background elements cleanly as `Env_Houses`, `Env_Road`, `Env_Poles`, and `Env_Trees`.
- **Mandatory `inst()` & Low-Poly Maquette Budget:** Use `inst()` in `.forma` for repeated houses, trees (cylinder trunk + 2–3 smooth sphere/capsule canopy clusters), utility poles (cylinder + crossbar + `bezier`+`tube` wires), and fences. Keep background meshes clean and geometric so `kitabedahLook={true}` `24°` crease outlines never turn dense or muddy at wide camera distance.

## 3. 3D Maquette Material Palette
- **Ground / Soil Cutaway Strata:** Warm muted earth `(0.85, 0.83, 0.80)` (`#D8D4CC`) & deeper subsoil `(0.77, 0.75, 0.71)` (`#C4BEB4`).
- **Desaturated Surrounding Context:**
  - Neighboring houses: `(0.90, 0.91, 0.89)` (`#E6E7E3`)
  - Road asphalt: `(0.72, 0.73, 0.71)` (`#B8BAB6`)
  - Muted maquette foliage: `(0.82, 0.85, 0.82)` (`#D2D9D1`) — **never** saturated bright green
  - Utility poles: `(0.62, 0.64, 0.62)` (`#9FA29E`)
- **Hero Site / Project (Full Semantic Color):**
  - Water: `#3E63DD`; active machinery / focal parts: `#FFD93B`; heat / power: `#E5484D`; concrete / hero casing: `#D6D8D6` / `#C8C9C6`.

## 4. Construction / Layer Phasing in Remotion
- Model each construction stage as its own named part in the single `.forma` file (e.g., `Excavation_Cut`, `Gravel_Bed`, `Rebar_Cage`, `Concrete_Shell`, `Plumbing_Pipes`, `Pump_Unit`, `Pool_Water`).
- Animate stages sequentially via `parts.<Name>.opacity` and `positionOffset` (e.g., gentle vertical settle) driven by `useCurrentFrame()`.
- Combine with `<FlowPath3D />` for water circulation / pipe flow and a single persistent `<BlenderScene3D />` camera push-in from wide neighborhood view → cutaway pool cross-section.

## 5. QA Check
- Run `npx forma-3d eval --strict --critique --scene ...` and verify zero clipping or z-fighting between the `Terrain_Slab` cavity and underground hero parts.
- Inspect both wide diorama frames and zoomed-in hero frames at **4× zoom**, ensuring the wide block fits cleanly inside `y = 440 → 1520` above `<CaptionBar />`.
