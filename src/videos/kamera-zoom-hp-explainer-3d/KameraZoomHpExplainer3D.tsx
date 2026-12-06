import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/kamera-zoom-hp-explainer-3d/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import { BlenderModel, BlenderScene3D, Vec3 } from "../../kits/blender";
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
export const KAMERA_ZOOM_EXPLAINER_3D_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES); // 1795

const PERISCOPE_GLB = "videos/kamera-zoom-hp-explainer-3d/models/periscope-camera.glb";

const SFX_CUES: SfxCue[] = [
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/alert-pop.wav", atSec: 3.15, volume: 0.35 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/alert-pop.wav", atSec: 6.3, volume: 0.34 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/whoosh-open.wav", atSec: 10.72, volume: 0.42 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/rf-ping.wav", atSec: 11.75, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/whoosh-open.wav", atSec: 15.7, volume: 0.34 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/rf-ping.wav", atSec: 19.3, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/alert-pop.wav", atSec: 25.45, volume: 0.36 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/rf-ping.wav", atSec: 31.25, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/clock-tick.wav", atSec: 38.2, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/clock-tick.wav", atSec: 41.2, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/rf-ping.wav", atSec: 44.1, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/lock-chime.wav", atSec: 48.9, volume: 0.38 },
  { src: "videos/kamera-zoom-hp-explainer-3d/audio/sfx/lock-chime.wav", atSec: 54.75, volume: 0.34 },
];

// Clean 3D optical light ray entering rear square periscope window (-0.17, +0.43, +0.72)
// bouncing 90 deg at 45-deg Prism (-0.17, +0.43, +0.015) and traveling DOWN (-Y)
// inside the thin 8.5 mm smartphone body through lenses onto CMOS Sensor (-0.17, -0.135, +0.015)
const OpticalRay3D: React.FC<{ progress?: number }> = ({ progress = 1 }) => {
  const entryLen = Math.min(1, progress * 2) * 0.65;
  const foldedLen = Math.max(0, (progress - 0.35) / 0.65) * 0.565;
  return (
    <group>
      {/* Incoming light ray entering along -Z into the square periscope window */}
      {entryLen > 0.02 && (
        <mesh position={[-0.17, 0.43, 0.015 + entryLen / 2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.016, 0.016, entryLen, 16]} />
          <meshBasicMaterial color={KITABEDAH_PALETTE.red} transparent opacity={0.86} toneMapped={false} />
        </mesh>
      )}
      {/* 90-degree bounce flash at 45-deg prism */}
      {progress >= 0.35 && (
        <mesh position={[-0.17, 0.43, 0.015]}>
          <sphereGeometry args={[0.034, 16, 16]} />
          <meshBasicMaterial color={KITABEDAH_PALETTE.yellow} toneMapped={false} />
        </mesh>
      )}
      {/* Folded vertical light ray traveling DOWN (-Y) inside the thin phone chassis */}
      {foldedLen > 0.02 && (
        <mesh position={[-0.17, 0.43 - foldedLen / 2, 0.015]}>
          <cylinderGeometry args={[0.015, 0.019, foldedLen, 16]} />
          <meshBasicMaterial color={KITABEDAH_PALETTE.red} transparent opacity={0.84} toneMapped={false} />
        </mesh>
      )}
      {/* Sharp focal point dot on CMOS pixel die */}
      {progress >= 0.95 && (
        <mesh position={[-0.17, -0.135, 0.015]}>
          <sphereGeometry args={[0.030, 16, 16]} />
          <meshBasicMaterial color={KITABEDAH_PALETTE.yellow} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
};

// Conventional straight telephoto barrel visual (for Scene 2 contrast — why straight zoom won't fit 8.5 mm!)
const ConventionalBarrel3D: React.FC<{ frame: number }> = ({ frame }) => {
  const yaw = interpolate(frame, [0, 135], [-0.35, 0.25]);
  return (
    <BlenderScene3D
      cameraPosition={[Math.sin(yaw) * 6.4, 2.0, Math.cos(yaw) * 6.4]}
      cameraLookAt={[0, 0.15, 0]}
      fov={28}
    >
      {/* Thin 8.5 mm phone slab */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.65, 0.22, 0.85]} />
        <meshStandardMaterial color="#F2F5FA" roughness={0.88} metalness={0.05} />
      </mesh>
      {/* Huge protruding straight telephoto lens barrel sticking straight up (+Y) */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.28, 0.30, 1.45, 32]} />
        <meshStandardMaterial color="#2C3038" roughness={0.85} metalness={0.08} />
      </mesh>
      <mesh position={[0, 1.46, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.04, 32]} />
        <meshStandardMaterial color="#6EA8F5" roughness={0.3} metalness={0.05} />
      </mesh>
      {/* Red alert ring showing massive protrusion */}
      <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.022, 12, 32]} />
        <meshBasicMaterial color={KITABEDAH_PALETTE.red} toneMapped={false} />
      </mesh>
    </BlenderScene3D>
  );
};

