import React from "react";
import { useCurrentFrame } from "remotion";
import { computeBreathing, computeEntrance } from "./motion";
import { COLLAGE_SWATCHES } from "./palette";

export type FoldedRedArrowProps = {
  width?: number;
  height?: number;
  rotationDeg?: number;
  notchedTail?: boolean;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Bold cut-out crimson paper directional arrow with scissor-cut #FAF6EC rim
 * and real paper drop shadow, entering with vox-director slap/pop motion.
 */
export const FoldedRedArrow: React.FC<FoldedRedArrowProps> = ({
  width = 280,
  height = 120,
  rotationDeg = 0,
  notchedTail = true,
  delayFrames = 14,
  style,
}) => {
  const frame = useCurrentFrame();
  const ent = computeEntrance(frame, {
    mode: "pop_settle",
    delayFrames,
    durationFrames: 11,
    baseRotate: rotationDeg,
    spinDeg: 4,
  });
  const breath = computeBreathing(frame, delayFrames + 7, 0.7, 0.014);

  if (ent.opacity <= 0.01) return null;

  const path = notchedTail
    ? "M 8 34 L 184 34 L 184 10 L 274 60 L 184 110 L 184 86 L 8 86 L 34 60 Z"
    : "M 8 36 L 186 36 L 186 12 L 274 60 L 186 108 L 186 84 L 8 84 Z";

  const isVertical =
    Math.abs(rotationDeg % 180) > 45 && Math.abs(rotationDeg % 180) < 135;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: isVertical ? height : width,
        height: isVertical ? width : height,
        filter: "drop-shadow(6px 12px 14px rgba(15, 10, 6, 0.44))",
        opacity: ent.opacity,
        ...style,
      }}
    >
      <div
        style={{
          width,
          height,
          flexShrink: 0,
          transform: `rotate(${(ent.rotate + breath.rotateDelta).toFixed(2)}deg) scale(${(ent.scale * breath.scaleMult).toFixed(4)})`,
          transformOrigin: "center center",
        }}
      >
        <svg width={width} height={height} viewBox="0 0 280 120">
          <path
            d={path}
            fill={COLLAGE_SWATCHES.stampRed}
            stroke={COLLAGE_SWATCHES.cutoutEdge}
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <line
            x1="138"
            y1="34"
            x2="132"
            y2="86"
            stroke="rgba(255, 240, 230, 0.28)"
            strokeWidth={2}
          />
        </svg>
      </div>
    </div>
  );
};
