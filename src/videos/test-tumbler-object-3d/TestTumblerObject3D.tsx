import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  ImpactStamp,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  PartTag,
  TelemetryBar,
} from "../../kits/explainer";
import { TumblerAnatomy } from "./TumblerAnatomy";

const SCENE_DURATIONS = {
  s01: 100, // f 1..100   (0.00 - 3.33s)
  s02: 100, // f 101..200 (3.33 - 6.67s)
  s03: 100, // f 201..300 (6.67 - 10.00s)
} as const;

export const TEST_TUMBLER_OBJECT_3D_TOTAL_FRAMES =
  1 + Object.values(SCENE_DURATIONS).reduce((acc, v) => acc + v, 0); // 301

const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_WHIP = Easing.bezier(0.76, 0, 0.24, 1);
const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

function computeTumblerMotion(globalFrame: number) {
  if (globalFrame === 0) {
    return {
      azimuth: 42,
      zoom: 1.0,
      focusZ: 108,
      shellFrontPeel: 1,
      apart: 0.24,
      copperHighlight: 0.85,
      waterHighlight: 0,
      heatProgress: 0,
      iceBobMm: 0,
    };
  }

  if (globalFrame <= 100) {
    // Scene 1: Tumble establish -> Cutaway peel -> Gentle drift
    const f = globalFrame - 1;
    const azimuth =
      f < 30
        ? interpolate(f, [0, 30], [26, 44], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })
        : interpolate(f, [30, 99], [44, 48], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
    const zoom = interpolate(f, [0, 30], [0.92, 1.02], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    });
    const shellFrontPeel = interpolate(f, [30, 75], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    });
    return {
      azimuth,
      zoom,
      focusZ: 105,
      shellFrontPeel,
      apart: 0,
      copperHighlight: 0,
      waterHighlight: 0,
      heatProgress: 0,
      iceBobMm: 0,
    };
  }

  if (globalFrame <= 200) {
    // Scene 2: Whip-zoom onto double-wall vacuum gap & heat-ray deflection
    const f = globalFrame - 101;
    const zoom = interpolate(f, [0, 22], [1.02, 1.24], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_WHIP,
    });
    const focusZ = interpolate(f, [0, 22], [105, 92], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_WHIP,
    });
    const azimuth = interpolate(f, [0, 99], [48, 54], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const heatProgress = interpolate(f, [18, 42], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    });
    const copperHighlight = interpolate(f, [14, 38], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    });

    return {
      azimuth,
      zoom,
      focusZ,
      shellFrontPeel: 1,
      apart: 0,
      copperHighlight,
      waterHighlight: 0,
      heatProgress,
      iceBobMm: 0,
    };
  }

  // Scene 3: Pull-out & exploded teardown -> Exploded drift -> Implode -> Hero stillness
  const f = globalFrame - 201;
  const zoom =
    f < 32
      ? interpolate(f, [0, 32], [1.24, 0.78], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        })
      : interpolate(f, [66, 92], [0.78, 1.02], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_IN_OUT,
        });

  const focusZ = interpolate(f, [0, 32], [92, 126], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const apart =
    f < 32
      ? interpolate(f, [0, 32], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        })
      : interpolate(f, [66, 92], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_IN_OUT,
        });

  const azimuth =
    f < 32
      ? 54
      : f < 66
      ? interpolate(f, [32, 66], [54, 42], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(f, [66, 92], [42, 45], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_IN_OUT,
        });

  const waterHighlight = interpolate(f, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const iceBobMm = f >= 92 ? 0 : Math.sin(f * 0.14) * 3.5;

  return {
    azimuth,
    zoom,
    focusZ,
    shellFrontPeel: 1,
    apart,
    copperHighlight: 0,
    waterHighlight,
    heatProgress: 0,
    iceBobMm,
  };
}

const TumblerPersistentStage: React.FC = () => {
  const frame = useCurrentFrame();
  const state = computeTumblerMotion(frame);

  return (
    <KitabedahStage noTopFade>
      <TumblerAnatomy
        azimuth={state.azimuth}
        elevation={28}
        zoom={state.zoom}
        focusZ={state.focusZ}
        shellFrontPeel={state.shellFrontPeel}
        apart={state.apart}
        copperHighlight={state.copperHighlight}
        waterHighlight={state.waterHighlight}
        heatProgress={state.heatProgress}
        iceBobMm={state.iceBobMm}
        frame={frame}
      />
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

export const TestTumblerObject3D: React.FC = () => {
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
      persistentStage={<TumblerPersistentStage />}
      thumbnail={<TumblerThumbnail />}
      scenes={scenes}
    />
  );
};
