# Category: `room` — Interior / Cabin Cutaway (3D / `forma-3d`)

Extends `references/explainer-3d/reference.md`. All core `forma-3d` → `.glb` pipeline rules, `<BlenderScene3D />` lighting, `kitabedahLook={true}`, HUD, `<CaptionBar />`, and `<Watermark />` rules apply unchanged.

---

## 1. When to Use
- **Scale:** ~2–5 m.
- **Scope:** Mechanisms that depend on an enclosed room, an indoor–outdoor wall boundary, or a vehicle/building cabin/shaft.
- **Examples:** Kipas angin (sirkulasi udara kamar + penguapan keringat di kulit), AC (indoor–outdoor split), lift shaft, airbag & sabuk pengaman di kabin mobil.

## 2. `.forma` Architectural Cutaway Rules
- **Open L-Cutaway (Standard Room):** Build `Room_Floor` slab + 2 back walls (`Wall_Back_L`, `Wall_Back_R`) with clean beveled edges; leave front-left and front-right open toward the isometric camera.
- **Indoor–Outdoor Split (e.g., AC):** Use a central `Wall_Divider` with a recessed pipe sleeve so both `Indoor_Unit` and `Outdoor_Unit` live in the same `.glb` scene with through-wall piping.
- **Cabin / Shaft (e.g., mobil / lift):** Minimal cutaway cross-section slice of the cabin or elevator shaft.
- **Optional `Wall_Front` / `Roof_Cap`:** If shown on beat 1, peel monotonically (`0.22 → 0.0`, no blink).

## 3. 3D Material Hierarchy (RGB / Hex)
Keep the room clearly quieter than the hero object while still contrasting against `#FBFCFA`:
- **Environment Walls & Floor:** Soft matte light-neutral `(0.92, 0.93, 0.91)` (`#ECEEEB`) for walls and `(0.87, 0.88, 0.86)` (`#DFE1DD`) for shaded floor — lighter/quieter than hero MCB casing `(0.84, 0.85, 0.84)` (`#D6D8D6`) and inner chassis `(0.78, 0.79, 0.78)` (`#C8C9C6`).
- **Silhouette Props:** Minimal furniture or human silhouette stays monochrome `(0.88, 0.89, 0.87)` with zero micro-detail clutter.
- **Hero & Physics:** Reserve full `kitabedah` semantic highlights (`highlightColor` + `<FlowPath3D />` for airflow, heat, or refrigerant) strictly for the hero product and invisible room physics. Never render fake concentric signal rings.

## 4. Single Persistent `<BlenderScene3D />` Macro → Micro Camera
- **Macro Beat:** Start wide showing the full room cutaway, spatial layout, and `<FlowPath3D />` air/heat circulation.
- **Micro Beat:** Smoothly interpolate `cameraPosition` and `cameraLookAt` (driven by global `frame`) directly into the hero device or micro interaction zone (e.g., fan blades/motor or skin surface) without remounting WebGL.
- Keep the entire room silhouette inside `y = 440 → 1520` during wide beats so it never clips into `<KitabedahHud />` or `<CaptionBar />`.
