import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import rawWhisper from "../../../public/videos/septic-tank-explainer-3d/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import { parseWhisperLines, RawWhisperLine, totalFramesFromWhisper } from "../../core/whisper";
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
  PartTag,
  StatusTone,
  TelemetryBar,
} from "../../kits/explainer";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const SEPTIC_TANK_EXPLAINER_3D_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES);

const FPS = 30;
const SEPTIC_GLB = "videos/septic-tank-explainer-3d/models/septic-tank-site.glb";
const HOUSE_GLB = "models/house1.glb";
const SFX_DIR = "videos/kamera-zoom-hp-explainer-3d/audio/sfx";

// Exact line start timestamps (seconds) from raw_whisper.json
const L = [
  0, 6.88, 11.68, 17.76, 24.32, 31.68, 37.76, 42.88, 48.16, 54.4, 59.2, 66.08, 74.08, 81.44, 86.4,
];

const SFX_CUES: SfxCue[] = [
  { src: `${SFX_DIR}/whoosh-open.wav`, atSec: 0.35, volume: 0.32 },
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: L[1] + 0.4, volume: 0.38 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: L[2] + 1.4, volume: 0.34 },
  { src: `${SFX_DIR}/rf-ping.wav`, atSec: L[3] + 0.6, volume: 0.32 },
  { src: `${SFX_DIR}/clock-tick.wav`, atSec: L[4] + 1.2, volume: 0.30 },
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: L[5] + 0.5, volume: 0.38 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: L[6] + 0.8, volume: 0.36 },
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: L[7] + 0.6, volume: 0.36 },
  { src: `${SFX_DIR}/whoosh-open.wav`, atSec: L[8] + 0.7, volume: 0.35 },
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: L[9] + 0.4, volume: 0.34 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: L[10] + 0.9, volume: 0.36 },
  { src: `${SFX_DIR}/rf-ping.wav`, atSec: L[11] + 0.8, volume: 0.34 },
  { src: `${SFX_DIR}/whoosh-open.wav`, atSec: L[12] + 0.6, volume: 0.35 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: L[13] + 0.4, volume: 0.36 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: L[14] + 0.2, volume: 0.40 },
];

// 3D FlowPath waypoints — Forma (x, y, z) -> Three.js (x, z, -y)
const INLET_FLOW_PTS: Vec3[] = [
  [-4.15, 0.08, 0.0],
  [-3.8, -0.32, 0.0],
  [-1.12, -0.4, 0.0],
  [-0.9, -0.4, 0.0],
  [-0.9, -0.82, 0.0],
];

const SEEPAGE_FLOW_PTS: Vec3[] = [
  [-1.2, -1.55, 0.0],
  [-4.2, -1.55, -0.4],
  [-8.0, -1.4, -1.2],
  [-11.2, -0.6, -2.0],
  [-11.2, 0.45, -2.0],
];

const INTERNAL_FLOW_PTS: Vec3[] = [
  [-0.9, -0.82, 0.0],
  [-0.3, -0.95, 0.0],
  [0.34, -0.88, 0.0],
  [0.9, -0.85, 0.0],
  [0.9, -0.48, 0.0],
  [1.45, -0.60, 0.0],
  [3.6, -0.64, 0.0],
];

const VENT_FLOW_PTS: Vec3[] = [
  [-0.54, 0.50, -0.25],
  [-0.46, 0.68, -0.25],
  [-0.42, 0.98, -0.25],
  [-0.38, 1.28, -0.25],
];

const EASE = Easing.inOut(Easing.cubic);

