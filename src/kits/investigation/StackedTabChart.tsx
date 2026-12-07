import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COURIER_PRIME } from "../../core/fonts";
import { ARCHIVAL_SURFACES, ARCHIVAL_SWATCHES } from "./palette";
import { steppedProgress } from "./stopMotion";

export type TabChartRow = {
  label: string;
  /** Optional relative width fraction 0.35 -> 1.0 (auto-escalates if omitted) */
  widthRatio?: number;
};

export type StackedTabChartProps = {
  /** Rows ordered from bottom (earliest/lowest) to top (latest/peak) */
  rows: TabChartRow[];
  /** Optional peak callout tag connected via red pin + string (e.g. "ANGKA NAIK") */
  peakTag?: string;
  delayFrames?: number;
  staggerFrames?: number;
  style?: React.CSSProperties;
};

const TAB_COLORS = [
  ARCHIVAL_SURFACES.manila,
  ARCHIVAL_SURFACES.kraft,
  ARCHIVAL_SWATCHES.labelPaperLight,
  ARCHIVAL_SURFACES.agedParchment,
  ARCHIVAL_SURFACES.mapTan,
];

/**
 * Signature ref.mp4 physical data visualization ("1964: 23,300" -> "1968: 536,100"):
 * Ascending horizontal torn-paper & manila-tab strips stacking upward in stepped stop-motion,
 * crowned with a crimson pushpin dot and string-tied typewriter tag.
 */
export const StackedTabChart: React.FC<StackedTabChartProps> = ({
  rows,
  peakTag,
  delayFrames = 6,
  staggerFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const total = rows.length;
  // Render top-to-bottom visually while animating bottom-to-top
  const reversed = [...rows].reverse();

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 0,
        width: "100%",
        ...style,
      }}
    >
      {/* Optional peak red pushpin + string-tied callout strip */}
      {peakTag ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 14,
            marginRight: 18,
            opacity: steppedProgress(
              frame,
              delayFrames + total * staggerFrames,
              6,
              3
            ),
          }}
        >
          <div
            style={{
              backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
              padding: "8px 18px",
              boxShadow: ARCHIVAL_SWATCHES.paperShadow,
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: "0.06em",
              color: ARCHIVAL_SWATCHES.ink,
              textTransform: "uppercase",
              transform: "rotate(-1.2deg)",
            }}
          >
            {peakTag}
          </div>
          <div
            style={{
              width: 48,
              height: 4,
              backgroundColor: ARCHIVAL_SWATCHES.signalRed,
              transform: "rotate(16deg)",
              boxShadow: "1px 3px 4px rgba(0,0,0,0.3)",
            }}
          />
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              backgroundColor: ARCHIVAL_SWATCHES.crimsonDot,
              boxShadow: "2px 4px 8px rgba(0,0,0,0.4)",
            }}
          />
        </div>
      ) : null}

      {reversed.map((row, revIdx) => {
        const chronologicalIdx = total - 1 - revIdx;
        const p = steppedProgress(
          frame,
          delayFrames + chronologicalIdx * staggerFrames,
          9,
          3
        );
        const autoRatio = 1 - (chronologicalIdx / Math.max(1, total - 1)) * 0.45;
        const widthPct = Math.round((row.widthRatio ?? autoRatio) * 100);
        const bg = TAB_COLORS[chronologicalIdx % TAB_COLORS.length];
        const slideX = interpolate(p, [0, 1], [-42, 0]);
        const isPeak = chronologicalIdx === total - 1;

        return (
          <div
            key={chronologicalIdx}
            style={{
              width: `${widthPct}%`,
              marginTop: revIdx === 0 ? 0 : -6,
              backgroundColor: bg,
              padding: "14px 24px",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 4,
              border: "1px solid rgba(28, 27, 25, 0.14)",
              boxShadow: "0 -3px 10px rgba(22, 18, 14, 0.22)",
              opacity: p > 0 ? 1 : 0,
              transform: `translateX(${slideX}px) rotate(${chronologicalIdx % 2 === 0 ? -0.6 : 0.5}deg)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: COURIER_PRIME,
                fontWeight: 700,
                fontSize: isPeak ? 28 : 25,
                letterSpacing: "0.04em",
                color: isPeak
                  ? ARCHIVAL_SWATCHES.signalRed
                  : ARCHIVAL_SWATCHES.ink,
              }}
            >
              {row.label}
            </span>
            {isPeak ? (
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: ARCHIVAL_SWATCHES.crimsonDot,
                }}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
