import React from "react";
import { Easing, interpolate } from "remotion";

/**
 * Lubang kompos — outdoor / how-to isometric yard + in-ground cutaway.
 * World axes: +x = right-down, +y = left-down, +z = up. The block is cut along the plane x = XM
 * (the right face) so the compost pit is seen in section while the yard keeps going to the frame edges.
 */

// ---------- timeline (seconds, from raw_whisper line starts) ----------
export const L = [0, 7.52, 13.6, 18.56, 26.24, 31.04, 36.48, 40.32, 45.76, 49.76, 54.4, 58.08, 62.56, 66.88, 70.56];

// ---------- projection ----------
const S = 62;
const CX = 380;
const CY = 200;
const K = 0.866;
export const P = (x: number, y: number, z: number): [number, number] => [
  CX + (x - y) * S * K,
  CY + (x + y) * S * 0.5 - z * S,
];

const XMIN = -10;
const YMIN = -14;
const XM = 14;
const YM = 18;
const T = 5.5;

// pit
const PA = XM - 4.6; // back wall x
const PY0 = 6;
const PY1 = 11;
const DEPTH = 4.2;

// ---------- palette (outdoor: neutral context, semantic hero) ----------
const INK = "#16171B";
const C = {
  ground: "#E1E5DB",
  groundEdge: "#C9D1C0",
  soilR: "#BDB2A2",
  soilL: "#A89E90",
  cavFloor: "#8A8173",
  cavBack: "#A39989",
  cavSide: "#968C7E",
  house: "#E6E7E3",
  houseShade: "#D6D8D6",
  roof: "#C8C9C6",
  fence: "#D6D8D6",
  tree: "#D2D9D1",
  trunk: "#B9BCB6",
  green: "#30A46C",
  greenTop: "#58BD8A",
  brown: "#C58F58",
  brownTop: "#DDB080",
  gravel: "#B3B6B2",
  soilLayerR: "#7E6B57",
  soilLayerT: "#907C66",
  compostR: "#4B3B2F",
  compostT: "#5E4A3B",
  water: "#3E63DD",
  yellow: "#FFD93B",
  red: "#E5484D",
  casing: "#D6D8D6",
  casingTop: "#E4E6E4",
  casingDark: "#C8C9C6",
};

