import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { EXPLAINER_PALETTE } from "./palette";

export type BadgeTone = "orange" | "blue" | "red" | "yellow";

const BADGE_COLORS: Record<BadgeTone, { bg: string; fg: string }> = {
  orange: { bg: EXPLAINER_PALETTE.badgeOrange, fg: "#FFFFFF" },
  blue: { bg: EXPLAINER_PALETTE.coolBlue, fg: "#FFFFFF" },
  red: { bg: EXPLAINER_PALETTE.accentRed, fg: "#FFFFFF" },
  yellow: { bg: EXPLAINER_PALETTE.highlightYellow, fg: EXPLAINER_PALETTE.inkStrong },
};

export type ExplainerHeaderProps = {
  headlineLead: string;
  headlineAccent: string;
  headlineTail?: string;
  eyebrow: string;
  badgeText?: string;
  badgeTone?: BadgeTone;
};

/**
 * Top-left headline + uppercase eyebrow + right-aligned pill badge
 * per references/explainer/reference.md §3.
 */
export const ExplainerHeader: React.FC<ExplainerHeaderProps> = ({
  headlineLead,
  headlineAccent,
  headlineTail = "",
  eyebrow,
  badgeText,
  badgeTone = "orange",
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isLandscape = width > height;

  const enter = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 16,
  });
  const translateY = interpolate(enter, [0, 1], [-14, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  const padTop = isLandscape ? 64 : 112;
  const padX = isLandscape ? 88 : 64;
  const headlineSize = isLandscape ? 64 : 60;
  const eyebrowSize = isLandscape ? 22 : 20;
  const badgeStyle = BADGE_COLORS[badgeTone];

  return (
    <div
      style={{
        position: "absolute",
        top: padTop,
        left: padX,
        right: padX,
        opacity,
        transform: `translateY(${translateY}px)`,
        display: "flex",
        flexDirection: "column",
        gap: 18,
        zIndex: 30,
      }}
    >
      <div
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 800,
          fontSize: headlineSize,
          lineHeight: 1.06,
          letterSpacing: "-0.025em",
          color: EXPLAINER_PALETTE.ink,
        }}
      >
        {headlineLead}{" "}
        <span style={{ color: EXPLAINER_PALETTE.accentRed }}>{headlineAccent}</span>
        {headlineTail ? ` ${headlineTail}` : ""}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 600,
            fontSize: eyebrowSize,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: EXPLAINER_PALETTE.eyebrowGrey,
          }}
        >
          {eyebrow}
        </div>

        {badgeText ? (
          <div
            style={{
              backgroundColor: badgeStyle.bg,
              color: badgeStyle.fg,
              fontFamily: INTER_TIGHT,
              fontWeight: 800,
              fontSize: 19,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "7px 16px",
              borderRadius: 999,
            }}
          >
            {badgeText}
          </div>
        ) : null}
      </div>
    </div>
  );
};
