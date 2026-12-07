import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COURIER_PRIME, INTER_TIGHT } from "../../core/fonts";
import { ARCHIVAL_SURFACES, ARCHIVAL_SWATCHES } from "./palette";
import { RubberStamp } from "./RubberStamp";
import { microPaperJitter, steppedProgress } from "./stopMotion";

export type NewsClippingProps = {
  /** Path inside public/ to real news screenshot PNG (optional; falls back to archival broadsheet) */
  imageSrc?: string;
  /** Fallback headline text when previewing without screenshot */
  fallbackHeadline?: string;
  /** Printed archival credit strip, e.g. "KOMPAS.COM · 2024" */
  sourceCredit: string;
  /** Optional boxed archival rubber stamp overlay, e.g. "ARSIP", "CEK FAKTA" */
  stampText?: string;
  /** Pin top corners with brass pushpins instead of masking tape */
  pinStyle?: "tape" | "brass";
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Torn archival newsprint evidence clipping pinned with yellowed masking tape or brass pushpins,
 * matching ref.mp4's physical desk-dossier material language + flow.md research capture rule.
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
  const p = steppedProgress(frame, delayFrames, 12, 3);
  const jitter = microPaperJitter(frame, 17, 6);

  const translateY = interpolate(p, [0, 1], [38, 0]);
  const opacity = p > 0 ? 1 : 0;

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: ARCHIVAL_SURFACES.agedParchment,
        padding: 18,
        border: `5px solid ${ARCHIVAL_SWATCHES.cutoutRim}`,
        boxShadow: ARCHIVAL_SWATCHES.paperShadow,
        transform: `translate(${jitter.dx * 0.3}px, ${translateY + jitter.dy * 0.3}px) rotate(${rotationDeg + jitter.rot * 0.3}deg)`,
        opacity,
        ...style,
      }}
    >
      {/* Top corner fasteners: yellowed masking tape or antique brass pushpins */}
      {pinStyle === "brass" ? (
        <>
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 16,
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: `radial-gradient(circle at 34% 30%, #EFE0AC 0%, ${ARCHIVAL_SWATCHES.brassMid} 62%, ${ARCHIVAL_SWATCHES.brassShadow} 100%)`,
              boxShadow: "3px 5px 8px rgba(14, 10, 6, 0.5)",
              zIndex: 5,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 10,
              right: 16,
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: `radial-gradient(circle at 34% 30%, #EFE0AC 0%, ${ARCHIVAL_SWATCHES.brassMid} 62%, ${ARCHIVAL_SWATCHES.brassShadow} 100%)`,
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
              top: -16,
              left: 38,
              width: 106,
              height: 26,
              backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
              transform: "rotate(-7deg)",
              boxShadow: "0 2px 5px rgba(22,18,14,0.18)",
              zIndex: 5,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -15,
              right: 38,
              width: 106,
              height: 26,
              backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
              transform: "rotate(6deg)",
              boxShadow: "0 2px 5px rgba(22,18,14,0.18)",
              zIndex: 5,
            }}
          />
        </>
      )}

      {/* News screenshot (archival B&W / warm desaturated tone) or fallback broadsheet card */}
      {imageSrc ? (
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            filter: "grayscale(0.85) sepia(0.14) contrast(1.12)",
          }}
        />
      ) : (
        <div
          style={{
            padding: "22px 20px",
            borderTop: `3px solid ${ARCHIVAL_SWATCHES.ink}`,
            borderBottom: `1.5px solid ${ARCHIVAL_SWATCHES.ink}`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
          }}
        >
          <div
            style={{
              fontFamily: INTER_TIGHT,
              fontWeight: 800,
              fontSize: 34,
              lineHeight: 1.1,
              color: ARCHIVAL_SWATCHES.ink,
            }}
          >
            {fallbackHeadline ?? "Headline berita utama dari tangkapan layar riset"}
          </div>
          <div
            style={{
              height: 150,
              backgroundColor: "rgba(28, 27, 25, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "0.06em",
              color: "rgba(28, 27, 25, 0.52)",
            }}
          >
            [ARCHIVAL NEWS CAPTURE]
          </div>
        </div>
      )}

      {/* Typewriter source + year credit strip */}
      <div
        style={{
          marginTop: 14,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: ARCHIVAL_SWATCHES.labelPaper,
          color: ARCHIVAL_SWATCHES.ink,
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 19,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          padding: "7px 14px",
          borderLeft: `4px solid ${ARCHIVAL_SWATCHES.signalRed}`,
        }}
      >
        SUMBER: {sourceCredit}
      </div>

      {/* Optional boxed archival rubber stamp */}
      {stampText ? (
        <RubberStamp
          text={stampText}
          delayFrames={delayFrames + 12}
          style={{
            position: "absolute",
            right: -12,
            bottom: 20,
          }}
        />
      ) : null}
    </div>
  );
};
