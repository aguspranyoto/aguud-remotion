import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COURIER_PRIME, INTER_TIGHT } from "../../core/fonts";
import { DOT_GRID_PALETTE } from "./dotGridPalette";

const EASE = Easing.bezier(0.22, 1, 0.36, 1);

export type ArchiveHeaderBarProps = {
  caseCode?: string;
  chapterTag?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Top archival dossier header bar (y: 44px), 100% opacity when settled.
 */
export const ArchiveHeaderBar: React.FC<ArchiveHeaderBarProps> = ({
  caseCode = "ARSIP KASUS // 2026",
  chapterTag = "01 / 03",
  delayFrames = 2,
  style,
}) => {
  const frame = useCurrentFrame();
  const raw = Math.max(0, Math.min(1, (frame - delayFrames) / 12));
  const p = EASE(raw);

  return (
    <div
      style={{
        position: "absolute",
        top: 44,
        left: 52,
        right: 52,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 12,
        borderBottom: `2.5px solid ${DOT_GRID_PALETTE.inkBlack}`,
        opacity: p,
        transform: `translateY(${((1 - p) * -10).toFixed(1)}px)`,
        pointerEvents: "none",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: DOT_GRID_PALETTE.markerRed,
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: "0.08em",
            color: DOT_GRID_PALETTE.inkBlack,
          }}
        >
          {caseCode}
        </span>
      </div>
      <span
        style={{
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: "0.08em",
          color: DOT_GRID_PALETTE.inkBlack,
        }}
      >
        {chapterTag}
      </span>
    </div>
  );
};

export type CropMarksProps = {
  style?: React.CSSProperties;
};

/**
 * Four crisp print registration corner marks inside safe margins (100% opacity).
 */
export const CropMarks: React.FC<CropMarksProps> = ({ style }) => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const bottomOffset = isPortrait ? 350 : 120;

  const mark = (pos: React.CSSProperties, pathD: string) => (
    <svg
      width={44}
      height={44}
      viewBox="0 0 44 44"
      style={{ position: "absolute", pointerEvents: "none", opacity: 1, ...pos }}
    >
      <path
        d={pathD}
        fill="none"
        stroke={DOT_GRID_PALETTE.inkBlack}
        strokeWidth="3.5"
      />
    </svg>
  );

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", ...style }}>
      {mark({ top: 38, left: 26 }, "M 2 38 L 2 2 L 38 2")}
      {mark({ top: 38, right: 26 }, "M 6 2 L 42 2 L 42 38")}
      {mark({ bottom: bottomOffset, left: 26 }, "M 2 6 L 2 42 L 38 42")}
      {mark({ bottom: bottomOffset, right: 26 }, "M 6 42 L 42 42 L 42 6")}
    </div>
  );
};

export type SideRulerTicksProps = {
  side?: "left" | "right";
  style?: React.CSSProperties;
};

/**
 * Bold vertical drafting-ruler tick marks along the edge (100% opacity).
 */
export const SideRulerTicks: React.FC<SideRulerTicksProps> = ({
  side = "left",
  style,
}) => {
  const ticks = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div
      style={{
        position: "absolute",
        top: 170,
        [side]: 16,
        display: "flex",
        flexDirection: "column",
        gap: 48,
        opacity: 1,
        pointerEvents: "none",
        ...style,
      }}
    >
      {ticks.map((i) => {
        const major = i % 4 === 0;
        return (
          <div
            key={i}
            style={{
              width: major ? 34 : 18,
              height: major ? 4 : 2.5,
              backgroundColor: DOT_GRID_PALETTE.inkBlack,
              alignSelf: side === "left" ? "flex-start" : "flex-end",
            }}
          />
        );
      })}
    </div>
  );
};

export type VerticalBarcodeProps = {
  serial?: string;
  style?: React.CSSProperties;
};

const BAR_WIDTHS = [5, 2.5, 6, 3, 2.5, 5.5, 2.5, 4, 6, 2.5, 3, 5, 2.5, 6, 3];

/**
 * Vertical archival barcode & serial string tucked on the right margin (100% opacity).
 */
export const VerticalBarcode: React.FC<VerticalBarcodeProps> = ({
  serial = "DOC-2026-ID",
  style,
}) => (
  <div
    style={{
      position: "absolute",
      right: 22,
      top: 400,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      opacity: 1,
      pointerEvents: "none",
      ...style,
    }}
  >
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {BAR_WIDTHS.map((h, i) => (
        <div
          key={i}
          style={{
            width: 38,
            height: h,
            backgroundColor: DOT_GRID_PALETTE.inkBlack,
          }}
        />
      ))}
    </div>
    <span
      style={{
        fontFamily: COURIER_PRIME,
        fontWeight: 700,
        fontSize: 20,
        letterSpacing: "0.14em",
        color: DOT_GRID_PALETTE.inkBlack,
        writingMode: "vertical-rl",
      }}
    >
      {serial}
    </span>
  </div>
);

