import * as React from "react";
import {
  pathOf,
  type Flat,
  type LineTone,
  type Plane,
  type SolidPaths,
  type Tone,
} from "./iso-kit";

const RADIANS = Math.PI / 180;
const tenth = (value: number) => Math.round(value * 10) / 10;

export interface SolidProps {
  paths: SolidPaths;
  tone?: Tone;
  crease?: Tone | "none";
  halo?: boolean;
  lit?: boolean;
  flat?: boolean;
  mat?: string;
  opacity?: number;
  transform?: string;
  className?: string;
  inner?: React.ReactNode;
  children?: React.ReactNode;
}

export function Solid({
  paths,
  tone = "hi",
  crease = "faint",
  halo = false,
  lit = false,
  flat = false,
  mat,
  opacity,
  transform,
  className,
  inner,
  children,
}: SolidProps) {
  return (
    <g
      className={className ? `iso-solid ${className}` : "iso-solid"}
      data-lit={lit ? "" : undefined}
      data-seamless={paths.seamless ? "" : undefined}
      data-mat={mat}
      opacity={opacity}
      transform={transform}
    >
      {halo ? <path className="iso-halo" d={paths.fill} /> : null}
      <path className="iso-fill" d={paths.fill} />
      {flat
        ? null
        : paths.shades.map((d, shade) =>
            d ? (
              <path
                key={shade}
                className="iso-shade"
                data-shade={shade}
                d={d}
              />
            ) : null
          )}
      {flat ? null : <path className="iso-top" d={paths.top} />}
      {crease === "none" || !paths.crease ? null : (
        <path
          className="iso-line iso-crease"
          data-tone={crease}
          d={paths.crease}
        />
      )}
      {crease === "none" || !paths.bevel ? null : (
        <path
          className="iso-line iso-bevel"
          data-tone={crease}
          d={paths.bevel}
        />
      )}
      {inner}
      <path className="iso-line iso-edge" data-tone={tone} d={paths.outline} />
      {children}
    </g>
  );
}

export interface LineProps {
  d: string;
  tone?: LineTone;
  dotted?: boolean;
  dashed?: boolean;
  flow?: boolean;
  strokeDashoffset?: number;
  strokeWidth?: number;
  opacity?: number;
  className?: string;
  free?: boolean | "start" | "end";
}

export function Line({
  d,
  tone = "lo",
  dotted = false,
  dashed = false,
  flow = false,
  strokeDashoffset,
  strokeWidth,
  opacity,
  className,
  free,
}: LineProps) {
  if (!d) return null;
  return (
    <path
      className={className ? `iso-line ${className}` : "iso-line"}
      data-tone={tone}
      data-dotted={dotted ? "" : undefined}
      data-dashed={dashed ? "" : undefined}
      data-flow={flow ? "" : undefined}
      data-free={free === true ? "" : free || undefined}
      strokeDashoffset={strokeDashoffset}
      strokeWidth={strokeWidth}
      opacity={opacity}
      d={d}
    />
  );
}

export interface WireProps {
  from: Flat;
  to: Flat;
  via?: Flat[];
  tone?: LineTone;
  dotted?: boolean;
  dashed?: boolean;
  flow?: boolean;
  strokeDashoffset?: number;
  strokeWidth?: number;
  opacity?: number;
  ends?: "both" | "from" | "to" | "none";
  size?: number;
}

export function Wire({
  from,
  to,
  via = [],
  tone = "lo",
  dotted = false,
  dashed = false,
  flow = false,
  strokeDashoffset,
  strokeWidth,
  opacity,
  ends = "both",
  size = 2.6,
}: WireProps) {
  return (
    <g className="iso-wire" data-tone={tone} opacity={opacity}>
      <Line
        d={pathOf([from, ...via, to])}
        tone={tone}
        dotted={dotted}
        dashed={dashed}
        flow={flow}
        strokeDashoffset={strokeDashoffset}
        strokeWidth={strokeWidth}
      />
      {ends === "both" || ends === "from" ? (
        <circle
          className="iso-wire-end"
          cx={tenth(from[0])}
          cy={tenth(from[1])}
          r={size}
          strokeWidth={strokeWidth}
        />
      ) : null}
      {ends === "both" || ends === "to" ? (
        <circle
          className="iso-wire-end"
          cx={tenth(to[0])}
          cy={tenth(to[1])}
          r={size}
          strokeWidth={strokeWidth}
        />
      ) : null}
    </g>
  );
}

export function Dots({
  points,
  size = 1.1,
  tone = "mid",
  opacity,
}: {
  points: Array<Flat | [number, number, number]>;
  size?: number;
  tone?: Tone;
  opacity?: number;
}) {
  return (
    <g className="iso-dots" data-tone={tone} opacity={opacity}>
      {points.map(([x, y, alpha], index) => (
        <circle
          key={index}
          cx={tenth(x)}
          cy={tenth(y)}
          r={size}
          fillOpacity={
            alpha !== undefined && alpha < 1 ? Math.max(0, alpha) : undefined
          }
        />
      ))}
    </g>
  );
}

export function FaceText({
  transform,
  text,
  size = 3,
  tone = "mid",
  anchor = "middle",
}: {
  transform: string;
  text: string;
  size?: number;
  tone?: Tone;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      className="iso-face-text"
      data-tone={tone}
      transform={transform}
      fontSize={size}
      textAnchor={anchor}
      dominantBaseline="middle"
    >
      {text}
    </text>
  );
}

/**
 * Generates a closed hollow annular arc ring on the XY floor plane,
 * suitable for `extrude(ring, z, h, P, { convex: false })`.
 * Traces outer arc from `startDeg` to `endDeg`, then inner arc from `endDeg` back to `startDeg`.
 */
export function annularArcRing(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startDeg: number,
  endDeg: number,
  steps = 28
): Plane[] {
  const pts: Plane[] = [];
  const count = Math.max(4, steps);
  for (let i = 0; i <= count; i++) {
    const a = (startDeg + ((endDeg - startDeg) * i) / count) * RADIANS;
    pts.push([cx + rOuter * Math.cos(a), cy + rOuter * Math.sin(a)]);
  }
  for (let i = count; i >= 0; i--) {
    const a = (startDeg + ((endDeg - startDeg) * i) / count) * RADIANS;
    pts.push([cx + rInner * Math.cos(a), cy + rInner * Math.sin(a)]);
  }
  return pts;
}
