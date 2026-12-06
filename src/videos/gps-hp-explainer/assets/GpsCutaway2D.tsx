import React from "react";
import { KITABEDAH_PALETTE } from "../../../kits/explainer/palette";

const INK = KITABEDAH_PALETTE.ink; // #16171B
const RED = KITABEDAH_PALETTE.red; // #E5484D
const BLUE = KITABEDAH_PALETTE.blue; // #3E63DD
const GREEN = KITABEDAH_PALETTE.green; // #30A46C
const YELLOW = KITABEDAH_PALETTE.yellow; // #FFD93B

// ---------------------------------------------------------------------------
// Isometric projection helper (30 deg standard technical isometric)
// Right = +X, Back-Up-Left = +Y, Up = +Z
// ---------------------------------------------------------------------------
const COS30 = 0.8660254;
const SIN30 = 0.5;

function iso(x: number, y: number, z: number, ox = 540, oy = 540, scale = 1): [number, number] {
  const sx = ox + (x - y) * COS30 * scale;
  const sy = oy + (x + y) * SIN30 * scale - z * scale;
  return [Number(sx.toFixed(1)), Number(sy.toFixed(1))];
}

function pts(coords: Array<[number, number]>): string {
  return coords.map(([x, y]) => `${x},${y}`).join(" ");
}

function isoBoxFaces(
  x0: number,
  y0: number,
  z0: number,
  dx: number,
  dy: number,
  dz: number,
  ox: number,
  oy: number,
  s: number
) {
  const p000 = iso(x0, y0, z0, ox, oy, s);
  const p100 = iso(x0 + dx, y0, z0, ox, oy, s);
  const p110 = iso(x0 + dx, y0 + dy, z0, ox, oy, s);
  const p010 = iso(x0, y0 + dy, z0, ox, oy, s);
  const p001 = iso(x0, y0, z0 + dz, ox, oy, s);
  const p101 = iso(x0 + dx, y0, z0 + dz, ox, oy, s);
  const p111 = iso(x0 + dx, y0 + dy, z0 + dz, ox, oy, s);
  const p011 = iso(x0, y0 + dy, z0 + dz, ox, oy, s);

  return {
    top: pts([p001, p101, p111, p011]),
    right: pts([p100, p110, p111, p101]),
    left: pts([p010, p110, p111, p011]),
    frontLeft: pts([p000, p010, p011, p001]),
    frontRight: pts([p000, p100, p101, p001]),
    p000,
    p100,
    p110,
    p010,
    p001,
    p101,
    p111,
    p011,
  };
}

// ===========================================================================
// 1. SMARTPHONE GPS CUTAWAY (Photo-measured: H:W:T = 2.08 : 1.0 : 0.115)
//    Standing upright in clean 3/4 isometric orientation.
//    Width along X = 180, Thickness along Y = 21, Height along Z = 374
//    Front face points toward +Y (viewer-left) or +X (viewer-right).
//    Here front screen faces +Y (lower-left) & +X is side edge so screen is
//    broadly visible in classic kitabedah isometric view.
// ===========================================================================
export interface SmartphoneCutaway2DProps {
  /** 0 = assembled front glass closed, 1 = front glass peeled off revealing PCB/GNSS */
  cutawayProgress?: number;
  /** Which internal component is actively highlighted (#FFD93B) */
  activePart?: "none" | "antenna" | "gnss" | "tcxo" | "battery" | "screen";
  /** 0..1 continuous pulse for incoming RF signal & clock tick */
  signalPhase?: number;
  /** Show airplane mode icon on screen */
  airplaneMode?: boolean;
  /** Width & height of SVG viewport */
  width?: number;
  height?: number;
}