const ease = Easing.inOut(Easing.cubic);
export const ramp = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (c1: string, c2: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1);
  const b = p(c2);
  return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(",")})`;
};
const rnd = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// ---------- state from time ----------
export const stateAt = (t: number) => {
  const rain = ramp(t, L[1], L[1] + 0.6) * (1 - ramp(t, L[2] + 0.2, L[2] + 1.4));
  return {
    dig: ramp(t, 0.4, 3.6),
    scraps: ramp(t, 4.2, 7.0) * (1 - ramp(t, L[2], L[2] + 0.5)),
    rain,
    flood: ramp(t, L[1] + 0.4, L[1] + 3.6) * (1 - ramp(t, L[2] + 0.2, L[2] + 1.6)),
    odor1: ramp(t, L[1] + 0.8, L[1] + 1.6) * (1 - ramp(t, L[2], L[2] + 0.8)),
    gravel: ramp(t, L[2] + 0.2, L[2] + 2.0),
    soilLayer: ramp(t, L[2] + 2.0, L[2] + 3.8),
    layers: [0, 1, 2, 3].map((i) => ramp(t, L[3] + i * 1.75, L[3] + i * 1.75 + 1.3)),
    bacteria: ramp(t, L[4], L[4] + 0.9) * (1 - ramp(t, L[5] + 3.0, L[5] + 5.0)),
    compost: ramp(t, L[5] + 0.4, L[5] + 4.6),
    odor2: ramp(t, L[6] + 0.1, L[6] + 0.8) * (1 - ramp(t, L[7] + 1.6, L[7] + 2.6)),
    lid: ramp(t, L[7] + 0.3, L[7] + 1.7),
    wet: ramp(t, L[8] + 0.1, L[8] + 2.6) * (1 - ramp(t, L[9] + 1.6, L[9] + 4.0)),
    pipe: ramp(t, L[9] + 0.1, L[9] + 1.3),
    tank: ramp(t, L[9] + 0.5, L[9] + 1.6),
    liquid: ramp(t, L[9] + 2.4, L[10] + 3.4) * 0.85,
    tomato: ramp(t, L[12] + 0.2, L[12] + 3.8),
    bed: ramp(t, L[12] - 0.4, L[12] + 0.6),
    t,
  };
};
export type WorldState = ReturnType<typeof stateAt>;

// ---------- camera ----------
type CamKey = { t: number; s: number; fx: number; fy: number };
const CAM: CamKey[] = [
  { t: 0, s: 0.84, fx: 470, fy: 860 },
  { t: 3.8, s: 1.1, fx: 540, fy: 930 },
  { t: L[1], s: 1.05, fx: 560, fy: 930 },
  { t: L[2], s: 1.3, fx: 540, fy: 1010 },
  { t: L[3], s: 1.3, fx: 540, fy: 1000 },
  { t: L[4] - 1, s: 1.25, fx: 560, fy: 1000 },
  { t: L[5], s: 1.55, fx: 520, fy: 1060 },
  { t: L[6], s: 1.4, fx: 560, fy: 960 },
  { t: L[7], s: 1.15, fx: 560, fy: 900 },
  { t: L[8], s: 1.3, fx: 560, fy: 1000 },
  { t: L[9], s: 1.1, fx: 640, fy: 1090 },
  { t: L[10], s: 1.2, fx: 700, fy: 1190 },
  { t: L[11], s: 1.0, fx: 560, fy: 1000 },
  { t: L[12], s: 0.95, fx: 560, fy: 960 },
  { t: L[13], s: 0.88, fx: 520, fy: 920 },
  { t: 99, s: 0.86, fx: 500, fy: 900 },
];
export const cameraAt = (t: number) => {
  let i = 0;
  while (i < CAM.length - 2 && t > CAM[i + 1].t) i++;
  const a = CAM[i];
  const b = CAM[i + 1];
  const k = interpolate(t, [a.t, b.t], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  return { s: lerp(a.s, b.s, k), fx: lerp(a.fx, b.fx, k), fy: lerp(a.fy, b.fy, k) };
};
export const camTransform = (c: { s: number; fx: number; fy: number }) =>
  `translate(540px, 960px) scale(${c.s.toFixed(4)}) translate(${(-c.fx).toFixed(2)}px, ${(-c.fy).toFixed(2)}px)`;
export const toScreen = (c: { s: number; fx: number; fy: number }, p: [number, number]): [number, number] => [
  540 + (p[0] - c.fx) * c.s,
  960 + (p[1] - c.fy) * c.s,
];

// ---------- drawing helpers ----------
const pts = (ps: [number, number][]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const Poly: React.FC<{ p: [number, number][]; fill: string; sw?: number; op?: number }> = ({ p, fill, sw = 2.2, op = 1 }) => (
  <polygon points={pts(p)} fill={fill} stroke={INK} strokeWidth={sw} strokeLinejoin="round" opacity={op} />
);

type BoxCols = { top: string; left: string; right: string };
const Box: React.FC<{
  x0: number; x1: number; y0: number; y1: number; z0: number; z1: number; c: BoxCols; sw?: number; op?: number;
}> = ({ x0, x1, y0, y1, z0, z1, c, sw = 2.2, op = 1 }) => (
  <g opacity={op}>
    <Poly p={[P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)]} fill={c.left} sw={sw} />
    <Poly p={[P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)]} fill={c.right} sw={sw} />
    <Poly p={[P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)]} fill={c.top} sw={sw} />
  </g>
);

// right-face (x = XM) rectangle in the cut plane
const cutRect = (y0: number, y1: number, z0: number, z1: number): [number, number][] => [
  P(XM, y0, z1), P(XM, y1, z1), P(XM, y1, z0), P(XM, y0, z0),
];

const Chips: React.FC<{ seed: number; n: number; y0: number; y1: number; z0: number; z1: number; cols: string[]; vis: number; r?: number }> = ({
  seed, n, y0, y1, z0, z1, cols, vis, r = 7,
}) => (
  <g opacity={vis}>
    {Array.from({ length: n }).map((_, i) => {
      const yy = lerp(y0, y1, 0.06 + 0.88 * rnd(seed + i * 3.1));
      const zz = lerp(z0, z1, 0.18 + 0.64 * rnd(seed + i * 5.7));
      const [px, py] = P(XM, yy, zz);
      const rot = rnd(seed + i * 9.3) * 180;
      return (
        <ellipse
          key={i}
          cx={px}
          cy={py}
          rx={r * (0.8 + rnd(seed + i) * 0.7)}
          ry={r * 0.45}
          fill={cols[i % cols.length]}
          stroke={INK}
          strokeWidth={1.2}
          transform={`rotate(${rot.toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})`}
        />
      );
    })}
  </g>
);

const Cloud: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <ellipse cx={x} cy={y} rx={w * 0.5} ry={w * 0.22} fill="#E6E7E3" stroke={INK} strokeWidth={2} />
  </g>
);
void Cloud;

const Tree: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 2.4 }) => {
  const [bx, by] = P(x, y, 0);
  const [tx, ty] = P(x, y, h);
  return (
    <g>
      <ellipse cx={bx} cy={by} rx={34} ry={13} fill="#C9D1C0" opacity={0.7} />
      <line x1={bx} y1={by} x2={tx} y2={ty} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <line x1={bx} y1={by} x2={tx} y2={ty} stroke={C.trunk} strokeWidth={5} strokeLinecap="round" />
      <circle cx={tx} cy={ty - 56} r={72} fill={C.tree} stroke={INK} strokeWidth={2.2} />
      <circle cx={tx - 38} cy={ty - 30} r={46} fill={C.tree} stroke={INK} strokeWidth={2.2} />
      <circle cx={tx + 40} cy={ty - 36} r={44} fill={C.tree} stroke={INK} strokeWidth={2.2} />
      <circle cx={tx} cy={ty - 56} r={70} fill={C.tree} />
    </g>
  );
};

const House: React.FC = () => {
  const x0 = 1.5, x1 = 6, y0 = 9, y1 = 14.5, h = 3.1, rh = 1.5;
  const ridge0 = P(x0, (y0 + y1) / 2, h + rh);
  const ridge1 = P(x1, (y0 + y1) / 2, h + rh);
  return (
    <g>
      {/* left wall (y = y1) */}
      <Poly p={[P(x0, y1, h), P(x1, y1, h), P(x1, y1, 0), P(x0, y1, 0)]} fill={C.house} />
      {/* right wall (x = x1) */}
      <Poly p={[P(x1, y0, h), P(x1, y1, h), P(x1, y1, 0), P(x1, y0, 0)]} fill={C.houseShade} />
      {/* gable on x1 wall */}
      <Poly p={[P(x1, y0, h), P(x1, y1, h), ridge1]} fill={C.houseShade} />
      {/* roof */}
      <Poly p={[P(x0, y1 + 0.3, h - 0.1), P(x1, y1 + 0.3, h - 0.1), ridge1, ridge0]} fill={C.roof} />
      {/* door + window on right wall */}
      <Poly p={[P(x1, y0 + 0.9, 2.0), P(x1, y0 + 1.9, 2.0), P(x1, y0 + 1.9, 0), P(x1, y0 + 0.9, 0)]} fill="#BFC2BD" sw={1.8} />
      <Poly p={[P(x1, y0 + 2.8, 2.2), P(x1, y0 + 4.2, 2.2), P(x1, y0 + 4.2, 1.2), P(x1, y0 + 2.8, 1.2)]} fill="#F1F3F0" sw={1.8} />
    </g>
  );
};

const Fence: React.FC = () => {
  const y = 1.8;
  const xs = Array.from({ length: 9 }, (_, i) => 5.5 + i * 1.1);
  return (
    <g>
      {[0.45, 0.95].map((z) => (
        <polyline key={z} points={pts([P(xs[0], y, z), P(xs[xs.length - 1], y, z)])} fill="none" stroke={INK} strokeWidth={2.2} />
      ))}
      {xs.map((x) => {
        const [a, b] = [P(x, y, 0), P(x, y, 1.15)];
        return (
          <g key={x}>
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={9} strokeLinecap="round" />
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.fence} strokeWidth={5.5} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

const Plant: React.FC<{ x: number; y: number; g: number }> = ({ x, y, g }) => {
  const base = P(x, y, 0.3);
  const top = P(x, y, 0.3 + g * 2.1);
  const leaves = [0.35, 0.55, 0.75].map((k, i) => {
    const p = P(x, y, 0.3 + g * 2.1 * k);
    const side = i % 2 === 0 ? -1 : 1;
    return (
      <ellipse
        key={i}
        cx={p[0] + side * 22 * g}
        cy={p[1]}
        rx={26 * g}
        ry={10 * g}
        transform={`rotate(${side * -22} ${p[0] + side * 22 * g} ${p[1]})`}
        fill="#6FC59A"
        stroke={INK}
        strokeWidth={1.6}
      />
    );
  });
  const fruit = ramp(g, 0.6, 1);
  return (
    <g>
      <line x1={base[0]} y1={base[1]} x2={top[0]} y2={top[1]} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={base[0]} y1={base[1]} x2={top[0]} y2={top[1]} stroke="#47A36F" strokeWidth={3} strokeLinecap="round" />
      {leaves}
      {fruit > 0.02 ? (
        <g>
          <circle cx={top[0] - 16} cy={top[1] + 22} r={13 * fruit} fill={C.red} stroke={INK} strokeWidth={1.8} />
          <circle cx={top[0] + 18} cy={top[1] + 40} r={11 * fruit} fill={C.red} stroke={INK} strokeWidth={1.8} />
        </g>
      ) : null}
    </g>
  );
};

const Waves: React.FC<{ p0: [number, number]; h: number; t: number; color: string; vis: number; n?: number }> = ({ p0, h, t, color, vis, n = 3 }) => (
  <g opacity={vis}>
    {Array.from({ length: n }).map((_, i) => {
      const ox = (i - (n - 1) / 2) * 46;
      const ph = t * 3 + i * 1.7;
      const d = Array.from({ length: 14 })
        .map((__, j) => {
          const k = j / 13;
          const px = p0[0] + ox + Math.sin(k * 6 + ph) * 12 * (0.4 + k);
          const py = p0[1] - k * h - ((t * 60 + i * 40) % 30);
          return `${j === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`;
        })
        .join(" ");
      return <path key={i} d={d} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 14" />;
    })}
  </g>
);

export const Rain: React.FC<{ t: number; vis: number }> = ({ t, vis }) => {
  if (vis < 0.01) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20 }} opacity={vis * 0.85}>
      {Array.from({ length: 70 }).map((_, i) => {
        const x = (i * 97.3) % 1180 - 60;
        const sp = 1500 + (i % 4) * 280;
        const y = ((i * 211 + t * sp) % 2100) - 120;
        return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 46} stroke={C.water} strokeWidth={3.5} strokeLinecap="round" opacity={0.55} />;
      })}
    </svg>
  );
};

// ---------- the world ----------
export const World: React.FC<{ s: WorldState }> = ({ s }) => {
  const t = s.t;
  const dt = DEPTH * s.dig;
  const zf = -dt; // cavity floor

  // layer stack (bottom -> up)
  const sh = 1 - 0.32 * s.compost;
  const stack: { key: string; h: number; kind: "gravel" | "soil" | "green" | "brown"; idx: number }[] = [
    { key: "g", h: 0.5 * s.gravel, kind: "gravel", idx: 0 },
    { key: "s", h: 0.42 * s.soilLayer, kind: "soil", idx: 1 },
    ...[0, 1, 2, 3].map((i) => ({ key: `l${i}`, h: 0.64 * s.layers[i] * sh, kind: (i % 2 === 0 ? "green" : "brown") as "green" | "brown", idx: 2 + i })),
  ];
  let zc = zf;
  const slabs = stack.map((l) => {
    const z0 = zc;
    zc += l.h;
    return { ...l, z0, z1: zc };
  });
  const inset = 0.28;
  const ly0 = PY0 + inset;
  const ly1 = PY1 - inset;
  const lx0 = PA + inset;

  const kindCols = (kind: string): BoxCols => {
    if (kind === "gravel") return { top: "#C7CAC6", left: C.gravel, right: C.gravel };
    if (kind === "soil") return { top: C.soilLayerT, left: C.soilLayerR, right: C.soilLayerR };
    if (kind === "green") {
      return { top: mix(C.greenTop, C.compostT, s.compost), left: mix(C.green, C.compostR, s.compost), right: mix(C.green, C.compostR, s.compost) };
    }
    return { top: mix(C.brownTop, C.compostT, s.compost), left: mix(C.brown, C.compostR, s.compost), right: mix(C.brown, C.compostR, s.compost) };
  };

  const pitMid = P(PA + 2.3, (PY0 + PY1) / 2, 0);
  const lidZ = (1 - s.lid) * 4.2;

  // tank + pipe
  const tankY0 = 12.8;
  const tankY1 = 15.0;
  const tankZ0 = -5.3;
  const tankZ1 = -3.2;
  const pipeZ = -DEPTH + 0.3;
  const pipeEndY = lerp(PY1 - 0.3, tankY0, s.pipe);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <clipPath id="pitClip">
          <polygon points={pts([P(PA, PY0, 0), P(XM, PY0, 0), P(XM, PY1, 0), P(PA, PY1, 0)])} />
          <polygon points={pts(cutRect(PY0, PY1, zf - 0.05, 0.05))} />
        </clipPath>
        <pattern id="soilDots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="5" r="1.6" fill="#8F8577" />
          <circle cx="15" cy="12" r="1.3" fill="#8F8577" />
          <circle cx="8" cy="18" r="1.1" fill="#8F8577" />
        </pattern>
      </defs>

      {/* ---- continuous ground (full bleed) ---- */}
      <Poly p={[P(XMIN, YM, 0), P(XM, YM, 0), P(XM, YM, -T), P(XMIN, YM, -T)]} fill={C.soilL} sw={2.4} />
      <polygon points={pts([P(XMIN, YM, 0), P(XM, YM, 0), P(XM, YM, -T), P(XMIN, YM, -T)])} fill="url(#soilDots)" />
      <Poly p={[P(XMIN, YM, 0), P(XM, YM, 0), P(XM, YM, -0.32), P(XMIN, YM, -0.32)]} fill={C.groundEdge} sw={1.6} />
      <Poly p={[P(XM, YMIN, 0), P(XM, YM, 0), P(XM, YM, -T), P(XM, YMIN, -T)]} fill={C.soilR} sw={2.4} />
      <polygon points={pts([P(XM, YMIN, 0), P(XM, YM, 0), P(XM, YM, -T), P(XM, YMIN, -T)])} fill="url(#soilDots)" />
      <Poly p={[P(XM, YMIN, 0), P(XM, YM, 0), P(XM, YM, -0.32), P(XM, YMIN, -0.32)]} fill={C.groundEdge} sw={1.6} />
      <Poly p={[P(XMIN, YMIN, 0), P(XM, YMIN, 0), P(XM, YM, 0), P(XMIN, YM, 0)]} fill={C.ground} sw={2.4} />

      {/* subtle grass ticks */}
      {Array.from({ length: 46 }).map((_, i) => {
        const gx = lerp(-3, 13.5, rnd(i * 2.3));
        const gy = lerp(-3, 17.2, rnd(i * 4.1));
        if (gx > PA - 0.6 && gy > PY0 - 0.8 && gy < PY1 + 0.8) return null;
        if (gx > 10.5 && gy > 12 && gy < 17) return null;
        if (gx < 7 && gy > 8.5) return null;
        const [a, b] = [P(gx, gy, 0), P(gx, gy, 0.35)];
        return <line key={i} x1={a[0]} y1={a[1]} x2={b[0] + 4} y2={b[1]} stroke="#AEB9A4" strokeWidth={2.4} strokeLinecap="round" />;
      })}

      {/* ---- scenery behind the pit (painter order: far -> near) ---- */}
      <Tree x={13} y={0.5} h={2.2} />
      <Fence />
      <Tree x={8.6} y={3.6} h={2.4} />

      {/* soil mound beside the pit while digging */}
      {s.dig > 0.02 ? (
        <g opacity={1}>
          <Box
            x0={PA - 2.4} x1={PA - 0.9} y0={PY0 + 0.6} y1={PY0 + 2.2} z0={0} z1={0.9 * s.dig}
            c={{ top: "#B7A58E", left: "#9C8C78", right: "#A89683" }}
          />
        </g>
      ) : null}

      <House />

      {/* ---- the pit (cut open on x = XM) ---- */}
      {s.dig > 0.01 ? (
        <g>
          <g clipPath="url(#pitClip)">
          {/* cavity base */}
          <Poly p={[P(PA, PY0, 0), P(XM, PY0, 0), P(XM, PY1, 0), P(PA, PY1, 0)]} fill={C.cavFloor} sw={0} />
          <Poly p={cutRect(PY0, PY1, zf, 0)} fill={C.cavFloor} sw={0} />
          <Poly p={[P(PA, PY0, 0), P(PA, PY1, 0), P(PA, PY1, zf), P(PA, PY0, zf)]} fill={C.cavBack} sw={2} />
          <Poly p={[P(PA, PY0, 0), P(XM, PY0, 0), P(XM, PY0, zf), P(PA, PY0, zf)]} fill={C.cavSide} sw={2} />
          <Poly p={[P(PA, PY0, zf), P(XM, PY0, zf), P(XM, PY1, zf), P(PA, PY1, zf)]} fill={C.cavFloor} sw={2} />
          {/* section frame on the cut plane */}
          <polyline points={pts([P(XM, PY0, 0), P(XM, PY0, zf), P(XM, PY1, zf), P(XM, PY1, 0)])} fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          {/* top lip */}
          <polyline points={pts([P(PA, PY1, 0), P(PA, PY0, 0), P(XM, PY0, 0)])} fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />

          {/* mixed kitchen scraps heap (first beat) */}
          {s.scraps > 0.02 ? (
            <g>
              <Box
                x0={lx0} x1={XM} y0={ly0} y1={ly1} z0={zf} z1={zf + 1.0 * s.scraps}
                c={{ top: "#C9B28F", left: "#B79F7C", right: "#B79F7C" }}
              />
              <Chips seed={11} n={26} y0={ly0} y1={ly1} z0={zf} z1={zf + 1.0 * s.scraps} cols={["#58BD8A", "#E59862", "#E5484D", "#FFD93B", "#6FC59A"]} vis={s.scraps} r={9} />
            </g>
          ) : null}

          {/* layers */}
          {slabs.map((l) =>
            l.h > 0.01 ? (
              <g key={l.key}>
                <Box x0={lx0} x1={XM} y0={ly0} y1={ly1} z0={l.z0} z1={l.z1} c={kindCols(l.kind)} sw={2} />
                {l.kind === "gravel" ? (
                  <g>
                    {Array.from({ length: 24 }).map((_, i) => {
                      const yy = lerp(ly0, ly1, 0.04 + 0.92 * rnd(i * 1.7 + 3));
                      const zz = lerp(l.z0, l.z1, 0.25 + 0.5 * rnd(i * 2.9 + 1));
                      const [px, py] = P(XM, yy, zz);
                      return <circle key={i} cx={px} cy={py} r={4 + rnd(i) * 4} fill={i % 3 ? "#9FA29E" : "#D6D8D6"} stroke={INK} strokeWidth={1.1} />;
                    })}
                  </g>
                ) : null}
                {l.kind === "green" ? (
                  <Chips seed={21 + l.idx * 7} n={14} y0={ly0} y1={ly1} z0={l.z0} z1={l.z1} cols={["#1E7F50", "#7AD0A2", "#E5484D"]} vis={(l.h / 0.64) * (1 - s.compost)} r={9} />
                ) : null}
                {l.kind === "brown" ? (
                  <Chips seed={41 + l.idx * 7} n={14} y0={ly0} y1={ly1} z0={l.z0} z1={l.z1} cols={["#A8723A", "#F0D2A8", "#8B5E2E"]} vis={(l.h / 0.64) * (1 - s.compost)} r={9} />
                ) : null}
              </g>
            ) : null
          )}

          {/* flood water (rainy season) */}
          {s.flood > 0.01 ? (
            <g>
              <Box
                x0={PA + 0.05} x1={XM} y0={PY0 + 0.05} y1={PY1 - 0.05} z0={zf} z1={zf + 3.2 * s.flood}
                c={{ top: "#7C95E6", left: C.water, right: C.water }} op={0.62} sw={1.6}
              />
              {Array.from({ length: 3 }).map((_, i) => {
                const zz = zf + 3.2 * s.flood;
                const a = P(XM, lerp(PY0, PY1, 0.1 + i * 0.3), zz);
                return <path key={i} d={`M${a[0]},${a[1]} q 14,-8 28,0 t 28,0`} fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.8} />;
              })}
            </g>
          ) : null}

          {/* wet waste (too wet) — pooled water in the lower layers */}
          {s.wet > 0.01 ? (
            <Poly p={cutRect(ly0, ly1, zf + 0.02, zf + 1.7 * s.wet)} fill={C.water} sw={0} op={0.5} />
          ) : null}

          {/* bacteria (active, yellow = this part now) */}
          {s.bacteria > 0.02 ? (
            <g opacity={s.bacteria}>
              {Array.from({ length: 16 }).map((_, i) => {
                const yy = lerp(ly0 + 0.3, ly1 - 0.3, rnd(i * 3.3 + 2));
                const zz = lerp(zf + 1.0, zc - 0.1, rnd(i * 5.1 + 4));
                const [px, py] = P(XM, yy, zz);
                const jx = Math.sin(t * 2.6 + i * 1.9) * 9;
                const jy = Math.cos(t * 2.1 + i * 2.3) * 7;
                const rot = Math.sin(t * 1.4 + i) * 60 + i * 23;
                return (
                  <rect
                    key={i}
                    x={px + jx - 12}
                    y={py + jy - 5.5}
                    width={24}
                    height={11}
                    rx={5.5}
                    fill={C.yellow}
                    stroke={INK}
                    strokeWidth={1.8}
                    transform={`rotate(${rot.toFixed(0)} ${(px + jx).toFixed(1)} ${(py + jy).toFixed(1)})`}
                  />
                );
              })}
            </g>
          ) : null}

          </g>
          {/* drain pipe + buried tank, drawn in the cut plane */}
          {s.pipe > 0.01 ? (
            <g>
              <Poly p={cutRect(PY1 - 0.3, pipeEndY, pipeZ - 0.2, pipeZ + 0.2)} fill="#8FA6EE" sw={2.4} />
              <line
                x1={P(XM, PY1 - 0.3, pipeZ)[0]} y1={P(XM, PY1 - 0.3, pipeZ)[1]}
                x2={P(XM, pipeEndY, pipeZ)[0]} y2={P(XM, pipeEndY, pipeZ)[1]}
                stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeDasharray="10 14" strokeDashoffset={-t * 70}
                opacity={ramp(s.pipe, 0.7, 1)}
              />
            </g>
          ) : null}
          {s.tank > 0.01 ? (
            <g opacity={s.tank}>
              <Poly p={cutRect(tankY0, tankY1, tankZ0, tankZ1)} fill="#F1F3F0" sw={3} />
              <Poly p={cutRect(tankY0 + 0.08, tankY1 - 0.08, tankZ0 + 0.08, tankZ0 + 0.08 + (tankZ1 - tankZ0 - 0.16) * s.liquid)} fill="#5B7BE6" sw={0} />
              <Poly p={cutRect(tankY0, tankY1, tankZ0, tankZ1)} fill="none" sw={3} />
            </g>
          ) : null}

          {/* lid with vents (slides in) */}
          {s.lid > 0.01 ? (
            <g>
              <Box
                x0={PA - 0.35} x1={XM} y0={PY0 - 0.35} y1={PY1 + 0.35} z0={lidZ} z1={lidZ + 0.26}
                c={{ top: "#B4B9B4", left: "#8C918C", right: "#A0A5A0" }}
              />
              {[0.28, 0.62].map((k) => {
                const a = P(XM, lerp(PY0, PY1, k), lidZ + 0.13);
                return <rect key={k} x={a[0] - 12} y={a[1] - 3.5} width={24} height={7} rx={3.5} fill={INK} />;
              })}
            </g>
          ) : null}
        </g>
      ) : null}

      {/* tomato bed (front, right) */}
      {s.bed > 0.01 ? (
        <g opacity={s.bed}>
          <Box x0={11} x1={13.8} y0={12.5} y1={16.5} z0={0} z1={0.3} c={{ top: "#6B5646", left: "#54433A", right: "#5E4C3F" }} />
          {[13.3, 14.5, 15.7].map((yy, i) => (
            <Plant key={i} x={12.4} y={yy} g={ramp(s.tomato, i * 0.12, 0.72 + i * 0.12)} />
          ))}
        </g>
      ) : null}

      {/* odor lines */}
      <Waves p0={pitMid} h={260} t={t} color={C.red} vis={Math.max(s.odor1, s.odor2)} />

      {/* air arrows through vents */}
      {s.lid > 0.9 ? (
        <g opacity={ramp(s.lid, 0.9, 1)}>
          {[0.28, 0.62].map((k, i) => {
            const a = P(XM, lerp(PY0, PY1, k), 0.26);
            const off = ((t * 40 + i * 20) % 40) - 40;
            return (
              <g key={k} transform={`translate(${a[0] - 4},${a[1] - 80 - off})`}>
                <path d="M0,0 v44 m-12,-12 l12,12 l12,-12" fill="none" stroke={C.water} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            );
          })}
        </g>
      ) : null}
    </svg>
  );
};

// anchor points (unzoomed screen coords) used for tags
export const ANCHOR = {
  pit: P(PA + 2.3, (PY0 + PY1) / 2, 0),
  pitCut: (z: number, k = 0.5) => P(XM, lerp(PY0, PY1, k), z),
  lid: P(XM, (PY0 + PY1) / 2, 0.3),
  tank: P(XM, (12.8 + 15) / 2, -4.2),
  pipe: P(XM, 11.8, -DEPTH + 0.3),
  bed: P(12.4, 14.5, 0.4),
  house: P(3.75, 11.7, 1.6),
  layer: (z: number) => P(XM, PY1 - 0.2, z),
  pitDepth: DEPTH,
};


