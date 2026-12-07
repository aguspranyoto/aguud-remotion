import React from "react";
import {
  annularArcRing,
  boxCorners,
  cylinder,
  depthOf,
  Dots,
  extrude,
  fitProjection,
  haloOf,
  iso,
  knurl,
  Line,
  Projection,
  radialTicks,
  ring,
  segment,
  sideArc,
  slabOf,
  Solid,
  towardViewer,
  Wire,
  type Flat,
  type Point3,
} from "../../kits/anatomy";

const RADIANS = Math.PI / 180;

export type TumblerAnatomyProps = {
  /** Isometric camera azimuth in degrees (default 45) */
  azimuth: number;
  /** Isometric camera elevation in degrees (default 28) */
  elevation?: number;
  /** Zoom multiplier around (0, 0, focusZ) */
  zoom: number;
  /** World Z coordinate (mm) centered in the frame */
  focusZ: number;
  /** 0 = closed outer shell, 1 = front cutaway panel peeled forward & faded */
  shellFrontPeel: number;
  /** 0 = assembled, 1 = staggered vertical exploded teardown */
  apart: number;
  /** 0..1 highlight on copper thermal shield & vacuum gap */
  copperHighlight: number;
  /** 0..1 highlight on cold water & ice cubes */
  waterHighlight: number;
  /** 0..1 visibility/intensity of external red heat rays */
  heatProgress: number;
  /** Vertical bob offset (mm) for floating ice cubes */
  iceBobMm: number;
  /** Current Remotion frame (drives deterministic dashed heat flow) */
  frame: number;
};

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Staggered explode offsets (mm) matching Anatomy Reveal's `explodeValues` rhythm:
 * outer/top parts lead, inner core parts follow.
 */
function explodeOffsets(apart: number) {
  const s = (delay: number, travel: number) => {
    const t = smoothstep(delay * 0.45, delay * 0.45 + 0.55, apart);
    return travel * t;
  };
  return {
    gripPad: s(0.0, -34),
    baseCup: s(0.08, -22),
    outerShell: s(0.16, -6),
    copper: s(0.24, 12),
    innerWall: s(0.32, 28),
    water: s(0.42, 46),
    neck: s(0.54, 68),
    gasket: s(0.68, 88),
    lid: s(0.82, 112),
  };
}

function makeProjection(
  azimuth: number,
  elevation: number,
  zoom: number,
  focusZ: number
): Projection {
  const baseP = fitProjection(
    boxCorners({ x: -46, y: -46, w: 92, d: 92, r: 0 }, 0, 215),
    1080,
    1920,
    {
      pad: 225,
      headroom: 210,
      azimuth,
      elevation,
    }
  );
  const focusScreen = iso([0, 0, focusZ], baseP);
  return {
    ...baseP,
    scale: baseP.scale * zoom,
    origin: [
      540 + (baseP.origin[0] - focusScreen[0]) * zoom,
      1090 + (baseP.origin[1] - focusScreen[1]) * zoom,
    ],
  };
}

