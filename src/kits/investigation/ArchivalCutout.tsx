import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { computeBreathing, computeEntrance, VoxEntranceMode } from "./motion";
import { COLLAGE_SWATCHES } from "./palette";

export type ArchivalCutoutProps = {
  /** Path inside public/ to a sourced photo or graphic */
  imageSrc?: string;
  /** Optional custom React children (SVG/diagram/prop) when not using imageSrc */
  children?: React.ReactNode;
  /** Scissor-cut rim style: crisp off-white paper rim or bold crimson outline */
  rimStyle?: "white" | "crimson";
  /** Desaturate image to high-contrast halftone-print tone (default false for vivid collage; pass true for archival B&W) */
  monochrome?: boolean;
  /** Overlay subtle Ben-Day halftone print dots on photo cutouts (default true) */
  halftoneOverlay?: boolean;
  /** Pin top edge with angled washi tape or gold pushpin */
  fastener?: "none" | "tape" | "brass";
  /** Apply subtle jagged torn-photo edge */
  tornEdge?: boolean;
  /** Entrance choreography from vox-director motion.py */
  entrance?: VoxEntranceMode;
  entranceFrom?: "L" | "R" | "T" | "B";
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

const TORN_PHOTO_CLIP =
  "polygon(0% 2%, 14% 0%, 34% 2%, 58% 0%, 82% 2%, 100% 0%, 99% 97%, 85% 100%, 62% 98%, 37% 100%, 12% 98%, 0% 99%)";

/**
 * Printed-texture paper cutout with crisp 8px scissor-cut #FAF6EC border,
 * subtle halftone dot overlay, real paper drop shadow, and vox-director fly_in/pop_settle motion.
 */
export const ArchivalCutout: React.FC<ArchivalCutoutProps> = ({
  imageSrc,
  children,
  rimStyle = "white",
  monochrome = false,
  halftoneOverlay = true,
  fastener = "none",
  tornEdge = false,
  entrance = "fly_in",
  entranceFrom = "B",
  rotationDeg = 0,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const ent = computeEntrance(frame, {
    mode: entrance,
    from: entranceFrom,
    delayFrames,
    durationFrames: 14,
    baseRotate: rotationDeg,
    spinDeg: 6,
    distancePx: 260,
  });
  const breath = computeBreathing(frame, delayFrames + 3, 0.55, 0.008);

  const rimColor =
    rimStyle === "crimson"
      ? COLLAGE_SWATCHES.stampRed
      : COLLAGE_SWATCHES.cutoutEdge;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        padding: rimStyle === "crimson" ? 6 : 8,
        backgroundColor: rimColor,
        boxShadow: COLLAGE_SWATCHES.deepPaperShadow,
        opacity: ent.opacity,
        transform: `translate(${ent.translateX.toFixed(1)}px, ${ent.translateY.toFixed(1)}px) scale(${(ent.scale * breath.scaleMult).toFixed(4)}) rotate(${(ent.rotate + breath.rotateDelta).toFixed(2)}deg)`,
        ...style,
      }}
    >
      {fastener === "tape" ? (
        <div
          style={{
            position: "absolute",
            top: -16,
            left: "50%",
            width: 112,
            height: 26,
            transform: "translateX(-50%) rotate(-3deg)",
            backgroundColor: COLLAGE_SWATCHES.washiTape,
            boxShadow: "0 2px 5px rgba(15,12,10,0.22)",
            clipPath:
              "polygon(2% 0%, 98% 4%, 100% 94%, 95% 100%, 3% 96%, 0% 88%)",
            zIndex: 5,
          }}
        />
      ) : null}

      {fastener === "brass" ? (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: "50%",
            width: 24,
            height: 24,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            background: `radial-gradient(circle at 34% 30%, #FFF2B2 0%, ${COLLAGE_SWATCHES.gold} 62%, #7C5B18 100%)`,
            boxShadow: "3px 6px 8px rgba(14, 10, 6, 0.52)",
            zIndex: 5,
          }}
        />
      ) : null}

      {imageSrc ? (
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            overflow: "hidden",
            clipPath: tornEdge ? TORN_PHOTO_CLIP : undefined,
          }}
        >
          <Img
            src={staticFile(imageSrc)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: monochrome
                ? "grayscale(1) contrast(1.20) brightness(0.98)"
                : "contrast(1.12) saturate(0.92)",
            }}
          />
          {halftoneOverlay ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                opacity: 0.14,
                backgroundImage:
                  "radial-gradient(#1C1B19 1.4px, transparent 1.4px)",
                backgroundSize: "7px 7px",
                mixBlendMode: "multiply",
              }}
            />
          ) : null}
        </div>
      ) : (
        children
      )}
    </div>
  );
};
