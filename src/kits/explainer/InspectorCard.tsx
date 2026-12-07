import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { INTER, JETBRAINS_MONO } from "../../core/fonts";
import { KITABEDAH_PALETTE } from "./palette";

export type InspectorCardTone = "neutral" | "error" | "success";

export type InspectorCardProps = {
  /** Uppercase mono eyebrow label, e.g. "DI DALAM OTAK METERAN" */
  eyebrow: string;
  /** Optional tone for border and verdict banner */
  tone?: InspectorCardTone;
  /** Optional bottom verdict banner text */
  verdict?: string;
  /** Top Y offset in px (default 430 on 9:16 portrait) */
  top?: number;
  /** Width in px (default 896) */
  width?: number;
  /** Frame delay for pop-in entrance */
  delayFrames?: number;
  /** Skip entrance animation (e.g. seamless state transition across frames) */
  instant?: boolean;
  children: React.ReactNode;
};

/**
 * Reusable kitabedah.id floating software/state inspector modal
 * (e.g. "DI DALAM OTAK METERAN", packet decoder, firmware state)
 * positioned cleanly below the HUD and above zoomed 3D hardware.
 */
export const InspectorCard: React.FC<InspectorCardProps> = ({
  eyebrow,
  tone = "neutral",
  verdict,
  top = 430,
  width = 896,
  delayFrames = 0,
  instant = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = instant
    ? 1
    : spring({
        frame: Math.max(0, frame - delayFrames),
        fps,
        config: { damping: 16, stiffness: 220, mass: 0.75 },
      });
  const scale = interpolate(enter, [0, 1], [0.92, 1]);
  const opacity = instant
    ? 1
    : interpolate(frame - delayFrames, [0, 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const borderStyle =
    tone === "error"
      ? "3px solid rgba(229, 72, 77, 0.35)"
      : tone === "success"
        ? "3px solid rgba(48, 164, 108, 0.45)"
        : "2px solid rgba(22, 23, 27, 0.10)";

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top,
        width,
        transform: `translateX(-50%) scale(${scale.toFixed(3)})`,
        opacity,
        zIndex: 48,
        backgroundColor: "#FFFFFF",
        borderRadius: 28,
        border: borderStyle,
        boxShadow: "0 18px 46px rgba(22, 23, 27, 0.14)",
        padding: "24px 32px 26px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <div
        style={{
          fontFamily: JETBRAINS_MONO,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: "0.08em",
          color: KITABEDAH_PALETTE.muted,
          textTransform: "uppercase",
        }}
      >
        {eyebrow}
      </div>

      {children}

      {verdict ? (
        <div
          style={{
            marginTop: 4,
            backgroundColor:
              tone === "success"
                ? "rgba(48, 164, 108, 0.14)"
                : tone === "error"
                  ? "rgba(229, 72, 77, 0.12)"
                  : "rgba(22, 23, 27, 0.06)",
            color:
              tone === "success"
                ? KITABEDAH_PALETTE.green
                : tone === "error"
                  ? KITABEDAH_PALETTE.red
                  : KITABEDAH_PALETTE.ink,
            fontFamily: INTER,
            fontWeight: 800,
            fontSize: 25,
            textAlign: "center",
            padding: "13px 20px",
            borderRadius: 14,
          }}
        >
          {verdict}
        </div>
      ) : null}
    </div>
  );
};
