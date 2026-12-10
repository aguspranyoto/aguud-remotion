import React from "react";
import { useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/lubang-kompos-explainer/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import { parseWhisperLines, RawWhisperLine, totalFramesFromWhisper } from "../../core/whisper";
import {
  CompactChecklistCard,
  ImpactStamp,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  PartTag,
  TelemetryBar,
} from "../../kits/explainer";
import { ANCHOR, camTransform, cameraAt, L, Rain, stateAt, toScreen, World } from "./LubangKomposWorld";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const LUBANG_KOMPOS_EXPLAINER_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES);

const FPS = 30;
type Tone = "red" | "blue" | "green" | "yellow" | "amber";
type Seg = { text: string; accent?: boolean };
type Tag = { label: string; at: [number, number]; variant?: "dark" | "blue" | "yellow" | "red"; arrow?: "left" | "right" | "none"; dx?: number; dy?: number; delay?: number };

type BeatDef = {
  /** scene start in seconds (global VO time) */
  from: number;
  to: number;
  header: Seg[];
  value: (t: number) => string;
  unit: string;
  status: { label: string; tone: Tone };
  tags?: Tag[];
  stamp?: { text: string; variant?: "yellow" | "red" | "blue"; y?: number; rot?: number };
  overlays?: (t: number) => React.ReactNode;
};

const Beat: React.FC<{ def: BeatDef; startFrame: number }> = ({ def, startFrame }) => {
  const frame = useCurrentFrame();
  const t = (startFrame + frame) / FPS;
  const st = stateAt(t);
  const cam = cameraAt(t);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader segments={def.header} />
          <TelemetryBar value={def.value(t)} unit={def.unit} status={def.status} />
        </KitabedahHud>
      }
    >
      <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: camTransform(cam) }}>
        <World s={st} />
      </div>
      <Rain t={t} vis={st.rain} />
      {def.tags?.map((tg, i) => {
        const [x, y] = toScreen(cam, tg.at);
        return (
          <PartTag
            key={i}
            label={tg.label}
            x={x + (tg.dx ?? 0)}
            y={y + (tg.dy ?? 0)}
            variant={tg.variant ?? "dark"}
            arrow={tg.arrow ?? "right"}
            delayFrames={tg.delay ?? 10 + i * 8}
          />
        );
      })}
      {def.overlays ? def.overlays(t) : null}
      {def.stamp ? (
        <ImpactStamp
          text={def.stamp.text}
          x={540}
          y={def.stamp.y ?? 520}
          variant={def.stamp.variant ?? "yellow"}
          rotationDeg={def.stamp.rot ?? -4}
          fontSize={64}
          delayFrames={12}
        />
      ) : null}
    </KitabedahStage>
  );
};

const fmt = (n: number) => String(Math.round(n));

