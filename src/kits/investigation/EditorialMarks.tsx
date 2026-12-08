import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { DOT_GRID_PALETTE } from "./dotGridPalette";
import { FoldedTextReveal } from "./FoldedTextReveal";

const SWEEP_EASE = Easing.bezier(0.22, 1, 0.36, 1);

export type HighlighterSweepProps = {
  width: number | string;
  height?: number;
  orientation?: "horizontal" | "vertical";
  delayFrames?: number;
  durationFrames?: number;
  color?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

/**
 * Neon lime-yellow marker highlight sweep (#C8FF3D) with organic rough paper edges.
 */
export const HighlighterSweep: React.FC<HighlighterSweepProps> = ({
  width,
  height = 56,
  orientation = "horizontal",
  delayFrames = 4,
  durationFrames = 14,
  color = DOT_GRID_PALETTE.highlighter,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delayFrames);
  const raw = Math.max(0, Math.min(1, local / Math.max(1, durationFrames)));
  const p = SWEEP_EASE(raw);

  const clipPath =
    orientation === "vertical"
      ? `inset(0% 0% ${((1 - p) * 100).toFixed(1)}% 0%)`
      : `inset(0% ${((1 - p) * 100).toFixed(1)}% 0% 0%)`;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        width,
        minHeight: height,
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: color,
          clipPath:
            raw >= 0.98
              ? "polygon(0.5% 4%, 99% 0%, 100% 94%, 96% 100%, 1% 96%, 0% 84%)"
              : clipPath,
          boxShadow: `0 2px 0 ${DOT_GRID_PALETTE.highlighterDark}`,
        }}
      />
      {children ? (
        <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
          {children}
        </div>
      ) : null}
    </div>
  );
};

export type RedMarkerVariant =
  | "circle"
  | "underline"
  | "divider-vertical"
  | "squiggle"
  | "arrow";

export type RedMarkerStrokeProps = {
  variant: RedMarkerVariant;
  width: number;
  height: number;
  strokeWidth?: number;
  delayFrames?: number;
  durationFrames?: number;
  color?: string;
  style?: React.CSSProperties;
};

const RED_PATHS: Record<RedMarkerVariant, { d: string; len: number }> = {
  circle: {
    d: "M 48 16 C 120 4, 240 12, 266 78 C 288 134, 224 194, 132 192 C 42 190, 8 138, 16 74 C 24 28, 76 14, 146 22",
    len: 760,
  },
  underline: {
    d: "M 6 18 Q 140 8, 286 16",
    len: 310,
  },
  "divider-vertical": {
    d: "M 16 6 C 22 140, 10 260, 18 390 C 24 510, 12 630, 16 780",
    len: 800,
  },
  squiggle: {
    d: "M 8 110 C 64 18, 136 162, 198 76 C 234 28, 268 118, 294 64",
    len: 480,
  },
  arrow: {
    d: "M 10 90 C 90 92, 180 68, 264 36 M 234 22 L 268 35 L 246 66",
    len: 360,
  },
};

/**
 * Hand-drawn crimson marker stroke (#C81D25) that animates on via stroke-dashoffset.
 */
export const RedMarkerStroke: React.FC<RedMarkerStrokeProps> = ({
  variant,
  width,
  height,
  strokeWidth = 5.5,
  delayFrames = 6,
  durationFrames = 18,
  color = DOT_GRID_PALETTE.markerRed,
  style,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delayFrames);
  const raw = Math.max(0, Math.min(1, local / Math.max(1, durationFrames)));
  const p = SWEEP_EASE(raw);

  const spec = RED_PATHS[variant];
  const viewBox =
    variant === "divider-vertical"
      ? "0 0 36 790"
      : variant === "underline"
        ? "0 0 296 32"
        : variant === "squiggle" || variant === "arrow"
          ? "0 0 300 130"
          : "0 0 290 206";

  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox}
      preserveAspectRatio="none"
      style={{
        overflow: "visible",
        pointerEvents: "none",
        ...style,
      }}
    >
      <path
        d={spec.d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={spec.len}
        strokeDashoffset={spec.len * (1 - p)}
      />
    </svg>
  );
};

export type DashedGuidePathProps = {
  variant?: "horizontal" | "vertical" | "arc" | "trend";
  width: number;
  height: number;
  delayFrames?: number;
  durationFrames?: number;
  color?: string;
  style?: React.CSSProperties;
};

/**
 * Animated dashed editorial guide line / trend line with subtle RGB chromatic fringe.
 */
export const DashedGuidePath: React.FC<DashedGuidePathProps> = ({
  variant = "horizontal",
  width,
  height,
  delayFrames = 2,
  durationFrames = 22,
  color = DOT_GRID_PALETTE.gridDot,
  style,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delayFrames);
  const raw = Math.max(0, Math.min(1, local / Math.max(1, durationFrames)));
  const p = SWEEP_EASE(raw);

  const pathD =
    variant === "vertical"
      ? "M 10 0 L 10 1000"
      : variant === "arc"
        ? "M 20 260 A 220 140 0 1 1 460 260"
        : variant === "trend"
          ? "M 0 240 L 110 175 L 195 255 L 310 95 L 430 140 L 580 38 L 690 270 L 790 28 L 960 12"
          : "M 0 10 L 1000 10";

  const viewBox =
    variant === "vertical"
      ? "0 0 20 1000"
      : variant === "arc"
        ? "0 0 480 300"
        : variant === "trend"
          ? "0 0 960 290"
          : "0 0 1000 20";

  const totalLen = 1400;

  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox}
      preserveAspectRatio="none"
      style={{
        overflow: "visible",
        pointerEvents: "none",
        ...style,
      }}
    >
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeDasharray="14 14"
        strokeDashoffset={totalLen * (1 - p)}
        opacity={interpolate(raw, [0, 0.1], [0, 0.78], {
          extrapolateRight: "clamp",
        })}
      />
    </svg>
  );
};

export type InkLabelStripProps = {
  text: string;
  delayFrames?: number;
  durationFrames?: number;
  fontSize?: number;
  style?: React.CSSProperties;
};

/**
 * Matte black editorial label strip (#141413) with folded white text reveal
 * (matching "OPEC Crisis", "Internet Boom", "What Happened" in the reference frames).
 */
export const InkLabelStrip: React.FC<InkLabelStripProps> = ({
  text,
  delayFrames = 6,
  durationFrames = 12,
  fontSize = 26,
  style,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delayFrames);
  const raw = Math.max(0, Math.min(1, local / Math.max(1, durationFrames)));
  const p = SWEEP_EASE(raw);

  return (
    <div
      style={{
        display: "inline-block",
        backgroundColor: DOT_GRID_PALETTE.inkBlack,
        padding: "7px 16px",
        clipPath: `inset(0% ${((1 - p) * 100).toFixed(1)}% 0% 0%)`,
        boxShadow: "0 6px 14px rgba(15, 14, 12, 0.22)",
        ...style,
      }}
    >
      <FoldedTextReveal
        text={text}
        delayFrames={delayFrames + 3}
        durationFrames={10}
        staggerFrames={2}
        chromatic={false}
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 700,
          fontSize,
          lineHeight: 1.15,
          color: DOT_GRID_PALETTE.cardText,
          letterSpacing: "0.01em",
        }}
      />
    </div>
  );
};
