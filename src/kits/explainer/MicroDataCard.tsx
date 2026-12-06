import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER, JETBRAINS_MONO } from "../../core/fonts";
import { KITABEDAH_PALETTE } from "./palette";

export type MicroDataCardProps = {
  /** Optional uppercase mono header (e.g. "DI DALAM OTAK METERAN") */
  eyebrow?: string;
  /** Optional bold title (e.g. "1 m³ = 1.000 liter") */
  title?: React.ReactNode;
  /** Optional dark monospace code strip (e.g. "5174 2093 8816 0452 7731") */
  codeStrip?: string;
  /** Optional status banner at bottom (e.g. "DITOLAK: kode cek nggak cocok") */
  banner?: {
    text: string;
    tone: "red" | "green";
  };
  children?: React.ReactNode;
  width?: number;
  x?: number;
  y?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
};

/**
 * Clean floating white micro-card from kitabedah.id (used only for abstract data
 * that cannot be drawn directly on the physical cutaway, e.g. unit conversion or
 * token encryption readout).
 */
export const MicroDataCard: React.FC<MicroDataCardProps> = ({
  eyebrow,
  title,
  codeStrip,
  banner,
  children,
  width = 480,
  x,
  y,
  delayFrames = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delayFrames) return null;

  const pop = spring({
    frame: frame - delayFrames,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.8 },
  });

  const translateY = interpolate(pop, [0, 1], [18, 0]);
  const opacity = interpolate(frame - delayFrames, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: x !== undefined || y !== undefined ? "absolute" : "relative",
        left: x,
        top: y,
        width,
        backgroundColor: KITABEDAH_PALETTE.card,
        border: `1.5px solid ${KITABEDAH_PALETTE.lineSubtle}`,
        borderRadius: 24,
        padding: "24px 26px",
        boxShadow: "0 16px 36px rgba(22, 23, 27, 0.10)",
        transform: `translateY(${translateY.toFixed(2)}px)`,
        opacity,
        zIndex: 42,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        ...style,
      }}
    >
      {eyebrow ? (
        <div
          style={{
            fontFamily: JETBRAINS_MONO,
            fontWeight: 700,
            fontSize: 17,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: KITABEDAH_PALETTE.muted,
          }}
        >
          {eyebrow}
        </div>
      ) : null}

      {title ? (
        <div
          style={{
            fontFamily: INTER,
            fontWeight: 800,
            fontSize: 30,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: KITABEDAH_PALETTE.ink,
          }}
        >
          {title}
        </div>
      ) : null}

      {codeStrip ? (
        <div
          style={{
            backgroundColor: KITABEDAH_PALETTE.codeBox,
            color: KITABEDAH_PALETTE.yellowSoft,
            fontFamily: JETBRAINS_MONO,
            fontWeight: 700,
            fontSize: 23,
            letterSpacing: "0.04em",
            fontVariantNumeric: "tabular-nums",
            padding: "14px 18px",
            borderRadius: 12,
            textAlign: "center",
          }}
        >
          {codeStrip}
        </div>
      ) : null}

      {children}

      {banner ? (
        <div
          style={{
            backgroundColor:
              banner.tone === "red"
                ? "rgba(229, 72, 77, 0.12)"
                : "rgba(48, 164, 108, 0.12)",
            color:
              banner.tone === "red"
                ? KITABEDAH_PALETTE.red
                : KITABEDAH_PALETTE.green,
            fontFamily: INTER,
            fontWeight: 800,
            fontSize: 20,
            padding: "11px 16px",
            borderRadius: 10,
            textAlign: "center",
          }}
        >
          {banner.text}
        </div>
      ) : null}
    </div>
  );
};

export type CompactChecklistCardProps = {
  title: string;
  items: string[];
  x?: number;
  y?: number;
  delayFrames?: number;
  staggerFrames?: number;
};

/**
 * Dark compact checklist card from kitabedah.id (e.g. "CEK SEBELUM BELI" in presto-v3.mp4).
 */
export const CompactChecklistCard: React.FC<CompactChecklistCardProps> = ({
  title,
  items,
  x,
  y,
  delayFrames = 0,
  staggerFrames = 8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delayFrames) return null;

  const pop = spring({
    frame: frame - delayFrames,
    fps,
    config: { damping: 18, stiffness: 240, mass: 0.7 },
  });
  const scale = interpolate(pop, [0, 1], [0.92, 1]);

  return (
    <div
      style={{
        position: x !== undefined || y !== undefined ? "absolute" : "relative",
        left: x,
        top: y,
        backgroundColor: KITABEDAH_PALETTE.darkCard,
        color: KITABEDAH_PALETTE.white,
        borderRadius: 18,
        padding: "18px 22px",
        boxShadow: "0 14px 32px rgba(22, 23, 27, 0.24)",
        transform: `scale(${scale.toFixed(3)})`,
        zIndex: 45,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        minWidth: 310,
      }}
    >
      <div
        style={{
          fontFamily: JETBRAINS_MONO,
          fontWeight: 700,
          fontSize: 15,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: KITABEDAH_PALETTE.neutralBadge,
        }}
      >
        {title}
      </div>

      {items.map((item, idx) => {
        const itemDelay = delayFrames + idx * staggerFrames;
        const itemOpacity = interpolate(frame - itemDelay, [0, 5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={idx}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              opacity: itemOpacity,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                backgroundColor: KITABEDAH_PALETTE.green,
                color: KITABEDAH_PALETTE.white,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: INTER,
                fontWeight: 900,
                fontSize: 15,
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <span
              style={{
                fontFamily: INTER,
                fontWeight: 700,
                fontSize: 23,
                lineHeight: 1.2,
                color: KITABEDAH_PALETTE.white,
              }}
            >
              {item}
            </span>
          </div>
        );
      })}
    </div>
  );
};
