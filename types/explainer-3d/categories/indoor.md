# Category: `indoor` — Full-Bleed Enclosed Room (3D / `forma-3d`)

Extends `references/explainer-3d/reference.md`. All core `forma-3d` → `.glb` pipeline rules, `<BlenderScene3D />` lighting, `kitabedahLook={true}`, HUD, `<CaptionBar />`, and `<Watermark />` rules apply unchanged.

---

## 1. When to Use
- **Scale:** True 1:1 human-eye interior scale (~5 m × 5.5 m room, ~2.8–3.0 m ceiling height).
- **Scope:** Mechanisms that depend on an enclosed room, an indoor–outdoor wall boundary, or a vehicle/building cabin.
- **Examples:** Kipas angin (sirkulasi udara di dalam ruangan), AC (indoor–outdoor split), lift, airbag & sabuk pengaman di kabin mobil.

## 2. `.forma` Full Enclosed Room Rules (NOT a Diorama)
- **Full Enclosed Geometry:** Build **all 4 walls** (`Wall_Back`, `Wall_Front`, `Wall_Left`, `Wall_Right`), `Room_Floor` (top at `z = 0`), and a full **`Room_Ceiling`** (plus recessed `Ceiling_Light` / window frame) — **never** an open L-cutaway diorama.
- **1:1 Meter Scale:** Keep furniture (`desk 0.75 m`, `chair 0.46 m`), seated/standing human silhouette, and hero hardware at true 1:1 meter proportions.

## 3. Real-Life Camera Inside the Room (`fov={48}`–`52`)
- Place `<BlenderScene3D fov={50}>` **inside** the enclosed room at human eye-level (`y ≈ 1.2–1.6 m`) so walls, floor, and ceiling fill **100% of the screen (`full bleed`)** with zero `#FBFCFA` void leaking around the edges.
- Use `<KitabedahStage>`'s subtle top fade so `<KitabedahHeader />` + `<TelemetryBar />` remain razor-sharp over the ceiling/upper wall.
- Animate camera movement like walking/stepping inside the room (e.g., wide eye-level → step closer to fan → step back and tilt slightly toward ceiling return flow) using a single persistent `<BlenderScene3D />`.

## 4. 3D Material Hierarchy (RGB / Hex)
- **Room Walls & Ceiling:** Soft matte light-neutral `(0.92, 0.93, 0.91)` (`#ECEEEB`); **Floor:** `(0.87, 0.88, 0.86)` (`#DFE1DD`).
- **Props & Silhouette:** Monochrome `(0.87, 0.88, 0.86)` with clean geometry and zero micro-detail clutter.
- **Hero & Physics:** Reserve full `kitabedah` semantic highlights (`highlightColor` + `<FlowPath3D />` for airflow/heat/refrigerant) strictly for the hero product and invisible room physics. Never render fake concentric signal rings.
