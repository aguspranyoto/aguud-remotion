import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/sabun-minyak-explainer-3d/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import { BlenderModel, BlenderScene3D, FlowPath3D, Vec3 } from "../../kits/blender";
import {
  CompactChecklistCard,
  ImpactStamp,
  InspectorCard,
  KITABEDAH_PALETTE,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  PartTag,
  StatusTone,
  TelemetryBar,
  TelemetrySparklineConfig,
} from "../../kits/explainer";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const SABUN_MINYAK_EXPLAINER_3D_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES);

const MICELLE_GLB = "videos/sabun-minyak-explainer-3d/models/sabun-micelle.glb";

const SFX_CUES: SfxCue[] = [
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/alert-pop.wav", atSec: 2.9, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/alert-pop.wav", atSec: 5.8, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/whoosh-open.wav", atSec: 8.5, volume: 0.42 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/rf-ping.wav", atSec: 14.3, volume: 0.32 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/alert-pop.wav", atSec: 17.6, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/whoosh-open.wav", atSec: 26.1, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/rf-ping.wav", atSec: 31.6, volume: 0.32 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/rf-ping.wav", atSec: 34.4, volume: 0.32 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/clock-tick.wav", atSec: 37.2, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/alert-pop.wav", atSec: 43.4, volume: 0.38 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/lock-chime.wav", atSec: 47.0, volume: 0.38 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/whoosh-open.wav", atSec: 53.7, volume: 0.38 },
  { src: "videos/sabun-minyak-explainer-3d/audio/sfx/lock-chime.wav", atSec: 57.0, volume: 0.36 },
];

// Exact 21 scene durations (every scene <= 134 frames < 150 limit)
const D = {
  s01a: 86,
  s01b: 87,
  s02: 82,
  s03: 38,
  s04: 134,
  s05a: 99,
  s05b: 98,
  s06a: 79,
  s06b: 79,
  s07a: 82,
  s07b: 81,
  s08a: 84,
  s08b: 84,
  s09a: 94,
  s09b: 93,
  s10a: 106,
  s10b: 106,
  s11a: 98,
  s11b: 98,
  s12a: 80,
};

const USED_FRAMES = 1 + Object.values(D).reduce((a, b) => a + b, 0);
const S12B_FRAMES = Math.max(45, SABUN_MINYAK_EXPLAINER_3D_TOTAL_FRAMES - USED_FRAMES);

// Compute global start frame of each scene for the single persistent 3D stage
const S = (() => {
  let c = 1;
  const next = (len: number) => {
    const start = c;
    c += len;
    return start;
  };
  return {
    s01a: next(D.s01a),
    s01b: next(D.s01b),
    s02: next(D.s02),
    s03: next(D.s03),
    s04: next(D.s04),
    s05a: next(D.s05a),
    s05b: next(D.s05b),
    s06a: next(D.s06a),
    s06b: next(D.s06b),
    s07a: next(D.s07a),
    s07b: next(D.s07b),
    s08a: next(D.s08a),
    s08b: next(D.s08b),
    s09a: next(D.s09a),
    s09b: next(D.s09b),
    s10a: next(D.s10a),
    s10b: next(D.s10b),
    s11a: next(D.s11a),
    s11b: next(D.s11b),
    s12a: next(D.s12a),
    s12b: next(S12B_FRAMES),
  };
})();

type ModelParts = NonNullable<React.ComponentProps<typeof BlenderModel>["parts"]>;

