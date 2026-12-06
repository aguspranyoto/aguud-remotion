import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLLAGE_SWATCHES } from "./palette";

export type CollageStageProps = {
  backgroundColor: string;
  /** Render rotating gold sunburst rays (used for verdict / payoff beats) */
  sunburst?: boolean;
  sunburstColor?: string;
  /** Halftone dot vignette around edges */
  halftone?: boolean;
  children: React.ReactNode;
};

/**
 * Flat saturated paper ground + halftone vignette + uncoated paper grain
 * for investigation & viral-case paper-collage shorts.
 */
export const CollageStage: React.FC<CollageStageProps> = ({
  backgroundColor,
  sunburst = false,
  sunburstColor = COLLAGE_SWATCHES.gold,
  halftone = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const rayRotation = interpolate(frame, [0, 150], [0, 14]);

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      {/* Optional radiating sunburst rays */}
      {sunburst ? (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            opacity: 0.24,
          }}
        >
          <div
            style={{
              width: "220%",
              height: "220%",
              transform: `rotate(${rayRotation}deg)`,
              background: `repeating-conic-gradient(from 0deg, ${sunburstColor} 0deg 10deg, transparent 10deg 20deg)`,
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* Subtle halftone dot vignette */}
      {halftone ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: 0.12,
            backgroundImage:
              "radial-gradient(#1C1B19 1.6px, transparent 1.6px)",
            backgroundSize: "14px 14px",
            maskImage:
              "radial-gradient(circle at center, transparent 42%, black 100%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, transparent 42%, black 100%)",
          }}
        />
      ) : null}

      {children}

      {/* Uncoated paper grain overlay (~5%) */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.055,
          pointerEvents: "none",
          mixBlendMode: "overlay",
        }}
      >
        <filter id="aguud-collage-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#aguud-collage-grain)" />
      </svg>
    </AbsoluteFill>
  );
};
