import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER, INTER_TIGHT, MERRIWEATHER } from "../../core/fonts";
import { DOT_GRID_PALETTE } from "./dotGridPalette";
import { HighlighterSweep, RedMarkerStroke } from "./EditorialMarks";
import { FoldedPaperReveal } from "./FoldedPaperReveal";
import { FoldedTextReveal } from "./FoldedTextReveal";

const RULE_EASE = Easing.bezier(0.22, 1, 0.36, 1);

export type EditorialStatCardProps = {
  label: string;
  stat: string;
  context: string;
  delta?: string;
  footnote?: string;
  delayFrames?: number;
  rotationDeg?: number;
  style?: React.CSSProperties;
};

/**
 * Matte black documentary stat card (#141413) with folded-paper entrance,
 * orientation-scaled bold serif/sans stat, animated red rule, and context lines.
 */
export const EditorialStatCard: React.FC<EditorialStatCardProps> = ({
  label,
  stat,
  context,
  delta,
  footnote,
  delayFrames = 6,
  rotationDeg = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  const ruleProgress = RULE_EASE(
    Math.max(0, Math.min(1, (frame - (delayFrames + 10)) / 12))
  );

  return (
    <FoldedPaperReveal
      delayFrames={delayFrames}
      durationFrames={18}
      rotationDeg={rotationDeg}
      tornEdges={false}
      style={style}
    >
      <div
        style={{
          backgroundColor: DOT_GRID_PALETTE.inkBlack,
          color: DOT_GRID_PALETTE.cardText,
          padding: isPortrait ? "36px 38px" : "28px 30px",
          display: "flex",
          flexDirection: "column",
          gap: isPortrait ? 16 : 12,
        }}
      >
        <FoldedTextReveal
          text={label}
          delayFrames={delayFrames + 5}
          durationFrames={10}
          chromatic={false}
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 600,
            fontSize: isPortrait ? 32 : 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "rgba(245, 245, 242, 0.78)",
          }}
        />
        <FoldedTextReveal
          text={stat}
          delayFrames={delayFrames + 7}
          durationFrames={12}
          chromatic={false}
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 800,
            fontSize: isPortrait ? 98 : 78,
            lineHeight: 0.98,
            color: DOT_GRID_PALETTE.cardText,
          }}
        />
        <FoldedTextReveal
          text={context}
          delayFrames={delayFrames + 9}
          durationFrames={10}
          chromatic={false}
          style={{
            fontFamily: INTER,
            fontWeight: 500,
            fontSize: isPortrait ? 36 : 20,
            lineHeight: 1.28,
            color: "rgba(245, 245, 242, 0.76)",
          }}
        />
        <div
          style={{
            height: 4,
            width: `${(ruleProgress * 100).toFixed(1)}%`,
            backgroundColor: DOT_GRID_PALETTE.markerRed,
            marginTop: 4,
            marginBottom: 4,
          }}
        />
        {delta ? (
          <FoldedTextReveal
            text={delta}
            delayFrames={delayFrames + 12}
            durationFrames={10}
            chromatic={false}
            style={{
              fontFamily: INTER_TIGHT,
              fontWeight: 700,
              fontSize: isPortrait ? 36 : 24,
              color: DOT_GRID_PALETTE.cardText,
            }}
          />
        ) : null}
        {footnote ? (
          <FoldedTextReveal
            text={footnote}
            delayFrames={delayFrames + 14}
            durationFrames={10}
            chromatic={false}
            style={{
              fontFamily: INTER,
              fontWeight: 500,
              fontSize: isPortrait ? 32 : 18,
              lineHeight: 1.25,
              color: "rgba(245, 245, 242, 0.64)",
            }}
          />
        ) : null}
      </div>
    </FoldedPaperReveal>
  );
};

export type FactStackRow = {
  headline: string;
  sublabel: string;
};

