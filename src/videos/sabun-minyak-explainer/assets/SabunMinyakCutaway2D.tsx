import React from "react";
import { KITABEDAH_PALETTE } from "../../../kits/explainer/palette";

const INK = KITABEDAH_PALETTE.ink; // #16171B
const RED = KITABEDAH_PALETTE.red; // #E5484D
const BLUE = KITABEDAH_PALETTE.blue; // #3E63DD
const GREEN = KITABEDAH_PALETTE.green; // #30A46C
const YELLOW = KITABEDAH_PALETTE.yellow; // #FFD93B
const AMBER = KITABEDAH_PALETTE.amber; // #E59A19

// MCB neutral light-grey ceramic/slab tones (contrasting cleanly against #FBFCFA)
const CERAMIC_TOP = "#E4E6E4";
const CERAMIC_FRONT = "#D6D8D6";
const CERAMIC_RIGHT = "#C2C4C1";
const CERAMIC_CUT = "#C8C9C6";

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
  const sw = colors.sw ?? 2;
  return (
    <g key={key} opacity={colors.opacity ?? 1}>
      <polygon points={f.front} fill={colors.front} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      <polygon points={f.right} fill={colors.right} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
      <polygon points={f.top} fill={colors.top} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
    </g>
  );
}

// ===========================================================================
// SABUN-MINYAK 2D ISOMETRIC CUTAWAY ASSEMBLY
// Measured from refs/real-micelle-scheme.png, real-lipid-micelle.png,
// and real-emulsion-diagram.png:
//   - Surfactant Head : Tail length = 1 : 2.2
//   - Micelle Oil Core : Outer Shell radius = 0.43 : 1.00
//   - Ceramic Plate Cross-Section (Shell_Back) with removable front cutaway
//     inspection glass / outer micelle hemisphere (Shell_Front)
// ===========================================================================
export type SabunActivePart =
  | "none"
  | "plate"
  | "oil"
  | "water"
  | "head"
  | "tail"
  | "micelle"
  | "rinse";

export interface SabunMinyakCutaway2DProps {
  /** 0 = water bouncing off oil on plate, 1 = surfactants docked, 2 = micelle lifted & rinsed */
  stageProgress?: number;
  /** 0 = closed front cutaway cap, >0..1 = front cap peeled away (no-blink: starts <= 0.22) */
  cutawayProgress?: number;
  /** 0..1 surfactant arrival progress */
  surfactantProgress?: number;
  /** 0..1 oil droplet lift off plate */
  liftProgress?: number;
  /** 0..1 horizontal rinse sweep */
  rinseProgress?: number;
  /** Animated flow offset (frame-driven) */
  flowPhase?: number;
  /** Highlight specific chemistry component */
  activePart?: SabunActivePart;
  /** Zoom mode: "assembly" (plate + micelle) or "molecule" (close-up amphiphilic surfactant) */
  mode?: "assembly" | "molecule";
  width?: number;
  height?: number;
}

/** Draw a single crisp amphiphilic surfactant molecule (hydrophilic head + zig-zag hydrophobic tail) */
function SurfactantUnit({
  hx,
  hy,
  angleDeg,
  tailLen,
  headR,
  highlightHead,
  highlightTail,
  opacity = 1,
}: {
  hx: number;
  hy: number;
  angleDeg: number;
  tailLen: number;
  headR: number;
  highlightHead?: boolean;
  highlightTail?: boolean;
  opacity?: number;
}) {
  // Tail points along +X in local coords from (headR * 0.7, 0) to (headR * 0.7 + tailLen, 0)
  const startX = headR * 0.65;
  const segs = 4;
  const step = tailLen / segs;
  const amp = headR * 0.42;
  const pathParts: string[] = [`M ${startX.toFixed(1)} 0`];
  for (let i = 0; i < segs; i++) {
    const x1 = startX + step * (i + 0.5);
    const y1 = i % 2 === 0 ? -amp : amp;
    const x2 = startX + step * (i + 1);
    pathParts.push(`Q ${x1.toFixed(1)} ${y1.toFixed(1)} ${x2.toFixed(1)} 0`);
  }
  const tailD = pathParts.join(" ");

  const headFill = highlightHead ? YELLOW : BLUE;
  const tailStroke = highlightTail ? YELLOW : AMBER;

  return (
    <g transform={`translate(${hx.toFixed(1)}, ${hy.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`} opacity={opacity}>
      {/* Tail ink casing + inner core so zig-zag reads cleanly at 4x zoom */}
      <path d={tailD} fill="none" stroke={INK} strokeWidth={headR * 0.62} strokeLinecap="round" strokeLinejoin="round" />
      <path d={tailD} fill="none" stroke={tailStroke} strokeWidth={headR * 0.34} strokeLinecap="round" strokeLinejoin="round" />
      {/* Hydrophilic polar head sphere */}
      <circle cx={0} cy={0} r={headR} fill={headFill} stroke={INK} strokeWidth={2.4} />
      {/* Subtle 3-tone specular highlight */}
      <circle cx={-headR * 0.28} cy={-headR * 0.28} r={headR * 0.28} fill="#FFFFFF" opacity={0.45} />
    </g>
  );
}

