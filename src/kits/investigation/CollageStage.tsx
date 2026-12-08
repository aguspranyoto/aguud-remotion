import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { GeometricScraps } from "./GeometricScraps";
import {
  computeCameraMove,
  impactShake,
  VoxCameraMove,
} from "./motion";
import {
  COLLAGE_SWATCHES,
  INVESTIGATION_BEATS,
  InvestigationBeatKey,
  VOX_THEME_PRESETS,
  VoxThemeKey,
} from "./palette";
import { PaperConfetti } from "./PaperConfetti";

export type CollageStageProps = {
  /** Beat key to pick default bold flat paper ground & accents */
  beat?: InvestigationBeatKey;
  /** Explicit background color override */
  backgroundColor?: string;
  /** Optional explicit accent / companion overrides for scraps & confetti */
  accentColor?: string;
  companionColor?: string;
  /** Theme preset from vox-director styles.py */
  theme?: VoxThemeKey;
  /** Flat-safe 2D camera move (vary across adjacent beats; static for payoff) */
  cameraMove?: VoxCameraMove;
  /** Optional frame where an impact shake fires */
  impactFrame?: number;
  /** Render rotating sunburst rays (great for payoff/verdict beats) */
  sunburst?: boolean;
  sunburstColor?: string;
  /** Halftone dot vignette around edges (default true) */
  halftone?: boolean;
  /** Drifting torn-paper confetti overlay (default true) */
  confetti?: boolean;
  /** Scattered geometric paper scraps around margins (default true) */
  scraps?: boolean;
  scrapsVariant?: 0 | 1 | 2 | 3;
  /** Subtle faint broadsheet/paper texture (default true) */
  newsprintTexture?: boolean;
  /** Optional dark vignette for NoirStage / dark-mood beats */
  darkVignette?: boolean;
  children: React.ReactNode;
};

/**
 * Bold flat colored paper ground + Ben-Day halftone vignette + rotating sunburst +
 * geometric paper scraps + drifting confetti + uncoated paper grain
 * (ported from Alisa0808/vox-director).
 */
export const CollageStage: React.FC<CollageStageProps> = ({
  beat = "hook",
  backgroundColor,
  accentColor,
  companionColor,
  theme = "american-retro",
  cameraMove = "push_in",
  impactFrame,
  sunburst = false,
  sunburstColor = COLLAGE_SWATCHES.gold,
  halftone = true,
  confetti = true,
  scraps = true,
  scrapsVariant = 0,
  newsprintTexture = true,
  darkVignette = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const beatSpec = INVESTIGATION_BEATS[beat];
  const themeSpec = VOX_THEME_PRESETS[theme];

  const bg = backgroundColor ?? beatSpec.ground;
  const accent = accentColor ?? beatSpec.accent;
  const companion = companionColor ?? beatSpec.companion;

  const rayRotation = interpolate(frame, [0, 150], [0, 14]);
  const cam = computeCameraMove(frame, durationInFrames, cameraMove);
  const shake =
    impactFrame !== undefined ? impactShake(frame, impactFrame, 9) : { x: 0, y: 0 };

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      {/* Subtle diagonal printed newsprint / paper-fiber texture */}
      {newsprintTexture ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: 0.06,
            backgroundImage:
              "repeating-linear-gradient(-12deg, rgba(28,27,25,0.22) 0px, rgba(28,27,25,0.22) 1px, transparent 1px, transparent 18px)",
          }}
        />
      ) : null}

      {/* Optional radiating sunburst rays (starburst from motion.py) */}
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
              width: "240%",
              height: "240%",
              transform: `rotate(${rayRotation}deg)`,
              background: `repeating-conic-gradient(from 0deg, ${sunburstColor} 0deg 10deg, transparent 10deg 20deg)`,
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* Coarse Ben-Day halftone dot vignette */}
      {halftone ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: themeSpec.halftoneOpacity,
            backgroundImage: "radial-gradient(#1C1B19 2px, transparent 2px)",
            backgroundSize: "14px 14px",
            maskImage:
              "radial-gradient(circle at center, transparent 38%, black 100%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, transparent 38%, black 100%)",
          }}
        />
      ) : null}

      {/* Optional dark vignette for viral-case dark-mood beats */}
      {darkVignette ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            background:
              "radial-gradient(circle at 50% 44%, transparent 32%, rgba(0, 0, 0, 0.56) 100%)",
          }}
        />
      ) : null}

      {/* Camera-moved collage stage */}
      <AbsoluteFill
        style={{
          transform: `translate(${(cam.translateX + shake.x).toFixed(2)}px, ${(cam.translateY + shake.y).toFixed(2)}px) scale(${cam.scale.toFixed(4)})`,
          transformOrigin: "center center",
        }}
      >
        {scraps ? (
          <GeometricScraps
            variant={scrapsVariant}
            accentColor={accent}
            companionColor={companion}
          />
        ) : null}

        {children}
      </AbsoluteFill>

      {/* Drifting paper confetti overlay */}
      {confetti ? (
        <PaperConfetti
          seed={7 + scrapsVariant * 13}
          colors={[
            COLLAGE_SWATCHES.gold,
            COLLAGE_SWATCHES.newsprint,
            accent,
            companion,
          ]}
          opacity={0.78}
        />
      ) : null}

      {/* Uncoated paper grain overlay */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: themeSpec.grainOpacity,
          pointerEvents: "none",
          mixBlendMode: "overlay",
        }}
      >
        <filter id="aguud-vox-collage-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter="url(#aguud-vox-collage-grain)"
        />
      </svg>
    </AbsoluteFill>
  );
};
