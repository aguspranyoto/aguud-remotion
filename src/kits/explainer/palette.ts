/**
 * 100% kitabedah.id exact palette & semantic color coding.
 * Source: https://kitabedah.id/panduan (site.css + 6 original film frames).
 *
 * Rules:
 * - Studio canvas is pure bright off-white #FBFCFA (zero beige, zero grain, zero vignette).
 * - Colors are strictly semantic, never decorative:
 *   - Red (#E5484D): heat, electricity, overload, headline emphasis
 *   - Hot Orange (#F2461C): overheating / hotter than normal
 *   - Blue (#3E63DD): magnet, water flow, cold/coolant
 *   - Green (#30A46C): safe, warm, active/normal state
 *   - Yellow (#FFD93B): "THIS PART RIGHT NOW" active highlight & comic impact stamps
 *   - Amber (#E59A19): slow-motion indicator ("GERAK LAMBAT")
 */
export const KITABEDAH_PALETTE = {
  // Surfaces
  canvas: "#FBFCFA",
  paper: "#F3F3F0",
  card: "#FFFFFF",
  darkCard: "#1F2024",

  // Inks & lines
  ink: "#16171B",
  inkSecondary: "#2C2E36",
  text: "#3A3C43",
  muted: "#6C6E76",
  neutralBadge: "#8A8A8F",
  line: "#DCDCD6",
  lineSubtle: "#E8E8E3",

  // Semantic accents
  red: "#E5484D",
  hot: "#F2461C",
  blue: "#3E63DD",
  green: "#30A46C",
  yellow: "#FFD93B",
  yellowSoft: "#FFE259",
  amber: "#E59A19",

  // Tags & chips
  tagDark: "#2B2B30",
  codeBox: "#1B1C21",
  white: "#FFFFFF",
} as const;

export type StatusTone = "green" | "red" | "amber" | "grey" | "blue" | "yellow";

export const STATUS_TONE_STYLES: Record<
  StatusTone,
  { bg: string; fg: string }
> = {
  green: { bg: KITABEDAH_PALETTE.green, fg: KITABEDAH_PALETTE.white },
  red: { bg: KITABEDAH_PALETTE.red, fg: KITABEDAH_PALETTE.white },
  amber: { bg: KITABEDAH_PALETTE.amber, fg: KITABEDAH_PALETTE.white },
  grey: { bg: KITABEDAH_PALETTE.neutralBadge, fg: KITABEDAH_PALETTE.white },
  blue: { bg: KITABEDAH_PALETTE.blue, fg: KITABEDAH_PALETTE.white },
  yellow: { bg: KITABEDAH_PALETTE.yellow, fg: KITABEDAH_PALETTE.ink },
};
