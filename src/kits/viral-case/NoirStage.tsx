import React from "react";
import { CollageStage } from "../investigation/CollageStage";
import { VoxCameraMove } from "../investigation/motion";
import { COLLAGE_SWATCHES, VoxThemeKey } from "../investigation/palette";
import { VIRAL_CASE_BEATS, ViralCaseBeatKey } from "./palette";

const BEAT_VARIANT: Record<ViralCaseBeatKey, 0 | 1 | 2 | 3> = {
  hook: 0,
  context: 1,
  conflict: 2,
  data: 3,
  digital: 1,
  verdict: 2,
};

export type NoirStageProps = {
  beat: ViralCaseBeatKey;
  /** Flat-safe 2D camera move (vary per adjacent beat; static on payoff) */
  cameraMove?: VoxCameraMove;
  /** Optional frame where impact camera shake fires */
  impactFrame?: number;
  /** Theme preset from vox-director styles.py */
  theme?: VoxThemeKey;
  /** Rotating sunburst rays (defaults to true on verdict beat) */
  sunburst?: boolean;
  sunburstColor?: string;
  halftone?: boolean;
  confetti?: boolean;
  scraps?: boolean;
  scrapsVariant?: 0 | 1 | 2 | 3;
  /** Backwards-compatible aliases */
  stackVariant?: 0 | 1 | 2 | 3;
  showFolderCrease?: boolean;
  animateBackground?: boolean;
  cameraDrift?: boolean;
  children: React.ReactNode;
};

/**
 * Dark-mood vox-director paper-collage stage for `viral-case`:
 * Bold flat dark-graded colored paper grounds + halftone vignette + geometric scraps +
 * drifting paper confetti + optional sunburst rays + uncoated paper grain.
 */
export const NoirStage: React.FC<NoirStageProps> = ({
  beat,
  cameraMove,
  impactFrame,
  theme = "american-retro",
  sunburst,
  sunburstColor,
  halftone = true,
  confetti = true,
  scraps = true,
  scrapsVariant,
  stackVariant,
  cameraDrift = true,
  children,
}) => {
  const palette = VIRAL_CASE_BEATS[beat];
  const resolvedMove: VoxCameraMove =
    cameraMove ?? (cameraDrift ? "push_in" : "static");
  const resolvedVariant = scrapsVariant ?? stackVariant ?? BEAT_VARIANT[beat];
  const showSunburst = sunburst ?? beat === "verdict";

  return (
    <CollageStage
      backgroundColor={palette.ground}
      accentColor={palette.accent}
      companionColor={palette.companion}
      theme={theme}
      cameraMove={resolvedMove}
      impactFrame={impactFrame}
      sunburst={showSunburst}
      sunburstColor={sunburstColor ?? COLLAGE_SWATCHES.gold}
      halftone={halftone}
      confetti={confetti}
      scraps={scraps}
      scrapsVariant={resolvedVariant}
      darkVignette
    >
      {children}
    </CollageStage>
  );
};