export const SmartphoneGpsCutaway2D: React.FC<SmartphoneCutaway2DProps> = ({
  cutawayProgress = 0,
  activePart = "none",
  signalPhase = 0,
  airplaneMode = true,
  width = 1080,
  height = 1080,
}) => {
  const ox = 540;
  const oy = 600;
  const s = 1.48;

  // Photo-measured ratios: W = 180, T = 22, H = 374 (2.08 : 1.0 : 0.12)
  const W = 180;
  const T = 22;
  const H = 374;
  const x0 = -W / 2;
  const y0 = -T / 2;
  const z0 = -H / 2;

  // Front glass slide-off offset along +Y (outward normal of front face)
  const peelY = cutawayProgress * 118;
  const frontOpacity = Math.max(0.08, 1 - cutawayProgress * 0.92);

  // Main aluminum chassis (Shell_Back)
  const chassis = isoBoxFaces(x0, y0, z0, W, T - 4, H, ox, oy, s);

  // Recessed interior cavity wall
  const cavity = isoBoxFaces(x0 + 8, y0 + 5, z0 + 8, W - 16, T - 9, H - 16, ox, oy, s);

  // Top LDS/Frame GPS Antenna strip (Top 8% of phone, measured from teardown)
  const antColor = activePart === "antenna" ? YELLOW : "#D9A441";
  const antenna = isoBoxFaces(x0 + 18, y0 + 7, z0 + H - 28, W - 36, 9, 14, ox, oy, s);

  // Upper Logic Board (PCB — upper 32% of phone, cleanly tucked inside cavity)
  const pcb = isoBoxFaces(x0 + 14, y0 + 6, z0 + H - 150, W - 28, 4, 114, ox, oy, s);

  // GNSS Receiver RF Shield + IC (left-upper side of PCB, right under antenna feed)
  const gnssFill = activePart === "gnss" ? YELLOW : "#2B2D33";
  const gnssChip = isoBoxFaces(x0 + 24, y0 + 10, z0 + H - 86, 44, 5, 42, ox, oy, s);

  // TCXO Crystal Oscillator Can (immediately adjacent to GNSS chip, metallic)
  const tcxoFill = activePart === "tcxo" ? YELLOW : "#C8CDD5";
  const tcxoCan = isoBoxFaces(x0 + 76, y0 + 10, z0 + H - 78, 22, 4, 18, ox, oy, s);

  // Main SoC EMI Shield (right side of PCB)
  const socShield = isoBoxFaces(x0 + 106, y0 + 10, z0 + H - 134, 46, 5, 54, ox, oy, s);

  // SMD passives array around GNSS chip
  const smdPositions = [
    [28, H - 102],
    [42, H - 102],
    [56, H - 102],
    [78, H - 102],
    [28, H - 118],
    [42, H - 118],
  ];

  // Battery Pack (Middle 46% of phone)
  const batFill = activePart === "battery" ? YELLOW : "#343740";
  const battery = isoBoxFaces(x0 + 14, y0 + 6, z0 + 60, W - 28, 10, 156, ox, oy, s);

  // Lower Daughterboard (Bottom 14% — USB-C + speaker)
  const subBoard = isoBoxFaces(x0 + 16, y0 + 6, z0 + 14, W - 32, 8, 36, ox, oy, s);

  // Front Display Assembly (Shell_Front)
  const screenShell = isoBoxFaces(x0, y0 + T - 4 + peelY, z0, W, 5, H, ox, oy, s);
  const screenGlass = isoBoxFaces(x0 + 7, y0 + T + 1 + peelY, z0 + 9, W - 14, 1, H - 18, ox, oy, s);

  // Coaxial RF trace from Antenna to GNSS chip
  const antFeedStart = iso(x0 + 47, y0 + 15, z0 + H - 28, ox, oy, s);
  const antFeedMid = iso(x0 + 47, y0 + 15, z0 + H - 36, ox, oy, s);
  const antFeedEnd = iso(x0 + 47, y0 + 15, z0 + H - 44, ox, oy, s);

  // Clock trace from TCXO to GNSS chip
  const clkStart = iso(x0 + 78, y0 + 14, z0 + H - 68, ox, oy, s);
  const clkEnd = iso(x0 + 70, y0 + 14, z0 + H - 68, ox, oy, s);

  // Map pin center on front glass
  const pinPos = iso(0, y0 + T + 2 + peelY, 20, ox, oy, s);

  // Incoming L1 radio wave arcs above top antenna
  const waveOrigin = iso(0, y0 + 10, z0 + H + 26, ox, oy, s);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      style={{ overflow: "visible" }}
    >
      {/* Subtle studio floor shadow */}
      <ellipse
        cx={ox + 10}
        cy={oy + 315}
        rx={195}
        ry={52}
        fill="#16171B"
        opacity={0.08}
      />

      {/* === LAYER 1: Shell_Back (Aluminum Mid-Frame & Rear Housing) === */}
      <g id="Shell_Back">
        {/* Top edge of chassis */}
        <polygon points={chassis.top} fill="#DFE3E8" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        {/* Right side edge (aluminum frame with power/volume buttons & antenna breaks) */}
        <polygon points={chassis.right} fill="#B8BFC9" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        {/* Front-facing interior backplate */}
        <polygon points={chassis.left} fill="#C8CED6" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />

        {/* Plastic antenna break bands on side aluminum frame */}
        {[z0 + H - 38, z0 + 38].map((zb, idx) => {
          const b = isoBoxFaces(x0 + W - 1, y0, zb, 2, T - 4, 6, ox, oy, s);
          return <polygon key={idx} points={b.right} fill="#2B2D33" stroke={INK} strokeWidth={1.2} />;
        })}

        {/* Side volume & power buttons */}
        {[z0 + H - 105, z0 + H - 155].map((zb, idx) => {
          const btn = isoBoxFaces(x0 + W, y0 + 5, zb, 4, 8, idx === 0 ? 34 : 22, ox, oy, s);
          return (
            <g key={idx}>
              <polygon points={btn.top} fill="#E6E9EE" stroke={INK} strokeWidth={1.5} />
              <polygon points={btn.right} fill="#9EA6B2" stroke={INK} strokeWidth={1.5} />
              <polygon points={btn.left} fill="#C6CCD4" stroke={INK} strokeWidth={1.5} />
            </g>
          );
        })}

        {/* Dark recessed interior cavity */}
        <polygon points={cavity.left} fill="#23262C" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      </g>

      {/* === LAYER 2: Internal Hardware (PCB, GNSS Chip, TCXO, Antenna, Battery) === */}
      <g id="Internal_Hardware">
        {/* Lower USB-C Sub-board */}
        <polygon points={subBoard.top} fill="#2E7D55" stroke={INK} strokeWidth={1.6} />
        <polygon points={subBoard.right} fill="#1C5438" stroke={INK} strokeWidth={1.6} />
        <polygon points={subBoard.left} fill="#226847" stroke={INK} strokeWidth={1.6} />

        {/* Li-ion Battery Pack */}
        <polygon points={battery.top} fill="#464A54" stroke={INK} strokeWidth={1.8} />
        <polygon points={battery.right} fill="#26282E" stroke={INK} strokeWidth={1.8} />
        <polygon points={battery.left} fill={batFill} stroke={INK} strokeWidth={1.8} />

        {/* Battery flex ribbon up to PCB */}
        {(() => {
          const rib = isoBoxFaces(x0 + 78, y0 + 14, z0 + 212, 18, 2, 22, ox, oy, s);
          return <polygon points={rib.left} fill="#D98A3C" stroke={INK} strokeWidth={1.4} />;
        })()}

        {/* Main Upper Logic Board (PCB) */}
        <polygon points={pcb.top} fill="#318A5E" stroke={INK} strokeWidth={1.8} />
        <polygon points={pcb.right} fill="#1B5237" stroke={INK} strokeWidth={1.8} />
        <polygon points={pcb.left} fill="#226847" stroke={INK} strokeWidth={1.8} />

        {/* Gold PCB ground trace border */}
        {(() => {
          const g1 = iso(x0 + 17, y0 + 12.5, z0 + H - 144, ox, oy, s);
          const g2 = iso(x0 + W - 17, y0 + 12.5, z0 + H - 144, ox, oy, s);
          const g3 = iso(x0 + W - 17, y0 + 12.5, z0 + H - 40, ox, oy, s);
          const g4 = iso(x0 + 17, y0 + 12.5, z0 + H - 40, ox, oy, s);
          return (
            <polygon
              points={pts([g1, g2, g3, g4])}
              fill="none"
              stroke="#E2B954"
              strokeWidth={1.6}
              strokeDasharray="6 4"
              opacity={0.75}
            />
          );
        })()}

        {/* Main SoC EMI Shield */}
        <polygon points={socShield.top} fill="#D8DDE4" stroke={INK} strokeWidth={1.6} />
        <polygon points={socShield.right} fill="#9BA3B0" stroke={INK} strokeWidth={1.6} />
        <polygon points={socShield.left} fill="#BCC3CE" stroke={INK} strokeWidth={1.6} />

        {/* SMD Capacitors & Resistors */}
        {smdPositions.map(([sx, sz], i) => {
          const smd = isoBoxFaces(x0 + sx, y0 + 10, z0 + sz, 9, 3.5, 6, ox, oy, s);
          return (
            <g key={i}>
              <polygon points={smd.top} fill="#E0AB7A" stroke={INK} strokeWidth={1.1} />
              <polygon points={smd.right} fill="#8C5932" stroke={INK} strokeWidth={1.1} />
              <polygon points={smd.left} fill="#B87A48" stroke={INK} strokeWidth={1.1} />
            </g>
          );
        })}

        {/* GNSS Receiver Chip (Hero Component 1) */}
        <g id="GNSS_Chip">
          <polygon points={gnssChip.top} fill={activePart === "gnss" ? "#FFE46B" : "#444852"} stroke={INK} strokeWidth={2} />
          <polygon points={gnssChip.right} fill={activePart === "gnss" ? "#D6B022" : "#1D1F24"} stroke={INK} strokeWidth={2} />
          <polygon points={gnssChip.left} fill={gnssFill} stroke={INK} strokeWidth={2} />
          {/* Pin-1 dot on GNSS IC */}
          {(() => {
            const dot = iso(x0 + 32, y0 + 18.5, z0 + H - 52, ox, oy, s);
            return <circle cx={dot[0]} cy={dot[1]} r={3.5} fill={RED} />;
          })()}
        </g>

        {/* TCXO Crystal Oscillator Can (Hero Component 2) */}
        <g id="TCXO_Oscillator">
          <polygon points={tcxoCan.top} fill={activePart === "tcxo" ? "#FFE46B" : "#E8ECF2"} stroke={INK} strokeWidth={1.8} />
          <polygon points={tcxoCan.right} fill={activePart === "tcxo" ? "#D6B022" : "#9BA3B0"} stroke={INK} strokeWidth={1.8} />
          <polygon points={tcxoCan.left} fill={tcxoFill} stroke={INK} strokeWidth={1.8} />
        </g>

        {/* Top LDS / Ceramic GPS Antenna Strip (Hero Component 3) */}
        <g id="GPS_Antenna">
          <polygon points={antenna.top} fill={activePart === "antenna" ? "#FFE46B" : "#ECC26B"} stroke={INK} strokeWidth={2} />
          <polygon points={antenna.right} fill={activePart === "antenna" ? "#C9A11E" : "#A87C26"} stroke={INK} strokeWidth={2} />
          <polygon points={antenna.left} fill={antColor} stroke={INK} strokeWidth={2} />
        </g>

        {/* Coaxial RF Feed Line (Antenna -> GNSS Chip) */}
        <polyline
          points={pts([antFeedStart, antFeedMid, antFeedEnd])}
          fill="none"
          stroke={BLUE}
          strokeWidth={4}
          strokeLinecap="round"
        />
        {/* Clock Feed Line (TCXO -> GNSS Chip) */}
        <line
          x1={clkStart[0]}
          y1={clkStart[1]}
          x2={clkEnd[0]}
          y2={clkEnd[1]}
          stroke={RED}
          strokeWidth={3.5}
          strokeLinecap="round"
        />

        {/* Animated RF signal pulse dot traveling from Antenna into GNSS chip */}
        {signalPhase > 0 && (() => {
          const t = signalPhase % 1;
          const pz = z0 + H - 28 - t * 22;
          const pt = iso(x0 + 47, y0 + 16, pz, ox, oy, s);
          return <circle cx={pt[0]} cy={pt[1]} r={6} fill={BLUE} stroke="#FFFFFF" strokeWidth={2} />;
        })()}
      </g>

      {/* === LAYER 3: Incoming Satellite Radio Waves (L1 1575.42 MHz) === */}
      {signalPhase > 0 && (
        <g id="Incoming_RF_Waves" opacity={0.9}>
          {[0, 1, 2].map((i) => {
            const p = (signalPhase + i * 0.33) % 1;
            const r = 24 + (1 - p) * 95;
            const op = Math.sin(p * Math.PI) * 0.85;
            return (
              <path
                key={i}
                d={`M ${waveOrigin[0] - r * 0.72} ${waveOrigin[1] - r * 0.52} A ${r} ${r} 0 0 1 ${waveOrigin[0] + r * 0.72} ${waveOrigin[1] - r * 0.52}`}
                fill="none"
                stroke={BLUE}
                strokeWidth={4.5}
                strokeLinecap="round"
                opacity={op}
              />
            );
          })}
        </g>
      )}

      {/* === LAYER 4: Shell_Front (Removable Front Glass & Map Screen) === */}
      <g id="Shell_Front" opacity={frontOpacity}>
        <polygon points={screenShell.top} fill="#363942" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points={screenShell.right} fill="#25272E" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points={screenShell.left} fill="#1E2026" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />

        {/* Screen Active Map Surface */}
        <polygon points={screenGlass.left} fill="#EFF4F8" stroke={INK} strokeWidth={1.6} />

        {/* Subtle Map Road Grid on Screen */}
        {[-60, 0, 60].map((zr, idx) => {
          const a = iso(x0 + 12, y0 + T + 2 + peelY, zr, ox, oy, s);
          const b = iso(x0 + W - 12, y0 + T + 2 + peelY, zr + 24, ox, oy, s);
          return <line key={idx} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#CFD8E3" strokeWidth={3} />;
        })}
        {[-36, 26].map((xr, idx) => {
          const a = iso(xr, y0 + T + 2 + peelY, z0 + 25, ox, oy, s);
          const b = iso(xr, y0 + T + 2 + peelY, z0 + H - 35, ox, oy, s);
          return <line key={idx} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#CFD8E3" strokeWidth={3} />;
        })}

        {/* Blue GPS Accuracy Circle + Location Dot */}
        <ellipse cx={pinPos[0]} cy={pinPos[1]} rx={30} ry={18} fill={BLUE} opacity={0.18} />
        <circle cx={pinPos[0]} cy={pinPos[1]} r={9} fill={BLUE} stroke="#FFFFFF" strokeWidth={3} />

        {/* Airplane Mode Indicator Pill on Top of Screen */}
        {airplaneMode && (() => {
          const ap = iso(-28, y0 + T + 2 + peelY, z0 + H - 40, ox, oy, s);
          return (
            <g transform={`translate(${ap[0]}, ${ap[1]}) skewY(28)`}>
              <rect x={-36} y={-14} width={118} height={26} rx={13} fill={RED} stroke={INK} strokeWidth={1.5} />
              <text
                x={23}
                y={4}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize={13}
                fontWeight={800}
                fontFamily="JetBrains Mono, monospace"
              >
                OFFLINE ✈
              </text>
            </g>
          );
        })()}
      </g>
    </svg>
  );
};

