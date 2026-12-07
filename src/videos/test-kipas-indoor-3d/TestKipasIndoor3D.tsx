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
  KITABEDAH_PALETTE,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  PartTag,
  TelemetryBar,
} from "../../kits/explainer";

const INDOOR_GLB = "models/house1.glb";
const FAN_GLB = "models/kipas-angin.glb";

const SCENE_DURATIONS = {
  s01: 100,
  s02: 100,
  s03: 100,
} as const;

export const TEST_KIPAS_INDOOR_3D_TOTAL_FRAMES =
  1 + Object.values(SCENE_DURATIONS).reduce((acc, v) => acc + v, 0); // 301

// Fan sits at [-0.95, 0, -1.15], rotated -90° around Y so its front faces +X toward seated person at [1.12, 0.74, -0.85]
const INTAKE_STREAM_1: Vec3[] = [
  [-1.48, 1.42, -1.21],
  [-1.28, 1.30, -1.17],
  [-1.06, 1.20, -1.15],
];
const INTAKE_STREAM_2: Vec3[] = [
  [-1.48, 0.98, -1.09],
  [-1.28, 1.10, -1.13],
  [-1.06, 1.19, -1.15],
];

// Primary forward air jets from fan guard (+X across enclosed house1 room)
const JET_CENTER: Vec3[] = [
  [-0.78, 1.20, -1.15],
  [-0.12, 1.12, -1.05],
  [0.52, 0.98, -0.94],
  [1.10, 0.92, -0.85],
];
const JET_UPPER: Vec3[] = [
  [-0.78, 1.32, -1.15],
  [-0.08, 1.38, -1.04],
  [0.68, 1.30, -0.92],
  [1.42, 1.24, -0.85],
];
const JET_LOWER: Vec3[] = [
  [-0.78, 1.08, -1.15],
  [-0.08, 0.90, -1.08],
  [0.58, 0.76, -0.95],
  [1.22, 0.85, -0.85],
];

// Upper return convection loops sweeping underneath the 2.85 m ceiling back to fan intake
const RETURN_LOOP_1: Vec3[] = [
  [1.45, 1.28, -0.85],
  [1.55, 2.08, -0.98],
  [0.32, 2.42, -1.12],
  [-0.80, 2.25, -1.15],
  [-1.38, 1.55, -1.18],
];
const RETURN_LOOP_2: Vec3[] = [
  [1.25, 0.95, -1.08],
  [1.42, 1.85, -1.32],
  [0.22, 2.25, -1.40],
  [-0.88, 2.08, -1.28],
  [-1.34, 1.42, -1.18],
];

// Fan local pivots in kipas-angin.glb (Three.js space: x_forma, z_forma, -y_forma)
const FAN_HEAD_PIVOT: Vec3 = [0, 1.20, 0.09];
const FAN_BLADE_PIVOT: Vec3 = [0, 1.20, -0.045];
const FAN_WORLD_HEAD_PIVOT: Vec3 = [-1.04, 1.20, -1.15];

const OSCILLATING_HEAD_PARTS = [
  "yoke",
  "motor",
  "motor_back",
  "nose",
  "knob",
  "knob_top",
  "rim_front",
  "rings_front",
  "spokes_front",
  "rim_back",
  "spokes_back",
] as const;

const SPINNING_ROTOR_PARTS = ["blades", "hub", "spinner"] as const;

function rotatePointsY(points: Vec3[], pivot: Vec3, angle: number): Vec3[] {
  if (Math.abs(angle) < 1e-5) return points;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return points.map(([x, y, z]) => {
    const dx = x - pivot[0];
    const dz = z - pivot[2];
    return [pivot[0] + dx * c + dz * s, y, pivot[2] - dx * s + dz * c];
  });
}

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  const c = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * c,
    a[1] + (b[1] - a[1]) * c,
    a[2] + (b[2] - a[2]) * c,
  ];
}

