import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import rawWhisper from "../../../public/videos/token-listrik-explainer-3d/audio/vo/raw_whisper.json";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import { parseWhisperLines, RawWhisperLine } from "../../core/whisper";
import {
  BlenderModel,
  BlenderScene3D,
  FlowPath3D,
  PartTransform,
  projectWorldToScreen,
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
import { InternalLcd3D, MeterFaceplate3D } from "./MeterOverlays3D";
import { TokenCryptoCard } from "./TokenCryptoCard";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
const METER_GLB = "videos/token-listrik-explainer-3d/models/token-meter.glb";
const AUDIO_SRC = "videos/token-listrik-explainer-3d/audio/audio_concat.wav";

// Exact scene durations matching examples/kitabedah/videos/token-v3.mp4 (44.07s = 1322 frames + 1 thumbnail = 1323)
// Every scene strictly <= 150 frames (5.0 s) per flow.md.
const SCENE_DURATIONS = {
  s01: 75, // f 1..75     (0.00 - 2.50s)
  s02: 75, // f 76..150   (2.50 - 5.00s)
  s03: 120, // f 151..270 (5.00 - 9.00s)
  s04: 90, // f 271..360  (9.00 - 12.00s)
  s05: 144, // f 361..504 (12.00 - 16.80s)
  s06: 150, // f 505..654 (16.80 - 21.80s)
  s07: 150, // f 655..804 (21.80 - 26.80s)
  s08: 96, // f 805..900  (26.80 - 30.00s)
  s09: 144, // f 901..1044 (30.00 - 34.80s)
  s10: 120, // f 1045..1164 (34.80 - 38.80s)
  s11: 84, // f 1165..1248 (38.80 - 41.60s)
  s12: 74, // f 1249..1322 (41.60 - 44.07s)
} as const;

export const TOKEN_LISTRIK_EXPLAINER_3D_TOTAL_FRAMES =
  1 + Object.values(SCENE_DURATIONS).reduce((acc, v) => acc + v, 0); // 1323

// 3D world anchors in Three.js space (autoCenter=false: x_forma, z_forma, -y_forma)
const ANCHOR_OTAK: Vec3 = [-0.18, 0.54, -0.07];
const ANCHOR_SAKLAR: Vec3 = [-0.24, 0.06, -0.01];
const ANCHOR_PENGHITUNG: Vec3 = [0.16, 0.04, -0.03];

// Electric current path: Red phase cable -> MCB -> Terminal -> Relay -> Copper Shunt -> Out
const CURRENT_FLOW_POINTS: Vec3[] = [
  [-0.08, -1.48, -0.02],
  [-0.06, -0.85, -0.02],
  [-0.06, -0.45, -0.02],
  [-0.26, -0.18, -0.02],
  [-0.14, 0.06, 0.01],
  [-0.01, 0.05, 0.01],
  [0.14, 0.05, 0.01],
  [0.26, 0.02, 0.01],
  [0.26, -0.22, 0.01],
];

function lerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  const c = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * c,
    a[1] + (b[1] - a[1]) * c,
    a[2] + (b[2] - a[2]) * c,
  ];
}

function formatKwhId(v: number): string {
  return v.toFixed(2).replace(".", ",");
}

// ============================================================================
// SINGLE SOURCE OF TRUTH: GLOBAL 3D CAMERA & HARDWARE STATE (f = 0..1322)
// ============================================================================
type MeterGlobalState = {
  camPos: Vec3;
  camLook: Vec3;
  shellVisible: boolean;
  shellOpacity: number;
  peelZ: number;
  lcdText: string;
  ledState: "green" | "red" | "off";
  activeKey: string | null;
  lcdGlow: boolean;
  relayOpenAngle: number;
  flowVisible: boolean;
  parts: Record<string, PartTransform>;
};

