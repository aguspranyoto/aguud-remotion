import React from "react";
import { AbsoluteFill } from "remotion";
import { EXPLAINER_PALETTE } from "./palette";

export type PaperStageProps = {
  children: React.ReactNode;
  backgroundColor?: string;
};

/**
 * Warm cream paper canvas with subtle top-left highlight and 5% paper grain
 * matching references/explainer/reference.md §2.
 */
export const PaperStage: React.FC<PaperStageProps> = ({
  children,
  backgroundColor = EXPLAINER_PALETTE.paper,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      {/* Soft top-left paper lighting & gentle vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 20% 15%, rgba(255,255,255,0.42) 0%, rgba(240,230,221,0) 58%, rgba(30,30,30,0.06) 100%)",
          pointerEvents: "none",
        }}
      />

      {children}

      {/* Fine paper grain overlay (~5% opacity) */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.05,
          pointerEvents: "none",
          mixBlendMode: "multiply",
        }}
      >
        <filter id="aguud-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#aguud-paper-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
