import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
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

const FOLD_TEXT_EASE = Easing.bezier(0.2, 1, 0.34, 1);

/**
 * Animates text (headlines, years, labels, body copy) with a folded paper crease
 * unfold effect so every piece of typography enters kinetically.
 */
export const FoldedTextReveal: React.FC<FoldedTextRevealProps> = ({
  text,
  delayFrames = 2,
  durationFrames = 12,
  staggerFrames = 3,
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
        const raw = Math.max(0, Math.min(1, local / Math.max(1, durationFrames)));
        const p = FOLD_TEXT_EASE(raw);

        const rotateX = interpolate(p, [0, 1], [-84, 0]);
        const translateY = interpolate(p, [0, 1], [14, 0]);
        const scaleY = interpolate(p, [0, 1], [0.45, 1]);
        const opacity = interpolate(raw, [0, 0.18], [0, 1], {
          extrapolateRight: "clamp",
        });
        const clipBottom = interpolate(p, [0, 1], [100, 0]);

        return (
          <span
            key={`${idx}-${token}`}
            style={{
              display: "inline-block",
              opacity,
              transformOrigin: "50% 100%",
              transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) translateY(${translateY.toFixed(1)}px) scaleY(${scaleY.toFixed(3)})`,
              clipPath:
                raw >= 0.98 ? undefined : `inset(0% 0% ${clipBottom.toFixed(1)}% 0%)`,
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
