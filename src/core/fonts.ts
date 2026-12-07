import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadInterTight } from "@remotion/google-fonts/InterTight";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadCourierPrime } from "@remotion/google-fonts/CourierPrime";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";

export const { fontFamily: INTER } = loadInter("normal", {
  weights: ["500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const { fontFamily: JETBRAINS_MONO } = loadJetBrainsMono("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: INTER_TIGHT } = loadInterTight("normal", {
  weights: ["500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const { fontFamily: ANTON } = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const { fontFamily: COURIER_PRIME } = loadCourierPrime("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

export const { fontFamily: OSWALD } = loadOswald("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});
