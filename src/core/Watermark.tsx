import React from "react";
import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "./fonts";

export type WatermarkProps = {
  handle?: string;
};

/**
 * Drawn last on every frame (including frame 1 thumbnail) per flow.md §Watermark.
 * Scales proportionally between 9:16 (1080x1920) and 16:9 (1920x1080).
 */
export const Watermark: React.FC<WatermarkProps> = ({ handle = "@aguud" }) => {
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;
  const scale = isLandscape ? width / 1080 : 1;

  const margin = Math.round(40 * (isLandscape ? 1.1 : 1));
  const logoSize = Math.round(90 * (isLandscape ? 1.05 : 1));
  const fontSize = Math.round(36 * (isLandscape ? 1.05 : 1));
  const padX = Math.round(22 * (isLandscape ? 1.05 : 1));
  const padY = Math.round(14 * (isLandscape ? 1.05 : 1));
  const radius = Math.round(24 * (isLandscape ? 1.05 : 1));

  void scale;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 100,
      }}
    >
      {/* Bottom-left handle badge */}
      <div
        style={{
          position: "absolute",
          left: margin,
          bottom: margin,
          backgroundColor: "#1F1F1E",
          borderRadius: radius,
          padding: `${padY}px ${padX}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 20px rgba(0,0,0,0.14)",
        }}
      >
        <span
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 700,
            fontSize,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
          }}
        >
          {handle}
        </span>
      </div>

      {/* Bottom-right logo */}
      <div
        style={{
          position: "absolute",
          right: margin,
          bottom: margin,
          width: logoSize,
          height: logoSize,
          borderRadius: Math.round(logoSize * 0.2),
          overflow: "hidden",
          boxShadow: "0 8px 20px rgba(0,0,0,0.14)",
        }}
      >
        <Img
          src={staticFile("brand/aguud-media-blue-on-white.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
