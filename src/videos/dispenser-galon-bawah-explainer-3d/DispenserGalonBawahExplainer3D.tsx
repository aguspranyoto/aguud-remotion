import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/dispenser-galon-bawah-explainer-3d/audio/vo/raw_whisper.json";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  BlenderModel,
  BlenderScene3D,
  FlowPath3D,
  PartTransform,
  Vec3,
} from "../../kits/blender";
import {
  CompactChecklistCard,
  ImpactStamp,
  KITABEDAH_PALETTE,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  MicroDataCard,
  PartTag,
  StatusTone,
  TelemetryBar,
} from "../../kits/explainer";
import { DISPENSER_SFX_CUES } from "../dispenser-galon-bawah-explainer/DispenserGalonBawahExplainer";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const DISPENSER_GALON_BAWAH_EXPLAINER_3D_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const DISPENSER_GLB =
  "videos/dispenser-galon-bawah-explainer-3d/models/dispenser.glb";

// Water & thermal flow 3D waypoints (Three.js Y-up, front cutaway faces +Z)
const SUCTION_FLOW_PTS: Vec3[] = [
  [-0.016, -0.45, 0.02],
  [-0.016, -0.01, 0.02],
  [0.092, -0.01, 0.016],
];
const RISER_FLOW_PTS: Vec3[] = [
  [0.092, 0.02, 0.016],
  [0.092, 0.22, 0.016],
  [0.092, 0.375, 0.016],
  [0.02, 0.375, -0.02],
];
const COLD_FLOW_PTS: Vec3[] = [
  [-0.066, 0.33, -0.04],
  [-0.066, 0.26, -0.04],
  [0.064, 0.245, 0.115],
];
const HOT_FLOW_PTS: Vec3[] = [
  [0.066, 0.33, -0.04],
  [0.066, 0.25, -0.04],
  [-0.064, 0.245, 0.115],
];

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  const c = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * c,
    a[1] + (b[1] - a[1]) * c,
    a[2] + (b[2] - a[2]) * c,
  ];
}

/**
 * Single persistent 3D stage spanning the entire timeline (Frame 0 .. TOTAL_FRAMES).
 * Keeps WebGL context alive across all scenes for 2-3x faster renders and seamless camera transitions.
 */
