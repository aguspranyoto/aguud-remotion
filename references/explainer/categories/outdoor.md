# Category: `outdoor` — Outdoor Site & Earth-Block Diorama (2D)

Extends `references/explainer/reference.md`. All core palette, typography, HUD, `<CaptionBar />`, `<Watermark />`, and photo-to-2D pipeline rules apply unchanged.

---

## 1. When to Use
- **Scale:** ~10–100 m.
- **Scope:** Outdoor sites, infrastructure, road/neighborhood context, or step-by-step construction with surrounding elements (houses, roads, utility poles, trees) and/or underground layers.
- **Examples:** Cara bikin kolam renang, sumur bor / drainase, gerbang e-Toll, TWS noise cancelling di jalan raya, kabel/pipa bawah tanah.

## 2. Stage Geometry (Isometric Earth-Block Slab)
- **Floating Terrain Block:** The entire site sits on a single **isometric earth-block slab** framed within `y = 440 → 1520` (9:16), strictly above `<CaptionBar />`.
- **Top Surface:** Simplified site context (road, neighboring houses, utility poles, trees, yard/project area).
- **Front Cutaway Strata:** The front cutaway faces of the earth slab expose underground layers (`#D8D4CC` topsoil, `#C4BEB4` subsoil, `#AEAAA0` gravel/bedrock) to reveal excavations, foundations, pool shells, plumbing pipes, or underground pump rooms.

## 3. Architectural Maquette Color Discipline
- **Surrounding Context (Desaturated Maquette Tones):**
  - Neighboring houses: `#E6E7E3` / `#D6D8D6`
  - Road asphalt: `#B8BAB6` with subtle lane dashes
  - Utility poles: `#9FA29E`
  - Simplified geometric trees: `#D2D9D1` (pale muted sage — **never** saturated bright green)
- **Hero Site / Project (Full Semantic Color):**
  - Reserve full semantic colors and crisp `#16171B` ink outlines strictly for the **hero subject** (e.g., pool water `#3E63DD`, rebar/concrete structure, plumbing flows, excavation/machinery `#FFD93B`, power/heat `#E5484D`).

## 4. Construction / Layer Phasing (for "Cara Bikin X" Topics)
- Split the hero build into clean sequential SVG/React layers (e.g., `Site_Base` → `Excavation` → `Rebar_Cage` → `Concrete_Shell` → `Plumbing_Pump` → `Pool_Water` + circulation arrows).
- Reveal layers beat-by-beat with smooth vertical settle/opacity transitions synced to narration and `<TelemetryBar />`.

## 5. Camera Rhythm & Visual Density Cap
- **2-Scale Rhythm:** Wide establishing shot of the neighborhood block (houses, road, poles, trees) → push-in to the cutaway construction/underground cross-section.
- **Visual Density Cap:** Keep background houses, trees, and poles minimal and geometric so ink outlines never turn muddy or tangled when zoomed out.
