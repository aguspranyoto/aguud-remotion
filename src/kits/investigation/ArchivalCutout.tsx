import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ARCHIVAL_SWATCHES } from "./palette";
import { microPaperJitter, steppedProgress } from "./stopMotion";

export type ArchivalCutoutProps = {
  /** Path inside public/ to a sourced archival/documentary photo */
  imageSrc?: string;
  /** Optional custom React children (SVG/diagram/prop) when not using imageSrc */
  children?: React.ReactNode;
  /** Crisp scissor-cut rim style: off-white paper rim or thin crimson contour (like ref-t03.png / ref-t16.png) */
  rimStyle?: "white" | "crimson";
  /** Desaturate image to B&W silver-gelatin archival tone (default true) */
  monochrome?: boolean;
  /** Pin top edge with yellowed masking tape or antique brass pushpin */
  fastener?: "none" | "tape" | "brass";
  /** Apply subtle jagged torn-photo edge */
  tornEdge?: boolean;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

const TORN_PHOTO_CLIP =
  "polygon(0% 2%, 14% 0%, 34% 2%, 58% 0%, 82% 2%, 100% 0%, 99% 97%, 85% 100%, 62% 98%, 37% 100%, 12% 98%, 0% 99%)";

/**
 * Physical B&W silver-gelatin archival photo cutout with scissor-cut rim, fastener,
 * and overhead drop shadow — entering in stepped stop-motion beats (ref-t03.png / ref-t08.png).
 */
export const ArchivalCutout: React.FC<ArchivalCutoutProps> = ({
  imageSrc,
  children,
  rimStyle = "white",
  monochrome = true,
  fastener = "none",
  tornEdge = false,
  rotationDeg = 0,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 12, 3);
  const jitter = microPaperJitter(frame, delayFrames + 3, 6);

  const translateY = interpolate(p, [0, 1], [42, 0]);
  const scale = interpolate(p, [0, 1], [0.92, 1]);
  const opacity = p > 0 ? 1 : 0;

  const rimColor =
    rimStyle === "crimson"
      ? ARCHIVAL_SWATCHES.signalRed
      : ARCHIVAL_SWATCHES.cutoutRim;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        padding: rimStyle === "crimson" ? 5 : 8,
        backgroundColor: rimColor,
        boxShadow: ARCHIVAL_SWATCHES.deepPaperShadow,
        opacity,
        transform: `translate(${jitter.dx * 0.35}px, ${translateY + jitter.dy * 0.35}px) scale(${scale}) rotate(${rotationDeg + jitter.rot * 0.35}deg)`,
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
            backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
            boxShadow: "0 2px 5px rgba(22,18,14,0.22)",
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
            background: `radial-gradient(circle at 34% 30%, #EFE0AC 0%, ${ARCHIVAL_SWATCHES.brassMid} 62%, ${ARCHIVAL_SWATCHES.brassShadow} 100%)`,
            boxShadow: "3px 6px 8px rgba(14, 10, 6, 0.52)",
            zIndex: 5,
          }}
        />
      ) : null}

      {imageSrc ? (
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            clipPath: tornEdge ? TORN_PHOTO_CLIP : undefined,
            filter: monochrome
              ? "grayscale(1) contrast(1.18) sepia(0.10)"
              : "sepia(0.18) contrast(1.06)",
          }}
        />
      ) : (
        children
      )}
    </div>
  );
};
