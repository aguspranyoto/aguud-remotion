import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { EXPLAINER_PALETTE } from "./palette";

export type CalloutTone = "yellow" | "blue" | "red";

const CALLOUT_COLORS: Record<CalloutTone, { bg: string; fg: string }> = {
  yellow: {
    bg: EXPLAINER_PALETTE.highlightYellow,
    fg: EXPLAINER_PALETTE.inkStrong,
  },
  blue: { bg: EXPLAINER_PALETTE.coolBlue, fg: "#FFFFFF" },
  red: { bg: EXPLAINER_PALETTE.accentRed, fg: "#FFFFFF" },
};

export type CalloutLabelProps = {
  text: string;
  /** Optional step number circle (e.g. 1 -> ①) */
  number?: number;
  tone?: CalloutTone;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Rounded uppercase callout pill with optional numbered circle
 * (references/explainer/reference.md §5.2–5.3).
 */
export const CalloutLabel: React.FC<CalloutLabelProps> = ({
  text,
  number,
  tone = "yellow",
  delayFrames = 4,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 200 },
  });

  const colors = CALLOUT_COLORS[tone];

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        transform: `scale(${interpolate(pop, [0, 1], [0.82, 1])})`,
        opacity: frame < delayFrames ? 0 : interpolate(pop, [0, 0.5], [0, 1]),
        ...style,
      }}
    >
      {number !== undefined ? (
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 999,
            backgroundColor: EXPLAINER_PALETTE.highlightYellow,
            border: `2.5px solid ${EXPLAINER_PALETTE.outline}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: INTER_TIGHT,
            fontWeight: 900,
            fontSize: 20,
            color: EXPLAINER_PALETTE.inkStrong,
          }}
        >
          {number}
        </div>
      ) : null}

      <div
        style={{
          backgroundColor: colors.bg,
          color: colors.fg,
          border: `2.5px solid ${EXPLAINER_PALETTE.outline}`,
          borderRadius: 999,
          padding: "8px 18px",
          fontFamily: INTER_TIGHT,
          fontWeight: 800,
          fontSize: 19,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          boxShadow: "0 6px 14px rgba(20, 20, 20, 0.12)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export type SpeechBubbleProps = {
  text: string;
  tailSide?: "left" | "right";
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * White speech bubble with 3px dark outline and triangular tail
 * (references/explainer/reference.md §5.4).
 */
export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  text,
  tailSide = "left",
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
        position: "relative",
        display: "inline-block",
        backgroundColor: EXPLAINER_PALETTE.cardWhite,
        border: `3px solid ${EXPLAINER_PALETTE.outline}`,
        borderRadius: 20,
        padding: "16px 24px",
        boxShadow: "0 8px 18px rgba(20, 20, 20, 0.12)",
        transform: `scale(${interpolate(pop, [0, 1], [0.8, 1])})`,
        opacity: frame < delayFrames ? 0 : interpolate(pop, [0, 0.4], [0, 1]),
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 800,
          fontSize: 28,
          lineHeight: 1.15,
          color: EXPLAINER_PALETTE.ink,
        }}
      >
        {text}
      </span>

      <svg
        width="26"
        height="18"
        viewBox="0 0 26 18"
        style={{
          position: "absolute",
          bottom: -17,
          [tailSide]: 28,
          transform: tailSide === "right" ? "scaleX(-1)" : undefined,
        }}
      >
        <path
          d="M2 0 L24 0 L6 16 Z"
          fill={EXPLAINER_PALETTE.cardWhite}
          stroke={EXPLAINER_PALETTE.outline}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <line
          x1="4"
          y1="0"
          x2="22"
          y2="0"
          stroke={EXPLAINER_PALETTE.cardWhite}
          strokeWidth="4"
        />
      </svg>
    </div>
  );
};
