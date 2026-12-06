import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { STORYTELLER_PALETTE } from "./palette";

export type EscalationBlockProps = {
  /** Short step tag, e.g. "01 · FENOMENA" or "02 · INI NAMANYA" */
  stepTag: string;
  /** Bold key term or concept */
  title: string;
  /** Concise 1-line explanation */
  description?: string;
  accentColor?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Asymmetrical editorial callout block for storyteller escalation beats.
 */
export const EscalationBlock: React.FC<EscalationBlockProps> = ({
  stepTag,
  title,
  description,
  accentColor = STORYTELLER_PALETTE.accentYellow,
  delayFrames = 10,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  const translateX = interpolate(enter, [0, 1], [-48, 0]);
  const opacity = frame < delayFrames ? 0 : interpolate(enter, [0, 0.5], [0, 1]);

  return (
    <div
      style={{
        borderLeft: `10px solid ${accentColor}`,
        backgroundColor: "#FFFFFF",
        padding: "24px 30px",
        borderRadius: "0 20px 20px 0",
        boxShadow: "0 14px 30px rgba(20, 20, 20, 0.08)",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        transform: `translateX(${translateX}px)`,
        opacity,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 800,
          fontSize: 18,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: STORYTELLER_PALETTE.mutedInk,
        }}
      >
        {stepTag}
      </div>
      <div
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 900,
          fontSize: 48,
          lineHeight: 1.04,
          letterSpacing: "-0.025em",
          color: STORYTELLER_PALETTE.ink,
        }}
      >
        {title}
      </div>
      {description ? (
        <div
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 500,
            fontSize: 24,
            lineHeight: 1.3,
            color: STORYTELLER_PALETTE.mutedInk,
          }}
        >
          {description}
        </div>
      ) : null}
    </div>
  );
};
