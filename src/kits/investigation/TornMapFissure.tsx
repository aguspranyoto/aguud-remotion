import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ARCHIVAL_SURFACES, ARCHIVAL_SWATCHES } from "./palette";
import { steppedProgress } from "./stopMotion";

export type TornMapFissureProps = {
  /** Max gap width of the crimson chasm in px (default 110) */
  maxGapPx?: number;
  delayFrames?: number;
  /** Left & right paper colors (defaults to vintage map tan & slate) */
  leftColor?: string;
  rightColor?: string;
  children?: React.ReactNode;
};

/**
 * Signature ref.mp4 conflict/contradiction visual:
 * Two jagged-torn halves of a vintage map/document pulling apart in stepped stop-motion
 * to expose raw crimson paper (#C0412D) underneath.
 */
export const TornMapFissure: React.FC<TornMapFissureProps> = ({
  maxGapPx = 110,
  delayFrames = 10,
  leftColor = ARCHIVAL_SURFACES.mapTan,
  rightColor = ARCHIVAL_SURFACES.mapSlate,
  children,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 15, 3);
  const halfShift = interpolate(p, [0, 1], [6, maxGapPx / 2]);

  return (
    <AbsoluteFill style={{ backgroundColor: ARCHIVAL_SWATCHES.crimsonChasm, overflow: "hidden" }}>
      {/* Subtle grain on raw crimson chasm */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(255,210,190,0.08) 0%, rgba(40,8,4,0.28) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Left torn paper half */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "54%",
          backgroundColor: leftColor,
          transform: `translateX(${-halfShift}px)`,
          filter: "drop-shadow(8px 0 14px rgba(18, 12, 8, 0.36))",
          clipPath:
            "polygon(0 0, 94% 0, 91% 9%, 96% 18%, 90% 28%, 95% 39%, 89% 49%, 94% 60%, 88% 71%, 93% 82%, 89% 92%, 92% 100%, 0 100%)",
          backgroundImage:
            "linear-gradient(to right, rgba(28,27,25,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,27,25,0.12) 1px, transparent 1px)",
          backgroundSize: "110px 110px",
        }}
      />

      {/* Right torn paper half */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: "54%",
          backgroundColor: rightColor,
          transform: `translateX(${halfShift}px)`,
          filter: "drop-shadow(-8px 0 14px rgba(18, 12, 8, 0.36))",
          clipPath:
            "polygon(8% 0, 100% 0, 100% 100%, 9% 100%, 5% 91%, 11% 81%, 6% 70%, 12% 59%, 7% 48%, 13% 38%, 7% 27%, 12% 17%, 6% 8%)",
          backgroundImage:
            "linear-gradient(to right, rgba(28,27,25,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,27,25,0.12) 1px, transparent 1px)",
          backgroundSize: "110px 110px",
        }}
      />

      {children}
    </AbsoluteFill>
  );
};