// ===========================================================================
// 2. GPS BLOCK III SATELLITE CUTAWAY (Photo-measured: Bus H:W:D = 2.2:1:1)
//    Central gold MLI bus + cutaway atomic clock + twin 2-panel solar wings
//    + nadir 12-element helical L-band antenna array.
// ===========================================================================
export interface GpsSatelliteCutaway2DProps {
  /** 0 = closed MLI bus, 1 = front MLI panel peeled off showing atomic clock */
  cutawayProgress?: number;
  activePart?: "none" | "clock" | "antenna" | "solar";
  signalPhase?: number;
  width?: number;
  height?: number;
}

export const GpsSatelliteCutaway2D: React.FC<GpsSatelliteCutaway2DProps> = ({
  cutawayProgress = 0,
  activePart = "none",
  signalPhase = 0,
  width = 1080,
  height = 1080,
}) => {
  const ox = 540;
  const oy = 520;
  const s = 1.45;

  // Bus dimensions: W = 110, D = 110, H = 242 (2.2 : 1.0 : 1.0)
  const BW = 110;
  const BD = 110;
  const BH = 242;
  const bx0 = -BW / 2;
  const by0 = -BD / 2;
  const bz0 = -BH / 2;

  const bus = isoBoxFaces(bx0, by0, bz0, BW, BD, BH, ox, oy, s);
  const cavity = isoBoxFaces(bx0 + 10, by0 + 10, bz0 + 18, BW - 20, BD - 14, BH - 36, ox, oy, s);

  // Front MLI cutaway cover (slides along +Y)
  const peelY = cutawayProgress * 115;
  const frontPanel = isoBoxFaces(bx0, by0 + BD + peelY, bz0, BW, 5, BH, ox, oy, s);
  const frontOpacity = Math.max(0.06, 1 - cutawayProgress * 0.94);

  // Atomic Clock Rubidium/Cesium Module recessed cleanly inside cutaway cavity
  const clkColor = activePart === "clock" ? YELLOW : "#E5484D";
  const clkBox = isoBoxFaces(bx0 + 22, by0 + BD - 32, bz0 + 62, 54, 24, 108, ox, oy, s);

  // Twin Solar Wings (2 hinged panels each side along -X and +X)
  const wingFill = activePart === "solar" ? YELLOW : BLUE;
  const leftWing1 = isoBoxFaces(bx0 - 155, -38, -20, 115, 76, 5, ox, oy, s);
  const leftWing2 = isoBoxFaces(bx0 - 280, -38, -20, 115, 76, 5, ox, oy, s);
  const rightWing1 = isoBoxFaces(bx0 + BW + 40, -38, -20, 115, 76, 5, ox, oy, s);
  const rightWing2 = isoBoxFaces(bx0 + BW + 165, -38, -20, 115, 76, 5, ox, oy, s);

  // Yoke struts connecting bus to solar wings
  const leftYokeA = [iso(bx0, 0, -18, ox, oy, s), iso(bx0 - 40, -28, -18, ox, oy, s)];
  const leftYokeB = [iso(bx0, 0, -18, ox, oy, s), iso(bx0 - 40, 28, -18, ox, oy, s)];
  const rightYokeA = [iso(bx0 + BW, 0, -18, ox, oy, s), iso(bx0 + BW + 40, -28, -18, ox, oy, s)];
  const rightYokeB = [iso(bx0 + BW, 0, -18, ox, oy, s), iso(bx0 + BW + 40, 28, -18, ox, oy, s)];

  // Nadir L-band 12-element helical antenna array under bus (z = bz0 - 28)
  const antColor = activePart === "antenna" ? YELLOW : "#D9A441";
  const nadirPlate = isoBoxFaces(bx0 + 6, by0 + 6, bz0 - 10, BW - 12, BD - 12, 10, ox, oy, s);

  // Helical antenna element positions (ring of 8 + inner ring of 4)
  const helices: Array<[number, number, number]> = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI * 2) / 8;
    helices.push([Math.cos(ang) * 34, Math.sin(ang) * 34, 28]);
  }
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 2) / 4 + Math.PI / 4;
    helices.push([Math.cos(ang) * 14, Math.sin(ang) * 14, 34]);
  }

  // Broadcast wave origin below nadir antenna array
  const emitOrigin = iso(0, 0, bz0 - 46, ox, oy, s);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{ overflow: "visible" }}>
      {/* Broadcast L1/L2/L5 radio waves toward Earth */}
      {signalPhase > 0 && (
        <g id="Broadcast_Waves">
          {[0, 1, 2].map((i) => {
            const p = (signalPhase + i * 0.33) % 1;
            const r = 28 + p * 145;
            const op = (1 - p) * 0.85;
            return (
              <path
                key={i}
                d={`M ${emitOrigin[0] - r * 0.65} ${emitOrigin[1] + r * 0.45} A ${r} ${r} 0 0 0 ${emitOrigin[0] + r * 0.65} ${emitOrigin[1] + r * 0.45}`}
                fill="none"
                stroke={BLUE}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={op}
              />
            );
          })}
        </g>
      )}

      {/* Left Solar Wing (behind bus) */}
      <g id="Solar_Wing_Left">
        <line x1={leftYokeA[0][0]} y1={leftYokeA[0][1]} x2={leftYokeA[1][0]} y2={leftYokeA[1][1]} stroke="#DCE2EA" strokeWidth={5} />
        <line x1={leftYokeB[0][0]} y1={leftYokeB[0][1]} x2={leftYokeB[1][0]} y2={leftYokeB[1][1]} stroke="#DCE2EA" strokeWidth={5} />
        {[leftWing2, leftWing1].map((w, idx) => (
          <g key={idx}>
            <polygon points={w.left} fill="#253D8F" stroke={INK} strokeWidth={2} />
            <polygon points={w.right} fill="#1E3175" stroke={INK} strokeWidth={2} />
            <polygon points={w.top} fill={wingFill} stroke={INK} strokeWidth={2.2} />
          </g>
        ))}
      </g>

      {/* Nadir L-Band Helical Antenna Array */}
      <g id="Helical_Antenna_Array">
        <polygon points={nadirPlate.right} fill="#9AA2AF" stroke={INK} strokeWidth={1.8} />
        <polygon points={nadirPlate.left} fill="#C6CDD8" stroke={INK} strokeWidth={1.8} />
        {helices.map(([hx, hy, hl], idx) => {
          const topPt = iso(hx, hy, bz0 - 10, ox, oy, s);
          const botPt = iso(hx, hy, bz0 - 10 - hl, ox, oy, s);
          return (
            <g key={idx}>
              <line x1={topPt[0]} y1={topPt[1]} x2={botPt[0]} y2={botPt[1]} stroke={INK} strokeWidth={7} strokeLinecap="round" />
              <line x1={topPt[0]} y1={topPt[1]} x2={botPt[0]} y2={botPt[1]} stroke={antColor} strokeWidth={4.2} strokeLinecap="round" />
            </g>
          );
        })}
      </g>

      {/* Central Spacecraft Bus (Bus_Back + Internal Cavity) */}
      <g id="Bus_Back">
        <polygon points={bus.top} fill="#363942" stroke={INK} strokeWidth={2.4} />
        <polygon points={bus.right} fill="#C4963B" stroke={INK} strokeWidth={2.4} />
        <polygon points={bus.left} fill="#E0B654" stroke={INK} strokeWidth={2.4} />
        {/* Cutaway Interior Cavity */}
        <polygon points={cavity.left} fill="#22252C" stroke={INK} strokeWidth={2} />
      </g>

      {/* Internal Atomic Clock Module */}
      <g id="Atomic_Clock">
        <polygon points={clkBox.top} fill={activePart === "clock" ? "#FFE46B" : "#F07074"} stroke={INK} strokeWidth={2.2} />
        <polygon points={clkBox.right} fill={activePart === "clock" ? "#C9A11E" : "#B83237"} stroke={INK} strokeWidth={2.2} />
        <polygon points={clkBox.left} fill={clkColor} stroke={INK} strokeWidth={2.2} />
        {/* Cesium/Rubidium resonance core ring */}
        {(() => {
          const c = iso(0, by0 + BD - 10, bz0 + 118, ox, oy, s);
          const pulseR = 13 + Math.sin(signalPhase * Math.PI * 2) * 3;
          return (
            <>
              <circle cx={c[0]} cy={c[1]} r={pulseR} fill="none" stroke="#FFFFFF" strokeWidth={3} />
              <circle cx={c[0]} cy={c[1]} r={4.5} fill="#FFFFFF" />
            </>
          );
        })()}
      </g>

      {/* Removable Front MLI Thermal Panel (Bus_Front) */}
      <g id="Bus_Front" opacity={frontOpacity}>
        <polygon points={frontPanel.top} fill="#EDD079" stroke={INK} strokeWidth={2.2} />
        <polygon points={frontPanel.right} fill="#B8892D" stroke={INK} strokeWidth={2.2} />
        <polygon points={frontPanel.left} fill="#E2B857" stroke={INK} strokeWidth={2.2} />
      </g>

      {/* Right Solar Wing (in front of bus) */}
      <g id="Solar_Wing_Right">
        <line x1={rightYokeA[0][0]} y1={rightYokeA[0][1]} x2={rightYokeA[1][0]} y2={rightYokeA[1][1]} stroke="#DCE2EA" strokeWidth={5} />
        <line x1={rightYokeB[0][0]} y1={rightYokeB[0][1]} x2={rightYokeB[1][0]} y2={rightYokeB[1][1]} stroke="#DCE2EA" strokeWidth={5} />
        {[rightWing1, rightWing2].map((w, idx) => (
          <g key={idx}>
            <polygon points={w.left} fill="#253D8F" stroke={INK} strokeWidth={2} />
            <polygon points={w.right} fill="#1E3175" stroke={INK} strokeWidth={2} />
            <polygon points={w.top} fill={wingFill} stroke={INK} strokeWidth={2.2} />
          </g>
        ))}
      </g>
    </svg>
  );
};

