# Category: `outdoor` — Full-Bleed Real-Life Outdoor Site (2D)

Extends `references/explainer/reference.md`. All core palette, typography, HUD, `<CaptionBar />`, and `<Watermark />` rules apply unchanged.

---

## 1. When to Use
- **Scale:** True 1:1 outdoor/site scale (~10–100 m neighborhood/site).
- **Scope:** Outdoor sites, infrastructure, road/neighborhood context, or step-by-step construction with surrounding elements (houses, fences, roads, utility poles, trees) and/or ground excavations.
- **Examples:** Cara bikin kolam renang, sumur bor / drainase, gerbang e-Toll, TWS noise cancelling di jalan raya, kabel/pipa bawah tanah.

## 2. Stage Geometry (Full-Bleed Continuous Ground)
- **NO Floating Miniature Slab:** Ground, lawn, and road extend continuously to the frame edges (`full bleed` screen) as if holding a camera standing on site at eye level.
- **1:1 Real-Life Scale:** Houses (`4–5.5 m` tall), perimeter fences (`1.6 m`), roads (`5.5 m` wide), utility poles (`7.5 m`), and trees (`4–5.5 m`) are drawn at true human-eye proportions relative to the hero site/excavation.
- **In-Ground Cutaway:** Show excavations, foundations, pool basins, and buried pipes naturally recessed into the continuous ground/yard.

## 3. Architectural Maquette Color Discipline
- **Surrounding Context (Desaturated Neutral Tones):**
  - Neighboring houses & fences: `#E6E7E3` / `#D6D8D6`
  - Road asphalt: `#B8BAB6` with subtle lane dashes
  - Utility poles: `#9FA29E`
  - Simplified geometric trees: `#D2D9D1` (pale muted sage — **never** saturated bright green)
- **Hero Site / Project (Full Semantic Color):**
  - Reserve full semantic colors and crisp `#16171B` ink outlines strictly for the **hero subject** (e.g., pool water `#3E63DD`, rebar/concrete structure, plumbing flows, excavation/machinery `#FFD93B`, power/heat `#E5484D`).

## 4. Construction / Layer Phasing (for "Cara Bikin X" Topics)
- Split the hero build into clean sequential layers (e.g., `Yard_Cover` → `Excavation` → `Gravel_Bed` → `Concrete_Shell` → `Plumbing_Pump` → `Pool_Water` + circulation arrows) revealed beat-by-beat synced to narration and `<TelemetryBar />`.
