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

const KOLAM_GLB = "videos/test-kolam-outdoor-3d/models/kolam-site.glb";
const HOUSE_GLB = "models/house1.glb";

const SCENE_DURATIONS = {
  s01: 100,
  s02: 100,
  s03: 100,
} as const;

export const TEST_KOLAM_OUTDOOR_3D_TOTAL_FRAMES =
  1 + Object.values(SCENE_DURATIONS).reduce((acc, v) => acc + v, 0); // 301

// Pool circulation loop through Plumbing_Pipes & Pump_Unit
// Forma (x, y, z) -> Three.js (x, z, -y)
const PIPE_CIRCULATION: Vec3[] = [
  [1.80, -1.24, 0.00],
  [-0.85, -1.24, 0.00],
  [-0.85, 0.25, 0.00],
  [-0.85, 0.12, -0.65],
  [0.05, -0.22, -0.65],
  [0.85, -0.28, -0.45],
];

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  const c = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * c,
    a[1] + (b[1] - a[1]) * c,
    a[2] + (b[2] - a[2]) * c,
  ];
}

function computeKolamState(globalFrame: number) {
  // Real-life eye-level camera standing in the backyard (fov={56})
  let camPos: Vec3 = [-2.2, 2.05, 6.8];
  let camLook: Vec3 = [1.0, 1.45, -3.5];

  let yardVisible = true;
  let yardOpacity = 1;
  let yardOffsetY = 0;

  let gravelVisible = false;
  let gravelOffsetY = 0;

  let shellVisible = false;
  let shellOffsetY = 0;

  let pipesVisible = false;
  let pumpHighlight: string | undefined;

  let waterVisible = false;
  let waterScaleY = 1;
  let waterOffsetY = 0;
  let flowVisible = false;

  if (globalFrame === 0) {
    // Thumbnail: completed full-bleed backyard pool + neighborhood (houses, poles, trees visible)
    yardVisible = false;
    gravelVisible = true;
    shellVisible = true;
    pipesVisible = true;
    waterVisible = true;
    flowVisible = true;
    camPos = [-2.2, 2.05, 6.8];
    camLook = [1.0, 1.45, -3.5];
  } else if (globalFrame <= 100) {
    // Scene 1: Standing in backyard, Yard_Cover lifts & fades to reveal 1.5 m pit
    const f = globalFrame - 1;
    camPos = lerpVec3([-2.4, 2.10, 7.2], [-2.1, 2.05, 6.5], f / 100);
    camLook = [1.0, 1.45, -3.5];
    if (f >= 25) {
      const t = interpolate(f, [25, 68], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      yardOpacity = interpolate(t, [0, 1], [1, 0]);
      yardOffsetY = interpolate(t, [0, 1], [0, 1.2]);
      yardVisible = yardOpacity > 0.02;
    }
  } else if (globalFrame <= 200) {
    // Scene 2: Step closer & tilt down into pit -> Gravel, Concrete_Shell, Pipes & Pump
    const f = globalFrame - 101;
    yardVisible = false;
    camPos = lerpVec3([-2.1, 2.05, 6.5], [-1.9, 2.55, 5.2], Math.min(1, f / 45));
    camLook = lerpVec3([1.0, 1.45, -3.5], [1.1, -0.15, -0.3], Math.min(1, f / 45));

    gravelVisible = true;
    gravelOffsetY = interpolate(f, [0, 20], [0.45, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    if (f >= 20) {
      shellVisible = true;
      shellOffsetY = interpolate(f, [20, 48], [0.65, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
    if (f >= 52) {
      pipesVisible = true;
      pumpHighlight = KITABEDAH_PALETTE.yellow;
    }
  } else {
    // Scene 3: Pool_Water rises from floor + circulation flow + step back to full yard
    const f = globalFrame - 201;
    yardVisible = false;
    gravelVisible = true;
    shellVisible = true;
    pipesVisible = true;
    waterVisible = true;
    flowVisible = f >= 40;

    const fillT = interpolate(f, [0, 62], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    // Pool_Water bottom is at y=-1.23, center at y=-0.65, height=1.16.
    // Keep bottom anchored: offsetY = -0.58 * (1 - scaleY)
    waterScaleY = interpolate(fillT, [0, 1], [0.04, 1.0]);
    waterOffsetY = -0.58 * (1 - waterScaleY);

    camPos = lerpVec3([-1.9, 2.55, 5.2], [-2.2, 2.05, 6.8], Math.min(1, f / 55));
    camLook = lerpVec3([1.1, -0.15, -0.3], [1.0, 1.35, -3.2], Math.min(1, f / 55));
  }

  const parts: Record<string, PartTransform> = {
    Yard_Cover: {
      visible: yardVisible,
      opacity: yardOpacity,
      positionOffset: [0, yardOffsetY, 0],
    },
    Gravel_Bed: {
      visible: gravelVisible,
      positionOffset: [0, gravelOffsetY, 0],
    },
    Concrete_Shell: {
      visible: shellVisible,
      positionOffset: [0, shellOffsetY, 0],
    },
    Plumbing_Pipes: {
      visible: pipesVisible,
    },
    Pump_Unit: {
      visible: pipesVisible,
      highlightColor: pumpHighlight,
    },
    Pool_Water: {
      visible: waterVisible,
      scale: [1, waterScaleY, 1],
      positionOffset: [0, waterOffsetY, 0],
    },
  };

  return { camPos, camLook, parts, flowVisible };
}

const KolamPersistentStage: React.FC = () => {
  const frame = useCurrentFrame();
  const state = computeKolamState(frame);

  return (
    <KitabedahStage noTopFade>
      <BlenderScene3D
        cameraPosition={state.camPos}
        cameraLookAt={state.camLook}
        fov={56}
      >
        <BlenderModel
          src={KOLAM_GLB}
          autoCenter={false}
          parts={state.parts}
        />
        {/* Neighborhood houses reusing shared house1.glb (y=0.18 sits foundation flush on ground) */}
        <BlenderModel
          src={HOUSE_GLB}
          autoCenter={false}
          position={[-5.2, 0.18, -14.5]}
          rotation={[0, 0, 0]}
        />
        <BlenderModel
          src={HOUSE_GLB}
          autoCenter={false}
          position={[3.2, 0.18, -14.5]}
          rotation={[0, 0, 0]}
        />
        <BlenderModel
          src={HOUSE_GLB}
          autoCenter={false}
          position={[10.5, 0.18, -2.5]}
          rotation={[0, -Math.PI * 0.5, 0]}
        />
        <BlenderModel
          src={HOUSE_GLB}
          autoCenter={false}
          position={[-10.2, 0.18, -3.5]}
          rotation={[0, Math.PI * 0.5, 0]}
        />
        <FlowPath3D
          points={PIPE_CIRCULATION}
          color={KITABEDAH_PALETTE.blue}
          radius={0.075}
          dashRepeat={6}
          speed={1.8}
          visible={state.flowVisible}
        />
      </BlenderScene3D>
    </KitabedahStage>
  );
};

const KolamThumbnail: React.FC = () => (
  <KitabedahStage
    transparentCanvas
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "Gali tanah, isi air: " },
            { text: "jadi kolam renang", accent: true },
          ]}
        />
        <TelemetryBar
          value="24.000"
          unit="L"
          status={{ label: "KOLAM SIAP", tone: "green" }}
        />
      </KitabedahHud>
    }
  >
    <PartTag label="STRUKTUR BETON" x={760} y={1440} arrow="left" variant="dark" instant />
    <PartTag label="POMPA & PIPA" x={260} y={1280} arrow="right" variant="blue" instant />
  </KitabedahStage>
);

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const depth = interpolate(frame, [25, 68], [0, 1.5], {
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
              { text: "Gali tanah di halaman, " },
              { text: "buka rongga kolam", accent: true },
            ]}
          />
          <TelemetryBar
            value={depth.toFixed(1).replace(".", ",")}
            unit="m"
            status={{ label: "GALIAN TANAH", tone: "amber" }}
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
            { text: "Pasang kerikil, " },
            { text: "beton & pipa sirkulasi", accent: true },
          ]}
        />
        <TelemetryBar
          value="1,5"
          unit="m"
          status={{ label: "STRUKTUR", tone: "yellow" }}
        />
      </KitabedahHud>
    }
  >
    <PartTag label="BETON & PIPA" x={760} y={1320} arrow="left" variant="dark" delayFrames={25} />
    <PartTag label="POMPA" x={240} y={920} arrow="right" variant="yellow" delayFrames={55} />
  </KitabedahStage>
);

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const liters = Math.round(
    interpolate(frame, [0, 62], [0, 24000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <KitabedahStage
      transparentCanvas
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Isi air penuh, " },
              { text: "kolam siap dipakai", accent: true },
            ]}
          />
          <TelemetryBar
            value={liters.toLocaleString("id-ID")}
            unit="L"
            status={{ label: "KOLAM SIAP", tone: "green" }}
          />
        </KitabedahHud>
      }
    />
  );
};

export const TestKolamOutdoor3D: React.FC = () => {
  const scenes: VideoSceneSpec[] = [
    { id: "01-dig", durationInFrames: SCENE_DURATIONS.s01, render: () => <Scene1 /> },
    { id: "02-shell", durationInFrames: SCENE_DURATIONS.s02, render: () => <Scene2 /> },
    { id: "03-fill", durationInFrames: SCENE_DURATIONS.s03, render: () => <Scene3 /> },
  ];

  return (
    <VideoShell
      persistentStage={<KolamPersistentStage />}
      thumbnail={<KolamThumbnail />}
      scenes={scenes}
    />
  );
};