// Reusable 3D Periscope Beat Wrapper
interface Beat3DProps {
  duration: number;
  header: Array<{ text: string; accent?: boolean }>;
  telemetry: {
    value: string | ((frame: number) => string);
    unit: string;
    status: { label: string; tone: StatusTone };
    subReadout?: string;
    subPill?: { label: string; tone: StatusTone };
  };
  camFrom?: Vec3;
  camTo?: Vec3;
  lookAt?: Vec3;
  fov?: number;
  /** "closed" | "peeling" | "open" */
  coverMode?: "closed" | "peeling" | "open";
  lensSlideX?: (frame: number) => number;
  oisTiltRad?: (frame: number) => number;
  highlightParts?: Record<string, string>;
  showRay?: boolean;
  rayProgress?: (frame: number) => number;
  shakePx?: number;
  overlay?: React.ReactNode;
}

const PeriscopeBeat3D: React.FC<Beat3DProps> = ({
  duration,
  header,
  telemetry,
  camFrom = [-1.5, 0.35, 3.85],
  camTo = [0.6, 0.25, 3.9],
  lookAt = [0, -0.02, 0],
  fov = 28,
  coverMode = "open",
  lensSlideX,
  oisTiltRad,
  highlightParts = {},
  showRay = true,
  rayProgress,
  shakePx = 0,
  overlay,
}) => {
  const frame = useCurrentFrame();
  const camPos: Vec3 = [
    interpolate(frame, [0, duration], [camFrom[0], camTo[0]], { extrapolateRight: "clamp" }),
    interpolate(frame, [0, duration], [camFrom[1], camTo[1]], { extrapolateRight: "clamp" }),
    interpolate(frame, [0, duration], [camFrom[2], camTo[2]], { extrapolateRight: "clamp" }),
  ];

  const slide = lensSlideX ? lensSlideX(frame) : 0;
  const tilt = oisTiltRad ? oisTiltRad(frame) : 0;
  const rProg = rayProgress ? rayProgress(frame) : 1;
  const val = typeof telemetry.value === "function" ? telemetry.value(frame) : telemetry.value;

  const parts: NonNullable<React.ComponentProps<typeof BlenderModel>["parts"]> = {};

  // No-blink cutaway peel: peeling starts strictly translucent (0.22 -> 0.0), never 1.0 solid
  if (coverMode === "open") {
    parts.Shell_Front = { visible: false };
    parts.Camera_Island = { visible: false };
    parts.Camera_Ring = { visible: false };
    parts.Aperture_Glass = { visible: false };
    parts.Std_Camera_Rings = { visible: false };
    parts.Std_Camera_Glass = { visible: false };
    parts.Camera_Flash = { visible: false };
  } else if (coverMode === "peeling") {
    const peelT = interpolate(frame, [0, Math.max(1, duration - 4)], [0, 1], { extrapolateRight: "clamp" });
    const peel = { opacity: 0.22 * (1 - peelT), positionOffset: [0, 0, peelT * 0.45] as Vec3 };
    parts.Shell_Front = peel;
    parts.Camera_Island = peel;
    parts.Camera_Ring = peel;
    parts.Aperture_Glass = peel;
    parts.Std_Camera_Rings = peel;
    parts.Std_Camera_Glass = peel;
    parts.Camera_Flash = peel;
  }

  // Moving VCM lens carriage + coils slide along Y (vertical optical tunnel inside thin phone)
  if (slide !== 0) {
    parts.Lens_Moving_Carriage = { positionOffset: [0, slide, 0] };
    parts.Lens_Moving_Glass = { positionOffset: [0, slide, 0] };
    parts.VCM_Coils = { positionOffset: [0, slide, 0] };
  }

  // OIS micro-tilt on prism + gimbal cradle
  if (tilt !== 0) {
    parts.Prism_90 = { rotationOffset: [tilt, 0, 0] };
    parts.OIS_Cradle = { rotationOffset: [tilt, 0, 0] };
  }

  // Merge semantic highlight colors
  for (const [partName, color] of Object.entries(highlightParts)) {
    parts[partName] = { ...(parts[partName] ?? {}), highlightColor: color };
  }

  return (
    <KitabedahStage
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
      <BlenderScene3D cameraPosition={camPos} cameraLookAt={lookAt} fov={fov}>
        <group position={[0, -0.06, 0]} scale={0.62}>
          <BlenderModel src={PERISCOPE_GLB} position={[0, 0, 0]} scale={1.0} kitabedahLook parts={parts} />
          {showRay && <OpticalRay3D progress={rProg} />}
        </group>
      </BlenderScene3D>
      {overlay}
    </KitabedahStage>
  );
};

