# Category: `object` — Isolated Product Cutaway (3D / `forma-3d`)

Extends `references/explainer-3d/reference.md`. All core `forma-3d` → `.glb` pipeline rules, `<BlenderScene3D />` lighting, `kitabedahLook={true}`, HUD, `<CaptionBar />`, and `<Watermark />` rules apply unchanged.

---

## 1. When to Use
- **Scale:** Centimeter to ~1 m.
- **Scope:** Single hero product or component where the entire mechanism lives inside the device itself.
- **Examples:** Rice cooker, tumbler, power bank, meteran listrik prabayar, panci presto, kamera HP, ban tubeless.

## 2. `.forma` Model Structure
- **Centered Origin:** Build the single hero product centered around `(0, 0, 0)` with no ground slab, walls, or surrounding environment props.
- **In-Place Cutaway:** Split outer housing into `Shell_Back` (`#C8C9C6` / `(0.78, 0.79, 0.78)`) and removable `Shell_Front` (`#D6D8D6` / `(0.84, 0.85, 0.84)`).
  - **No-blink cutaway peel:** Start `Shell_Front` transparent from frame 0 of the reveal scene (`opacity` monotonic `0.22 → 0.0`, no solid `1.0` flash, no spring overshoot).
- **Named Animatable Parts:** Name every moving component cleanly (`Impeller`, `Gear_Train`, `Magnet_Lower`, `Active_Part`, etc.) with origins aligned to rotational/sliding axes.

## 3. Camera, Lighting & Overlays
- **Isometric Camera:** Default low-FOV lens (`fov={28}` portrait / `22` landscape) framed so the object sits cleanly within `y = 440 → 1520` (9:16), strictly above `<CaptionBar />` and below `<KitabedahHud />`.
- **Flow & Highlights:** Use `<FlowPath3D />` for electrical/fluid/optical paths and `highlightColor` for active components (zero fake concentric signal rings).
- **Overlays:** Pin `<PartTag />` via `projectWorldToScreen(...)` and place cards/stamps in open negative space around the hero object.
