import React from "react";
import { useCurrentFrame } from "remotion";
import { COURIER_PRIME } from "../../core/fonts";
import { computeBreathing, computeEntrance } from "../investigation/motion";
import { COLLAGE_SWATCHES } from "../investigation/palette";

export type SilhouetteKind = "person" | "cat" | "custom";

export type SilhouetteCutoutProps = {
  /** Mandatory ALL-CAPS name label strip directly above the silhouette (e.g. "RIZAL", "KUCING") */
  nameLabel: string;
  /** Flat single-colour fill (no gradients, shading, or facial features per flow.md) */
  fillColor?: string;
  /** Scissor-cut rim style: crisp off-white paper rim or bold crimson outline */
  rimStyle?: "white" | "crimson";
  kind?: SilhouetteKind;
  /** Custom SVG path d when kind="custom" (viewBox 0 0 200 260) */
  customPath?: string;
  width?: number;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

const SILHOUETTE_PATHS: Record<Exclude<SilhouetteKind, "custom">, string> = {
  person:
    "M100 22 C82 22 70 36 70 54 C70 72 82 86 100 86 C118 86 130 72 130 54 C130 36 118 22 100 22 Z M54 108 C54 96 68 92 100 92 C132 92 146 96 146 108 L158 192 L138 194 L132 248 L68 248 L62 194 L42 192 Z",
  cat:
    "M68 42 L80 68 L112 68 L124 42 L132 76 C140 88 138 106 126 116 L136 184 C152 184 166 172 164 156 C162 144 176 142 178 156 C182 184 158 206 132 206 L128 242 L64 242 L58 164 C56 132 62 114 70 104 C60 92 60 76 68 42 Z",
};

/**
 * Strictly implements the flow.md `viral-case` silhouette exception in vox-director collage style:
 * - Single flat solid-colour paper shape (zero faces, hands detail, fur/skin texture, shading)
 * - Crisp scissor-cut off-white (or crimson) paper rim + real drop shadow
 * - Mandatory small taped ALL-CAPS name label directly above
 * - vox-director pop_settle entrance + subtle breathing sway
 */
export const SilhouetteCutout: React.FC<SilhouetteCutoutProps> = ({
  nameLabel,
  fillColor = "#1C1B19",
  rimStyle = "white",
  kind = "person",
  customPath,
  width = 240,
  rotationDeg = -2,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const ent = computeEntrance(frame, {
    mode: "pop_settle",
    delayFrames,
    durationFrames: 12,
    baseRotate: rotationDeg,
    spinDeg: 5,
  });
  const breath = computeBreathing(frame, nameLabel.length + 5, 0.7, 0.012);

  const pathD =
    kind === "custom" && customPath
      ? customPath
      : SILHOUETTE_PATHS[kind === "custom" ? "person" : kind];

  const height = Math.round(width * 1.3);
  const rimColor =
    rimStyle === "crimson"
      ? COLLAGE_SWATCHES.stampRed
      : COLLAGE_SWATCHES.cutoutEdge;

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        opacity: ent.opacity,
        transform: `scale(${(ent.scale * breath.scaleMult).toFixed(4)}) rotate(${(ent.rotate + breath.rotateDelta).toFixed(2)}deg)`,
        ...style,
      }}
    >
      {/* Mandatory ALL-CAPS taped paper name label */}
      <div
        style={{
          position: "relative",
          backgroundColor: COLLAGE_SWATCHES.newsprint,
          color: COLLAGE_SWATCHES.ink,
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 20,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: "7px 20px",
          border: `3px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
          boxShadow: COLLAGE_SWATCHES.paperShadow,
          transform: "rotate(-1.5deg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -11,
            left: "50%",
            width: 56,
            height: 16,
            transform: "translateX(-50%) rotate(2deg)",
            backgroundColor: COLLAGE_SWATCHES.washiTape,
          }}
        />
        {nameLabel}
      </div>

      {/* Scissor-cut flat single-colour paper silhouette */}
      <svg
        width={width}
        height={height}
        viewBox="0 0 200 260"
        style={{
          filter: "drop-shadow(8px 14px 18px rgba(0, 0, 0, 0.58))",
          overflow: "visible",
        }}
      >
        <path
          d={pathD}
          fill={rimColor}
          stroke={rimColor}
          strokeWidth={18}
          strokeLinejoin="round"
        />
        <path d={pathD} fill={fillColor} />
      </svg>
    </div>
  );
};
