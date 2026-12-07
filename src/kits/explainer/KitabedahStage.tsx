import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { KITABEDAH_PALETTE } from "./palette";

export type KitabedahStageProps = {
  children?: React.ReactNode;
  /** Optional HUD layer rendered above the top studio fade */
  hud?: React.ReactNode;
  /** Height of the top soft fade from #FBFCFA to transparent (default 430 on 9:16, 280 on 16:9) */
  topFadeHeight?: number;
  /** Disable top fade (e.g. for pure white card-only scenes) */
  noTopFade?: boolean;
  /** Optional deterministic impact shake intensity in px (0 = still) */
  shakePx?: number;
  /** Optional full-stage darkroom dim overlay (0..1, e.g. 0.58 during power blackout) */
  dimOpacity?: number;
  /** Keep stage background transparent when layering over VideoShell persistentStage */
  transparentCanvas?: boolean;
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
  dimOpacity = 0,
  transparentCanvas = false,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;
  const resolvedFadeHeight = topFadeHeight ?? (isLandscape ? 280 : 430);

  // Deterministic pseudo-random shake for impact beats (NGEEENG!, JEGLEK!, GIGIT!)
  const dx = shakePx > 0 ? Math.sin(frame * 2.9) * shakePx : 0;
  const dy = shakePx > 0 ? Math.cos(frame * 3.7) * shakePx * 0.7 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: transparentCanvas ? "transparent" : KITABEDAH_PALETTE.canvas,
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
      {!noTopFade && dimOpacity < 0.05 ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: resolvedFadeHeight,
            pointerEvents: "none",
            zIndex: 25,
            background: `linear-gradient(180deg, ${KITABEDAH_PALETTE.canvas} 0%, ${KITABEDAH_PALETTE.canvas} 68%, rgba(251, 252, 250, 0.42) 86%, rgba(251, 252, 250, 0) 100%)`,
          }}
        />
      ) : null}

      {/* Optional full-stage darkroom dim overlay (sits under HUD, above 3D canvas) */}
      {dimOpacity > 0.005 ? (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(16, 20, 26, ${Math.min(1, Math.max(0, dimOpacity)).toFixed(3)})`,
            pointerEvents: "none",
            zIndex: 28,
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
