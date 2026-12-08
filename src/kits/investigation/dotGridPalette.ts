/**
 * Color & texture tokens for the Dot-Grid Editorial & Folded-Paper Documentary
 * style (visual reference: ref-viral-case-and-investigation/frames).
 */
export const DOT_GRID_PALETTE = {
  paperBase: "#E6E5E0",
  paperLight: "#EFECE6",
  paperVignette: "rgba(20, 20, 18, 0.22)",
  gridLine: "rgba(26, 26, 24, 0.14)",
  gridDot: "#1A1A18",
  highlighter: "#C8FF3D",
  highlighterDark: "#B5EE26",
  markerRed: "#C81D25",
  inkBlack: "#141413",
  inkMuted: "#3E3E3A",
  cardText: "#F5F5F2",
  paperFoldFront: "#F4F3EE",
  paperFoldShadow: "rgba(20, 20, 18, 0.26)",
  chromaticRed: "rgba(220, 38, 38, 0.42)",
  chromaticCyan: "rgba(0, 206, 209, 0.42)",
} as const;

export type DotGridPalette = typeof DOT_GRID_PALETTE;
