import React from "react";
import { Easing, interpolate } from "remotion";

/**
 * Cara membuat septic tank — how-to isometric yard + in-ground 2-chamber cutaway (SNI 2398:2017).
 * World axes: +x = right-down (left-to-right flow!), +y = left-down, +z = up.
 * Cut plane is along y = YM (the front-left section face) so the entire left-to-right flow:
 * House Toilet -> Inlet Tee -> Chamber 1 (2/3) -> Baffle Slot -> Chamber 2 (1/3) -> Outlet Tee (-8cm) -> Soakaway Trench
 * reads cleanly left-to-right in 3/4 isometric cutaway while the yard continues full-bleed past all screen edges.
 */

// Exact line start timestamps (seconds) from raw_whisper.json
export const L = [
  0, 6.88, 11.68, 17.76, 24.32, 31.68, 37.76, 42.88, 48.16, 54.4, 59.2, 66.08, 74.08, 81.44, 86.4,
];

// ---------- isometric projection ----------
const S = 54;
const CX = 520;
const CY = 460;
const K = 0.866;
export const P = (x: number, y: number, z: number): [number, number] => [
  CX + (x - y) * S * K,
  CY + (x + y) * S * 0.5 - z * S,
];

// Full-bleed continuous ground bounds (extends far beyond any zoomed-out camera edge)
const XMIN = -36;
const XMAX = 40;
const YMIN = -36;
const YM = 12;
const T = 36;

// Tank pit coordinates (2-chamber SNI 2398:2017, x: 2.0..8.6, y: 8.6..YM, depth 4.2 units ~ 1.6 m)
const TX0 = 2.0;
const TX1 = 8.6;
const TY0 = 8.6;
const DEPTH = 4.2;
const WALL = 0.34;
const BAFFLE_X0 = 6.05; // 2/3 Chamber 1 (2.34..6.05 = 3.71), 1/3 Chamber 2 (6.41..8.26 = 1.85)
const BAFFLE_X1 = 6.41;

// Soakaway trench (Bidang resapan: x: 9.4..14.6, y: 9.4..YM)
const SX0 = 9.4;
const SX1 = 14.6;
const SY0 = 9.4;
const SDEPTH = 3.1;

// ---------- kitabedah + anatomy light-theme palette ----------
const INK = "#16171B";
const C = {
  ground: "#E1E5DB",
  groundEdge: "#C9D1C0",
  soilL: "#BDB2A2",
  soilR: "#A89E90",
  cavFloor: "#8A8173",
  cavBack: "#A39989",
  cavSide: "#968C7E",
  house: "#E6E7E3",
  houseShade: "#D6D8D6",
  roof: "#C8C9C6",
  fence: "#D6D8D6",
  tree: "#D2D9D1",
  trunk: "#B9BCB6",
  // Hero semantic + Anatomy light-theme tones
  concreteTop: "#E4E7EC",
  concreteFront: "#D6D9DF",
  concreteSide: "#C8CBD2",
  concreteDark: "#B4B8C0",
  gravel: "#B3B6B2",
  gravelTop: "#C7CAC6",
  gravelDark: "#969A96",
  ijuk: "#373B44",
  ijukTop: "#4B505B",
  sand: "#DEC9A4",
  sandTop: "#EAD9BC",
  sludge: "#4D3B2C",
  sludgeTop: "#614B39",
  water: "#3E63DD",
  waterTop: "#6F8BE8",
  scum: "#D9A45B",
  scumTop: "#E7BC7D",
  pvc: "#E4E7EC",
  pvcHighlight: "#FFD93B",
  copper: "#E59862",
  greenPipe: "#30A46C",
  red: "#E5484D",
  yellow: "#FFD93B",
  charcoal: "#2B2E35",
};

