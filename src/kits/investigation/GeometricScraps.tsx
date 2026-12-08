import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { computeBreathing } from "./motion";
import { COLLAGE_SWATCHES } from "./palette";

export type GeometricScrapsProps = {
  variant?: 0 | 1 | 2 | 3;
  accentColor?: string;
  companionColor?: string;
};

/**
 * Scattered geometric paper-collage accents (triangles, halftone circles, zigzags,
 * washi tape bits, and red seal dots) along frame margins — avoiding top 100px
 * and bottom caption zone (y > 1540 on 9:16).
 */
export const GeometricScraps: React.FC<GeometricScrapsProps> = ({
  variant = 0,
  accentColor = COLLAGE_SWATCHES.stampRed,
  companionColor = COLLAGE_SWATCHES.cobalt,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;
  const breathA = computeBreathing(frame, 1 + variant, 1.4, 0.015);
  const breathB = computeBreathing(frame, 3 + variant, 1.2, 0.012);

  const flipX = variant === 1 || variant === 3;
  const flipY = variant === 2 || variant === 3;

  const topTriPos = isLandscape
    ? { top: 82, left: flipX ? undefined : 64, right: flipX ? 64 : undefined }
    : { top: 145, left: flipX ? undefined : 42, right: flipX ? 42 : undefined };

  const circlePos = isLandscape
    ? { top: 140, right: flipX ? undefined : 76, left: flipX ? 76 : undefined }
    : { top: 240, right: flipX ? undefined : 36, left: flipX ? 36 : undefined };

  const zigzagPos = isLandscape
    ? {
        bottom: flipY ? 190 : 240,
        left: flipX ? undefined : 70,
        right: flipX ? 70 : undefined,
      }
    : {
        top: flipY ? 1240 : 1060,
        left: flipX ? undefined : 32,
        right: flipX ? 32 : undefined,
      };

  const tapePos = isLandscape
    ? { bottom: 200, right: flipX ? undefined : 90, left: flipX ? 90 : undefined }
    : { top: 1360, right: flipX ? undefined : 46, left: flipX ? 46 : undefined };

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {/* Cut-out paper triangle with misregistration shadow */}
      <svg
        width="88"
        height="88"
        viewBox="0 0 88 88"
        style={{
          position: "absolute",
          ...topTriPos,
          transform: `rotate(${(flipX ? 18 : -16) + breathA.rotateDelta}deg) scale(${breathA.scaleMult})`,
          filter: "drop-shadow(4px 8px 10px rgba(10, 8, 6, 0.34))",
          opacity: 0.9,
        }}
      >
        <polygon points="10,74 46,12 78,70" fill={COLLAGE_SWATCHES.ink} opacity={0.28} transform="translate(3, 3)" />
        <polygon points="10,74 46,12 78,70" fill={companionColor} stroke={COLLAGE_SWATCHES.cutoutEdge} strokeWidth="3" />
      </svg>

      {/* Halftone dot circle */}
      <div
        style={{
          position: "absolute",
          ...circlePos,
          width: 78,
          height: 78,
          borderRadius: "50%",
          backgroundColor: accentColor,
          backgroundImage: `radial-gradient(${COLLAGE_SWATCHES.ink} 2px, transparent 2px)`,
          backgroundSize: "9px 9px",
          border: `4px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
          boxShadow: "4px 8px 12px rgba(10, 8, 6, 0.36)",
          transform: `rotate(${breathB.rotateDelta}deg) scale(${breathB.scaleMult})`,
          opacity: 0.88,
        }}
      />

      {/* Torn zigzag paper strip */}
      <svg
        width="136"
        height="40"
        viewBox="0 0 136 40"
        style={{
          position: "absolute",
          ...zigzagPos,
          transform: `rotate(${(flipX ? -12 : 11) + breathB.rotateDelta}deg)`,
          filter: "drop-shadow(4px 7px 10px rgba(10, 8, 6, 0.32))",
          opacity: 0.9,
        }}
      >
        <polyline
          points="6,28 24,10 42,28 60,10 78,28 96,10 114,28 130,12"
          fill="none"
          stroke={COLLAGE_SWATCHES.gold}
          strokeWidth="10"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      {/* Angled translucent washi tape & small seal dot */}
      <div
        style={{
          position: "absolute",
          ...tapePos,
          width: 104,
          height: 26,
          backgroundColor: COLLAGE_SWATCHES.washiTape,
          transform: `rotate(${(flipX ? 22 : -20) + breathA.rotateDelta * 0.5}deg)`,
          boxShadow: "0 4px 8px rgba(10, 8, 6, 0.22)",
          clipPath: "polygon(3% 0%, 97% 6%, 100% 94%, 95% 100%, 2% 96%, 0% 88%)",
        }}
      />
    </AbsoluteFill>
  );
};
