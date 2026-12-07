import React from "react";
import { useCurrentFrame } from "remotion";
import { ARCHIVAL_SWATCHES } from "./palette";
import { steppedProgress } from "./stopMotion";

export type BrassPushpinProps = {
  x: number;
  y: number;
  size?: number;
  delayFrames?: number;
  /** Optional crimson pin head instead of antique brass */
  variant?: "brass" | "red";
};

/**
 * Physical antique brass thumbtack / pushpin with specular highlight and overhead cast shadow.
 */
export const BrassPushpin: React.FC<BrassPushpinProps> = ({
  x,
  y,
  size = 24,
  delayFrames = 0,
  variant = "brass",
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 6, 3);
  if (p <= 0) return null;

  const r = size / 2;
  const fill =
    variant === "red"
      ? `radial-gradient(circle at 35% 32%, #E25444 0%, ${ARCHIVAL_SWATCHES.crimsonDot} 68%, #6E1109 100%)`
      : `radial-gradient(circle at 34% 30%, #EFE0AC 0%, ${ARCHIVAL_SWATCHES.brassHighlight} 28%, ${ARCHIVAL_SWATCHES.brassMid} 62%, ${ARCHIVAL_SWATCHES.brassShadow} 100%)`;

  return (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r,
        width: size,
        height: size,
        borderRadius: "50%",
        background: fill,
        boxShadow:
          "3px 6px 8px rgba(14, 10, 6, 0.52), inset 0 1px 2px rgba(255,255,255,0.45)",
        transform: `scale(${0.85 + 0.15 * p})`,
        pointerEvents: "none",
      }}
    />
  );
};

export type StringPoint = {
  x: number;
  y: number;
  variant?: "brass" | "red";
};

export type RedStringNetworkProps = {
  /** Coordinates (in px inside container) for brass pushpins */
  points: StringPoint[];
  /**
   * "chain" connects 0->1->2->...,
   * "hub" connects hubIndex radially to every other pin (like ref.mp4 Jan 1968 map).
   */
  mode?: "chain" | "hub";
  hubIndex?: number;
  delayFrames?: number;
  staggerFrames?: number;
  pinSize?: number;
  strokeWidth?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
};

/**
 * Taut crimson cotton string stretched between antique brass pushpins,
 * animating pin-to-pin in stepped stop-motion beats.
 */
export const RedStringNetwork: React.FC<RedStringNetworkProps> = ({
  points,
  mode = "chain",
  hubIndex = 0,
  delayFrames = 18,
  staggerFrames = 4,
  pinSize = 22,
  strokeWidth = 4.5,
  width = 1080,
  height = 1920,
  style,
}) => {
  const frame = useCurrentFrame();

  const segments: Array<{ from: StringPoint; to: StringPoint; idx: number }> = [];
  if (mode === "hub" && points[hubIndex]) {
    const hub = points[hubIndex];
    points.forEach((pt, idx) => {
      if (idx !== hubIndex) {
        segments.push({ from: hub, to: pt, idx });
      }
    });
  } else {
    for (let i = 0; i < points.length - 1; i++) {
      segments.push({ from: points[i], to: points[i + 1], idx: i });
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        ...style,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        {segments.map(({ from, to, idx }) => {
          const p = steppedProgress(
            frame,
            delayFrames + idx * staggerFrames,
            9,
            3
          );
          if (p <= 0) return null;
          const x2 = from.x + (to.x - from.x) * p;
          const y2 = from.y + (to.y - from.y) * p;

          return (
            <g key={idx}>
              {/* Overhead cast shadow of taut cotton thread */}
              <line
                x1={from.x + 3}
                y1={from.y + 6}
                x2={x2 + 3}
                y2={y2 + 6}
                stroke="rgba(16, 12, 8, 0.34)"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
              />
              {/* Taut crimson cotton string */}
              <line
                x1={from.x}
                y1={from.y}
                x2={x2}
                y2={y2}
                stroke={ARCHIVAL_SWATCHES.signalRed}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>

      {points.map((pt, idx) => (
        <BrassPushpin
          key={idx}
          x={pt.x}
          y={pt.y}
          size={pinSize}
          variant={pt.variant ?? "brass"}
          delayFrames={delayFrames + Math.max(0, idx - 1) * staggerFrames}
        />
      ))}
    </div>
  );
};