function computeIndoorState(globalFrame: number) {
  // Real-life eye-level camera INSIDE house1.glb (Wall_Front is at z=+2.60)
  let camPos: Vec3 = [0.05, 1.48, 2.38];
  let camLook: Vec3 = [0.08, 1.25, -1.05];
  let showJets = true;
  let showReturn = true;
  let fanHighlight: string | undefined;

  if (globalFrame === 0) {
    camPos = [0.05, 1.48, 2.38];
    camLook = [0.08, 1.25, -1.05];
  } else if (globalFrame <= 100) {
    // Scene 1: Real-life eye-level inside house1, gentle step forward
    const f = globalFrame - 1;
    camPos = lerpVec3([0.08, 1.50, 2.42], [0.02, 1.46, 2.24], f / 100);
    camLook = [0.08, 1.25, -1.05];
    showReturn = f >= 35;
  } else if (globalFrame <= 200) {
    // Scene 2: Walk closer to the pedestal fan head & forward jet
    const f = globalFrame - 101;
    const t = Math.min(1, f / 45);
    camPos = lerpVec3([0.02, 1.46, 2.24], [0.08, 1.34, 0.85], t);
    camLook = lerpVec3([0.08, 1.25, -1.05], [-0.52, 1.15, -1.15], t);
    fanHighlight = KITABEDAH_PALETTE.yellow;
    showReturn = false;
  } else {
    // Scene 3: Step back & tilt up toward ceiling convection return
    const f = globalFrame - 201;
    const t = Math.min(1, f / 45);
    camPos = lerpVec3([0.08, 1.34, 0.85], [0.05, 1.48, 2.38], t);
    camLook = lerpVec3([-0.52, 1.15, -1.15], [0.08, 1.42, -1.05], t);
    showReturn = true;
  }

  const spin = globalFrame === 0 ? 0 : (globalFrame / 30) * 3.5;
  const yaw = globalFrame === 0 ? 0 : Math.sin((globalFrame / 30) * 1.45) * 0.42;

  const fanParts: Record<string, PartTransform> = {};
  for (const name of OSCILLATING_HEAD_PARTS) {
    fanParts[name] = {
      pivot: FAN_HEAD_PIVOT,
      rotationOffset: [0, yaw, 0],
      highlightColor: name === "motor" ? fanHighlight : undefined,
    };
  }
  for (const name of SPINNING_ROTOR_PARTS) {
    fanParts[name] = {
      pivot: FAN_BLADE_PIVOT,
      rotationOffset: [0, 0, spin],
      parentTransform: {
        pivot: FAN_HEAD_PIVOT,
        rotationOffset: [0, yaw, 0],
      },
      highlightColor: name === "blades" ? fanHighlight : undefined,
    };
  }

  return { camPos, camLook, showJets, showReturn, fanParts, yaw };
}

const IndoorPersistentStage: React.FC = () => {
  const frame = useCurrentFrame();
  const state = computeIndoorState(frame);

  const intake1 = rotatePointsY(INTAKE_STREAM_1, FAN_WORLD_HEAD_PIVOT, state.yaw);
  const intake2 = rotatePointsY(INTAKE_STREAM_2, FAN_WORLD_HEAD_PIVOT, state.yaw);
  const jetCenter = rotatePointsY(JET_CENTER, FAN_WORLD_HEAD_PIVOT, state.yaw);
  const jetUpper = rotatePointsY(JET_UPPER, FAN_WORLD_HEAD_PIVOT, state.yaw);
  const jetLower = rotatePointsY(JET_LOWER, FAN_WORLD_HEAD_PIVOT, state.yaw);

  return (
    <KitabedahStage noTopFade>
      <BlenderScene3D
        cameraPosition={state.camPos}
        cameraLookAt={state.camLook}
        fov={58}
      >
        <BlenderModel src={INDOOR_GLB} autoCenter={false} />
        <BlenderModel
          src={FAN_GLB}
          autoCenter={false}
          position={[-0.95, 0, -1.15]}
          rotation={[0, -Math.PI * 0.5, 0]}
          parts={state.fanParts}
        />

        {/* Intake streams */}
        <FlowPath3D
          points={intake1}
          color={KITABEDAH_PALETTE.blue}
          radius={0.022}
          dashRepeat={4}
          speed={2.1}
          opacity={0.78}
        />
        <FlowPath3D
          points={intake2}
          color={KITABEDAH_PALETTE.blue}
          radius={0.022}
          dashRepeat={4}
          speed={2.1}
          opacity={0.78}
        />

        {/* Forward cooling jet streams */}
        <FlowPath3D
          points={jetCenter}
          color={KITABEDAH_PALETTE.blue}
          radius={0.032}
          dashRepeat={6}
          speed={2.5}
          visible={state.showJets}
        />
        <FlowPath3D
          points={jetUpper}
          color={KITABEDAH_PALETTE.blue}
          radius={0.026}
          dashRepeat={6}
          speed={2.3}
          visible={state.showJets}
        />
        <FlowPath3D
          points={jetLower}
          color={KITABEDAH_PALETTE.blue}
          radius={0.026}
          dashRepeat={6}
          speed={2.3}
          visible={state.showJets}
        />

        {/* Upper return convection loops under ceiling */}
        <FlowPath3D
          points={RETURN_LOOP_1}
          color={KITABEDAH_PALETTE.red}
          radius={0.022}
          dashRepeat={7}
          speed={1.7}
          opacity={0.85}
          visible={state.showReturn}
        />
        <FlowPath3D
          points={RETURN_LOOP_2}
          color={KITABEDAH_PALETTE.red}
          radius={0.020}
          dashRepeat={7}
          speed={1.6}
          opacity={0.75}
          visible={state.showReturn}
        />
      </BlenderScene3D>
    </KitabedahStage>
  );
};

