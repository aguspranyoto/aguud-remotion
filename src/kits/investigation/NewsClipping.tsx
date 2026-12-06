import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { COLLAGE_SWATCHES } from "./palette";
import { RubberStamp } from "./RubberStamp";

export type NewsClippingProps = {
  /** Path inside public/ to real news screenshot PNG (optional; falls back to mock broadsheet) */
  imageSrc?: string;
  /** Fallback headline text when previewing without screenshot */
  fallbackHeadline?: string;
  /** Printed dateline credit strip, e.g. "KOMPAS.COM · 2024" */
  sourceCredit: string;
  /** Optional stamp overlay, e.g. "FAKTA" or "VIRAL" */
  stampText?: string;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Torn-edge broadsheet news evidence clipping pinned with angled washi tape
 * per flow.md §Investigation research capture.
 */
export const NewsClipping: React.FC<NewsClippingProps> = ({
  imageSrc,
  fallbackHeadline,
  sourceCredit,
  stampText,
  rotationDeg = 1.6,
  delayFrames = 4,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 18, stiffness: 170 },
  });

  const translateY = interpolate(enter, [0, 1], [60, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: COLLAGE_SWATCHES.newsprint,
        padding: 20,
        border: `6px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
        boxShadow: COLLAGE_SWATCHES.paperShadow,
        transform: `translateY(${translateY}px) rotate(${rotationDeg}deg)`,
        opacity,
        ...style,
      }}
    >
      {/* Washi tape top-left & top-right */}
      <div
        style={{
          position: "absolute",
          top: -18,
          left: 36,
          width: 118,
          height: 30,
          backgroundColor: COLLAGE_SWATCHES.washiTape,
          transform: "rotate(-9deg)",
          boxShadow: "0 2px 6px rgba(0,0,0,0.16)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -16,
          right: 36,
          width: 118,
          height: 30,
          backgroundColor: COLLAGE_SWATCHES.washiTape,
          transform: "rotate(7deg)",
          boxShadow: "0 2px 6px rgba(0,0,0,0.16)",
        }}
      />

      {/* News screenshot or fallback broadsheet card */}
      {imageSrc ? (
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            filter: "sepia(0.14) contrast(1.06)",
          }}
        />
      ) : (
        <div
          style={{
            padding: "24px 22px",
            borderTop: `4px solid ${COLLAGE_SWATCHES.ink}`,
            borderBottom: `2px solid ${COLLAGE_SWATCHES.ink}`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily: INTER_TIGHT,
              fontWeight: 900,
              fontSize: 38,
              lineHeight: 1.08,
              color: COLLAGE_SWATCHES.ink,
            }}
          >
            {fallbackHeadline ?? "Headline berita utama dari tangkapan layar riset"}
          </div>
          <div
            style={{
              height: 160,
              backgroundColor: "rgba(28, 27, 25, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: INTER_TIGHT,
              fontWeight: 600,
              fontSize: 20,
              color: "rgba(28, 27, 25, 0.55)",
            }}
          >
            [NEWS COVER SCREENSHOT]
          </div>
        </div>
      )}

      {/* Printed dateline strip */}
      <div
        style={{
          marginTop: 14,
          display: "inline-block",
          backgroundColor: COLLAGE_SWATCHES.ink,
          color: COLLAGE_SWATCHES.newsprint,
          fontFamily: INTER_TIGHT,
          fontWeight: 700,
          fontSize: 19,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          padding: "6px 14px",
        }}
      >
        SUMBER: {sourceCredit}
      </div>

      {/* Optional rubber stamp */}
      {stampText ? (
        <RubberStamp
          text={stampText}
          delayFrames={delayFrames + 12}
          style={{
            position: "absolute",
            right: -18,
            bottom: 24,
          }}
        />
      ) : null}
    </div>
  );
};
