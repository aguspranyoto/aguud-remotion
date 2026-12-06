import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ANTON } from "../../core/fonts";
import { COLLAGE_SWATCHES } from "./palette";

export type TornBannerProps = {
  /** Primary ALL-CAPS text (1-2 words) */
  lead: string;
  /** Contrasting accent ALL-CAPS text (1-2 words) */
  accent?: string;
  accentColor?: string;
  /** Slight tilt in degrees (default -1.8) */
  rotationDeg?: number;
  /** Show angled translucent washi tape strips pinning the banner */
  withTape?: boolean;
  style?: React.CSSProperties;
};

/**
 * Torn-paper ALL-CAPS headline banner (Shot A / WIDE only per reference.md §3).
 * Keep copy to 2-4 punchy words max.
 */
export const TornBanner: React.FC<TornBannerProps> = ({
  lead,
  accent,
  accentColor = COLLAGE_SWATCHES.stampRed,
  rotationDeg = -1.8,
  withTape = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isLandscape = width > height;

  const slam = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const scale = interpolate(slam, [0, 1], [1.14, 1]);
  const translateY = interpolate(slam, [0, 1], [-40, 0]);
  const opacity = interpolate(slam, [0, 1], [0, 1]);

  const fontSize = isLandscape ? 92 : 104;

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 54 : 116,
        left: isLandscape ? 72 : 56,
        right: isLandscape ? 72 : 56,
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotationDeg}deg)`,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          backgroundColor: COLLAGE_SWATCHES.newsprint,
          padding: isLandscape ? "18px 40px" : "22px 38px",
          boxShadow: COLLAGE_SWATCHES.paperShadow,
          border: `3px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
          // Deckled/torn polygon edge
          clipPath:
            "polygon(0% 4%, 3% 0%, 14% 2%, 28% 0%, 44% 3%, 62% 0%, 79% 2%, 93% 0%, 100% 3%, 99% 96%, 94% 100%, 81% 97%, 66% 100%, 48% 97%, 30% 100%, 12% 98%, 1% 100%)",
        }}
      >
        <div
          style={{
            fontFamily: ANTON,
            fontSize,
            lineHeight: 0.96,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
            color: COLLAGE_SWATCHES.ink,
            textAlign: "center",
          }}
        >
          {lead}
          {accent ? (
            <>
              {" "}
              <span style={{ color: accentColor }}>{accent}</span>
            </>
          ) : null}
        </div>
      </div>

      {/* Angled translucent washi tape strips */}
      {withTape ? (
        <>
          <div
            style={{
              position: "absolute",
              top: -16,
              left: "12%",
              width: 110,
              height: 30,
              backgroundColor: COLLAGE_SWATCHES.washiTape,
              transform: "rotate(-11deg)",
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -14,
              right: "12%",
              width: 110,
              height: 30,
              backgroundColor: COLLAGE_SWATCHES.washiTape,
              transform: "rotate(9deg)",
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            }}
          />
        </>
      ) : null}
    </div>
  );
};
