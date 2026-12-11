import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import rawWhisper from "../../../public/videos/septic-tank-explainer/audio/vo/raw_whisper.json";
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
  StatusTone,
  TelemetryBar,
} from "../../kits/explainer";
import { ANCHOR, camTransform, cameraAt, L, stateAt, toScreen, World } from "./SepticTankWorld";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const SEPTIC_TANK_EXPLAINER_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES);

const FPS = 30;
const SFX_DIR = "videos/kamera-zoom-hp-explainer-3d/audio/sfx";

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

type Seg = { text: string; accent?: boolean };
type Tag = {
  label: string;
  at: [number, number];
  variant?: "dark" | "blue" | "yellow" | "red";
  arrow?: "left" | "right" | "none";
  dx?: number;
  dy?: number;
  delay?: number;
};

type BeatDef = {
  id: string;
  from: number;
  to: number;
  header: Seg[];
  value: (t: number) => string;
  unit: string;
  status: { label: string; tone: StatusTone };
  tags?: Tag[];
  stamp?: { text: string; variant?: "yellow" | "red" | "blue"; y?: number; rot?: number };
  shake?: boolean;
  overlays?: (t: number) => React.ReactNode;
};

const fmt = (n: number) => String(Math.round(n));

const Beat: React.FC<{ def: BeatDef; startFrame: number }> = ({ def, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (startFrame + frame) / fps;
  const st = stateAt(t);
  const cam = cameraAt(t);
  const shakePx = def.shake && frame >= 10 && frame <= 24 ? Math.sin(frame * 2.4) * 5 : 0;

  return (
    <KitabedahStage
      shakePx={shakePx}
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

      {def.tags?.map((tg, i) => {
        const [x, y] = toScreen(cam, tg.at);
        const clampedX = Math.max(150, Math.min(930, x + (tg.dx ?? 0)));
        const clampedY = Math.max(460, Math.min(1490, y + (tg.dy ?? 0)));
        return (
          <PartTag
            key={i}
            label={tg.label}
            x={clampedX}
            y={clampedY}
            variant={tg.variant ?? "dark"}
            arrow={tg.arrow ?? "right"}
            delayFrames={tg.delay ?? 10 + i * 8}
          />
        );
      })}

      {def.overlays ? def.overlays(t) : null}

      {def.stamp ? (
        <Interactive.Div
          name={`Stamp-${def.id}`}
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

const Thumbnail2D: React.FC = () => {
  const st = stateAt(L[13] + 2.5);
  const cam = { s: 0.86, fx: 220, fy: 880 };
  const [mhX, mhY] = toScreen(cam, ANCHOR.manholes);
  const [skX, skY] = toScreen(cam, ANCHOR.soakaway);
  return (
    <KitabedahStage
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
      <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: camTransform(cam) }}>
        <World s={st} />
      </div>
      <PartTag label="2 RUANG SEKAT" x={Math.min(880, mhX + 120)} y={Math.max(480, mhY - 120)} variant="dark" arrow="left" instant />
      <PartTag label="BIDANG RESAPAN" x={Math.min(890, skX + 40)} y={Math.min(1440, skY + 130)} variant="blue" arrow="none" instant />
    </KitabedahStage>
  );
};

const LAST_END = WHISPER_LINES[WHISPER_LINES.length - 1].globalEnd + 0.25;

// 19 beats — every single scene is strictly <= 210 frames (7 s)
const BEATS: BeatDef[] = [
  {
    id: "s01a-dig",
    from: L[0],
    to: 3.44,
    header: [{ text: "Gali lubang di halaman,\n" }, { text: "buat pembuangan awal", accent: true }],
    value: (t) => fmt(Math.min(1, t / 3.0) * 160),
    unit: "cm dalam",
    status: { label: "MENGGALI", tone: "yellow" },
    tags: [{ label: "LUBANG TANAH", at: ANCHOR.chamber1, variant: "dark", arrow: "right", dx: -170, dy: -40 }],
  },
  {
    id: "s01b-rawpipe",
    from: 3.44,
    to: L[1],
    header: [{ text: "Alirkan pipa kloset\n" }, { text: "langsung ke lubang", accent: true }],
    value: () => "110",
    unit: "mm pipa",
    status: { label: "SEDERHANA", tone: "blue" },
    tags: [{ label: "PIPA KLOSET", at: ANCHOR.housePipe, variant: "blue", arrow: "right", dx: -150, dy: -60 }],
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
    stamp: { text: "CEMARI SUMUR!", variant: "red", y: 510 },
    tags: [{ label: "SUMUR TERCEMAR", at: ANCHOR.well, variant: "red", arrow: "left", dx: 180, dy: -20 }],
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
      { label: "MIN. 10 METER", at: ANCHOR.wellDistMid, variant: "yellow", arrow: "none", dy: -60 },
      { label: "BETON KEDAP", at: ANCHOR.chamber1, variant: "dark", arrow: "left", dx: 200, dy: 70 },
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
      { label: "RUANG 1 (2/3)", at: ANCHOR.chamber1, variant: "dark", arrow: "none", dy: -160 },
      { label: "RUANG 2 (1/3)", at: ANCHOR.chamber2, variant: "blue", arrow: "none", dx: 40, dy: -130 },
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
    tags: [{ label: "BAKTERI ANAEROB", at: ANCHOR.chamber1, variant: "yellow", arrow: "none", dy: -170 }],
  },
  {
    id: "s05b-sludge",
    from: 28.0,
    to: L[5],
    header: [{ text: "Kotoran padat terurai,\n" }, { text: "mengendap jadi lumpur", accent: true }],
    value: (t) => fmt(Math.min(1, (t - 28.0) / 3.2) * 70),
    unit: "% terurai",
    status: { label: "MENGENDAP", tone: "green" },
    tags: [{ label: "LUMPUR DASAR", at: ANCHOR.chamber1, variant: "dark", arrow: "none", dy: 165 }],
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
    tags: [{ label: "PIPA T MASUK", at: ANCHOR.inletTee, variant: "yellow", arrow: "left", dx: 180, dy: -60 }],
  },
  {
    id: "s08-methane",
    from: L[7],
    to: L[8],
    header: [{ text: "Bakteri hasilkan gas metana,\n" }, { text: "tekanan tangki naik", accent: true }],
    value: (t) => fmt(101 + Math.min(1, (t - L[7]) / 4.2) * 24),
    unit: "kPa gas",
    status: { label: "TEKANAN NAIK", tone: "red" },
    tags: [{ label: "GAS METANA (CH4)", at: ANCHOR.chamber1, variant: "red", arrow: "none", dy: -220 }],
  },
  {
    id: "s09-vent",
    from: L[8],
    to: L[9],
    header: [{ text: "Pasang pipa udara berjaring,\n" }, { text: "gas keluar aman ke atas", accent: true }],
    value: () => "50",
    unit: "mm vent",
    status: { label: "VENTILASI", tone: "green" },
    stamp: { text: "GAS AMAN!", variant: "blue", y: 510 },
    tags: [{ label: "PIPA VENTILASI", at: ANCHOR.ventPipe, variant: "dark", arrow: "left", dx: 185, dy: -20 }],
  },
  {
    id: "s10-outlet-risk",
    from: L[9],
    to: L[10],
    header: [{ text: "Hati-hati di ruang kedua,\n" }, { text: "ampas bisa ikut keluar", accent: true }],
    value: () => "AMPAS",
    unit: "risiko",
    status: { label: "TERSARING?", tone: "amber" },
    tags: [{ label: "KERAK & LUMPUR", at: ANCHOR.outletTee, variant: "red", arrow: "right", dx: -195, dy: -60 }],
  },
  {
    id: "s11-outlet-tee",
    from: L[10],
    to: L[11],
    header: [{ text: "Pasang pipa T keluar,\n" }, { text: "lebih rendah 5–10 cm", accent: true }],
    value: () => "-8",
    unit: "cm beda",
    status: { label: "AIR JERNIH", tone: "blue" },
    tags: [{ label: "PIPA T KELUAR", at: ANCHOR.outletTee, variant: "yellow", arrow: "right", dx: -190, dy: 50 }],
  },
  {
    id: "s12a-soak-pipe",
    from: L[11],
    to: 70.08,
    header: [{ text: "Alirkan ke parit resapan\n" }, { text: "lewat pipa berlubang", accent: true }],
    value: () => "0,2%",
    unit: "miring",
    status: { label: "MERESAP", tone: "blue" },
    tags: [{ label: "PIPA BERLUBANG", at: ANCHOR.soakaway, variant: "blue", arrow: "none", dy: -160 }],
  },
  {
    id: "s12b-soak-layers",
    from: 70.08,
    to: L[12],
    header: [{ text: "Saring berlapis kerikil,\n" }, { text: "ijuk, lalu pasir bersih", accent: true }],
    value: () => "3",
    unit: "lapis filter",
    status: { label: "TERSARING", tone: "green" },
    tags: [{ label: "KERIKIL • IJUK • PASIR", at: ANCHOR.soakaway, variant: "dark", arrow: "none", dy: 165 }],
  },
  {
    id: "s13a-topslab",
    from: L[12],
    to: 77.76,
    header: [{ text: "Tutup cor beton rapat,\n" }, { text: "tambah 2 lubang kontrol", accent: true }],
    value: () => "2",
    unit: "manhole",
    status: { label: "TERTUTUP", tone: "green" },
    tags: [{ label: "2 LUBANG KONTROL", at: ANCHOR.manholes, variant: "dark", arrow: "left", dx: 185, dy: -85 }],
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
    tags: [{ label: "AIR SUMUR BERSIH", at: ANCHOR.well, variant: "blue", arrow: "left", dx: 195, dy: -15 }],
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

// Build exact VideoSceneSpec[] from BEATS so total frames === SEPTIC_TANK_EXPLAINER_TOTAL_FRAMES
const SCENES: VideoSceneSpec[] = (() => {
  const targetVoiceFrames = SEPTIC_TANK_EXPLAINER_TOTAL_FRAMES - 1;
  const result: VideoSceneSpec[] = [];
  let cursor = 0;
  BEATS.forEach((b, idx) => {
    const startFrame = cursor;
    const isLast = idx === BEATS.length - 1;
    const endFrame = isLast ? targetVoiceFrames : Math.round(b.to * FPS);
    const dur = Math.max(1, endFrame - startFrame);
    cursor = endFrame;
    result.push({
      id: b.id,
      durationInFrames: dur,
      render: () => <Beat def={b} startFrame={startFrame} />,
    });
  });
  return result;
})();

export const SepticTankExplainer: React.FC = () => (
  <VideoShell
    voiceoverSrc="videos/septic-tank-explainer/audio/audio_concat.wav"
    words={WORDS}
    sfxCues={SFX_CUES}
    thumbnail={<Thumbnail2D />}
    scenes={SCENES}
  />
);