export const TumblerAnatomy: React.FC<TumblerAnatomyProps> = ({
  azimuth,
  elevation = 28,
  zoom,
  focusZ,
  shellFrontPeel,
  apart,
  copperHighlight,
  waterHighlight,
  heatProgress,
  iceBobMm,
  frame,
}) => {
  const P = makeProjection(azimuth, elevation, zoom, focusZ);
  const dz = explodeOffsets(apart);
  const [vx, vy] = towardViewer(P);
  const thetaV = Math.atan2(vy, vx) / RADIANS;

  // Cutaway window spans [thetaV - 52°, thetaV + 52°] facing the viewer.
  // Back wall is split at ±90° (the exact outer silhouette) so Cold_Water sits
  // cleanly in front of the back half and behind the front-left/right wings.
  const openHalf = 52;
  const backStart = thetaV + 90;
  const backEnd = thetaV + 270;
  const wingLeftStart = thetaV + openHalf;
  const wingLeftEnd = thetaV + 90;
  const wingRightStart = thetaV + 270;
  const wingRightEnd = thetaV + 360 - openHalf;
  const frontStart = thetaV - openHalf;
  const frontEnd = thetaV + openHalf;

  // Dimensions in mm (real 600 ml double-wall vacuum tumbler)
  const rOuter = 38;
  const rOuterIn = 35.4;
  const rCopperOut = 32.0;
  const rCopperIn = 30.6;
  const rInnerOut = 30.6;
  const rInner = 28.0;
  const rWater = 26.8;

  // Halo under base
  const haloPath = haloOf({ x: -38, y: -38, w: 76, d: 76, r: 38 }, 0, 4, P);

  // Assembly 1: Bottom rubber grip pad + steel base cup
  const gripPadPaths = cylinder(0, 0, 33, dz.gripPad, 4, P, 48, 0.8);
  const gripRing = ring(0, 0, 24, dz.gripPad + 4, P, 36);
  const gripTicks = radialTicks(0, 0, 29, 24, 4, dz.gripPad + 4, [2.2, 4.2], P);

  const baseCupPaths = cylinder(0, 0, rOuter, 4 + dz.baseCup, 10, P, 56, 1.2);
  const baseSeam = sideArc(0, 0, rOuter, 9 + dz.baseCup, P, 40);
  const getterRing = ring(0, 0, 8, 14 + dz.baseCup, P, 24);
  const getterDot = iso([0, 0, 14 + dz.baseCup], P);

  // Assembly 2: Outer stainless shell (back half + 2 front wings)
  const outerBackPaths = extrude(
    annularArcRing(0, 0, rOuter, rOuterIn, backStart, backEnd, 24),
    14 + dz.outerShell,
    160,
    P,
    { convex: false }
  );
  const outerWingLeftPaths = extrude(
    annularArcRing(0, 0, rOuter, rOuterIn, wingLeftStart, wingLeftEnd, 10),
    14 + dz.outerShell,
    160,
    P,
    { convex: false }
  );
  const outerWingRightPaths = extrude(
    annularArcRing(0, 0, rOuter, rOuterIn, wingRightStart, wingRightEnd, 10),
    14 + dz.outerShell,
    160,
    P,
    { convex: false }
  );
  const outerSeamLow = sideArc(0, 0, rOuter, 26 + dz.outerShell, P, 40);
  const outerSeamHigh = sideArc(0, 0, rOuter, 160 + dz.outerShell, P, 40);

  // Assembly 3: Copper thermal shield lining
  const copperBackPaths = extrude(
    annularArcRing(0, 0, rCopperOut, rCopperIn, backStart, backEnd, 22),
    18 + dz.copper,
    148,
    P,
    { convex: false }
  );
  const copperWingLeftPaths = extrude(
    annularArcRing(0, 0, rCopperOut, rCopperIn, wingLeftStart, wingLeftEnd, 8),
    18 + dz.copper,
    148,
    P,
    { convex: false }
  );
  const copperWingRightPaths = extrude(
    annularArcRing(0, 0, rCopperOut, rCopperIn, wingRightStart, wingRightEnd, 8),
    18 + dz.copper,
    148,
    P,
    { convex: false }
  );
  const copperBands = [54, 100, 146].map((zBand) =>
    sideArc(0, 0, rCopperOut, zBand + dz.copper, P, 36)
  );

  // Assembly 4: Inner stainless chamber
  const innerFloorPaths = cylinder(0, 0, rInner, 20 + dz.innerWall, 4, P, 44);
  const innerBackPaths = extrude(
    annularArcRing(0, 0, rInnerOut, rInner, backStart, backEnd, 22),
    20 + dz.innerWall,
    150,
    P,
    { convex: false }
  );
  const innerWingLeftPaths = extrude(
    annularArcRing(0, 0, rInnerOut, rInner, wingLeftStart, wingLeftEnd, 8),
    20 + dz.innerWall,
    150,
    P,
    { convex: false }
  );
  const innerWingRightPaths = extrude(
    annularArcRing(0, 0, rInnerOut, rInner, wingRightStart, wingRightEnd, 8),
    20 + dz.innerWall,
    150,
    P,
    { convex: false }
  );

  // Interior measurement ticks on the back inner wall
  const innerMeasureTicks = [45, 70, 95, 120, 145].map((zTick) => {
    const a = (thetaV + 180) * RADIANS;
    const p1: Point3 = [
      (rInner - 0.2) * Math.cos(a),
      (rInner - 0.2) * Math.sin(a),
      zTick + dz.innerWall,
    ];
    const a2 = (thetaV + 194) * RADIANS;
    const p2: Point3 = [
      (rInner - 0.2) * Math.cos(a2),
      (rInner - 0.2) * Math.sin(a2),
      zTick + dz.innerWall,
    ];
    return segment(p1, p2, P);
  });

  // Assembly 5: Cold water column + 4 beveled ice cubes sorted by depth
  const waterTopZ = 128 + dz.water;
  const waterPaths = cylinder(0, 0, rWater, 24 + dz.water, 104, P, 48, 0.8);
  const waterMeniscus1 = ring(0, 0, rWater - 4, waterTopZ, P, 36);
  const waterMeniscus2 = ring(0, 0, rWater - 11, waterTopZ, P, 28);

  const iceSpecs = [
    { x: -11, y: -7, z: 121 + iceBobMm, w: 11, d: 11, h: 11, r: 2.2 },
    { x: 2, y: -12, z: 124 - iceBobMm * 0.7, w: 10, d: 10, h: 10, r: 2.0 },
    { x: -9, y: 5, z: 123 + iceBobMm * 0.5, w: 10.5, d: 10.5, h: 10.5, r: 2.0 },
    { x: 3, y: 2, z: 120 - iceBobMm * 0.9, w: 11.5, d: 11.5, h: 11.5, r: 2.2 },
  ]
    .map((cube) => ({
      ...cube,
      depth: depthOf(
        [cube.x + cube.w / 2, cube.y + cube.d / 2, cube.z + dz.water],
        P
      ),
      paths: slabOf(
        { x: cube.x, y: cube.y, w: cube.w, d: cube.d, r: cube.r },
        cube.z + dz.water,
        cube.h,
        P,
        4,
        0.7
      ),
    }))
    .sort((a, b) => a.depth - b.depth);

  // Assembly 6: Threaded stainless neck collar + silicone O-ring gasket
  // Start/end full 360° rings at the back (thetaV + 180°) so the radial join is hidden behind
  const neckPaths = extrude(
    annularArcRing(0, 0, 34.8, rInner, thetaV + 180, thetaV + 540, 40),
    172 + dz.neck,
    10,
    P,
    { convex: false }
  );
  const threadArcs = [174, 177, 180].map((zThread) =>
    sideArc(0, 0, 34.8, zThread + dz.neck, P, 36)
  );

  const gasketPaths = extrude(
    annularArcRing(0, 0, 34.5, 30.2, thetaV + 180, thetaV + 540, 40),
    182 + dz.gasket,
    6,
    P,
    { convex: false }
  );

  // Assembly 7: Screw-on lid, knurled grip band, and flip spout
  const lidPaths = cylinder(0, 0, 39.2, 188 + dz.lid, 16, P, 56, 1.4);
  const lidKnurls = knurl(0, 0, 39.2, 190 + dz.lid, 201 + dz.lid, 36, P, 0.5);
  const lidDeckRing = ring(0, 0, 30, 204 + dz.lid, P, 40);
  const spoutPaths = slabOf(
    { x: -7, y: -24, w: 14, d: 28, r: 4 },
    204 + dz.lid,
    7,
    P,
    5,
    0.8
  );
  const spoutHingeDots = [
    iso([-4.5, 2, 209 + dz.lid], P),
    iso([4.5, 2, 209 + dz.lid], P),
  ];
  const ventDot = [iso([0, -28, 204 + dz.lid], P)];

  // Removable Shell_Front cutaway arc (peels outward along towardViewer)
  const frontPeelDistance = shellFrontPeel * 68;
  const frontShift = [
    iso([vx * frontPeelDistance, vy * frontPeelDistance, 0], P)[0] -
      iso([0, 0, 0], P)[0],
    iso([vx * frontPeelDistance, vy * frontPeelDistance, 0], P)[1] -
      iso([0, 0, 0], P)[1],
  ];
  const shellFrontPaths = extrude(
    annularArcRing(0, 0, rOuter, rOuterIn, frontStart, frontEnd, 18),
    14 + dz.outerShell,
    160,
    P,
    { convex: false }
  );
  const shellFrontTransform = `translate(${frontShift[0].toFixed(1)} ${frontShift[1].toFixed(1)})`;

  // Vacuum gap clearance markers (visible on left & right cutaway wall gap)
  const gapAngleL = (thetaV + openHalf + 4) * RADIANS;
  const gapAngleR = (thetaV - openHalf - 4) * RADIANS;
  const gapR = (rOuterIn + rCopperOut) / 2;
  const gapLineL = segment(
    [gapR * Math.cos(gapAngleL), gapR * Math.sin(gapAngleL), 34 + dz.outerShell],
    [gapR * Math.cos(gapAngleL), gapR * Math.sin(gapAngleL), 152 + dz.outerShell],
    P
  );
  const gapLineR = segment(
    [gapR * Math.cos(gapAngleR), gapR * Math.sin(gapAngleR), 34 + dz.outerShell],
    [gapR * Math.cos(gapAngleR), gapR * Math.sin(gapAngleR), 152 + dz.outerShell],
    P
  );

  // External heat-ray deflection wires (approach outer wall & bounce away)
  const perpX = -vy;
  const perpY = vx;
  const heatRays = [-1, 1].flatMap((side) =>
    [68, 102, 136].map((zRay, idx) => {
      const wallX = side * perpX * (rOuter + 4);
      const wallY = side * perpY * (rOuter + 4);
      const startPt = iso(
        [
          side * perpX * 82 + vx * 10,
          side * perpY * 82 + vy * 10,
          zRay + 14 + dz.outerShell,
        ],
        P
      );
      const hitPt = iso(
        [wallX + vx * 6, wallY + vy * 6, zRay + dz.outerShell],
        P
      );
      const bouncePt = iso(
        [
          side * perpX * 76 + vx * 16,
          side * perpY * 76 + vy * 16,
          zRay - 22 + idx * 4 + dz.outerShell,
        ],
        P
      );
      return {
        key: `${side}-${idx}`,
        startPt,
        hitPt,
        bouncePt,
      };
    })
  );

  return (
    <div
      className="iso"
      data-theme="light"
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
      }}
    >
      <svg
        className="iso-svg"
        viewBox="0 0 1080 1920"
        width={1080}
        height={1920}
        aria-label="Anatomi Tumbler Vakum Dinding Ganda"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        {/* Ground shadow halo */}
        <path
          className="iso-halo"
          d={haloPath}
          opacity={0.26 * (1 - apart * 0.45)}
        />

        {/* Assembly 1: Bottom rubber grip pad & stainless base cup */}
        <Solid paths={gripPadPaths} mat="rubber" tone="hi" crease="faint">
          <Line d={gripRing} tone="faint" />
          <Line d={gripTicks.minor} tone="faint" />
          <Line d={gripTicks.major} tone="mid" />
        </Solid>

        <Solid paths={baseCupPaths} mat="steel" tone="hi" crease="mid">
          <Line d={baseSeam} tone="lo" />
          <Line d={getterRing} tone="mid" />
          <Dots points={[getterDot]} size={2.2} tone="hi" />
        </Solid>

        {/* Assembly 2..4 BACK HALVES (behind Cold_Water) */}
        <Solid paths={outerBackPaths} mat="steel" tone="hi" crease="mid" />
        <Solid
          paths={copperBackPaths}
          mat="copper"
          tone="hi"
          crease="mid"
          lit={copperHighlight > 0.5}
        />
        <Solid paths={innerFloorPaths} mat="steel" tone="mid" crease="faint" />
        <Solid paths={innerBackPaths} mat="steel" tone="hi" crease="mid">
          {innerMeasureTicks.map((d, i) => (
            <Line key={i} d={d} tone="lo" />
          ))}
        </Solid>

        {/* Assembly 5: Cold water column & depth-sorted beveled ice cubes */}
        <Solid
          paths={waterPaths}
          mat="water"
          tone="hi"
          crease="mid"
          lit={waterHighlight > 0.5}
        >
          <Line d={waterMeniscus1} tone="faint" />
          <Line d={waterMeniscus2} tone="faint" />
        </Solid>

        {iceSpecs.map((ice, idx) => (
          <Solid
            key={idx}
            paths={ice.paths}
            mat="ice"
            tone="hi"
            crease="mid"
            lit={waterHighlight > 0.6}
          />
        ))}

        {/* Assembly 2..4 FRONT-LEFT & FRONT-RIGHT WINGS (frame Cold_Water cleanly) */}
        <Solid paths={innerWingLeftPaths} mat="steel" tone="hi" crease="mid" />
        <Solid paths={innerWingRightPaths} mat="steel" tone="hi" crease="mid" />

        <Solid
          paths={copperWingLeftPaths}
          mat="copper"
          tone="hi"
          crease="mid"
          lit={copperHighlight > 0.5}
        />
        <Solid
          paths={copperWingRightPaths}
          mat="copper"
          tone="hi"
          crease="mid"
          lit={copperHighlight > 0.5}
        />

        <Solid paths={outerWingLeftPaths} mat="steel" tone="hi" crease="mid" />
        <Solid paths={outerWingRightPaths} mat="steel" tone="hi" crease="mid" />

        {/* Surface seams & foil bands when shell is open */}
        {copperBands.map((d, i) => (
          <Line
            key={`cu-${i}`}
            d={d}
            tone="lo"
            opacity={0.45 * (1 - apart * 0.4)}
          />
        ))}
        <Line d={outerSeamLow} tone="lo" opacity={0.65} />
        <Line d={outerSeamHigh} tone="lo" opacity={0.65} />

        {/* Vacuum gap clearance indicators */}
        {copperHighlight > 0.05 ? (
          <g opacity={copperHighlight}>
            <Line d={gapLineL} tone="lit" dotted />
            <Line d={gapLineR} tone="lit" dotted />
          </g>
        ) : null}

        {/* Assembly 6: Threaded stainless neck collar & silicone O-ring gasket */}
        <Solid paths={neckPaths} mat="steel" tone="hi" crease="mid">
          {threadArcs.map((d, i) => (
            <Line key={i} d={d} tone="mid" />
          ))}
        </Solid>

        <Solid paths={gasketPaths} mat="gasket" tone="hi" crease="mid" />

        {/* Assembly 7: Screw-on lid, knurled grip band & flip spout */}
        <Solid paths={lidPaths} mat="rubber" tone="hi" crease="mid">
          <Line d={lidKnurls} tone="faint" />
          <Line d={lidDeckRing} tone="mid" />
        </Solid>

        <Solid paths={spoutPaths} mat="rubber" tone="hi" crease="mid">
          <Dots points={spoutHingeDots} size={2.2} tone="hi" />
        </Solid>
        <Dots points={ventDot} size={2.4} tone="mid" />

        {/* Removable front outer shell panel (peels monotonically outward) */}
        {shellFrontPeel < 0.99 ? (
          <Solid
            paths={shellFrontPaths}
            mat="steel"
            tone="hi"
            crease="mid"
            opacity={1 - shellFrontPeel}
            transform={shellFrontTransform}
          />
        ) : null}

        {/* External red heat-ray deflection wires */}
        {heatProgress > 0.02 ? (
          <g opacity={heatProgress}>
            {heatRays.map((ray) => (
              <Wire
                key={ray.key}
                from={ray.startPt as Flat}
                via={[ray.hitPt as Flat]}
                to={ray.bouncePt as Flat}
                tone="red"
                dashed
                strokeDashoffset={-frame * 2.4}
                strokeWidth={3.2}
                ends="to"
                size={4.2}
              />
            ))}
          </g>
        ) : null}

        {/* Anatomy technical plate footer (above bottom watermark) */}
        <g
          style={{
            fontFamily: "var(--anatomy-mono)",
            fontSize: 18,
            letterSpacing: "0.08em",
            fill: "var(--anatomy-muted)",
          }}
        >
          <text x={56} y={1790} textAnchor="start">
            FIG 01 · DOUBLE-WALL VACUUM TUMBLER
          </text>
          <text x={1024} y={1790} textAnchor="end">
            7 ASSEMBLIES · 0.0 W/mK
          </text>
        </g>
      </svg>
    </div>
  );
};
