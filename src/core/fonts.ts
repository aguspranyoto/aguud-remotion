import { loadFont as loadInterTight } from "@remotion/google-fonts/InterTight";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";

export const { fontFamily: INTER_TIGHT } = loadInterTight("normal", {
  weights: ["500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const { fontFamily: ANTON } = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin"],
});
