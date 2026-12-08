import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { COURIER_PRIME, INTER_TIGHT } from "../../core/fonts";
import { computeBreathing, computeEntrance } from "./motion";
import { COLLAGE_SWATCHES } from "./palette";
import { RubberStamp } from "./RubberStamp";

export type NewsClippingProps = {
  /** Path inside public/ to real news screenshot PNG (optional; falls back to editorial broadsheet) */
  imageSrc?: string;
  /** Fallback headline text when previewing without screenshot */
  fallbackHeadline?: string;
  /** Printed editorial credit strip, e.g. "KOMPAS.COM · 2024" */
  sourceCredit: string;
  /** Optional bold rubber stamp overlay, e.g. "ARSIP", "CEK FAKTA" */
  stampText?: string;
  /** Pin top corners with brass pushpins or angled washi tape */
  pinStyle?: "tape" | "brass";
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Torn-paper news evidence clipping (vox-director editorial collage style):
 * crisp scissor-cut #FAF6EC rim, warm #F2EAD8 newsprint frame, real drop shadow,
 * angled washi tape, and crisp high-contrast printed screenshot.
 */
export const NewsClipping: React.FC<NewsClippingProps> = ({
  imageSrc,
  fallbackHeadline,
  sourceCredit,
  stampText,
  pinStyle = "tape",
  rotationDeg = 1.4,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const ent = computeEntrance(frame, {
    mode: "fly_in",
    from: "B",
    delayFrames,
    durationFrames: 14,
    baseRotate: rotationDeg,
    spinDeg: 4,
    distancePx: 260,
  });
  const breath = computeBreathing(frame, 17, 0.45, 0.007);

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: COLLAGE_SWATCHES.newsprint,
        padding: 18,
        border: `8px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
        boxShadow: COLLAGE_SWATCHES.deepPaperShadow,
        opacity: ent.opacity,
        transform: `translate(${ent.translateX.toFixed(1)}px, ${ent.translateY.toFixed(1)}px) scale(${(ent.scale * breath.scaleMult).toFixed(4)}) rotate(${(ent.rotate + breath.rotateDelta).toFixed(2)}deg)`,
        ...style,
      }}
    >
      {/* Top corner fasteners: angled washi tape or gold-brass pins */}
      {pinStyle === "brass" ? (
        <>
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 16,
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: `radial-gradient(circle at 34% 30%, #FFF2B2 0%, ${COLLAGE_SWATCHES.gold} 62%, #7C5B18 100%)`,
              boxShadow: "3px 5px 8px rgba(14, 10, 6, 0.5)",
              zIndex: 5,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 10,
              right: 16,
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: `radial-gradient(circle at 34% 30%, #FFF2B2 0%, ${COLLAGE_SWATCHES.gold} 62%, #7C5B18 100%)`,
              boxShadow: "3px 5px 8px rgba(14, 10, 6, 0.5)",
              zIndex: 5,
            }}
          />
        </>
      ) : (
        <>
          <div
            style={{
              position: "absolute",
              top: -18,
              left: 34,
              width: 112,
              height: 28,
              backgroundColor: COLLAGE_SWATCHES.washiTape,
              transform: "rotate(-8deg)",
              boxShadow: "0 3px 6px rgba(15,12,10,0.24)",
              clipPath:
                "polygon(2% 0%, 98% 5%, 100% 94%, 95% 100%, 3% 96%, 0% 88%)",
              zIndex: 5,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -16,
              right: 34,
              width: 112,
              height: 28,
              backgroundColor: COLLAGE_SWATCHES.washiTape,
              transform: "rotate(7deg)",
              boxShadow: "0 3px 6px rgba(15,12,10,0.24)",
              clipPath:
                "polygon(2% 0%, 98% 5%, 100% 94%, 95% 100%, 3% 96%, 0% 88%)",
              zIndex: 5,
            }}
          />
        </>
      )}

      {/* News screenshot or fallback broadsheet card */}
      {imageSrc ? (
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            filter: "contrast(1.08) saturate(0.92)",
          }}
        />
      ) : (
        <div
          style={{
            padding: "22px 20px",
            borderTop: `4px solid ${COLLAGE_SWATCHES.ink}`,
            borderBottom: `2px solid ${COLLAGE_SWATCHES.ink}`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            backgroundColor: COLLAGE_SWATCHES.cutoutEdge,
          }}
        >
          <div
            style={{
              fontFamily: INTER_TIGHT,
              fontWeight: 800,
              fontSize: 34,
              lineHeight: 1.1,
              color: COLLAGE_SWATCHES.ink,
            }}
          >
            {fallbackHeadline ?? "Headline berita utama dari tangkapan layar riset"}
          </div>
          <div
            style={{
              height: 150,
              backgroundColor: "rgba(28, 27, 25, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "0.06em",
              color: "rgba(28, 27, 25, 0.55)",
            }}
          >
            [NEWS CAPTURE]
          </div>
        </div>
      )}

      {/* Source + year credit strip */}
      <div
        style={{
          marginTop: 14,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: COLLAGE_SWATCHES.ink,
          color: COLLAGE_SWATCHES.newsprint,
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 19,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          padding: "7px 14px",
          borderLeft: `5px solid ${COLLAGE_SWATCHES.stampRed}`,
        }}
      >
        SUMBER: {sourceCredit}
      </div>

      {/* Optional rubber stamp / red seal */}
      {stampText ? (
        <RubberStamp
          text={stampText}
          delayFrames={delayFrames + 12}
          style={{
            position: "absolute",
            right: -12,
            bottom: 18,
          }}
        />
      ) : null}
    </div>
  );
};
