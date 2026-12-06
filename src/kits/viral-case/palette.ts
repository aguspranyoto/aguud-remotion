export const VIRAL_CASE_BEATS = {
  hook: { ground: "#241A12", accent: "#E04A3A", companion: "#5B8DD6" },
  context: { ground: "#3A2A0E", accent: "#F2EAD8", companion: "#4ABFAE" },
  conflict: { ground: "#431210", accent: "#F2EAD8", companion: "#F2C14E" },
  data: { ground: "#1A2736", accent: "#F07A45", companion: "#F2EAD8" },
  digital: { ground: "#121417", accent: "#2CE6D2", companion: "#F58A1F" },
  verdict: { ground: "#0E0E10", accent: "#F2C14E", companion: "#D93829" },
} as const;

export type ViralCaseBeatKey = keyof typeof VIRAL_CASE_BEATS;
