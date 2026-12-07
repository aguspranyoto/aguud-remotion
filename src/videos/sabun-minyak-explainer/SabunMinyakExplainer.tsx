import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/sabun-minyak-explainer/audio/vo/raw_whisper.json";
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
  InspectorCard,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  PartTag,
  StatusTone,
  TelemetryBar,
  TelemetrySparklineConfig,
} from "../../kits/explainer";
import {
  SabunActivePart,
  SabunMinyakCutaway2D,
} from "./assets/SabunMinyakCutaway2D";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const SABUN_MINYAK_EXPLAINER_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES);

const SFX_CUES: SfxCue[] = [
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 2.9, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 5.8, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 8.5, volume: 0.42 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/rf-ping.wav", atSec: 14.3, volume: 0.32 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 17.6, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 26.1, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/rf-ping.wav", atSec: 31.6, volume: 0.32 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/rf-ping.wav", atSec: 34.4, volume: 0.32 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav", atSec: 37.2, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 43.4, volume: 0.38 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 47.0, volume: 0.38 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 53.7, volume: 0.38 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 57.0, volume: 0.36 },
];

// Centers 2D cutaway strictly inside portrait safe zone (y = 440..1520, above CaptionBar)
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
            { text: "Kenapa sabun bisa\n" },
            { text: "ngilangin minyak?", accent: true },
          ]}
        />
        <TelemetryBar
          value="5,0"
          unit="nm"
          status={{ label: "MISEL SURFAKTAN", tone: "blue" }}
          subPill={{ label: "AIR DOANG GAGAL", tone: "red" }}
        />
      </KitabedahHud>
    }
  >
    <StageViewport scale={0.98} offsetX={0} offsetY={25}>
      <SabunMinyakCutaway2D
        cutawayProgress={1}
        surfactantProgress={1}
        liftProgress={0.45}
        rinseProgress={0}
        flowPhase={0.3}
        activePart="none"
      />
    </StageViewport>
    <PartTag label="KEPALA HIDROFILIK" x={190} y={535} variant="blue" arrow="right" instant />
    <PartTag label="EKOR HIDROFOBIK" x={810} y={535} variant="yellow" arrow="left" instant />
  </KitabedahStage>
);

// --- Reusable Animated Cutaway Beat ---
interface SabunBeatProps {
  duration: number;
  header: Array<{ text: string; accent?: boolean }>;
  telemetry: {
    value: string | ((frame: number) => string);
    unit: string;
    status: { label: string; tone: StatusTone };
    subReadout?: string;
    subPill?: { label: string; tone: StatusTone };
    sparkline?: TelemetrySparklineConfig;
  };
  cutaway?: number | ((frame: number) => number);
  surfactant?: number | ((frame: number) => number);
  lift?: number | ((frame: number) => number);
  rinse?: number | ((frame: number) => number);
  activePart?: SabunActivePart;
  mode?: "assembly" | "molecule";
  scaleRange?: [number, number];
  offsetXRange?: [number, number];
  offsetY?: number;
  shakePx?: number;
  overlay?: React.ReactNode;
}

const SabunBeat: React.FC<SabunBeatProps> = ({
  duration,
  header,
  telemetry,
  cutaway = 1,
  surfactant = 1,
  lift = 0,
  rinse = 0,
  activePart = "none",
  mode = "assembly",
  scaleRange = [0.92, 0.98],
  offsetXRange = [-6, 6],
  offsetY = 25,
  shakePx = 0,
  overlay,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duration], scaleRange, { extrapolateRight: "clamp" });
  const offsetX = interpolate(frame, [0, duration], offsetXRange, { extrapolateRight: "clamp" });
  const val = typeof telemetry.value === "function" ? telemetry.value(frame) : telemetry.value;
  const cut = typeof cutaway === "function" ? cutaway(frame) : cutaway;
  const surf = typeof surfactant === "function" ? surfactant(frame) : surfactant;
  const lft = typeof lift === "function" ? lift(frame) : lift;
  const rns = typeof rinse === "function" ? rinse(frame) : rinse;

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
            sparkline={telemetry.sparkline}
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetX={offsetX} offsetY={offsetY}>
        <SabunMinyakCutaway2D
          cutawayProgress={cut}
          surfactantProgress={surf}
          liftProgress={lft}
          rinseProgress={rns}
          flowPhase={(frame / 22) % 1}
          activePart={activePart}
          mode={mode}
        />
      </StageViewport>
      {overlay}
    </KitabedahStage>
  );
};

