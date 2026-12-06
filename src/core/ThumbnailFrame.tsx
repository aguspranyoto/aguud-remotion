import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { INTER_TIGHT } from "./fonts";

export type ThumbnailFrameProps = {
  /** Plain text before/around the highlighted phrase */
  titleLead: string;
  /** Highlighted key phrase (1-2 words) rendered in accentColor */
  titleAccent: string;
  /** Optional trailing text after accent */
  titleTail?: string;
  backgroundColor?: string;
  inkColor?: string;
  accentColor?: string;
  /** Optional minimal visual cue badge (e.g. "MITOS?") */
  cueBadge?: string;
  /** Main hero object slot (SVG, 2.5D illustration, Blender render, or 3D canvas) */
  hero: React.ReactNode;
};

/**
 * Dedicated 1-frame cover thumbnail rendered at frame 0 per flow.md §Thumbnail frame.
 * No caption bar; Watermark is layered on top by VideoShell.
 */
export const ThumbnailFrame: React.FC<ThumbnailFrameProps> = ({
  titleLead,
  titleAccent,
  titleTail = "",
  backgroundColor = "#F0E6DD",
  inkColor = "#141414",
  accentColor = "#E0483B",
  cueBadge,
  hero,
}) => {
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;

  const titleSize = isLandscape ? 196 : 124;

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: "hidden",
      }}
    >
      {/* Subtle paper radial glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 25% 20%, rgba(255,255,255,0.45) 0%, rgba(240,230,221,0) 65%)",
        }}
      />

      {isLandscape ? (
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            padding: "80px 100px 150px 100px",
            alignItems: "center",
            gap: 64,
          }}
        >
          <div style={{ flex: "0 0 48%", display: "flex", flexDirection: "column", gap: 28 }}>
            {cueBadge ? (
              <div
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: "#F4D44C",
                  color: "#141414",
                  fontFamily: INTER_TIGHT,
                  fontWeight: 800,
                  fontSize: 32,
                  letterSpacing: "0.1em",
                  padding: "10px 22px",
                  borderRadius: 999,
                  textTransform: "uppercase",
                }}
              >
                {cueBadge}
              </div>
            ) : null}
            <div
              style={{
                fontFamily: INTER_TIGHT,
                fontWeight: 900,
                fontSize: titleSize,
                lineHeight: 0.96,
                letterSpacing: "-0.03em",
                color: inkColor,
              }}
            >
              {titleLead}{" "}
              <span style={{ color: accentColor }}>{titleAccent}</span>
              {titleTail ? ` ${titleTail}` : ""}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {hero}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            padding: "150px 68px 260px 68px",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {cueBadge ? (
              <div
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: "#F4D44C",
                  color: "#141414",
                  fontFamily: INTER_TIGHT,
                  fontWeight: 800,
                  fontSize: 24,
                  letterSpacing: "0.1em",
                  padding: "8px 20px",
                  borderRadius: 999,
                  textTransform: "uppercase",
                }}
              >
                {cueBadge}
              </div>
            ) : null}
            <div
              style={{
                fontFamily: INTER_TIGHT,
                fontWeight: 900,
                fontSize: titleSize,
                lineHeight: 0.98,
                letterSpacing: "-0.03em",
                color: inkColor,
              }}
            >
              {titleLead}{" "}
              <span style={{ color: accentColor }}>{titleAccent}</span>
              {titleTail ? ` ${titleTail}` : ""}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 40,
            }}
          >
            {hero}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
