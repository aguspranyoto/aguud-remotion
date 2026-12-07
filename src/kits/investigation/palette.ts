/**
 * Archival Stop-Motion Dossier palette sampled directly from ref.mp4.
 * ~90% warm archival paper / kraft / vintage cartography / monochrome B&W,
 * ~10% surgical crimson accent (#B62E22 / #C0412D) + antique brass pushpins.
 */
export const ARCHIVAL_SURFACES = {
  manila: "#D9D2BE",
  kraft: "#BCA887",
  kraftDeep: "#B29266",
  newsprint: "#BBB3A7",
  newsprintLight: "#CCC6BA",
  agedParchment: "#D7CBB7",
  mapTan: "#B29E81",
  mapSlate: "#A49F8F",
  deskTray: "#CFCBC0",
  deskOffWhite: "#D5D1C5",
  photoOlive: "#989885",
} as const;

export const ARCHIVAL_SWATCHES = {
  manilaCream: "#D9D2BE",
  agedParchment: "#D7CBB7",
  kraft: "#BCA887",
  kraftDeep: "#B29266",
  newsprint: "#CCC6BA",
  labelPaper: "#D0CBC2",
  labelPaperLight: "#E2DDD2",
  cutoutRim: "#F0ECE1",
  ink: "#1C1B19",
  inkMuted: "rgba(28, 27, 25, 0.56)",
  /** Surgical Signal Red — primary focal accent across ref.mp4 */
  signalRed: "#B62E22",
  crimsonChasm: "#C0412D",
  crimsonArrow: "#A53A29",
  crimsonDot: "#AD2014",
  /** Translucent yellowed masking tape */
  maskingTape: "rgba(197, 173, 108, 0.76)",
  /** Antique brass pushpin metallic tones */
  brassHighlight: "#C9AD6A",
  brassMid: "#9A7B3E",
  brassShadow: "#5D4623",
  /** Archival boxed rubber stamp inks */
  stampPurple: "rgba(91, 82, 122, 0.78)",
  stampInk: "rgba(28, 27, 25, 0.82)",
  /** Overhead studio rostrum drop shadows */
  paperShadow: "6px 10px 16px rgba(22, 18, 14, 0.32)",
  deepPaperShadow: "8px 14px 22px rgba(10, 8, 6, 0.48)",
} as const;

/**
 * Daylight archival beat progression for `investigation` (maps to ref.mp4 surfaces).
 */
export const INVESTIGATION_BEATS = {
  hook: {
    ground: ARCHIVAL_SURFACES.manila,
    accent: ARCHIVAL_SWATCHES.signalRed,
    companion: ARCHIVAL_SWATCHES.kraft,
  },
  context: {
    ground: ARCHIVAL_SURFACES.kraft,
    accent: ARCHIVAL_SWATCHES.signalRed,
    companion: ARCHIVAL_SURFACES.agedParchment,
  },
  conflict: {
    ground: ARCHIVAL_SURFACES.mapTan,
    accent: ARCHIVAL_SWATCHES.crimsonChasm,
    companion: ARCHIVAL_SURFACES.mapSlate,
  },
  data: {
    ground: ARCHIVAL_SURFACES.deskOffWhite,
    accent: ARCHIVAL_SWATCHES.crimsonDot,
    companion: ARCHIVAL_SURFACES.manila,
  },
  digital: {
    ground: ARCHIVAL_SURFACES.deskTray,
    accent: ARCHIVAL_SWATCHES.crimsonArrow,
    companion: ARCHIVAL_SURFACES.kraft,
  },
  verdict: {
    ground: ARCHIVAL_SURFACES.newsprint,
    accent: ARCHIVAL_SWATCHES.signalRed,
    companion: ARCHIVAL_SURFACES.agedParchment,
  },
} as const;

export type InvestigationBeatKey = keyof typeof INVESTIGATION_BEATS;

/**
 * Backwards-compatible alias mapped to the new ref.mp4 archival palette.
 */
export const COLLAGE_SWATCHES = {
  newsprint: ARCHIVAL_SWATCHES.labelPaperLight,
  cutoutEdge: ARCHIVAL_SWATCHES.cutoutRim,
  ink: ARCHIVAL_SWATCHES.ink,
  stampRed: ARCHIVAL_SWATCHES.signalRed,
  cobalt: "#5B527A",
  gold: ARCHIVAL_SWATCHES.brassMid,
  teal: ARCHIVAL_SURFACES.mapSlate,
  washiTape: ARCHIVAL_SWATCHES.maskingTape,
  paperShadow: ARCHIVAL_SWATCHES.paperShadow,
} as const;
