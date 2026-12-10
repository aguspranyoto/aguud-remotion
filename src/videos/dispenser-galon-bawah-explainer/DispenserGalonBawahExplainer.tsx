import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/dispenser-galon-bawah-explainer/audio/vo/raw_whisper.json";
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
  MicroDataCard,
  PartTag,
  StatusTone,
  TelemetryBar,
} from "../../kits/explainer";
import { DispenserAnatomy, DispenserAnatomyProps } from "./DispenserAnatomy";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const DISPENSER_GALON_BAWAH_EXPLAINER_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const SFX_DIR = "videos/kamera-zoom-hp-explainer-3d/audio/sfx";
export const DISPENSER_SFX_CUES: SfxCue[] = [
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: 5.44, volume: 0.34 },
  { src: `${SFX_DIR}/whoosh-open.wav`, atSec: 9.44, volume: 0.42 },
  { src: `${SFX_DIR}/rf-ping.wav`, atSec: 13.93, volume: 0.32 },
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: 17.44, volume: 0.35 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: 24.48, volume: 0.35 },
  { src: `${SFX_DIR}/whoosh-open.wav`, atSec: 31.04, volume: 0.32 },
  { src: `${SFX_DIR}/clock-tick.wav`, atSec: 36.0, volume: 0.34 },
  { src: `${SFX_DIR}/rf-ping.wav`, atSec: 42.56, volume: 0.32 },
  { src: `${SFX_DIR}/alert-pop.wav`, atSec: 48.48, volume: 0.35 },
  { src: `${SFX_DIR}/clock-tick.wav`, atSec: 52.81, volume: 0.38 },
  { src: `${SFX_DIR}/rf-ping.wav`, atSec: 57.12, volume: 0.34 },
  { src: `${SFX_DIR}/lock-chime.wav`, atSec: 66.72, volume: 0.38 },
];

type Beat2DProps = {
  header: Array<{ text: string; accent?: boolean }>;
  telemetry: {
    value: string | ((frame: number) => string);
    unit: string;
    status: { label: string; tone: StatusTone };
    subReadout?: string;
    subPill?: { label: string; tone: StatusTone };
  };
  anatomy: (frame: number) => Omit<DispenserAnatomyProps, "frame">;
  shakePx?: number;
  overlays?: (frame: number) => React.ReactNode;
};

const Beat2D: React.FC<Beat2DProps> = ({
  header,
  telemetry,
  anatomy,
  shakePx = 0,
  overlays,
}) => {
  const frame = useCurrentFrame();
  const val =
    typeof telemetry.value === "function" ? telemetry.value(frame) : telemetry.value;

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
      <DispenserAnatomy {...anatomy(frame)} frame={frame} />
      {overlays ? overlays(frame) : null}
    </KitabedahStage>
  );
};

const Thumbnail2D: React.FC = () => (
  <KitabedahStage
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
          status={{ label: "BEDAH MESIN", tone: "red" }}
          subReadout="12V POMPA"
        />
      </KitabedahHud>
    }
  >
    <DispenserAnatomy
      azimuth={38}
      elevation={23}
      zoom={0.94}
      focusZ={520}
      shellFrontPeel={1}
      apart={0}
      pumpHighlight={1}
      floatHighlight={0.6}
      hotHighlight={1}
      coldHighlight={1}
      flowProgress={1}
      floatLevel={0.7}
      frame={12}
    />
    <PartTag label="TANGKI PANAS" arrow="left" x={885} y={760} variant="red" instant />
    <PartTag label="TANGKI DINGIN" arrow="right" x={190} y={780} variant="blue" instant />
    <PartTag label="POMPA 12V" arrow="left" x={880} y={1085} variant="yellow" instant />
    <PartTag label="GALON 19 L" arrow="right" x={180} y={1290} variant="dark" instant />
  </KitabedahStage>
);