// ===========================================================================
// SINGLE PERSISTENT 3D STAGE (mounted once for the entire video via VideoShell)
// Zero WebGL context recreation + silky camera & cutaway transitions!
// ===========================================================================
const PersistentSabunStage3D: React.FC = () => {
  const frame = useCurrentFrame();

  // Base isometric framing: pulls camera cleanly back so entire plate + micelle sit in portrait safe zone with generous whitespace
  let camPos: Vec3 = [2.35, 2.35, 5.55];
  let camLook: Vec3 = [0, 0.34, 0];
  let showWaterFlow = true;
  let waterFlowColor: string = KITABEDAH_PALETTE.blue;

  const parts: ModelParts = {};

  if (frame === 0) {
    // Frame 0 Thumbnail: open cutaway hero micelle with full plate + empty-space tag clearance
    camPos = [2.15, 2.25, 5.45];
    camLook = [0, 0.38, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
  } else if (frame < S.s01b) {
    // s01a: Greasy plate + oil stuck, no soap yet
    const t = (frame - S.s01a) / D.s01a;
    camPos = [interpolate(t, [0, 1], [2.4, 1.9]), 2.35, 5.65];
    camLook = [0, 0.28, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Surfactant_Heads = { visible: false };
    parts.Surfactant_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [0, -0.32, 0], highlightColor: KITABEDAH_PALETTE.red };
    parts.Water_Molecules = { positionOffset: [interpolate(t, [0, 1], [-0.35, 0.35]), -0.18, 0] };
  } else if (frame < S.s02) {
    // s01b: Soap drop lifts oil cleanly!
    const t = (frame - S.s01b) / D.s01b;
    const lift = interpolate(t, [0.2, 0.9], [0, 0.25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    camPos = [interpolate(t, [0, 1], [1.9, 2.25]), 2.25, 5.45];
    camLook = [0, 0.42, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [0, lift, 0] };
    parts.Surfactant_Heads = { positionOffset: [0, lift, 0] };
    parts.Surfactant_Tails = { positionOffset: [0, lift, 0] };
    parts.Water_Molecules = { positionOffset: [0, lift * 0.7, 0] };
  } else if (frame < S.s03) {
    // s02: Water alone fails to grab oil
    const t = (frame - S.s02) / D.s02;
    camPos = [interpolate(t, [0, 1], [-2.2, -1.6]), 2.25, 5.55];
    camLook = [0, 0.28, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Surfactant_Heads = { visible: false };
    parts.Surfactant_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [0, -0.32, 0] };
    parts.Water_Molecules = {
      positionOffset: [interpolate(t, [0, 1], [-0.4, 0.4]), -0.14, 0],
      highlightColor: KITABEDAH_PALETTE.yellow,
    };
  } else if (frame < S.s04) {
    // s03: "Kita bongkar!" — No-blink translucent Shell_Front peel (0.22 -> 0.0)
    const t = (frame - S.s03) / D.s03;
    camPos = [interpolate(t, [0, 1], [0.6, 1.75]), interpolate(t, [0, 1], [2.1, 1.9]), interpolate(t, [0, 1], [5.45, 4.85])];
    camLook = [0, 0.48, 0];
    const peelOp = Math.max(0, 0.22 * (1 - t));
    const peelZ = t * 0.55;
    parts.Shell_Front = { opacity: peelOp, positionOffset: [0, 0, peelZ] };
    parts.Shell_Front_Tails = { opacity: peelOp, positionOffset: [0, 0, peelZ] };
  } else if (frame < S.s05a) {
    // s04: Chemistry card in upper whitespace -> shift camera look slightly up so plate sits cleanly in lower-mid safe zone
    const t = (frame - S.s04) / D.s04;
    camPos = [interpolate(t, [0, 1], [1.85, 2.35]), 2.25, 5.95];
    camLook = [0, 0.65, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Surfactant_Heads = { visible: false };
    parts.Surfactant_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [0, -0.28, 0] };
    parts.Water_Molecules = { positionOffset: [0, -0.1, 0] };
  } else if (frame < S.s05b) {
    // s05a: Polar water H2O highlighted
    const t = (frame - S.s05a) / D.s05a;
    camPos = [interpolate(t, [0, 1], [-1.95, -0.95]), 2.2, 5.35];
    camLook = [0, 0.45, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Surfactant_Heads = { visible: false };
    parts.Surfactant_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [0, -0.3, 0] };
    parts.Water_Molecules = { highlightColor: KITABEDAH_PALETTE.yellow };
  } else if (frame < S.s06a) {
    // s05b: Nonpolar oil highlighted red, repelling water
    const t = (frame - S.s05b) / D.s05b;
    camPos = [interpolate(t, [0, 1], [1.05, 2.05]), 2.1, 5.25];
    camLook = [0, 0.3, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Surfactant_Heads = { visible: false };
    parts.Surfactant_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [0, -0.3, 0], highlightColor: KITABEDAH_PALETTE.red };
    parts.Water_Molecules = { positionOffset: [0, 0.12, 0] };
  } else if (frame < S.s07a) {
    // s06a & s06b: Water slides right over oil without lifting it
    const t = (frame - S.s06a) / (D.s06a + D.s06b);
    camPos = [interpolate(t, [0, 1], [-1.7, 1.7]), 2.2, 5.55];
    camLook = [0, 0.28, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Surfactant_Heads = { visible: false };
    parts.Surfactant_Tails = { visible: false };
    parts.Oil_Core = {
      positionOffset: [0, -0.32, 0],
      highlightColor: frame >= S.s06b ? KITABEDAH_PALETTE.red : undefined,
    };
    parts.Water_Molecules = { positionOffset: [interpolate(t, [0, 1], [-0.45, 0.45]), -0.1, 0] };
  } else if (frame < S.s08a) {
    // s07a & s07b: Surfactants arrive and surround oil
    const t = (frame - S.s07a) / (D.s07a + D.s07b);
    const arriveY = interpolate(t, [0, 0.65], [0.42, 0.0], { extrapolateRight: "clamp" });
    camPos = [interpolate(t, [0, 1], [2.1, 1.5]), 2.1, 5.25];
    camLook = [0, 0.45, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Surfactant_Heads = { positionOffset: [0, arriveY, 0] };
    parts.Surfactant_Tails = { positionOffset: [0, arriveY, 0] };
  } else if (frame < S.s08b) {
    // s08a: Close-up Hydrophilic Heads highlighted yellow
    const t = (frame - S.s08a) / D.s08a;
    camPos = [interpolate(t, [0, 1], [1.15, 1.7]), 1.85, 4.55];
    camLook = [0, 0.54, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Surfactant_Heads = { highlightColor: KITABEDAH_PALETTE.yellow };
  } else if (frame < S.s09a) {
    // s08b: Close-up Hydrophobic Tails highlighted yellow
    const t = (frame - S.s08b) / D.s08b;
    camPos = [interpolate(t, [0, 1], [-1.15, -1.7]), 1.8, 4.55];
    camLook = [0, 0.54, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Surfactant_Tails = { highlightColor: KITABEDAH_PALETTE.yellow };
  } else if (frame < S.s10a) {
    // s09a & s09b: Surface tension drops >50%, water wedges underneath
    const t = (frame - S.s09a) / (D.s09a + D.s09b);
    const microLift = interpolate(t, [0.45, 1], [0, 0.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    camPos = [interpolate(t, [0, 1], [2.2, 1.65]), 2.2, 5.45];
    camLook = [0, 0.42, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [0, microLift, 0] };
    parts.Surfactant_Heads = { positionOffset: [0, microLift, 0] };
    parts.Surfactant_Tails = { positionOffset: [0, microLift, 0] };
    waterFlowColor = KITABEDAH_PALETTE.green;
  } else if (frame < S.s11a) {
    // s10a & s10b: Tails lock in & 5nm Micelle completes and lifts
    const t = (frame - S.s10a) / (D.s10a + D.s10b);
    const lift = interpolate(t, [0, 1], [0.12, 0.28], { extrapolateRight: "clamp" });
    const rotY = interpolate(t, [0, 1], [0, 0.55]);
    camPos = [interpolate(t, [0, 1], [-1.85, 1.85]), 2.1, 5.25];
    camLook = [0, 0.52, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [0, lift, 0] };
    parts.Surfactant_Heads = { positionOffset: [0, lift, 0], rotationOffset: [0, rotY, 0] };
    parts.Surfactant_Tails = {
      positionOffset: [0, lift, 0],
      rotationOffset: [0, rotY, 0],
      highlightColor: frame < S.s10b ? KITABEDAH_PALETTE.yellow : undefined,
    };
    parts.Water_Molecules = { positionOffset: [0, lift * 0.8, 0] };
  } else if (frame < S.s12a) {
    // s11a & s11b: Outer hydrophilic heads grabbed by water & micelle swept clean off plate!
    const t = (frame - S.s11a) / (D.s11a + D.s11b);
    const lift = interpolate(t, [0, 0.5], [0.28, 0.44], { extrapolateRight: "clamp" });
    const sweepX = interpolate(t, [0.45, 1], [0, 0.65], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const greaseFade = interpolate(t, [0.3, 0.9], [1, 0.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    camPos = [interpolate(t, [0, 1], [1.85, 2.45]), 2.25, 5.6];
    camLook = [sweepX * 0.35, 0.52, 0];
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [sweepX, lift, 0] };
    parts.Surfactant_Heads = {
      positionOffset: [sweepX, lift, 0],
      highlightColor: frame < S.s11b ? KITABEDAH_PALETTE.yellow : undefined,
    };
    parts.Surfactant_Tails = { positionOffset: [sweepX, lift, 0] };
    parts.Water_Molecules = { positionOffset: [sweepX * 1.15, lift * 0.9, 0] };
    parts.Grease_Film = { opacity: greaseFade };
  } else {
    // s12a & s12b: Outro recap & clean hero showcase (shifted slightly down during checklist card)
    const t = (frame - S.s12a) / (D.s12a + S12B_FRAMES);
    const isCard = frame < S.s12b;
    camPos = [interpolate(t, [0, 1], [1.95, 2.5]), 2.3, isCard ? 6.15 : 5.45];
    camLook = [0, isCard ? 0.78 : 0.46, 0];
    showWaterFlow = !isCard;
    parts.Shell_Front = { visible: false };
    parts.Shell_Front_Tails = { visible: false };
    parts.Oil_Core = { positionOffset: [0, 0.24, 0] };
    parts.Surfactant_Heads = { positionOffset: [0, 0.24, 0] };
    parts.Surfactant_Tails = { positionOffset: [0, 0.24, 0] };
    parts.Water_Molecules = { positionOffset: [0, 0.22, 0] };
    parts.Grease_Film = { opacity: 0.15 };
  }

  return (
    <AbsoluteFill style={{ backgroundColor: KITABEDAH_PALETTE.canvas }}>
      <BlenderScene3D
        cameraPosition={camPos}
        cameraLookAt={camLook}
        fov={28}
      >
        <BlenderModel src={MICELLE_GLB} parts={parts} />
        {showWaterFlow ? (
          <FlowPath3D
            points={[
              [-1.15, 0.42, -0.1],
              [-0.45, 0.56, -0.05],
              [0.35, 0.54, 0.05],
              [1.15, 0.48, 0.1],
            ]}
            color={waterFlowColor}
            radius={0.016}
            dashRepeat={10}
            speed={1.4}
          />
        ) : null}
      </BlenderScene3D>
    </AbsoluteFill>
  );
};

// --- Transparent HUD Overlay Wrapper (layers cleanly over PersistentSabunStage3D) ---
interface HudBeatProps {
  header: Array<{ text: string; accent?: boolean }>;
  telemetry: {
    value: string | ((frame: number) => string);
    unit: string;
    status: { label: string; tone: StatusTone };
    subReadout?: string;
    subPill?: { label: string; tone: StatusTone };
    sparkline?: TelemetrySparklineConfig;
  };
  shakePx?: number;
  overlay?: React.ReactNode;
}

const HudBeat3D: React.FC<HudBeatProps> = ({
  header,
  telemetry,
  shakePx = 0,
  overlay,
}) => {
  const frame = useCurrentFrame();
  const val = typeof telemetry.value === "function" ? telemetry.value(frame) : telemetry.value;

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
            sparkline={telemetry.sparkline}
          />
        </KitabedahHud>
      }
    >
      {overlay}
    </KitabedahStage>
  );
};

// --- Frame 0 Thumbnail HUD (Silent, No Caption) ---
const ThumbnailHud3D: React.FC = () => (
  <KitabedahStage
    transparentCanvas
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "Kenapa sabun bisa\n" },
            { text: "ngilangin minyak?", accent: true },
          ]}
        />
        <TelemetryBar
          value="5,0"
          unit="nm"
          status={{ label: "MISEL 3D CUTAWAY", tone: "blue" }}
          subPill={{ label: "AIR DOANG GAGAL", tone: "red" }}
        />
      </KitabedahHud>
    }
  >
    <PartTag label="KEPALA HIDROFILIK" x={200} y={485} variant="blue" arrow="right" instant />
    <PartTag label="EKOR HIDROFOBIK" x={810} y={485} variant="yellow" arrow="left" instant />
  </KitabedahStage>
);

export const SabunMinyakExplainer3D: React.FC = () => {
  const scenes: VideoSceneSpec[] = [
    {
      id: "s01a-hook-licin",
      durationInFrames: D.s01a,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Dibilas air berkali-kali,\npiring " },
            { text: "tetap licin?", accent: true },
          ]}
          telemetry={{
            value: "72,8",
            unit: "mN/m",
            status: { label: "AIR DOANG", tone: "red" },
            subReadout: "MINYAK NEMPEL",
          }}
          overlay={
            <>
              <PartTag label="MINYAK MEMBANDEL" x={540} y={530} variant="red" arrow="none" />
              <ImpactStamp text="TETAP LICIN!" x={540} y={1450} variant="red" rotationDeg={-3} fontSize={54} />
            </>
          }
        />
      ),
    },
    {
      id: "s01b-hook-sabun",
      durationInFrames: D.s01b,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Tapi kena sedikit sabun,\nlangsung " },
            { text: "keset bersih!", accent: true },
          ]}
          telemetry={{
            value: (f) => interpolate(f, [0, 75], [72.8, 30.0], { extrapolateRight: "clamp" }).toFixed(1).replace(".", ","),
            unit: "mN/m",
            status: { label: "KENA SABUN", tone: "green" },
            subPill: { label: "TERANGKAT", tone: "green" },
          }}
          overlay={
            <ImpactStamp text="KESET BERSIH!" x={540} y={1450} variant="blue" rotationDeg={2} fontSize={54} />
          }
        />
      ),
    },
    {
      id: "s02-kenapa-air",
      durationInFrames: D.s02,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Kenapa air doang\n" },
            { text: "nggak mempan?", accent: true },
          ]}
          telemetry={{
            value: "0",
            unit: "%",
            status: { label: "GAGAL ANGKAT", tone: "red" },
            subReadout: "AIR VS MINYAK",
          }}
          overlay={
            <>
              <PartTag label="MOLEKUL AIR (H₂O)" x={265} y={525} variant="blue" arrow="none" />
              <PartTag label="TETES MINYAK" x={765} y={525} variant="dark" arrow="none" />
            </>
          }
        />
      ),
    },
    {
      id: "s03-kita-bongkar",
      durationInFrames: D.s03,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Kita " },
            { text: "bongkar!", accent: true },
          ]}
          telemetry={{
            value: "5,0",
            unit: "nm",
            status: { label: "CUTAWAY 3D", tone: "amber" },
          }}
          shakePx={4}
          overlay={
            <ImpactStamp text="BONGKAR!" x={540} y={1445} variant="yellow" rotationDeg={-4} fontSize={64} />
          }
        />
      ),
    },
    {
      id: "s04-beda-sifat",
      durationInFrames: D.s04,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Molekul air & minyak\n" },
            { text: "beda sifat kimia", accent: true },
          ]}
          telemetry={{
            value: "2",
            unit: "sifat",
            status: { label: "POLAR VS NONPOLAR", tone: "amber" },
          }}
          overlay={
            <InspectorCard
              eyebrow="SIFAT KIMIA · AIR VS MINYAK"
              tone="error"
              top={430}
              width={880}
              verdict="Hukum kimia: like dissolves like (polar tolak nonpolar)"
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, fontWeight: 700, color: "#16171B" }}>
                <span>Air (H₂O)</span>
                <span style={{ color: "#3E63DD" }}>Polar (+ / −)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, fontWeight: 700, color: "#16171B" }}>
                <span>Minyak (Trigliserida)</span>
                <span style={{ color: "#E5484D" }}>Nonpolar (Netral)</span>
              </div>
            </InspectorCard>
          }
        />
      ),
    },
    {
      id: "s05a-air-polar",
      durationInFrames: D.s05a,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Air bersifat " },
            { text: "polar", accent: true },
            { text: "\nyang tarik-menarik kuat" },
          ]}
          telemetry={{
            value: "104,5",
            unit: "°",
            status: { label: "IKATAN HIDROGEN", tone: "blue" },
            subReadout: "MOLEKUL H₂O",
          }}
          overlay={
            <>
              <PartTag label="KUTUB POLAR H₂O" x={290} y={530} variant="blue" arrow="none" />
              <PartTag label="TARIK SESAMA AIR" x={765} y={530} variant="blue" arrow="none" />
            </>
          }
        />
      ),
    },
    {
      id: "s05b-minyak-nonpolar",
      durationInFrames: D.s05b,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Minyak bersifat " },
            { text: "nonpolar,", accent: true },
            { text: "\nlangsung saling tolak" },
          ]}
          telemetry={{
            value: "0,0",
            unit: "D",
            status: { label: "TOLAK-MENOLAK", tone: "red" },
            subReadout: "RANTAI KARBON",
          }}
          shakePx={3}
          overlay={
            <>
              <PartTag label="MINYAK NONPOLAR" x={540} y={530} variant="red" arrow="none" />
              <ImpactStamp text="SALING TOLAK!" x={540} y={1450} variant="red" rotationDeg={-3} fontSize={56} />
            </>
          }
        />
      ),
    },
    {
      id: "s06a-air-meluncur",
      durationInFrames: D.s06a,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Air cuma " },
            { text: "meluncur lewat", accent: true },
            { text: "\ndi atas lapisan minyak" },
          ]}
          telemetry={{
            value: "72,8",
            unit: "mN/m",
            status: { label: "MELUNCUR", tone: "blue" },
            subReadout: "TANPA KONTAK",
          }}
          overlay={
            <PartTag label="AIR LEWAT BEGITU SAJA" x={540} y={535} variant="blue" arrow="right" />
          }
        />
      ),
    },
    {
      id: "s06b-gagal-tarik",
      durationInFrames: D.s06b,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Tanpa bisa menariknya\n" },
            { text: "sedikit pun", accent: true },
          ]}
          telemetry={{
            value: "0",
            unit: "%",
            status: { label: "MINYAK TETAP DIAM", tone: "red" },
            subPill: { label: "NEMPEL PIRING", tone: "red" },
          }}
          overlay={
            <ImpactStamp text="NGGAK BERGERAK!" x={540} y={1450} variant="red" rotationDeg={2} fontSize={52} />
          }
        />
      ),
    },
    {
      id: "s07a-surfaktan-masuk",
      durationInFrames: D.s07a,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Molekul sabun " },
            { text: "surfaktan", accent: true },
            { text: "\nmulai turun tangan" },
          ]}
          telemetry={{
            value: (f) => Math.round(interpolate(f, [0, 75], [0, 60], { extrapolateRight: "clamp" })).toString(),
            unit: "molekul",
            status: { label: "SURFAKTAN MASUK", tone: "green" },
          }}
          overlay={
            <PartTag label="MOLEKUL SURFAKTAN" x={540} y={525} variant="yellow" arrow="none" />
          }
        />
      ),
    },
    {
      id: "s07b-jembatan-dua",
      durationInFrames: D.s07b,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Bekerja sebagai\n" },
            { text: "jembatan bermuka dua", accent: true },
          ]}
          telemetry={{
            value: "2",
            unit: "ujung",
            status: { label: "AMFIFILIK", tone: "yellow" },
            subReadout: "AIR + MINYAK",
          }}
          overlay={
            <>
              <PartTag label="KEPALA → SUKA AIR" x={265} y={525} variant="blue" arrow="none" />
              <PartTag label="EKOR → SUKA MINYAK" x={785} y={525} variant="yellow" arrow="none" />
            </>
          }
        />
      ),
    },
    {
      id: "s08a-kepala-hidrofilik",
      durationInFrames: D.s08a,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Kepala " },
            { text: "hidrofilik", accent: true },
            { text: "\nyang suka banget air" },
          ]}
          telemetry={{
            value: "POLAR",
            unit: "−COO⁻",
            status: { label: "SUKA AIR", tone: "blue" },
          }}
          overlay={
            <>
              <PartTag label="KEPALA HIDROFILIK" x={540} y={525} variant="yellow" arrow="none" />
              <ImpactStamp text="SUKA AIR!" x={540} y={1450} variant="blue" rotationDeg={-3} fontSize={56} />
            </>
          }
        />
      ),
    },
    {
      id: "s08b-ekor-hidrofobik",
      durationInFrames: D.s08b,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Ekor " },
            { text: "hidrofobik", accent: true },
            { text: "\nyang justru suka minyak" },
          ]}
          telemetry={{
            value: "C12–18",
            unit: "rantai",
            status: { label: "SUKA MINYAK", tone: "amber" },
          }}
          overlay={
            <>
              <PartTag label="EKOR HIDROFOBIK" x={540} y={525} variant="yellow" arrow="none" />
              <ImpactStamp text="SUKA MINYAK!" x={540} y={1450} variant="yellow" rotationDeg={3} fontSize={56} />
            </>
          }
        />
      ),
    },
    {
      id: "s09a-tegangan-turun",
      durationInFrames: D.s09a,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Tegangan permukaan air\n" },
            { text: "turun lebih dari separuh", accent: true },
          ]}
          telemetry={{
            value: (f) => interpolate(f, [0, 82], [72.8, 30.0], { extrapolateRight: "clamp" }).toFixed(1).replace(".", ","),
            unit: "mN/m",
            status: { label: "TURUN 58%", tone: "green" },
            sparkline: {
              points: [72.8, 71.0, 64.5, 55.0, 44.0, 36.2, 31.5, 30.0],
              min: 20,
              max: 80,
              thresholds: [{ value: 35, label: "CMC", color: "#30A46C" }],
              lineColor: "#30A46C",
            },
          }}
          overlay={
            <PartTag label="72,8 → 30,0 mN/m" x={540} y={525} variant="yellow" arrow="none" />
          }
        />
      ),
    },
    {
      id: "s09b-air-menyusup",
      durationInFrames: D.s09b,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Air jadi jauh lebih\n" },
            { text: "mudah menyusup", accent: true },
          ]}
          telemetry={{
            value: "30,0",
            unit: "mN/m",
            status: { label: "MENYUSUP", tone: "blue" },
            subReadout: "DI BAWAH MINYAK",
          }}
          overlay={
            <PartTag label="MENYELIP KE CELAH PIRING" x={540} y={530} variant="blue" arrow="none" />
          }
        />
      ),
    },
    {
      id: "s10a-ekor-menancap",
      durationInFrames: D.s10a,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Puluhan ekor sabun\n" },
            { text: "menancap ke minyak", accent: true },
          ]}
          telemetry={{
            value: (f) => Math.round(interpolate(f, [0, 90], [20, 80], { extrapolateRight: "clamp" })).toString(),
            unit: "molekul",
            status: { label: "MENGIKAT MINYAK", tone: "yellow" },
          }}
          shakePx={3}
          overlay={
            <>
              <PartTag label="EKOR MENANCAP KE INTI" x={540} y={525} variant="yellow" arrow="none" />
              <ImpactStamp text="GIGIT MINYAK!" x={540} y={1450} variant="yellow" rotationDeg={-3} fontSize={56} />
            </>
          }
        />
      ),
    },
    {
      id: "s10b-bola-misel",
      durationInFrames: D.s10b,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Terbungkus jadi bola\n" },
            { text: "misel 5 nanometer", accent: true },
          ]}
          telemetry={{
            value: "5,0",
            unit: "nm",
            status: { label: "MISEL TERBENTUK", tone: "green" },
            subPill: { label: "50–100 MOLEKUL", tone: "yellow" },
          }}
          overlay={
            <>
              <PartTag label="INTI MINYAK TERKUNCI" x={265} y={525} variant="dark" arrow="none" />
              <PartTag label="KULIT LUAR SUKA AIR" x={785} y={525} variant="blue" arrow="none" />
            </>
          }
        />
      ),
    },
    {
      id: "s11a-kepala-luar",
      durationInFrames: D.s11a,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Semua kepala di luar\n" },
            { text: "ramah terhadap air", accent: true },
          ]}
          telemetry={{
            value: "100",
            unit: "%",
            status: { label: "TERIKAT AIR", tone: "blue" },
            subReadout: "EMULSIFIKASI",
          }}
          overlay={
            <PartTag label="H₂O MENARIK KEPALA HIDROFILIK" x={540} y={525} variant="blue" arrow="none" />
          }
        />
      ),
    },
    {
      id: "s11b-hanyut-piring",
      durationInFrames: D.s11b,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Air bilasan langsung\n" },
            { text: "menghanyutkan minyak!", accent: true },
          ]}
          telemetry={{
            value: (f) => Math.round(interpolate(f, [0, 85], [35, 100], { extrapolateRight: "clamp" })).toString(),
            unit: "%",
            status: { label: "BERSIH KESET", tone: "green" },
          }}
          overlay={
            <ImpactStamp text="HANYUT BERSIH!" x={540} y={1450} variant="blue" rotationDeg={-2} fontSize={56} />
          }
        />
      ),
    },
    {
      id: "s12a-outro-recap",
      durationInFrames: D.s12a,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Rahasia sabun\n" },
            { text: "mengangkat minyak", accent: true },
          ]}
          telemetry={{
            value: "3",
            unit: "langkah",
            status: { label: "RINGKASAN", tone: "green" },
          }}
          overlay={
            <CompactChecklistCard
              title="CARA KERJA SURFAKTAN"
              x={110}
              y={445}
              items={[
                "Turunkan tegangan permukaan air > 50%",
                "Ekor hidrofobik bungkus minyak jadi misel 5 nm",
                "Kepala hidrofilik ditarik air bilasan hingga bersih",
              ]}
            />
          }
        />
      ),
    },
    {
      id: "s12b-outro-close",
      durationInFrames: S12B_FRAMES,
      render: () => (
        <HudBeat3D
          header={[
            { text: "Selamat! Sekarang kamu\n" },
            { text: "tahu rahasianya", accent: true },
          ]}
          telemetry={{
            value: "100",
            unit: "%",
            status: { label: "KESET BERSIH", tone: "green" },
            subPill: { label: "MISEL 5 nm", tone: "blue" },
          }}
          overlay={
            <ImpactStamp text="PAHAM KIMIA!" x={540} y={1450} variant="yellow" rotationDeg={-2} fontSize={56} />
          }
        />
      ),
    },
  ];

  return (
    <VideoShell
      persistentStage={<PersistentSabunStage3D />}
      thumbnail={<ThumbnailHud3D />}
      scenes={scenes}
      words={WORDS}
      voiceoverSrc="videos/sabun-minyak-explainer-3d/audio/audio_concat.wav"
      sfxCues={SFX_CUES}
    />
  );
};
