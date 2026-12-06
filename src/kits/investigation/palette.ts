export const INVESTIGATION_BEATS = {
  hook: { ground: "#C8A27A", accent: "#D13B2E", companion: "#2962A8" },
  context: { ground: "#E5A93B", accent: "#1C1B19", companion: "#3FA796" },
  conflict: { ground: "#B8322A", accent: "#F2EAD8", companion: "#F2C14E" },
  data: { ground: "#4E7A96", accent: "#E86A33", companion: "#F2EAD8" },
  digital: { ground: "#1E2226", accent: "#2CE6D2", companion: "#F58A1F" },
  verdict: { ground: "#18181A", accent: "#F2C14E", companion: "#D93829" },
} as const;

export type InvestigationBeatKey = keyof typeof INVESTIGATION_BEATS;

export const COLLAGE_SWATCHES = {
  newsprint: "#F2EAD8",
  cutoutEdge: "#FAF6EC",
  ink: "#1C1B19",
  stampRed: "#C83226",
  cobalt: "#2962A8",
  gold: "#F2C14E",
  teal: "#3FA796",
  washiTape: "rgba(232, 213, 183, 0.82)",
  paperShadow: "0 12px 18px rgba(15, 12, 10, 0.38)",
} as const;
