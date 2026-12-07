import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COURIER_PRIME, OSWALD } from "../../core/fonts";
import { ARCHIVAL_SURFACES, ARCHIVAL_SWATCHES } from "./palette";
import { steppedProgress } from "./stopMotion";

export type RubberStampProps = {
  text: string;
  /** Ink color: defaults to archival charcoal/purple-slate or surgical crimson */
  color?: string;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Thin rectangular boxed archival rubber stamp (matching ref.mp4's "ARCHIVE" & "ARCHIVAL RECORD" stamps).
 * Lands cleanly in stepped stop-motion with slight worn-ink translucency.
 */
export const RubberStamp: React.FC<RubberStampProps> = ({
  text,
  color = ARCHIVAL_SWATCHES.stampPurple,
  rotationDeg = -7,
  delayFrames = 15,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 6, 3);
  if (p <= 0) return null;

  const scale = interpolate(p, [0, 1], [1.22, 1]);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "8px 18px",
        border: `3px solid ${color}`,
        borderRadius: 2,
        backgroundColor: "transparent",
        transform: `rotate(${rotationDeg}deg) scale(${scale})`,
        opacity: 0.86,
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: "0.12em",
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
 * Taped aged-parchment archival stat card with ink-stamped numeral & typewriter caption
 * (rebuilt from ref.mp4's physical dossier material language).
 */
export const CutoutStat: React.FC<CutoutStatProps> = ({
  value,
  label,
  color = ARCHIVAL_SWATCHES.signalRed,
  delayFrames = 9,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 9, 3);
  if (p <= 0) return null;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        backgroundColor: ARCHIVAL_SURFACES.agedParchment,
        padding: "20px 36px",
        border: `4px solid ${ARCHIVAL_SWATCHES.cutoutRim}`,
        boxShadow: ARCHIVAL_SWATCHES.paperShadow,
        transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px) rotate(-1.4deg)`,
        ...style,
      }}
    >
      {/* Masking tape strip at top */}
      <div
        style={{
          position: "absolute",
          top: -14,
          left: "50%",
          width: 92,
          height: 22,
          transform: "translateX(-50%) rotate(1.5deg)",
          backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
        }}
      />

      <div
        style={{
          fontFamily: OSWALD,
          fontWeight: 700,
          fontSize: 108,
          lineHeight: 0.94,
          letterSpacing: "-0.02em",
          color,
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
            color: ARCHIVAL_SWATCHES.ink,
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};