const BEATS: BeatDef[] = [
  {
    from: L[0], to: 3.8,
    header: [{ text: "Gali lubang di halaman,\n" }, { text: "bahannya cuma sekop", accent: true }],
    value: (t) => fmt(Math.min(1, t / 3.4) * 80), unit: "cm dalam",
    status: { label: "MENGGALI", tone: "yellow" },
    tags: [{ label: "TANAH GALIAN", at: ANCHOR.pitCut(0.4, -0.3), variant: "dark", arrow: "right", dx: -150, dy: -40 }],
  },
  {
    from: 3.8, to: L[1],
    header: [{ text: "Buang sisa dapur,\n" }, { text: "udah jadi lubang kompos", accent: true }],
    value: (t) => fmt(Math.min(1, (t - 3.8) / 2.8) * 3), unit: "kg sisa",
    status: { label: "MULAI", tone: "green" },
    tags: [{ label: "KULIT BUAH + SAYUR", at: ANCHOR.pitCut(-3.4, 0.5), variant: "yellow", arrow: "left", dx: 190 }],
  },
  {
    from: L[1], to: L[2],
    header: [{ text: "Musim hujan,\n" }, { text: "lubang kebanjiran & bau", accent: true }],
    value: (t) => (t > L[1] + 1 ? "BANJIR" : "HUJAN"), unit: "",
    status: { label: "MASALAH", tone: "red" },
    stamp: { text: "BECEK & BAU!", variant: "red", y: 560 },
    tags: [{ label: "AIR GENANG", at: ANCHOR.pitCut(-2.6, 0.5), variant: "blue", arrow: "left", dx: 170 }],
  },
  {
    from: L[2], to: L[3],
    header: [{ text: "Lapisan dasar:\n" }, { text: "kerikil, lalu tanah", accent: true }],
    value: (t) => fmt(Math.min(1, (t - L[2]) / 3.5) * 10), unit: "cm tebal",
    status: { label: "DRAINASE", tone: "blue" },
    tags: [
      { label: "KERIKIL", at: ANCHOR.pitCut(-3.95, 0.5), variant: "dark", arrow: "left", dx: 150 },
      { label: "TANAH", at: ANCHOR.pitCut(-3.5, 0.5), variant: "dark", arrow: "left", dx: 150, dy: -10 },
    ],
  },
  {
    from: L[3], to: L[3] + 3.84,
    header: [{ text: "Timbun berlapis:\n" }, { text: "hijau dulu", accent: true }],
    value: (t) => (t > L[3] + 1.75 ? "2" : "1"), unit: "lapis",
    status: { label: "SELANG-SELING", tone: "green" },
    tags: [{ label: "HIJAU = SISA SAYUR", at: ANCHOR.pitCut(-2.8, 0.5), variant: "dark", arrow: "left", dx: 210 }],
  },
  {
    from: L[3] + 3.84, to: L[4],
    header: [{ text: "Lalu coklat,\n" }, { text: "biar bakteri seimbang", accent: true }],
    value: (t) => (t > L[3] + 5.25 ? "4" : "3"), unit: "lapis",
    status: { label: "SEIMBANG", tone: "green" },
    tags: [{ label: "COKLAT = DAUN KERING", at: ANCHOR.pitCut(-2.2, 0.5), variant: "yellow", arrow: "left", dx: 230 }],
  },
  {
    from: L[4], to: L[5],
    header: [{ text: "Hangat & lembab,\n" }, { text: "bakteri mulai makan", accent: true }],
    value: (t) => fmt(26 + Math.min(1, (t - L[4]) / 3) * 8), unit: "°C",
    status: { label: "AKTIF", tone: "green" },
    tags: [{ label: "BAKTERI", at: ANCHOR.pitCut(-2.0, 0.35), variant: "yellow", arrow: "left", dx: 190 }],
  },
  {
    from: L[5], to: L[6],
    header: [{ text: "Namanya komposting:\n" }, { text: "busuk jadi tanah subur", accent: true }],
    value: (t) => fmt(Math.min(1, (t - L[5]) / 4.2) * 100), unit: "% matang",
    status: { label: "KOMPOS", tone: "green" },
    stamp: { text: "TANAH HITAM!", variant: "yellow", y: 560 },
    tags: [{ label: "KOMPOS MATANG", at: ANCHOR.pitCut(-2.6, 0.5), variant: "dark", arrow: "left", dx: 210 }],
  },
  {
    from: L[6], to: L[7],
    header: [{ text: "Tiap buka lubang,\n" }, { text: "bau & lalat keluar", accent: true }],
    value: () => "BAU", unit: "",
    status: { label: "MASALAH", tone: "red" },
    tags: [{ label: "LUBANG TERBUKA", at: ANCHOR.pitCut(0.2, 0.5), variant: "red", arrow: "left", dx: 200, dy: -20 }],
  },
  {
    from: L[7], to: L[8],
    header: [{ text: "Tutup rapat,\n" }, { text: "udara cukup, bau terkunci", accent: true }],
    value: (t) => (t > L[7] + 1.7 ? "TUTUP" : "..."), unit: "",
    status: { label: "SOLUSI", tone: "blue" },
    stamp: { text: "BAU TERKUNCI!", variant: "blue", y: 560 },
    tags: [{ label: "TUTUP + LUBANG UDARA", at: ANCHOR.lid, variant: "blue", arrow: "left", dx: 260, dy: -40, delay: 30 }],
  },
  {
    from: L[8], to: L[9],
    header: [{ text: "Terlalu basah,\n" }, { text: "prosesnya jadi lambat", accent: true }],
    value: (t) => fmt(20 + Math.min(1, (t - L[8]) / 2.5) * 60), unit: "% air",
    status: { label: "LAMBAT", tone: "amber" },
    tags: [{ label: "AIR MENUMPUK", at: ANCHOR.pitCut(-3.2, 0.5), variant: "blue", arrow: "left", dx: 180 }],
  },
  {
    from: L[9], to: L[10],
    header: [{ text: "Saluran air\n" }, { text: "di sisi bawah lubang", accent: true }],
    value: (t) => fmt(Math.min(1, (t - L[9]) / 3.5) * 100), unit: "% terbuang",
    status: { label: "SOLUSI", tone: "blue" },
    tags: [{ label: "PIPA DRAIN", at: ANCHOR.pipe, variant: "blue", arrow: "right", dx: -170, dy: -90 }],
  },
  {
    from: L[10], to: L[11],
    header: [{ text: "Ampas cair\n" }, { text: "jadi pupuk cair", accent: true }],
    value: (t) => (Math.min(1, (t - L[9] - 2.4) / 4.5) * 5).toFixed(1), unit: "liter",
    status: { label: "BONUS", tone: "green" },
    stamp: { text: "PUPUK CAIR!", variant: "blue", y: 560 },
    tags: [{ label: "TAMPUNGAN", at: ANCHOR.tank, variant: "yellow", arrow: "right", dx: -170, dy: -60 }],
  },
  {
    from: L[11], to: L[12],
    header: [{ text: "Tapi ingat,\n" }, { text: "jangan masukin ini", accent: true }],
    value: () => "3", unit: "dilarang",
    status: { label: "PERINGATAN", tone: "red" },
    overlays: () => (
      <CompactChecklistCard title="JANGAN MASUK LUBANG" items={["✕ Daging", "✕ Tulang", "✕ Minyak"]} x={290} y={470} delayFrames={6} staggerFrames={16} />
    ),
  },
  {
    from: L[12], to: L[13],
    header: [{ text: "Sisa makanan hari ini,\n" }, { text: "pupuk tomat minggu depan", accent: true }],
    value: (t) => fmt(Math.min(1, (t - L[12]) / 3.6) * 7), unit: "hari",
    status: { label: "VERDICT", tone: "green" },
    stamp: { text: "SUBUR!", variant: "yellow", y: 560 },
    tags: [{ label: "KEBUN TOMAT", at: ANCHOR.bed, variant: "dark", arrow: "right", dx: -200, dy: -150 }],
  },
  {
    from: L[13], to: 99,
    header: [{ text: "Selamat!\n" }, { text: "Kamu udah punya lubang kompos", accent: true }],
    value: () => "100", unit: "%",
    status: { label: "SELESAI", tone: "green" },
    stamp: { text: "SELAMAT!", variant: "yellow", y: 560 },
  },
];

