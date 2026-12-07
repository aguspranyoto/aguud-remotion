import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ARCHIVAL_DESK_ASSETS } from "./DossierStage";
import { ARCHIVAL_SWATCHES } from "./palette";
import { steppedProgress } from "./stopMotion";

export type TornMapFissureProps = {
  /** Max gap width of the crimson chasm in px (default 124) */
  maxGapPx?: number;
  delayFrames?: number;
  children?: React.ReactNode;
};

/**
 * Signature ref.mp4 conflict/contradiction visual (ref-t11.png):
 * Real photographic vintage paper map physically ripping vertically down the center
 * in stepped stop-motion to expose raw crimson paper (#C0412D) underneath.
 */
export const TornMapFissure: React.FC<TornMapFissureProps> = ({
  maxGapPx = 124,
  delayFrames = 8,
  children,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 15, 3);
  const halfShift = interpolate(p, [0, 1], [6, maxGapPx / 2]);

  const mapFilter = "saturate(0.32) sepia(0.32) brightness(0.92) contrast(1.08)";

  return (
    <AbsoluteFill style={{ backgroundColor: ARCHIVAL_SWATCHES.crimsonChasm, overflow: "hidden" }}>
      {/* Subtle grain & depth vignette on raw crimson chasm */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(255,210,190,0.08) 0%, rgba(40,8,4,0.28) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Left torn real vintage map half */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "54%",
          transform: `translateX(${-halfShift}px)`,
          filter: "drop-shadow(10px 0 16px rgba(18, 12, 8, 0.44))",
        }}
      >
        {/* White paper-fiber torn edge backing */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: ARCHIVAL_SWATCHES.cutoutRim,
            clipPath:
              "polygon(0 0, 95% 0, 92% 9%, 97% 18%, 91% 28%, 96% 39%, 90% 49%, 95% 60%, 89% 71%, 94% 82%, 90% 92%, 93% 100%, 0 100%)",
          }}
        />
        <Img
          src={staticFile(ARCHIVAL_DESK_ASSETS.vintageMap)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "left center",
            filter: mapFilter,
            clipPath:
              "polygon(0 0, 94% 0, 91% 9%, 96% 18%, 90% 28%, 95% 39%, 89% 49%, 94% 60%, 88% 71%, 93% 82%, 89% 92%, 92% 100%, 0 100%)",
          }}
        />
      </div>

      {/* Right torn real vintage map half */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: "54%",
          transform: `translateX(${halfShift}px)`,
          filter: "drop-shadow(-10px 0 16px rgba(18, 12, 8, 0.44))",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: ARCHIVAL_SWATCHES.cutoutRim,
            clipPath:
              "polygon(7% 0, 100% 0, 100% 100%, 8% 100%, 4% 91%, 10% 81%, 5% 70%, 11% 59%, 6% 48%, 12% 38%, 6% 27%, 11% 17%, 5% 8%)",
          }}
        />
        <Img
          src={staticFile(ARCHIVAL_DESK_ASSETS.vintageMap)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "right center",
            filter: mapFilter,
            clipPath:
              "polygon(8% 0, 100% 0, 100% 100%, 9% 100%, 5% 91%, 11% 81%, 6% 70%, 12% 59%, 7% 48%, 13% 38%, 7% 27%, 12% 17%, 6% 8%)",
          }}
        />
      </div>

      {children}
    </AbsoluteFill>
  );
};