const ease = Easing.inOut(Easing.cubic);
export const ramp = (t: number, a: number, b: number) =>
  interpolate(t, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const rnd = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// ---------- state from time ----------
export const stateAt = (t: number) => ({
  digRaw: ramp(t, 0.4, 2.8),
  rawPipe: ramp(t, 2.0, 4.2),
  rawFlow: ramp(t, 2.8, 5.0) * (1 - ramp(t, L[2], L[2] + 0.8)),
  seepage: ramp(t, L[1] + 0.3, L[1] + 3.2) * (1 - ramp(t, L[2], L[2] + 1.0)),
  odor1: ramp(t, L[1] + 0.8, L[1] + 2.0) * (1 - ramp(t, L[2], L[2] + 1.0)),
  wellDist: ramp(t, L[2] + 0.2, L[2] + 1.5) * (1 - ramp(t, L[3] + 1.0, L[3] + 2.0)),
  tankShell: ramp(t, L[2] + 1.4, L[2] + 4.0),
  baffle: ramp(t, L[3] + 0.4, L[3] + 2.6),
  liquid: ramp(t, L[4] + 0.2, L[4] + 2.4),
  sludge: ramp(t, L[4] + 1.0, L[4] + 3.6),
  bacteria: ramp(t, L[4] + 1.4, L[4] + 2.6) * (1 - ramp(t, L[6], L[6] + 1.2)),
  scum: ramp(t, L[4] + 1.8, L[4] + 3.8),
  splashProblem: ramp(t, L[5] + 0.3, L[5] + 2.8) * (1 - ramp(t, L[6] + 0.2, L[6] + 1.2)),
  inletTee: ramp(t, L[6] + 0.2, L[6] + 2.2),
  gasBuild: ramp(t, L[7] + 0.2, L[7] + 2.6) * (1 - ramp(t, L[9], L[9] + 1.2)),
  ventPipe: ramp(t, L[8] + 0.2, L[8] + 2.2),
  outletRisk: ramp(t, L[9] + 0.2, L[9] + 2.4) * (1 - ramp(t, L[10] + 0.2, L[10] + 1.0)),
  outletTee: ramp(t, L[10] + 0.2, L[10] + 2.2),
  soakDig: ramp(t, L[11] + 0.1, L[11] + 1.2),
  soakGravel: ramp(t, L[11] + 1.0, L[11] + 2.4),
  soakPipe: ramp(t, L[11] + 1.8, L[11] + 3.2),
  soakIjuk: ramp(t, L[11] + 2.8, L[11] + 4.0),
  soakSand: ramp(t, L[11] + 3.5, L[11] + 4.6),
  topSlab: ramp(t, L[12] + 0.2, L[12] + 2.2),
  manholes: ramp(t, L[12] + 1.4, L[12] + 3.2),
  t,
});
export type WorldState = ReturnType<typeof stateAt>;

// Compute unzoomed screen anchor points first so CAM focuses accurately on each feature!
const tankMid = P(5.3, YM, -2.0); // ≈ (206, 1020)
const tankChamber1 = P(4.2, YM, -2.0); // ≈ (155, 990)
const tankInlet = P(2.6, YM, -1.5); // ≈ (80, 920)
const tankOutlet = P(8.0, YM, -1.6); // ≈ (333, 1070)
const soakMid = P(12.0, YM, -1.5); // ≈ (520, 1175)
const wellAndTankMid = P(-1.0, 9.5, -0.5); // ≈ (30, 715)

// ---------- camera (keeps hero cleanly inside y: 440..1520, above CaptionBar!) ----------
type CamKey = { t: number; s: number; fx: number; fy: number };
const CAM: CamKey[] = [
  { t: 0, s: 0.92, fx: 210, fy: 880 },
  { t: L[1], s: 0.86, fx: wellAndTankMid[0] + 90, fy: wellAndTankMid[1] + 120 }, // pit + well seepage
  { t: L[2], s: 0.86, fx: wellAndTankMid[0] + 110, fy: wellAndTankMid[1] + 130 }, // 10m distance + concrete tank
  { t: L[3], s: 1.55, fx: tankMid[0], fy: tankMid[1] - 30 }, // zoom into 2 chambers & baffle
  { t: L[4], s: 1.58, fx: tankChamber1[0] + 30, fy: tankChamber1[1] }, // anaerobic bacteria + layers
  { t: L[5], s: 1.72, fx: tankInlet[0] + 20, fy: tankInlet[1] + 15 }, // inlet splash problem
  { t: L[6], s: 1.78, fx: tankInlet[0] + 25, fy: tankInlet[1] + 15 }, // inlet Tee closeup
  { t: L[7], s: 1.52, fx: tankMid[0] - 20, fy: tankMid[1] - 55 }, // methane gas under top
  { t: L[8], s: 1.45, fx: tankMid[0] - 40, fy: tankMid[1] - 95 }, // vent pipe rising above ground
  { t: L[9], s: 1.72, fx: tankOutlet[0] - 20, fy: tankOutlet[1] - 10 }, // outlet side risk
  { t: L[10], s: 1.78, fx: tankOutlet[0], fy: tankOutlet[1] }, // outlet Tee 8cm lower
  { t: L[11], s: 1.45, fx: soakMid[0] - 30, fy: soakMid[1] - 40 }, // soakaway trench
  { t: L[12], s: 1.32, fx: tankMid[0] + 20, fy: tankMid[1] - 55 }, // top slab + 2 manholes
  { t: L[13], s: 0.86, fx: 220, fy: 880 }, // pull back to full working system + clean well
  { t: 99, s: 0.86, fx: 220, fy: 880 },
];
export const cameraAt = (t: number) => {
  let i = 0;
  while (i < CAM.length - 2 && t > CAM[i + 1].t) i++;
  const a = CAM[i];
  const b = CAM[i + 1];
  const k = interpolate(t, [a.t, b.t], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return { s: lerp(a.s, b.s, k), fx: lerp(a.fx, b.fx, k), fy: lerp(a.fy, b.fy, k) };
};
export const camTransform = (c: { s: number; fx: number; fy: number }) =>
  `translate(540px, 960px) scale(${c.s.toFixed(4)}) translate(${(-c.fx).toFixed(2)}px, ${(-c.fy).toFixed(2)}px)`;
export const toScreen = (c: { s: number; fx: number; fy: number }, p: [number, number]): [number, number] => [
  540 + (p[0] - c.fx) * c.s,
  960 + (p[1] - c.fy) * c.s,
];

// ---------- drawing primitives ----------
const pts = (ps: [number, number][]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const Poly: React.FC<{ p: [number, number][]; fill: string; sw?: number; op?: number }> = ({
  p,
  fill,
  sw = 2.2,
  op = 1,
}) => (
  <polygon
    points={pts(p)}
    fill={fill}
    stroke={sw > 0 ? INK : "none"}
    strokeWidth={sw}
    strokeLinejoin="round"
    opacity={op}
  />
);

type BoxCols = { top: string; left: string; right: string };
const Box: React.FC<{
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
  c: BoxCols;
  sw?: number;
  op?: number;
}> = ({ x0, x1, y0, y1, z0, z1, c, sw = 2.2, op = 1 }) => (
  <g opacity={op}>
    <Poly p={[P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)]} fill={c.left} sw={sw} />
    <Poly p={[P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)]} fill={c.right} sw={sw} />
    <Poly p={[P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)]} fill={c.top} sw={sw} />
  </g>
);

// Rectangle directly on the y = YM cut plane
const cutRect = (x0: number, x1: number, z0: number, z1: number): [number, number][] => [
  P(x0, YM, z1),
  P(x1, YM, z1),
  P(x1, YM, z0),
  P(x0, YM, z0),
];