// --- Frame 0: Thumbnail ---
const ThumbnailScene3D: React.FC = () => (
  <PeriscopeBeat3D
    duration={1}
    header={[
      { text: "HP tipis 8,5 mm, kok\nbisa " },
      { text: "zoom jauh 5×?", accent: true },
    ]}
    telemetry={{
      value: "120",
      unit: "mm",
      status: { label: "PERISKOP 90°", tone: "blue" },
      subPill: { label: "OPTICAL ZOOM", tone: "yellow" },
    }}
    camFrom={[-1.45, 0.35, 3.85]}
    camTo={[-1.45, 0.35, 3.85]}
    lookAt={[0, -0.02, 0]}
    coverMode="open"
    highlightParts={{ Prism_90: KITABEDAH_PALETTE.yellow }}
    showRay={true}
    overlay={<ImpactStamp text="BELOK 90°!" x={540} y={1470} variant="yellow" rotationDeg={-3} fontSize={58} />}
  />
);

// --- Scene 2: Conventional straight telephoto vs thin phone ---
const Scene2Conventional3D: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Kamera pro butuh lensa\n" },
              { text: "panjang menjorok keluar", accent: true },
            ]}
          />
          <TelemetryBar
            value="120"
            unit="mm"
            status={{ label: "TERLALU TEBAL", tone: "red" }}
            subReadout="BODI HP 8,5 MM"
          />
        </KitabedahHud>
      }
    >
      <ConventionalBarrel3D frame={frame} />
      <ImpactStamp text="TERLALU TEBAL!" x={540} y={1450} variant="red" rotationDeg={-2} fontSize={50} />
    </KitabedahStage>
  );
};

// --- Scene 12a: Compact Checklist Recap ---
const Scene12aRecap3D: React.FC = () => (
  <PeriscopeBeat3D
    duration={76}
    header={[{ text: "Trik kamera " }, { text: "periskop HP", accent: true }]}
    telemetry={{ value: "5,0×", unit: "zoom", status: { label: "OPTIK ASLI", tone: "green" }, subReadout: "120 MM EQ." }}
    camFrom={[-1.3, 0.35, 4.4]}
    camTo={[0.5, 0.25, 4.4]}
    lookAt={[0, -0.35, 0]}
    coverMode="open"
    showRay={true}
    overlay={
      <div style={{ position: "absolute", left: 72, right: 72, top: 1185 }}>
        <CompactChecklistCard
          title="CARA KERJA PERISKOP"
          items={[
            "Prisma 45° belokkan cahaya 90° menyamping",
            "Lensa geser pakai VCM magnet di atas rel baja",
            "Sensor CMOS tegak tangkap foto tajam 5×",
          ]}
        />
      </div>
    }
  />
);

