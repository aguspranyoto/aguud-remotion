import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { COLLAGE_SWATCHES } from "./palette";

export type RubberStampProps = {
  text: string;
  color?: string;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Distressed ALL-CAPS rubber stamp badge (e.g. "FAKTA", "HOAKS", "DATA 2024").
 */
export const RubberStamp: React.FC<RubberStampProps> = ({
  text,
  color = COLLAGE_SWATCHES.stampRed,
  rotationDeg = -10,
  delayFrames = 12,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hit = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 12, stiffness: 260 },
  });

  const scale = interpolate(hit, [0, 1], [1.9, 1]);
  const opacity = frame < delayFrames ? 0 : interpolate(hit, [0, 0.4], [0, 0.92]);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "10px 22px",
        border: `5px solid ${color}`,
        borderRadius: 8,
        backgroundColor: "rgba(242, 234, 216, 0.88)",
        transform: `rotate(${rotationDeg}deg) scale(${scale})`,
        opacity,
        boxShadow: "0 6px 14px rgba(15, 12, 10, 0.28)",
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 900,
          fontSize: 28,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color,
          lineHeight: 1,
        }}
      >
        {text}
      </span>
    </div>
  );
};

export type CutoutStatProps = {
  value: string;
  label?: string;
  color?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Giant cut-out numeral/year (e.g. "1863", "68%") with cream scissor-cut border & shadow.
 */
export const CutoutStat: React.FC<CutoutStatProps> = ({
  value,
  label,
  color = COLLAGE_SWATCHES.stampRed,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        backgroundColor: COLLAGE_SWATCHES.cutoutEdge,
        padding: "16px 32px",
        borderRadius: 10,
        boxShadow: COLLAGE_SWATCHES.paperShadow,
        transform: `scale(${interpolate(pop, [0, 1], [0.75, 1])}) rotate(-2deg)`,
        opacity: interpolate(pop, [0, 1], [0, 1]),
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 900,
          fontSize: 128,
          lineHeight: 0.92,
          letterSpacing: "-0.03em",
          color,
        }}
      >
        {value}
      </div>
      {label ? (
        <div
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: COLLAGE_SWATCHES.ink,
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};
