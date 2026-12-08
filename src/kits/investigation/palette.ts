/**
 * Vox-style mixed-media paper-collage palette (ported from Alisa0808/vox-director).
 * Bold flat colored paper grounds per beat, torn newsprint cream (#F2EAD8),
 * scissor-cut off-white rims (#FAF6EC), print ink (#1C1B19), and punchy editorial accents.
 */
export const COLLAGE_SWATCHES = {
  newsprint: "#F2EAD8",
  cutoutEdge: "#FAF6EC",
  ink: "#1C1B19",
  inkMuted: "rgba(28, 27, 25, 0.62)",
  stampRed: "#D13B2E",
  cobalt: "#2962A8",
  gold: "#F2C14E",
  teal: "#3FA796",
  coral: "#E86A33",
  neonCyan: "#2CE6D2",
  washiTape: "rgba(232, 213, 183, 0.82)",
  paperShadow: "0 14px 24px rgba(15, 12, 10, 0.40)",
  deepPaperShadow: "0 18px 30px rgba(10, 8, 6, 0.52)",
} as const;

export const INVESTIGATION_BEATS = {
  hook: {
    ground: "#C8A27A", // Earthy Clay Tan
    accent: "#D13B2E",
    companion: "#2962A8",
    secondary: "#F2EAD8",
  },
  context: {
    ground: "#E5A93B", // Warm Gold Amber / Mustard
    accent: "#1C1B19",
    companion: "#3FA796",
    secondary: "#F2EAD8",
  },
  conflict: {
    ground: "#B8322A", // Imperial Deep Red
    accent: "#F2EAD8",
    companion: "#F2C14E",
    secondary: "#1C1B19",
  },
  data: {
    ground: "#4E7A96", // Cold Steel Blue
    accent: "#E86A33",
    companion: "#F2EAD8",
    secondary: "#F2C14E",
  },
  digital: {
    ground: "#1E2226", // Dark Charcoal + Neon Accent
    accent: "#2CE6D2",
    companion: "#F58A1F",
    secondary: "#F2EAD8",
  },
  verdict: {
    ground: "#18181A", // Deep Ink Black + Gold Sunburst
    accent: "#F2C14E",
    companion: "#D93829",
    secondary: "#F2EAD8",
  },
} as const;

export type InvestigationBeatKey = keyof typeof INVESTIGATION_BEATS;

/**
 * Ported from vox-director/scripts/styles.py THEME_PRESETS.
 * Lets a composition override surface idiom/palette bias while keeping the
 * shared paper-collage mechanics intact.
 */
export const VOX_THEME_PRESETS = {
  "american-retro": {
    idiom: "american-retro",
    halftoneOpacity: 0.14,
    grainOpacity: 0.06,
    misregistrationPx: 2,
    defaultAccent: "#D13B2E",
  },
  "newsprint-editorial": {
    idiom: "newsprint-editorial",
    halftoneOpacity: 0.18,
    grainOpacity: 0.075,
    misregistrationPx: 2,
    defaultAccent: "#B8322A",
  },
  "swiss-modern": {
    idiom: "modern-flat",
    halftoneOpacity: 0.06,
    grainOpacity: 0.035,
    misregistrationPx: 0,
    defaultAccent: "#D13B2E",
  },
  "punk-zine": {
    idiom: "zine",
    halftoneOpacity: 0.22,
    grainOpacity: 0.08,
    misregistrationPx: 3,
    defaultAccent: "#F58A1F",
  },
  "soviet-constructivist": {
    idiom: "soviet-constructivist",
    halftoneOpacity: 0.15,
    grainOpacity: 0.06,
    misregistrationPx: 2,
    defaultAccent: "#D13B2E",
  },
  "atomic-age": {
    idiom: "atomic-age",
    halftoneOpacity: 0.14,
    grainOpacity: 0.05,
    misregistrationPx: 1.5,
    defaultAccent: "#3FA796",
  },
  "70s-groovy": {
    idiom: "70s-groovy",
    halftoneOpacity: 0.16,
    grainOpacity: 0.065,
    misregistrationPx: 2,
    defaultAccent: "#E86A33",
  },
} as const;

export type VoxThemeKey = keyof typeof VOX_THEME_PRESETS;

/**
 * Backwards-compatible surface & swatch aliases mapped to vox-director colors
 * so existing kit components remain type-safe without breaking downstream imports.
 */
export const ARCHIVAL_SURFACES = {
  manila: "#C8A27A",
  kraft: "#E5A93B",
  kraftDeep: "#B88A38",
  newsprint: "#F2EAD8",
  newsprintLight: "#FAF6EC",
  agedParchment: "#F2EAD8",
  mapTan: "#D8C3A5",
  mapSlate: "#4E7A96",
  deskTray: "#E9E1D0",
  deskOffWhite: "#F2EAD8",
  photoOlive: "#6F8E77",
} as const;

export const ARCHIVAL_SWATCHES = {
  manilaCream: COLLAGE_SWATCHES.newsprint,
  agedParchment: COLLAGE_SWATCHES.newsprint,
  kraft: "#E5A93B",
  kraftDeep: "#B88A38",
  newsprint: COLLAGE_SWATCHES.newsprint,
  labelPaper: COLLAGE_SWATCHES.newsprint,
  labelPaperLight: COLLAGE_SWATCHES.cutoutEdge,
  cutoutRim: COLLAGE_SWATCHES.cutoutEdge,
  ink: COLLAGE_SWATCHES.ink,
  inkMuted: COLLAGE_SWATCHES.inkMuted,
  signalRed: COLLAGE_SWATCHES.stampRed,
  crimsonChasm: "#B8322A",
  crimsonArrow: COLLAGE_SWATCHES.stampRed,
  crimsonDot: COLLAGE_SWATCHES.stampRed,
  maskingTape: COLLAGE_SWATCHES.washiTape,
  brassHighlight: "#F2C14E",
  brassMid: "#D4A034",
  brassShadow: "#7C5B18",
  stampPurple: COLLAGE_SWATCHES.cobalt,
  stampInk: "rgba(28, 27, 25, 0.88)",
  paperShadow: COLLAGE_SWATCHES.paperShadow,
  deepPaperShadow: COLLAGE_SWATCHES.deepPaperShadow,
} as const;
