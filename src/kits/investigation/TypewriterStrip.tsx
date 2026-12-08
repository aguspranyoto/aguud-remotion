import React from "react";
import { useCurrentFrame } from "remotion";
import { COURIER_PRIME } from "../../core/fonts";
import { computeBreathing, computeEntrance } from "./motion";
import { COLLAGE_SWATCHES } from "./palette";

export type TypewriterStripProps = {
  /** Short ALL-CAPS label (2-5 words, e.g. "MARET 2024", "ESKALASI") */
  text: string;
  /** Show translucent washi tape strip across top edge */
  withTape?: boolean;
  /** Show physical red underline accent directly beneath the strip */
  withRedYarn?: boolean;
  fontSize?: number;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Torn newsprint label strip carrying monospaced ALL-CAPS ink,
 * entering via vox-director slap/fly_in + subtle breathing sway.
 */
export const TypewriterStrip: React.FC<TypewriterStripProps> = ({
  text,
  withTape = true,
  withRedYarn = false,
  fontSize = 30,
  rotationDeg = -1.4,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const ent = computeEntrance(frame, {
    mode: "slap",
    delayFrames,
    durationFrames: 10,
    baseRotate: rotationDeg,
    spinDeg: 3,
  });
  const breath = computeBreathing(frame, text.length, 0.4, 0.006);

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: ent.opacity,
        transform: `scale(${(ent.scale * breath.scaleMult).toFixed(4)}) rotate(${(ent.rotate + breath.rotateDelta).toFixed(2)}deg)`,
        ...style,
      }}
    >
      {withTape ? (
        <div
          style={{
            position: "absolute",
            top: -15,
            left: "50%",
            width: 88,
            height: 24,
            transform: "translateX(-50%) rotate(-3deg)",
            backgroundColor: COLLAGE_SWATCHES.washiTape,
            boxShadow: "0 2px 5px rgba(15,12,10,0.2)",
            zIndex: 2,
            clipPath:
              "polygon(2% 0%, 98% 4%, 100% 94%, 95% 100%, 4% 96%, 0% 88%)",
          }}
        />
      ) : null}

      <div
        style={{
          backgroundColor: COLLAGE_SWATCHES.newsprint,
          padding: "12px 26px",
          boxShadow: COLLAGE_SWATCHES.paperShadow,
          border: `3px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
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
            color: COLLAGE_SWATCHES.ink,
            lineHeight: 1.05,
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </span>
      </div>

      {withRedYarn ? (
        <svg
          width="96%"
          height="14"
          viewBox="0 0 260 14"
          preserveAspectRatio="none"
          style={{
            marginTop: 6,
            filter: "drop-shadow(1px 3px 3px rgba(15,12,10,0.34))",
          }}
        >
          <path
            d="M 4 8 Q 68 4, 130 7 T 256 6"
            fill="none"
            stroke={COLLAGE_SWATCHES.stampRed}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </svg>
      ) : null}
    </div>
  );
};