// ---------- background context ----------
const Tree: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 2.3 }) => {
  const [bx, by] = P(x, y, 0);
  const [tx, ty] = P(x, y, h);
  return (
    <g>
      <ellipse cx={bx} cy={by} rx={34} ry={13} fill="#C9D1C0" opacity={0.7} />
      <line x1={bx} y1={by} x2={tx} y2={ty} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <line x1={bx} y1={by} x2={tx} y2={ty} stroke={C.trunk} strokeWidth={5} strokeLinecap="round" />
      <circle cx={tx} cy={ty - 52} r={66} fill={C.tree} stroke={INK} strokeWidth={2.2} />
      <circle cx={tx - 34} cy={ty - 28} r={42} fill={C.tree} stroke={INK} strokeWidth={2.2} />
      <circle cx={tx + 36} cy={ty - 32} r={40} fill={C.tree} stroke={INK} strokeWidth={2.2} />
      <circle cx={tx} cy={ty - 52} r={64} fill={C.tree} />
    </g>
  );
};

const HouseWithBathroom: React.FC = () => {
  const x0 = -3.8,
    x1 = 0.2,
    y0 = 3.6,
    y1 = 8.4,
    h = 2.9,
    rh = 1.35;
  const ridge0 = P((x0 + x1) / 2, y0, h + rh);
  const ridge1 = P((x0 + x1) / 2, y1, h + rh);
  return (
    <g>
      <Poly p={[P(x0, y1, h), P(x1, y1, h), P(x1, y1, 0), P(x0, y1, 0)]} fill={C.house} />
      <Poly p={[P(x1, y0, h), P(x1, y1, h), P(x1, y1, 0), P(x1, y0, 0)]} fill={C.houseShade} />
      <Poly p={[P(x0, y1, h), P(x1, y1, h), ridge1]} fill={C.house} />
      <Poly p={[P(x1, y0, h), P(x1, y1, h), ridge1, ridge0]} fill={C.roof} />
      <Poly p={[P(x0, y0, h), P(x0, y1, h), ridge1, ridge0]} fill="#D5D7D3" />
      <Poly p={[P(x1, y0 + 0.8, 1.9), P(x1, y0 + 2.0, 1.9), P(x1, y0 + 2.0, 0.9), P(x1, y0 + 0.8, 0.9)]} fill="#F1F3F0" sw={1.8} />
      <Poly p={[P(x1, y0 + 2.8, 1.9), P(x1, y0 + 3.7, 1.9), P(x1, y0 + 3.7, 0), P(x1, y0 + 2.8, 0)]} fill="#BFC2BD" sw={1.8} />
      {/* bathroom plumbing port at front corner of house */}
      <circle cx={P(x1, 8.2, 0.18)[0]} cy={P(x1, 8.2, 0.18)[1]} r={10} fill={C.charcoal} stroke={INK} strokeWidth={2} />
    </g>
  );
};

const CleanWaterWell: React.FC<{ polluted: number; safe: number }> = ({ polluted, safe }) => {
  const wx = -7.8;
  const wy = 9.0;
  const top = P(wx, wy, 1.05);
  const base = P(wx, wy, 0.05);
  const waterCol = polluted > 0.15 ? C.red : C.water;
  return (
    <g>
      <ellipse cx={base[0]} cy={base[1]} rx={42} ry={24} fill={C.concreteSide} stroke={INK} strokeWidth={2.2} />
      <rect x={base[0] - 42} y={top[1]} width={84} height={base[1] - top[1]} fill={C.concreteFront} stroke={INK} strokeWidth={2.2} />
      <ellipse cx={top[0]} cy={top[1]} rx={42} ry={24} fill={C.concreteTop} stroke={INK} strokeWidth={2.2} />
      <ellipse cx={top[0]} cy={top[1] + 2} rx={30} ry={16} fill={waterCol} stroke={INK} strokeWidth={1.8} />
      <line x1={top[0] - 32} y1={top[1]} x2={top[0] - 32} y2={top[1] - 70} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={top[0] + 32} y1={top[1]} x2={top[0] + 32} y2={top[1] - 70} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <polygon
        points={`${top[0] - 48},${top[1] - 64} ${top[0]},${top[1] - 102} ${top[0] + 48},${top[1] - 64}`}
        fill={C.roof}
        stroke={INK}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {safe > 0.5 ? (
        <ellipse cx={top[0]} cy={top[1] + 2} rx={22} ry={10} fill="none" stroke="#FFFFFF" strokeWidth={2.5} opacity={0.75} />
      ) : null}
    </g>
  );
};

