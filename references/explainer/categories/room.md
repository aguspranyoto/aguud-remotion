# Category: `room` — Interior / Cabin Cutaway (2D)

Extends `references/explainer/reference.md`. All core palette, typography, HUD, `<CaptionBar />`, `<Watermark />`, and photo-to-2D pipeline rules apply unchanged.

---

## 1. When to Use
- **Scale:** ~2–5 m.
- **Scope:** Mechanisms that depend on an enclosed room, an indoor–outdoor wall boundary, or a vehicle/building cabin/shaft.
- **Examples:** Kipas angin (sirkulasi udara kamar + penguapan keringat di kulit), AC (indoor–outdoor split), lift shaft, airbag & sabuk pengaman di kabin mobil.

## 2. Stage Geometry (Open Isometric Cutaway)
Always keep the cutaway floating cleanly inside `y = 440 → 1520` (9:16), strictly above `<CaptionBar />`:
- **Standard Room (Open L-Cutaway):** 2 back walls + 1 floor slab with uniform wall/slab thickness; front-left and front-right remain completely open toward the viewer.
- **Split Indoor–Outdoor (e.g., AC):** 1 central cutaway partition wall separating the indoor room (left) and outdoor wall/unit (right), with through-wall refrigerant pipes and drain line visible.
- **Cabin / Shaft (e.g., mobil / lift):** Minimal cutaway cross-section slice of the seat/dashboard or elevator shaft.

## 3. Color Hierarchy (Strict Low-Contrast Environment)
- **Background & Context = Low-Contrast Monochrome:** Walls (`#ECEEEB`), floor slab / shaded wall (`#DFE1DD`), minimal furniture, and human silhouettes must stay low-contrast monochrome with softer `#16171B` ink outlines (`~0.45–0.6` opacity) so they never compete with the hero.
- **Hero & Physics = Full Semantic Color:** Reserve `#D6D8D6` / `#C8C9C6` hero casing, crisp `#16171B` outlines, and full semantic highlights (`#3E63DD` airflow/cold/water, `#E5484D` / `#F2461C` heat/electric, `#FFD93B` active part) strictly for the **hero product** and **invisible physics flows**.

## 4. 2-Scale Camera Rhythm (Macro → Micro)
- **Macro Beat:** Wide isometric room view showing spatial context and room-level state (e.g., fan + seated person + room thermometer staying at 30 °C + air circulation loop).
- **Micro Beat:** Smooth zoom/transition straight into the hero mechanism or interaction zone (e.g., fan motor/blades or skin-surface sweat evaporation).

## 5. Environmental Flow Grammar
- Represent invisible room physics (airflow circulation, convection loops, heat shimmer, evaporation) using clean directional streamlines or dashed flow arrows in semantic blue (`#3E63DD`) / red (`#E5484D`).
- Keep flows legible and uncluttered — never use dense particle clouds.
