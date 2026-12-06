import React from "react";
import { KITABEDAH_PALETTE } from "../../../kits/explainer/palette";

const INK = KITABEDAH_PALETTE.ink; // #16171B
const RED = KITABEDAH_PALETTE.red; // #E5484D
const BLUE = KITABEDAH_PALETTE.blue; // #3E63DD
const GREEN = KITABEDAH_PALETTE.green; // #30A46C
const YELLOW = KITABEDAH_PALETTE.yellow; // #FFD93B

// ---------------------------------------------------------------------------
// Standard 30-deg technical isometric projection (matches GpsCutaway2D.tsx)
// Upright smartphone: Width along +X (186), Thickness along +Y (24), Height along +Z (388)
// H : W : T = 2.08 : 1.00 : 0.13 — sleek thin modern smartphone!
// Rear camera face points toward +Y (front-left toward viewer).
// ---------------------------------------------------------------------------
const COS30 = 0.8660254;
const SIN30 = 0.5;

function iso(x: number, y: number, z: number, ox: number, oy: number, s: number): [number, number] {
  const sx = ox + (x - y) * COS30 * s;
  const sy = oy + (x + y) * SIN30 * s - z * s;
  return [Number(sx.toFixed(1)), Number(sy.toFixed(1))];
}

function pts(coords: Array<[number, number]>): string {
  return coords.map(([x, y]) => `${x},${y}`).join(" ");
}

