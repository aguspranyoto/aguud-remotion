import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  BlenderModel,
  BlenderScene3D,
  FlowPath3D,
  PartTransform,
  Vec3,
} from "../../kits/blender";
import {
  ImpactStamp,
  KITABEDAH_PALETTE,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  PartTag,
  TelemetryBar,
} from "../../kits/explainer";

const TUMBLER_ANATOMY_GLB =
  "videos/test-tumbler-anatomy-3d/models/tumbler-anatomy.glb";

const SCENE_DURATIONS = {
  s01: 100, // f 1..100   (0.00 - 3.33s)
  s02: 100, // f 101..200 (3.33 - 6.67s)
  s03: 100, // f 201..300 (6.67 - 10.00s)
} as const;

const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_WHIP = Easing.bezier(0.76, 0, 0.24, 1);
const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

// External heat rays approaching outer wall and bouncing off vacuum barrier
const HEAT_FLOW_LEFT: Vec3[] = [
  [-0.98, 0.24, 0.14],
  [-0.54, 0.16, 0.14],
  [-0.41, 0.14, 0.12],
  [-0.92, -0.02, 0.18],
];
const HEAT_FLOW_RIGHT: Vec3[] = [
  [0.98, 0.18, 0.14],
  [0.54, 0.10, 0.14],
  [0.41, 0.08, 0.12],
  [0.92, -0.08, 0.18],
];

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  const c = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * c,
    a[1] + (b[1] - a[1]) * c,
    a[2] + (b[2] - a[2]) * c,
  ];
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function explodeOffsets(apart: number) {
  const s = (delay: number, travel: number) => {
    const t = smoothstep(delay * 0.45, delay * 0.45 + 0.55, apart);
    return travel * t;
  };
  return {
    gripPad: s(0.0, -0.28),
    baseCap: s(0.08, -0.16),
    shellBack: s(0.16, -0.04),
    copper: s(0.24, 0.08),
    innerWall: s(0.32, 0.18),
    water: s(0.42, 0.30),
    neck: s(0.54, 0.42),
    gasket: s(0.68, 0.54),
    lid: s(0.82, 0.68),
  };
}

type TumblerAnatomy3DState = {
  camPos: Vec3;
  camLook: Vec3;
  heatVisible: boolean;
  parts: Record<string, PartTransform>;
};