const PersistentDispenser3D: React.FC = () => {
  const frame = useCurrentFrame();
  const ease = Easing.inOut(Easing.cubic);

  // Camera keyframes (pulled back to ~3.6m at fov=28 so full 1.03m tower sits cleanly in y=440..1520)
  type CamKey = { f: number; pos: Vec3; look: Vec3 };
  const keys: CamKey[] = [
    { f: 0, pos: [1.55, 0.28, 3.25], look: [0, -0.01, 0] }, // Frame 0 Thumbnail
    { f: 1, pos: [1.45, 0.25, 3.45], look: [0, -0.01, 0] }, // Scene 1 Hook
    { f: 164, pos: [1.85, 0.32, 3.25], look: [0, -0.01, 0] }, // Scene 2 Gravity
    { f: 284, pos: [1.55, 0.24, 3.35], look: [0, -0.01, 0] }, // Scene 3 Bongkar
    { f: 313, pos: [1.35, 0.12, 2.85], look: [0, -0.14, 0] }, // Scene 4a Galon
    { f: 419, pos: [1.15, 0.08, 2.15], look: [0.05, -0.05, 0] }, // Scene 4b Pompa 12V
    { f: 524, pos: [1.02, 0.06, 1.92], look: [0.07, -0.03, 0] }, // Scene 5a Membran vakum
    { f: 630, pos: [1.22, 0.14, 2.28], look: [0.05, 0.04, 0] }, // Scene 5b Naik gravitasi
    { f: 735, pos: [1.05, 0.14, 1.95], look: [0.07, 0.04, 0] }, // Scene 6 Katup 1 arah
    { f: 932, pos: [1.25, 0.42, 2.25], look: [0.02, 0.34, 0] }, // Scene 7 Tangki atas
    { f: 1081, pos: [1.05, 0.46, 1.95], look: [0.0, 0.37, 0] }, // Scene 8 Pelampung
    { f: 1278, pos: [1.28, 0.30, 2.38], look: [0.0, 0.20, 0] }, // Scene 9 Dua jalur
    { f: 1455, pos: [0.95, 0.24, 1.82], look: [0.06, 0.16, 0] }, // Scene 10a Elemen panas
    { f: 1585, pos: [1.08, 0.26, 1.88], look: [0.08, 0.19, 0] }, // Scene 10b Termostat
    { f: 1714, pos: [1.45, 0.18, 2.55], look: [-0.02, 0.02, 0] }, // Scene 11a Kompresor + tembaga
    { f: 1858, pos: [-0.95, 0.26, 1.92], look: [-0.06, 0.17, 0] }, // Scene 11b Air dingin
    { f: 2002, pos: [1.55, 0.28, 3.42], look: [0, -0.01, 0] }, // Scene 12 Outro
    { f: DISPENSER_GALON_BAWAH_EXPLAINER_3D_TOTAL_FRAMES, pos: [1.85, 0.30, 3.35], look: [0, -0.01, 0] },
  ];

  let camPos: Vec3 = keys[0].pos;
  let camLook: Vec3 = keys[0].look;
  if (frame === 0) {
    camPos = keys[0].pos;
    camLook = keys[0].look;
  } else {
    for (let i = 1; i < keys.length - 1; i++) {
      if (frame >= keys[i].f && frame <= keys[i + 1].f) {
        const span = Math.max(1, keys[i + 1].f - keys[i].f);
        const t = ease((frame - keys[i].f) / span);
        camPos = lerpVec3(keys[i].pos, keys[i + 1].pos, t);
        camLook = lerpVec3(keys[i].look, keys[i + 1].look, t);
        break;
      }
    }
  }

  // No-blink cutaway peel on Shell_Front
  // Frame 0 (thumbnail) = open; Scene 1-2 (1..283) = closed; Scene 3 (284..312) = monotonic 0.22 -> 0; Scene 4+ = hidden
  let shellFrontOpacity = 1;
  let shellFrontZ = 0;
  if (frame === 0 || frame >= 312) {
    shellFrontOpacity = 0;
    shellFrontZ = 0.25;
  } else if (frame >= 284) {
    const peelT = (frame - 284) / 28;
    shellFrontOpacity = Math.max(0, 0.22 * (1 - peelT));
    shellFrontZ = peelT * 0.22;
  }

  // Float switch vertical travel in Scene 8 (1081..1277)
  let floatYOffset = 0;
  if (frame >= 1081 && frame <= 1277) {
    const lf = frame - 1081;
    floatYOffset =
      lf < 95
        ? interpolate(lf, [0, 95], [0.012, -0.022])
        : interpolate(lf, [95, 185], [-0.022, 0.016], { extrapolateRight: "clamp" });
  }

  // Pump micro-vibration in Scene 5a (524..629)
  const pumpVib =
    frame >= 524 && frame <= 629 ? Math.sin(frame * 1.9) * 0.004 : 0;

  // Gentle staggered exploded teardown in Scene 12 (2002+)
  const explodeT =
    frame >= 2020
      ? interpolate(frame, [2020, 2095, 2165], [0, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: ease,
        })
      : 0;

  const parts: Record<string, PartTransform> = {
    Shell_Front: {
      opacity: shellFrontOpacity,
      visible: shellFrontOpacity > 0.01,
      positionOffset: [0, 0, shellFrontZ],
    },
    Base_Foot: {
      positionOffset: [0, -0.04 * explodeT, 0],
    },
    Gallon_19L: {
      positionOffset: [0, -0.025 * explodeT, 0.05 * explodeT],
      highlightColor:
        frame >= 313 && frame < 419 ? KITABEDAH_PALETTE.blue : undefined,
    },
    Suction_Pipe: {
      highlightColor:
        frame >= 313 && frame < 735 ? KITABEDAH_PALETTE.blue : undefined,
    },
    Water_Pump: {
      positionOffset: [0.04 * explodeT + pumpVib, 0, 0],
      highlightColor:
        frame === 0 || (frame >= 419 && frame < 735)
          ? KITABEDAH_PALETTE.yellow
          : undefined,
    },
    Check_Valve: {
      positionOffset: [0.04 * explodeT, 0.02 * explodeT, 0],
      highlightColor:
        frame >= 735 && frame < 932 ? KITABEDAH_PALETTE.green : undefined,
    },
    Riser_Pipe: {
      highlightColor:
        frame >= 932 && frame < 1081 ? KITABEDAH_PALETTE.blue : undefined,
    },
    Upper_Reservoir: {
      positionOffset: [0, 0.06 * explodeT, 0],
      highlightColor:
        frame >= 932 && frame < 1278 ? KITABEDAH_PALETTE.blue : undefined,
    },
    Float_Switch: {
      positionOffset: [0, floatYOffset + 0.075 * explodeT, 0],
      highlightColor:
        frame >= 1081 && frame < 1278 ? KITABEDAH_PALETTE.yellow : undefined,
    },
    Cold_Tank: {
      positionOffset: [-0.045 * explodeT, 0.025 * explodeT, 0],
      highlightColor:
        frame === 0 || (frame >= 1278 && frame < 1455) || (frame >= 1714 && frame < 2002)
          ? KITABEDAH_PALETTE.blue
          : undefined,
    },
    Evaporator_Coil: {
      positionOffset: [-0.045 * explodeT, 0.025 * explodeT, 0],
      highlightColor:
        frame >= 1714 && frame < 2002 ? KITABEDAH_PALETTE.blue : undefined,
    },
    Compressor: {
      positionOffset: [0.03 * explodeT, -0.02 * explodeT, 0],
      highlightColor:
        frame >= 1714 && frame < 1858 ? KITABEDAH_PALETTE.yellow : undefined,
    },
    Hot_Tank: {
      positionOffset: [0.045 * explodeT, 0.025 * explodeT, 0],
      highlightColor:
        frame === 0 || (frame >= 1278 && frame < 1585)
          ? KITABEDAH_PALETTE.red
          : undefined,
    },
    Heating_Element: {
      positionOffset: [0.045 * explodeT, 0.025 * explodeT, 0],
      highlightColor:
        frame === 0 || (frame >= 1455 && frame < 1585)
          ? KITABEDAH_PALETTE.red
          : undefined,
    },
    Thermostat: {
      positionOffset: [0.065 * explodeT, 0.025 * explodeT, 0],
      highlightColor:
        frame >= 1585 && frame < 1714 ? KITABEDAH_PALETTE.green : undefined,
    },
    Top_Cap: {
      positionOffset: [0, 0.095 * explodeT, 0],
    },
    Control_Buttons: {
      positionOffset: [0, 0.11 * explodeT, 0],
    },
  };

  const showSuctionFlow = frame === 0 || (frame >= 313 && frame < 1278) || frame >= 2002;
  const showRiserFlow = frame === 0 || (frame >= 630 && frame < 1455) || frame >= 2002;
  const showColdFlow = frame === 0 || (frame >= 1278 && frame < 1455) || (frame >= 1714);
  const showHotFlow = frame === 0 || (frame >= 1278 && frame < 1714) || frame >= 2002;

  return (
    <AbsoluteFill style={{ backgroundColor: KITABEDAH_PALETTE.canvas }}>
      <BlenderScene3D
        cameraPosition={camPos}
        cameraLookAt={camLook}
        fov={28}
      >
        <BlenderModel src={DISPENSER_GLB} parts={parts} kitabedahLook />
        <FlowPath3D
          points={SUCTION_FLOW_PTS}
          color={KITABEDAH_PALETTE.blue}
          radius={0.011}
          dashRepeat={6}
          speed={1.8}
          visible={showSuctionFlow}
        />
        <FlowPath3D
          points={RISER_FLOW_PTS}
          color={KITABEDAH_PALETTE.blue}
          radius={0.011}
          dashRepeat={6}
          speed={1.8}
          visible={showRiserFlow}
        />
        <FlowPath3D
          points={COLD_FLOW_PTS}
          color={KITABEDAH_PALETTE.blue}
          radius={0.01}
          dashRepeat={5}
          speed={1.5}
          visible={showColdFlow}
        />
        <FlowPath3D
          points={HOT_FLOW_PTS}
          color={KITABEDAH_PALETTE.red}
          radius={0.01}
          dashRepeat={5}
          speed={1.5}
          visible={showHotFlow}
        />
      </BlenderScene3D>
    </AbsoluteFill>
  );
};

