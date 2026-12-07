# Category: `outdoor` — Full-Bleed Real-Life Outdoor Site (3D / `forma-3d`)

Extends `references/explainer-3d/reference.md`. All core `forma-3d` → `.glb` pipeline rules, `<BlenderScene3D />` lighting, `kitabedahLook={true}`, HUD, `<CaptionBar />`, and `<Watermark />` rules apply unchanged.

---

## 1. When to Use
- **Scale:** True 1:1 real-life outdoor/site scale (`≥ 40 m × 40 m` continuous ground).
- **Scope:** Outdoor sites, infrastructure, road/neighborhood context, or step-by-step construction with surrounding elements (houses, fences, roads, utility poles, trees) and/or ground excavations.
- **Examples:** Cara bikin kolam renang (halaman, rumah, pagar, jalan, tiang listrik, pohon, galian & pipa), sumur bor / drainase, gerbang e-Toll, TWS noise cancelling di jalan raya.

## 2. `.forma` Full-Bleed Terrain & 1:1 Context Structure
- **Continuous Terrain (NO Floating Miniature Slab):** Build `Terrain_Ground` (`≥ 40 m × 40 m`) extending past screen edges so the shot is **100% full bleed** from a real-life eye-level camera standing on site. Carve any pit/excavation directly into the ground (using 4 abutting ground slabs + bottom slab if needed for clean watertight geometry).
- **True 1:1 Architectural Scale:**
  - Neighboring `Env_Houses`: `4.2–5.5 m` tall with roofs & recessed window frames
  - `Env_Fence`: `1.6 m` perimeter wall/fence
  - `Env_Road`: `5.5 m` wide asphalt strip with lane dashes
  - `Env_Poles`: `7.5 m` tall utility poles with crossbars & `tube` power lines
  - `Env_Trees`: `4.0–5.5 m` tall geometric trees (cylinder trunk + 2–3 sphere canopy clusters)
- **Clean Geometry Budget:** Use reusable helpers/`inst()` for repeated houses, poles, and trees so `kitabedahLook={true}` `24°` crease lines stay crisp across the horizon.

## 3. Real-Life Eye-Level Camera (`fov={48}`–`52`)
- Place `<BlenderScene3D fov={50}>` at human eye-level standing on site (`y ≈ 1.7–2.4 m`), looking across the yard/neighborhood and tilting down into ground excavations/construction.
- Ensure `<KitabedahStage>`'s top fade keeps `<KitabedahHeader />` + `<TelemetryBar />` crisp over the upper sky/horizon (`#FBFCFA`).

## 4. 3D Maquette Material Palette
- **Ground / Yard:** Muted lawn/earth `(0.85, 0.86, 0.82)`; **Subsoil / Pit Walls:** `(0.77, 0.75, 0.71)` (`#C4BEB4`).
- **Desaturated Surrounding Context:** Houses `(0.90, 0.91, 0.89)` (`#E6E7E3`), road `(0.72, 0.73, 0.71)` (`#B8BAB6`), muted sage foliage `(0.82, 0.85, 0.82)` (`#D2D9D1`, **never** saturated bright green), utility poles `(0.62, 0.64, 0.62)` (`#9FA29E`).
- **Hero Site / Project (Full Semantic Color):** Water `#3E63DD`, active machinery / highlights `#FFD93B`, heat / power `#E5484D`, concrete / hero casing `#D6D8D6` / `#C8C9C6`.

## 5. Construction / Layer Phasing & QA
- Model each construction stage as its own named part (`Yard_Cover`, `Gravel_Bed`, `Concrete_Shell`, `Plumbing_Pipes`, `Pump_Unit`, `Pool_Water`) and animate sequentially via `parts.<Name>.opacity`, `positionOffset`, and `scale` + `<FlowPath3D />` driven by `useCurrentFrame()`.
- Verify `npx forma-3d eval --strict --critique --scene ...` passes with zero clipping/z-fighting and inspect full-bleed camera stills at eye-level.
