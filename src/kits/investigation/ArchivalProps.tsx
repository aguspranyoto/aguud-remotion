import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COURIER_PRIME, OSWALD } from "../../core/fonts";
import { ARCHIVAL_DESK_ASSETS } from "./DossierStage";
import { ARCHIVAL_SURFACES, ARCHIVAL_SWATCHES } from "./palette";
import { steppedProgress } from "./stopMotion";

export type MilestoneCardProps = {
  /** Top condensed word/month (e.g. "JAN") */
  lead: string;
  /** Large year/number (e.g. "2024") */
  year: string;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Taped aged-parchment milestone sheet with distressed condensed ink-stamped date
 * (matching ref.mp4's "JAN 1968" taped sheet).
 */
export const MilestoneCard: React.FC<MilestoneCardProps> = ({
  lead,
  year,
  rotationDeg = 0.8,
  delayFrames = 12,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 9, 3);
  if (p <= 0) return null;

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: ARCHIVAL_SURFACES.agedParchment,
        padding: "36px 44px",
        boxShadow: ARCHIVAL_SWATCHES.paperShadow,
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px) rotate(${rotationDeg}deg)`,
        ...style,
      }}
    >
      {/* Top & bottom translucent masking tape */}
      <div
        style={{
          position: "absolute",
          top: -16,
          left: "50%",
          width: 112,
          height: 28,
          transform: "translateX(-50%) rotate(-1.5deg)",
          backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -16,
          left: "50%",
          width: 112,
          height: 28,
          transform: "translateX(-50%) rotate(1.5deg)",
          backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
        }}
      />

      <div
        style={{
          fontFamily: OSWALD,
          fontWeight: 700,
          fontSize: 84,
          lineHeight: 0.96,
          letterSpacing: "0.02em",
          textTransform: "uppercase",
          color: "rgba(28, 27, 25, 0.88)",
        }}
      >
        {lead}
      </div>
      <div
        style={{
          fontFamily: OSWALD,
          fontWeight: 700,
          fontSize: 102,
          lineHeight: 0.94,
          letterSpacing: "-0.01em",
          color: "rgba(28, 27, 25, 0.9)",
        }}
      >
        {year}
      </div>
    </div>
  );
};

export type DossierFolderCoverProps = {
  /** Stencil cover title (2-3 lines, e.g. "LAPORAN\nRESMI\n2024") */
  title: string;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Closed worn kraft manila dossier cover with black-bordered stencil title
 * sliding into frame (matching ref.mp4's "PARIS PEACE ACCORDS" folder).
 */
export const DossierFolderCover: React.FC<DossierFolderCoverProps> = ({
  title,
  rotationDeg = -6,
  delayFrames = 14,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 12, 3);
  if (p <= 0) return null;

  return (
    <div
      style={{
        position: "relative",
        width: 340,
        minHeight: 420,
        backgroundColor: ARCHIVAL_SURFACES.kraft,
        borderRadius: "6px 14px 14px 6px",
        padding: "48px 30px",
        boxShadow: ARCHIVAL_SWATCHES.deepPaperShadow,
        border: "1px solid rgba(28,27,25,0.28)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateX(${interpolate(p, [0, 1], [-90, 0])}px) rotate(${rotationDeg}deg)`,
        ...style,
      }}
    >
      {/* Real brown manila kraft paper texture inside folder cover */}
      <Img
        src={staticFile(ARCHIVAL_DESK_ASSETS.manilaBrown)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: "6px 14px 14px 6px",
          opacity: 0.92,
          pointerEvents: "none",
        }}
      />
      {/* Die-cut folder tab on right edge */}
      <div
        style={{
          position: "absolute",
          right: -22,
          top: 38,
          width: 24,
          height: 120,
          backgroundColor: ARCHIVAL_SURFACES.kraftDeep,
          borderTopRightRadius: 10,
          borderBottomRightRadius: 10,
          boxShadow: "4px 4px 10px rgba(18,12,8,0.28)",
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(ARCHIVAL_DESK_ASSETS.manilaBrown)}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.9)" }}
        />
      </div>

      {/* Black-bordered stamped cover title */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          border: `5px solid ${ARCHIVAL_SWATCHES.ink}`,
          padding: "22px 24px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: OSWALD,
            fontWeight: 700,
            fontSize: 44,
            lineHeight: 1.06,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: ARCHIVAL_SWATCHES.ink,
            whiteSpace: "pre-line",
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
};