function isoBox(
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
    front: pts([p010, p110, p111, p011]),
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

function renderIsoBox(
  x0: number,
  y0: number,
  z0: number,
  dx: number,
  dy: number,
  dz: number,
  ox: number,
  oy: number,
  s: number,
  colors: { top: string; front: string; right: string; stroke?: string; sw?: number; opacity?: number },
  key?: string
) {
  const f = isoBox(x0, y0, z0, dx, dy, dz, ox, oy, s);
  const stroke = colors.stroke ?? INK;
  const sw = colors.sw ?? 1.8;
  return (
    <g key={key} opacity={colors.opacity ?? 1}>
      <polygon points={f.front} fill={colors.front} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      <polygon points={f.right} fill={colors.right} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      <polygon points={f.top} fill={colors.top} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
    </g>
  );
}

// ===========================================================================
// 1. REAL THIN SMARTPHONE WITH INTERNAL PERISCOPE CAMERA CUTAWAY (2D Isometric)
//    Measured from real-teardown-modules.jpg & real-periscope-diagram.png:
//    Full upright phone (W=186, T=24, H=388) with rear triple-camera island,
//    battery, emerald PCB, and folded periscope optical tunnel running vertically
//    down the upper-left inside the thin 8.5 mm body!
// ===========================================================================
export type PeriscopePart = "none" | "aperture" | "prism" | "lenses" | "vcm" | "sensor" | "ois";

export interface PeriscopeModuleCutaway2DProps {
  /** 0 = closed rear glass, >0..1 = rear glass peeled off (no-blink: starts <= 0.24) */
  cutawayProgress?: number;
  /** 0..1 optical zoom slide of VCM lens carriage along vertical tunnel */
  zoomProgress?: number;
  /** -1..+1 micro OIS prism tilt */
  oisTilt?: number;
  /** 0..1 animated light beam travel */
  rayPhase?: number;
  showLightRay?: boolean;
  activePart?: PeriscopePart;
  width?: number;
  height?: number;
}

export const PeriscopeModuleCutaway2D: React.FC<PeriscopeModuleCutaway2DProps> = ({
  cutawayProgress = 1,
  zoomProgress = 0.5,
  oisTilt = 0,
  rayPhase = 0.5,
  showLightRay = true,
  activePart = "none",
  width = 960,
  height = 960,
}) => {
  const ox = 365;
  const oy = 730;
  const s = 1.65;

  const W = 186;
  const T = 24;
  const H = 388;

  // VCM lens carriage slide along Z (vertical tunnel inside phone)
  const lensSlideZ = (zoomProgress - 0.5) * 24;
  const prismShiftZ = oisTilt * 2.5;

  // No-blink cutaway peel: starts translucent <= 0.24 when peeling
  const coverOpacity = cutawayProgress <= 0 ? 1 : Math.max(0, 0.24 * (1 - cutawayProgress));
  const coverPeelY = cutawayProgress * 65;

  const prismColor =
    activePart === "prism" || activePart === "ois"
      ? { top: "#FFF2A6", front: YELLOW, right: "#D9AF1E" }
      : { top: "#D6EAFF", front: "#82B4F5", right: "#4E82C4" };

  const lensColor =
    activePart === "lenses"
      ? { top: "#FFF2A6", front: YELLOW, right: "#D9AF1E" }
      : { top: "#CFE6FF", front: "#7AAEEB", right: "#4E82C4" };

  const vcmColor =
    activePart === "vcm"
      ? { top: "#FFE57F", front: YELLOW, right: "#D9AC1E" }
      : { top: "#E8A26A", front: "#D47E3E", right: "#B56228" };

  // Optical light ray path in isometric coordinates:
  // Enters from +Y (outside rear of phone) -> hits square aperture & 45-deg prism at (x=48, y=14, z=294) ->
  // bends 90 deg DOWN along -Z through fixed lens (z=254) -> VCM moving lens (z=206) -> CMOS sensor (z=150)
  const rayStart = iso(48, 125, 294, ox, oy, s);
  const rayPrism = iso(48, 14, 294 + prismShiftZ, ox, oy, s);
  const rayLens1 = iso(48, 14, 252, ox, oy, s);
  const rayLens2 = iso(48, 14, 206 + lensSlideZ, ox, oy, s);
  const raySensor = iso(48, 14, 152, ox, oy, s);

  const dashOffset = -(rayPhase * 42);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      {/* Ground studio contact shadow */}
      <polygon
        points={pts([
          iso(-8, -8, -12, ox, oy, s),
          iso(W + 12, -8, -12, ox, oy, s),
          iso(W + 12, T + 24, -12, ox, oy, s),
          iso(-8, T + 24, -12, ox, oy, s),
        ])}
        fill="#E9ECEF"
        opacity={0.7}
      />

      {/* ================================================================= */}
      {/* SHELL_BACK: Sleek Thin Aluminum Smartphone Frame (8.5 mm slim!)   */}
      {/* ================================================================= */}
      {renderIsoBox(
        0,
        0,
        0,
        W,
        T,
        H,
        ox,
        oy,
        s,
        { top: "#F4F6FA", front: "#E5EAF2", right: "#C9D2DF", sw: 2.2 },
        "phone-chassis"
      )}

      {/* Tactile Volume & Power Buttons on +X Side Rail */}
      {renderIsoBox(
        W,
        7,
        248,
        5,
        9,
        36,
        ox,
        oy,
        s,
        { top: "#EEF2F7", front: "#D5DCE6", right: "#B6C0CE", sw: 1.5 },
        "vol-btn"
      )}
      {renderIsoBox(
        W,
        7,
        204,
        5,
        9,
        22,
        ox,
        oy,
        s,
        { top: "#EEF2F7", front: "#D5DCE6", right: "#B6C0CE", sw: 1.5 },
        "pwr-btn"
      )}

      {/* Inner Dark Mid-Frame Cavity */}
      {renderIsoBox(
        10,
        14,
        10,
        W - 20,
        10,
        H - 20,
        ox,
        oy,
        s,
        { top: "#2A2E37", front: "#1E222A", right: "#161920", sw: 1.5 },
        "mid-frame"
      )}

      {/* ================================================================= */}
      {/* INTERNAL SMARTPHONE HARDWARE: Battery, Emerald PCB, ISP, SubBoard */}
      {/* ================================================================= */}
      {/* Large Li-ion Battery Pack (lower half of phone) */}
      {renderIsoBox(
        16,
        16,
        38,
        W - 32,
        8,
        102,
        ox,
        oy,
        s,
        { top: "#383D47", front: "#272B33", right: "#1D2026", sw: 1.6 },
        "battery-pack"
      )}
      {/* Bottom USB-C Sub-Board */}
      {renderIsoBox(
        22,
        16,
        14,
        W - 44,
        6,
        20,
        ox,
        oy,
        s,
        { top: "#3EA970", front: "#2E8C58", right: "#237046", sw: 1.4 },
        "sub-board"
      )}
      {/* Emerald L-Shaped Main Logic Board (right side + top) */}
      {renderIsoBox(
        96,
        16,
        148,
        74,
        6,
        220,
        ox,
        oy,
        s,
        { top: "#3EA970", front: "#2E8C58", right: "#237046", sw: 1.5 },
        "pcb-right"
      )}
      {renderIsoBox(
        16,
        16,
        330,
        154,
        6,
        38,
        ox,
        oy,
        s,
        { top: "#3EA970", front: "#2E8C58", right: "#237046", sw: 1.5 },
        "pcb-top"
      )}
      {/* ISP Processor Chip on Right PCB */}
      {renderIsoBox(
        118,
        22,
        196,
        32,
        4,
        34,
        ox,
        oy,
        s,
        { top: "#2E323B", front: "#1D2026", right: "#14161B", sw: 1.4 },
        "isp-chip"
      )}

      {/* ================================================================= */}
      {/* FOLDED PERISCOPE OPTICAL TUNNEL (Upper-Left of Thin Smartphone!)  */}
      {/* ================================================================= */}
      {/* Anti-Reflection Dark Optical Tunnel Tray */}
      {renderIsoBox(
        16,
        16,
        146,
        74,
        8,
        178,
        ox,
        oy,
        s,
        { top: "#2B303A", front: "#1D2128", right: "#14171D", sw: 1.5 },
        "periscope-tray"
      )}

      {/* OIS Gimbal Cradle + 45-Degree Optical Glass Prism (top of tunnel) */}
      {renderIsoBox(
        28,
        17,
        278 + prismShiftZ,
        40,
        10,
        32,
        ox,
        oy,
        s,
        { ...prismColor, sw: 1.8 },
        "prism-90"
      )}
      {/* Crisp 45-degree internal reflection diagonal line across prism */}
      <line
        x1={iso(28, 27, 310 + prismShiftZ, ox, oy, s)[0]}
        y1={iso(28, 27, 310 + prismShiftZ, ox, oy, s)[1]}
        x2={iso(68, 27, 278 + prismShiftZ, ox, oy, s)[0]}
        y2={iso(68, 27, 278 + prismShiftZ, ox, oy, s)[1]}
        stroke={INK}
        strokeWidth={2}
      />

      {/* Fixed Front Collimating Lens (right below prism) */}
      {renderIsoBox(
        26,
        18,
        246,
        44,
        9,
        12,
        ox,
        oy,
        s,
        { ...lensColor, sw: 1.5 },
        "lens-fixed"
      )}

      {/* Dual Brushed-Steel Precision Guide Rods */}
      {renderIsoBox(
        24,
        20,
        164,
        4,
        5,
        92,
        ox,
        oy,
        s,
        { top: "#DCE2EB", front: "#B8C2D1", right: "#94A0B3", sw: 1.2 },
        "rail-l"
      )}
      {renderIsoBox(
        68,
        20,
        164,
        4,
        5,
        92,
        ox,
        oy,
        s,
        { top: "#DCE2EB", front: "#B8C2D1", right: "#94A0B3", sw: 1.2 },
        "rail-r"
      )}

      {/* Cobalt-Blue Neodymium VCM Magnet Stators */}
      {renderIsoBox(
        17,
        19,
        174,
        6,
        8,
        66,
        ox,
        oy,
        s,
        { top: "#6A8FF2", front: BLUE, right: "#2946A8", sw: 1.3 },
        "vcm-mag-l"
      )}
      {renderIsoBox(
        73,
        19,
        174,
        6,
        8,
        66,
        ox,
        oy,
        s,
        { top: "#6A8FF2", front: BLUE, right: "#2946A8", sw: 1.3 },
        "vcm-mag-r"
      )}

      {/* Sliding VCM Zoom/Focus Lens Carriage + Copper Coils */}
      {renderIsoBox(
        29,
        18,
        190 + lensSlideZ,
        38,
        10,
        32,
        ox,
        oy,
        s,
        { top: "#3A404D", front: "#272C36", right: "#1C2027", sw: 1.6 },
        "lens-carriage"
      )}
      {renderIsoBox(
        33,
        19,
        208 + lensSlideZ,
        30,
        9,
        9,
        ox,
        oy,
        s,
        { ...lensColor, sw: 1.4 },
        "lens-mov-a"
      )}
      {renderIsoBox(
        33,
        19,
        194 + lensSlideZ,
        30,
        9,
        9,
        ox,
        oy,
        s,
        { ...lensColor, sw: 1.4 },
        "lens-mov-b"
      )}
      {/* Copper VCM Windings flanking carriage */}
      {renderIsoBox(
        25,
        19,
        195 + lensSlideZ,
        5,
        9,
        22,
        ox,
        oy,
        s,
        { ...vcmColor, sw: 1.3 },
        "vcm-coil-l"
      )}
      {renderIsoBox(
        66,
        19,
        195 + lensSlideZ,
        5,
        9,
        22,
        ox,
        oy,
        s,
        { ...vcmColor, sw: 1.3 },
        "vcm-coil-r"
      )}

      {/* Horizontal-Facing CMOS Image Sensor at bottom of folded tunnel */}
      {renderIsoBox(
        26,
        18,
        148,
        44,
        10,
        10,
        ox,
        oy,
        s,
        {
          top: activePart === "sensor" ? "#FFF2A6" : "#5CE0A8",
          front: activePart === "sensor" ? YELLOW : GREEN,
          right: activePart === "sensor" ? "#D6AA1E" : "#1F7A4D",
          sw: 1.6,
        },
        "cmos-sensor"
      )}
      {/* Gold Flex Ribbon to ISP Chip */}
      {renderIsoBox(
        70,
        20,
        150,
        48,
        4,
        6,
        ox,
        oy,
        s,
        { top: "#F2C063", front: "#D99C3B", right: "#B57D24", sw: 1.3 },
        "sensor-flex"
      )}

      {/* ================================================================= */}
      {/* ANIMATED FOLDED 90-DEGREE OPTICAL LIGHT RAY                       */}
      {/* ================================================================= */}
      {showLightRay && (
        <g id="Light_Ray">
          <polyline
            points={pts([rayStart, rayPrism, rayLens1, rayLens2, raySensor])}
            fill="none"
            stroke={RED}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.25}
          />
          <polyline
            points={pts([rayStart, rayPrism, rayLens1, rayLens2, raySensor])}
            fill="none"
            stroke={RED}
            strokeWidth={3.8}
            strokeDasharray="13 9"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={rayPrism[0]} cy={rayPrism[1]} r={7} fill={YELLOW} stroke={INK} strokeWidth={2} />
          <circle cx={raySensor[0]} cy={raySensor[1]} r={6} fill={RED} stroke="#FFFFFF" strokeWidth={2} />
        </g>
      )}

      {/* ================================================================= */}
      {/* SHELL_FRONT: Removable Rear Back Glass + Triple-Camera Island     */}
      {/* (No-blink peel: starts translucent <= 0.24 when peeling)          */}
      {/* ================================================================= */}
      {coverOpacity > 0.01 && (
        <g id="Shell_Front" opacity={coverOpacity}>
          {/* Smooth Rear Back Glass Panel */}
          {renderIsoBox(
            2,
            T + coverPeelY,
            2,
            W - 4,
            5,
            H - 4,
            ox,
            oy,
            s,
            { top: "#F7F9FC", front: "#EAEEF5", right: "#CFD8E4", sw: 2 },
            "rear-back-glass"
          )}
          {/* Dark Raised Camera Island Plate (upper-left corner) */}
          {renderIsoBox(
            14,
            T + 5 + coverPeelY,
            262,
            104,
            6,
            106,
            ox,
            oy,
            s,
            { top: "#303540", front: "#232730", right: "#181B22", sw: 2 },
            "camera-island"
          )}
          {/* Two Standard Circular Camera Lenses (Ultra-Wide & Main Wide) */}
          {[
            { cx: 44, cz: 342, key: "cam-uw" },
            { cx: 92, cz: 342, key: "cam-wide" },
          ].map(({ cx, cz, key }) => {
            const c = iso(cx, T + 13 + coverPeelY, cz, ox, oy, s);
            return (
              <g key={key}>
                <ellipse cx={c[0]} cy={c[1]} rx={22} ry={25} fill="#2A2F3A" stroke={INK} strokeWidth={2} />
                <ellipse cx={c[0]} cy={c[1]} rx={15} ry={17} fill="#36578A" stroke="#A7B5C9" strokeWidth={2} />
                <ellipse cx={c[0] - 4} cy={c[1] - 5} rx={4} ry={5} fill="#93C0FA" opacity={0.7} />
              </g>
            );
          })}
          {/* LED Flash Dot */}
          {(() => {
            const fl = iso(92, T + 12 + coverPeelY, 292, ox, oy, s);
            return <circle cx={fl[0]} cy={fl[1]} r={9} fill="#FAEEBE" stroke={INK} strokeWidth={1.6} />;
          })()}
          {/* Iconic Square/Rectangular Periscope Camera Aperture Window */}
          {renderIsoBox(
            24,
            T + 10 + coverPeelY,
            274,
            40,
            6,
            36,
            ox,
            oy,
            s,
            {
              top: activePart === "aperture" ? "#FFF2A6" : "#89B7F5",
              front: activePart === "aperture" ? YELLOW : "#4E82C4",
              right: "#2E5890",
              sw: 2.2,
            },
            "square-periscope-aperture"
          )}
        </g>
      )}
    </svg>
  );
};

