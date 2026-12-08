import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { DOT_GRID_PALETTE } from "./dotGridPalette";
import { computeBreathing } from "./motion";

export type FoldOrigin = "center" | "left" | "right" | "top";

export type FoldedPaperRevealProps = {
  delayFrames?: number;
  durationFrames?: number;
  foldOrigin?: FoldOrigin;
  tornEdges?: boolean;
  rotationDeg?: number;
  chromaticShadow?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

const UNFOLD_EASE = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * Animates images, news clippings, or cards with a tactile 3D origami / creased-paper
 * unfold effect (matching frames 0004–0006 & 0013 in ref-viral-case-and-investigation).
 */
export const FoldedPaperReveal: React.FC<FoldedPaperRevealProps> = ({
  delayFrames = 4,
  durationFrames = 20,
  foldOrigin = "center",
  tornEdges = true,
  rotationDeg = 0,
  chromaticShadow = true,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - delayFrames);
  const raw = Math.max(0, Math.min(1, local / Math.max(1, durationFrames)));
  const p = UNFOLD_EASE(raw);

  // Subtle living breath after unfold completes
  const breath = computeBreathing(frame, 11, 0.35, 0.006);

  const opacity = interpolate(raw, [0, 0.14], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 3D fold perspective flattening out to 0 deg
  const rotateX =
    foldOrigin === "top"
      ? interpolate(p, [0, 1], [-48, 0])
      : interpolate(p, [0, 1], [18, 0]);
  const rotateY =
    foldOrigin === "left"
      ? interpolate(p, [0, 1], [44, 0])
      : foldOrigin === "right"
        ? interpolate(p, [0, 1], [-44, 0])
        : interpolate(p, [0, 1], [-14, 0]);
  const scale = interpolate(p, [0, 1], [0.78, 1]) * breath.scaleMult;

  // Expanding octagonal reveal from center crease
  const insetPct = interpolate(p, [0, 1], [42, 0]);
  const clipPath =
    foldOrigin === "left"
      ? `inset(0% ${insetPct * 2}% 0% 0%)`
      : foldOrigin === "right"
        ? `inset(0% 0% 0% ${insetPct * 2}%)`
        : foldOrigin === "top"
          ? `inset(0% 0% ${insetPct * 2}% 0%)`
          : `polygon(${insetPct}% ${insetPct * 0.4}%, ${100 - insetPct * 0.3}% ${insetPct * 0.2}%, ${100 - insetPct * 0.2}% ${100 - insetPct * 0.3}%, ${insetPct * 0.4}% ${100 - insetPct * 0.2}%)`;

  // White creased paper flaps that peel open and fold away (visible during unfold)
  const flapOpacity = interpolate(raw, [0, 0.2, 0.78, 1], [0, 0.95, 0.45, 0], {
    extrapolateRight: "clamp",
  });
  const leftFlapAngle = interpolate(p, [0, 1], [15, -145]);
  const rightFlapAngle = interpolate(p, [0, 1], [-15, 145]);
  const topFlapAngle = interpolate(p, [0, 1], [-20, 135]);

  return (
    <div
      style={{
        position: "relative",
        opacity,
        transform: `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)}) rotate(${(rotationDeg + breath.rotateDelta).toFixed(2)}deg)`,
        transformOrigin:
          foldOrigin === "left"
            ? "0% 50%"
            : foldOrigin === "right"
              ? "100% 50%"
              : foldOrigin === "top"
                ? "50% 0%"
                : "50% 50%",
        filter: chromaticShadow
          ? `drop-shadow(1.5px 0 0 ${DOT_GRID_PALETTE.chromaticRed}) drop-shadow(-1.5px 0 0 ${DOT_GRID_PALETTE.chromaticCyan}) drop-shadow(0 16px 28px rgba(15, 14, 12, 0.26))`
          : "drop-shadow(0 16px 28px rgba(15, 14, 12, 0.26))",
        ...style,
      }}
    >
      {/* Revealed Content */}
      <div
        style={{
          position: "relative",
          clipPath: raw >= 0.98 ? undefined : clipPath,
          borderRadius: tornEdges ? 2 : 0,
        }}
      >
        {children}
      </div>

      {/* Left Creased Paper Flap */}
      {flapOpacity > 0.01 ? (
        <>
          <div
            style={{
              position: "absolute",
              top: "-4%",
              left: "-3%",
              width: "46%",
              height: "108%",
              pointerEvents: "none",
              opacity: flapOpacity,
              background: `linear-gradient(115deg, ${DOT_GRID_PALETTE.paperFoldFront} 0%, #DFDDD6 72%, ${DOT_GRID_PALETTE.paperFoldShadow} 100%)`,
              clipPath: "polygon(0 0, 100% 18%, 72% 100%, 0 88%)",
              transformOrigin: "0% 50%",
              transform: `perspective(900px) rotateY(${leftFlapAngle.toFixed(1)}deg)`,
              boxShadow: "4px 6px 14px rgba(15, 14, 12, 0.18)",
              zIndex: 8,
            }}
          />
          {/* Right Creased Paper Flap */}
          <div
            style={{
              position: "absolute",
              top: "-4%",
              right: "-3%",
              width: "46%",
              height: "108%",
              pointerEvents: "none",
              opacity: flapOpacity,
              background: `linear-gradient(245deg, ${DOT_GRID_PALETTE.paperFoldFront} 0%, #DFDDD6 72%, ${DOT_GRID_PALETTE.paperFoldShadow} 100%)`,
              clipPath: "polygon(0 16%, 100% 0, 100% 90%, 28% 100%)",
              transformOrigin: "100% 50%",
              transform: `perspective(900px) rotateY(${rightFlapAngle.toFixed(1)}deg)`,
              boxShadow: "-4px 6px 14px rgba(15, 14, 12, 0.18)",
              zIndex: 8,
            }}
          />
          {/* Top Creased Paper Flap */}
          <div
            style={{
              position: "absolute",
              top: "-4%",
              left: "10%",
              width: "80%",
              height: "42%",
              pointerEvents: "none",
              opacity: flapOpacity * 0.88,
              background: `linear-gradient(180deg, ${DOT_GRID_PALETTE.paperFoldFront} 0%, #E3E1DA 80%, ${DOT_GRID_PALETTE.paperFoldShadow} 100%)`,
              clipPath: "polygon(0 0, 100% 0, 82% 100%, 16% 86%)",
              transformOrigin: "50% 0%",
              transform: `perspective(900px) rotateX(${topFlapAngle.toFixed(1)}deg)`,
              zIndex: 7,
            }}
          />
        </>
      ) : null}
    </div>
  );
};
