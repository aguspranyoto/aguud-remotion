import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { KITABEDAH_PALETTE } from "./palette";

export type KitabedahStageProps = {
  children?: React.ReactNode;
  /** Optional HUD layer rendered above the top studio fade */
  hud?: React.ReactNode;
  /** Height of the top soft fade from #FBFCFA to transparent (default 620 on 9:16, 340 on 16:9) */
  topFadeHeight?: number;
  /** Disable top fade (e.g. for pure white card-only scenes) */
  noTopFade?: boolean;
  /** Optional deterministic impact shake intensity in px (0 = still) */
  shakePx?: number;
};

/**
 * Clean studio off-white (#FBFCFA) canvas matching kitabedah.id films 100%.
 * - Zero warm cream tint, zero paper grain, zero vignette.
 * - Soft top gradient blend keeps Header + TelemetryBar crisp over full-bleed 2D/3D cutaways.
 */
export const KitabedahStage: React.FC<KitabedahStageProps> = ({
  children,
  hud,
  topFadeHeight,
  noTopFade = false,
  shakePx = 0,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;
  const resolvedFadeHeight = topFadeHeight ?? (isLandscape ? 340 : 620);

  // Deterministic pseudo-random shake for impact beats (NGEEENG!, JEGLEK!, GIGIT!)
  const dx = shakePx > 0 ? Math.sin(frame * 2.9) * shakePx : 0;
  const dy = shakePx > 0 ? Math.cos(frame * 3.7) * shakePx * 0.7 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: KITABEDAH_PALETTE.canvas,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed cutaway / 3D / illustration stage */}
      <AbsoluteFill
        style={{
          transform:
            shakePx > 0
              ? `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`
              : undefined,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Soft top studio gradient fade so HUD floats cleanly over zoomed cutaways */}
      {!noTopFade ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: resolvedFadeHeight,
            pointerEvents: "none",
            zIndex: 25,
            background: `linear-gradient(180deg, ${KITABEDAH_PALETTE.canvas} 0%, ${KITABEDAH_PALETTE.canvas} 64%, rgba(251, 252, 250, 0.35) 82%, rgba(251, 252, 250, 0) 100%)`,
          }}
        />
      ) : null}

      {/* Top HUD slot (KitabedahHeader + TelemetryBar) */}
      {hud ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 35,
          }}
        >
          {hud}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