export type FadedArchiveStampProps = {
  text?: string;
  color?: string;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Bold circular rubber seal in an empty corner (100% opacity, default red editorial stamp).
 */
export const FadedArchiveStamp: React.FC<FadedArchiveStampProps> = ({
  text = "ARSIP",
  color = DOT_GRID_PALETTE.markerRed,
  rotationDeg = -14,
  delayFrames = 14,
  style,
}) => {
  const frame = useCurrentFrame();
  const raw = Math.max(0, Math.min(1, (frame - delayFrames) / 8));
  const scale = interpolate(EASE(raw), [0, 1], [1.35, 1]);

  return (
    <div
      style={{
        position: "absolute",
        width: 210,
        height: 210,
        borderRadius: "50%",
        border: `6px solid ${color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: raw > 0 ? 1 : 0,
        transform: `rotate(${rotationDeg}deg) scale(${scale.toFixed(3)})`,
        pointerEvents: "none",
        ...style,
      }}
    >
      <div
        style={{
          width: 182,
          height: 182,
          borderRadius: "50%",
          border: `2.5px dashed ${color}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: INTER_TIGHT,
          fontWeight: 900,
          fontSize: 34,
          letterSpacing: "0.04em",
          color,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export type WashiTapeStripProps = {
  rotationDeg?: number;
  width?: number;
  style?: React.CSSProperties;
};

/**
 * Solid torn masking tape strip angled in an empty corner (100% opacity).
 */
export const WashiTapeStrip: React.FC<WashiTapeStripProps> = ({
  rotationDeg = -12,
  width = 240,
  style,
}) => (
  <div
    style={{
      position: "absolute",
      width,
      height: 54,
      backgroundColor: "#E8D5B7",
      boxShadow: "0 4px 10px rgba(15, 12, 10, 0.22)",
      clipPath: "polygon(3% 0%, 97% 4%, 100% 92%, 95% 100%, 2% 96%, 0% 85%)",
      transform: `rotate(${rotationDeg}deg)`,
      opacity: 1,
      pointerEvents: "none",
      ...style,
    }}
  />
);

export type MarginDoodleVariant = "bang" | "question" | "star" | "bracket";

export type MarginDoodleProps = {
  variant?: MarginDoodleVariant;
  delayFrames?: number;
  style?: React.CSSProperties;
};

const DOODLE_PATHS: Record<MarginDoodleVariant, { d: string; len: number }> = {
  bang: { d: "M 22 6 L 20 34 M 20 44 L 20 48", len: 60 },
  question: {
    d: "M 12 16 C 12 4, 34 4, 32 18 C 30 26, 20 26, 20 34 M 20 44 L 20 48",
    len: 90,
  },
  star: {
    d: "M 24 4 L 24 44 M 6 24 L 42 24 M 10 10 L 38 38 M 38 10 L 10 38",
    len: 160,
  },
  bracket: { d: "M 32 6 L 12 6 L 12 48 L 32 48", len: 100 },
};

/**
 * Hand-drawn red marker margin doodle that animates on via stroke-dashoffset (100% opacity).
 */
export const MarginDoodle: React.FC<MarginDoodleProps> = ({
  variant = "star",
  delayFrames = 18,
  style,
}) => {
  const frame = useCurrentFrame();
  const raw = Math.max(0, Math.min(1, (frame - delayFrames) / 14));
  const p = EASE(raw);
  const spec = DOODLE_PATHS[variant];

  return (
    <svg
      width={96}
      height={108}
      viewBox="0 0 48 54"
      style={{
        position: "absolute",
        pointerEvents: "none",
        opacity: 1,
        ...style,
      }}
    >
      <path
        d={spec.d}
        fill="none"
        stroke={DOT_GRID_PALETTE.markerRed}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={spec.len}
        strokeDashoffset={spec.len * (1 - p)}
      />
    </svg>
  );
};

export type EditorialAccessoriesProps = {
  caseCode?: string;
  chapterTag?: string;
  stampText?: string;
  stampColor?: string;
  /** Show the blue #1D4ED8 @aguud circular stamp (use at least & at most once per video) */
  showAguudStamp?: boolean;
  seed?: number;
  showRuler?: boolean;
  showBarcode?: boolean;
  showDoodles?: boolean;
  showTape?: boolean;
};

const DOODLE_VARIANTS: MarginDoodleVariant[] = ["star", "bang", "question", "bracket"];

/**
 * All-in-one reusable margin accessory layer for `investigation` and `viral-case` beats.
 * Fills empty margins deterministically at 100% opacity while keeping y: 1560-1920 clear for CaptionBar & Watermark.
 */
export const EditorialAccessories: React.FC<EditorialAccessoriesProps> = ({
  caseCode = "ARSIP KASUS // 2026",
  chapterTag = "01 / 03",
  stampText = "ARSIP",
  stampColor = DOT_GRID_PALETTE.markerRed,
  showAguudStamp = false,
  seed = 1,
  showRuler = true,
  showBarcode = true,
  showDoodles = true,
  showTape = true,
}) => {
  const rulerSide = seed % 2 === 0 ? "right" : "left";
  const doodleVariant = DOODLE_VARIANTS[seed % DOODLE_VARIANTS.length];
  const stampOnLeft = seed % 3 === 0;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <ArchiveHeaderBar caseCode={caseCode} chapterTag={chapterTag} />
      <CropMarks />
      {showRuler ? <SideRulerTicks side={rulerSide} /> : null}
      {showBarcode && rulerSide === "left" ? <VerticalBarcode /> : null}
      {showTape ? (
        <WashiTapeStrip
          rotationDeg={seed % 2 === 0 ? 11 : -13}
          style={{
            top: 126,
            [stampOnLeft ? "right" : "left"]: 56,
          }}
        />
      ) : null}
      <FadedArchiveStamp
        text={showAguudStamp ? "@aguud" : stampText}
        color={showAguudStamp ? "#1D4ED8" : stampColor}
        rotationDeg={stampOnLeft ? -16 : 14}
        style={{
          bottom: 365,
          [stampOnLeft ? "left" : "right"]: 58,
        }}
      />
      {showDoodles ? (
        <MarginDoodle
          variant={doodleVariant}
          style={{
            bottom: 405,
            [stampOnLeft ? "right" : "left"]: 72,
          }}
        />
      ) : null}
    </div>
  );
};
