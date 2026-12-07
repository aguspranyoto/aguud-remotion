import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COURIER_PRIME } from "../../core/fonts";
import { ARCHIVAL_SWATCHES } from "./palette";
import { steppedProgress } from "./stopMotion";

export type TornBannerProps = {
  /** Primary ALL-CAPS documentary header text (1-3 words) */
  lead: string;
  /** Optional contrasting crimson ALL-CAPS word */
  accent?: string;
  accentColor?: string;
  rotationDeg?: number;
  withTape?: boolean;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Compact archival typewriter header strip pinned at top safe zone (rebuilt from ref.mp4).
 * Replaces the old loud pop-art poster banner with a documentary taped paper label strip.
 */
export const TornBanner: React.FC<TornBannerProps> = ({
  lead,
  accent,
  accentColor = ARCHIVAL_SWATCHES.signalRed,
  rotationDeg = -1.2,
  withTape = true,
  delayFrames = 3,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;

  const p = steppedProgress(frame, delayFrames, 9, 3);
  const translateY = interpolate(p, [0, 1], [-22, 0]);
  const opacity = p > 0 ? 1 : 0;

  const fontSize = isLandscape ? 38 : 42;

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 54 : 118,
        left: isLandscape ? 72 : 56,
        right: isLandscape ? 72 : 56,
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        opacity,
        transform: `translateY(${translateY}px) rotate(${rotationDeg}deg)`,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
          padding: isLandscape ? "14px 34px" : "16px 32px",
          boxShadow: ARCHIVAL_SWATCHES.paperShadow,
          border: "1px solid rgba(28, 27, 25, 0.1)",
          clipPath:
            "polygon(0% 4%, 3% 0%, 97% 2%, 100% 6%, 99% 96%, 96% 100%, 2% 98%, 0% 94%)",
        }}
      >
        <div
          style={{
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize,
            lineHeight: 1.05,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: ARCHIVAL_SWATCHES.ink,
            textAlign: "center",
          }}
        >
          {lead}
          {accent ? (
            <>
              {" "}
              <span style={{ color: accentColor }}>{accent}</span>
            </>
          ) : null}
        </div>
      </div>

      {/* Translucent yellowed masking tape */}
      {withTape ? (
        <div
          style={{
            position: "absolute",
            top: -16,
            left: "50%",
            width: 112,
            height: 26,
            backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
            transform: "translateX(-50%) rotate(-2deg)",
            boxShadow: "0 2px 6px rgba(22,18,14,0.18)",
          }}
        />
      ) : null}
    </div>
  );
};
