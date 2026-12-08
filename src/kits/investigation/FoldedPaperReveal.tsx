import React from "react";
import { useCurrentFrame } from "remotion";
import { DOT_GRID_PALETTE } from "./dotGridPalette";
import { computeBreathing } from "./motion";

export type FoldOrigin = "center" | "left" | "right" | "top";

export type FoldedPaperRevealProps = {
  delayFrames?: number;
  durationFrames?: number;
  foldOrigin?: FoldOrigin;
  tornEdges?: boolean;
  rotationDeg?: number;
  chromaticShadow?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

const TORN_EDGE_CLIP =
  "polygon(1% 2%, 18% 0.5%, 42% 1.8%, 68% 0.4%, 99% 1.5%, 99.6% 28%, 98.5% 58%, 99.5% 88%, 98.8% 99%, 74% 98.4%, 46% 99.6%, 18% 98.6%, 0.8% 99.2%, 0.4% 70%, 1.2% 38%)";

const STEP_CLIPS = [
  "polygon(48% 48%, 52% 48%, 52% 52%, 48% 52%)",
  "polygon(30% 24%, 68% 20%, 74% 72%, 28% 76%)",
  "polygon(12% 10%, 84% 8%, 88% 86%, 10% 90%)",
  "polygon(2% 2%, 82% 1%, 98% 22%, 98% 98%, 16% 99%, 1% 80%)",
  TORN_EDGE_CLIP,
] as const;

/**
 * 12 fps stop-motion origami / creased-paper unfold reveal (matched 1:1 to
 * frames 0004-0006, 0008-0010, 0012-0014 in ref-viral-case-and-investigation).
 * Paper flaps share exact vertex coordinates with the expanding polygonal opening.
 */
export const FoldedPaperReveal: React.FC<FoldedPaperRevealProps> = ({
  delayFrames = 4,
  durationFrames = 18,
  tornEdges = true,
  rotationDeg = 0,
  chromaticShadow = true,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const local = frame - delayFrames;

  if (local < 0) {
    return (
      <div style={{ opacity: 0, ...style }}>
        {children}
      </div>
    );
  }

  const raw = Math.max(0, Math.min(1, local / Math.max(1, durationFrames)));
  // Quantize to 5 tactile stop-motion unfold steps (0..4)
  const step = raw >= 1 ? 4 : Math.min(3, Math.floor(raw * 4));
  const breath = computeBreathing(frame, 11, 0.3, 0.005);

  const scale = step === 0 ? 0.92 : step === 1 ? 0.96 : step === 2 ? 0.99 : breath.scaleMult;
  const clipPath =
    step === 4 ? (tornEdges ? TORN_EDGE_CLIP : undefined) : STEP_CLIPS[step];

  return (
    <div
      style={{
        position: "relative",
        transform: `scale(${scale.toFixed(4)}) rotate(${(rotationDeg + (step === 4 ? breath.rotateDelta : 0)).toFixed(2)}deg)`,
        filter: chromaticShadow
          ? `drop-shadow(1.5px 0 0 ${DOT_GRID_PALETTE.chromaticRed}) drop-shadow(-1.5px 0 0 ${DOT_GRID_PALETTE.chromaticCyan}) drop-shadow(0 14px 24px rgba(15, 14, 12, 0.24))`
          : "drop-shadow(0 14px 24px rgba(15, 14, 12, 0.24))",
        ...style,
      }}
    >
      {/* Revealed Content */}
      <div
        style={{
          position: "relative",
          clipPath,
        }}
      >
        {children}
      </div>

      {/* Attached Origami Creased Paper Flaps (steps 0..3) */}
      {step < 4 ? (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            overflow: "visible",
            zIndex: 8,
          }}
        >
          <defs>
            <linearGradient id="fold-light" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8F7F3" />
              <stop offset="100%" stopColor="#E1DFD7" />
            </linearGradient>
            <linearGradient id="fold-mid" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFECE5" />
              <stop offset="100%" stopColor="#CFCBC0" />
            </linearGradient>
            <linearGradient id="fold-dark" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#DFDDD4" />
              <stop offset="100%" stopColor="#BDBAB0" />
            </linearGradient>
          </defs>

          {step === 0 ? (
            <g>
              {/* Closed folded white paper packet */}
              <polygon points="24,18 56,14 52,52 22,56" fill="url(#fold-light)" stroke="#D0CEC5" strokeWidth="0.4" />
              <polygon points="56,14 80,24 76,58 52,52" fill="url(#fold-mid)" stroke="#C6C3B8" strokeWidth="0.4" />
              <polygon points="22,56 52,52 48,86 26,80" fill="url(#fold-mid)" stroke="#C6C3B8" strokeWidth="0.4" />
              <polygon points="52,52 76,58 72,84 48,86" fill="url(#fold-dark)" stroke="#B8B5AA" strokeWidth="0.4" />
            </g>
          ) : null}

          {step === 1 ? (
            <g>
              {/* 4 attached creased flaps peeling from polygon(30,24 68,20 74,72 28,76) */}
              <polygon points="30,24 68,20 62,4 20,8" fill="url(#fold-light)" stroke="#D4D2C9" strokeWidth="0.35" />
              <polygon points="68,20 74,72 94,64 88,12" fill="url(#fold-mid)" stroke="#C6C3B8" strokeWidth="0.35" />
              <polygon points="74,72 28,76 22,94 82,90" fill="url(#fold-dark)" stroke="#BDBAB0" strokeWidth="0.35" />
              <polygon points="28,76 30,24 8,30 10,82" fill="url(#fold-mid)" stroke="#C6C3B8" strokeWidth="0.35" />
            </g>
          ) : null}

          {step === 2 ? (
            <g>
              {/* 3 attached flaps along edges of polygon(12,10 84,8 88,86 10,90) */}
              <polygon points="12,10 54,9 46,-4 4,-2" fill="url(#fold-light)" stroke="#D4D2C9" strokeWidth="0.35" />
              <polygon points="84,8 88,86 102,74 98,18" fill="url(#fold-mid)" stroke="#C6C3B8" strokeWidth="0.35" />
              <polygon points="10,90 12,10 -2,22 0,80" fill="url(#fold-dark)" stroke="#BDBAB0" strokeWidth="0.35" />
            </g>
          ) : null}

          {step === 3 ? (
            <g>
              {/* 2 subtle corner paper folds curling back (1:1 with frame_0005 & frame_0013) */}
              <polygon points="82,1 98,22 80,20" fill="url(#fold-light)" stroke="#CFCBC0" strokeWidth="0.35" />
              <polygon points="1,80 16,99 18,78" fill="url(#fold-mid)" stroke="#C6C3B8" strokeWidth="0.35" />
            </g>
          ) : null}
        </svg>
      ) : null}
    </div>
  );
};