function ramp(t: number, a: number, b: number): number {
  return interpolate(t, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
}

function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

function lerpVec3(a: Vec3, b: Vec3, k: number): Vec3 {
  const c = Math.max(0, Math.min(1, k));
  return [a[0] + (b[0] - a[0]) * c, a[1] + (b[1] - a[1]) * c, a[2] + (b[2] - a[2]) * c];
}

// Continuous smooth camera rig keyframes (Three.js Y-up: +Z is front toward camera)
type CamKey3D = { t: number; pos: Vec3; look: Vec3 };
const CAM_KEYS: CamKey3D[] = [
  { t: 0.0, pos: [-1.8, 2.35, 6.4], look: [0.3, -0.55, -0.6] }, // Establish yard + pit
  { t: L[1], pos: [-4.8, 2.65, 8.8], look: [-4.2, -0.25, -0.9] }, // Wide to show well seepage
  { t: L[2], pos: [-4.4, 2.55, 8.6], look: [-3.8, -0.3, -0.8] }, // 10 m safe distance well <-> tank
  { t: L[2] + 2.8, pos: [-0.8, 1.95, 5.2], look: [0.1, -0.8, 0.0] }, // Push into concrete tank
  { t: L[3], pos: [0.2, 1.55, 4.35], look: [0.15, -0.85, 0.0] }, // 2 chambers & Baffle Wall
  { t: L[4], pos: [-0.35, 1.45, 4.1], look: [-0.25, -0.95, 0.0] }, // Chamber 1 anaerobic bacteria
  { t: L[5], pos: [-1.45, 1.35, 3.65], look: [-0.85, -0.55, 0.0] }, // Macro inlet splash problem
  { t: L[6], pos: [-1.35, 1.3, 3.55], look: [-0.85, -0.58, 0.0] }, // Inlet Tee plunge
  { t: L[7], pos: [-0.3, 1.65, 4.15], look: [-0.2, -0.35, 0.0] }, // Methane gas pressure
  { t: L[8], pos: [-0.55, 1.85, 4.35], look: [-0.45, 0.15, -0.15] }, // Vent pipe rising
  { t: L[9], pos: [1.35, 1.35, 3.65], look: [0.85, -0.65, 0.0] }, // Macro outlet side risk
  { t: L[10], pos: [1.45, 1.3, 3.6], look: [0.95, -0.65, 0.0] }, // Outlet Tee 8 cm lower
  { t: L[11], pos: [2.95, 1.7, 4.55], look: [2.65, -0.75, 0.0] }, // Soakaway trench build
  { t: L[12], pos: [0.4, 2.15, 5.2], look: [0.25, -0.35, 0.0] }, // Top slab + 2 manholes
  { t: L[13], pos: [-2.2, 2.35, 7.2], look: [-0.8, -0.35, -0.5] }, // Pull back verdict + clean well
  { t: 100.0, pos: [-2.0, 2.35, 7.0], look: [-0.5, -0.35, -0.5] },
];

function cameraAt3D(t: number): { pos: Vec3; look: Vec3 } {
  let i = 0;
  while (i < CAM_KEYS.length - 2 && t > CAM_KEYS[i + 1].t) i++;
  const a = CAM_KEYS[i];
  const b = CAM_KEYS[i + 1];
  const k = ramp(t, a.t, b.t);
  return {
    pos: lerpVec3(a.pos, b.pos, k),
    look: lerpVec3(a.look, b.look, k),
  };
}

function computeSeptic3DState(globalFrame: number) {
  const isThumb = globalFrame === 0;
  const t = isThumb ? L[13] + 2.0 : (globalFrame - 1) / FPS;

  const cam = isThumb
    ? { pos: [-1.1, 2.35, 6.85] as Vec3, look: [0.65, -0.55, -0.3] as Vec3 }
    : cameraAt3D(t);

  // Sequential construction & problem ramps
  const yardLift = ramp(t, 0.4, 2.6);
  const frontSoilPeel = ramp(t, L[2] + 0.4, L[2] + 2.2);
  const rawWasteVis = t >= 3.2 && t < L[2] + 1.4;
  const tankBuild = ramp(t, L[2] + 1.4, L[2] + 3.8);
  const baffleBuild = ramp(t, L[3] + 0.4, L[3] + 2.6);
  const liqFill = ramp(t, L[4] + 0.2, L[4] + 2.4);
  const sludgeFill = ramp(t, L[4] + 1.2, L[4] + 3.6);
  const scumFill = ramp(t, L[4] + 2.0, L[4] + 3.8);
  const inletTeeBuild = ramp(t, L[6] + 0.2, L[6] + 2.0);
  const ventBuild = ramp(t, L[8] + 0.2, L[8] + 2.2);
  const outletTeeBuild = ramp(t, L[10] + 0.2, L[10] + 2.0);
  const soakGravelBuild = ramp(t, L[11] + 0.2, L[11] + 2.2);
  const soakPipeBuild = ramp(t, L[11] + 1.4, L[11] + 3.0);
  const soakIjukBuild = ramp(t, L[11] + 2.8, L[11] + 4.4);
  const topSlabBuild = ramp(t, L[12] + 0.2, L[12] + 2.2);
  const manholeBuild = ramp(t, L[12] + 1.6, L[12] + 3.2);

  // Active semantic highlights ("THIS PART RIGHT NOW" = #FFD93B, danger = #E5484D)
  const wellPolluted = t >= L[1] + 0.8 && t < L[2] + 1.0;
  const baffleHi = t >= L[3] + 0.3 && t < L[4] ? KITABEDAH_PALETTE.yellow : undefined;
  const sludgeHi = t >= L[4] + 1.2 && t < L[5] ? KITABEDAH_PALETTE.yellow : undefined;
  const inletPipeHi = t >= L[5] + 0.2 && t < L[6] ? KITABEDAH_PALETTE.red : undefined;
  const inletTeeHi = t >= L[6] + 0.2 && t < L[7] ? KITABEDAH_PALETTE.yellow : undefined;
  const ventHi = t >= L[8] + 0.2 && t < L[9] ? KITABEDAH_PALETTE.yellow : undefined;
  const outletTeeHi = t >= L[10] + 0.2 && t < L[11] ? KITABEDAH_PALETTE.yellow : undefined;
  const soakPipeHi = t >= L[11] + 0.4 && t < L[12] ? KITABEDAH_PALETTE.yellow : undefined;
  const manholeHi = t >= L[12] + 1.4 && t < L[13] ? KITABEDAH_PALETTE.yellow : undefined;

  // Liquid bottom-anchored scaleY (Liquid_Layer center y=-0.985, height=0.93 -> bottom=-1.45)
  const liqScaleY = lerp(0.05, 1.0, liqFill);
  const liqOffsetY = -0.465 * (1 - liqScaleY);

  // No-blink cutaway: Tank_Front_Cutaway stays open during cutaway beats (peels cleanly if shown)
  const parts: Record<string, PartTransform> = {
    Yard_Cover: {
      visible: !isThumb && yardLift < 0.98,
      opacity: 1 - yardLift,
      positionOffset: [0, yardLift * 1.4, 0],
    },
    Terrain_Front_Cutaway: {
      visible: !isThumb && frontSoilPeel < 0.98,
      opacity: Math.max(0, 1 - frontSoilPeel),
      positionOffset: [0, -frontSoilPeel * 1.2, 0],
    },
    Raw_Pit_Waste: {
      visible: !isThumb && rawWasteVis,
    },
    Clean_Well_Water: {
      visible: true,
      highlightColor: wellPolluted ? KITABEDAH_PALETTE.red : undefined,
    },
    Tank_Base_Gravel: {
      visible: isThumb || tankBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - tankBuild) * 0.8, 0],
    },
    Tank_Back_Shell: {
      visible: isThumb || tankBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - tankBuild) * 1.1, 0],
    },
    Tank_Front_Cutaway: {
      visible: false,
    },
    Baffle_Wall: {
      visible: isThumb || baffleBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - baffleBuild) * 1.1, 0],
      highlightColor: baffleHi,
    },
    Liquid_Layer: {
      visible: isThumb || liqFill > 0.02,
      scale: [1, isThumb ? 1 : liqScaleY, 1],
      positionOffset: [0, isThumb ? 0 : liqOffsetY, 0],
    },
    Sludge_Layer: {
      visible: isThumb || sludgeFill > 0.02,
      scale: [1, isThumb ? 1 : lerp(0.1, 1, sludgeFill), 1],
      highlightColor: sludgeHi,
    },
    Scum_Layer: {
      visible: isThumb || scumFill > 0.02,
      opacity: isThumb ? 1 : scumFill,
    },
    Inlet_House_Pipe: {
      visible: isThumb || t >= 2.4,
      highlightColor: inletPipeHi,
    },
    Inlet_Gasket: {
      visible: isThumb || inletTeeBuild > 0.02,
    },
    Inlet_Tee_Pipe: {
      visible: isThumb || inletTeeBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - inletTeeBuild) * 0.65, 0],
      highlightColor: inletTeeHi,
    },
    Outlet_Gasket: {
      visible: isThumb || outletTeeBuild > 0.02,
    },
    Outlet_Tee_Pipe: {
      visible: isThumb || outletTeeBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - outletTeeBuild) * 0.65, 0],
      highlightColor: outletTeeHi,
    },
    Vent_Pipe_Assembly: {
      visible: isThumb || ventBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - ventBuild) * -0.75, 0],
      highlightColor: ventHi,
    },
    Soakaway_Gravel: {
      visible: isThumb || soakGravelBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - soakGravelBuild) * 0.75, 0],
    },
    Soakaway_Pebbles: {
      visible: isThumb || soakGravelBuild > 0.4,
    },
    Soakaway_Pipe: {
      visible: isThumb || soakPipeBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - soakPipeBuild) * 0.6, 0],
      highlightColor: soakPipeHi,
    },
    Soakaway_Sand_Ijuk: {
      visible: isThumb || soakIjukBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - soakIjukBuild) * 0.65, 0],
    },
    Top_Slab_Cover: {
      visible: isThumb || topSlabBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - topSlabBuild) * 1.25, 0],
    },
    Manhole_Collars: {
      visible: isThumb || manholeBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - manholeBuild) * 0.9, 0],
      highlightColor: manholeHi,
    },
    Manhole_Covers: {
      visible: isThumb || manholeBuild > 0.02,
      positionOffset: [0, isThumb ? 0 : (1 - manholeBuild) * 1.15, 0],
      highlightColor: manholeHi,
    },
    Manhole_Bolts: {
      visible: isThumb || manholeBuild > 0.5,
    },
  };

  return {
    cam,
    parts,
    showInletFlow: isThumb || (t >= 3.4 && t < L[2] + 0.5) || t >= L[6] + 1.0,
    inletFlowRed: t >= 3.4 && t < L[2] + 0.5,
    showSeepageFlow: !isThumb && t >= L[1] + 0.4 && t < L[2] + 0.8,
    showInternalFlow: isThumb || t >= L[10] + 1.2,
    showVentFlow: isThumb || t >= L[8] + 1.4,
    showGasPressure: !isThumb && t >= L[7] + 0.4 && t < L[8] + 1.4,
  };
}

const SepticPersistentStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const st = computeSeptic3DState(frame);

  return (
    <KitabedahStage noTopFade>
      <BlenderScene3D cameraPosition={st.cam.pos} cameraLookAt={st.cam.look} fov={50}>
        <BlenderModel src={SEPTIC_GLB} autoCenter={false} parts={st.parts} />
        {/* Neighboring background houses reusing shared models/house1.glb */}
        <BlenderModel src={HOUSE_GLB} autoCenter={false} position={[-6.8, 0.18, -16.8]} rotation={[0, 0, 0]} />
        <BlenderModel src={HOUSE_GLB} autoCenter={false} position={[3.6, 0.18, -16.8]} rotation={[0, 0, 0]} />
        <BlenderModel src={HOUSE_GLB} autoCenter={false} position={[12.5, 0.18, -4.5]} rotation={[0, -Math.PI * 0.5, 0]} />

        <FlowPath3D
          points={INLET_FLOW_PTS}
          color={st.inletFlowRed ? KITABEDAH_PALETTE.red : KITABEDAH_PALETTE.blue}
          radius={0.055}
          dashRepeat={7}
          speed={1.6}
          visible={st.showInletFlow}
        />
        <FlowPath3D
          points={SEEPAGE_FLOW_PTS}
          color={KITABEDAH_PALETTE.red}
          radius={0.07}
          dashRepeat={9}
          speed={1.8}
          visible={st.showSeepageFlow}
        />
        <FlowPath3D
          points={INTERNAL_FLOW_PTS}
          color={KITABEDAH_PALETTE.blue}
          radius={0.052}
          dashRepeat={8}
          speed={1.4}
          visible={st.showInternalFlow}
        />
        <FlowPath3D
          points={VENT_FLOW_PTS}
          color={st.showGasPressure ? KITABEDAH_PALETTE.red : KITABEDAH_PALETTE.green}
          radius={0.042}
          dashRepeat={5}
          speed={1.5}
          visible={st.showVentFlow || st.showGasPressure}
        />
      </BlenderScene3D>
    </KitabedahStage>
  );
};

