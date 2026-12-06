import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "../../core/fonts";
import { EXPLAINER_PALETTE } from "./palette";

export type GaugeCardProps = {
  label: string;
  /** Target fill progress 0..1 */
  fromProgress?: number;
  toProgress?: number;
  leftLabel?: string;
  midLabel?: string;
  rightLabel?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Animated temperature/pressure gradient gauge card (references/explainer/reference.md §5.5).
 */
export const GaugeCard: React.FC<GaugeCardProps> = ({
  label,
  fromProgress = 0.2,
  toProgress = 0.85,
  leftLabel = "DINGIN",
  midLabel = "UDARA LUAR",
  rightLabel = "PANAS",
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const anim = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 24, stiffness: 90 },
  });
  const pct = interpolate(anim, [0, 1], [fromProgress, toProgress]) * 100;

  return (
    <div
      style={{
        backgroundColor: EXPLAINER_PALETTE.cardWhite,
        borderRadius: 20,
        padding: "22px 26px",
        boxShadow: "0 10px 22px rgba(20, 20, 20, 0.14)",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 700,
          fontSize: 16,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: EXPLAINER_PALETTE.eyebrowGrey,
        }}
      >
        {label}
      </div>

      <div
        style={{
          position: "relative",
          height: 28,
          borderRadius: 999,
          backgroundColor: "#E6E2DC",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${EXPLAINER_PALETTE.coolBlue} 0%, #7C5AC2 55%, ${EXPLAINER_PALETTE.accentRed} 100%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -2,
            bottom: -2,
            left: `calc(${pct}% - 3px)`,
            width: 6,
            borderRadius: 3,
            backgroundColor: EXPLAINER_PALETTE.inkStrong,
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: INTER_TIGHT,
          fontWeight: 700,
          fontSize: 15,
          letterSpacing: "0.1em",
          color: EXPLAINER_PALETTE.eyebrowGrey,
        }}
      >
        <span>{leftLabel}</span>
        <span>{midLabel}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
};

export type BarComparisonItem = {
  label: string;
  /** Width percentage 0..100 */
  percent: number;
  color?: string;
};

export type BarComparisonCardProps = {
  title: string;
  items: BarComparisonItem[];
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Horizontal bar-comparison card (references/explainer/reference.md §5.6).
 */
export const BarComparisonCard: React.FC<BarComparisonCardProps> = ({
  title,
  items,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        backgroundColor: EXPLAINER_PALETTE.cardWhite,
        borderRadius: 20,
        padding: "22px 26px",
        boxShadow: "0 10px 22px rgba(20, 20, 20, 0.14)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 700,
          fontSize: 16,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: EXPLAINER_PALETTE.eyebrowGrey,
        }}
      >
        {title}
      </div>

      {items.map((item, idx) => {
        const anim = spring({
          frame: Math.max(0, frame - delayFrames - idx * 6),
          fps,
          config: { damping: 20, stiffness: 130 },
        });
        const widthPct = interpolate(anim, [0, 1], [0, item.percent]);

        return (
          <div
            key={`${item.label}-${idx}`}
            style={{ display: "flex", alignItems: "center", gap: 16 }}
          >
            <div
              style={{
                width: 96,
                fontFamily: INTER_TIGHT,
                fontWeight: 800,
                fontSize: 24,
                color: EXPLAINER_PALETTE.ink,
              }}
            >
              {item.label}
            </div>
            <div
              style={{
                flex: 1,
                height: 26,
                borderRadius: 999,
                backgroundColor: "#E8E4DE",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${widthPct}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: item.color ?? EXPLAINER_PALETTE.coolBlue,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export type ChecklistRow = {
  text: string;
  source?: string;
};

export type ChecklistCardProps = {
  rows: ChecklistRow[];
  /** Frames between each checkbox ticking yellow */
  staggerFrames?: number;
  startFrame?: number;
  style?: React.CSSProperties;
};

/**
 * Staggered checklist card with yellow ticks & right-aligned source credits
 * (references/explainer/reference.md §5.7).
 */
export const ChecklistCard: React.FC<ChecklistCardProps> = ({
  rows,
  staggerFrames = 14,
  startFrame = 8,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        backgroundColor: EXPLAINER_PALETTE.cardWhite,
        borderRadius: 20,
        padding: "12px 26px",
        boxShadow: "0 10px 22px rgba(20, 20, 20, 0.14)",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {rows.map((row, idx) => {
        const tickStart = startFrame + idx * staggerFrames;
        const ticked = frame >= tickStart;
        const pop = spring({
          frame: Math.max(0, frame - tickStart),
          fps,
          config: { damping: 14, stiffness: 220 },
        });

        return (
          <div
            key={`${row.text}-${idx}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              padding: "18px 0",
              borderBottom:
                idx < rows.length - 1 ? "1.5px solid #EAE6DF" : "none",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: `2.5px solid ${EXPLAINER_PALETTE.outline}`,
                  backgroundColor: ticked
                    ? EXPLAINER_PALETTE.highlightYellow
                    : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: ticked
                    ? `scale(${interpolate(pop, [0, 1], [0.7, 1])})`
                    : "scale(1)",
                }}
              >
                {ticked ? (
                  <svg width="18" height="18" viewBox="0 0 20 20">
                    <path
                      d="M4 10.5 L8.2 14.5 L16 6"
                      fill="none"
                      stroke={EXPLAINER_PALETTE.inkStrong}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : null}
              </div>

              <span
                style={{
                  fontFamily: INTER_TIGHT,
                  fontWeight: 700,
                  fontSize: 24,
                  color: EXPLAINER_PALETTE.ink,
                }}
              >
                {row.text}
              </span>
            </div>

            {row.source ? (
              <span
                style={{
                  fontFamily: INTER_TIGHT,
                  fontWeight: 600,
                  fontSize: 14,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: EXPLAINER_PALETTE.eyebrowGrey,
                  whiteSpace: "nowrap",
                }}
              >
                {row.source}
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
