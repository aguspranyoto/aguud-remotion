import React from "react";
import { useCurrentFrame } from "remotion";
import { ANTON, COURIER_PRIME } from "../../core/fonts";
import { computeBreathing, computeEntrance } from "./motion";
import { COLLAGE_SWATCHES } from "./palette";

export type RubberStampProps = {
  text: string;
  color?: string;
  /** "box" = rectangular distressed ink stamp; "seal" = circular red paper seal */
  variant?: "box" | "seal";
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Bold distressed ink stamp or circular vox-director red paper seal.
 * Enters via slap() overshoot.
 */
export const RubberStamp: React.FC<RubberStampProps> = ({
  text,
  color = COLLAGE_SWATCHES.stampRed,
  variant = "box",
  rotationDeg = -7,
  delayFrames = 14,
  style,
}) => {
  const frame = useCurrentFrame();
  const ent = computeEntrance(frame, {
    mode: "slap",
    delayFrames,
    durationFrames: 8,
    baseRotate: rotationDeg,
    spinDeg: 4,
  });

  if (ent.opacity <= 0.01) return null;

  if (variant === "seal") {
    return (
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 112,
          height: 112,
          borderRadius: "50%",
          backgroundColor: color,
          border: `5px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
          boxShadow: COLLAGE_SWATCHES.paperShadow,
          opacity: ent.opacity,
          transform: `rotate(${ent.rotate.toFixed(2)}deg) scale(${ent.scale.toFixed(4)})`,
          ...style,
        }}
      >
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: "50%",
            border: `2px dashed ${COLLAGE_SWATCHES.cutoutEdge}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 6,
          }}
        >
          <span
            style={{
              fontFamily: ANTON,
              fontSize: 22,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: COLLAGE_SWATCHES.cutoutEdge,
              textAlign: "center",
              lineHeight: 1.02,
            }}
          >
            {text}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "8px 20px",
        border: `4px solid ${color}`,
        borderRadius: 4,
        backgroundColor: "rgba(242, 234, 216, 0.92)",
        boxShadow: "4px 6px 12px rgba(15, 12, 10, 0.34)",
        opacity: ent.opacity,
        transform: `rotate(${ent.rotate.toFixed(2)}deg) scale(${ent.scale.toFixed(4)})`,
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: ANTON,
          fontSize: 28,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color,
          lineHeight: 1.05,
        }}
      >
        {text}
      </span>
    </div>
  );
};

export type CutoutStatProps = {
  value: string;
  label?: string;
  color?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Big punchy cut-out stat sticker (ANTON, 108px) on jagged torn #F2EAD8 newsprint
 * with #FAF6EC scissor-cut border, halftone accent strip, and angled washi tape.
 */
export const CutoutStat: React.FC<CutoutStatProps> = ({
  value,
  label,
  color = COLLAGE_SWATCHES.stampRed,
  delayFrames = 9,
  style,
}) => {
  const frame = useCurrentFrame();
  const ent = computeEntrance(frame, {
    mode: "pop_settle",
    delayFrames,
    durationFrames: 12,
    baseRotate: -1.6,
    spinDeg: 5,
  });
  const breath = computeBreathing(frame, value.length + 5, 0.55, 0.01);

  if (ent.opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        backgroundColor: COLLAGE_SWATCHES.newsprint,
        padding: "22px 38px",
        border: `7px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
        boxShadow: COLLAGE_SWATCHES.deepPaperShadow,
        opacity: ent.opacity,
        transform: `scale(${(ent.scale * breath.scaleMult).toFixed(4)}) rotate(${(ent.rotate + breath.rotateDelta).toFixed(2)}deg)`,
        ...style,
      }}
    >
      {/* Washi tape strip */}
      <div
        style={{
          position: "absolute",
          top: -16,
          left: "50%",
          width: 98,
          height: 24,
          transform: "translateX(-50%) rotate(2deg)",
          backgroundColor: COLLAGE_SWATCHES.washiTape,
          clipPath: "polygon(2% 0%, 98% 4%, 100% 94%, 95% 100%, 3% 96%, 0% 88%)",
        }}
      />

      <div
        style={{
          fontFamily: ANTON,
          fontWeight: 400,
          fontSize: 108,
          lineHeight: 0.94,
          letterSpacing: "0.01em",
          color,
          textShadow: "2px 2px 0px rgba(28, 27, 25, 0.14)",
        }}
      >
        {value}
      </div>
      {label ? (
        <div
          style={{
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: COLLAGE_SWATCHES.ink,
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};