type Seg = { text: string; accent?: boolean };
type StaticTag = {
  label: string;
  x: number;
  y: number;
  variant?: "dark" | "blue" | "yellow" | "red";
  arrow?: "left" | "right" | "none";
  delay?: number;
};

type Beat3DDef = {
  id: string;
  from: number;
  to: number;
  header: Seg[];
  value: (t: number) => string;
  unit: string;
  status: { label: string; tone: StatusTone };
  tags?: StaticTag[];
  stamp?: { text: string; variant?: "yellow" | "red" | "blue"; y?: number; rot?: number };
  shake?: boolean;
  overlays?: () => React.ReactNode;
};

const fmt = (n: number) => String(Math.round(n));

const Beat3D: React.FC<{ def: Beat3DDef; startFrame: number }> = ({ def, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (startFrame + frame) / fps;
  const shakePx = def.shake && frame >= 10 && frame <= 24 ? Math.sin(frame * 2.4) * 5 : 0;

  return (
    <KitabedahStage
      transparentCanvas
      shakePx={shakePx}
      hud={
        <KitabedahHud>
          <KitabedahHeader segments={def.header} />
          <TelemetryBar value={def.value(t)} unit={def.unit} status={def.status} />
        </KitabedahHud>
      }
    >
      {def.tags?.map((tg, i) => (
        <PartTag
          key={i}
          label={tg.label}
          x={tg.x}
          y={tg.y}
          variant={tg.variant ?? "dark"}
          arrow={tg.arrow ?? "none"}
          delayFrames={tg.delay ?? 10 + i * 8}
        />
      ))}

      {def.overlays ? def.overlays() : null}

      {def.stamp ? (
        <Interactive.Div
          name={`Stamp3D-${def.id}`}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: interpolate(frame, [8, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <ImpactStamp
            text={def.stamp.text}
            x={540}
            y={def.stamp.y ?? 515}
            variant={def.stamp.variant ?? "yellow"}
            rotationDeg={def.stamp.rot ?? -4}
            fontSize={62}
            delayFrames={10}
          />
        </Interactive.Div>
      ) : null}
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
            { text: "Cara bikin septic tank\n" },
            { text: "aman & bebas bau", accent: true },
          ]}
        />
        <TelemetryBar value="10+" unit="m dari sumur" status={{ label: "SNI 2398", tone: "green" }} />
      </KitabedahHud>
    }
  >
    <PartTag label="2 RUANG SEKAT" x={270} y={530} variant="dark" arrow="right" instant />
    <PartTag label="BIDANG RESAPAN" x={810} y={1420} variant="blue" arrow="left" instant />
  </KitabedahStage>
);

const LAST_END = WHISPER_LINES[WHISPER_LINES.length - 1].globalEnd + 0.25;

// 19 beats — every single scene strictly <= 210 frames (7 s)
const BEATS_3D: Beat3DDef[] = [
  {
    id: "s01a-dig",
    from: L[0],
    to: 3.44,
    header: [{ text: "Gali lubang di halaman,\n" }, { text: "buat pembuangan awal", accent: true }],
    value: (t) => fmt(Math.min(1, t / 3.0) * 160),
    unit: "cm dalam",
    status: { label: "MENGGALI", tone: "yellow" },
    tags: [{ label: "LUBANG GALIAN", x: 540, y: 1430, variant: "dark" }],
  },
  {
    id: "s01b-rawpipe",
    from: 3.44,
    to: L[1],
    header: [{ text: "Alirkan pipa kloset\n" }, { text: "langsung ke lubang", accent: true }],
    value: () => "110",
    unit: "mm pipa",
    status: { label: "SEDERHANA", tone: "blue" },
    tags: [{ label: "PIPA DARI KLOSET", x: 265, y: 540, variant: "blue", arrow: "right" }],
  },
  {
    id: "s02-seepage",
    from: L[1],
    to: L[2],
    header: [{ text: "Air kotor merembes,\n" }, { text: "cemari air sumur!", accent: true }],
    value: () => "BOCOR",
    unit: "tanah",
    status: { label: "BAHAYA", tone: "red" },
    shake: true,
    stamp: { text: "CEMARI SUMUR!", variant: "red", y: 515 },
    tags: [{ label: "SUMUR TERCEMAR", x: 250, y: 690, variant: "red", arrow: "none" }],
  },
  {
    id: "s03-distance-tank",
    from: L[2],
    to: L[3],
    header: [{ text: "Jarak minimal 10 meter,\n" }, { text: "bangun kotak beton kedap", accent: true }],
    value: (t) => (t < L[2] + 2.5 ? "10" : "2,3×1,2"),
    unit: "meter",
    status: { label: "KEDAP AIR", tone: "green" },
    tags: [
      { label: "MIN. 10 METER", x: 260, y: 530, variant: "yellow" },
      { label: "BETON KEDAP AIR", x: 760, y: 1435, variant: "dark" },
    ],
  },
  {
    id: "s04-baffle",
    from: L[3],
    to: L[4],
    header: [{ text: "Pasang dinding sekat,\n" }, { text: "bagi jadi 2 ruang", accent: true }],
    value: () => "2/3 : 1/3",
    unit: "rasio",
    status: { label: "SEKAT TENGAH", tone: "yellow" },
    tags: [
      { label: "RUANG 1 (2/3)", x: 310, y: 530, variant: "dark" },
      { label: "RUANG 2 (1/3)", x: 775, y: 530, variant: "blue" },
    ],
  },
  {
    id: "s05a-anaerobic",
    from: L[4],
    to: 28.0,
    header: [{ text: "Ruang gelap tanpa oksigen,\n" }, { text: "rumah bakteri baik", accent: true }],
    value: () => "0%",
    unit: "oksigen",
    status: { label: "ANAEROB", tone: "yellow" },
    tags: [{ label: "BAKTERI ANAEROB", x: 540, y: 535, variant: "yellow" }],
  },
  {
    id: "s05b-sludge",
    from: 28.0,
    to: L[5],
    header: [{ text: "Kotoran padat terurai,\n" }, { text: "mengendap jadi lumpur", accent: true }],
    value: (t) => fmt(Math.min(1, (t - 28.0) / 3.2) * 70),
    unit: "% terurai",
    status: { label: "MENGENDAP", tone: "green" },
    tags: [{ label: "ENDAPAN LUMPUR", x: 540, y: 1440, variant: "dark" }],
  },
  {
    id: "s06-splash",
    from: L[5],
    to: L[6],
    header: [{ text: "Air siraman menyiprat,\n" }, { text: "bau naik ke kamar mandi", accent: true }],
    value: () => "BAU NAIK",
    unit: "balik",
    status: { label: "MASALAH", tone: "red" },
    shake: true,
    stamp: { text: "BAU BALIK!", variant: "red", y: 520 },
  },
  {
    id: "s07-inlet-tee",
    from: L[6],
    to: L[7],
    header: [{ text: "Pasang pipa huruf T,\n" }, { text: "ujungnya tercelup air", accent: true }],
    value: () => "-35",
    unit: "cm celup",
    status: { label: "BAU TERKUNCI", tone: "green" },
    stamp: { text: "TERKUNCI!", variant: "yellow", y: 520 },
    tags: [{ label: "PIPA T MASUK", x: 760, y: 1425, variant: "yellow" }],
  },
  {
    id: "s08-methane",
    from: L[7],
    to: L[8],
    header: [{ text: "Bakteri hasilkan gas metana,\n" }, { text: "tekanan tangki naik", accent: true }],
    value: (t) => fmt(101 + Math.min(1, (t - L[7]) / 4.2) * 24),
    unit: "kPa gas",
    status: { label: "TEKANAN NAIK", tone: "red" },
    tags: [{ label: "GAS METANA (CH4)", x: 540, y: 530, variant: "red" }],
  },
  {
    id: "s09-vent",
    from: L[8],
    to: L[9],
    header: [{ text: "Pasang pipa udara berjaring,\n" }, { text: "gas keluar aman ke atas", accent: true }],
    value: () => "50",
    unit: "mm vent",
    status: { label: "VENTILASI", tone: "green" },
    stamp: { text: "GAS AMAN!", variant: "blue", y: 515 },
    tags: [{ label: "PIPA VENTILASI 2\"", x: 770, y: 690, variant: "dark" }],
  },
  {
    id: "s10-outlet-risk",
    from: L[9],
    to: L[10],
    header: [{ text: "Hati-hati di ruang kedua,\n" }, { text: "ampas bisa ikut keluar", accent: true }],
    value: () => "AMPAS",
    unit: "risiko",
    status: { label: "TERSARING?", tone: "amber" },
    tags: [{ label: "KERAK & LUMPUR", x: 310, y: 535, variant: "red" }],
  },
  {
    id: "s11-outlet-tee",
    from: L[10],
    to: L[11],
    header: [{ text: "Pasang pipa T keluar,\n" }, { text: "lebih rendah 5–10 cm", accent: true }],
    value: () => "-8",
    unit: "cm beda",
    status: { label: "AIR JERNIH", tone: "blue" },
    tags: [{ label: "PIPA T KELUAR (-8 CM)", x: 540, y: 1435, variant: "yellow" }],
  },
  {
    id: "s12a-soak-pipe",
    from: L[11],
    to: 70.08,
    header: [{ text: "Alirkan ke parit resapan\n" }, { text: "lewat pipa berlubang", accent: true }],
    value: () => "0,2%",
    unit: "miring",
    status: { label: "MERESAP", tone: "blue" },
    tags: [{ label: "PIPA RESAPAN Ø110", x: 540, y: 530, variant: "blue" }],
  },
  {
    id: "s12b-soak-layers",
    from: 70.08,
    to: L[12],
    header: [{ text: "Saring berlapis kerikil,\n" }, { text: "ijuk, lalu pasir bersih", accent: true }],
    value: () => "3",
    unit: "lapis filter",
    status: { label: "TERSARING", tone: "green" },
    tags: [{ label: "KERIKIL • IJUK • PASIR", x: 540, y: 1440, variant: "dark" }],
  },
  {
    id: "s13a-topslab",
    from: L[12],
    to: 77.76,
    header: [{ text: "Tutup cor beton rapat,\n" }, { text: "tambah 2 lubang kontrol", accent: true }],
    value: () => "2",
    unit: "manhole",
    status: { label: "TERTUTUP", tone: "green" },
    tags: [{ label: "2 LUBANG KONTROL", x: 540, y: 530, variant: "dark" }],
  },
  {
    id: "s13b-desludge",
    from: 77.76,
    to: L[13],
    header: [{ text: "Ingat perawatan rutin,\n" }, { text: "sedot lumpur 2–3 tahun", accent: true }],
    value: () => "2–3",
    unit: "tahun",
    status: { label: "PERAWATAN", tone: "amber" },
    overlays: () => (
      <div style={{ position: "absolute", left: 68, top: 455, width: 460 }}>
        <CompactChecklistCard
          title="SYARAT AMAN SNI"
          items={[
            "Jarak ≥ 10 m dari sumur",
            "2 ruang + pipa T + ventilasi",
            "Sedot lumpur tiap 2–3 tahun",
          ]}
        />
      </div>
    ),
  },
  {
    id: "s14-verdict",
    from: L[13],
    to: L[14],
    header: [{ text: "Limbah terolah tanpa bau,\n" }, { text: "sumur tetap bersih aman", accent: true }],
    value: () => "AMAN",
    unit: "air sumur",
    status: { label: "BERSIH", tone: "green" },
    tags: [{ label: "AIR SUMUR BERSIH", x: 265, y: 540, variant: "blue" }],
  },
  {
    id: "s15-closing",
    from: L[14],
    to: LAST_END,
    header: [{ text: "Selamat! Kamu udah punya\n" }, { text: "septic tank sesuai standar", accent: true }],
    value: () => "SIAP",
    unit: "SNI 2398",
    status: { label: "SELESAI", tone: "green" },
    stamp: { text: "STANDAR SNI!", variant: "yellow", y: 515 },
  },
];

const SCENES_3D: VideoSceneSpec[] = (() => {
  const targetVoiceFrames = SEPTIC_TANK_EXPLAINER_3D_TOTAL_FRAMES - 1;
  const result: VideoSceneSpec[] = [];
  let cursor = 0;
  BEATS_3D.forEach((b, idx) => {
    const startFrame = cursor;
    const isLast = idx === BEATS_3D.length - 1;
    const endFrame = isLast ? targetVoiceFrames : Math.round(b.to * FPS);
    const dur = Math.max(1, endFrame - startFrame);
    cursor = endFrame;
    result.push({
      id: b.id,
      durationInFrames: dur,
      render: () => <Beat3D def={b} startFrame={startFrame} />,
    });
  });
  return result;
})();

export const SepticTankExplainer3D: React.FC = () => (
  <VideoShell
    voiceoverSrc="videos/septic-tank-explainer-3d/audio/audio_concat.wav"
    words={WORDS}
    sfxCues={SFX_CUES}
    persistentStage={<SepticPersistentStage3D />}
    thumbnail={<Thumbnail3D />}
    scenes={SCENES_3D}
  />
);
