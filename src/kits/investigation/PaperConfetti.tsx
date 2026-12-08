import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLLAGE_SWATCHES } from "./palette";

export type PaperConfettiProps = {
  count?: number;
  colors?: readonly string[];
  seed?: number;
  opacity?: number;
};

type Chip = {
  xFrac: number;
  yStartFrac: number;
  vy: number;
  vx: number;
  w: number;
  h: number;
  rot0: number;
  vr: number;
  flut: number;
  colorIdx: number;
};

function makeChips(count: number, seed: number): Chip[] {
  const chips: Chip[] = [];
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < count; i++) {
    chips.push({
      xFrac: rand(),
      yStartFrac: rand(),
      vy: 55 + rand() * 95,
      vx: -18 + rand() * 36,
      w: 7 + Math.floor(rand() * 10),
      h: 9 + Math.floor(rand() * 14),
      rot0: rand() * 360,
      vr: -90 + rand() * 180,
      flut: 0.7 + rand() * 1.1,
      colorIdx: i,
    });
  }
  return chips;
}

const DEFAULT_COLORS = [
  COLLAGE_SWATCHES.gold,
  COLLAGE_SWATCHES.newsprint,
  COLLAGE_SWATCHES.stampRed,
  COLLAGE_SWATCHES.teal,
  COLLAGE_SWATCHES.cobalt,
] as const;

/**
 * Deterministic Remotion port of vox-director/scripts/confetti.py.
 * Drifts torn-paper scraps & confetti chips gently across the collage frame.
 */
export const PaperConfetti: React.FC<PaperConfettiProps> = ({
  count = 36,
  colors = DEFAULT_COLORS,
  seed = 7,
  opacity = 0.85,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const t = frame / fps;

  const chips = React.useMemo(() => makeChips(count, seed), [count, seed]);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        overflow: "hidden",
        opacity,
      }}
    >
      {chips.map((c, idx) => {
        const spanH = height + 80;
        const y = ((c.yStartFrac * spanH + c.vy * t) % spanH) - 40;
        const xBase = c.xFrac * width + c.vx * t;
        const x =
          ((xBase + 10 * Math.sin(t * 2.2 * c.flut + idx)) % width + width) %
          width;
        const rot = c.rot0 + c.vr * t;
        const fill = colors[c.colorIdx % colors.length];

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: c.w,
              height: c.h,
              backgroundColor: fill,
              transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`,
              boxShadow: "1px 2px 3px rgba(10, 8, 6, 0.25)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
