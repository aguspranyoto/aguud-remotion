import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { STORYTELLER_PALETTE } from "./palette";

export type KineticPhraseProps = {
  /** Words to animate sequentially with mask-reveal + spring overshoot */
  words: string[];
  /** Word index (or indices) to highlight with bright accent pill */
  highlightIndices?: number[];
  highlightColor?: string;
  textColor?: string;
  highlightTextColor?: string;
  fontSize?: number;
  /** Frames between each word reveal (default 4) */
  staggerFrames?: number;
  startFrame?: number;
  align?: "left" | "center";
  style?: React.CSSProperties;
};

/**
 * Kinetic typography block where words pop in rhythmically with mask reveal & spring overshoot
 * (references/storyteller/reference.md §5).
 */
export const KineticPhrase: React.FC<KineticPhraseProps> = ({
  words,
  highlightIndices = [],
  highlightColor = STORYTELLER_PALETTE.accentYellow,
  textColor = STORYTELLER_PALETTE.ink,
  highlightTextColor = STORYTELLER_PALETTE.ink,
  fontSize = 86,
  staggerFrames = 4,
  startFrame = 0,
  align = "left",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        gap: `${Math.round(fontSize * 0.14)}px ${Math.round(fontSize * 0.22)}px`,
        ...style,
      }}
    >
      {words.map((word, idx) => {
        const wordStart = startFrame + idx * staggerFrames;
        const progress = spring({
          frame: Math.max(0, frame - wordStart),
          fps,
          config: { damping: 14, stiffness: 210 },
        });
        const isHighlighted = highlightIndices.includes(idx);
        const y = interpolate(progress, [0, 1], [56, 0]);
        const opacity = frame < wordStart ? 0 : interpolate(progress, [0, 0.35], [0, 1]);

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: "inline-block",
              overflow: "hidden",
              padding: isHighlighted ? "4px 16px" : "4px 0",
              borderRadius: isHighlighted ? 16 : 0,
              backgroundColor: isHighlighted ? highlightColor : "transparent",
              transform: `translateY(${y}px)`,
              opacity,
            }}
          >
            <span
              style={{
                fontFamily: INTER_TIGHT,
                fontWeight: 900,
                fontSize,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                color: isHighlighted ? highlightTextColor : textColor,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};