export type FactStackCardProps = {
  rows: FactStackRow[];
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Matte black stacked fast-facts box separated by animated red rules.
 */
export const FactStackCard: React.FC<FactStackCardProps> = ({
  rows,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <FoldedPaperReveal
      delayFrames={delayFrames}
      durationFrames={18}
      tornEdges={false}
      style={style}
    >
      <div
        style={{
          backgroundColor: DOT_GRID_PALETTE.inkBlack,
          color: DOT_GRID_PALETTE.cardText,
          padding: isPortrait ? "36px 36px" : "26px 28px",
          display: "flex",
          flexDirection: "column",
          gap: isPortrait ? 24 : 18,
        }}
      >
        {rows.map((row, idx) => {
          const rowDelay = delayFrames + 6 + idx * 5;
          const ruleP = RULE_EASE(
            Math.max(0, Math.min(1, (frame - (rowDelay + 4)) / 10))
          );

          return (
            <div
              key={`${idx}-${row.headline}`}
              style={{ display: "flex", flexDirection: "column", gap: 8 }}
            >
              <FoldedTextReveal
                text={row.headline}
                delayFrames={rowDelay}
                durationFrames={10}
                staggerFrames={2}
                chromatic={false}
                style={{
                  fontFamily: INTER_TIGHT,
                  fontWeight: 800,
                  fontSize: isPortrait ? 48 : 32,
                  lineHeight: 1.1,
                  color: DOT_GRID_PALETTE.cardText,
                }}
              />
              <FoldedTextReveal
                text={row.sublabel}
                delayFrames={rowDelay + 2}
                durationFrames={10}
                staggerFrames={2}
                chromatic={false}
                style={{
                  fontFamily: INTER,
                  fontWeight: 500,
                  fontSize: isPortrait ? 36 : 19,
                  lineHeight: 1.28,
                  color: "rgba(245, 245, 242, 0.76)",
                }}
              />
              {idx < rows.length - 1 ? (
                <div
                  style={{
                    marginTop: 10,
                    height: 3,
                    width: `${(ruleP * 100).toFixed(1)}%`,
                    backgroundColor: DOT_GRID_PALETTE.markerRed,
                  }}
                />
              ) : null}
            </div>
          );
        })}
      </div>
    </FoldedPaperReveal>
  );
};

export type EditorialQuoteCardProps = {
  quote: string;
  attribution: string;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * High-contrast matte black documentary quote card scaled for portrait readability.
 */
export const EditorialQuoteCard: React.FC<EditorialQuoteCardProps> = ({
  quote,
  attribution,
  delayFrames = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  const ruleP = RULE_EASE(
    Math.max(0, Math.min(1, (frame - (delayFrames + 12)) / 12))
  );

  return (
    <FoldedPaperReveal
      delayFrames={delayFrames}
      durationFrames={18}
      tornEdges={false}
      style={style}
    >
      <div
        style={{
          backgroundColor: DOT_GRID_PALETTE.inkBlack,
          color: DOT_GRID_PALETTE.cardText,
          padding: isPortrait ? "44px 42px" : "30px 32px",
          display: "flex",
          flexDirection: "column",
          gap: isPortrait ? 22 : 16,
        }}
      >
        <FoldedTextReveal
          text={`“${quote}”`}
          delayFrames={delayFrames + 5}
          durationFrames={10}
          staggerFrames={2}
          chromatic={false}
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 700,
            fontSize: isPortrait ? 54 : 34,
            lineHeight: 1.18,
            color: DOT_GRID_PALETTE.cardText,
          }}
        />
        <div
          style={{
            height: 4,
            width: `${(ruleP * 72).toFixed(1)}%`,
            backgroundColor: DOT_GRID_PALETTE.markerRed,
          }}
        />
        <FoldedTextReveal
          text={`— ${attribution}`}
          delayFrames={delayFrames + 14}
          durationFrames={10}
          chromatic={false}
          style={{
            fontFamily: INTER,
            fontWeight: 500,
            fontSize: isPortrait ? 32 : 20,
            color: "rgba(245, 245, 242, 0.78)",
          }}
        />
      </div>
    </FoldedPaperReveal>
  );
};

export type CompareColumn = {
  kicker: string;
  title: string;
  rows: { year: string; detail: string; highlighted?: boolean }[];
  bottomLabel: string;
  bottomValue: string;
};

export type SplitCompareBoardProps = {
  left: CompareColumn;
  right: CompareColumn;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Two-part Before / After documentary comparison board.
 * Automatically stacks with `flex-col` on portrait (9:16) and `flex-row` on landscape (16:9).
 */
export const SplitCompareBoard: React.FC<SplitCompareBoardProps> = ({
  left,
  right,
  delayFrames = 4,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  const dividerOpacity = interpolate(
    frame,
    [delayFrames, delayFrames + 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const renderColumn = (col: CompareColumn, colOffset: number) => (
    <div
      style={{
        flex: isPortrait ? undefined : 1,
        width: isPortrait ? "100%" : undefined,
        display: "flex",
        flexDirection: "column",
        gap: isPortrait ? 14 : 18,
        padding: isPortrait ? "10px 8px" : "0 20px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <FoldedTextReveal
          text={col.kicker}
          delayFrames={delayFrames + colOffset}
          durationFrames={10}
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 700,
            fontSize: isPortrait ? 34 : 22,
            color: DOT_GRID_PALETTE.inkMuted,
          }}
        />
        <FoldedTextReveal
          text={col.title}
          delayFrames={delayFrames + colOffset + 3}
          durationFrames={12}
          style={{
            fontFamily: MERRIWEATHER,
            fontWeight: 900,
            fontSize: isPortrait ? 66 : 44,
            lineHeight: 1.06,
            color: DOT_GRID_PALETTE.inkBlack,
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: isPortrait ? 12 : 14 }}>
        {col.rows.map((r, i) => {
          const rowDelay = delayFrames + colOffset + 8 + i * 5;
          const inner = (
            <div style={{ padding: r.highlighted ? "8px 14px" : "2px 0" }}>
              <FoldedTextReveal
                text={r.year}
                delayFrames={rowDelay}
                durationFrames={9}
                style={{
                  fontFamily: INTER_TIGHT,
                  fontWeight: 800,
                  fontSize: isPortrait ? 34 : 22,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
              <div style={{ marginTop: 2 }}>
                <FoldedTextReveal
                  text={r.detail}
                  delayFrames={rowDelay + 2}
                  durationFrames={9}
                  staggerFrames={2}
                  style={{
                    fontFamily: INTER,
                    fontWeight: 500,
                    fontSize: isPortrait ? 38 : 21,
                    lineHeight: 1.25,
                    color: DOT_GRID_PALETTE.inkMuted,
                  }}
                />
              </div>
            </div>
          );

          return r.highlighted ? (
            <HighlighterSweep
              key={`${i}-${r.year}`}
              width="100%"
              height={isPortrait ? 108 : 62}
              delayFrames={rowDelay - 1}
              durationFrames={12}
            >
              {inner}
            </HighlighterSweep>
          ) : (
            <div key={`${i}-${r.year}`}>{inner}</div>
          );
        })}
      </div>

      <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 16 }}>
        <FoldedTextReveal
          text={col.bottomLabel}
          delayFrames={delayFrames + colOffset + 20}
          durationFrames={10}
          style={{
            fontFamily: INTER,
            fontWeight: 600,
            fontSize: isPortrait ? 34 : 20,
            color: DOT_GRID_PALETTE.inkMuted,
          }}
        />
        <FoldedTextReveal
          text={col.bottomValue}
          delayFrames={delayFrames + colOffset + 23}
          durationFrames={12}
          style={{
            fontFamily: MERRIWEATHER,
            fontWeight: 900,
            fontSize: isPortrait ? 64 : 48,
            color: DOT_GRID_PALETTE.inkBlack,
          }}
        />
      </div>
    </div>
  );

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: isPortrait ? "column" : "row",
        alignItems: "stretch",
        gap: isPortrait ? 18 : 0,
        width: "100%",
        ...style,
      }}
    >
      {renderColumn(left, 0)}
      {isPortrait ? (
        <div style={{ width: "100%", opacity: dividerOpacity }}>
          <RedMarkerStroke
            variant="underline"
            width={920}
            height={28}
            delayFrames={delayFrames + 4}
            durationFrames={18}
          />
        </div>
      ) : (
        <div
          style={{
            width: 36,
            display: "flex",
            justifyContent: "center",
            opacity: dividerOpacity,
          }}
        >
          <RedMarkerStroke
            variant="divider-vertical"
            width={32}
            height={640}
            delayFrames={delayFrames + 4}
            durationFrames={20}
          />
        </div>
      )}
      {renderColumn(right, 4)}
    </div>
  );
};