function computeMeterState(globalFrame: number): MeterGlobalState {
  // Default state
  let camPos: Vec3 = [2.2, 0.85, 7.6];
  let camLook: Vec3 = [0.0, -0.05, 0.0];
  let shellVisible = true;
  let shellOpacity = 1;
  let peelZ = 0;
  let lcdText = "32.60";
  let ledState: "green" | "red" | "off" = "green";
  let activeKey: string | null = null;
  let lcdGlow = false;
  let relayOpenAngle = 0;
  let flowVisible = false;
  let shuntHighlight: string | undefined;
  let mcuHighlight: string | undefined;
  let relayHighlight: string | undefined;

  if (globalFrame === 0) {
    // Frame 0: Thumbnail (open cutaway matching kitabedah token.webp)
    camPos = [2.2, 0.85, 7.6];
    camLook = [0.0, -0.05, 0.0];
    shellVisible = false;
    flowVisible = true;
    lcdText = "32.60";
  } else if (globalFrame <= 75) {
    // Scene 01 (f 1..75): Hook alarm 0.45 -> 0.00
    const f = globalFrame - 1;
    const isOut = f >= 58;
    const beepPulse = Math.sin(f * 0.55) > 0;
    camPos = lerpVec3([1.05, 0.60, 4.60], [1.22, 0.56, 4.45], f / 75);
    camLook = [0.02, 0.42, 0.14];
    lcdText = isOut ? "0.00" : "0.45";
    ledState = isOut ? "off" : beepPulse ? "red" : "off";
  } else if (globalFrame <= 150) {
    // Scene 02 (f 76..150): Darkroom keypad typing -> TEK! 32.60
    const f = globalFrame - 76;
    const isLit = f >= 46;
    const typingKeys = ["5", "1", "7", "4", "2", "0", "9", "3", "enter"];
    const keyIdx =
      f >= 14 && f < 45
        ? Math.min(typingKeys.length - 1, Math.floor((f - 14) / 3.5))
        : -1;
    activeKey = keyIdx >= 0 ? typingKeys[keyIdx] : null;
    lcdText = isLit
      ? "32.60"
      : f < 14
        ? "0.00"
        : f < 24
          ? "5174"
          : f < 34
            ? "2093"
            : "7731";
    ledState = isLit ? "green" : "off";
    lcdGlow = !isLit;
    camPos = lerpVec3([1.22, 0.56, 4.45], [1.10, 0.58, 4.70], f / 75);
    camLook = [0.02, 0.42, 0.14];
  } else if (globalFrame <= 270) {
    // Scene 03 (f 151..270): Pull back to full board + TANPA INTERNET + Kita bedah peel
    const f = globalFrame - 151;
    camPos = lerpVec3([1.10, 0.58, 4.70], [2.45, 0.85, 8.30], f / 55);
    camLook = lerpVec3([0.02, 0.42, 0.14], [0.0, -0.10, 0.0], f / 55);
    const isPeeling = f >= 96;
    if (isPeeling) {
      const peelT = interpolate(f, [96, 118], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      shellOpacity = interpolate(peelT, [0, 1], [0.24, 0.0]);
      peelZ = interpolate(peelT, [0, 1], [0.05, 0.55]);
      shellVisible = shellOpacity > 0.01;
      flowVisible = true;
    }
    lcdText = "32.60";
  } else if (globalFrame <= 360) {
    // Scene 04 (f 271..360): Inside overview (penghitung, otak, saklar)
    const f = globalFrame - 271;
    camPos = lerpVec3([2.45, 0.85, 8.30], [2.05, 0.78, 7.10], f / 90);
    camLook = lerpVec3([0.0, -0.10, 0.0], [0.0, 0.06, 0.0], f / 90);
    shellVisible = false;
    flowVisible = true;
    lcdText = "32.60";
    if (f >= 20 && f < 44) shuntHighlight = KITABEDAH_PALETTE.yellow;
    if (f >= 44 && f < 64) mcuHighlight = KITABEDAH_PALETTE.yellow;
    if (f >= 64) relayHighlight = KITABEDAH_PALETTE.yellow;
  } else if (globalFrame <= 504) {
    // Scene 05 (f 361..504): Shunt zoom -> Otak countdown -> Relay opens
    const f = globalFrame - 361;
    shellVisible = false;
    const kwhVal =
      f < 48
        ? 32.6
        : f < 94
          ? interpolate(f, [48, 94], [32.6, 0.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 0.0;
    lcdText = kwhVal.toFixed(2);
    flowVisible = kwhVal > 0.01;
    if (f < 48) {
      camPos = lerpVec3([1.45, 0.45, 3.60], [1.05, 0.34, 3.05], f / 48);
      camLook = lerpVec3([0.05, 0.16, 0.0], [0.08, 0.08, 0.0], f / 48);
      shuntHighlight = KITABEDAH_PALETTE.yellow;
    } else if (f < 96) {
      const t = (f - 48) / 48;
      camPos = lerpVec3([1.05, 0.34, 3.05], [1.70, 0.72, 5.40], t);
      camLook = lerpVec3([0.08, 0.08, 0.0], [-0.04, 0.36, 0.0], t);
      mcuHighlight = KITABEDAH_PALETTE.yellow;
    } else {
      const t = (f - 96) / 48;
      camPos = lerpVec3([1.15, 0.32, 3.15], [0.72, 0.24, 2.45], t);
      camLook = lerpVec3([-0.14, 0.10, 0.0], [-0.18, 0.06, 0.0], t);
      relayOpenAngle =
        f >= 112
          ? interpolate(f, [112, 126], [0, -0.36], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 0;
      relayHighlight = KITABEDAH_PALETTE.red;
    }
  } else if (globalFrame <= 1164) {
    // Scenes 06 - 10 (f 505..1164): Crypto card over PCB/MCU (raised lookAt so card never clips LCD)
    shellVisible = false;
    lcdText = "0.00";
    relayOpenAngle = -0.36;
    const drift = (globalFrame - 505) / 660;
    camPos = lerpVec3([0.85, 1.05, 4.35], [0.62, 1.02, 4.15], drift);
    camLook = [-0.04, 0.88, 0.0];

    if (globalFrame <= 654) {
      // Scene 06 locked
      if (globalFrame >= 565) mcuHighlight = KITABEDAH_PALETTE.yellow;
    } else if (globalFrame <= 804) {
      // Scene 07 unlock
      const f = globalFrame - 655;
      if (f >= 120) mcuHighlight = KITABEDAH_PALETTE.green;
      else if (f >= 75) mcuHighlight = KITABEDAH_PALETTE.yellow;
    } else if (globalFrame <= 900) {
      // Scene 08 contents
      mcuHighlight = KITABEDAH_PALETTE.green;
    } else {
      // Scenes 09 & 10 rejected
      mcuHighlight = KITABEDAH_PALETTE.red;
    }
  } else if (globalFrame <= 1248) {
    // Scene 11 (f 1165..1248): Accepted -> Relay snaps closed
    const f = globalFrame - 1165;
    shellVisible = false;
    const showRelayZoom = f >= 36;
    relayOpenAngle = showRelayZoom
      ? interpolate(f, [56, 68], [-0.36, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : -0.36;
    camPos = showRelayZoom
      ? lerpVec3([1.05, 0.34, 3.05], [0.72, 0.24, 2.45], (f - 36) / 48)
      : [0.72, 1.02, 4.20];
    camLook = showRelayZoom ? [-0.18, 0.06, 0.0] : [-0.04, 0.88, 0.0];
    lcdText = f >= 66 ? "32.60" : "0.00";
    flowVisible = f >= 66;
    if (!showRelayZoom) mcuHighlight = KITABEDAH_PALETTE.green;
    else relayHighlight = KITABEDAH_PALETTE.green;
  } else {
    // Scene 12 (f 1249..1322): Loop outro 32.60 -> 0.45
    const f = globalFrame - 1249;
    const kwhVal = interpolate(f, [0, 68], [32.6, 0.45], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const isLow = kwhVal < 12;
    camPos = lerpVec3([1.22, 0.56, 4.45], [1.05, 0.60, 4.60], f / 74);
    camLook = [0.02, 0.42, 0.14];
    lcdText = kwhVal.toFixed(2);
    ledState = isLow ? "red" : "green";
  }

  const parts: Record<string, PartTransform> = {
    Shell_Front: {
      visible: shellVisible,
      opacity: shellOpacity,
      positionOffset: [0, 0, peelZ],
    },
    Shunt_Sensor: { highlightColor: shuntHighlight },
    Otak_MCU: { highlightColor: mcuHighlight },
    Relay_Armature: {
      rotationOffset: [0, 0, relayOpenAngle],
      positionOffset: [relayOpenAngle * 0.14, 0, 0],
      highlightColor: relayHighlight,
    },
  };

  return {
    camPos,
    camLook,
    shellVisible,
    shellOpacity,
    peelZ,
    lcdText,
    ledState,
    activeKey,
    lcdGlow,
    relayOpenAngle,
    flowVisible,
    parts,
  };
}

// ============================================================================
// SINGLE PERSISTENT 3D STAGE (ONE WebGL CONTEXT FOR ALL 1323 FRAMES!)
// ============================================================================
const PersistentTokenMeterStage: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const state = computeMeterState(globalFrame);

  return (
    <AbsoluteFill style={{ backgroundColor: KITABEDAH_PALETTE.canvas }}>
      <BlenderScene3D
        cameraPosition={state.camPos}
        cameraLookAt={state.camLook}
      >
        <BlenderModel
          src={METER_GLB}
          autoCenter={false}
          parts={state.parts}
        />
        <InternalLcd3D lcdText={state.lcdText} />
        <MeterFaceplate3D
          lcdText={state.lcdText}
          ledState={state.ledState}
          activeKey={state.activeKey}
          peelZ={state.peelZ}
          opacity={state.shellVisible ? state.shellOpacity : 0}
          lcdGlow={state.lcdGlow}
        />
        <FlowPath3D
          points={CURRENT_FLOW_POINTS}
          color={KITABEDAH_PALETTE.red}
          radius={0.015}
          dashRepeat={9}
          speed={1.8}
          visible={state.flowVisible}
        />
      </BlenderScene3D>
    </AbsoluteFill>
  );
};

// Helper hook to project a 3D world anchor to exact Remotion canvas coordinates
function useProjectedAnchor(
  globalFrame: number,
  worldPos: Vec3,
  offsetX = 0,
  offsetY = 0
): { x: number; y: number } {
  const { width, height } = useVideoConfig();
  const { camPos, camLook } = computeMeterState(globalFrame);
  const pt = projectWorldToScreen(worldPos, camPos, camLook, width, height);
  return { x: pt.x + offsetX, y: pt.y + offsetY };
}

// ============================================================================
// FRAME 0: DEDICATED THUMBNAIL (instant PartTags pinned to 3D parts)
// ============================================================================
const TokenThumbnail: React.FC = () => {
  const otakPt = useProjectedAnchor(0, ANCHOR_OTAK, 130, -10);
  const saklarPt = useProjectedAnchor(0, ANCHOR_SAKLAR, -170, 0);
  const shuntPt = useProjectedAnchor(0, ANCHOR_PENGHITUNG, 195, 20);

  return (
    <KitabedahStage
      transparentCanvas
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Kok meteran tahu\nkamu udah " },
              { text: "beli token", accent: true },
              { text: "?" },
            ]}
          />
        </KitabedahHud>
      }
    >
      <PartTag label="OTAK" arrow="left" x={otakPt.x} y={otakPt.y} instant />
      <PartTag label="SAKLAR" arrow="right" x={saklarPt.x} y={saklarPt.y} instant />
      <PartTag
        label="PENGHITUNG"
        arrow="left"
        x={shuntPt.x}
        y={shuntPt.y}
        instant
      />
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 01 (0.00 - 2.50s): "Tit, tit, tit. Token mau habis... tek."
// ============================================================================
const Scene01HookAlarm: React.FC = () => {
  const frame = useCurrentFrame();
  const isOut = frame >= 58;

  return (
    <KitabedahStage
      transparentCanvas
      shakePx={frame >= 62 && frame <= 68 ? 6 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Kok meteran tahu\nkamu udah " },
              { text: "beli token", accent: true },
              { text: "?" },
            ]}
          />
          <TelemetryBar
            value={isOut ? "0,00" : "0,45"}
            unit="kWh"
            alert
            status={{
              label: isOut ? "PADAM" : "SISA SEDIKIT",
              tone: "red",
            }}
          />
        </KitabedahHud>
      }
    >
      {!isOut ? (
        <ImpactStamp
          text="TIT-TIT-TIT!"
          x={540}
          y={535}
          variant="yellow"
          rotationDeg={-5}
          fontSize={82}
          delayFrames={2}
        />
      ) : null}
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 02 (2.50 - 5.00s): "Gelap. Ketik 20 angka... tek! Nyala lagi."
// ============================================================================
const Scene02DarkKeypad: React.FC = () => {
  const frame = useCurrentFrame();
  const isLit = frame >= 46;

  return (
    <KitabedahStage
      transparentCanvas
      dimOpacity={isLit ? 0 : 0.56}
      shakePx={frame >= 46 && frame <= 52 ? 8 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Kok meteran tahu\nkamu udah " },
              { text: "beli token", accent: true },
              { text: "?" },
            ]}
          />
          <TelemetryBar
            value={isLit ? "32,60" : "0,00"}
            unit="kWh"
            alert={!isLit}
            status={{
              label: isLit ? "MENYALA" : "PADAM",
              tone: isLit ? "green" : "red",
            }}
          />
        </KitabedahHud>
      }
    >
      {isLit ? (
        <ImpactStamp
          text="TEK!"
          x={745}
          y={675}
          variant="yellow"
          rotationDeg={-9}
          fontSize={94}
          delayFrames={46}
        />
      ) : null}
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 03 (5.00 - 9.00s): "Padahal meterannya nggak pakai internet. Kok tahu kamu udah bayar? Kita bedah."
// ============================================================================
const Scene03NoInternet: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <KitabedahStage
      transparentCanvas
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Kok meteran tahu\nkamu udah " },
              { text: "beli token", accent: true },
              { text: "?" },
            ]}
          />
          <TelemetryBar
            value="32,60"
            unit="kWh"
            status={{ label: "MENYALA", tone: "green" }}
          />
        </KitabedahHud>
      }
    >
      {frame >= 38 && frame < 95 ? (
        <ImpactStamp
          text="TANPA INTERNET"
          x={540}
          y={530}
          variant="red"
          rotationDeg={-5}
          fontSize={76}
          delayFrames={38}
        />
      ) : null}
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 04 (9.00 - 12.00s): "Di dalamnya ada penghitung, otak, dan saklar."
// ============================================================================
const Scene04InsideOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const globalFrame = 271 + frame;
  const shuntPt = useProjectedAnchor(globalFrame, ANCHOR_PENGHITUNG, 195, 22);
  const otakPt = useProjectedAnchor(globalFrame, ANCHOR_OTAK, 130, -10);
  const saklarPt = useProjectedAnchor(globalFrame, ANCHOR_SAKLAR, -170, 0);

  return (
    <KitabedahStage
      transparentCanvas
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Isi meteran:\n" },
              { text: "penghitung, otak, saklar", accent: true },
            ]}
          />
          <TelemetryBar
            value="32,60"
            unit="kWh"
            status={{ label: "MENYALA", tone: "green" }}
          />
        </KitabedahHud>
      }
    >
      {frame >= 20 ? (
        <PartTag
          label="PENGHITUNG"
          arrow="left"
          x={shuntPt.x}
          y={shuntPt.y}
          delayFrames={20}
        />
      ) : null}
      {frame >= 44 ? (
        <PartTag
          label="OTAK"
          arrow="left"
          x={otakPt.x}
          y={otakPt.y}
          delayFrames={44}
        />
      ) : null}
      {frame >= 64 ? (
        <PartTag
          label="SAKLAR"
          arrow="right"
          x={saklarPt.x}
          y={saklarPt.y}
          delayFrames={64}
        />
      ) : null}
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 05 (12.00 - 16.80s): "Penghitung nyatet listrik yang lewat, otak ngurangin sisanya. Habis? Saklarnya dibuka."
// ============================================================================
const Scene05CounterBrainRelay: React.FC = () => {
  const frame = useCurrentFrame();
  const globalFrame = 361 + frame;

  const isPhaseB = frame >= 48 && frame < 96;
  const isPhaseC = frame >= 96;

  const kwhVal =
    frame < 48
      ? 32.6
      : frame < 94
        ? interpolate(frame, [48, 94], [32.6, 0.0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0.0;

  const isPadam = kwhVal <= 0.01;
  const shuntPt = useProjectedAnchor(globalFrame, ANCHOR_PENGHITUNG, 210, 40);
  const otakPt = useProjectedAnchor(globalFrame, ANCHOR_OTAK, 150, -10);
  const saklarPt = useProjectedAnchor(globalFrame, ANCHOR_SAKLAR, -200, 120);

  return (
    <KitabedahStage
      transparentCanvas
      dimOpacity={isPadam ? 0.44 : 0}
      shakePx={frame >= 112 && frame <= 118 ? 7 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Isi meteran:\n" },
              { text: "penghitung, otak, saklar", accent: true },
            ]}
          />
          <TelemetryBar
            value={formatKwhId(kwhVal)}
            unit="kWh"
            alert={isPadam}
            status={{
              label: isPadam ? "PADAM" : "MENYALA",
              tone: isPadam ? "red" : "green",
            }}
            subReadout={frame >= 54 ? "+3 HARI" : undefined}
          />
        </KitabedahHud>
      }
    >
      {frame < 48 ? (
        <PartTag label="PENGHITUNG" arrow="left" x={shuntPt.x} y={shuntPt.y} />
      ) : null}
      {isPhaseB ? (
        <PartTag label="OTAK" arrow="left" x={otakPt.x} y={otakPt.y} />
      ) : null}
      {isPhaseC ? (
        <PartTag
          label="SAKLAR DIBUKA"
          arrow="right"
          variant="red"
          x={Math.max(220, saklarPt.x)}
          y={Math.min(1380, saklarPt.y)}
          delayFrames={112}
        />
      ) : null}
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 06 (16.80 - 21.80s): Token locked
// ============================================================================
const Scene06TokenLocked: React.FC = () => (
  <KitabedahStage
    transparentCanvas
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "Token = " },
            { text: "pesan terkunci", accent: true },
          ]}
        />
        <TelemetryBar
          value="0,00"
          unit="kWh"
          alert
          status={{ label: "PADAM", tone: "red" }}
        />
      </KitabedahHud>
    }
  >
    <TokenCryptoCard mode="locked" />
  </KitabedahStage>
);

