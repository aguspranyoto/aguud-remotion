import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COURIER_PRIME } from "../../core/fonts";
import { ARCHIVAL_SWATCHES } from "./palette";
import { microPaperJitter, steppedProgress } from "./stopMotion";

export type TypewriterStripProps = {
  /** Short ALL-CAPS documentary label (2-5 words, e.g. "MARET 2024", "ESKALASI") */
  text: string;
  /** Show translucent masking tape strip across top edge */
  withTape?: boolean;
  /** Show physical red cotton yarn underline directly beneath the strip (like ref.mp4 ending) */
  withRedYarn?: boolean;
  fontSize?: number;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Physical cut/torn paper strip carrying monospaced typewriter ALL-CAPS ink,
 * matching ref.mp4's primary documentary typography ("MARCH 8, 1965", "ESCALATION", "MILLIONS OF LIVES").
 */
export const TypewriterStrip: React.FC<TypewriterStripProps> = ({
  text,
  withTape = true,
  withRedYarn = false,
  fontSize = 32,
  rotationDeg = -1.2,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 9, 3);
  const jitter = microPaperJitter(frame, text.length, 6);

  const translateY = interpolate(p, [0, 1], [-18, 0]);
  const scale = interpolate(p, [0, 1], [1.06, 1]);
  const opacity = p > 0 ? 1 : 0;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        transform: `translate(${jitter.dx * 0.4}px, ${translateY + jitter.dy * 0.4}px) scale(${scale}) rotate(${rotationDeg + jitter.rot * 0.4}deg)`,
        ...style,
      }}
    >
      {/* Translucent yellowed masking tape */}
      {withTape ? (
        <div
          style={{
            position: "absolute",
            top: -16,
            left: "50%",
            width: 88,
            height: 24,
            transform: "translateX(-50%) rotate(-2deg)",
            backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
            boxShadow: "0 2px 5px rgba(22,18,14,0.16)",
            zIndex: 2,
            clipPath:
              "polygon(2% 0%, 98% 4%, 100% 94%, 95% 100%, 4% 96%, 0% 88%)",
          }}
        />
      ) : null}

      {/* Cut paper strip */}
      <div
        style={{
          backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
          padding: "12px 26px",
          boxShadow: ARCHIVAL_SWATCHES.paperShadow,
          border: "1px solid rgba(28,27,25,0.08)",
          clipPath:
            "polygon(0% 3%, 4% 0%, 96% 1%, 100% 5%, 99% 97%, 95% 100%, 3% 98%, 0% 95%)",
        }}
      >
        <span
          style={{
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: ARCHIVAL_SWATCHES.ink,
            lineHeight: 1.05,
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </span>
      </div>

      {/* Optional red cotton yarn underline (signature ref.mp4 verdict motif) */}
      {withRedYarn ? (
        <svg
          width="96%"
          height="14"
          viewBox="0 0 260 14"
          preserveAspectRatio="none"
          style={{
            marginTop: 6,
            filter: "drop-shadow(1px 3px 3px rgba(22,18,14,0.32))",
          }}
        >
          <path
            d="M 4 8 Q 68 4, 130 7 T 256 6"
            fill="none"
            stroke={ARCHIVAL_SWATCHES.signalRed}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </svg>
      ) : null}
    </div>
  );
};
