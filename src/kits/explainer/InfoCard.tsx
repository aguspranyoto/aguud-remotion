import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { EXPLAINER_PALETTE } from "./palette";

export type InfoCardProps = {
  label: string;
  value: string;
  subLine?: string;
  accentColor?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Floating white info card per references/explainer/reference.md §5.
 */
export const InfoCard: React.FC<InfoCardProps> = ({
  label,
  value,
  subLine,
  accentColor = EXPLAINER_PALETTE.accentRed,
  delayFrames = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 20, stiffness: 180 },
  });

  const translateY = interpolate(progress, [0, 1], [24, 0]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        backgroundColor: EXPLAINER_PALETTE.cardWhite,
        borderRadius: 20,
        padding: "22px 26px",
        boxShadow: "0 10px 22px rgba(20, 20, 20, 0.14)",
        border: "1.5px solid rgba(42, 42, 38, 0.08)",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        opacity,
        transform: `translateY(${translateY}px)`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 600,
          fontSize: 15,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: EXPLAINER_PALETTE.eyebrowGrey,
        }}
      >
        {label}
      </div>

      <div
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 800,
          fontSize: 40,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: accentColor,
        }}
      >
        {value}
      </div>

      {subLine ? (
        <div
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 500,
            fontSize: 18,
            color: EXPLAINER_PALETTE.eyebrowGrey,
          }}
        >
          {subLine}
        </div>
      ) : null}
    </div>
  );
};
