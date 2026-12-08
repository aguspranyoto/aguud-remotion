import React from "react";
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { ANTON, COURIER_PRIME } from "../../core/fonts";
import { computeBreathing, computeEntrance } from "./motion";
import { COLLAGE_SWATCHES } from "./palette";

export type TornBannerProps = {
  /** Primary ALL-CAPS headline word(s) */
  lead: string;
  /** Optional contrasting bold accent word(s) */
  accent?: string;
  accentColor?: string;
  /** Optional small red circular seal sticker (e.g. "2024", "FAKTA") */
  sealText?: string;
  rotationDeg?: number;
  withTape?: boolean;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Signature vox-director torn-paper ALL-CAPS headline banner (used on WIDE / title shots).
 * Bold ANTON typography on jagged #F2EAD8 newsprint with real paper drop shadow,
 * angled washi tape, slight print misregistration, and optional circular red seal.
 */
export const TornBanner: React.FC<TornBannerProps> = ({
  lead,
  accent,
  accentColor = COLLAGE_SWATCHES.stampRed,
  sealText,
  rotationDeg = -1.6,
  withTape = true,
  delayFrames = 3,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;

  const ent = computeEntrance(frame, {
    mode: "slap",
    delayFrames,
    durationFrames: 11,
    baseRotate: rotationDeg,
    spinDeg: 3,
  });
  const breath = computeBreathing(frame, lead.length + 2, 0.45, 0.008);

  const fontSize = isLandscape ? 72 : 82;

  return (
    <Interactive.Div
      name="TornBanner"
      style={{
        position: "absolute",
        top: isLandscape ? 48 : 114,
        left: isLandscape ? 72 : 44,
        right: isLandscape ? 72 : 44,
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        opacity: ent.opacity,
        translate: `${ent.translateX.toFixed(1)}px ${ent.translateY.toFixed(1)}px`,
        scale: (ent.scale * breath.scaleMult).toFixed(4),
        rotate: `${(ent.rotate + breath.rotateDelta).toFixed(2)}deg`,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: isLandscape ? 1280 : 980,
          backgroundColor: COLLAGE_SWATCHES.newsprint,
          padding: isLandscape ? "18px 46px" : "20px 40px",
          boxShadow: COLLAGE_SWATCHES.deepPaperShadow,
          border: `3px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
          clipPath:
            "polygon(0% 5%, 4% 0%, 16% 2%, 31% 0%, 52% 2%, 74% 0%, 96% 3%, 100% 8%, 99% 93%, 95% 100%, 73% 98%, 49% 100%, 24% 97%, 3% 100%, 0% 92%)",
        }}
      >
        <div
          style={{
            fontFamily: ANTON,
            fontWeight: 400,
            fontSize,
            lineHeight: 0.96,
            letterSpacing: "0.02em",
            textTransform: "uppercase",
            color: COLLAGE_SWATCHES.ink,
            textAlign: "center",
            textShadow: "2px 2px 0px rgba(209, 59, 46, 0.18)",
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

      {/* Angled translucent washi tape */}
      {withTape ? (
        <>
          <div
            style={{
              position: "absolute",
              top: -16,
              left: "18%",
              width: 112,
              height: 28,
              backgroundColor: COLLAGE_SWATCHES.washiTape,
              transform: "rotate(-10deg)",
              boxShadow: "0 3px 6px rgba(15,12,10,0.22)",
              clipPath:
                "polygon(2% 0%, 98% 4%, 100% 94%, 95% 100%, 3% 96%, 0% 88%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -14,
              right: "18%",
              width: 108,
              height: 26,
              backgroundColor: COLLAGE_SWATCHES.washiTape,
              transform: "rotate(9deg)",
              boxShadow: "0 3px 6px rgba(15,12,10,0.22)",
              clipPath:
                "polygon(2% 0%, 98% 4%, 100% 94%, 95% 100%, 3% 96%, 0% 88%)",
            }}
          />
        </>
      ) : null}

      {/* Optional red circular seal sticker */}
      {sealText ? (
        <div
          style={{
            position: "absolute",
            right: "4%",
            bottom: -24,
            width: 82,
            height: 82,
            borderRadius: "50%",
            backgroundColor: COLLAGE_SWATCHES.stampRed,
            border: `4px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
            boxShadow: "4px 8px 14px rgba(10, 8, 6, 0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "rotate(12deg)",
          }}
        >
          <span
            style={{
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "0.06em",
              color: COLLAGE_SWATCHES.cutoutEdge,
              textTransform: "uppercase",
            }}
          >
            {sealText}
          </span>
        </div>
      ) : null}
    </Interactive.Div>
  );
};