const Fence: React.FC = () => {
  const xStart = 3.0;
  const xEnd = 17.0;
  const y = 3.2;
  const xs = Array.from({ length: 11 }, (_, i) => lerp(xStart, xEnd, i / 10));
  return (
    <g>
      {[0.45, 0.95].map((z) => (
        <polyline key={z} points={pts([P(xStart, y, z), P(xEnd, y, z)])} fill="none" stroke={INK} strokeWidth={2.2} />
      ))}
      {xs.map((x) => {
        const [a, b] = [P(x, y, 0), P(x, y, 1.15)];
        return (
          <g key={x}>
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth={8.5} strokeLinecap="round" />
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.fence} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

const OdorWaves: React.FC<{ p0: [number, number]; h: number; t: number; color: string; vis: number; n?: number }> = ({
  p0,
  h,
  t,
  color,
  vis,
  n = 3,
}) => {
  if (vis < 0.02) return null;
  return (
    <g opacity={vis}>
      {Array.from({ length: n }).map((_, i) => {
        const ox = (i - (n - 1) / 2) * 40;
        const ph = t * 3.2 + i * 1.7;
        const d = Array.from({ length: 14 })
          .map((__, j) => {
            const k = j / 13;
            const px = p0[0] + ox + Math.sin(k * 6 + ph) * 11 * (0.4 + k);
            const py = p0[1] - k * h - ((t * 55 + i * 35) % 28);
            return `${j === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`;
          })
          .join(" ");
        return <path key={i} d={d} fill="none" stroke={color} strokeWidth={5.5} strokeLinecap="round" strokeDasharray="3 14" />;
      })}
    </g>
  );
};

// ---------- main world ----------
export const World: React.FC<{ s: WorldState }> = ({ s }) => {
  const t = s.t;
  const zf = -DEPTH * s.digRaw;
  const tankActive = s.tankShell > 0.02;
  const tankDepth = tankActive ? -DEPTH : zf;

  // Inner chamber coordinates (on cut plane y = YM)
  const inX0 = TX0 + WALL;
  const inX1 = TX1 - WALL;
  const inZ0 = -DEPTH + WALL;
  const inY0 = TY0 + WALL;

  // Water / liquid level (matches Outlet Tee invert)
  const liqZTop = lerp(inZ0 + 0.1, -1.55, s.liquid);
  const sludgeH1 = 0.72 * s.sludge;
  const sludgeH2 = 0.32 * s.sludge;
  const scumH = 0.22 * s.scum;

  // Inlet & Outlet pipe heights (Outlet is 8 cm lower -> ~0.22 world units lower!)
  const inPipeZ = -1.25;
  const outPipeZ = -1.48;
  const pipeStart = P(0.2, 8.2, 0.18);
  const pipeEntry = P(TX0, YM, inPipeZ);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <pattern id="soilDots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="5" r="1.6" fill="#8F8577" />
          <circle cx="15" cy="12" r="1.3" fill="#8F8577" />
          <circle cx="8" cy="18" r="1.1" fill="#8F8577" />
        </pattern>
      </defs>

      {/* ---- 1. Continuous Ground (Full Bleed — covers entire viewport at all zoom levels) ---- */}
      <Poly p={[P(XMIN, YM, 0), P(XMAX, YM, 0), P(XMAX, YM, -T), P(XMIN, YM, -T)]} fill={C.soilL} sw={2.4} />
      <polygon points={pts([P(XMIN, YM, 0), P(XMAX, YM, 0), P(XMAX, YM, -T), P(XMIN, YM, -T)])} fill="url(#soilDots)" />
      <Poly p={[P(XMIN, YM, 0), P(XMAX, YM, 0), P(XMAX, YM, -0.32), P(XMIN, YM, -0.32)]} fill={C.groundEdge} sw={1.6} />
      <Poly p={[P(XMAX, YMIN, 0), P(XMAX, YM, 0), P(XMAX, YM, -T), P(XMAX, YMIN, -T)]} fill={C.soilR} sw={2.4} />
      <Poly p={[P(XMIN, YMIN, 0), P(XMAX, YMIN, 0), P(XMAX, YM, 0), P(XMIN, YM, 0)]} fill={C.ground} sw={2.4} />

      {/* Subtle grass ticks */}
      {Array.from({ length: 48 }).map((_, i) => {
        const gx = lerp(-14, 22, rnd(i * 2.3));
        const gy = lerp(-8, 11, rnd(i * 4.1));
        if (gx > TX0 - 1 && gx < SX1 + 1 && gy > TY0 - 1) return null;
        if (gx > -4.2 && gx < 0.8 && gy > 3.2) return null;
        const [a, b] = [P(gx, gy, 0), P(gx, gy, 0.3)];
        return <line key={i} x1={a[0]} y1={a[1]} x2={b[0] + 4} y2={b[1]} stroke="#AEB9A4" strokeWidth={2.2} strokeLinecap="round" />;
      })}

      {/* ---- 2. Scenery Behind Pit (far -> near) ---- */}
      <Tree x={15.0} y={1.5} h={2.2} />
      <Fence />
      <Tree x={10.8} y={5.0} h={2.4} />
      <HouseWithBathroom />
      <CleanWaterWell polluted={s.seepage} safe={s.tankShell} />

      {/* >= 10 meter safe distance ruler between Clean Well and Septic Tank */}
      {s.wellDist > 0.02 ? (
        <g opacity={s.wellDist}>
          <line
            x1={P(-7.8, 9.0, 0.3)[0]}
            y1={P(-7.8, 9.0, 0.3)[1]}
            x2={P(TX0, 9.0, 0.3)[0]}
            y2={P(TX0, 9.0, 0.3)[1]}
            stroke={C.greenPipe}
            strokeWidth={5}
            strokeDasharray="14 10"
            strokeLinecap="round"
          />
          <circle cx={P(-7.8, 9.0, 0.3)[0]} cy={P(-7.8, 9.0, 0.3)[1]} r={8.5} fill={C.greenPipe} stroke={INK} strokeWidth={2} />
          <circle cx={P(TX0, 9.0, 0.3)[0]} cy={P(TX0, 9.0, 0.3)[1]} r={8.5} fill={C.greenPipe} stroke={INK} strokeWidth={2} />
        </g>
      ) : null}

      {/* ---- 3. Subsurface Seepage Contamination Plume (Beat 2: strictly underground in cut soil!) ---- */}
      {s.seepage > 0.02 ? (
        <g opacity={s.seepage * 0.9}>
          <path
            d={`M${P(TX0, YM, -3.5)[0]},${P(TX0, YM, -3.5)[1]} Q${P(-3.0, 11.2, -3.2)[0]},${P(-3.0, 11.2, -3.2)[1]} ${P(-7.8, 9.0, -1.6)[0]},${P(-7.8, 9.0, -1.6)[1]}`}
            fill="none"
            stroke={C.red}
            strokeWidth={13}
            strokeLinecap="round"
            strokeDasharray="12 16"
            strokeDashoffset={-t * 70}
          />
          {/* seepage shaft reaching clean well */}
          <line
            x1={P(-7.8, 9.0, -1.6)[0]}
            y1={P(-7.8, 9.0, -1.6)[1]}
            x2={P(-7.8, 9.0, 0.8)[0]}
            y2={P(-7.8, 9.0, 0.8)[1]}
            stroke={C.red}
            strokeWidth={8}
            strokeDasharray="8 10"
            strokeDashoffset={t * 50}
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {/* ---- 4. Inlet House Pipe (from House Bathroom to Tank Entry) ---- */}
      {s.rawPipe > 0.02 ? (
        <g>
          <line
            x1={pipeStart[0]}
            y1={pipeStart[1]}
            x2={lerp(pipeStart[0], pipeEntry[0], s.rawPipe)}
            y2={lerp(pipeStart[1], pipeEntry[1], s.rawPipe)}
            stroke={INK}
            strokeWidth={18}
            strokeLinecap="round"
          />
          <line
            x1={pipeStart[0]}
            y1={pipeStart[1]}
            x2={lerp(pipeStart[0], pipeEntry[0], s.rawPipe)}
            y2={lerp(pipeStart[1], pipeEntry[1], s.rawPipe)}
            stroke={C.pvc}
            strokeWidth={12}
            strokeLinecap="round"
          />
          {(s.rawFlow > 0.02 || s.liquid > 0.2) ? (
            <line
              x1={pipeStart[0]}
              y1={pipeStart[1]}
              x2={pipeEntry[0]}
              y2={pipeEntry[1]}
              stroke={s.rawFlow > 0.2 ? C.red : C.water}
              strokeWidth={5}
              strokeDasharray="10 14"
              strokeDashoffset={-t * 65}
              strokeLinecap="round"
            />
          ) : null}
        </g>
      ) : null}

      {/* ---- 5. Main Septic Pit & 2-Chamber Concrete Tank Cutaway (on y = YM) ---- */}
      {s.digRaw > 0.01 ? (
        <g>
          {/* Raw excavated cavity */}
          <Poly p={[P(TX0, TY0, 0), P(TX1, TY0, 0), P(TX1, YM, 0), P(TX0, YM, 0)]} fill={C.cavFloor} sw={0} />
          <Poly p={cutRect(TX0, TX1, tankDepth, 0)} fill={C.cavFloor} sw={0} />
          <Poly p={[P(TX0, TY0, 0), P(TX1, TY0, 0), P(TX1, TY0, tankDepth), P(TX0, TY0, tankDepth)]} fill={C.cavBack} sw={2} />
          <Poly p={[P(TX0, TY0, 0), P(TX0, YM, 0), P(TX0, YM, tankDepth), P(TX0, TY0, tankDepth)]} fill={C.cavSide} sw={2} />
          <Poly p={[P(TX0, TY0, tankDepth), P(TX1, TY0, tankDepth), P(TX1, YM, tankDepth), P(TX0, YM, tankDepth)]} fill={C.cavFloor} sw={2} />

          {/* Raw unlined waste puddle (Beats 1-2 before concrete tank is built) */}
          {s.rawFlow > 0.02 ? (
            <Box
              x0={TX0 + 0.15}
              x1={TX1 - 0.15}
              y0={TY0 + 0.15}
              y1={YM}
              z0={tankDepth}
              z1={tankDepth + 1.15 * s.rawFlow}
              c={{ top: "#9D7B5A", left: "#7B5D41", right: "#6A5038" }}
              sw={2}
              op={s.rawFlow}
            />
          ) : null}

          {/* Concrete Tank Back/Side/Floor Shell (Beat 3+) */}
          {tankActive ? (
            <g opacity={s.tankShell}>
              {/* Interior concrete back wall, side walls, and floor */}
              <Poly p={[P(inX0, inY0, -0.35), P(inX1, inY0, -0.35), P(inX1, inY0, inZ0), P(inX0, inY0, inZ0)]} fill={C.concreteSide} sw={2} />
              <Poly p={[P(inX0, inY0, -0.35), P(inX0, YM, -0.35), P(inX0, YM, inZ0), P(inX0, inY0, inZ0)]} fill={C.concreteFront} sw={2} />
              <Poly p={[P(inX1, inY0, -0.35), P(inX1, YM, -0.35), P(inX1, YM, inZ0), P(inX1, inY0, inZ0)]} fill={C.concreteDark} sw={2} />
              <Poly p={[P(inX0, inY0, inZ0), P(inX1, inY0, inZ0), P(inX1, YM, inZ0), P(inX0, YM, inZ0)]} fill={C.concreteDark} sw={2} />

              {/* Interior Baffle Wall (3D back portion y: inY0..YM, drawn BEFORE liquid cut section so flush!) */}
              {s.baffle > 0.02 ? (
                <g opacity={s.baffle}>
                  {/* Upper baffle back face */}
                  <Poly
                    p={[P(BAFFLE_X0, inY0, -0.35), P(BAFFLE_X0, YM, -0.35), P(BAFFLE_X0, YM, -2.05), P(BAFFLE_X0, inY0, -2.05)]}
                    fill={C.concreteSide}
                    sw={1.8}
                  />
                  {/* Slot soffit */}
                  <Poly
                    p={[P(BAFFLE_X0, inY0, -2.05), P(BAFFLE_X1, inY0, -2.05), P(BAFFLE_X1, YM, -2.05), P(BAFFLE_X0, YM, -2.05)]}
                    fill={C.concreteDark}
                    sw={1.8}
                  />
                  {/* Lower baffle back face & slot sill */}
                  <Poly
                    p={[P(BAFFLE_X0, inY0, -2.65), P(BAFFLE_X1, inY0, -2.65), P(BAFFLE_X1, YM, -2.65), P(BAFFLE_X0, YM, -2.65)]}
                    fill={C.concreteTop}
                    sw={1.8}
                  />
                  <Poly
                    p={[P(BAFFLE_X0, inY0, -2.65), P(BAFFLE_X0, YM, -2.65), P(BAFFLE_X0, YM, inZ0), P(BAFFLE_X0, inY0, inZ0)]}
                    fill={C.concreteSide}
                    sw={1.8}
                  />
                </g>
              ) : null}

              {/* Liquid Layer (Chamber 1 & 2) */}
              {s.liquid > 0.02 ? (
                <g opacity={0.88}>
                  <Poly p={[P(inX0, inY0, liqZTop), P(BAFFLE_X0, inY0, liqZTop), P(BAFFLE_X0, YM, liqZTop), P(inX0, YM, liqZTop)]} fill={C.waterTop} sw={1.4} />
                  <Poly p={[P(BAFFLE_X1, inY0, liqZTop), P(inX1, inY0, liqZTop), P(inX1, YM, liqZTop), P(BAFFLE_X1, YM, liqZTop)]} fill={C.waterTop} sw={1.4} />
                  <Poly p={cutRect(inX0, BAFFLE_X0, inZ0, liqZTop)} fill={C.water} sw={0} />
                  <Poly p={cutRect(BAFFLE_X1, inX1, inZ0, liqZTop)} fill={C.water} sw={0} />
                  {/* Flow through baffle slot */}
                  {s.baffle > 0.5 && s.liquid > 0.6 ? (
                    <line
                      x1={P(BAFFLE_X0 - 0.35, YM, -2.35)[0]}
                      y1={P(BAFFLE_X0 - 0.35, YM, -2.35)[1]}
                      x2={P(BAFFLE_X1 + 0.45, YM, -2.35)[0]}
                      y2={P(BAFFLE_X1 + 0.45, YM, -2.35)[1]}
                      stroke="#FFFFFF"
                      strokeWidth={4.5}
                      strokeDasharray="8 10"
                      strokeDashoffset={-t * 50}
                      strokeLinecap="round"
                    />
                  ) : null}
                </g>
              ) : null}

              {/* Sludge Layer at bottom */}
              {s.sludge > 0.02 ? (
                <g>
                  <Poly p={cutRect(inX0, BAFFLE_X0, inZ0, inZ0 + sludgeH1)} fill={C.sludge} sw={1.8} />
                  <Poly p={cutRect(BAFFLE_X1, inX1, inZ0, inZ0 + sludgeH2)} fill={C.sludge} sw={1.8} />
                </g>
              ) : null}

              {/* Scum Crust on top of liquid */}
              {s.scum > 0.02 ? (
                <g>
                  <Poly p={[P(inX0, inY0, liqZTop + scumH), P(BAFFLE_X0, inY0, liqZTop + scumH), P(BAFFLE_X0, YM, liqZTop + scumH), P(inX0, YM, liqZTop + scumH)]} fill={C.scumTop} sw={1.4} />
                  <Poly p={cutRect(inX0, BAFFLE_X0, liqZTop - 0.02, liqZTop + scumH)} fill={C.scum} sw={1.8} />
                  <Poly p={cutRect(BAFFLE_X1, inX1, liqZTop - 0.02, liqZTop + scumH * 0.45)} fill={C.scum} sw={1.6} />
                </g>
              ) : null}

              {/* Flush Baffle Wall Cut-Plane Faces (on y = YM) */}
              {s.baffle > 0.02 ? (
                <g opacity={s.baffle}>
                  <Poly p={cutRect(BAFFLE_X0, BAFFLE_X1, -2.05, lerp(-2.05, -0.35, s.baffle))} fill={C.concreteFront} sw={2.2} />
                  <Poly p={cutRect(BAFFLE_X0, BAFFLE_X1, inZ0, lerp(inZ0, -2.65, s.baffle))} fill={C.concreteFront} sw={2.2} />
                </g>
              ) : null}

              {/* Anaerobic Bacteria (yellow active capsules in Chamber 1) */}
              {s.bacteria > 0.02 ? (
                <g opacity={s.bacteria}>
                  {Array.from({ length: 12 }).map((_, i) => {
                    const bx = lerp(inX0 + 0.45, BAFFLE_X0 - 0.45, rnd(i * 3.1 + 1));
                    const bz = lerp(inZ0 + 0.25, inZ0 + 1.35, rnd(i * 5.7 + 2));
                    const [px, py] = P(bx, YM, bz);
                    const jx = Math.sin(t * 2.8 + i * 1.7) * 7;
                    const jy = Math.cos(t * 2.2 + i * 2.1) * 5;
                    const rot = Math.sin(t * 1.5 + i) * 45 + i * 20;
                    return (
                      <rect
                        key={i}
                        x={px + jx - 10}
                        y={py + jy - 4.5}
                        width={20}
                        height={9}
                        rx={4.5}
                        fill={C.yellow}
                        stroke={INK}
                        strokeWidth={1.8}
                        transform={`rotate(${rot.toFixed(0)} ${(px + jx).toFixed(1)} ${(py + jy).toFixed(1)})`}
                      />
                    );
                  })}
                </g>
              ) : null}

              {/* Cutaway concrete wall cross-section rim (Left wall, Floor, Right wall) */}
              <Poly p={cutRect(TX0, inX0, -DEPTH, -0.24)} fill={C.concreteFront} sw={2.2} />
              <Poly p={cutRect(TX0, TX1, -DEPTH, inZ0)} fill={C.concreteFront} sw={2.2} />
              <Poly p={cutRect(inX1, TX1, -DEPTH, -0.24)} fill={C.concreteFront} sw={2.2} />

              {/* Splash problem at inlet before Tee is added (Beat 6) */}
              {s.splashProblem > 0.02 ? (
                <g opacity={s.splashProblem}>
                  {[0, 1, 2, 3].map((i) => {
                    const [sx, sy] = P(inX0 + 0.45 + i * 0.25, YM, liqZTop + 0.35 + Math.abs(Math.sin(t * 5 + i)) * 0.35);
                    return <circle key={i} cx={sx} cy={sy} r={6.5} fill={C.red} stroke={INK} strokeWidth={1.6} />;
                  })}
                  <OdorWaves p0={P(inX0 + 0.1, YM, inPipeZ + 0.2)} h={140} t={t} color={C.red} vis={s.splashProblem} n={2} />
                </g>
              ) : null}

              {/* Inlet Sanitary Tee (Beat 7+) — dip tube plunges below scum! */}
              {s.inletTee > 0.02 ? (
                <g opacity={s.inletTee}>
                  <Poly p={cutRect(TX0 - 0.04, inX0 + 0.62, inPipeZ - 0.13, inPipeZ + 0.13)} fill={C.pvc} sw={2.2} />
                  <Poly
                    p={cutRect(inX0 + 0.36, inX0 + 0.64, lerp(inPipeZ - 0.13, -2.35, s.inletTee), inPipeZ + 0.32)}
                    fill={s.inletTee < 0.99 ? C.pvcHighlight : C.pvc}
                    sw={2.2}
                  />
                  <Poly p={cutRect(TX0 - 0.05, TX0 + 0.07, inPipeZ - 0.20, inPipeZ + 0.20)} fill={C.charcoal} sw={2} />
                </g>
              ) : null}

              {/* Methane Gas Buildup Arrows (Beats 8-9, fade out once sealed top slab & vent settle) */}
              {s.gasBuild > 0.02 ? (
                <g opacity={s.gasBuild * (s.ventPipe > 0.5 ? 0.28 : 0.95)}>
                  {[0, 1, 2].map((i) => {
                    const gx = lerp(inX0 + 0.85, BAFFLE_X0 - 0.65, i / 2);
                    const [ax, ay] = P(gx, YM, -0.78 - ((t * 0.4 + i * 0.2) % 0.35));
                    return (
                      <g key={i} transform={`translate(${ax},${ay})`}>
                        <path d="M0,16 v-24 m-7,7 l7,-7 l7,7" fill="none" stroke={C.red} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                    );
                  })}
                </g>
              ) : null}

              {/* Outlet Risk (Beat 10) */}
              {s.outletRisk > 0.02 ? (
                <g opacity={s.outletRisk}>
                  <circle cx={P(inX1 - 0.3, YM, liqZTop)[0]} cy={P(inX1 - 0.3, YM, liqZTop)[1]} r={10} fill={C.red} stroke={INK} strokeWidth={2} />
                </g>
              ) : null}

              {/* Outlet Sanitary Tee (Beat 11+) — 8 cm lower than Inlet Tee! */}
              {s.outletTee > 0.02 ? (
                <g opacity={s.outletTee}>
                  <Poly p={cutRect(inX1 - 0.62, TX1 + 0.04, outPipeZ - 0.13, outPipeZ + 0.13)} fill={C.pvc} sw={2.2} />
                  <Poly
                    p={cutRect(inX1 - 0.64, inX1 - 0.36, lerp(outPipeZ - 0.13, -2.55, s.outletTee), outPipeZ + 0.32)}
                    fill={s.outletTee < 0.99 ? C.pvcHighlight : C.pvc}
                    sw={2.2}
                  />
                  <Poly p={cutRect(TX1 - 0.07, TX1 + 0.05, outPipeZ - 0.20, outPipeZ + 0.20)} fill={C.charcoal} sw={2} />
                </g>
              ) : null}

              {/* Top Concrete Slab + 2 Circular Manholes (Beat 13+) */}
              {s.topSlab > 0.02 ? (
                <Box
                  x0={TX0 - 0.04}
                  x1={TX1 + 0.04}
                  y0={TY0 - 0.04}
                  y1={YM}
                  z0={-0.36}
                  z1={0.02}
                  c={{ top: C.concreteTop, left: C.concreteFront, right: C.concreteDark }}
                  sw={2.2}
                  op={s.topSlab}
                />
              ) : null}

              {s.manholes > 0.02 ? (
                <g opacity={s.manholes}>
                  {[4.2, 7.3].map((mx) => {
                    const [cx, cy] = P(mx, (TY0 + YM) / 2, 0.22);
                    return (
                      <g key={mx}>
                        <ellipse cx={cx} cy={cy + 8} rx={27} ry={14} fill={C.concreteSide} stroke={INK} strokeWidth={2.2} />
                        <ellipse cx={cx} cy={cy} rx={27} ry={14} fill={C.charcoal} stroke={INK} strokeWidth={2.2} />
                        <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} stroke="#E4E7EC" strokeWidth={3} strokeLinecap="round" />
                      </g>
                    );
                  })}
                </g>
              ) : null}

              {/* Copper Vent Pipe with base collar + U-bend + safe exhaust (Beat 9+) */}
              {s.ventPipe > 0.02 ? (
                <g opacity={s.ventPipe}>
                  <polyline
                    points={pts([
                      P(TX0 + 0.65, TY0 + 0.55, 0.02),
                      P(TX0 + 0.65, TY0 + 0.55, lerp(0.02, 1.55, s.ventPipe)),
                      P(TX0 + 1.15, TY0 + 0.55, lerp(0.02, 1.72, s.ventPipe)),
                      P(TX0 + 1.38, TY0 + 0.55, lerp(0.02, 1.45, s.ventPipe)),
                    ])}
                    fill="none"
                    stroke={INK}
                    strokeWidth={14}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points={pts([
                      P(TX0 + 0.65, TY0 + 0.55, 0.02),
                      P(TX0 + 0.65, TY0 + 0.55, lerp(0.02, 1.55, s.ventPipe)),
                      P(TX0 + 1.15, TY0 + 0.55, lerp(0.02, 1.72, s.ventPipe)),
                      P(TX0 + 1.38, TY0 + 0.55, lerp(0.02, 1.45, s.ventPipe)),
                    ])}
                    fill="none"
                    stroke={C.copper}
                    strokeWidth={9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <ellipse cx={P(TX0 + 0.65, TY0 + 0.55, 0.02)[0]} cy={P(TX0 + 0.65, TY0 + 0.55, 0.02)[1]} rx={11} ry={6} fill={C.charcoal} stroke={INK} strokeWidth={1.8} />
                  {s.ventPipe > 0.9 ? (
                    <OdorWaves p0={P(TX0 + 1.45, TY0 + 0.55, 1.80)} h={95} t={t} color={C.greenPipe} vis={0.9} n={1} />
                  ) : null}
                </g>
              ) : null}

              {/* Outer cut frame outline */}
              <polyline
                points={pts([P(TX0, YM, 0), P(TX0, YM, -DEPTH), P(TX1, YM, -DEPTH), P(TX1, YM, 0)])}
                fill="none"
                stroke={INK}
                strokeWidth={3}
                strokeLinejoin="round"
              />
            </g>
          ) : null}
        </g>
      ) : null}

      {/* ---- 6. Soakaway Trench / Bidang Resapan (Solid 3D Boxes in Pit, Beat 12+) ---- */}
      {s.soakDig > 0.02 ? (
        <g opacity={s.soakDig}>
          {/* Trench cavity */}
          <Poly p={[P(SX0, SY0, 0), P(SX1, SY0, 0), P(SX1, YM, 0), P(SX0, YM, 0)]} fill={C.cavFloor} sw={0} />
          <Poly p={cutRect(SX0, SX1, -SDEPTH, 0)} fill={C.cavFloor} sw={0} />
          <Poly p={[P(SX0, SY0, 0), P(SX1, SY0, 0), P(SX1, SY0, -SDEPTH), P(SX0, SY0, -SDEPTH)]} fill={C.cavBack} sw={2} />
          <Poly p={[P(SX0, SY0, 0), P(SX0, YM, 0), P(SX0, YM, -SDEPTH), P(SX0, SY0, -SDEPTH)]} fill={C.cavSide} sw={2} />
          <Poly p={[P(SX0, SY0, -SDEPTH), P(SX1, SY0, -SDEPTH), P(SX1, YM, -SDEPTH), P(SX0, YM, -SDEPTH)]} fill={C.cavFloor} sw={2} />

          {/* Crushed Gravel Bed (3D box in trench) */}
          {s.soakGravel > 0.02 ? (
            <g>
              <Box
                x0={SX0 + 0.08}
                x1={SX1 - 0.08}
                y0={SY0 + 0.08}
                y1={YM}
                z0={-SDEPTH}
                z1={lerp(-SDEPTH, -1.30, s.soakGravel)}
                c={{ top: C.gravelTop, left: C.gravel, right: C.gravelDark }}
                sw={2}
              />
              {Array.from({ length: 16 }).map((_, i) => {
                const gx = lerp(SX0 + 0.35, SX1 - 0.35, rnd(i * 1.9 + 2));
                const gz = lerp(-SDEPTH + 0.25, -1.55, rnd(i * 3.7 + 1));
                const [px, py] = P(gx, YM, gz);
                return <circle key={i} cx={px} cy={py} r={5 + rnd(i) * 3} fill={i % 2 ? C.gravelDark : "#D2D4D0"} stroke={INK} strokeWidth={1.2} />;
              })}
            </g>
          ) : null}

          {/* Ijuk / Geotextile Mat (3D box) */}
          {s.soakIjuk > 0.02 ? (
            <Box
              x0={SX0 + 0.08}
              x1={SX1 - 0.08}
              y0={SY0 + 0.08}
              y1={YM}
              z0={-1.26}
              z1={-0.96}
              c={{ top: C.ijukTop, left: C.ijuk, right: C.charcoal }}
              sw={2}
              op={s.soakIjuk}
            />
          ) : null}

          {/* Upper Sand Filter Layer (3D box) */}
          {s.soakSand > 0.02 ? (
            <Box
              x0={SX0 + 0.08}
              x1={SX1 - 0.08}
              y0={SY0 + 0.08}
              y1={YM}
              z0={-0.96}
              z1={-0.38}
              c={{ top: C.sandTop, left: C.sand, right: "#CBB48E" }}
              sw={2}
              op={s.soakSand}
            />
          ) : null}

          {/* Perforated Green PVC Pipe from Outlet (drawn over gravel/trench cut face) */}
          {s.soakPipe > 0.02 ? (
            <g>
              <Poly p={cutRect(TX1, lerp(TX1, SX1 - 0.3, s.soakPipe), outPipeZ - 0.14, outPipeZ + 0.14)} fill={C.greenPipe} sw={2.2} />
              {Array.from({ length: 7 }).map((_, i) => {
                const px = lerp(SX0 + 0.45, SX1 - 0.55, i / 6);
                if (px > lerp(TX1, SX1 - 0.3, s.soakPipe)) return null;
                const [dx, dy] = P(px, YM, outPipeZ);
                return (
                  <g key={i}>
                    <circle cx={dx} cy={dy + 4} r={3} fill={INK} />
                    <line
                      x1={dx}
                      y1={dy + 8}
                      x2={dx}
                      y2={dy + 34}
                      stroke={C.water}
                      strokeWidth={3}
                      strokeDasharray="4 6"
                      strokeDashoffset={-t * 35}
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </g>
          ) : null}

          {/* Trench cut frame outline */}
          <polyline
            points={pts([P(SX0, YM, 0), P(SX0, YM, -SDEPTH), P(SX1, YM, -SDEPTH), P(SX1, YM, 0)])}
            fill="none"
            stroke={INK}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
        </g>
      ) : null}

      {/* ---- 7. Odor Waves on Unlined Pit (Beat 2) ---- */}
      <OdorWaves p0={P((TX0 + TX1) / 2, YM - 1.2, -0.6)} h={230} t={t} color={C.red} vis={s.odor1} n={3} />
    </svg>
  );
};

// Anchor points (unzoomed screen coords) for PartTag placement
export const ANCHOR = {
  well: P(-7.8, 9.0, 1.1),
  wellDistMid: P(-2.9, 9.0, 0.4),
  housePipe: P(1.0, 10.0, -0.4),
  chamber1: P(4.2, YM, -2.2),
  baffle: P(6.23, YM, -2.2),
  chamber2: P(7.3, YM, -2.2),
  inletTee: P(2.8, YM, -1.5),
  outletTee: P(7.9, YM, -1.6),
  ventPipe: P(3.15, TY0 + 0.55, 1.55),
  manholes: P(5.8, (TY0 + YM) / 2, 0.25),
  soakaway: P(12.0, YM, -1.4),
};
