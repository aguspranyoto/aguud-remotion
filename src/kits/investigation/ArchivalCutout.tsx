import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ARCHIVAL_SWATCHES } from "./palette";
import { microPaperJitter, steppedProgress } from "./stopMotion";

export type ArchivalCutoutProps = {
  /** Path inside public/ to a sourced archival/news image */
  imageSrc?: string;
  /** Optional custom React children (SVG/diagram/prop) when not using imageSrc */
  children?: React.ReactNode;
  /** Crisp scissor-cut rim style: off-white paper rim or thin crimson contour (like ref.mp4 focal subjects) */
  rimStyle?: "white" | "crimson";
  /** Desaturate image to B&W silver-gelatin archival tone (default true) */
  monochrome?: boolean;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Physical B&W silver-gelatin paper cutout with scissor-cut rim & overhead shadow,
 * entering in stepped stop-motion beats.
 */
export const ArchivalCutout: React.FC<ArchivalCutoutProps> = ({
  imageSrc,
  children,
  rimStyle = "white",
  monochrome = true,
  rotationDeg = 0,
  delayFrames = 8,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 12, 3);
  const jitter = microPaperJitter(frame, delayFrames + 3, 6);

  const translateY = interpolate(p, [0, 1], [36, 0]);
  const scale = interpolate(p, [0, 1], [0.92, 1]);
  const opacity = p > 0 ? 1 : 0;

  const rimColor =
    rimStyle === "crimson"
      ? ARCHIVAL_SWATCHES.signalRed
      : ARCHIVAL_SWATCHES.cutoutRim;

  return (
    <div
      style={{
        display: "inline-block",
        padding: rimStyle === "crimson" ? 4 : 7,
        backgroundColor: rimColor,
        boxShadow: ARCHIVAL_SWATCHES.paperShadow,
        opacity,
        transform: `translate(${jitter.dx * 0.4}px, ${translateY + jitter.dy * 0.4}px) scale(${scale}) rotate(${rotationDeg + jitter.rot * 0.4}deg)`,
        ...style,
      }}
    >
      {imageSrc ? (
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            filter: monochrome
              ? "grayscale(1) contrast(1.16) sepia(0.08)"
              : "sepia(0.18) contrast(1.06)",
          }}
        />
      ) : (
        children
      )}
    </div>
  );
};
