# Category: `indoor` — Full-Bleed Interior Perspective (2D)

Extends `references/explainer/reference.md`. All core palette, typography, HUD, `<CaptionBar />`, and `<Watermark />` rules apply unchanged.

---

## 1. When to Use
- **Scale:** True 1:1 human-eye interior scale (~4–6 m room, ~2.8–3.0 m ceiling).
- **Scope:** Mechanisms that happen inside a real room, enclosed cabin, or indoor–outdoor wall boundary.
- **Examples:** Kipas angin (sirkulasi udara di dalam ruangan), AC (indoor–outdoor split), lift, airbag & sabuk pengaman di kabin mobil.

## 2. Stage Geometry (Full Enclosed Room, Full-Bleed Screen)
- **NO Cutaway Diorama Box:** `indoor` is **NOT** a miniature floating L-cutaway slab. Draw the **full enclosed room** — all visible walls, floor, and ceiling/roof — filling 100% of the screen (`full bleed`) as if holding a camera inside the room at eye level.
- **1:1 Human Scale:** Furniture (desk, chair, window, ceiling light) and human silhouettes must match real-world proportions relative to the hero product.

## 3. Color Hierarchy (Strict Low-Contrast Environment)
- **Background & Room = Low-Contrast Neutral:** Walls (`#ECEEEB`), floor (`#DFE1DD`), ceiling (`#ECEEEB`), furniture, and human silhouettes stay calm, low-contrast monochrome with softer `#16171B` outlines (`~0.45–0.6` opacity) so they never compete with the hero.
- **Hero & Physics = Full Semantic Color:** Reserve `#D6D8D6` / `#C8C9C6` hero casing, crisp `#16171B` outlines, and full semantic highlights (`#3E63DD` airflow/cold/water, `#E5484D` / `#F2461C` heat/electric, `#FFD93B` active part) strictly for the **hero product** and **invisible physics flows**.

## 4. Camera Rhythm & Environmental Flow Grammar
- **Eye-Level → Detail:** Start at real-life eye-level perspective inside the room showing full-bleed walls, floor, ceiling, and spatial flow, then push in closer to the hero mechanism (e.g., fan head or skin surface).
- **Environmental Flow:** Represent airflow, convection loops, or heat transfer using clean directional streamlines or dashed flow arrows in semantic blue (`#3E63DD`) / red (`#E5484D`).
