import React from "react";
import { DossierStage } from "../investigation/DossierStage";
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
  /** Optional explicit layered paper stack arrangement & enter/exit direction (0-3) */
  stackVariant?: 0 | 1 | 2 | 3;
  /** Deprecated legacy prop (ignored in ref.mp4 archival dark-desk style) */
  sunburst?: boolean;
  /** Show subtle open folder center crease on the stacked manila dossier */
  showFolderCrease?: boolean;
  /** Animate background paper layers entering & exiting per scene (default true) */
  animateBackground?: boolean;
  cameraDrift?: boolean;
  children: React.ReactNode;
};

/**
 * Dark-desk animated multi-layered archival paper stack stage for `viral-case`:
 * Physically stacks real vintage newspapers, worn brown manila folders, crumpled kraft,
 * and coffee-stained parchment with stepped stop-motion ENTER & EXIT choreography per scene.
 */
export const NoirStage: React.FC<NoirStageProps> = ({
  beat,
  stackVariant,
  showFolderCrease = true,
  animateBackground = true,
  cameraDrift = true,
  children,
}) => {
  const palette = VIRAL_CASE_BEATS[beat];

  return (
    <DossierStage
      surface="darkDesk"
      backgroundColor={palette.ground}
      stackVariant={stackVariant ?? BEAT_VARIANT[beat]}
      showFolderCrease={showFolderCrease}
      layeredPaperStack
      animateBackground={animateBackground}
      cameraDrift={cameraDrift}
    >
      {children}
    </DossierStage>
  );
};
