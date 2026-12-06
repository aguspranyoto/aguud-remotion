import React from "react";
import { useVideoConfig } from "remotion";
import { JETBRAINS_MONO } from "../../core/fonts";
import {
  KITABEDAH_PALETTE,
  STATUS_TONE_STYLES,
  StatusTone,
} from "./palette";

export type SparklineThreshold = {
  value: number;
  label: string;
  color?: string;
};

export type TelemetrySparklineConfig = {
  /** Series of numeric readings up to the current frame */
  points: number[];
  /** Total expected sample count so the curve draws progressively from left to right */
  totalSlots?: number;
  min: number;
  max: number;
  thresholds?: SparklineThreshold[];
  lineColor?: string;
  dotColor?: string;
};

export type TelemetryBarProps = {
  /** Primary live readout, e.g. "01234,4124", "6.510", "102.8", "5,7" */
  value: string;
  /** Unit suffix, e.g. "m³", "rpm", "°C", "A", "kWh" */
  unit?: string;
  /** Turn value red (#E5484D) when exceeding threshold / hot / overload */
  alert?: boolean;
  /** Optional real-time sparkline with dotted threshold reference lines */
  sparkline?: TelemetrySparklineConfig;
  /** Right-aligned status pill badge */
  status: {
    label: string;
    tone: StatusTone;
  };
  /** Optional secondary mono readout below the status pill, e.g. "20 km/h", "MENIT 33", "1250 W" */
  subReadout?: string;
  /** Optional secondary compact pill below status (e.g. yellow ratio "1,16 : 1") */
  subPill?: {
    label: string;
    tone: StatusTone;
  };
};

/**
 * Signature kitabedah.id Live Telemetry Strip:
 * - Left: Tabular JetBrains Mono live counter + muted unit
 * - Center (optional): Minimalist sparkline with dotted threshold lines + live dot
 * - Right: Semantic StatusPill + optional sub-readout / ratio pill
 */
export const TelemetryBar: React.FC<TelemetryBarProps> = ({
  value,
  unit,
  alert = false,
  sparkline,
  status,
  subReadout,
  subPill,
}) => {
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;

  const valueFontSize = isLandscape ? 54 : 66;
  const unitFontSize = isLandscape ? 22 : 26;
  const statusStyle = STATUS_TONE_STYLES[status.tone];

  // Sparkline geometry
  const sparkW = isLandscape ? 210 : 250;
  const sparkH = isLandscape ? 54 : 62;
  const labelColW = 74;
  const plotW = sparkW - labelColW;
  const padY = 8;

  const toY = (v: number, min: number, max: number) => {
    const t = Math.max(0, Math.min(1, (v - min) / Math.max(1e-6, max - min)));
    return sparkH - padY - t * (sparkH - padY * 2);
  };

  let polylinePoints = "";
  let lastX = 0;
  let lastY = sparkH / 2;

  if (sparkline && sparkline.points.length > 0) {
    const slots = Math.max(
      sparkline.totalSlots ?? sparkline.points.length,
      sparkline.points.length,
      2
    );
    const coords = sparkline.points.map((pt, i) => {
      const x = (i / (slots - 1)) * (plotW - 8) + 4;
      const y = toY(pt, sparkline.min, sparkline.max);
      return [x, y] as const;
    });
    polylinePoints = coords
      .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
      .join(" ");
    lastX = coords[coords.length - 1][0];
    lastY = coords[coords.length - 1][1];
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
        width: "100%",
      }}
    >
      {/* Left: Tabular numeric readout */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 8,
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: JETBRAINS_MONO,
            fontWeight: 800,
            fontSize: valueFontSize,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            fontVariantNumeric: "tabular-nums",
            color: alert ? KITABEDAH_PALETTE.red : KITABEDAH_PALETTE.ink,
          }}
        >
          {value}
        </span>
        {unit ? (
          <span
            style={{
              fontFamily: JETBRAINS_MONO,
              fontWeight: 600,
              fontSize: unitFontSize,
              lineHeight: 1,
              color: KITABEDAH_PALETTE.muted,
            }}
          >
            {unit}
          </span>
        ) : null}
      </div>

      {/* Center: Optional real-time sparkline */}
      {sparkline ? (
        <div style={{ flexShrink: 0 }}>
          <svg width={sparkW} height={sparkH} viewBox={`0 0 ${sparkW} ${sparkH}`}>
            {sparkline.thresholds?.map((th, idx) => {
              const y = toY(th.value, sparkline.min, sparkline.max);
              const thColor = th.color ?? KITABEDAH_PALETTE.neutralBadge;
              return (
                <g key={idx}>
                  <line
                    x1={0}
                    y1={y}
                    x2={plotW}
                    y2={y}
                    stroke={thColor}
                    strokeOpacity={0.5}
                    strokeWidth={1.5}
                    strokeDasharray="3 4"
                  />
                  <text
                    x={plotW + 8}
                    y={y + 4}
                    fill={thColor}
                    fontFamily={JETBRAINS_MONO}
                    fontSize={14}
                    fontWeight={700}
                  >
                    {th.label}
                  </text>
                </g>
              );
            })}
            {polylinePoints ? (
              <>
                <polyline
                  points={polylinePoints}
                  fill="none"
                  stroke={sparkline.lineColor ?? KITABEDAH_PALETTE.ink}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx={lastX}
                  cy={lastY}
                  r={4.5}
                  fill={
                    sparkline.dotColor ??
                    (alert ? KITABEDAH_PALETTE.red : KITABEDAH_PALETTE.amber)
                  }
                />
              </>
            ) : null}
          </svg>
        </div>
      ) : null}

      {/* Right: Semantic status pill + optional sub-readout */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 8,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            backgroundColor: statusStyle.bg,
            color: statusStyle.fg,
            fontFamily: JETBRAINS_MONO,
            fontWeight: 700,
            fontSize: isLandscape ? 19 : 22,
            lineHeight: 1,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            padding: isLandscape ? "10px 18px" : "11px 22px",
            borderRadius: 999,
            whiteSpace: "nowrap",
          }}
        >
          {status.label}
        </div>

        {subPill ? (
          <div
            style={{
              backgroundColor: STATUS_TONE_STYLES[subPill.tone].bg,
              color: STATUS_TONE_STYLES[subPill.tone].fg,
              fontFamily: JETBRAINS_MONO,
              fontWeight: 800,
              fontSize: isLandscape ? 18 : 21,
              lineHeight: 1,
              fontVariantNumeric: "tabular-nums",
              padding: "6px 14px",
              borderRadius: 8,
            }}
          >
            {subPill.label}
          </div>
        ) : subReadout ? (
          <div
            style={{
              fontFamily: JETBRAINS_MONO,
              fontWeight: 700,
              fontSize: isLandscape ? 19 : 22,
              lineHeight: 1,
              fontVariantNumeric: "tabular-nums",
              color: KITABEDAH_PALETTE.inkSecondary,
              paddingRight: 4,
            }}
          >
            {subReadout}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export type KitabedahHudProps = {
  children: React.ReactNode;
};

/**
 * Standard top HUD container positioning KitabedahHeader + TelemetryBar
 * in the exact kitabedah safe zone (top ~108px on 9:16, ~56px on 16:9).
 */
export const KitabedahHud: React.FC<KitabedahHudProps> = ({ children }) => {
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 54 : 108,
        left: isLandscape ? 64 : 56,
        right: isLandscape ? 64 : 56,
        display: "flex",
        flexDirection: "column",
        gap: isLandscape ? 20 : 28,
      }}
    >
      {children}
    </div>
  );
};