export type FilmStripProps = {
  frames?: number;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * 35mm black-and-white archival negative film strip with sprocket holes (ref.mp4 Roll 3 motif).
 */
export const FilmStrip: React.FC<FilmStripProps> = ({
  frames = 3,
  rotationDeg = -7,
  delayFrames = 14,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 9, 3);
  if (p <= 0) return null;

  const cellW = 94;
  const totalW = frames * cellW + (frames + 1) * 10;

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: 6,
        padding: "8px 10px",
        backgroundColor: "#191816",
        border: `4px solid ${ARCHIVAL_SURFACES.agedParchment}`,
        boxShadow: ARCHIVAL_SWATCHES.paperShadow,
        transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px) rotate(${rotationDeg}deg)`,
        width: totalW,
        ...style,
      }}
    >
      {/* Top sprockets */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 4px" }}>
        {Array.from({ length: frames * 4 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 10,
              height: 8,
              borderRadius: 2,
              backgroundColor: ARCHIVAL_SURFACES.agedParchment,
            }}
          />
        ))}
      </div>

      {/* Negative frames */}
      <div style={{ display: "flex", gap: 10 }}>
        {Array.from({ length: frames }).map((_, i) => (
          <div
            key={i}
            style={{
              width: cellW,
              height: 70,
              backgroundColor: "#0E0D0C",
              border: "1px solid rgba(255,255,255,0.14)",
            }}
          />
        ))}
      </div>

      {/* Bottom sprockets */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 4px" }}>
        {Array.from({ length: frames * 4 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 10,
              height: 8,
              borderRadius: 2,
              backgroundColor: ARCHIVAL_SURFACES.agedParchment,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export type ShippingTagProps = {
  /** Metadata or source + year credit, e.g. "SUMBER: KOMPAS.COM · 2024" */
  text: string;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Torn archival shipping tag with red eyelet string and brass pin
 * (matching ref.mp4's "ROLL 3 - FRAME 8 - AUG 1965" tag).
 */
export const ShippingTag: React.FC<ShippingTagProps> = ({
  text,
  rotationDeg = 3.5,
  delayFrames = 16,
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
        alignItems: "center",
        gap: 12,
        backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
        padding: "10px 38px 10px 20px",
        boxShadow: ARCHIVAL_SWATCHES.paperShadow,
        transform: `translateX(${interpolate(p, [0, 1], [32, 0])}px) rotate(${rotationDeg}deg)`,
        clipPath:
          "polygon(0% 8%, 4% 0%, 96% 2%, 100% 12%, 98% 95%, 94% 100%, 3% 97%, 0% 90%)",
        ...style,
      }}
    >
      {/* Red eyelet ring */}
      <div
        style={{
          width: 16,
          height: 16,
          borderRadius: "50%",
          border: `4px solid ${ARCHIVAL_SWATCHES.signalRed}`,
          backgroundColor: "transparent",
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 20,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: ARCHIVAL_SWATCHES.ink,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>
      <div
        style={{
          position: "absolute",
          right: 12,
          top: "50%",
          width: 14,
          height: 14,
          marginTop: -7,
          borderRadius: "50%",
          background: `radial-gradient(circle at 34% 30%, #EFE0AC 0%, ${ARCHIVAL_SWATCHES.brassMid} 65%, ${ARCHIVAL_SWATCHES.brassShadow} 100%)`,
          boxShadow: "2px 3px 5px rgba(14, 10, 6, 0.45)",
        }}
      />
    </div>
  );
};

export type WallCalendarFlipProps = {
  /** Years to flip through in stepped stop-motion (e.g. ["2017", "2020", "2025"]) */
  years: string[];
  /** Subtitle below the grid (e.g. "MASA HUKUMAN") */
  footer?: string;
  rotationDeg?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Stacked tear-off vintage wall calendar whose pages flip upward in stepped stop-motion
 * to show years passing (matching ref-t29.png).
 */
export const WallCalendarFlip: React.FC<WallCalendarFlipProps> = ({
  years,
  footer,
  rotationDeg = -4,
  delayFrames = 9,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 9, 3);
  if (p <= 0) return null;

  const stepIndex = Math.min(
    years.length - 1,
    Math.floor(Math.max(0, frame - delayFrames - 12) / 18)
  );
  const currentYear = years[stepIndex] ?? years[0];

  return (
    <div
      style={{
        position: "relative",
        width: 310,
        backgroundColor: ARCHIVAL_SURFACES.agedParchment,
        padding: "22px 24px 20px",
        boxShadow:
          "4px 6px 0 #C7B99D, 8px 12px 0 #B8A88A, 12px 18px 24px rgba(12, 8, 4, 0.46)",
        border: "1px solid rgba(28,27,25,0.22)",
        transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px) rotate(${rotationDeg}deg)`,
        ...style,
      }}
    >
      {/* Top brass tack */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: "50%",
          width: 18,
          height: 18,
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background: `radial-gradient(circle at 34% 30%, #EFE0AC 0%, ${ARCHIVAL_SWATCHES.brassMid} 65%, ${ARCHIVAL_SWATCHES.brassShadow} 100%)`,
          boxShadow: "2px 4px 6px rgba(0,0,0,0.45)",
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginTop: 14,
          borderBottom: `2px solid ${ARCHIVAL_SWATCHES.ink}`,
          paddingBottom: 6,
        }}
      >
        <span
          style={{
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize: 16,
            color: ARCHIVAL_SWATCHES.signalRed,
          }}
        >
          ARSIP
        </span>
        <span
          style={{
            fontFamily: OSWALD,
            fontWeight: 700,
            fontSize: 44,
            lineHeight: 1,
            color: ARCHIVAL_SWATCHES.ink,
          }}
        >
          {currentYear}
        </span>
      </div>

      {/* Classic calendar number grid with red Sundays */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 6,
          marginTop: 12,
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 17,
          textAlign: "center",
        }}
      >
        {Array.from({ length: 28 }).map((_, i) => (
          <div
            key={i}
            style={{
              color:
                i % 7 === 0 || i === 21
                  ? ARCHIVAL_SWATCHES.signalRed
                  : ARCHIVAL_SWATCHES.ink,
            }}
          >
            {i + 1}
          </div>
        ))}
      </div>

      {footer ? (
        <div
          style={{
            marginTop: 12,
            paddingTop: 8,
            borderTop: "1px solid rgba(28,27,25,0.22)",
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: "0.06em",
            textAlign: "center",
            color: ARCHIVAL_SWATCHES.ink,
          }}
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
};
