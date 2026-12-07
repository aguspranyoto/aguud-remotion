import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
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

const TUMBLER_GLB = "videos/test-tumbler-object-3d/models/tumbler.glb";

const SCENE_DURATIONS = {
  s01: 100, // f 1..100   (0.00 - 3.33s)
  s02: 100, // f 101..200 (3.33 - 6.67s)
  s03: 100, // f 201..300 (6.67 - 10.00s)
} as const;

export const TEST_TUMBLER_OBJECT_3D_TOTAL_FRAMES =
  1 + Object.values(SCENE_DURATIONS).reduce((acc, v) => acc + v, 0); // 301

// External heat rays approaching outer wall and stopping at vacuum gap
const HEAT_FLOW_LEFT: Vec3[] = [
  [-0.95, 0.28, 0.12],
  [-0.65, 0.24, 0.10],
  [-0.41, 0.22, 0.08],
];
const HEAT_FLOW_RIGHT: Vec3[] = [
  [0.95, -0.10, 0.12],
  [0.65, -0.12, 0.10],
  [0.41, -0.14, 0.08],
];

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  const c = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * c,
    a[1] + (b[1] - a[1]) * c,
    a[2] + (b[2] - a[2]) * c,
  ];
}

type TumblerState = {
  camPos: Vec3;
  camLook: Vec3;
  heatVisible: boolean;
  parts: Record<string, PartTransform>;
};

function computeTumblerState(globalFrame: number): TumblerState {
  let camPos: Vec3 = [2.25, 1.05, 4.55];
  let camLook: Vec3 = [0, 0.14, 0];
  let shellVisible = true;
  let shellOpacity = 1;
  let shellZ = 0;
  let copperHighlight: string | undefined;
  let waterHighlight: string | undefined;
  let heatVisible = false;
  let iceBobY = 0;

  if (globalFrame === 0) {
    // Thumbnail: clean open cutaway
    shellVisible = false;
    copperHighlight = KITABEDAH_PALETTE.yellow;
  } else if (globalFrame <= 100) {
    // Scene 1: 3/4 establishing -> monotonic no-blink peel of Shell_Front
    const f = globalFrame - 1;
    camPos = lerpVec3([2.45, 1.15, 4.80], [2.20, 1.00, 4.45], f / 100);
    camLook = [0, 0.14, 0];
    if (f >= 30) {
      const peelT = interpolate(f, [30, 68], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      shellOpacity = interpolate(peelT, [0, 1], [0.22, 0.0]);
      shellZ = interpolate(peelT, [0, 1], [0.04, 0.38]);
      shellVisible = shellOpacity > 0.01;
    }
  } else if (globalFrame <= 200) {
    // Scene 2: Push-in onto double-wall vacuum gap & copper lining
    const f = globalFrame - 101;
    shellVisible = false;
    heatVisible = true;
    copperHighlight = KITABEDAH_PALETTE.yellow;
    camPos = lerpVec3([2.20, 1.00, 4.45], [1.85, 0.72, 3.45], Math.min(1, f / 45));
    camLook = lerpVec3([0, 0.14, 0], [0.02, 0.10, 0.02], Math.min(1, f / 45));
  } else {
    // Scene 3: Pull back to full cutaway, ice bobs gently
    const f = globalFrame - 201;
    shellVisible = false;
    waterHighlight = KITABEDAH_PALETTE.blue;
    iceBobY = Math.sin(f * 0.14) * 0.015;
    camPos = lerpVec3([1.85, 0.72, 3.45], [2.25, 1.05, 4.55], Math.min(1, f / 45));
    camLook = lerpVec3([0.02, 0.10, 0.02], [0, 0.14, 0], Math.min(1, f / 45));
  }

  return {
    camPos,
    camLook,
    heatVisible,
    parts: {
      Shell_Front: {
        visible: shellVisible,
        opacity: shellOpacity,
        positionOffset: [0, 0, shellZ],
      },
      Copper_Lining: {
        highlightColor: copperHighlight,
      },
      Cold_Water: {
        highlightColor: waterHighlight,
      },
      Ice_Cubes: {
        positionOffset: [0, iceBobY, 0],
      },
    },
  };
}

const TumblerPersistentStage: React.FC = () => {
  const frame = useCurrentFrame();
  const state = computeTumblerState(frame);

  return (
    <KitabedahStage noTopFade>
      <BlenderScene3D
        cameraPosition={state.camPos}
        cameraLookAt={state.camLook}
        fov={28}
      >
        <BlenderModel
          src={TUMBLER_GLB}
          autoCenter={false}
          parts={state.parts}
        />
        <FlowPath3D
          points={HEAT_FLOW_LEFT}
          color={KITABEDAH_PALETTE.red}
          radius={0.016}
          dashRepeat={4}
          speed={1.8}
          visible={state.heatVisible}
        />
        <FlowPath3D
          points={HEAT_FLOW_RIGHT}
          color={KITABEDAH_PALETTE.red}
          radius={0.016}
          dashRepeat={4}
          speed={1.8}
          visible={state.heatVisible}
        />
      </BlenderScene3D>
    </KitabedahStage>
  );
};

const TumblerThumbnail: React.FC = () => (
  <KitabedahStage
    transparentCanvas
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
    <PartTag label="RUANG HAMPA" x={820} y={860} arrow="left" variant="yellow" instant />
    <PartTag label="AIR DINGIN" x={210} y={1020} arrow="right" variant="blue" instant />
  </KitabedahStage>
);

const Scene1: React.FC = () => (
  <KitabedahStage
    transparentCanvas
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
        />
      </KitabedahHud>
    }
  >
    <PartTag label="DINDING GANDA" x={820} y={860} arrow="left" variant="dark" delayFrames={55} />
  </KitabedahStage>
);

const Scene2: React.FC = () => (
  <KitabedahStage
    transparentCanvas
    hud={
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
    }
  >
    <PartTag label="RUANG HAMPA" x={830} y={860} arrow="left" variant="yellow" delayFrames={20} />
    <ImpactStamp
      text="PANAS TERTAHAN!"
      x={540}
      y={500}
      variant="red"
      fontSize={52}
      delayFrames={35}
    />
  </KitabedahStage>
);

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const temp = interpolate(frame, [0, 99], [4.0, 4.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <KitabedahStage
      transparentCanvas
      hud={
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
      }
    >
      <PartTag label="AIR DINGIN" x={210} y={980} arrow="right" variant="blue" delayFrames={15} />
    </KitabedahStage>
  );
};

export const TestTumblerObject3D: React.FC = () => {
  const scenes: VideoSceneSpec[] = [
    { id: "01-peel", durationInFrames: SCENE_DURATIONS.s01, render: () => <Scene1 /> },
    { id: "02-vacuum", durationInFrames: SCENE_DURATIONS.s02, render: () => <Scene2 /> },
    { id: "03-verdict", durationInFrames: SCENE_DURATIONS.s03, render: () => <Scene3 /> },
  ];

  return (
    <VideoShell
      persistentStage={<TumblerPersistentStage />}
      thumbnail={<TumblerThumbnail />}
      scenes={scenes}
    />
  );
};
