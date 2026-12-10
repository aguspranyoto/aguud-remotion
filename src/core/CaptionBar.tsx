import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "./fonts";
import { chunkWords, WordTiming } from "./types";

export type CaptionBarProps = {
  words: WordTiming[];
  /** Frame offset where audio_concat.wav begins (default 1, after frame-0 thumbnail) */
  audioOffsetFrames?: number;
  /** Stronger drop shadow for textured/collage backgrounds (investigation / viral-case) */
  elevatedShadow?: boolean;
};

/**
 * Single-source caption bar per flow.md §3:
 * - Near-black rounded bar #1F1F1E, radius 24, max 4 words, single line
 * - Current spoken word highlighted with yellow chip #F4D44C and dark ink
 * - Other words stay crisp white #FFFFFF (no grey)
 */
export const CaptionBar: React.FC<CaptionBarProps> = ({
  words,
  audioOffsetFrames = 1,
  elevatedShadow = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const chunks = useMemo(() => chunkWords(words, 4), [words]);

  if (frame < audioOffsetFrames || chunks.length === 0) {
    return null;
  }

  const audioTime = (frame - audioOffsetFrames) / fps;

  // Find active chunk (hard-swap on the beat)
  const activeChunk = chunks.find(
    (c, idx) =>
      audioTime >= c.start &&
      (audioTime <= c.end ||
        (idx < chunks.length - 1 && audioTime < chunks[idx + 1].start))
  );

  if (!activeChunk) {
    return null;
  }

  const isLandscape = width > height;
  // Keep 16:9 captions sleek and slightly smaller than portrait
  const scale = isLandscape ? 0.9 : 1;

  // Shrink slightly if 4 words are long so bar never wraps
  const totalChars = activeChunk.words.reduce((n, w) => n + w.word.length, 0);
  const baseFontSize = totalChars > 26 ? 34 : 37;
  const fontSize = Math.round(baseFontSize * scale);

  const barRadius = Math.round(22 * scale);
  const padX = Math.round(22 * scale);
  const padY = Math.round(14 * scale);
  const chipRadius = Math.round(10 * scale);
  const chipPadX = Math.round(8 * scale);
  const chipPadY = Math.round(4 * scale);
  const wordGap = Math.round(10 * scale);

  // Position:
  // 9:16 -> y ≈ 1585..1675 (bottom ≈ 245px free for platform UI)
  // 16:9 -> aligned with bottom watermark baseline (44px margin)
  const bottomOffset = isLandscape ? 44 : 245;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 80,
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: bottomOffset,
      }}
    >
      <div
        style={{
          backgroundColor: "#1F1F1E",
          borderRadius: barRadius,
          padding: `${padY}px ${padX}px`,
          display: "inline-flex",
          alignItems: "center",
          gap: wordGap,
          maxWidth: width - Math.round(80 * scale),
          whiteSpace: "nowrap",
          boxShadow: elevatedShadow
            ? "0 12px 24px rgba(0, 0, 0, 0.22)"
            : "0 8px 20px rgba(0, 0, 0, 0.12)",
        }}
      >
        {activeChunk.words.map((w, i) => {
          const isCurrent = audioTime >= w.start && audioTime <= w.end;
          return (
            <span
              key={`${w.word}-${i}`}
              style={{
                fontFamily: INTER_TIGHT,
                fontWeight: 700,
                fontSize,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: isCurrent ? "#141414" : "#FFFFFF",
                backgroundColor: isCurrent ? "#F4D44C" : "transparent",
                borderRadius: chipRadius,
                padding: `${chipPadY}px ${chipPadX}px`,
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