const IndoorThumbnail: React.FC = () => (
  <KitabedahStage
    transparentCanvas
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "Aliran angin kipas " },
            { text: "di dalam ruangan", accent: true },
          ]}
        />
        <TelemetryBar
          value="3,8"
          unit="m/s"
          status={{ label: "SIRKULASI", tone: "blue" }}
        />
      </KitabedahHud>
    }
  >
    <PartTag label="DORONG DEPAN" x={490} y={1020} arrow="none" variant="blue" instant />
    <PartTag label="ALIRAN BALIK" x={520} y={620} arrow="none" variant="red" instant />
  </KitabedahStage>
);

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const speedVal = interpolate(frame, [0, 80], [0.4, 3.8], {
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
              { text: "Begini " },
              { text: "flow angin kipas", accent: true },
              { text: " kalau kelihatan" },
            ]}
          />
          <TelemetryBar
            value={speedVal.toFixed(1).replace(".", ",")}
            unit="m/s"
            status={{ label: "SIRKULASI", tone: "blue" }}
          />
        </KitabedahHud>
      }
    />
  );
};

const Scene2: React.FC = () => (
  <KitabedahStage
    transparentCanvas
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "Baling-baling " },
            { text: "nyedot belakang, dorong depan", accent: true },
          ]}
        />
        <TelemetryBar
          value="3,8"
          unit="m/s"
          status={{ label: "TEKANAN DEPAN", tone: "yellow" }}
        />
      </KitabedahHud>
    }
  >
    <PartTag label="TARIK BELAKANG" x={230} y={760} arrow="right" variant="dark" delayFrames={20} />
    <PartTag label="DORONG DEPAN" x={760} y={860} arrow="left" variant="blue" delayFrames={32} />
  </KitabedahStage>
);

const Scene3: React.FC = () => (
  <KitabedahStage
    transparentCanvas
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "Udara nabrak dinding lalu " },
            { text: "muter balik", accent: true },
          ]}
        />
        <TelemetryBar
          value="3,8"
          unit="m/s"
          status={{ label: "LOOP RUANGAN", tone: "green" }}
        />
      </KitabedahHud>
    }
  >
    <PartTag label="ALIRAN BALIK" x={520} y={560} arrow="none" variant="red" delayFrames={15} />
  </KitabedahStage>
);

export const TestKipasIndoor3D: React.FC = () => {
  const scenes: VideoSceneSpec[] = [
    { id: "01-indoor", durationInFrames: SCENE_DURATIONS.s01, render: () => <Scene1 /> },
    { id: "02-micro", durationInFrames: SCENE_DURATIONS.s02, render: () => <Scene2 /> },
    { id: "03-loop", durationInFrames: SCENE_DURATIONS.s03, render: () => <Scene3 /> },
  ];

  return (
    <VideoShell
      persistentStage={<IndoorPersistentStage />}
      thumbnail={<IndoorThumbnail />}
      scenes={scenes}
    />
  );
};
