import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { COLLAGE_SWATCHES } from "../investigation/palette";

export type SilhouetteKind = "person" | "cat" | "custom";

export type SilhouetteCutoutProps = {
  /** Mandatory ALL-CAPS name label strip directly above the silhouette (e.g. "RIZAL", "KUCING") */
  nameLabel: string;
  /** Flat single-colour fill (no gradients, shading, or facial features per flow.md) */
  fillColor?: string;
  kind?: SilhouetteKind;
  /** Custom SVG path d when kind="custom" (viewBox 0 0 200 260) */
  customPath?: string;
  width?: number;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

const SILHOUETTE_PATHS: Record<Exclude<SilhouetteKind, "custom">, string> = {
  // Simple flat standing figure silhouette (head + shoulders + torso, zero facial details)
  person:
    "M100 22 C82 22 70 36 70 54 C70 72 82 86 100 86 C118 86 130 72 130 54 C130 36 118 22 100 22 Z M54 108 C54 96 68 92 100 92 C132 92 146 96 146 108 L158 192 L138 194 L132 248 L68 248 L62 194 L42 192 Z",
  // Simple flat seated cat silhouette (ears + head + body + curled tail, zero facial details)
  cat:
    "M68 42 L80 68 L112 68 L124 42 L132 76 C140 88 138 106 126 116 L136 184 C152 184 166 172 164 156 C162 144 176 142 178 156 C182 184 158 206 132 206 L128 242 L64 242 L58 164 C56 132 62 114 70 104 C60 92 60 76 68 42 Z",
};

/**
 * Strictly implements the flow.md `viral-case` silhouette exception:
 * - Single flat solid-colour paper shape (zero faces, hands detail, fur/skin texture, shading)
 * - Scissor-cut cream border + real paper drop shadow
 * - Mandatory small torn-paper ALL-CAPS name label directly above
 */
export const SilhouetteCutout: React.FC<SilhouetteCutoutProps> = ({
  nameLabel,
  fillColor = "#1C1B19",
  kind = "person",
  customPath,
  width = 240,
  rotationDeg = -2,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 190 },
  });

  const translateY = interpolate(enter, [0, 1], [50, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  const pathD =
    kind === "custom" && customPath
      ? customPath
      : SILHOUETTE_PATHS[kind === "custom" ? "person" : kind];

  const height = Math.round(width * 1.3);

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity,
        transform: `translateY(${translateY}px) rotate(${rotationDeg}deg)`,
        ...style,
      }}
    >
      {/* Mandatory ALL-CAPS torn-paper name label */}
      <div
        style={{
          backgroundColor: COLLAGE_SWATCHES.newsprint,
          color: COLLAGE_SWATCHES.ink,
          fontFamily: INTER_TIGHT,
          fontWeight: 900,
          fontSize: 22,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          padding: "6px 18px",
          border: `2px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
          boxShadow: "0 6px 12px rgba(0, 0, 0, 0.4)",
          transform: "rotate(-1.5deg)",
        }}
      >
        {nameLabel}
      </div>

      {/* Scissor-cut flat single-colour paper silhouette */}
      <svg
        width={width}
        height={height}
        viewBox="0 0 200 260"
        style={{
          filter: "drop-shadow(8px 12px 12px rgba(0, 0, 0, 0.55))",
          overflow: "visible",
        }}
      >
        {/* Scissor-cut cream outer rim */}
        <path
          d={pathD}
          fill={COLLAGE_SWATCHES.cutoutEdge}
          stroke={COLLAGE_SWATCHES.cutoutEdge}
          strokeWidth={18}
          strokeLinejoin="round"
        />
        {/* Flat single-colour silhouette body */}
        <path d={pathD} fill={fillColor} />
      </svg>
    </div>
  );
};
