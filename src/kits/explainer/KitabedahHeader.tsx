import React from "react";
import { useVideoConfig } from "remotion";
import { INTER } from "../../core/fonts";
import { KITABEDAH_PALETTE } from "./palette";

export type HeadlineSegment = {
  text: string;
  /** Highlight this phrase in kitabedah red (#E5484D) */
  accent?: boolean;
};

export type KitabedahHeaderProps = {
  /** Headline segments — sentence case, max 2 lines, key phrase with accent: true */
  segments: HeadlineSegment[];
  /** Optional step number prefix, e.g. "1" renders "1 · " before headline */
  stepNumber?: string | number;
  /** Optional custom font size override */
  fontSize?: number;
};

/**
 * 100% kitabedah.id top-left headline:
 * - Inter ExtraBold (800), sentence case, left-aligned, max 2 lines
 * - Key phrase highlighted in #E5484D
 * - Zero uppercase eyebrow, zero orange ILUSTRASI badge
 */
export const KitabedahHeader: React.FC<KitabedahHeaderProps> = ({
  segments,
  stepNumber,
  fontSize,
}) => {
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;
  const resolvedSize = fontSize ?? (isLandscape ? 46 : 56);

  return (
    <div
      style={{
        fontFamily: INTER,
        fontWeight: 800,
        fontSize: resolvedSize,
        lineHeight: 1.14,
        letterSpacing: "-0.025em",
        color: KITABEDAH_PALETTE.ink,
        maxWidth: isLandscape ? 880 : 968,
        whiteSpace: "pre-line",
      }}
    >
      {stepNumber !== undefined ? (
        <span style={{ color: KITABEDAH_PALETTE.ink }}>{stepNumber} · </span>
      ) : null}
      {segments.map((seg, idx) => (
        <span
          key={idx}
          style={{
            color: seg.accent ? KITABEDAH_PALETTE.red : KITABEDAH_PALETTE.ink,
          }}
        >
          {seg.text}
        </span>
      ))}
    </div>
  );
};
