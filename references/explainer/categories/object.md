# Category: `object` — Isolated Product Cutaway (2D)

Extends `references/explainer/reference.md`. All core palette, typography, HUD, `<CaptionBar />`, `<Watermark />`, and photo-to-2D pipeline rules apply unchanged.

---

## 1. When to Use
- **Scale:** Centimeter to ~1 m.
- **Scope:** Single hero product or component where the entire mechanism lives inside the device itself.
- **Examples:** Rice cooker, tumbler, power bank, meteran listrik prabayar, panci presto, kamera HP, ban tubeless.

## 2. Stage & Framing
- **Floating Cutaway:** The hero product floats directly on the `#FBFCFA` studio canvas with **no ground slab, no walls, and no surrounding props**.
- **Safe Zone:** Keep the full silhouette and active cutaway cleanly within `y = 440 → 1520` (9:16), strictly above `<CaptionBar />` (`y ≈ 1595–1685`) and below `<KitabedahHud />`.

## 3. Layers & Cutaway Structure
- **`Base_Cutaway` / `Shell_Back`:** Interior housing & cross-section with solid wall thickness (`#D6D8D6` outer casing, `#C8C9C6` shaded/inner walls, `#16171B` ink outlines).
- **`Shell_Front`:** Removable front casing for smooth in-place cutaway reveal.
  - **No-blink cutaway peel:** Start `Shell_Front` transparent from frame 0 of the reveal scene (monotonic `opacity: 0.22 → 0.0`, no solid `1.0` flash, no spring overshoot).
- **Animatable Internal Parts:** Individual SVG/React components (`Impeller`, `Magnet`, `Gear`, `Bimetal`, `Roller`, `Valve`, etc.) + animated marching-dashes flow paths (`#E5484D` electric/heat, `#3E63DD` water/magnet) coupled 1:1 to `<TelemetryBar />`.

## 4. Camera Rhythm & Overlays
- **Rhythm:** Establishing 3/4 isometric silhouette → smooth push-in/pan to the active internal mechanism → pull-back verdict.
- **Overlays:** Place `<PartTag />`, `<InspectorCard />`, `<MicroDataCard />`, `<CompactChecklistCard />`, and `<ImpactStamp />` strictly in open whitespace around the floating product — never covering the hero mechanism.