const ThumbnailScene: React.FC = () => {
  const t = 72;
  const st = stateAt(t);
  const cam = cameraAt(t);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader segments={[{ text: "Cara bikin\n" }, { text: "lubang kompos sendiri", accent: true }]} />
          <TelemetryBar value="100" unit="% jadi" status={{ label: "SIAP", tone: "green" }} />
        </KitabedahHud>
      }
    >
      <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: camTransform(cam) }}>
        <World s={st} />
      </div>
      {[
        { label: "TUTUP RAPAT", at: ANCHOR.lid, v: "blue" as const, dx: 270, dy: -60 },
        { label: "KOMPOS", at: ANCHOR.pitCut(-2.3, 0.5), v: "yellow" as const, dx: 230, dy: 0 },
        { label: "PIPA DRAIN", at: ANCHOR.pipe, v: "blue" as const, dx: -190, dy: -90 },
      ].map((tg) => {
        const [x, y] = toScreen(cam, tg.at);
        return <PartTag key={tg.label} label={tg.label} x={x + tg.dx} y={y + tg.dy} variant={tg.v} arrow="left" instant />;
      })}
    </KitabedahStage>
  );
};

// Scenes: one per beat, boundaries snapped to frames; last extends to the end of the VO tail.
const frameOf = (sec: number) => Math.round(sec * FPS);
const lastFrame = LUBANG_KOMPOS_EXPLAINER_TOTAL_FRAMES - 1;
const scenes: VideoSceneSpec[] = BEATS.map((def, i) => {
  const a = frameOf(def.from);
  const b = def.to >= 99 ? lastFrame : frameOf(def.to);
  return {
    id: `beat-${i + 1}`,
    durationInFrames: b - a,
    render: () => <Beat def={def} startFrame={a} />,
  };
});

const SFX_DIR = "videos/kamera-zoom-hp-explainer-3d/audio/sfx";
const SFX_CUES: SfxCue[] = [
  { src: `${SFX_DIR}/whoosh-open.wav`, atSec: 0.6, volume: 0.3 },
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: L[1] + 0.8, volume: 0.35 },
  { src: `${SFX_DIR}/rf-ping.wav`, atSec: L[2] + 0.3, volume: 0.3 },
  { src: `${SFX_DIR}/rf-ping.wav`, atSec: L[3] + 0.2, volume: 0.28 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: L[5] + 3.5, volume: 0.32 },
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: L[6] + 0.5, volume: 0.33 },
  { src: `${SFX_DIR}/whoosh-open.wav`, atSec: L[7] + 0.3, volume: 0.34 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: L[7] + 1.7, volume: 0.34 },
  { src: `${SFX_DIR}/clock-tick.wav`, atSec: L[8] + 0.5, volume: 0.3 },
  { src: `${SFX_DIR}/rf-ping.wav`, atSec: L[9] + 0.3, volume: 0.3 },
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: L[11] + 0.4, volume: 0.35 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: L[13] + 0.2, volume: 0.36 },
];

export const LubangKomposExplainer: React.FC = () => (
  <VideoShell
    thumbnail={<ThumbnailScene />}
    scenes={scenes}
    words={WORDS}
    voiceoverSrc="videos/lubang-kompos-explainer/audio/audio_concat.wav"
    sfxCues={SFX_CUES}
  />
);

