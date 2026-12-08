import { COLLAGE_SWATCHES } from "../investigation/palette";

/**
 * Dark-mood paper-collage beat palette for `viral-case`
 * (vox-director mixed-media collage graded for true-crime / viral-case tension).
 */
export const VIRAL_CASE_BEATS = {
  hook: {
    ground: "#241A12", // Deep Espresso Clay
    accent: "#E04A3A",
    companion: "#5B8DD6",
    secondary: COLLAGE_SWATCHES.newsprint,
  },
  context: {
    ground: "#3A2A0E", // Dark Amber / Mustard Ink
    accent: COLLAGE_SWATCHES.newsprint,
    companion: "#4ABFAE",
    secondary: COLLAGE_SWATCHES.gold,
  },
  conflict: {
    ground: "#431210", // Deep Crimson Oxblood
    accent: COLLAGE_SWATCHES.newsprint,
    companion: COLLAGE_SWATCHES.gold,
    secondary: "#E04A3A",
  },
  data: {
    ground: "#1A2736", // Deep Steel Navy
    accent: "#F07A45",
    companion: COLLAGE_SWATCHES.newsprint,
    secondary: COLLAGE_SWATCHES.gold,
  },
  digital: {
    ground: "#121417", // Charcoal Ink + Neon Cyan / Orange
    accent: "#2CE6D2",
    companion: "#F58A1F",
    secondary: COLLAGE_SWATCHES.newsprint,
  },
  verdict: {
    ground: "#0E0E10", // Deep Ink Black + Gold Sunburst
    accent: "#F2C14E",
    companion: "#D93829",
    secondary: COLLAGE_SWATCHES.newsprint,
  },
} as const;

export type ViralCaseBeatKey = keyof typeof VIRAL_CASE_BEATS;
