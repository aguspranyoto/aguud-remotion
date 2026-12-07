import { ARCHIVAL_SURFACES, ARCHIVAL_SWATCHES } from "../investigation/palette";

/**
 * Dark-desk archival evidence-board surfaces for `viral-case`
 * (same ref.mp4 paper/crimson/brass dossier craft staged on low-key dark desk surfaces).
 */
export const VIRAL_CASE_BEATS = {
  hook: {
    ground: "#1E1C1A", // Aged Charcoal Desk Mat
    accent: ARCHIVAL_SWATCHES.signalRed,
    companion: ARCHIVAL_SURFACES.manila,
  },
  context: {
    ground: "#261E18", // Deep Espresso Ledger Desk
    accent: ARCHIVAL_SWATCHES.signalRed,
    companion: ARCHIVAL_SURFACES.kraft,
  },
  conflict: {
    ground: "#2E1614", // Dark Oxblood Evidence Board
    accent: ARCHIVAL_SWATCHES.crimsonChasm,
    companion: ARCHIVAL_SURFACES.agedParchment,
  },
  data: {
    ground: "#1D2226", // Smoked Slate Archival Mat
    accent: ARCHIVAL_SWATCHES.crimsonDot,
    companion: ARCHIVAL_SURFACES.manila,
  },
  digital: {
    ground: "#222520", // Dark Olive Evidence Mat
    accent: ARCHIVAL_SWATCHES.crimsonArrow,
    companion: ARCHIVAL_SURFACES.agedParchment,
  },
  verdict: {
    ground: "#151516", // Deep Ink Archival Desk
    accent: ARCHIVAL_SWATCHES.signalRed,
    companion: ARCHIVAL_SURFACES.newsprint,
  },
} as const;

export type ViralCaseBeatKey = keyof typeof VIRAL_CASE_BEATS;
