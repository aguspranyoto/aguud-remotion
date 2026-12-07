import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ARCHIVAL_SWATCHES } from "./palette";
import { steppedProgress } from "./stopMotion";

export type FoldedRedArrowProps = {
  width?: number;
  height?: number;
  rotationDeg?: number;
  /** Show classic notched swallowtail like ref.mp4 "April 30, 1975" arrow */
  notchedTail?: boolean;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Physical folded crimson construction-paper directional arrow with crease highlight
 * and overhead drop shadow, sweeping in via stepped stop-motion.
 */
export const FoldedRedArrow: React.FC<FoldedRedArrowProps> = ({
  width = 280,
  height = 120,
  rotationDeg = 0,
  notchedTail = true,
  delayFrames = 20,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 12, 3);
  if (p <= 0) return null;

  const translateX = interpolate(p, [0, 1], [-55, 0]);
  const scaleX = interpolate(p, [0, 1], [0.65, 1]);

  const path = notchedTail
    ? "M 8 34 L 184 34 L 184 10 L 274 60 L 184 110 L 184 86 L 8 86 L 34 60 Z"
    : "M 8 36 L 186 36 L 186 12 L 274 60 L 186 108 L 186 84 L 8 84 Z";

  return (
    <div
      style={{
        display: "inline-block",
        transform: `rotate(${rotationDeg}deg) translateX(${translateX}px) scaleX(${scaleX})`,
        transformOrigin: "left center",
        filter: "drop-shadow(6px 10px 10px rgba(18, 12, 8, 0.38))",
        ...style,
      }}
    >
      <svg width={width} height={height} viewBox="0 0 280 120">
        <defs>
          <linearGradient id="aguud-red-paper-fold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C4412E" />
            <stop offset="48%" stopColor={ARCHIVAL_SWATCHES.crimsonArrow} />
            <stop offset="52%" stopColor="#8E2B1E" />
            <stop offset="100%" stopColor="#BA3926" />
          </linearGradient>
        </defs>
        <path d={path} fill="url(#aguud-red-paper-fold)" />
        {/* Subtle physical fold crease line */}
        <line
          x1="138"
          y1="34"
          x2="132"
          y2="86"
          stroke="rgba(255,230,210,0.22)"
          strokeWidth={2}
        />
      </svg>
    </div>
  );
};
