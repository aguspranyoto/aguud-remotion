import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER } from "../../core/fonts";
import { KITABEDAH_PALETTE } from "./palette";

export type ImpactStampVariant = "yellow" | "red" | "blue" | "grey";

export type ImpactStampProps = {
  text: string;
  x: number;
  y: number;
  variant?: ImpactStampVariant;
  rotationDeg?: number;
  fontSize?: number;
  delayFrames?: number;
};

const STAMP_STYLE: Record<
  ImpactStampVariant,
  { fill: string; stroke: string }
> = {
  yellow: { fill: KITABEDAH_PALETTE.yellow, stroke: KITABEDAH_PALETTE.ink },
  red: { fill: KITABEDAH_PALETTE.white, stroke: KITABEDAH_PALETTE.red },
  blue: { fill: KITABEDAH_PALETTE.white, stroke: KITABEDAH_PALETTE.blue },
  grey: { fill: KITABEDAH_PALETTE.white, stroke: KITABEDAH_PALETTE.neutralBadge },
};

/**
 * Comic-style kitabedah.id impact/onomatopoeia stamp ("NGEEENG!", "GIGIT!", "JEGLEK!",
 * "TANPA INTERNET", "LEWAT BATAS!", "PSSST!", "TEK!") synced to spoken word & SFX.
 */
export const ImpactStamp: React.FC<ImpactStampProps> = ({
  text,
  x,
  y,
  variant = "yellow",
  rotationDeg = -7,
  fontSize = 84,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delayFrames) return null;

  const pop = spring({
    frame: frame - delayFrames,
    fps,
    config: { damping: 11, stiffness: 320, mass: 0.6 },
  });

  const scale = interpolate(pop, [0, 1], [0.45, 1]);
  const opacity = interpolate(frame - delayFrames, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const { fill, stroke } = STAMP_STYLE[variant];
  const strokeW = Math.max(6, Math.round(fontSize * 0.14));

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rotationDeg}deg) scale(${scale.toFixed(3)})`,
        opacity,
        zIndex: 55,
        pointerEvents: "none",
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          fontFamily: INTER,
          fontWeight: 900,
          fontSize,
          lineHeight: 1,
          letterSpacing: "-0.03em",
          textTransform: "uppercase",
          color: fill,
          WebkitTextStroke: `${strokeW}px ${stroke}`,
          paintOrder: "stroke fill",
          filter: "drop-shadow(0 8px 16px rgba(22, 23, 27, 0.16))",
        }}
      >
        {text}
      </span>
    </div>
  );
};
