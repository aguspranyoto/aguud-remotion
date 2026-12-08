/**
 * Color & texture tokens for the Dot-Grid Editorial & Folded-Paper Documentary
 * style (visual reference: ref-viral-case-and-investigation/frames).
 */
export const DOT_GRID_PALETTE = {
  paperBase: "#E6E5E0",
  paperLight: "#EFECE6",
  paperVignette: "rgba(20, 20, 18, 0.22)",
  gridLine: "rgba(24, 24, 22, 0.22)",
  gridDot: "rgba(20, 20, 18, 0.78)",
  highlighter: "#C8FF3D",
  highlighterDark: "#B5EE26",
  markerRed: "#C81D25",
  inkBlack: "#141413",
  inkMuted: "#3E3E3A",
  cardText: "#F5F5F2",
  paperFoldFront: "#F4F3EE",
  paperFoldShadow: "rgba(20, 20, 18, 0.26)",
  chromaticRed: "rgba(210, 32, 38, 0.45)",
  chromaticCyan: "rgba(0, 196, 202, 0.40)",
} as const;

export type DotGridPalette = typeof DOT_GRID_PALETTE;
