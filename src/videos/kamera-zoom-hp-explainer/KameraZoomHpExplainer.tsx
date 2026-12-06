import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/kamera-zoom-hp-explainer/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  CompactChecklistCard,
  ImpactStamp,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  PartTag,
  StatusTone,
  TelemetryBar,
} from "../../kits/explainer";
import {
  ConventionalVsPeriscope2D,
  PeriscopeModuleCutaway2D,
  PeriscopePart,
} from "./assets/PeriscopeCutaway2D";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const KAMERA_ZOOM_EXPLAINER_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES); // 1795

const SFX_CUES: SfxCue[] = [
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/alert-pop.wav", atSec: 3.15, volume: 0.35 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/alert-pop.wav", atSec: 6.3, volume: 0.34 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/whoosh-open.wav", atSec: 10.72, volume: 0.42 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/rf-ping.wav", atSec: 11.75, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/whoosh-open.wav", atSec: 15.7, volume: 0.34 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/rf-ping.wav", atSec: 19.3, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/alert-pop.wav", atSec: 25.45, volume: 0.36 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/rf-ping.wav", atSec: 31.25, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/clock-tick.wav", atSec: 38.2, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/clock-tick.wav", atSec: 41.2, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/rf-ping.wav", atSec: 44.1, volume: 0.32 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/lock-chime.wav", atSec: 48.9, volume: 0.38 },
  { src: "videos/kamera-zoom-hp-explainer/audio/sfx/lock-chime.wav", atSec: 54.75, volume: 0.34 },
];