type HudBeatProps = {
  header: Array<{ text: string; accent?: boolean }>;
  telemetry: {
    value: string | ((frame: number) => string);
    unit: string;
    status: { label: string; tone: StatusTone };
    subReadout?: string;
    subPill?: { label: string; tone: StatusTone };
  };
  shakePx?: number;
  overlays?: (frame: number) => React.ReactNode;
};

const HudBeat3D: React.FC<HudBeatProps> = ({
  header,
  telemetry,
  shakePx = 0,
  overlays,
}) => {
  const frame = useCurrentFrame();
  const val =
    typeof telemetry.value === "function" ? telemetry.value(frame) : telemetry.value;
  return (
    <KitabedahStage
      transparentCanvas
      shakePx={shakePx}
      hud={
        <KitabedahHud>
          <KitabedahHeader segments={header} />
          <TelemetryBar
            value={val}
            unit={telemetry.unit}
            status={telemetry.status}
            subReadout={telemetry.subReadout}
            subPill={telemetry.subPill}
          />
        </KitabedahHud>
      }
    >
      {overlays ? overlays(frame) : null}
    </KitabedahStage>
  );
};

const Thumbnail3D: React.FC = () => (
  <KitabedahStage
    transparentCanvas
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "Galon di bawah,\nkok airnya " },
            { text: "bisa naik?", accent: true },
          ]}
        />
        <TelemetryBar
          value="90 / 6"
          unit="°C"
          status={{ label: "BEDAH 3D", tone: "red" }}
          subReadout="12V POMPA"
        />
      </KitabedahHud>
    }
  >
    <PartTag label="TANGKI PANAS" arrow="left" x={885} y={760} variant="red" instant />
    <PartTag label="TANGKI DINGIN" arrow="right" x={190} y={780} variant="blue" instant />
    <PartTag label="POMPA 12V" arrow="left" x={880} y={1085} variant="yellow" instant />
    <PartTag label="GALON 19 L" arrow="right" x={180} y={1290} variant="dark" instant />
  </KitabedahStage>
);