function computeTumbler3DState(globalFrame: number): TumblerAnatomy3DState {
  let camPos: Vec3 = [2.35, 1.05, 4.75];
  let camLook: Vec3 = [0, 0.10, 0];
  let shellVisible = true;
  let shellOpacity = 1;
  let shellZ = 0;
  let apart = 0;
  let copperHighlight: string | undefined;
  let waterHighlight: string | undefined;
  let heatVisible = false;
  let iceBobY = 0;

  if (globalFrame === 0) {
    // Thumbnail: open cutaway + slight showcase explode
    shellVisible = false;
    apart = 0.22;
    copperHighlight = KITABEDAH_PALETTE.yellow;
    camPos = [2.30, 1.08, 4.85];
    camLook = [0, 0.14, 0];
  } else if (globalFrame <= 100) {
    // Scene 1: 3D orbit establish -> monotonic no-blink peel of Shell_Front
    const f = globalFrame - 1;
    const tEstablish = interpolate(f, [0, 35], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    });
    camPos = lerpVec3([1.85, 1.25, 5.10], [2.35, 1.02, 4.65], tEstablish);
    camLook = [0, 0.10, 0];

    if (f >= 30) {
      const peelT = interpolate(f, [30, 72], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_OUT,
      });
      shellOpacity = interpolate(peelT, [0, 1], [1.0, 0.0]);
      shellZ = interpolate(peelT, [0, 1], [0.0, 0.42]);
      shellVisible = shellOpacity > 0.01;
    }
  } else if (globalFrame <= 200) {
    // Scene 2: Anatomy Reveal whip-zoom onto vacuum gap & copper shield
    const f = globalFrame - 101;
    shellVisible = false;
    heatVisible = f >= 18;
    copperHighlight = f >= 16 ? KITABEDAH_PALETTE.yellow : undefined;
    const whipT = interpolate(f, [0, 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_WHIP,
    });
    const driftT = interpolate(f, [24, 99], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = lerpVec3(
      lerpVec3([2.35, 1.02, 4.65], [2.15, 0.88, 4.15], whipT),
      [2.28, 0.92, 4.20],
      driftT
    );
    camLook = lerpVec3([0, 0.10, 0], [0.0, 0.20, 0.0], whipT);
  } else {
    // Scene 3: Pull-out & staggered 3D exploded teardown -> drift -> implode hero
    const f = globalFrame - 201;
    shellVisible = false;
    waterHighlight = f >= 15 ? KITABEDAH_PALETTE.blue : undefined;
    iceBobY = f >= 92 ? 0 : Math.sin(f * 0.14) * 0.016;

    if (f < 32) {
      const tExp = interpolate(f, [0, 32], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_OUT,
      });
      apart = tExp;
      camPos = lerpVec3([2.28, 0.92, 4.20], [2.75, 1.38, 6.45], tExp);
      camLook = lerpVec3([0.0, 0.20, 0.0], [0, 0.36, 0], tExp);
    } else if (f < 66) {
      const tDrift = interpolate(f, [32, 66], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      apart = 1;
      camPos = lerpVec3([2.75, 1.38, 6.45], [2.40, 1.30, 6.45], tDrift);
      camLook = [0, 0.36, 0];
    } else {
      const tImp = interpolate(f, [66, 92], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_IN_OUT,
      });
      apart = 1 - tImp;
      camPos = lerpVec3([2.40, 1.30, 6.45], [2.35, 1.05, 4.75], tImp);
      camLook = lerpVec3([0, 0.36, 0], [0, 0.10, 0], tImp);
    }
  }

  const dy = explodeOffsets(apart);

  return {
    camPos,
    camLook,
    heatVisible,
    parts: {
      Base_Grip_Pad: { positionOffset: [0, dy.gripPad, 0] },
      Base_Cap_Steel: { positionOffset: [0, dy.baseCap, 0] },
      Shell_Back: { positionOffset: [0, dy.shellBack, 0] },
      Shell_Front: {
        visible: shellVisible,
        opacity: shellOpacity,
        positionOffset: [0, dy.shellBack, shellZ],
      },
      Copper_Lining: {
        positionOffset: [0, dy.copper, 0],
        highlightColor: copperHighlight,
      },
      Inner_Wall: { positionOffset: [0, dy.innerWall, 0] },
      Cold_Water: {
        positionOffset: [0, dy.water, 0],
        highlightColor: waterHighlight,
      },
      Ice_Cubes: { positionOffset: [0, dy.water + iceBobY, 0] },
      Neck_Thread_Collar: { positionOffset: [0, dy.neck, 0] },
      Lid_Gasket: { positionOffset: [0, dy.gasket, 0] },
      Lid_Assembly: { positionOffset: [0, dy.lid, 0] },
    },
  };
}

const TumblerAnatomy3DStage: React.FC = () => {
  const frame = useCurrentFrame();
  const state = computeTumbler3DState(frame);

  return (
    <KitabedahStage noTopFade>
      <BlenderScene3D
        cameraPosition={state.camPos}
        cameraLookAt={state.camLook}
        fov={28}
      >
        <BlenderModel
          src={TUMBLER_ANATOMY_GLB}
          autoCenter={false}
          parts={state.parts}
        />
        <FlowPath3D
          points={HEAT_FLOW_LEFT}
          color={KITABEDAH_PALETTE.red}
          radius={0.016}
          dashRepeat={5}
          speed={1.8}
          visible={state.heatVisible}
        />
        <FlowPath3D
          points={HEAT_FLOW_RIGHT}
          color={KITABEDAH_PALETTE.red}
          radius={0.016}
          dashRepeat={5}
          speed={1.8}
          visible={state.heatVisible}
        />
      </BlenderScene3D>

      {/* Anatomy technical plate footer (above bottom watermark) */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          bottom: 148,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: '"JetBrains Mono", ui-monospace, monospace',
          fontSize: 18,
          letterSpacing: "0.08em",
          color: KITABEDAH_PALETTE.muted,
          pointerEvents: "none",
        }}
      >
        <span>FIG 02 · DOUBLE-WALL VACUUM TUMBLER (3D CAD)</span>
        <span>11 ASSEMBLIES · 0.0 W/mK</span>
      </div>
    </KitabedahStage>
  );
};