/** Draw a bent polar H2O water molecule (104.5 deg H-O-H) */
function WaterMolecule({
  x,
  y,
  rotDeg = 0,
  scale = 1,
  highlight = false,
  opacity = 1,
}: {
  x: number;
  y: number;
  rotDeg?: number;
  scale?: number;
  highlight?: boolean;
  opacity?: number;
}) {
  const oFill = highlight ? YELLOW : BLUE;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rotDeg}) scale(${scale})`} opacity={opacity}>
      <circle cx={-12} cy={-10} r={7.5} fill="#E8F1FF" stroke={INK} strokeWidth={2} />
      <circle cx={12} cy={-10} r={7.5} fill="#E8F1FF" stroke={INK} strokeWidth={2} />
      <circle cx={0} cy={2} r={13} fill={oFill} stroke={INK} strokeWidth={2.2} />
      <circle cx={-4} cy={-2} r={3.5} fill="#FFFFFF" opacity={0.45} />
    </g>
  );
}

export const SabunMinyakCutaway2D: React.FC<SabunMinyakCutaway2DProps> = ({
  cutawayProgress = 0,
  surfactantProgress = 1,
  liftProgress = 0,
  rinseProgress = 0,
  flowPhase = 0,
  activePart = "none",
  mode = "assembly",
  width = 920,
  height = 920,
}) => {
  // -------------------------------------------------------------------------
  // MODE 2: CLOSE-UP AMPHIPHILIC SURFACTANT MOLECULE (Head vs Tail anatomy)
  // -------------------------------------------------------------------------
  if (mode === "molecule") {
    const highlightHead = activePart === "head";
    const highlightTail = activePart === "tail";
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 920 920"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible" }}
      >
        {/* Soft architectural pedestal plate under molecule */}
        {renderIsoBox(-200, -110, -28, 400, 220, 22, 460, 560, 0.95, {
          top: CERAMIC_TOP,
          front: CERAMIC_FRONT,
          right: CERAMIC_RIGHT,
        })}

        {/* Polar water zone (left) vs Non-polar oil zone (right) subtle indicator strips */}
        <rect x={118} y={328} width={250} height={240} rx={26} fill={BLUE} opacity={0.1} stroke={BLUE} strokeWidth={2} strokeDasharray="8 6" />
        <rect x={548} y={328} width={254} height={240} rx={26} fill={AMBER} opacity={0.12} stroke={AMBER} strokeWidth={2} strokeDasharray="8 6" />

        {/* Surrounding H2O molecules on the left (polar) */}
        <WaterMolecule x={176} y={392} rotDeg={-18} scale={1.15} highlight={activePart === "water"} />
        <WaterMolecule x={198} y={504} rotDeg={24} scale={1.05} highlight={activePart === "water"} />

        {/* Oil droplet cluster on the right (non-polar) */}
        <ellipse cx={704} cy={448} rx={76} ry={66} fill={AMBER} stroke={INK} strokeWidth={3} />
        <ellipse cx={682} cy={424} rx={26} ry={18} fill="#FFE28A" opacity={0.55} />

        {/* Hero Surfactant Molecule bridging Water (left) and Oil (right) */}
        <SurfactantUnit
          hx={318}
          hy={448}
          angleDeg={0}
          tailLen={300}
          headR={62}
          highlightHead={highlightHead}
          highlightTail={highlightTail}
        />

        {/* Polarity +/- micro markers on hydrophilic head */}
        <text x={318} y={459} textAnchor="middle" fill={highlightHead ? INK : "#FFFFFF"} fontSize={36} fontWeight={900} fontFamily="Inter, sans-serif">
          −
        </text>
      </svg>
    );
  }

  // -------------------------------------------------------------------------
  // MODE 1: MAIN ISOMETRIC CERAMIC PLATE + OIL DROPLET + MICELLE CUTAWAY
  // -------------------------------------------------------------------------
  const ox = 460;
  const oy = 620;
  const s = 1.0;

  // Lift & rinse offset for the oil droplet + micelle assembly
  const liftY = liftProgress * 175;
  const rinseX = rinseProgress * 185;
  const oilCx = 460 + rinseX;
  const oilCy = 492 - liftY;
  const oilR = 76;

  // Surfactant radial arrangement around oil droplet (12 units forming cutaway ring)
  // Upper-back & side surfactants wrap completely; front-bottom cap belongs to Shell_Front
  const backAngles = [-165, -135, -105, -75, -45, -15, 15, 165];
  const frontAngles = [45, 75, 105, 135];

  // No-blink Shell_Front opacity: when cutawayProgress > 0, starts <= 0.22 and fades to 0
  const shellFrontOpacity =
    cutawayProgress <= 0 ? 1 : Math.max(0, 0.22 * (1 - cutawayProgress));
  const shellFrontOffsetY = cutawayProgress * 70;

  const dashOffset = -(flowPhase * 28) % 56;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 920 920"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* 1. SHELL_BACK: Isometric Ceramic Plate Cutaway Base (MCB Light Grey) */}
      <g id="Shell_Back">
        {/* Main ceramic slab */}
        {renderIsoBox(-210, -170, -42, 420, 340, 42, ox, oy, s, {
          top: CERAMIC_TOP,
          front: CERAMIC_FRONT,
          right: CERAMIC_RIGHT,
          sw: 2.4,
        })}
        {/* Raised back-left ceramic rim */}
        {renderIsoBox(-210, -170, 0, 420, 26, 20, ox, oy, s, {
          top: "#ECEEEC",
          front: CERAMIC_CUT,
          right: CERAMIC_RIGHT,
          sw: 2.2,
        })}
        {/* Raised back-right ceramic rim */}
        {renderIsoBox(-210, -144, 0, 26, 314, 20, ox, oy, s, {
          top: "#ECEEEC",
          front: CERAMIC_FRONT,
          right: CERAMIC_CUT,
          sw: 2.2,
        })}
        {/* Subtle cross-section hatch lines on front cutaway face of ceramic */}
        <line
          x1={iso(-190, 170, -34, ox, oy, s)[0]}
          y1={iso(-190, 170, -34, ox, oy, s)[1]}
          x2={iso(190, 170, -34, ox, oy, s)[0]}
          y2={iso(190, 170, -34, ox, oy, s)[1]}
          stroke={INK}
          strokeWidth={1.2}
          strokeDasharray="6 6"
          opacity={0.35}
        />
      </g>

      {/* 2. Residual grease shadow on plate (fades as oil lifts) */}
      <ellipse
        cx={460}
        cy={535}
        rx={106 * (1 - liftProgress * 0.45)}
        ry={44 * (1 - liftProgress * 0.45)}
        fill={AMBER}
        opacity={Math.max(0.08, 0.34 * (1 - liftProgress * 0.85))}
      />

      {/* 3. Animated Water Flow Streams (marching dashes) */}
      <g id="Water_Flow" opacity={activePart === "water" || activePart === "rinse" || rinseProgress > 0 ? 0.95 : 0.62}>
        <path
          d={`M 140 430 Q 300 390 460 ${430 - liftY * 0.5} T 790 ${370 - liftY * 0.4}`}
          fill="none"
          stroke={activePart === "water" ? YELLOW : BLUE}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="16 12"
          strokeDashoffset={dashOffset}
        />
        <path
          d={`M 160 510 Q 320 470 480 ${500 - liftY * 0.45} T 800 ${450 - liftY * 0.35}`}
          fill="none"
          stroke={BLUE}
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray="14 14"
          strokeDashoffset={dashOffset * 1.15}
          opacity={0.8}
        />
      </g>

      {/* 4. Polar H2O molecules surrounding the micelle */}
      <g id="Water_Molecules">
        <WaterMolecule x={256 + rinseX * 0.4} y={372 - liftY * 0.4} rotDeg={-15} scale={1.05} highlight={activePart === "water"} />
        <WaterMolecule x={672 + rinseX * 0.5} y={360 - liftY * 0.5} rotDeg={22} scale={1.05} highlight={activePart === "water"} />
        <WaterMolecule x={304 + rinseX * 0.3} y={288 - liftY * 0.6} rotDeg={10} scale={0.95} highlight={activePart === "water"} />
        <WaterMolecule x={622 + rinseX * 0.4} y={276 - liftY * 0.6} rotDeg={-25} scale={0.95} highlight={activePart === "water"} />
      </g>

      {/* 5. OIL DROPLET + MICELLE INTERIOR (Back/Side Surfactants + Oil Core) */}
      <g id="Micelle_Assembly">
        {/* Back & side surfactants docked radially into oil core */}
        {surfactantProgress > 0.02 &&
          backAngles.map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            // Slide in radially as surfactantProgress goes 0 -> 1
            const radialDist = oilR + 74 + (1 - surfactantProgress) * 115;
            const hx = oilCx + Math.cos(rad) * radialDist;
            const hy = oilCy + Math.sin(rad) * radialDist;
            // Tail points inward toward (oilCx, oilCy) -> angleDeg = deg + 180
            return (
              <SurfactantUnit
                key={`back-${idx}`}
                hx={hx}
                hy={hy}
                angleDeg={deg + 180}
                tailLen={78}
                headR={20}
                highlightHead={activePart === "head" || activePart === "micelle"}
                highlightTail={activePart === "tail"}
                opacity={Math.min(1, surfactantProgress * 1.4)}
              />
            );
          })}

        {/* Hero Oil Core Droplet */}
        <g id="Oil_Core">
          <circle
            cx={oilCx}
            cy={oilCy}
            r={oilR}
            fill={activePart === "oil" ? RED : AMBER}
            stroke={INK}
            strokeWidth={3.2}
          />
          {/* Inner glossy highlight */}
          <ellipse
            cx={oilCx - 22}
            cy={oilCy - 24}
            rx={24}
            ry={15}
            transform={`rotate(-25 ${(oilCx - 22).toFixed(1)} ${(oilCy - 24).toFixed(1)})`}
            fill="#FFE699"
            opacity={0.6}
          />
          {/* Cutaway cross-section ring showing embedded tail tips */}
          {surfactantProgress > 0.65 && (
            <circle
              cx={oilCx}
              cy={oilCy}
              r={oilR - 14}
              fill="none"
              stroke={INK}
              strokeWidth={1.6}
              strokeDasharray="5 5"
              opacity={0.45}
            />
          )}
        </g>

        {/* Front-bottom surfactants (peel away as part of Shell_Front cutaway) */}
        {surfactantProgress > 0.02 && shellFrontOpacity > 0.01 && (
          <g id="Shell_Front" opacity={shellFrontOpacity} transform={`translate(0, ${shellFrontOffsetY.toFixed(1)})`}>
            {/* Translucent front micelle hemisphere cap */}
            <path
              d={`M ${(oilCx - 148).toFixed(1)} ${oilCy.toFixed(1)} A 148 148 0 0 0 ${(oilCx + 148).toFixed(1)} ${oilCy.toFixed(1)}`}
              fill={BLUE}
              fillOpacity={0.14}
              stroke={BLUE}
              strokeWidth={2.5}
              strokeDasharray="8 6"
            />
            {frontAngles.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const radialDist = oilR + 74 + (1 - surfactantProgress) * 115;
              const hx = oilCx + Math.cos(rad) * radialDist;
              const hy = oilCy + Math.sin(rad) * radialDist;
              return (
                <SurfactantUnit
                  key={`front-${idx}`}
                  hx={hx}
                  hy={hy}
                  angleDeg={deg + 180}
                  tailLen={64}
                  headR={20}
                  highlightHead={activePart === "head" || activePart === "micelle"}
                  highlightTail={activePart === "tail"}
                  opacity={Math.min(1, surfactantProgress * 1.4)}
                />
              );
            })}
          </g>
        )}
      </g>

      {/* 6. Active green rinse checkmark/clean gleam on plate when lifted */}
      {liftProgress > 0.6 && (
        <g opacity={(liftProgress - 0.6) / 0.4}>
          <path
            d="M 432 544 L 452 562 L 494 522"
            fill="none"
            stroke={GREEN}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
};