// Centers 2D cutaway strictly inside the portrait safe zone (y = 440..1520, above CaptionBar)
const StageViewport: React.FC<{
  scale?: number;
  offsetX?: number;
  offsetY?: number;
  children: React.ReactNode;
}> = ({ scale = 1, offsetX = 0, offsetY = 0, children }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale.toFixed(3)})`,
    }}
  >
    {children}
  </div>
);

// --- Frame 0: Thumbnail (Silent, No Caption) ---
const ThumbnailScene: React.FC = () => (
  <KitabedahStage
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "HP tipis 8,5 mm, kok\nbisa " },
            { text: "zoom jauh 5×?", accent: true },
          ]}
        />
        <TelemetryBar
          value="120"
          unit="mm"
          status={{ label: "PERISKOP 90°", tone: "blue" }}
          subPill={{ label: "OPTICAL ZOOM", tone: "yellow" }}
        />
      </KitabedahHud>
    }
  >
    <StageViewport scale={1.0} offsetX={-10} offsetY={65}>
      <PeriscopeModuleCutaway2D
        cutawayProgress={1}
        zoomProgress={0.55}
        rayPhase={0.3}
        activePart="prism"
      />
    </StageViewport>
    <ImpactStamp text="BELOK 90°!" x={540} y={1470} variant="yellow" rotationDeg={-3} fontSize={58} />
  </KitabedahStage>
);

// --- Helper for consistent animated cutaway beats ---
interface CutawayBeatProps {
  duration: number;
  header: Array<{ text: string; accent?: boolean }>;
  telemetry: {
    value: string | ((frame: number) => string);
    unit: string;
    status: { label: string; tone: StatusTone };
    subReadout?: string;
    subPill?: { label: string; tone: StatusTone };
  };
  cutaway?: number | ((frame: number) => number);
  zoom?: number | ((frame: number) => number);
  ois?: (frame: number) => number;
  activePart?: PeriscopePart;
  showLightRay?: boolean;
  scaleRange?: [number, number];
  offsetXRange?: [number, number];
  offsetY?: number;
  shakePx?: number;
  overlay?: React.ReactNode;
}

const CutawayBeat: React.FC<CutawayBeatProps> = ({
  duration,
  header,
  telemetry,
  cutaway = 1,
  zoom = 0.5,
  ois,
  activePart = "none",
  showLightRay = true,
  scaleRange = [0.95, 1.02],
  offsetXRange = [-10, 10],
  offsetY = 75,
  shakePx = 0,
  overlay,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duration], scaleRange, { extrapolateRight: "clamp" });
  const offsetX = interpolate(frame, [0, duration], offsetXRange, { extrapolateRight: "clamp" });
  const val = typeof telemetry.value === "function" ? telemetry.value(frame) : telemetry.value;
  const cut = typeof cutaway === "function" ? cutaway(frame) : cutaway;
  const zm = typeof zoom === "function" ? zoom(frame) : zoom;
  const oisVal = ois ? ois(frame) : 0;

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
      <StageViewport scale={scale} offsetX={offsetX} offsetY={offsetY}>
        <PeriscopeModuleCutaway2D
          cutawayProgress={cut}
          zoomProgress={zm}
          oisTilt={oisVal}
          rayPhase={(frame / 24) % 1}
          showLightRay={showLightRay}
          activePart={activePart}
        />
      </StageViewport>
      {overlay}
    </KitabedahStage>
  );
};

// --- Scene 2: Conventional straight telephoto vs thin phone ---
const Scene2Conventional: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 135], [0.96, 1.04], { extrapolateRight: "clamp" });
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
      <StageViewport scale={scale} offsetX={-10} offsetY={110}>
        <ConventionalVsPeriscope2D foldProgress={0} />
      </StageViewport>
    </KitabedahStage>
  );
};

// --- Scene 7b: Folded comparison ---
const Scene7bFoldedFit: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 86], [0.98, 1.06], { extrapolateRight: "clamp" });
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Cahaya melaju menyamping\n" },
              { text: "muat di bodi tipis", accent: true },
            ]}
          />
          <TelemetryBar
            value="8,5"
            unit="mm"
            status={{ label: "MUAT RATA", tone: "green" }}
            subPill={{ label: "BELOK 90°", tone: "blue" }}
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetX={-10} offsetY={110}>
        <ConventionalVsPeriscope2D foldProgress={1} />
      </StageViewport>
    </KitabedahStage>
  );
};

// --- Scene 12a: Compact Checklist Recap ---
const Scene12aRecap: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 76], [0.98, 1.03], { extrapolateRight: "clamp" });
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Trik kamera " },
              { text: "periskop HP", accent: true },
            ]}
          />
          <TelemetryBar
            value="5,0×"
            unit="zoom"
            status={{ label: "OPTIK ASLI", tone: "green" }}
            subReadout="120 MM EQ."
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetX={-10} offsetY={-40}>
        <PeriscopeModuleCutaway2D cutawayProgress={1} zoomProgress={0.55} rayPhase={(frame / 24) % 1} />
      </StageViewport>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1180 }}>
        <CompactChecklistCard
          title="CARA KERJA PERISKOP"
          items={[
            "Prisma 45° belokkan cahaya 90° menyamping",
            "Lensa geser pakai VCM magnet di atas rel baja",
            "Sensor CMOS tegak tangkap foto tajam 5×",
          ]}
        />
      </div>
    </KitabedahStage>
  );
};

// ===========================================================================
// 19 SCENES (sum = 1794f + 1f thumbnail = 1795f; max scene = 144f <= 150f)
// ===========================================================================
const SCENES: VideoSceneSpec[] = [
  {
    id: "01a-hook-tipis",
    durationInFrames: 94,
    render: () => (
      <CutawayBeat
        duration={94}
        header={[{ text: "Bodi HP setipis " }, { text: "8,5 mm", accent: true }, { text: ",\ntapi zoom jauh?" }]}
        telemetry={{ value: "8,5", unit: "mm", status: { label: "SUPER TIPIS", tone: "grey" }, subReadout: "BODI FLAGSHIP" }}
        cutaway={0}
        showLightRay={false}
        scaleRange={[1.0, 1.08]}
      />
    ),
  },
  {
    id: "01b-hook-zoom-5x",
    durationInFrames: 93,
    render: () => (
      <CutawayBeat
        duration={93}
        header={[{ text: "Bisa zoom sampai " }, { text: "5× lipat", accent: true }, { text: "\ntanpa pecah?" }]}
        telemetry={{
          value: (f) => interpolate(f, [0, 70], [1.0, 5.0], { extrapolateRight: "clamp" }).toFixed(1).replace(".", ","),
          unit: "×",
          status: { label: "OPTICAL ZOOM", tone: "yellow" },
          subPill: { label: "TANPA PECAH", tone: "green" },
        }}
        cutaway={0}
        showLightRay={false}
        activePart="aperture"
        scaleRange={[1.08, 1.18]}
        overlay={<ImpactStamp text="ZOOM 5×!" x={540} y={1450} variant="yellow" rotationDeg={-3} fontSize={54} />}
      />
    ),
  },
  { id: "02-kamera-pro", durationInFrames: 135, render: () => <Scene2Conventional /> },
  {
    id: "03-kita-bongkar",
    durationInFrames: 28,
    render: () => (
      <CutawayBeat
        duration={28}
        header={[{ text: "Ayo " }, { text: "kita bongkar", accent: true }, { text: " isinya" }]}
        telemetry={{ value: "OPEN", unit: "", status: { label: "BEDAH MODUL", tone: "red" } }}
        // No-blink cutaway peel: starts at 0.05 -> 1.0 (translucent <= 0.24 from frame 0)
        cutaway={(f) => interpolate(f, [0, 24], [0.05, 1], { extrapolateRight: "clamp" })}
        showLightRay={false}
        scaleRange={[1.06, 1.14]}
        shakePx={4}
        overlay={<ImpactStamp text="KITA BONGKAR!" x={540} y={1450} variant="red" rotationDeg={-2} fontSize={54} />}
      />
    ),
  },
  {
    id: "04-lubang-kotak",
    durationInFrames: 120,
    render: () => (
      <CutawayBeat
        duration={120}
        header={[{ text: "Rahasianya ada di " }, { text: "lubang\nkamera kotak", accent: true }]}
        telemetry={{ value: "5,2", unit: "mm", status: { label: "BUKAAN KOTAK", tone: "yellow" }, subReadout: "LENSA TELEFOTO" }}
        cutaway={0}
        showLightRay={false}
        activePart="aperture"
        scaleRange={[1.08, 1.2]}
        offsetXRange={[60, 95]}
        overlay={<PartTag label="LUBANG KOTAK" arrow="right" x={230} y={640} variant="yellow" />}
      />
    ),
  },
  {
    id: "05-kamera-periskop",
    durationInFrames: 106,
    render: () => (
      <CutawayBeat
        duration={106}
        header={[{ text: "Teknik " }, { text: "kamera periskop", accent: true }, { text: ",\nkayak kapal selam" }]}
        telemetry={{ value: "90", unit: "°", status: { label: "PERISKOP", tone: "blue" }, subPill: { label: "FOLDED OPTICS", tone: "grey" } }}
        cutaway={1}
        showLightRay={true}
        scaleRange={[1.04, 1.12]}
      />
    ),
  },
  {
    id: "06a-cahaya-masuk",
    durationInFrames: 94,
    render: () => (
      <CutawayBeat
        duration={94}
        header={[{ text: "Cahaya masuk tegak lewat\n" }, { text: "lubang kotak", accent: true }]}
        telemetry={{ value: "IN", unit: "ray", status: { label: "CAHAYA MASUK", tone: "yellow" } }}
        cutaway={1}
        activePart="aperture"
        scaleRange={[1.1, 1.18]}
        offsetXRange={[40, 75]}
        overlay={<PartTag label="CAHAYA MASUK" arrow="none" x={390} y={590} variant="dark" />}
      />
    ),
  },
  {
    id: "06b-prisma-45",
    durationInFrames: 93,
    render: () => (
      <CutawayBeat
        duration={93}
        header={[{ text: "Menabrak " }, { text: "cermin prisma\nmiring 45°", accent: true }]}
        telemetry={{ value: "45", unit: "°", status: { label: "PRISMA KACA", tone: "yellow" }, subReadout: "REFLEKSI TOTAL" }}
        cutaway={1}
        activePart="prism"
        scaleRange={[1.14, 1.22]}
        offsetXRange={[65, 95]}
        overlay={<PartTag label="PRISMA 45°" arrow="right" x={210} y={1360} variant="yellow" />}
      />
    ),
  },
  {
    id: "07a-belok-90",
    durationInFrames: 87,
    render: () => (
      <CutawayBeat
        duration={87}
        header={[{ text: "Cahaya dibelokkan " }, { text: "90°\nmenyamping", accent: true }]}
        telemetry={{ value: "90", unit: "°", status: { label: "BELOK SIKU", tone: "red" }, subPill: { label: "HEMAT TEBAL", tone: "green" } }}
        cutaway={1}
        activePart="prism"
        scaleRange={[1.1, 1.16]}
        offsetXRange={[20, -10]}
        overlay={<ImpactStamp text="BELOK 90°!" x={540} y={1450} variant="blue" rotationDeg={-2} fontSize={54} />}
      />
    ),
  },
  { id: "07b-melaju-menyamping", durationInFrames: 86, render: () => <Scene7bFoldedFit /> },
  {
    id: "08a-lorong-menyamping",
    durationInFrames: 99,
    render: () => (
      <CutawayBeat
        duration={99}
        header={[{ text: "Di lorong menyamping,\n" }, { text: "lensa berjajar lega", accent: true }]}
        telemetry={{ value: "5", unit: "elemen", status: { label: "LORONG OPTIK", tone: "blue" } }}
        cutaway={1}
        activePart="lenses"
        scaleRange={[1.06, 1.15]}
        offsetXRange={[-10, -45]}
        overlay={<PartTag label="GRUP LENSA" arrow="right" x={260} y={620} variant="yellow" />}
      />
    ),
  },
  {
    id: "08b-lensa-120mm",
    durationInFrames: 98,
    render: () => (
      <CutawayBeat
        duration={98}
        header={[{ text: "Setara lensa panjang\n" }, { text: "120 milimeter", accent: true }]}
        telemetry={{
          value: (f) => String(Math.round(interpolate(f, [0, 75], [24, 120], { extrapolateRight: "clamp" }))),
          unit: "mm",
          status: { label: "TELEFOTO 5×", tone: "green" },
          subPill: { label: "120 MM EQ.", tone: "yellow" },
        }}
        cutaway={1}
        activePart="lenses"
        scaleRange={[1.1, 1.16]}
        offsetXRange={[-30, -55]}
      />
    ),
  },
  {
    id: "09a-vcm-kumparan",
    durationInFrames: 94,
    render: () => (
      <CutawayBeat
        duration={94}
        header={[{ text: "Kumparan tembaga & magnet\n" }, { text: "penggerak VCM", accent: true }]}
        telemetry={{ value: "VCM", unit: "motor", status: { label: "ELEKTROMAGNET", tone: "blue" }, subReadout: "VOICE COIL" }}
        cutaway={1}
        activePart="vcm"
        zoom={(f) => 0.35 + 0.3 * Math.sin(f * 0.08)}
        scaleRange={[1.12, 1.2]}
        offsetXRange={[-50, -80]}
        overlay={<PartTag label="MAGNET + KUMPARAN" arrow="right" x={220} y={620} variant="blue" />}
      />
    ),
  },
  {
    id: "09b-geser-rel-baja",
    durationInFrames: 93,
    render: () => (
      <CutawayBeat
        duration={93}
        header={[{ text: "Lensa geser presisi di atas\n" }, { text: "rel baja mikro", accent: true }]}
        telemetry={{
          value: (f) => (1.2 + 0.8 * Math.sin(f * 0.09)).toFixed(2).replace(".", ","),
          unit: "mm",
          status: { label: "AUTOFOKUS", tone: "yellow" },
          subReadout: "PRESISI MIKRON",
        }}
        cutaway={1}
        activePart="lenses"
        zoom={(f) => 0.5 + 0.45 * Math.sin(f * 0.11)}
        scaleRange={[1.16, 1.22]}
        offsetXRange={[-70, -90]}
        overlay={<ImpactStamp text="GESER FOKUS!" x={540} y={1450} variant="yellow" rotationDeg={2} fontSize={50} />}
      />
    ),
  },
  {
    id: "10-ois-prisma",
    durationInFrames: 144,
    render: () => (
      <CutawayBeat
        duration={144}
        header={[{ text: "Prisma ikut gerak mikro\n" }, { text: "meredam guncangan", accent: true }]}
        telemetry={{
          value: (f) => (Math.sin(f * 0.18) * 0.8).toFixed(1).replace(".", ","),
          unit: "°",
          status: { label: "OIS AKTIF", tone: "green" },
          subPill: { label: "ANTI BLUR", tone: "yellow" },
        }}
        cutaway={1}
        activePart="ois"
        ois={(f) => Math.sin(f * 0.22)}
        scaleRange={[1.12, 1.18]}
        offsetXRange={[55, 80]}
        overlay={<PartTag label="GIMBAL OIS" arrow="right" x={210} y={1360} variant="yellow" />}
      />
    ),
  },
  {
    id: "11a-sensor-cmos",
    durationInFrames: 89,
    render: () => (
      <CutawayBeat
        duration={89}
        header={[{ text: "Cahaya mendarat di\n" }, { text: "sensor CMOS tegak", accent: true }]}
        telemetry={{ value: "CMOS", unit: "sensor", status: { label: "UJUNG LORONG", tone: "green" } }}
        cutaway={1}
        activePart="sensor"
        scaleRange={[1.12, 1.2]}
        offsetXRange={[-125, -155]}
        overlay={<PartTag label="SENSOR CMOS TEGAK" arrow="left" x={640} y={640} variant="yellow" />}
      />
    ),
  },
  {
    id: "11b-foto-jernih",
    durationInFrames: 89,
    render: () => (
      <CutawayBeat
        duration={89}
        header={[{ text: "Diubah jadi " }, { text: "foto tajam\ndan jernih", accent: true }]}
        telemetry={{ value: "50", unit: "MP", status: { label: "TAJAM 5×", tone: "green" }, subPill: { label: "JERNIH ✓", tone: "green" } }}
        cutaway={1}
        activePart="sensor"
        scaleRange={[1.14, 1.06]}
        offsetXRange={[-130, -40]}
        overlay={<ImpactStamp text="TAJAM & JERNIH!" x={540} y={1450} variant="blue" rotationDeg={-2} fontSize={50} />}
      />
    ),
  },
  { id: "12a-rekap", durationInFrames: 76, render: () => <Scene12aRecap /> },
  {
    id: "12b-outro",
    durationInFrames: 76,
    render: () => (
      <CutawayBeat
        duration={76}
        header={[{ text: "Sekarang kamu tahu cara\n" }, { text: "kamera periskop HP", accent: true }]}
        telemetry={{ value: "5,0×", unit: "optik", status: { label: "TERBONGKAR", tone: "green" }, subReadout: "TIPIS 8,5 MM" }}
        cutaway={1}
        zoom={0.55}
        scaleRange={[1.04, 1.1]}
        offsetXRange={[-15, 0]}
      />
    ),
  },
];

export const KameraZoomHpExplainer: React.FC = () => {
  return (
    <VideoShell
      thumbnail={<ThumbnailScene />}
      scenes={SCENES}
      words={WORDS}
      voiceoverSrc="videos/kamera-zoom-hp-explainer/audio/audio_concat.wav"
      sfxCues={SFX_CUES}
    />
  );
};