// Build exact 21 scenes synced 1:1 with durations.json (every scene <= 134 frames < 150 limit)
const SCENE_DURATIONS = {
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

const USED_FRAMES =
  1 + Object.values(SCENE_DURATIONS).reduce((acc, n) => acc + n, 0);
const S12B_FRAMES = Math.max(45, SABUN_MINYAK_EXPLAINER_TOTAL_FRAMES - USED_FRAMES);

export const SabunMinyakExplainer: React.FC = () => {
  const scenes: VideoSceneSpec[] = [
    // Line 1a: Piring berminyak dibilas air berkali-kali tetap licin
    {
      id: "s01a-hook-licin",
      durationInFrames: SCENE_DURATIONS.s01a,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s01a}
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
          cutaway={0}
          surfactant={0}
          lift={0}
          activePart="oil"
          overlay={
            <>
              <PartTag label="MINYAK MEMBANDEL" x={540} y={535} variant="red" arrow="none" />
              <ImpactStamp text="TETAP LICIN!" x={540} y={1450} variant="red" rotationDeg={-3} fontSize={54} />
            </>
          }
        />
      ),
    },
    // Line 1b: tapi kena sedikit sabun langsung keset bersih?
    {
      id: "s01b-hook-sabun",
      durationInFrames: SCENE_DURATIONS.s01b,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s01b}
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
          cutaway={1}
          surfactant={(f) => interpolate(f, [0, 45], [0.2, 1], { extrapolateRight: "clamp" })}
          lift={(f) => interpolate(f, [25, 80], [0, 0.85], { extrapolateRight: "clamp" })}
          activePart="micelle"
          overlay={
            <ImpactStamp text="KESET BERSIH!" x={540} y={1450} variant="blue" rotationDeg={2} fontSize={54} />
          }
        />
      ),
    },
    // Line 2: Kenapa air doang nggak mempan ngangkat minyak?
    {
      id: "s02-kenapa-air",
      durationInFrames: SCENE_DURATIONS.s02,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s02}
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
          cutaway={0}
          surfactant={0}
          lift={0}
          activePart="water"
          overlay={
            <>
              <PartTag label="ALIRAN AIR (H₂O)" x={265} y={530} variant="blue" arrow="none" />
              <PartTag label="TETES MINYAK" x={765} y={530} variant="dark" arrow="none" />
            </>
          }
        />
      ),
    },
    // Line 3: Kita bongkar.
    {
      id: "s03-kita-bongkar",
      durationInFrames: SCENE_DURATIONS.s03,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s03}
          header={[
            { text: "Kita " },
            { text: "bongkar!", accent: true },
          ]}
          telemetry={{
            value: "5,0",
            unit: "nm",
            status: { label: "ZOOM MOLEKUL", tone: "amber" },
          }}
          cutaway={(f) => interpolate(f, [0, 34], [0.01, 1], { extrapolateRight: "clamp" })}
          surfactant={1}
          lift={0.2}
          scaleRange={[0.92, 1.03]}
          shakePx={4}
          overlay={
            <ImpactStamp text="BONGKAR!" x={540} y={1445} variant="yellow" rotationDeg={-4} fontSize={64} />
          }
        />
      ),
    },
    // Line 4: Masalahnya, molekul air dan minyak itu beda sifat secara kimia.
    {
      id: "s04-beda-sifat",
      durationInFrames: SCENE_DURATIONS.s04,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s04}
          header={[
            { text: "Molekul air & minyak\n" },
            { text: "beda sifat kimia", accent: true },
          ]}
          telemetry={{
            value: "2",
            unit: "sifat",
            status: { label: "POLAR VS NONPOLAR", tone: "amber" },
          }}
          cutaway={1}
          surfactant={0}
          lift={0}
          activePart="water"
          offsetY={165}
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
    // Line 5a: Air bersifat polar yang saling tarik-menarik kuat
    {
      id: "s05a-air-polar",
      durationInFrames: SCENE_DURATIONS.s05a,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s05a}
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
          cutaway={1}
          surfactant={0}
          lift={0}
          activePart="water"
          overlay={
            <>
              <PartTag label="KUTUB POLAR H₂O" x={300} y={535} variant="blue" arrow="none" />
              <PartTag label="TARIK SESAMA AIR" x={760} y={535} variant="blue" arrow="none" />
            </>
          }
        />
      ),
    },
    // Line 5b: sementara minyak bersifat nonpolar sehingga keduanya langsung saling menolak.
    {
      id: "s05b-minyak-nonpolar",
      durationInFrames: SCENE_DURATIONS.s05b,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s05b}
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
          cutaway={1}
          surfactant={0}
          lift={0}
          activePart="oil"
          shakePx={3}
          overlay={
            <>
              <PartTag label="MINYAK NONPOLAR" x={540} y={535} variant="red" arrow="none" />
              <ImpactStamp text="SALING TOLAK!" x={540} y={1450} variant="red" rotationDeg={-3} fontSize={56} />
            </>
          }
        />
      ),
    },
    // Line 6a: Akibatnya, air cuma meluncur lewat di atas lapisan minyak
    {
      id: "s06a-air-meluncur",
      durationInFrames: SCENE_DURATIONS.s06a,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s06a}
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
          cutaway={1}
          surfactant={0}
          lift={0}
          activePart="water"
          overlay={
            <PartTag label="AIR LEWAT BEGITU SAJA" x={540} y={540} variant="blue" arrow="right" />
          }
        />
      ),
    },
    // Line 6b: tanpa bisa menariknya sedikit pun.
    {
      id: "s06b-gagal-tarik",
      durationInFrames: SCENE_DURATIONS.s06b,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s06b}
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
          cutaway={1}
          surfactant={0}
          lift={0}
          activePart="oil"
          overlay={
            <ImpactStamp text="NGGAK BERGERAK!" x={540} y={1450} variant="red" rotationDeg={2} fontSize={52} />
          }
        />
      ),
    },
    // Line 7a: Nah, di sinilah molekul sabun yang disebut surfaktan
    {
      id: "s07a-surfaktan-masuk",
      durationInFrames: SCENE_DURATIONS.s07a,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s07a}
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
          cutaway={1}
          surfactant={(f) => interpolate(f, [0, 70], [0.05, 0.8], { extrapolateRight: "clamp" })}
          lift={0}
          activePart="head"
          overlay={
            <PartTag label="MOLEKUL SURFAKTAN" x={540} y={530} variant="yellow" arrow="none" />
          }
        />
      ),
    },
    // Line 7b: turun tangan sebagai jembatan bermuka dua.
    {
      id: "s07b-jembatan-dua",
      durationInFrames: SCENE_DURATIONS.s07b,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s07b}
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
          mode="molecule"
          activePart="none"
          scaleRange={[0.95, 1.01]}
          offsetY={65}
          overlay={
            <>
              <PartTag label="ZONA AIR (POLAR)" x={245} y={540} variant="blue" arrow="none" />
              <PartTag label="ZONA MINYAK (NONPOLAR)" x={775} y={540} variant="dark" arrow="none" />
            </>
          }
        />
      ),
    },
    // Line 8a: Satu molekul sabun punya kepala hidrofilik yang suka air,
    {
      id: "s08a-kepala-hidrofilik",
      durationInFrames: SCENE_DURATIONS.s08a,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s08a}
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
          mode="molecule"
          activePart="head"
          scaleRange={[0.98, 1.05]}
          offsetXRange={[30, 50]}
          offsetY={65}
          overlay={
            <>
              <PartTag label="KEPALA HIDROFILIK" x={350} y={545} variant="yellow" arrow="none" />
              <ImpactStamp text="SUKA AIR!" x={540} y={1445} variant="blue" rotationDeg={-3} fontSize={56} />
            </>
          }
        />
      ),
    },
    // Line 8b: dan ekor hidrofobik yang justru suka minyak.
    {
      id: "s08b-ekor-hidrofobik",
      durationInFrames: SCENE_DURATIONS.s08b,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s08b}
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
          mode="molecule"
          activePart="tail"
          scaleRange={[0.98, 1.05]}
          offsetXRange={[-30, -50]}
          offsetY={65}
          overlay={
            <>
              <PartTag label="EKOR HIDROFOBIK" x={660} y={545} variant="yellow" arrow="none" />
              <ImpactStamp text="SUKA MINYAK!" x={540} y={1445} variant="yellow" rotationDeg={3} fontSize={56} />
            </>
          }
        />
      ),
    },
    // Line 9a: Begitu sabun menyentuh piring, tegangan permukaan air langsung turun lebih dari separuh
    {
      id: "s09a-tegangan-turun",
      durationInFrames: SCENE_DURATIONS.s09a,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s09a}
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
          cutaway={1}
          surfactant={(f) => interpolate(f, [0, 75], [0.45, 0.95], { extrapolateRight: "clamp" })}
          lift={0}
          activePart="water"
          overlay={
            <PartTag label="72,8 → 30,0 mN/m" x={540} y={530} variant="yellow" arrow="none" />
          }
        />
      ),
    },
    // Line 9b: sehingga air mudah menyusup.
    {
      id: "s09b-air-menyusup",
      durationInFrames: SCENE_DURATIONS.s09b,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s09b}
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
          cutaway={1}
          surfactant={1}
          lift={(f) => interpolate(f, [0, 85], [0, 0.18], { extrapolateRight: "clamp" })}
          activePart="tail"
          overlay={
            <PartTag label="MENYELIP KE CELAH PIRING" x={540} y={535} variant="blue" arrow="none" />
          }
        />
      ),
    },
    // Line 10a: Puluhan ekor sabun langsung menancap ke minyak
    {
      id: "s10a-ekor-menancap",
      durationInFrames: SCENE_DURATIONS.s10a,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s10a}
          header={[
            { text: "Puluhan ekor sabun\n" },
            { text: "menancap ke minyak", accent: true },
          ]}
          telemetry={{
            value: (f) => Math.round(interpolate(f, [0, 90], [20, 80], { extrapolateRight: "clamp" })).toString(),
            unit: "molekul",
            status: { label: "MENGIKAT MINYAK", tone: "yellow" },
          }}
          cutaway={1}
          surfactant={1}
          lift={0.22}
          activePart="tail"
          scaleRange={[0.96, 1.04]}
          shakePx={3}
          overlay={
            <>
              <PartTag label="EKOR MENANCAP KE INTI" x={540} y={530} variant="yellow" arrow="none" />
              <ImpactStamp text="GIGIT MINYAK!" x={540} y={1450} variant="yellow" rotationDeg={-3} fontSize={56} />
            </>
          }
        />
      ),
    },
    // Line 10b: dan membungkusnya jadi bola mikroskopis bernama misel berdiameter sekitar lima nanometer.
    {
      id: "s10b-bola-misel",
      durationInFrames: SCENE_DURATIONS.s10b,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s10b}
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
          cutaway={1}
          surfactant={1}
          lift={(f) => interpolate(f, [0, 95], [0.22, 0.55], { extrapolateRight: "clamp" })}
          activePart="micelle"
          overlay={
            <>
              <PartTag label="INTI MINYAK TERKUNCI" x={265} y={530} variant="dark" arrow="none" />
              <PartTag label="KULIT LUAR SUKA AIR" x={785} y={530} variant="blue" arrow="none" />
            </>
          }
        />
      ),
    },
    // Line 11a: Karena semua kepala yang menghadap keluar itu suka air,
    {
      id: "s11a-kepala-luar",
      durationInFrames: SCENE_DURATIONS.s11a,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s11a}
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
          cutaway={1}
          surfactant={1}
          lift={(f) => interpolate(f, [0, 90], [0.55, 0.82], { extrapolateRight: "clamp" })}
          activePart="head"
          overlay={
            <PartTag label="H₂O MENARIK KEPALA HIDROFILIK" x={540} y={530} variant="blue" arrow="none" />
          }
        />
      ),
    },
    // Line 11b: aliran air bilasan langsung menarik seluruh bola minyak hanyut dari piring.
    {
      id: "s11b-hanyut-piring",
      durationInFrames: SCENE_DURATIONS.s11b,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s11b}
          header={[
            { text: "Air bilasan langsung\n" },
            { text: "menghanyutkan minyak!", accent: true },
          ]}
          telemetry={{
            value: (f) => Math.round(interpolate(f, [0, 85], [35, 100], { extrapolateRight: "clamp" })).toString(),
            unit: "%",
            status: { label: "BERSIH KESET", tone: "green" },
          }}
          cutaway={1}
          surfactant={1}
          lift={0.92}
          rinse={(f) => interpolate(f, [0, 90], [0, 0.85], { extrapolateRight: "clamp" })}
          activePart="rinse"
          overlay={
            <ImpactStamp text="HANYUT BERSIH!" x={540} y={1450} variant="blue" rotationDeg={-2} fontSize={56} />
          }
        />
      ),
    },
    // Line 12a: Selamat! Kamu sudah tahu kenapa sabun bisa ngilangin minyak
    {
      id: "s12a-outro-recap",
      durationInFrames: SCENE_DURATIONS.s12a,
      render: () => (
        <SabunBeat
          duration={SCENE_DURATIONS.s12a}
          header={[
            { text: "Rahasia sabun\n" },
            { text: "mengangkat minyak", accent: true },
          ]}
          telemetry={{
            value: "3",
            unit: "langkah",
            status: { label: "RINGKASAN", tone: "green" },
          }}
          cutaway={1}
          surfactant={1}
          lift={0.75}
          rinse={0}
          activePart="micelle"
          offsetY={160}
          scaleRange={[0.82, 0.85]}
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
    // Line 12b: padahal air doang nggak bisa.
    {
      id: "s12b-outro-close",
      durationInFrames: S12B_FRAMES,
      render: () => (
        <SabunBeat
          duration={S12B_FRAMES}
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
          cutaway={1}
          surfactant={1}
          lift={0.85}
          rinse={0.15}
          activePart="micelle"
          overlay={
            <ImpactStamp text="PAHAM KIMIA!" x={540} y={1450} variant="yellow" rotationDeg={-2} fontSize={56} />
          }
        />
      ),
    },
  ];

  return (
    <VideoShell
      thumbnail={<ThumbnailScene />}
      scenes={scenes}
      words={WORDS}
      voiceoverSrc="videos/sabun-minyak-explainer/audio/audio_concat.wav"
      sfxCues={SFX_CUES}
    />
  );
};
