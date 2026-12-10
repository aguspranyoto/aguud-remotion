import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/lubang-kompos-explainer/audio/vo/raw_whisper.json";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import { SfxCue } from "../../core/SfxTrack";
import { parseWhisperLines, RawWhisperLine, totalFramesFromWhisper } from "../../core/whisper";
import {
  ImpactStamp,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  TelemetryBar,
} from "../../kits/explainer";
import { LubangKomposCutaway2D } from "./LubangKomposCutaway2D";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const LUBANG_KOMPOS_EXPLAINER_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES);

type SceneProps = {
  header: string;
  accent?: string;
  telemetryValue: string;
  telemetryUnit?: string;
  statusLabel: string;
  statusTone: "red" | "blue" | "green" | "yellow" | "amber";
  cutawayProgress: number;
  activeLayer?: "waste-green" | "waste-brown" | "soil-cover" | "drain" | "lid";
  stamp?: string;
};

const Scene: React.FC<SceneProps> = ({
  header,
  accent,
  telemetryValue,
  telemetryUnit,
  statusLabel,
  statusTone,
  cutawayProgress,
  stamp,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 120], [0.96, 1.04], { extrapolateRight: "clamp" });
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={accent ? [{ text: header + " " }, { text: accent, accent: true }] : [{ text: header }]}
          />
          <TelemetryBar
            value={telemetryValue}
            unit={telemetryUnit}
            status={{ label: statusLabel, tone: statusTone }}
          />
        </KitabedahHud>
      }
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${scale.toFixed(3)})`,
        }}
      >
        <LubangKomposCutaway2D cutawayProgress={cutawayProgress} />
      </div>
      {stamp ? <ImpactStamp text={stamp} x={540} y={1540} variant="yellow" rotationDeg={-3} fontSize={52} delayFrames={8} /> : null}
    </KitabedahStage>
  );
};

const ThumbnailScene: React.FC = () => (
  <KitabedahStage
    hud={
      <KitabedahHud>
        <KitabedahHeader segments={[{ text: "Cara bikin " }, { text: "lubang kompos", accent: true }]} />
        <TelemetryBar value="0" unit="hari" status={{ label: "MULAI", tone: "green" }} />
      </KitabedahHud>
    }
  >
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <LubangKomposCutaway2D cutawayProgress={0.3} />
    </div>
    <ImpactStamp text="SELAMAT!" x={540} y={1540} variant="yellow" rotationDeg={-3} fontSize={58} />
  </KitabedahStage>
);

const sceneDefs: { header: string; accent?: string; telemetryValue: string; telemetryUnit?: string; statusLabel: string; statusTone: SceneProps["statusTone"]; cutawayProgress: number; stamp?: string }[] = [
  { header: "Gali lubang di halaman,", accent: "kamu udah punya lubang kompos", telemetryValue: "1", telemetryUnit: "lubang", statusLabel: "MULAI", statusTone: "green", cutawayProgress: 0.3 },
  { header: "Musim hujan,", accent: "lubang kebanjiran & bau", telemetryValue: "BANJIR", telemetryUnit: "", statusLabel: "MASALAH", statusTone: "red", cutawayProgress: 0.3, stamp: "BAU BUSUK!" },
  { header: "Lapisan dasar:", accent: "kerikil + tanah", telemetryValue: "DRAIN", telemetryUnit: "OK", statusLabel: "SOLUSI", statusTone: "blue", cutawayProgress: 0.4 },
  { header: "Timbun berlapis:", accent: "hijau + coklat", telemetryValue: "2", telemetryUnit: "lapis", statusLabel: "SEIMBANG", statusTone: "green", cutawayProgress: 0.5 },
  { header: "Bakteri kecil", accent: "ngubah jadi kompos", telemetryValue: "28", telemetryUnit: "°C", statusLabel: "AKTIF", statusTone: "green", cutawayProgress: 0.6 },
  { header: "Proses komposting:", accent: "tanah hitam subur", telemetryValue: "HITAM", telemetryUnit: "", statusLabel: "KOMPOS", statusTone: "green", cutawayProgress: 0.7, stamp: "SUBUR!" },
  { header: "Buka lubang,", accent: "bau & lalat keluar", telemetryValue: "BAU", telemetryUnit: "", statusLabel: "MASALAH", statusTone: "red", cutawayProgress: 0.7 },
  { header: "Tutup rapat:", accent: "udara cukup, bau terkunci", telemetryValue: "TUTUP", telemetryUnit: "OK", statusLabel: "SOLUSI", statusTone: "blue", cutawayProgress: 0.75 },
  { header: "Terlalu basah,", accent: "proses lambat", telemetryValue: "BASAH", telemetryUnit: "", statusLabel: "LAMBAT", statusTone: "amber", cutawayProgress: 0.75 },
  { header: "Saluran pembuangan air", accent: "di sisi bawah", telemetryValue: "DRAIN", telemetryUnit: "OK", statusLabel: "SOLUSI", statusTone: "blue", cutawayProgress: 0.8 },
  { header: "Ampas cair", accent: "jadi pupuk cair", telemetryValue: "PUPUK", telemetryUnit: "CAIR", statusLabel: "BYPRODUCT", statusTone: "green", cutawayProgress: 0.85, stamp: "PUPUK CAIR!" },
  { header: "Jangan masukin", accent: "daging, tulang, minyak", telemetryValue: "X", telemetryUnit: "", statusLabel: "PERINGATAN", statusTone: "red", cutawayProgress: 0.85 },
  { header: "Sisa makanan hari ini", accent: "jadi pupuk tomat", telemetryValue: "TOMAT", telemetryUnit: "OK", statusLabel: "VERDICT", statusTone: "green", cutawayProgress: 0.9, stamp: "SUBUR!" },
  { header: "Selamat!", accent: "kamu udah punya lubang kompos", telemetryValue: "100", telemetryUnit: "%", statusLabel: "SELESAI", statusTone: "green", cutawayProgress: 1.0, stamp: "SELAMAT!" },
];

const DURATIONS = [149, 77, 149, 34, 149, 149, 82, 144, 149, 15, 116, 149, 15, 120, 140, 111, 135, 130, 112];

const builtScenes: VideoSceneSpec[] = [];
let di = 0;
sceneDefs.forEach((def) => {
  // determine how many chunks this def takes: lines 1,2,4,6,8 (0-based 0,1,3,5,7) split into 2
  const split = [0, 1, 3, 5, 7].includes(di);
  const n = split ? 2 : 1;
  for (let k = 0; k < n; k++) {
    const dur = DURATIONS.shift() as number;
    builtScenes.push({
      id: `scene-${di + 1}${n > 1 ? (k === 0 ? "a" : "b") : ""}`,
      durationInFrames: dur,
      render: () => <Scene {...def} />,
    });
  }
  di++;
});

const SFX_CUES: SfxCue[] = [];

export const LubangKomposExplainer: React.FC = () => (
  <VideoShell
    thumbnail={<ThumbnailScene />}
    scenes={builtScenes}
    words={WORDS}
    voiceoverSrc="videos/lubang-kompos-explainer/audio/audio_concat.wav"
    sfxCues={SFX_CUES}
  />
);