export const DispenserGalonBawahExplainer3D: React.FC = () => {
  const lastSceneDur = Math.max(
    120,
    DISPENSER_GALON_BAWAH_EXPLAINER_3D_TOTAL_FRAMES - 2002
  );

  const scenes: VideoSceneSpec[] = [
    {
      id: "01-hook",
      durationInFrames: 163,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Galon di bawah,\nkok airnya " },
            { text: "bisa naik?", accent: true },
          ]}
          telemetry={{
            value: "19.0",
            unit: "L",
            status: { label: "GALON BAWAH", tone: "blue" },
            subReadout: "PANAS & DINGIN",
          }}
          overlays={() => (
            <>
              <PartTag label="KRAN ATAS" arrow="left" x={880} y={740} variant="dark" />
              <PartTag label="GALON DI BAWAH" arrow="right" x={200} y={1260} variant="blue" />
            </>
          )}
        />
      ),
    },
    {
      id: "02-gravitasi",
      durationInFrames: 120,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Dispenser biasa\ncuma pakai " },
            { text: "gravitasi", accent: true },
          ]}
          telemetry={{
            value: "0.0",
            unit: "m/s",
            status: { label: "MELAWAN GRAVITASI", tone: "amber" },
          }}
          overlays={() => (
            <MicroDataCard
              eyebrow="GRAVITASI VS POMPA"
              title="Galon atas: jatuh sendiri"
              banner={{ text: "GALON BAWAH: DISEDOT NAIK 1 M", tone: "green" }}
              x={64}
              y={455}
              width={440}
            />
          )}
        />
      ),
    },
    {
      id: "03-bongkar",
      durationInFrames: 29,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Kita " },
            { text: "bongkar", accent: true },
            { text: "\nisi dalamnya" },
          ]}
          telemetry={{
            value: "23",
            unit: "PART",
            status: { label: "POTONGAN 3D", tone: "red" },
          }}
          shakePx={3}
          overlays={() => (
            <ImpactStamp text="BONGKAR!" variant="yellow" x={640} y={485} rotationDeg={-7} />
          )}
        />
      ),
    },
    {
      id: "04a-galon-pipa",
      durationInFrames: 106,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Pipa sedot masuk\nke dasar " },
            { text: "galon 19 liter", accent: true },
          ]}
          telemetry={{
            value: "19.0",
            unit: "L",
            status: { label: "PIPA SEDOT", tone: "blue" },
          }}
          overlays={() => (
            <>
              <PartTag label="GALON 19 L" arrow="right" x={180} y={1180} variant="blue" />
              <PartTag label="PIPA SEDOT" arrow="left" x={880} y={960} variant="dark" />
            </>
          )}
        />
      ),
    },
    {
      id: "04b-pompa-12v",
      durationInFrames: 105,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Semua dimulai dari\n" },
            { text: "pompa kecil 12 volt", accent: true },
          ]}
          telemetry={{
            value: "12.0",
            unit: "V DC",
            status: { label: "POMPA AKTIF", tone: "yellow" },
          }}
          overlays={() => (
            <PartTag label="POMPA 12V DC" arrow="left" x={875} y={950} variant="yellow" />
          )}
        />
      ),
    },
    {
      id: "05a-membran-vakum",
      durationInFrames: 106,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Membran bergetar\nbikin " },
            { text: "ruang hampa", accent: true },
          ]}
          telemetry={{
            value: (f) => (-0.1 - 0.35 * Math.min(1, f / 60)).toFixed(2),
            unit: "bar",
            status: { label: "VAKUM SEDOT", tone: "red" },
          }}
          shakePx={1.5}
          overlays={() => (
            <ImpactStamp text="SEDOT!" variant="blue" x={675} y={500} rotationDeg={6} />
          )}
        />
      ),
    },
    {
      id: "05b-naik-gravitasi",
      durationInFrames: 105,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Air tersedot naik\n" },
            { text: "melawan gravitasi", accent: true },
          ]}
          telemetry={{
            value: (f) =>
              interpolate(f, [0, 70], [0.4, 1.4], { extrapolateRight: "clamp" }).toFixed(
                1
              ),
            unit: "L/m",
            status: { label: "MENGALIR NAIK", tone: "blue" },
          }}
          overlays={() => (
            <PartTag label="ALIRAN NAIK" arrow="left" x={880} y={840} variant="blue" />
          )}
        />
      ),
    },
    {
      id: "06-katup-satu-arah",
      durationInFrames: 197,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Katup satu arah\n" },
            { text: "cegah air turun lagi", accent: true },
          ]}
          telemetry={{
            value: "1",
            unit: "ARAH",
            status: { label: "TERKUNCI", tone: "green" },
            subReadout: "CHECK VALVE",
          }}
          overlays={() => (
            <>
              <PartTag label="KATUP SATU ARAH" arrow="left" x={855} y={860} variant="yellow" />
              <ImpactStamp text="ANTI BALIK!" variant="yellow" x={72} y={490} rotationDeg={-6} />
            </>
          )}
        />
      ),
    },
    {
      id: "07-tangki-atas",
      durationInFrames: 149,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Air naik ke " },
            { text: "tangki atas", accent: true },
            { text: "\nlewat selang silikon" },
          ]}
          telemetry={{
            value: (f) =>
              interpolate(f, [0, 110], [0.55, 0.95], {
                extrapolateRight: "clamp",
              }).toFixed(2),
            unit: "m",
            status: { label: "MENGISI ATAS", tone: "blue" },
          }}
          overlays={() => (
            <PartTag label="TANGKI ATAS" arrow="left" x={880} y={760} variant="blue" />
          )}
        />
      ),
    },
    {
      id: "08-pelampung",
      durationInFrames: 197,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Pelampung otomatis\n" },
            { text: "nyala-matikan pompa", accent: true },
          ]}
          telemetry={{
            value: (f) => (f < 95 ? "TURUN" : "PENUH"),
            unit: "LEVEL",
            status: { label: "SAKELAR OTOMATIS", tone: "green" },
          }}
          overlays={(f) => (
            <>
              <PartTag label="PELAMPUNG" arrow="right" x={180} y={780} variant="yellow" />
              <MicroDataCard
                eyebrow="SAKELAR PELAMPUNG"
                title={f < 95 ? "Air turun → Pompa ON" : "Tangki penuh → Pompa OFF"}
                banner={{
                  text: f < 95 ? "POMPA NYALA OTOMATIS" : "POMPA MATI OTOMATIS",
                  tone: "green",
                }}
                x={575}
                y={465}
                width={440}
              />
            </>
          )}
        />
      ),
    },
    {
      id: "09-dua-jalur",
      durationInFrames: 177,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Air dibagi ke " },
            { text: "2 jalur:", accent: true },
            { text: "\ntangki panas & dingin" },
          ]}
          telemetry={{
            value: "2",
            unit: "TANGKI",
            status: { label: "TERPISAH", tone: "blue" },
          }}
          overlays={() => (
            <>
              <PartTag label="TANGKI DINGIN" arrow="right" x={190} y={960} variant="blue" />
              <PartTag label="TANGKI PANAS" arrow="left" x={880} y={960} variant="red" />
            </>
          )}
        />
      ),
    },
    {
      id: "10a-elemen-panas",
      durationInFrames: 130,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Elemen " },
            { text: "380 watt", accent: true },
            { text: "\nmanasin air ke 90°C" },
          ]}
          telemetry={{
            value: (f) =>
              Math.round(
                interpolate(f, [0, 110], [27, 90], { extrapolateRight: "clamp" })
              ).toString(),
            unit: "°C",
            status: { label: "MEMANASKAN", tone: "red" },
            subReadout: "380 W",
          }}
          overlays={() => (
            <PartTag label="ELEMEN 380 W" arrow="left" x={875} y={1020} variant="red" />
          )}
        />
      ),
    },
    {
      id: "10b-termostat",
      durationInFrames: 129,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Termostat otomatis\n" },
            { text: "mutus listrik", accent: true },
            { text: " biar aman" },
          ]}
          telemetry={{
            value: "90",
            unit: "°C",
            status: { label: "LISTRIK PUTUS", tone: "green" },
            subReadout: "0 W · AMAN",
          }}
          shakePx={1.8}
          overlays={() => (
            <>
              <PartTag label="TERMOSTAT" arrow="left" x={885} y={880} variant="yellow" />
              <ImpactStamp text="KLIK! MATI" variant="yellow" x={76} y={485} rotationDeg={-6} />
            </>
          )}
        />
      ),
    },
    {
      id: "11a-kompresor-tembaga",
      durationInFrames: 144,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Kompresor ngalirin " },
            { text: "freon", accent: true },
            { text: "\nke lilitan pipa tembaga" },
          ]}
          telemetry={{
            value: "85",
            unit: "W",
            status: { label: "KOMPRESOR NYALA", tone: "blue" },
            subReadout: "FREON R134A",
          }}
          overlays={() => (
            <>
              <PartTag label="PIPA TEMBAGA" arrow="right" x={190} y={760} variant="blue" />
              <PartTag label="KOMPRESOR" arrow="left" x={880} y={1320} variant="dark" />
            </>
          )}
        />
      ),
    },
    {
      id: "11b-air-dingin",
      durationInFrames: 144,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Panas air disedot\nsampai " },
            { text: "5–10 derajat", accent: true },
          ]}
          telemetry={{
            value: (f) =>
              Math.round(
                interpolate(f, [0, 110], [24, 6], { extrapolateRight: "clamp" })
              ).toString(),
            unit: "°C",
            status: { label: "AIR DINGIN SIAP", tone: "blue" },
          }}
          overlays={() => (
            <>
              <PartTag label="TANGKI DINGIN" arrow="right" x={190} y={960} variant="blue" />
              <ImpactStamp text="SEGAR!" variant="blue" x={700} y={490} rotationDeg={7} />
            </>
          )}
        />
      ),
    },
    {
      id: "12-outro",
      durationInFrames: lastSceneDur,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Begitu cara kerja\n" },
            { text: "dispenser galon bawah", accent: true },
          ]}
          telemetry={{
            value: "90 / 6",
            unit: "°C",
            status: { label: "TERBONGKAR", tone: "green" },
          }}
          overlays={() => (
            <CompactChecklistCard
              title="RINGKASAN CARA KERJA"
              items={[
                "Pompa 12V + katup 1 arah",
                "Pelampung atur tangki atas",
                "Pemanas 380W & kompresor",
              ]}
              x={56}
              y={455}
            />
          )}
        />
      ),
    },
  ];

  return (
    <VideoShell
      persistentStage={<PersistentDispenser3D />}
      thumbnail={<Thumbnail3D />}
      scenes={scenes}
      words={WORDS}
      voiceoverSrc="videos/dispenser-galon-bawah-explainer-3d/audio/audio_concat.wav"
      sfxCues={DISPENSER_SFX_CUES}
    />
  );
};