export const DispenserGalonBawahExplainer: React.FC = () => {
  const ease = Easing.inOut(Easing.cubic);
  const lastSceneDur = Math.max(
    120,
    DISPENSER_GALON_BAWAH_EXPLAINER_TOTAL_FRAMES - 2002
  );

  const scenes: VideoSceneSpec[] = [
    // 1. Hook (0.00 - 5.44s -> 163f)
    {
      id: "01-hook",
      durationInFrames: 163,
      render: () => (
        <Beat2D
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
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 163], [32, 46], { easing: ease }),
            elevation: 23,
            zoom: interpolate(f, [0, 163], [0.9, 0.96], { easing: ease }),
            focusZ: 515,
            shellFrontPeel: 0,
            apart: 0,
            pumpHighlight: 0,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: 0,
            floatLevel: 0.7,
          })}
          overlays={() => (
            <>
              <PartTag label="KRAN ATAS" arrow="left" x={880} y={740} variant="dark" />
              <PartTag label="GALON DI BAWAH" arrow="right" x={200} y={1260} variant="blue" />
            </>
          )}
        />
      ),
    },

    // 2. Contrast: Gravity vs Bottom-Load (5.44 - 9.44s -> 120f)
    {
      id: "02-gravitasi",
      durationInFrames: 120,
      render: () => (
        <Beat2D
          header={[
            { text: "Dispenser biasa\ncuma pakai " },
            { text: "gravitasi", accent: true },
          ]}
          telemetry={{
            value: "0.0",
            unit: "m/s",
            status: { label: "MELAWAN GRAVITASI", tone: "amber" },
          }}
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 120], [46, 36], { easing: ease }),
            elevation: 24,
            zoom: 0.88,
            focusZ: 540,
            shellFrontPeel: 0,
            apart: 0,
            pumpHighlight: 0,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: 0,
            floatLevel: 0.7,
          })}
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

    // 3. Kita bongkar — no-blink monotonic cutaway peel (9.44 - 10.40s -> 29f)
    {
      id: "03-bongkar",
      durationInFrames: 29,
      render: () => (
        <Beat2D
          header={[
            { text: "Kita " },
            { text: "bongkar", accent: true },
            { text: "\nisi dalamnya" },
          ]}
          telemetry={{
            value: "23",
            unit: "PART",
            status: { label: "POTONGAN MESIN", tone: "red" },
          }}
          shakePx={3}
          anatomy={(f) => ({
            azimuth: 38,
            elevation: 23,
            zoom: interpolate(f, [0, 29], [0.9, 0.98], { easing: ease }),
            focusZ: 515,
            // No-blink cutaway peel: starts > 0 on frame 0 (opacity 0.22 -> 0)
            shellFrontPeel: interpolate(f, [0, 28], [0.05, 1], {
              extrapolateRight: "clamp",
            }),
            apart: 0,
            pumpHighlight: 0.4,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: 0.2,
            floatLevel: 0.5,
          })}
          overlays={() => (
            <ImpactStamp text="BONGKAR!" variant="yellow" x={640} y={485} rotationDeg={-7} />
          )}
        />
      ),
    },

    // 4a. Pipa sedot ke dasar galon 19L (10.40 - 13.93s -> 106f)
    {
      id: "04a-galon-pipa",
      durationInFrames: 106,
      render: () => (
        <Beat2D
          header={[
            { text: "Pipa sedot masuk\nke dasar " },
            { text: "galon 19 liter", accent: true },
          ]}
          telemetry={{
            value: "19.0",
            unit: "L",
            status: { label: "PIPA SEDOT", tone: "blue" },
          }}
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 106], [38, 44], { easing: ease }),
            elevation: 22,
            zoom: interpolate(f, [0, 106], [1.05, 1.32], { easing: ease }),
            focusZ: interpolate(f, [0, 106], [420, 290], { easing: ease }),
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 0.5,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: 0.4,
            floatLevel: 0.3,
          })}
          overlays={() => (
            <>
              <PartTag label="GALON 19 L" arrow="right" x={180} y={1180} variant="blue" />
              <PartTag label="PIPA SEDOT" arrow="left" x={880} y={960} variant="dark" />
            </>
          )}
        />
      ),
    },

    // 4b. Pompa kecil 12V DC (13.93 - 17.44s -> 105f)
    {
      id: "04b-pompa-12v",
      durationInFrames: 105,
      render: () => (
        <Beat2D
          header={[
            { text: "Semua dimulai dari\n" },
            { text: "pompa kecil 12 volt", accent: true },
          ]}
          telemetry={{
            value: "12.0",
            unit: "V DC",
            status: { label: "POMPA AKTIF", tone: "yellow" },
          }}
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 105], [44, 34], { easing: ease }),
            elevation: 22,
            zoom: interpolate(f, [0, 105], [1.32, 1.55], { easing: ease }),
            focusZ: interpolate(f, [0, 105], [290, 465], { easing: ease }),
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 1,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: 0.8,
            floatLevel: 0.25,
          })}
          overlays={() => (
            <PartTag label="POMPA 12V DC" arrow="left" x={875} y={950} variant="yellow" />
          )}
        />
      ),
    },

    // 5a. Membran karet bergetar bikin ruang hampa (17.44 - 20.97s -> 106f)
    {
      id: "05a-membran-vakum",
      durationInFrames: 106,
      render: () => (
        <Beat2D
          header={[
            { text: "Membran bergetar\nbikin " },
            { text: "ruang hampa", accent: true },
          ]}
          telemetry={{
            value: (f) =>
              (-0.1 - 0.35 * Math.min(1, f / 60)).toFixed(2),
            unit: "bar",
            status: { label: "VAKUM SEDOT", tone: "red" },
          }}
          shakePx={1.5}
          anatomy={(f) => ({
            azimuth: 36 + Math.sin(f * 0.6) * 0.4,
            elevation: 22,
            zoom: 1.55,
            focusZ: 475,
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 1,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: 1,
            floatLevel: 0.25,
          })}
          overlays={() => (
            <ImpactStamp text="SEDOT!" variant="blue" x={675} y={500} rotationDeg={6} />
          )}
        />
      ),
    },

    // 5b. Air tersedot naik melawan gravitasi (20.97 - 24.48s -> 105f)
    {
      id: "05b-naik-gravitasi",
      durationInFrames: 105,
      render: () => (
        <Beat2D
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
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 105], [36, 42], { easing: ease }),
            elevation: 23,
            zoom: interpolate(f, [0, 105], [1.5, 1.25], { easing: ease }),
            focusZ: interpolate(f, [0, 105], [475, 520], { easing: ease }),
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 0.9,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: 1,
            floatLevel: 0.35,
          })}
          overlays={() => (
            <PartTag label="ALIRAN NAIK" arrow="left" x={880} y={840} variant="blue" />
          )}
        />
      ),
    },

    // 6. Katup satu arah anti balik (24.48 - 31.04s -> 197f)
    {
      id: "06-katup-satu-arah",
      durationInFrames: 197,
      render: () => (
        <Beat2D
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
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 197], [42, 34], { easing: ease }),
            elevation: 22,
            zoom: interpolate(f, [0, 60], [1.25, 1.55], {
              extrapolateRight: "clamp",
              easing: ease,
            }),
            focusZ: 540,
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 1,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: 0.9,
            floatLevel: 0.45,
          })}
          overlays={() => (
            <>
              <PartTag label="KATUP SATU ARAH" arrow="left" x={855} y={860} variant="yellow" />
              <ImpactStamp text="ANTI BALIK!" variant="yellow" x={72} y={490} rotationDeg={-6} />
            </>
          )}
        />
      ),
    },

    // 7. Selang silikon ke tangki penampung atas (31.04 - 36.00s -> 149f)
    {
      id: "07-tangki-atas",
      durationInFrames: 149,
      render: () => (
        <Beat2D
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
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 149], [34, 42], { easing: ease }),
            elevation: 24,
            zoom: interpolate(f, [0, 149], [1.4, 1.35], { easing: ease }),
            focusZ: interpolate(f, [0, 149], [560, 860], { easing: ease }),
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 0.2,
            floatHighlight: 0.7,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: 1,
            floatLevel: interpolate(f, [0, 149], [0.3, 0.8], {
              extrapolateRight: "clamp",
            }),
          })}
          overlays={() => (
            <PartTag label="TANGKI ATAS" arrow="left" x={880} y={760} variant="blue" />
          )}
        />
      ),
    },

    // 8. Pelampung otomatis (36.00 - 42.56s -> 197f)
    {
      id: "08-pelampung",
      durationInFrames: 197,
      render: () => (
        <Beat2D
          header={[
            { text: "Pelampung otomatis\n" },
            { text: "nyala-matikan pompa", accent: true },
          ]}
          telemetry={{
            value: (f) => (f < 95 ? "TURUN" : "PENUH"),
            unit: "LEVEL",
            status: { label: "SAKELAR OTOMATIS", tone: "green" },
          }}
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 197], [42, 36], { easing: ease }),
            elevation: 25,
            zoom: 1.5,
            focusZ: 880,
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: f < 95 ? 0.8 : 0,
            floatHighlight: 1,
            hotHighlight: 0,
            coldHighlight: 0,
            flowProgress: f < 105 ? 1 : 0.15,
            floatLevel:
              f < 95
                ? interpolate(f, [0, 95], [0.85, 0.15])
                : interpolate(f, [95, 185], [0.15, 0.92], {
                    extrapolateRight: "clamp",
                  }),
          })}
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

    // 9. Dibagi 2 jalur: tangki panas & tangki dingin (42.56 - 48.48s -> 177f)
    {
      id: "09-dua-jalur",
      durationInFrames: 177,
      render: () => (
        <Beat2D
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
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 177], [36, 42], { easing: ease }),
            elevation: 23,
            zoom: interpolate(f, [0, 177], [1.45, 1.32], { easing: ease }),
            focusZ: interpolate(f, [0, 177], [860, 710], { easing: ease }),
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 0,
            floatHighlight: 0.3,
            hotHighlight: 0.8,
            coldHighlight: 0.8,
            flowProgress: 1,
            floatLevel: 0.85,
          })}
          overlays={() => (
            <>
              <PartTag label="TANGKI DINGIN" arrow="right" x={190} y={960} variant="blue" />
              <PartTag label="TANGKI PANAS" arrow="left" x={880} y={960} variant="red" />
            </>
          )}
        />
      ),
    },

    // 10a. Elemen pemanas 380W -> 90°C (48.48 - 52.81s -> 130f)
    {
      id: "10a-elemen-panas",
      durationInFrames: 130,
      render: () => (
        <Beat2D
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
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 130], [42, 30], { easing: ease }),
            elevation: 22,
            zoom: interpolate(f, [0, 130], [1.35, 1.62], { easing: ease }),
            focusZ: 685,
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 0,
            floatHighlight: 0,
            hotHighlight: 1,
            coldHighlight: 0,
            flowProgress: 0.65,
            floatLevel: 0.85,
          })}
          overlays={() => (
            <PartTag label="ELEMEN 380 W" arrow="left" x={875} y={1020} variant="red" />
          )}
        />
      ),
    },

    // 10b. Termostat otomatis mutus listrik (52.81 - 57.12s -> 129f)
    {
      id: "10b-termostat",
      durationInFrames: 129,
      render: () => (
        <Beat2D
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
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 129], [30, 36], { easing: ease }),
            elevation: 22,
            zoom: 1.6,
            focusZ: 705,
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 0,
            floatHighlight: 0,
            hotHighlight: interpolate(f, [0, 50], [1, 0.35], {
              extrapolateRight: "clamp",
            }),
            coldHighlight: 0,
            flowProgress: 0.35,
            floatLevel: 0.85,
          })}
          overlays={() => (
            <>
              <PartTag label="TERMOSTAT" arrow="left" x={885} y={880} variant="yellow" />
              <ImpactStamp text="KLIK! MATI" variant="yellow" x={76} y={485} rotationDeg={-6} />
            </>
          )}
        />
      ),
    },

    // 11a. Kompresor mini + pipa tembaga evaporator (57.12 - 61.92s -> 144f)
    {
      id: "11a-kompresor-tembaga",
      durationInFrames: 144,
      render: () => (
        <Beat2D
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
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 144], [36, 48], { easing: ease }),
            elevation: 23,
            zoom: interpolate(f, [0, 144], [1.45, 1.35], { easing: ease }),
            focusZ: interpolate(f, [0, 144], [690, 520], { easing: ease }),
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 0,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 1,
            flowProgress: 0.75,
            floatLevel: 0.85,
          })}
          overlays={() => (
            <>
              <PartTag label="PIPA TEMBAGA" arrow="right" x={190} y={760} variant="blue" />
              <PartTag label="KOMPRESOR" arrow="left" x={880} y={1320} variant="dark" />
            </>
          )}
        />
      ),
    },

    // 11b. Tangki dingin 5-10°C (61.92 - 66.72s -> 144f)
    {
      id: "11b-air-dingin",
      durationInFrames: 144,
      render: () => (
        <Beat2D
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
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, 144], [48, 42], { easing: ease }),
            elevation: 23,
            zoom: interpolate(f, [0, 144], [1.35, 1.52], { easing: ease }),
            focusZ: interpolate(f, [0, 144], [520, 700], { easing: ease }),
            shellFrontPeel: 1,
            apart: 0,
            pumpHighlight: 0,
            floatHighlight: 0,
            hotHighlight: 0,
            coldHighlight: 1,
            flowProgress: 1,
            floatLevel: 0.85,
          })}
          overlays={() => (
            <>
              <PartTag label="TANGKI DINGIN" arrow="right" x={190} y={960} variant="blue" />
              <ImpactStamp text="SEGAR!" variant="blue" x={700} y={490} rotationDeg={7} />
            </>
          )}
        />
      ),
    },

    // 12. Outro + gentle exploded summary (66.72s - end)
    {
      id: "12-outro",
      durationInFrames: lastSceneDur,
      render: () => (
        <Beat2D
          header={[
            { text: "Begitu cara kerja\n" },
            { text: "dispenser galon bawah", accent: true },
          ]}
          telemetry={{
            value: "90 / 6",
            unit: "°C",
            status: { label: "TERBONGKAR", tone: "green" },
          }}
          anatomy={(f) => ({
            azimuth: interpolate(f, [0, lastSceneDur], [42, 34], { easing: ease }),
            elevation: 23,
            zoom: interpolate(f, [0, 60], [1.45, 0.88], {
              extrapolateRight: "clamp",
              easing: ease,
            }),
            focusZ: interpolate(f, [0, 60], [700, 520], {
              extrapolateRight: "clamp",
              easing: ease,
            }),
            shellFrontPeel: 1,
            apart: interpolate(f, [20, 95, 160], [0, 0.32, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: ease,
            }),
            pumpHighlight: 0.8,
            floatHighlight: 0.8,
            hotHighlight: 0.9,
            coldHighlight: 0.9,
            flowProgress: 1,
            floatLevel: 0.85,
          })}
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
      thumbnail={<Thumbnail2D />}
      scenes={scenes}
      words={WORDS}
      voiceoverSrc="videos/dispenser-galon-bawah-explainer/audio/audio_concat.wav"
      sfxCues={DISPENSER_SFX_CUES}
    />
  );
};