const TumblerThumbnail: React.FC = () => (
  <KitabedahStage
    transparentCanvas
    noTopFade
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "Kenapa tumbler bikin " },
            { text: "air dingin awet?", accent: true },
          ]}
        />
        <TelemetryBar
          value="4,0"
          unit="°C"
          status={{ label: "TERISOLASI", tone: "green" }}
          subReadout="12 JAM"
        />
      </KitabedahHud>
    }
  >
    <PartTag
      label="RUANG HAMPA"
      x={820}
      y={860}
      arrow="left"
      variant="yellow"
      instant
    />
    <PartTag
      label="AIR DINGIN"
      x={210}
      y={1040}
      arrow="right"
      variant="blue"
      instant
    />
  </KitabedahStage>
);

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <KitabedahStage
      transparentCanvas
      noTopFade
      hud={
        <Interactive.Div
          name="Scene 1 HUD"
          style={{
            opacity: interpolate(frame, [0, 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [0, 16], ["0px -16px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
            }),
          }}
        >
          <KitabedahHud>
            <KitabedahHeader
              segments={[
                { text: "Kenapa tumbler bikin " },
                { text: "air dingin awet?", accent: true },
              ]}
            />
            <TelemetryBar
              value="4,0"
              unit="°C"
              status={{ label: "TERISOLASI", tone: "green" }}
            />
          </KitabedahHud>
        </Interactive.Div>
      }
    >
      <Interactive.Div
        name="Tag Dinding Ganda"
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(frame, [52, 68], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [52, 68], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
            output: "perceptual-scale",
          }),
        }}
      >
        <PartTag
          label="DINDING GANDA"
          x={820}
          y={860}
          arrow="left"
          variant="dark"
          instant
        />
      </Interactive.Div>
    </KitabedahStage>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <KitabedahStage
      transparentCanvas
      noTopFade
      hud={
        <Interactive.Div
          name="Scene 2 HUD"
          style={{
            opacity: interpolate(frame, [0, 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <KitabedahHud>
            <KitabedahHeader
              segments={[
                { text: "Ada " },
                { text: "ruang hampa", accent: true },
                { text: " di antara dua dinding" },
              ]}
            />
            <TelemetryBar
              value="0,0"
              unit="W/mK"
              status={{ label: "BLOKIR PANAS", tone: "red" }}
            />
          </KitabedahHud>
        </Interactive.Div>
      }
    >
      <Interactive.Div
        name="Tag Ruang Hampa"
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(frame, [18, 32], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [18, 32], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
            output: "perceptual-scale",
          }),
        }}
      >
        <PartTag
          label="RUANG HAMPA"
          x={830}
          y={860}
          arrow="left"
          variant="yellow"
          instant
        />
      </Interactive.Div>
      <Interactive.Div
        name="Stamp Panas Tertahan"
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(frame, [34, 46], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [34, 48], [1.15, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 180 }),
            output: "perceptual-scale",
          }),
        }}
      >
        <ImpactStamp
          text="PANAS TERTAHAN!"
          x={540}
          y={410}
          variant="red"
          fontSize={52}
          delayFrames={0}
        />
      </Interactive.Div>
    </KitabedahStage>
  );
};

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const temp = interpolate(frame, [0, 99], [4.0, 4.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <KitabedahStage
      transparentCanvas
      noTopFade
      hud={
        <Interactive.Div
          name="Scene 3 HUD"
          style={{
            opacity: interpolate(frame, [0, 12], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <KitabedahHud>
            <KitabedahHeader
              segments={[
                { text: "Panas luar gagal masuk, " },
                { text: "dingin bertahan", accent: true },
              ]}
            />
            <TelemetryBar
              value={temp.toFixed(1).replace(".", ",")}
              unit="°C"
              status={{ label: "DINGIN AWET", tone: "green" }}
              subReadout="12 JAM"
            />
          </KitabedahHud>
        </Interactive.Div>
      }
    >
      <Interactive.Div
        name="Tag Air Dingin"
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(frame, [14, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [14, 28], ["-18px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
          }),
        }}
      >
        <PartTag
          label="AIR DINGIN"
          x={210}
          y={980}
          arrow="right"
          variant="blue"
          instant
        />
      </Interactive.Div>
    </KitabedahStage>
  );
};

export const TestTumblerAnatomy3D: React.FC = () => {
  const scenes: VideoSceneSpec[] = [
    {
      id: "01-peel",
      durationInFrames: SCENE_DURATIONS.s01,
      render: () => <Scene1 />,
    },
    {
      id: "02-vacuum",
      durationInFrames: SCENE_DURATIONS.s02,
      render: () => <Scene2 />,
    },
    {
      id: "03-verdict",
      durationInFrames: SCENE_DURATIONS.s03,
      render: () => <Scene3 />,
    },
  ];

  return (
    <VideoShell
      persistentStage={<TumblerAnatomy3DStage />}
      thumbnail={<TumblerThumbnail />}
      scenes={scenes}
    />
  );
};
