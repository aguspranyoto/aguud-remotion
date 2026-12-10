import React from "react";
import {
  boxCorners,
  circleRing,
  cylinder,
  fitProjection,
  iso,
  Line,
  onTop,
  pathOf,
  Projection,
  slabOf,
  Solid,
  type Point3,
} from "../../kits/anatomy";

export type DispenserAnatomyProps = {
  /** Isometric camera azimuth in degrees (default 40) */
  azimuth?: number;
  /** Isometric camera elevation in degrees (default 24) */
  elevation?: number;
  /** Zoom multiplier around (0, 0, focusZ) */
  zoom: number;
  /** World Z coordinate (mm) centered in the frame (0..1030) */
  focusZ: number;
  /** 0 = closed front door/casing, 1 = front casing peeled away (monotonic, no-blink) */
  shellFrontPeel: number;
  /** 0 = assembled, 1 = staggered exploded teardown */
  apart: number;
  /** 0..1 highlight on suction pipe, diaphragm pump & check valve */
  pumpHighlight: number;
  /** 0..1 highlight on upper reservoir & float switch */
  floatHighlight: number;
  /** 0..1 highlight on hot tank, heating element & thermostat */
  hotHighlight: number;
  /** 0..1 highlight on cold tank, copper evaporator & compressor */
  coldHighlight: number;
  /** 0..1 water flow intensity (gallon -> pump -> reservoir -> tanks -> faucets) */
  flowProgress: number;
  /** 0..1 float switch height (0 = low/pump ON, 1 = full/pump OFF) */
  floatLevel: number;
  /** Current Remotion frame (drives marching-dash water/heat flow) */
  frame: number;
};

// Photo-measured dimensions in mm (Sharp SWD-75EHL / Miyako WDP-300 / Sanken HWD: 320 x 360 x 1030 mm)
const W = 320;
const D = 360;
const H = 1030;
const WALL = 14;

