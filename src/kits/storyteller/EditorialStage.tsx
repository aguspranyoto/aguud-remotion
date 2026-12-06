import React from "react";
import { AbsoluteFill } from "remotion";
import { STORYTELLER_PALETTE } from "./palette";

export type EditorialStageProps = {
  backgroundColor?: string;
  /** Subtle architectural dot grid for editorial depth */
  showGrid?: boolean;
  /** Optional bold vertical or top accent bar */
  accentBarColor?: string;
  children: React.ReactNode;
};

/**
 * Clean modern editorial stage for storyteller shorts (references/storyteller/reference.md §4).
 */
export const EditorialStage: React.FC<EditorialStageProps> = ({
  backgroundColor = STORYTELLER_PALETTE.white,
  showGrid = true,
  accentBarColor,
  children,
}) => {
  const isDark = backgroundColor === STORYTELLER_PALETTE.darkGround;

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      {showGrid ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: isDark ? 0.14 : 0.08,
            backgroundImage: `radial-gradient(${isDark ? "#FFFFFF" : "#141414"} 1.5px, transparent 1.5px)`,
            backgroundSize: "32px 32px",
          }}
        />
      ) : null}

      {accentBarColor ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 14,
            backgroundColor: accentBarColor,
            zIndex: 20,
          }}
        />
      ) : null}

      {children}
    </AbsoluteFill>
  );
};