// ===========================================================================
// 3. TRILATERATION DIAGRAM (1 -> 2 -> 3 -> 4 Satellites Lock)
// ===========================================================================
export interface TrilaterationDiagram2DProps {
  /** Number of active satellites locked (1..4) */
  activeSatellites: number;
  /** 0..1 animation phase for signal rings */
  phase?: number;
  width?: number;
  height?: number;
}

export const TrilaterationDiagram2D: React.FC<TrilaterationDiagram2DProps> = ({
  activeSatellites,
  phase = 0,
  width = 1080,
  height = 1080,
}) => {
  // User phone position at center
  const ux = 540;
  const uy = 620;

  // 4 satellites arranged around user so their distance circles intersect cleanly at (ux, uy)
  const sats = [
    { x: 250, y: 290, label: "SAT 1", color: BLUE },
    { x: 830, y: 310, label: "SAT 2", color: GREEN },
    { x: 260, y: 840, label: "SAT 3", color: "#E59A19" },
    { x: 820, y: 830, label: "SAT 4", color: RED },
  ];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height}>
      {/* Subtle coordinate grid */}
      {[280, 450, 620, 790].map((y) => (
        <line key={y} x1={120} y1={y} x2={960} y2={y} stroke="#E8E8E3" strokeWidth={2} />
      ))}
      {[240, 390, 540, 690, 840].map((x) => (
        <line key={x} x1={x} y1={180} x2={x} y2={920} stroke="#E8E8E3" strokeWidth={2} />
      ))}

      {/* Distance spheres (circles) from each active satellite */}
      {sats.slice(0, activeSatellites).map((sat, idx) => {
        const r = Math.hypot(ux - sat.x, uy - sat.y);
        const pulse = ((phase + idx * 0.25) % 1) * r;
        return (
          <g key={sat.label}>
            {/* Exact calculated range circle intersecting at user */}
            <circle
              cx={sat.x}
              cy={sat.y}
              r={r}
              fill={sat.color}
              fillOpacity={0.055}
              stroke={sat.color}
              strokeWidth={4}
              strokeDasharray={idx === 3 ? "12 8" : undefined}
            />
            {/* Traveling radio signal pulse */}
            <circle
              cx={sat.x}
              cy={sat.y}
              r={pulse}
              fill="none"
              stroke={sat.color}
              strokeWidth={2.5}
              opacity={0.45 * (1 - pulse / r)}
            />
            {/* Signal line from satellite to user */}
            <line
              x1={sat.x}
              y1={sat.y}
              x2={ux}
              y2={uy}
              stroke={sat.color}
              strokeWidth={2.5}
              strokeDasharray="6 6"
              opacity={0.6}
            />
            {/* Mini isometric satellite icon */}
            <g transform={`translate(${sat.x}, ${sat.y})`}>
              <rect x={-34} y={-9} width={22} height={18} rx={3} fill={BLUE} stroke={INK} strokeWidth={2} />
              <rect x={12} y={-9} width={22} height={18} rx={3} fill={BLUE} stroke={INK} strokeWidth={2} />
              <rect x={-11} y={-14} width={22} height={28} rx={4} fill="#E2B857" stroke={INK} strokeWidth={2.2} />
              <rect x={-32} y={22} width={64} height={24} rx={12} fill="#1F2024" />
              <text
                x={0}
                y={38}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize={13}
                fontWeight={800}
                fontFamily="JetBrains Mono, monospace"
              >
                {sat.label}
              </text>
            </g>
          </g>
        );
      })}

      {/* Intersection / User Position Pin */}
      <g transform={`translate(${ux}, ${uy})`}>
        {activeSatellites >= 4 ? (
          <>
            <circle r={42} fill={GREEN} opacity={0.18} />
            <circle r={22} fill={YELLOW} stroke={INK} strokeWidth={3} />
            <circle r={8} fill={INK} />
          </>
        ) : (
          <>
            <circle r={34} fill={RED} opacity={0.14} />
            <circle r={16} fill="#FFFFFF" stroke={RED} strokeWidth={3.5} strokeDasharray="5 4" />
          </>
        )}
      </g>
    </svg>
  );
};