function smoothstep(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function makeProjection(
  azimuth: number,
  elevation: number,
  zoom: number,
  focusZ: number
): Projection {
  const baseP = fitProjection(
    boxCorners({ x: -W / 2, y: -D / 2, w: W, d: D, r: 0 }, 0, H),
    1080,
    1920,
    { pad: 195, headroom: 220, azimuth, elevation }
  );
  const focusScreen = iso([0, 0, focusZ], baseP);
  return {
    ...baseP,
    scale: baseP.scale * zoom,
    origin: [
      540 + (baseP.origin[0] - focusScreen[0]) * zoom,
      1055 + (baseP.origin[1] - focusScreen[1]) * zoom,
    ],
  };
}

function polyline3D(pts: Point3[], p: Projection): string {
  return pathOf(
    pts.map((pt) => iso(pt, p)),
    false
  );
}

export const DispenserAnatomy: React.FC<DispenserAnatomyProps> = ({
  azimuth = 40,
  elevation = 24,
  zoom,
  focusZ,
  shellFrontPeel,
  apart,
  pumpHighlight,
  floatHighlight,
  hotHighlight,
  coldHighlight,
  flowProgress,
  floatLevel,
  frame,
}) => {
  const p = makeProjection(azimuth, elevation, zoom, focusZ);

  // Staggered explode offsets (mm)
  const ex = (delay: number, travel: number) =>
    travel * smoothstep(delay * 0.4, delay * 0.4 + 0.55, apart);

  const zBase = ex(0.0, -30);
  const zGallon = ex(0.1, -18);
  const zComp = ex(0.15, -10);
  const zPump = ex(0.25, 8);
  const zTanks = ex(0.4, 24);
  const zReservoir = ex(0.55, 48);
  const zTopCap = ex(0.72, 76);

  // No-blink cutaway peel: front panel slides slightly forward (+Y toward viewer) and fades monotonically
  const peelT = Math.max(0, Math.min(1, shellFrontPeel));
  const frontOpacity = peelT <= 0 ? 1 : Math.max(0, 0.22 * (1 - peelT));
  const frontShift = peelT * 65;

  // Shell_Back: base foot, back/left walls, middle shelf
  const baseFoot = slabOf({ x: -W / 2, y: -D / 2, w: W, d: D, r: 16 }, zBase, 26, p);
  const backWall = slabOf({ x: -W / 2, y: -D / 2, w: W, d: WALL, r: 4 }, 26, H - 56, p);
  const leftWall = slabOf({ x: -W / 2, y: -D / 2, w: WALL, d: D, r: 4 }, 26, H - 56, p);
  const midShelf = slabOf(
    { x: -W / 2 + WALL, y: -D / 2 + WALL, w: W - WALL * 2, d: D - WALL * 2, r: 6 },
    548,
    18,
    p
  );

  // Rear Condenser Grille (heat-dissipation wire-tube bars at back -Y)
  const condenserLines: string[] = [];
  for (let z = 90; z <= 500; z += 45) {
    condenserLines.push(
      polyline3D(
        [
          [-120, -D / 2 + 22, z],
          [120, -D / 2 + 22, z],
        ],
        p
      )
    );
  }

  // Mini Compressor (bottom-rear, right side)
  const compressor = cylinder(72, -88, 54, 28 + zComp, 132, p, 28, 6);

  // 19L Gallon Jug (front-left lower cabinet, Ø252mm x H460mm)
  const gx = -18;
  const gy = 22;
  const gallonBody = cylinder(gx, gy, 124, 28 + zGallon, 332, p, 36, 8);
  const gallonShoulder = cylinder(gx, gy, 82, 355 + zGallon, 70, p, 32, 8);
  const gallonNeck = cylinder(gx, gy, 28, 425 + zGallon, 62, p, 24);
  const gallonCap = cylinder(gx, gy, 34, 482 + zGallon, 32, p, 24, 2);
  const gallonRibs = [130, 210, 290].map((rz) =>
    onTop(circleRing(gx, gy, 125, 36), rz + zGallon, p, true)
  );

  // Electric Diaphragm Pump + One-Way Check Valve
  const pumpBody = slabOf(
    { x: 46, y: -18, w: 84, d: 66, r: 10 },
    442 + zPump,
    74,
    p
  );
  const checkValve = cylinder(88, 15, 16, 518 + zPump, 36, p, 20, 2);

  // Cold Tank (left-back upper middle) + Copper Evaporator Coil
  const coldX = -66;
  const coldY = -42;
  const coldTank = cylinder(coldX, coldY, 64, 585 + zTanks, 215, p, 32, 5);
  const evapCoils = [615, 650, 685, 720, 755].map((cz) =>
    onTop(circleRing(coldX, coldY, 69, 32), cz + zTanks, p, true)
  );

  // Hot Tank (right-back upper middle) + Band Heating Element + Bimetal Thermostat
  const hotX = 66;
  const hotY = -42;
  const hotTank = cylinder(hotX, hotY, 52, 585 + zTanks, 198, p, 32, 5);
  const heaterBand = cylinder(hotX, hotY, 56, 608 + zTanks, 58, p, 32);
  const thermostat = slabOf(
    { x: hotX + 38, y: hotY - 16, w: 26, d: 30, r: 4 },
    690 + zTanks,
    44,
    p
  );

  // Upper Buffer Reservoir + Float Switch
  const reservoir = slabOf(
    { x: -102, y: -92, w: 204, d: 120, r: 12 },
    838 + zReservoir,
    98,
    p
  );
  const floatZ = 860 + floatLevel * 42 + zReservoir;
  const floatBall = cylinder(0, -32, 22, floatZ, 28, p, 24, 4);

  // Front Dispensing Bay: Drip Tray + Anchored Faucet Manifold + 3 Spouts
  const dripTray = slabOf({ x: -116, y: 58, w: 232, d: 104, r: 8 }, 566, 22, p);
  const faucetBar = slabOf({ x: -118, y: 12, w: 236, d: 152, r: 6 }, 776, 16, p);
  const faucetHot = cylinder(-64, 118, 12, 742, 36, p, 18);
  const faucetNorm = cylinder(0, 118, 12, 742, 36, p, 18);
  const faucetCold = cylinder(64, 118, 12, 742, 36, p, 18);

  // Top Cap & Push Buttons
  const topCap = slabOf({ x: -W / 2, y: -D / 2, w: W, d: D, r: 16 }, 970 + zTopCap, 32, p);
  const btnHot = slabOf({ x: -86, y: 80, w: 46, d: 44, r: 6 }, 1002 + zTopCap, 14, p);
  const btnNorm = slabOf({ x: -23, y: 80, w: 46, d: 44, r: 6 }, 1002 + zTopCap, 14, p);
  const btnCold = slabOf({ x: 40, y: 80, w: 46, d: 44, r: 6 }, 1002 + zTopCap, 14, p);

  // Removable Front Shell (Shell_Front) — lower cabinet door + upper dark bezel
  const frontDoor = slabOf(
    { x: -W / 2 + 4, y: D / 2 - WALL + frontShift, w: W - 8, d: WALL, r: 6 },
    26,
    528,
    p
  );
  const frontUpperBezel = slabOf(
    { x: -W / 2 + 4, y: D / 2 - WALL + frontShift, w: W - 8, d: WALL, r: 6 },
    780,
    218,
    p
  );

  // Internal Tubing / Flow Paths
  const suctionPipePath = polyline3D(
    [
      [gx, gy, 56 + zGallon],
      [gx, gy, 505 + zGallon],
      [48, 15, 505 + zPump],
    ],
    p
  );
  const riserPipePath = polyline3D(
    [
      [88, 15, 554 + zPump],
      [88, -32, 620 + zPump],
      [88, -32, 895 + zReservoir],
      [35, -32, 895 + zReservoir],
    ],
    p
  );
  const coldFeedPath = polyline3D(
    [
      [coldX, coldY, 840 + zReservoir],
      [coldX, coldY, 800 + zTanks],
    ],
    p
  );
  const hotFeedPath = polyline3D(
    [
      [hotX, hotY, 840 + zReservoir],
      [hotX, hotY, 783 + zTanks],
    ],
    p
  );
  const coldOutPath = polyline3D(
    [
      [coldX, coldY, 770 + zTanks],
      [64, 118, 778],
    ],
    p
  );
  const hotOutPath = polyline3D(
    [
      [hotX, hotY, 760 + zTanks],
      [-64, 118, 778],
    ],
    p
  );

  const dashOffset = -(frame * 3.2);

  return (
    <svg
      className="iso"
      data-theme="light"
      viewBox="0 0 1080 1920"
      width={1080}
      height={1920}
      style={{ position: "absolute", inset: 0, overflow: "visible" }}
    >
      {/* 1. Shell_Back: base, back/left walls, rear condenser */}
      <Solid paths={baseFoot} mat="rubber" tone="hi" />
      <Solid paths={backWall} mat="steel" tone="hi" />
      <Solid paths={leftWall} mat="steel" tone="hi" />

      <g opacity={0.7}>
        {condenserLines.map((d, i) => (
          <Line key={i} d={d} tone="mid" strokeWidth={2.2} />
        ))}
      </g>

      {/* 2. Mini Compressor (bottom rear) */}
      <Solid
        paths={compressor}
        mat={coldHighlight > 0.4 ? "water" : "rubber"}
        lit={coldHighlight > 0.4}
        tone="hi"
        halo
      />

      {/* 3. 19L Gallon Jug (lower cabinet) */}
      <Solid paths={gallonBody} mat="water" opacity={0.86} tone="hi" halo />
      <Solid paths={gallonShoulder} mat="water" opacity={0.82} tone="hi" />
      <Solid paths={gallonNeck} mat="ice" opacity={0.9} tone="hi" />
      {gallonRibs.map((d, i) => (
        <Line key={i} d={d} tone="blue" strokeWidth={1.6} opacity={0.55} />
      ))}
      <Solid paths={gallonCap} mat="steel" tone="hi" />

      {/* 4. Middle structural shelf */}
      <Solid paths={midShelf} mat="steel" tone="hi" />

      {/* 5. Electric Diaphragm Pump + One-Way Check Valve */}
      <Solid
        paths={pumpBody}
        mat={pumpHighlight > 0.4 ? "copper" : "rubber"}
        lit={pumpHighlight > 0.4}
        tone="hi"
        halo
      />
      <Solid
        paths={checkValve}
        mat={pumpHighlight > 0.4 ? "gasket" : "steel"}
        lit={pumpHighlight > 0.4}
        tone="hi"
      />

      {/* 6. Cold Tank + Copper Evaporator Coil */}
      <Solid
        paths={coldTank}
        mat={coldHighlight > 0.4 ? "water" : "steel"}
        lit={coldHighlight > 0.4}
        tone="hi"
        halo
      />
      {evapCoils.map((d, i) => (
        <Line
          key={i}
          d={d}
          tone={coldHighlight > 0.4 ? "blue" : "hi"}
          strokeWidth={3.4}
          opacity={0.95}
        />
      ))}

      {/* 7. Hot Tank + Band Heating Element + Bimetal Thermostat */}
      <Solid paths={hotTank} mat="steel" lit={hotHighlight > 0.4} tone="hi" halo />
      <Solid paths={heaterBand} mat="copper" lit={hotHighlight > 0.4} tone="hi" />
      {hotHighlight > 0.2 && (
        <path d={heaterBand.fill} fill="#E5484D" opacity={0.42 * hotHighlight} />
      )}
      <Solid
        paths={thermostat}
        mat={hotHighlight > 0.4 ? "gasket" : "rubber"}
        lit={hotHighlight > 0.4}
        tone="hi"
      />

      {/* 8. Upper Buffer Reservoir + Float Switch */}
      <Solid
        paths={reservoir}
        mat="ice"
        opacity={0.88}
        lit={floatHighlight > 0.4}
        tone="hi"
        halo
      />
      <Solid
        paths={floatBall}
        mat={floatHighlight > 0.4 ? "copper" : "gasket"}
        lit={floatHighlight > 0.4}
        tone="hi"
      />

      {/* 9. Dispensing Bay: Drip Tray + Anchored Faucet Manifold + 3 Spouts */}
      <Solid paths={dripTray} mat="rubber" tone="hi" />
      <Solid paths={faucetBar} mat="steel" tone="hi" />
      <Solid paths={faucetHot} mat="copper" tone="hi" />
      <Solid paths={faucetNorm} mat="steel" tone="hi" />
      <Solid paths={faucetCold} mat="water" tone="hi" />

      {/* 10. Animated Water & Thermal Flow Paths */}
      <g>
        <path
          d={suctionPipePath}
          fill="none"
          stroke="#16171B"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.22}
        />
        <path
          d={riserPipePath}
          fill="none"
          stroke="#16171B"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.22}
        />
        {flowProgress > 0.05 && (
          <>
            <path
              d={suctionPipePath}
              fill="none"
              stroke="#3E63DD"
              strokeWidth={4.5}
              strokeDasharray="14 10"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              opacity={flowProgress}
            />
            <path
              d={riserPipePath}
              fill="none"
              stroke="#3E63DD"
              strokeWidth={4.5}
              strokeDasharray="14 10"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              opacity={flowProgress}
            />
            <path
              d={coldFeedPath}
              fill="none"
              stroke="#3E63DD"
              strokeWidth={4}
              strokeDasharray="10 8"
              strokeDashoffset={dashOffset}
              opacity={flowProgress}
            />
            <path
              d={hotFeedPath}
              fill="none"
              stroke="#3E63DD"
              strokeWidth={4}
              strokeDasharray="10 8"
              strokeDashoffset={dashOffset}
              opacity={flowProgress}
            />
            <path
              d={coldOutPath}
              fill="none"
              stroke="#3E63DD"
              strokeWidth={3.8}
              strokeDasharray="10 8"
              strokeDashoffset={dashOffset}
              opacity={flowProgress * (0.4 + 0.6 * coldHighlight)}
            />
            <path
              d={hotOutPath}
              fill="none"
              stroke="#E5484D"
              strokeWidth={3.8}
              strokeDasharray="10 8"
              strokeDashoffset={dashOffset}
              opacity={flowProgress * (0.4 + 0.6 * hotHighlight)}
            />
          </>
        )}
      </g>

      {/* 11. Top Cap & Push Buttons */}
      <Solid paths={topCap} mat="steel" tone="hi" />
      <Solid paths={btnHot} mat="copper" tone="hi" />
      <Solid paths={btnNorm} mat="steel" tone="hi" />
      <Solid paths={btnCold} mat="water" tone="hi" />

      {/* 12. Shell_Front: Removable front door & bezel (no-blink monotonic peel) */}
      {frontOpacity > 0.01 && (
        <g opacity={frontOpacity}>
          <Solid paths={frontDoor} mat="steel" tone="hi" />
          <Solid paths={frontUpperBezel} mat="rubber" tone="hi" />
        </g>
      )}
    </svg>
  );
};
