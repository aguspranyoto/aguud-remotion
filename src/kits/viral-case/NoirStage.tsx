import React from "react";
import { AbsoluteFill } from "remotion";
import { CollageStage } from "../investigation/CollageStage";
import { VIRAL_CASE_BEATS, ViralCaseBeatKey } from "./palette";

export type NoirStageProps = {
  beat: ViralCaseBeatKey;
  sunburst?: boolean;
  children: React.ReactNode;
};

/**
 * Dark flat paper ground stage locked to viral-case true-crime progression.
 * Never uses light/cream grounds — cream is reserved for banners & cut-out rims.
 */
export const NoirStage: React.FC<NoirStageProps> = ({
  beat,
  sunburst = false,
  children,
}) => {
  const palette = VIRAL_CASE_BEATS[beat];

  return (
    <CollageStage
      backgroundColor={palette.ground}
      sunburst={sunburst}
      sunburstColor={palette.accent}
      halftone
    >
      {/* Subtle noir vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.04) 0%, rgba(0,0,0,0.42) 100%)",
        }}
      />
      {children}
    </CollageStage>
  );
};