// ============================================================================
// SCENE 07 (21.80 - 26.80s): Token unlocks with matching key
// ============================================================================
const Scene07TokenUnlock: React.FC = () => {
  const frame = useCurrentFrame();
  const isUnlocked = frame >= 120;
  const isUnlocking = frame >= 75 && frame < 120;
  const keyProgress = interpolate(frame, [75, 118], [0, 1], {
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
              { text: "Token = " },
              { text: "pesan terkunci", accent: true },
            ]}
          />
          <TelemetryBar
            value="0,00"
            unit="kWh"
            alert
            status={{ label: "PADAM", tone: "red" }}
          />
        </KitabedahHud>
      }
    >
      <TokenCryptoCard
        mode={isUnlocked ? "unlocked" : isUnlocking ? "unlocking" : "locked"}
        keyProgress={keyProgress}
        instant
      />
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 08 (26.80 - 30.00s): Token payload contents (kWh + timestamp)
// ============================================================================
const Scene08TokenContents: React.FC = () => {
  const frame = useCurrentFrame();
  const highlightField = frame < 50 ? "isi" : "dibuat";

  return (
    <KitabedahStage
      transparentCanvas
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Token = " },
              { text: "pesan terkunci", accent: true },
            ]}
          />
          <TelemetryBar
            value="0,00"
            unit="kWh"
            alert
            status={{ label: "PADAM", tone: "red" }}
          />
        </KitabedahHud>
      }
    >
      <TokenCryptoCard mode="unlocked" highlightField={highlightField} instant />
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 09 (30.00 - 34.80s): Wrong key & typo rejected
// ============================================================================
const Scene09WrongKeyTypo: React.FC = () => {
  const frame = useCurrentFrame();
  const isTypo = frame >= 82;

  return (
    <KitabedahStage
      transparentCanvas
      shakePx={
        (frame >= 18 && frame <= 24) || (frame >= 94 && frame <= 100) ? 7 : 0
      }
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Kunci beda atau\nsalah ketik: " },
              { text: "ditolak", accent: true },
            ]}
          />
          <TelemetryBar
            value="0,00"
            unit="kWh"
            alert
            status={{ label: "PADAM", tone: "red" }}
          />
        </KitabedahHud>
      }
    >
      <TokenCryptoCard mode={isTypo ? "typo" : "wrong-key"} instant />
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 10 (34.80 - 38.80s): Duplicate token rejected
// ============================================================================
const Scene10DuplicateReject: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <KitabedahStage
      transparentCanvas
      shakePx={frame >= 24 && frame <= 30 ? 8 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Dipakai dua kali: " },
              { text: "ditolak", accent: true },
            ]}
          />
          <TelemetryBar
            value="0,00"
            unit="kWh"
            alert
            status={{ label: "PADAM", tone: "red" }}
          />
        </KitabedahHud>
      }
    >
      <TokenCryptoCard mode="duplicate" instant />
      {frame >= 24 ? (
        <ImpactStamp
          text="SUDAH DIPAKAI!"
          x={540}
          y={505}
          variant="red"
          rotationDeg={-4}
          fontSize={72}
          delayFrames={24}
        />
      ) : null}
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 11 (38.80 - 41.60s): Accepted -> Relay closes
// ============================================================================
const Scene11AcceptRelayClose: React.FC = () => {
  const frame = useCurrentFrame();
  const showRelayZoom = frame >= 36;

  return (
    <KitabedahStage
      transparentCanvas
      shakePx={frame >= 66 && frame <= 72 ? 6 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Lolos: kWh " },
              { text: "ditambah", accent: true },
              { text: ",\nsaklar " },
              { text: "nyambung", accent: true },
            ]}
          />
          <TelemetryBar
            value={frame >= 66 ? "32,60" : "0,00"}
            unit="kWh"
            alert={frame < 66}
            status={{
              label: frame >= 66 ? "MENYALA" : "PADAM",
              tone: frame >= 66 ? "green" : "red",
            }}
          />
        </KitabedahHud>
      }
    >
      {!showRelayZoom ? <TokenCryptoCard mode="accepted" instant /> : null}
    </KitabedahStage>
  );
};

