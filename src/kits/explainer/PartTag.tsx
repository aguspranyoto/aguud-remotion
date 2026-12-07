import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER } from "../../core/fonts";
import { KITABEDAH_PALETTE } from "./palette";

export type PartTagVariant = "dark" | "blue" | "yellow" | "red";

export type PartTagProps = {
  label: string;
  x: number;
  y: number;
  /** Arrow direction pointing toward the part */
  arrow?: "right" | "left" | "none";
  /** Semantic color variant (default: "dark" #2B2B30) */
  variant?: PartTagVariant;
  /** Frame offset within current scene when tag pops in */
  delayFrames?: number;
  /** Render immediately at full opacity & scale (use for frame-0 thumbnails) */
  instant?: boolean;
};

const VARIANT_COLORS: Record<PartTagVariant, { bg: string; fg: string }> = {
  dark: { bg: KITABEDAH_PALETTE.tagDark, fg: KITABEDAH_PALETTE.white },
  blue: { bg: KITABEDAH_PALETTE.blue, fg: KITABEDAH_PALETTE.white },
  yellow: { bg: KITABEDAH_PALETTE.yellow, fg: KITABEDAH_PALETTE.ink },
  red: { bg: KITABEDAH_PALETTE.red, fg: KITABEDAH_PALETTE.white },
};

/**
 * Compact kitabedah.id component tag ("BALING-BALING →", "MAGNET →", "2 PUTARAN").
 * Replaces old long-leader-line yellow callouts.
 */
export const PartTag: React.FC<PartTagProps> = ({
  label,
  x,
  y,
  arrow = "right",
  variant = "dark",
  delayFrames = 0,
  instant = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = instant
    ? 1
    : spring({
        frame: Math.max(0, frame - delayFrames),
        fps,
        config: { damping: 16, stiffness: 260, mass: 0.7 },
      });

  const opacity = instant
    ? 1
    : interpolate(frame - delayFrames, [0, 5], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  if (!instant && frame < delayFrames) return null;

  const colors = VARIANT_COLORS[variant];
  const scale = interpolate(progress, [0, 1], [0.82, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale.toFixed(3)})`,
        opacity,
        zIndex: 45,
        backgroundColor: colors.bg,
        color: colors.fg,
        fontFamily: INTER,
        fontWeight: 800,
        fontSize: 22,
        lineHeight: 1,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        padding: "11px 18px",
        borderRadius: 999,
        whiteSpace: "nowrap",
        boxShadow: "0 6px 18px rgba(22, 23, 27, 0.16)",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {arrow === "left" ? <span>←</span> : null}
      <span>{label}</span>
      {arrow === "right" ? <span>→</span> : null}
    </div>
  );
};