// ===========================================================================
// 19 SCENES (sum = 1794f + 1f thumbnail = 1795f; max scene = 144f <= 150f)
// ===========================================================================
const SCENES: VideoSceneSpec[] = [
  {
    id: "01a-hook-tipis",
    durationInFrames: 94,
    render: () => (
      <PeriscopeBeat3D
        duration={94}
        header={[{ text: "Bodi HP setipis " }, { text: "8,5 mm", accent: true }, { text: ",\ntapi zoom jauh?" }]}
        telemetry={{ value: "8,5", unit: "mm", status: { label: "SUPER TIPIS", tone: "grey" }, subReadout: "BODI FLAGSHIP" }}
        camFrom={[-2.2, 0.35, 3.3]}
        camTo={[-1.1, 0.25, 3.8]}
        lookAt={[0, -0.02, 0]}
        coverMode="closed"
        showRay={false}
      />
    ),
  },
  {
    id: "01b-hook-zoom-5x",
    durationInFrames: 93,
    render: () => (
      <PeriscopeBeat3D
        duration={93}
        header={[{ text: "Bisa zoom sampai " }, { text: "5× lipat", accent: true }, { text: "\ntanpa pecah?" }]}
        telemetry={{
          value: (f) => interpolate(f, [0, 70], [1.0, 5.0], { extrapolateRight: "clamp" }).toFixed(1).replace(".", ","),
          unit: "×",
          status: { label: "OPTICAL ZOOM", tone: "yellow" },
          subPill: { label: "TANPA PECAH", tone: "green" },
        }}
        camFrom={[-1.1, 0.25, 3.8]}
        camTo={[-0.6, 0.45, 2.7]}
        lookAt={[-0.1, 0.35, 0]}
        coverMode="closed"
        highlightParts={{ Camera_Ring: KITABEDAH_PALETTE.yellow }}
        showRay={false}
        overlay={<ImpactStamp text="ZOOM 5×!" x={540} y={1450} variant="yellow" rotationDeg={-3} fontSize={54} />}
      />
    ),
  },
  { id: "02-kamera-pro", durationInFrames: 135, render: () => <Scene2Conventional3D /> },
  {
    id: "03-kita-bongkar",
    durationInFrames: 28,
    render: () => (
      <PeriscopeBeat3D
        duration={28}
        header={[{ text: "Ayo " }, { text: "kita bongkar", accent: true }, { text: " isinya" }]}
        telemetry={{ value: "OPEN", unit: "", status: { label: "BEDAH MODUL", tone: "red" } }}
        camFrom={[-1.5, 0.35, 3.85]}
        camTo={[-1.1, 0.30, 3.55]}
        lookAt={[0, 0.05, 0]}
        coverMode="peeling"
        showRay={false}
        shakePx={4}
        overlay={<ImpactStamp text="KITA BONGKAR!" x={540} y={1450} variant="red" rotationDeg={-2} fontSize={54} />}
      />
    ),
  },
  {
    id: "04-lubang-kotak",
    durationInFrames: 120,
    render: () => (
      <PeriscopeBeat3D
        duration={120}
        header={[{ text: "Rahasianya ada di " }, { text: "lubang\nkamera kotak", accent: true }]}
        telemetry={{ value: "5,2", unit: "mm", status: { label: "BUKAAN KOTAK", tone: "yellow" }, subReadout: "LENSA TELEFOTO" }}
        camFrom={[-1.0, 0.55, 2.9]}
        camTo={[-0.4, 0.45, 2.5]}
        lookAt={[-0.12, 0.42, 0]}
        coverMode="closed"
        highlightParts={{ Camera_Ring: KITABEDAH_PALETTE.yellow, Aperture_Glass: KITABEDAH_PALETTE.yellow }}
        showRay={false}
        overlay={<PartTag label="LUBANG KOTAK" arrow="right" x={190} y={620} variant="yellow" />}
      />
    ),
  },
  {
    id: "05-kamera-periskop",
    durationInFrames: 106,
    render: () => (
      <PeriscopeBeat3D
        duration={106}
        header={[{ text: "Teknik " }, { text: "kamera periskop", accent: true }, { text: ",\nkayak kapal selam" }]}
        telemetry={{ value: "90", unit: "°", status: { label: "PERISKOP", tone: "blue" }, subPill: { label: "FOLDED OPTICS", tone: "grey" } }}
        camFrom={[-1.6, 0.35, 3.85]}
        camTo={[-0.5, 0.25, 3.75]}
        lookAt={[0, 0.05, 0]}
        coverMode="open"
        showRay={true}
      />
    ),
  },
  {
    id: "06a-cahaya-masuk",
    durationInFrames: 94,
    render: () => (
      <PeriscopeBeat3D
        duration={94}
        header={[{ text: "Cahaya masuk tegak lewat\n" }, { text: "lubang kotak", accent: true }]}
        telemetry={{ value: "IN", unit: "ray", status: { label: "CAHAYA MASUK", tone: "yellow" } }}
        camFrom={[-1.5, 0.45, 2.6]}
        camTo={[-1.1, 0.42, 2.4]}
        lookAt={[-0.15, 0.35, 0]}
        coverMode="open"
        highlightParts={{ Aperture_Glass: KITABEDAH_PALETTE.yellow }}
        showRay={true}
        rayProgress={(f) => interpolate(f, [0, 70], [0.05, 0.45], { extrapolateRight: "clamp" })}
        overlay={<PartTag label="CAHAYA MASUK" arrow="none" x={370} y={590} variant="dark" />}
      />
    ),
  },
  {
    id: "06b-prisma-45",
    durationInFrames: 93,
    render: () => (
      <PeriscopeBeat3D
        duration={93}
        header={[{ text: "Menabrak " }, { text: "cermin prisma\nmiring 45°", accent: true }]}
        telemetry={{ value: "45", unit: "°", status: { label: "PRISMA KACA", tone: "yellow" }, subReadout: "REFLEKSI TOTAL" }}
        camFrom={[-1.2, 0.42, 2.3]}
        camTo={[-0.85, 0.38, 2.15]}
        lookAt={[-0.16, 0.38, 0]}
        coverMode="open"
        highlightParts={{ Prism_90: KITABEDAH_PALETTE.yellow }}
        showRay={true}
        rayProgress={() => 0.48}
        overlay={<PartTag label="PRISMA 45°" arrow="right" x={190} y={1340} variant="yellow" />}
      />
    ),
  },
  {
    id: "07a-belok-90",
    durationInFrames: 87,
    render: () => (
      <PeriscopeBeat3D
        duration={87}
        header={[{ text: "Cahaya dibelokkan " }, { text: "90°\nmenyamping", accent: true }]}
        telemetry={{ value: "90", unit: "°", status: { label: "BELOK SIKU", tone: "red" }, subPill: { label: "HEMAT TEBAL", tone: "green" } }}
        camFrom={[-1.3, 0.30, 2.8]}
        camTo={[-0.7, 0.15, 3.1]}
        lookAt={[-0.12, 0.18, 0]}
        coverMode="open"
        highlightParts={{ Prism_90: KITABEDAH_PALETTE.yellow }}
        showRay={true}
        rayProgress={(f) => interpolate(f, [0, 65], [0.45, 1.0], { extrapolateRight: "clamp" })}
        overlay={<ImpactStamp text="BELOK 90°!" x={540} y={1450} variant="blue" rotationDeg={-2} fontSize={54} />}
      />
    ),
  },
  {
    id: "07b-melaju-menyamping",
    durationInFrames: 86,
    render: () => (
      <PeriscopeBeat3D
        duration={86}
        header={[{ text: "Melaju menyamping di\n" }, { text: "bodi HP yang tipis", accent: true }]}
        telemetry={{ value: "8,5", unit: "mm", status: { label: "MUAT RATA", tone: "green" }, subReadout: "LORONG TIPIS" }}
        camFrom={[-2.4, 0.20, 2.8]}
        camTo={[-1.2, 0.25, 3.6]}
        lookAt={[0, 0.05, 0]}
        coverMode="open"
        showRay={true}
      />
    ),
  },
  {
    id: "08a-lorong-menyamping",
    durationInFrames: 99,
    render: () => (
      <PeriscopeBeat3D
        duration={99}
        header={[{ text: "Di lorong menyamping,\n" }, { text: "lensa berjajar lega", accent: true }]}
        telemetry={{ value: "5", unit: "elemen", status: { label: "LORONG OPTIK", tone: "blue" } }}
        camFrom={[-0.8, 0.25, 2.5]}
        camTo={[0.2, 0.15, 2.45]}
        lookAt={[-0.12, 0.16, 0]}
        coverMode="open"
        highlightParts={{ Lens_Fixed_Glass: KITABEDAH_PALETTE.yellow, Lens_Moving_Glass: KITABEDAH_PALETTE.yellow }}
        showRay={true}
        overlay={<PartTag label="GRUP LENSA" arrow="right" x={230} y={620} variant="yellow" />}
      />
    ),
  },
  {
    id: "08b-lensa-120mm",
    durationInFrames: 98,
    render: () => (
      <PeriscopeBeat3D
        duration={98}
        header={[{ text: "Setara lensa panjang\n" }, { text: "120 milimeter", accent: true }]}
        telemetry={{
          value: (f) => String(Math.round(interpolate(f, [0, 75], [24, 120], { extrapolateRight: "clamp" }))),
          unit: "mm",
          status: { label: "TELEFOTO 5×", tone: "green" },
          subPill: { label: "120 MM EQ.", tone: "yellow" },
        }}
        camFrom={[0.2, 0.15, 2.55]}
        camTo={[-0.9, 0.25, 3.2]}
        lookAt={[-0.08, 0.15, 0]}
        coverMode="open"
        highlightParts={{ Lens_Fixed_Glass: KITABEDAH_PALETTE.yellow, Lens_Moving_Glass: KITABEDAH_PALETTE.yellow }}
        showRay={true}
      />
    ),
  },
  {
    id: "09a-vcm-kumparan",
    durationInFrames: 94,
    render: () => (
      <PeriscopeBeat3D
        duration={94}
        header={[{ text: "Kumparan tembaga & magnet\n" }, { text: "penggerak VCM", accent: true }]}
        telemetry={{ value: "VCM", unit: "motor", status: { label: "ELEKTROMAGNET", tone: "blue" }, subReadout: "VOICE COIL" }}
        camFrom={[-0.6, 0.15, 2.2]}
        camTo={[0.3, 0.10, 2.15]}
        lookAt={[-0.15, 0.09, 0]}
        coverMode="open"
        lensSlideX={(f) => Math.sin(f * 0.08) * 0.05}
        highlightParts={{ VCM_Coils: KITABEDAH_PALETTE.yellow, VCM_Magnets: KITABEDAH_PALETTE.blue }}
        showRay={true}
        overlay={<PartTag label="MAGNET + KUMPARAN" arrow="right" x={200} y={620} variant="blue" />}
      />
    ),
  },
  {
    id: "09b-geser-rel-baja",
    durationInFrames: 93,
    render: () => (
      <PeriscopeBeat3D
        duration={93}
        header={[{ text: "Lensa geser presisi di atas\n" }, { text: "rel baja mikro", accent: true }]}
        telemetry={{
          value: (f) => (1.2 + 0.8 * Math.sin(f * 0.09)).toFixed(2).replace(".", ","),
          unit: "mm",
          status: { label: "AUTOFOKUS", tone: "yellow" },
          subReadout: "PRESISI MIKRON",
        }}
        camFrom={[0.3, 0.10, 2.15]}
        camTo={[-0.4, 0.08, 2.25]}
        lookAt={[-0.15, 0.09, 0]}
        coverMode="open"
        lensSlideX={(f) => Math.sin(f * 0.12) * 0.07}
        highlightParts={{ Guide_Rods: KITABEDAH_PALETTE.yellow, Lens_Moving_Carriage: KITABEDAH_PALETTE.yellow }}
        showRay={true}
        overlay={<ImpactStamp text="GESER FOKUS!" x={540} y={1450} variant="yellow" rotationDeg={2} fontSize={50} />}
      />
    ),
  },
  {
    id: "10-ois-prisma",
    durationInFrames: 144,
    render: () => (
      <PeriscopeBeat3D
        duration={144}
        header={[{ text: "Prisma ikut gerak mikro\n" }, { text: "meredam guncangan", accent: true }]}
        telemetry={{
          value: (f) => (Math.sin(f * 0.18) * 0.8).toFixed(1).replace(".", ","),
          unit: "°",
          status: { label: "OIS AKTIF", tone: "green" },
          subPill: { label: "ANTI BLUR", tone: "yellow" },
        }}
        camFrom={[-1.1, 0.45, 2.3]}
        camTo={[-0.5, 0.42, 2.2]}
        lookAt={[-0.16, 0.40, 0]}
        coverMode="open"
        oisTiltRad={(f) => Math.sin(f * 0.22) * 0.07}
        highlightParts={{ Prism_90: KITABEDAH_PALETTE.yellow, OIS_Cradle: KITABEDAH_PALETTE.green }}
        showRay={true}
        overlay={<PartTag label="GIMBAL OIS" arrow="right" x={190} y={1340} variant="yellow" />}
      />
    ),
  },
  {
    id: "11a-sensor-cmos",
    durationInFrames: 89,
    render: () => (
      <PeriscopeBeat3D
        duration={89}
        header={[{ text: "Cahaya mendarat di\n" }, { text: "sensor CMOS tegak", accent: true }]}
        telemetry={{ value: "CMOS", unit: "sensor", status: { label: "UJUNG LORONG", tone: "green" } }}
        camFrom={[-0.7, 0.05, 2.3]}
        camTo={[0.4, -0.05, 2.2]}
        lookAt={[-0.12, -0.12, 0]}
        coverMode="open"
        highlightParts={{ CMOS_Sensor_Die: KITABEDAH_PALETTE.yellow, CMOS_Gold_Frame: KITABEDAH_PALETTE.yellow }}
        showRay={true}
        overlay={<PartTag label="SENSOR CMOS TEGAK" arrow="left" x={630} y={620} variant="yellow" />}
      />
    ),
  },
  {
    id: "11b-foto-jernih",
    durationInFrames: 89,
    render: () => (
      <PeriscopeBeat3D
        duration={89}
        header={[{ text: "Diubah jadi " }, { text: "foto tajam\ndan jernih", accent: true }]}
        telemetry={{ value: "50", unit: "MP", status: { label: "TAJAM 5×", tone: "green" }, subPill: { label: "JERNIH ✓", tone: "green" } }}
        camFrom={[0.4, -0.05, 2.35]}
        camTo={[-0.9, 0.25, 3.65]}
        lookAt={[0, 0.0, 0]}
        coverMode="open"
        highlightParts={{ CMOS_Sensor_Die: KITABEDAH_PALETTE.green, ISP_Chip: KITABEDAH_PALETTE.yellow }}
        showRay={true}
        overlay={<ImpactStamp text="TAJAM & JERNIH!" x={540} y={1450} variant="blue" rotationDeg={-2} fontSize={50} />}
      />
    ),
  },
  { id: "12a-rekap", durationInFrames: 76, render: () => <Scene12aRecap3D /> },
  {
    id: "12b-outro",
    durationInFrames: 76,
    render: () => (
      <PeriscopeBeat3D
        duration={76}
        header={[{ text: "Sekarang kamu tahu cara\n" }, { text: "kamera periskop HP", accent: true }]}
        telemetry={{ value: "5,0×", unit: "optik", status: { label: "TERBONGKAR", tone: "green" }, subReadout: "TIPIS 8,5 MM" }}
        camFrom={[-1.2, 0.30, 3.85]}
        camTo={[0.6, 0.25, 3.85]}
        lookAt={[0, -0.02, 0]}
        coverMode="open"
        showRay={true}
      />
    ),
  },
];

export const KameraZoomHpExplainer3D: React.FC = () => {
  return (
    <VideoShell
      thumbnail={<ThumbnailScene3D />}
      scenes={SCENES}
      words={WORDS}
      voiceoverSrc="videos/kamera-zoom-hp-explainer-3d/audio/audio_concat.wav"
      sfxCues={SFX_CUES}
    />
  );
};