// ============================================================================
// SCENE 12 (41.60 - 44.07s): Loop outro countdown
// ============================================================================
const Scene12LoopOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const kwhVal = interpolate(frame, [0, 68], [32.6, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isLow = kwhVal < 12;

  return (
    <KitabedahStage
      transparentCanvas
      shakePx={frame >= 2 && frame <= 8 ? 7 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Kok meteran tahu\nkamu udah " },
              { text: "beli token", accent: true },
              { text: "?" },
            ]}
          />
          <TelemetryBar
            value={formatKwhId(kwhVal)}
            unit="kWh"
            alert={isLow}
            status={{
              label: isLow ? "SISA SEDIKIT" : "MENYALA",
              tone: isLow ? "red" : "green",
            }}
            subReadout="+3 HARI"
          />
        </KitabedahHud>
      }
    >
      {frame < 24 ? (
        <ImpactStamp
          text="TEK!"
          x={745}
          y={675}
          variant="yellow"
          rotationDeg={-9}
          fontSize={92}
          delayFrames={2}
        />
      ) : null}
    </KitabedahStage>
  );
};

// ============================================================================
// MAIN COMPOSITION
// ============================================================================
const SCENES: VideoSceneSpec[] = [
  { id: "01-hook-alarm", durationInFrames: SCENE_DURATIONS.s01, render: () => <Scene01HookAlarm /> },
  { id: "02-dark-keypad", durationInFrames: SCENE_DURATIONS.s02, render: () => <Scene02DarkKeypad /> },
  { id: "03-no-internet", durationInFrames: SCENE_DURATIONS.s03, render: () => <Scene03NoInternet /> },
  { id: "04-inside-overview", durationInFrames: SCENE_DURATIONS.s04, render: () => <Scene04InsideOverview /> },
  { id: "05-counter-brain-relay", durationInFrames: SCENE_DURATIONS.s05, render: () => <Scene05CounterBrainRelay /> },
  { id: "06-token-locked", durationInFrames: SCENE_DURATIONS.s06, render: () => <Scene06TokenLocked /> },
  { id: "07-token-unlock", durationInFrames: SCENE_DURATIONS.s07, render: () => <Scene07TokenUnlock /> },
  { id: "08-token-contents", durationInFrames: SCENE_DURATIONS.s08, render: () => <Scene08TokenContents /> },
  { id: "09-wrong-key-typo", durationInFrames: SCENE_DURATIONS.s09, render: () => <Scene09WrongKeyTypo /> },
  { id: "10-duplicate-reject", durationInFrames: SCENE_DURATIONS.s10, render: () => <Scene10DuplicateReject /> },
  { id: "11-accept-relay-close", durationInFrames: SCENE_DURATIONS.s11, render: () => <Scene11AcceptRelayClose /> },
  { id: "12-loop-outro", durationInFrames: SCENE_DURATIONS.s12, render: () => <Scene12LoopOutro /> },
];

export const TokenListrikExplainer3D: React.FC = () => {
  return (
    <VideoShell
      persistentStage={<PersistentTokenMeterStage />}
      thumbnail={<TokenThumbnail />}
      scenes={SCENES}
      words={WORDS}
      voiceoverSrc={AUDIO_SRC}
    />
  );
};
