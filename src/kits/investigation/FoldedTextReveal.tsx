import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { DOT_GRID_PALETTE } from "./dotGridPalette";

export type FoldedTextRevealProps = {
  text: string;
  delayFrames?: number;
  durationFrames?: number;
  staggerFrames?: number;
  mode?: "word" | "line" | "char";
  chromatic?: boolean;
  style?: React.CSSProperties;
};

/**
 * Tactile 15 fps stepped editorial ink/paper unmask reveal (matched to
 * frames 0001, 0030, 0050, 0063 in ref-viral-case-and-investigation).
 */
export const FoldedTextReveal: React.FC<FoldedTextRevealProps> = ({
  text,
  delayFrames = 2,
  durationFrames = 10,
  staggerFrames = 2,
  mode = "word",
  chromatic = true,
  style,
}) => {
  const frame = useCurrentFrame();

  const tokens =
    mode === "line"
      ? text.split("\n")
      : mode === "char"
        ? text.split("")
        : text.split(" ");

  const chromaticShadow = chromatic
    ? `1.2px 0 0 ${DOT_GRID_PALETTE.chromaticRed}, -1.2px 0 0 ${DOT_GRID_PALETTE.chromaticCyan}`
    : undefined;

  return (
    <span
      style={{
        display: mode === "line" ? "flex" : "inline-flex",
        flexDirection: mode === "line" ? "column" : "row",
        flexWrap: mode === "line" ? "nowrap" : "wrap",
        columnGap: mode === "word" ? "0.26em" : 0,
        rowGap: mode === "line" ? "0.14em" : "0.06em",
        textShadow: chromaticShadow,
        ...style,
      }}
    >
      {tokens.map((token, idx) => {
        const start = delayFrames + idx * staggerFrames;
        const local = Math.max(0, frame - start);
        // Quantize to 15 fps (2-frame steps) for crisp editorial print feel
        const steppedLocal = Math.floor(local / 2) * 2;
        const raw = Math.max(
          0,
          Math.min(1, steppedLocal / Math.max(1, durationFrames))
        );

        const opacity = local <= 0 ? 0 : raw > 0 ? 1 : 0.25;
        const rightClip = interpolate(raw, [0, 1], [100, 0]);
        const jitterY = raw >= 1 ? 0 : interpolate(raw, [0, 1], [3, 0]);

        return (
          <span
            key={`${idx}-${token}`}
            style={{
              display: "inline-block",
              opacity,
              transform: `translateY(${jitterY.toFixed(1)}px)`,
              clipPath:
                raw >= 1
                  ? undefined
                  : `polygon(0% 0%, ${(100 - rightClip).toFixed(1)}% 0%, ${(96 - rightClip * 0.96).toFixed(1)}% 100%, 0% 100%)`,
              whiteSpace: mode === "char" && token === " " ? "pre" : undefined,
            }}
          >
            {token}
          </span>
        );
      })}
    </span>
  );
};
