import React from "react";
import { AbsoluteFill } from "remotion";
import { DossierStage } from "../investigation/DossierStage";
import { VIRAL_CASE_BEATS, ViralCaseBeatKey } from "./palette";

export type NoirStageProps = {
  beat: ViralCaseBeatKey;
  /** Deprecated legacy prop (ignored in ref.mp4 archival dark-desk style) */
  sunburst?: boolean;
  /** Show subtle open folder center crease on the dark desk */
  showFolderCrease?: boolean;
  cameraDrift?: boolean;
  children: React.ReactNode;
};

/**
 * Dark-desk archival evidence-board stage for `viral-case` (rebuilt from ref.mp4).
 * Uses low-key overhead tungsten lighting over matte dark desk surfaces so cream
 * manila folders, typewriter strips, B&W cutouts, brass pins, and crimson string pop.
 */
export const NoirStage: React.FC<NoirStageProps> = ({
  beat,
  showFolderCrease = false,
  cameraDrift = true,
  children,
}) => {
  const palette = VIRAL_CASE_BEATS[beat];

  return (
    <DossierStage
      surface="darkDesk"
      backgroundColor={palette.ground}
      showFolderCrease={showFolderCrease}
      showNewsprintPeek={false}
      cameraDrift={cameraDrift}
    >
      {/* Subtle dark-desk cutting-mat grid lines (very faint) */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          opacity: 0.06,
          backgroundImage:
            "linear-gradient(to right, rgba(217,210,190,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,210,190,0.4) 1px, transparent 1px)",
          backgroundSize: "100px 100px",
        }}
      />
      {children}
    </DossierStage>
  );
};