// ===========================================================================
// 2. CONVENTIONAL STRAIGHT ZOOM vs FOLDED PERISCOPE COMPARISON (2D Schematic)
// ===========================================================================
export interface ConventionalVsPeriscope2DProps {
  foldProgress?: number;
  width?: number;
  height?: number;
}

export const ConventionalVsPeriscope2D: React.FC<ConventionalVsPeriscope2DProps> = ({
  foldProgress = 0,
  width = 920,
  height = 760,
}) => {
  const isFolded = foldProgress > 0.5;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      {/* Top Panel: Conventional Straight Telephoto (Too Thick!) */}
      <g transform="translate(80, 60)" opacity={isFolded ? 0.35 : 1}>
        <rect x={480} y={40} width={38} height={220} rx={12} fill="#F2F5FA" stroke={INK} strokeWidth={3} />
        <rect x={492} y={115} width={12} height={70} rx={3} fill="#273142" stroke={INK} strokeWidth={2} />
        <rect x={160} y={96} width={320} height={108} rx={14} fill="#E4E9F1" stroke={INK} strokeWidth={3} />
        <ellipse cx={210} cy={150} rx={14} ry={40} fill="#88B4F2" stroke={INK} strokeWidth={2.5} />
        <ellipse cx={300} cy={150} rx={12} ry={34} fill="#88B4F2" stroke={INK} strokeWidth={2.5} />
        <ellipse cx={390} cy={150} rx={10} ry={28} fill="#88B4F2" stroke={INK} strokeWidth={2.5} />
        <line x1={90} y1={150} x2={492} y2={150} stroke={RED} strokeWidth={4} strokeDasharray="12 8" />
        <circle cx={492} cy={150} r={6} fill={RED} />
        <line x1={160} y1={232} x2={480} y2={232} stroke={RED} strokeWidth={3} />
        <rect x={235} y={214} width={170} height={36} rx={10} fill={RED} />
        <text
          x={320}
          y={238}
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="JetBrains Mono, monospace"
          fontSize={18}
          fontWeight={800}
        >
          TERLALU TEBAL!
        </text>
      </g>

      {/* Bottom Panel: Folded Periscope Inside 8.5 mm Thin Phone */}
      <g transform="translate(80, 380)" opacity={isFolded ? 1 : 0.45}>
        <rect x={464} y={20} width={64} height={300} rx={16} fill="#F2F5FA" stroke={INK} strokeWidth={3} />
        <polygon points="476,56 516,56 516,96" fill={YELLOW} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <ellipse cx={496} cy={145} rx={20} ry={9} fill="#88B4F2" stroke={INK} strokeWidth={2.2} />
        <ellipse cx={496} cy={195} rx={18} ry={8} fill="#88B4F2" stroke={INK} strokeWidth={2.2} />
        <ellipse cx={496} cy={240} rx={16} ry={7} fill="#88B4F2" stroke={INK} strokeWidth={2.2} />
        <rect x={474} y={276} width={44} height={14} rx={3} fill={GREEN} stroke={INK} strokeWidth={2.2} />
        <polyline
          points="330,76 496,76 496,276"
          fill="none"
          stroke={RED}
          strokeWidth={4}
          strokeDasharray="12 8"
          strokeLinejoin="round"
        />
        <circle cx={496} cy={76} r={6} fill={YELLOW} stroke={INK} strokeWidth={2} />
        <circle cx={496} cy={276} r={6} fill={RED} />
        <rect x={165} y={132} width={220} height={44} rx={12} fill={GREEN} />
        <text
          x={275}
          y={160}
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="JetBrains Mono, monospace"
          fontSize={20}
          fontWeight={800}
        >
          TIPIS ~8,5 MM ✓
        </text>
      </g>
    </svg>
  );
};
