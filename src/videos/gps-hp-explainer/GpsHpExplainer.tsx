import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rawWhisper from "../../../public/videos/gps-hp-explainer/audio/vo/raw_whisper.json";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import { SfxCue } from "../../core/SfxTrack";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  CompactChecklistCard,
  ImpactStamp,
  KITABEDAH_PALETTE,
  KitabedahHeader,
  KitabedahHud,
  KitabedahStage,
  MicroDataCard,
  PartTag,
  TelemetryBar,
} from "../../kits/explainer";
import {
  GpsSatelliteCutaway2D,
  SmartphoneGpsCutaway2D,
  TrilaterationDiagram2D,
} from "./assets/GpsCutaway2D";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const GPS_HP_EXPLAINER_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES); // 1579

const SFX_CUES: SfxCue[] = [
  { src: "videos/gps-hp-explainer/audio/sfx/alert-pop.wav", atSec: 4.55, volume: 0.36 },
  { src: "videos/gps-hp-explainer/audio/sfx/whoosh-open.wav", atSec: 7.38, volume: 0.42 },
  { src: "videos/gps-hp-explainer/audio/sfx/rf-ping.wav", atSec: 12.1, volume: 0.34 },
  { src: "videos/gps-hp-explainer/audio/sfx/rf-ping.wav", atSec: 15.0, volume: 0.30 },
  { src: "videos/gps-hp-explainer/audio/sfx/whoosh-open.wav", atSec: 22.15, volume: 0.36 },
  { src: "videos/gps-hp-explainer/audio/sfx/clock-tick.wav", atSec: 23.2, volume: 0.32 },
  { src: "videos/gps-hp-explainer/audio/sfx/clock-tick.wav", atSec: 24.4, volume: 0.32 },
  { src: "videos/gps-hp-explainer/audio/sfx/rf-ping.wav", atSec: 27.0, volume: 0.32 },
  { src: "videos/gps-hp-explainer/audio/sfx/alert-pop.wav", atSec: 32.5, volume: 0.38 },
  { src: "videos/gps-hp-explainer/audio/sfx/rf-ping.wav", atSec: 36.4, volume: 0.30 },
  { src: "videos/gps-hp-explainer/audio/sfx/clock-tick.wav", atSec: 40.8, volume: 0.34 },
  { src: "videos/gps-hp-explainer/audio/sfx/lock-chime.wav", atSec: 44.2, volume: 0.40 },
  { src: "videos/gps-hp-explainer/audio/sfx/lock-chime.wav", atSec: 47.0, volume: 0.32 },
];

// Wrapper to position and zoom 2D cutaway strictly inside the safe zone (y = 440..1520, above CaptionBar)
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
            { text: "Tanpa internet, kok\nGPS di HP " },
            { text: "tetap akurat?", accent: true },
          ]}
        />
        <TelemetryBar
          value="±3,0"
          unit="m"
          status={{ label: "MODE PESAWAT", tone: "red" }}
          subPill={{ label: "4 SATELIT LOCK", tone: "yellow" }}
        />
      </KitabedahHud>
    }
  >
    <StageViewport scale={0.98} offsetX={-55} offsetY={60}>
      <SmartphoneGpsCutaway2D cutawayProgress={0.85} activePart="gnss" signalPhase={0.45} />
    </StageViewport>
    <StageViewport scale={0.44} offsetX={270} offsetY={-180}>
      <GpsSatelliteCutaway2D cutawayProgress={0.75} activePart="clock" signalPhase={0.5} />
    </StageViewport>
    <ImpactStamp text="TANPA KUOTA!" x={540} y={1540} variant="yellow" rotationDeg={-3} fontSize={58} />
  </KitabedahStage>
);

// --- Scene 1 (130f, 0.00-4.32s): HP Mode Pesawat tapi titik biru tetap jalan ---
const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const lat = (-6.2088 - frame * 0.000012).toFixed(4).replace(".", ",");
  const scale = interpolate(frame, [0, 130], [0.96, 1.04]);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Mode pesawat aktif,\ntapi " },
              { text: "GPS tetap jalan?", accent: true },
            ]}
          />
          <TelemetryBar
            value={lat}
            unit="°S"
            status={{ label: "MODE PESAWAT", tone: "red" }}
            subReadout="KUOTA 0 KB/S"
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetX={-30} offsetY={10}>
        <SmartphoneGpsCutaway2D
          cutawayProgress={0}
          activePart="none"
          signalPhase={(frame / 45) % 1}
          airplaneMode
        />
      </StageViewport>
      <PartTag label="TITIK BIRU AKTIF" x={815} y={960} arrow="left" variant="blue" delayFrames={36} />
    </KitabedahStage>
  );
};

// --- Scene 2 (91f, 4.32-7.36s): Kok bisa tahu posisi tanpa internet? ---
const Scene2Question: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 91], [0.98, 1.05]);
  return (
    <KitabedahStage
      shakePx={frame >= 10 && frame <= 16 ? 5 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Nol sinyal seluler,\n" },
              { text: "kok tahu posisi kita?", accent: true },
            ]}
          />
          <TelemetryBar
            value="0,0"
            unit="Mbps"
            alert
            status={{ label: "TANPA INTERNET", tone: "red" }}
            subReadout="GPS: TERKUNCI"
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetY={75}>
        <SmartphoneGpsCutaway2D
          cutawayProgress={0}
          activePart="none"
          signalPhase={(frame / 36) % 1}
          airplaneMode
        />
      </StageViewport>
      {/* Placed in empty upper whitespace between HUD and phone */}
      <ImpactStamp text="TANPA INTERNET" x={540} y={530} variant="red" rotationDeg={-4} fontSize={64} delayFrames={8} />
    </KitabedahStage>
  );
};

// --- Scene 3 (29f, 7.36-8.32s): "Kita bongkar!" — Peel Shell_Front in-place ---
const Scene3Bongkar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const peel = spring({ frame, fps, config: { damping: 14, stiffness: 160, mass: 0.9 } });
  const scale = interpolate(peel, [0, 1], [1.0, 1.06]);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Bedah isi mesin: " },
              { text: "kita bongkar!", accent: true },
            ]}
          />
          <TelemetryBar value="CUTAWAY" status={{ label: "LAYAR DIBUKA", tone: "yellow" }} />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetY={65}>
        <SmartphoneGpsCutaway2D cutawayProgress={peel} activePart="none" signalPhase={0.3} />
      </StageViewport>
      <ImpactStamp text="KITA BONGKAR!" x={540} y={520} variant="yellow" rotationDeg={-3} fontSize={64} delayFrames={4} />
    </KitabedahStage>
  );
};

// --- Scene 4 (101f, 8.32-11.68s): HP tidak pernah kirim sinyal ke luar angkasa ---
const Scene4NoUplink: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 101], [0.84, 0.88]);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "HP kamu " },
              { text: "nggak ngirim sinyal", accent: true },
              { text: " ke angkasa" },
            ]}
          />
          <TelemetryBar
            value="0,0"
            unit="Watt TX"
            status={{ label: "PENERIMA PASIF", tone: "green" }}
            subReadout="RX ONLY"
          />
        </KitabedahHud>
      }
    >
      {/* Card in empty upper space (y = 465..670), phone cleanly below it and above CaptionBar */}
      <MicroDataCard
        eyebrow="ARAH KOMUNIKASI GPS"
        title="Satu arah: Satelit → HP"
        banner={{ text: "✗ HP TIDAK MENGIRIM DATA BALIK", tone: "red" }}
        width={620}
        x={230}
        y={465}
        delayFrames={12}
      />
      <StageViewport scale={scale} offsetY={175}>
        <SmartphoneGpsCutaway2D cutawayProgress={1} activePart="antenna" signalPhase={0} />
      </StageViewport>
    </KitabedahStage>
  );
};

// --- Scene 5a (85f, 11.68-14.50s): Zoom ke Antena GPS di tepi atas HP ---
const Scene5aAntenna: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 85], [1.22, 1.38]);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Antena di atas HP cuma " },
              { text: "pasif nangkep", accent: true },
            ]}
          />
          <TelemetryBar
            value="1575,42"
            unit="MHz"
            status={{ label: "BAND L1 AKTIF", tone: "blue" }}
            subReadout="ANTENA LDS"
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetX={40} offsetY={160}>
        <SmartphoneGpsCutaway2D
          cutawayProgress={1}
          activePart="antenna"
          signalPhase={(frame / 28) % 1}
        />
      </StageViewport>
      <PartTag label="ANTENA GPS ATAS" x={255} y={660} arrow="right" variant="yellow" delayFrames={8} />
    </KitabedahStage>
  );
};

// --- Scene 5b (83f, 14.50-17.28s): Siaran radio gratis persis kayak radio FM ---
const Scene5bRadioFM: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 83], [1.28, 1.15]);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Siaran radio gratis,\n" },
              { text: "persis kayak radio FM", accent: true },
            ]}
          />
          <TelemetryBar
            value="-130"
            unit="dBm"
            status={{ label: "SIARAN GRATIS", tone: "green" }}
            subReadout="TANPA KUOTA"
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetX={15} offsetY={155}>
        <SmartphoneGpsCutaway2D
          cutawayProgress={1}
          activePart="antenna"
          signalPhase={(frame / 24) % 1}
        />
      </StageViewport>
      <ImpactStamp text="KAYAK RADIO FM!" x={540} y={530} variant="blue" rotationDeg={2} fontSize={54} delayFrames={14} />
    </KitabedahStage>
  );
};

// --- Scene 6 (144f, 17.28-22.08s): 31 Satelit GPS di ketinggian 20.200 km ---
const Scene6Orbit: React.FC = () => {
  const frame = useCurrentFrame();
  const alt = Math.round(interpolate(frame, [0, 50], [18400, 20200], { extrapolateRight: "clamp" }));
  const scale = interpolate(frame, [0, 144], [0.96, 1.06]);
  const floatY = Math.sin(frame * 0.08) * 12;
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "31 satelit GPS mengorbit\ndi " },
              { text: "20.200 km", accent: true },
            ]}
          />
          <TelemetryBar
            value={alt.toLocaleString("id-ID")}
            unit="km"
            status={{ label: "31 SATELIT AKTIF", tone: "blue" }}
            subReadout="3,9 KM/DETIK"
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetY={45 + floatY}>
        <GpsSatelliteCutaway2D
          cutawayProgress={0}
          activePart="antenna"
          signalPhase={(frame / 30) % 1}
        />
      </StageViewport>
      <PartTag label="PANEL SURYA" x={235} y={660} arrow="right" variant="blue" delayFrames={14} />
      <PartTag label="12 ANTENA HELIKS" x={785} y={1320} arrow="left" variant="dark" delayFrames={38} />
    </KitabedahStage>
  );
};

// --- Scene 7 (130f, 22.08-26.40s): Cutaway Satelit -> Jam Atom Rubidium/Cesium ---
const Scene7AtomicClock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const peel = spring({ frame, fps, config: { damping: 15, stiffness: 150, mass: 0.9 } });
  const scale = interpolate(frame, [0, 130], [1.06, 1.2]);
  const nsTick = (frame * 33.3).toFixed(1).replace(".", ",");
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Di dalamnya ada " },
              { text: "jam atom super presisi", accent: true },
            ]}
          />
          <TelemetryBar
            value={`00:${nsTick}`}
            unit="ns"
            status={{ label: "JAM ATOM CESIUM", tone: "red" }}
            subReadout="SIARAN TIMESTAMP"
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetY={55}>
        <GpsSatelliteCutaway2D
          cutawayProgress={peel}
          activePart="clock"
          signalPhase={(frame / 26) % 1}
        />
      </StageViewport>
      <PartTag label="JAM ATOM RUBIDIUM" x={250} y={640} arrow="right" variant="yellow" delayFrames={18} />
    </KitabedahStage>
  );
};

// --- Scene 8 (149f, 26.40-31.36s): Zoom ke GNSS Chip menghitung selisih waktu tempuh ---
const Scene8GnssChip: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 149], [1.18, 1.32]);
  const travelMs = (67.38 + Math.sin(frame * 0.1) * 0.12).toFixed(2).replace(".", ",");
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Chip GNSS di HP ngitung\n" },
              { text: "waktu tempuh sinyal", accent: true },
            ]}
          />
          <TelemetryBar
            value={travelMs}
            unit="ms"
            status={{ label: "HITUNG JARAK", tone: "yellow" }}
            subReadout="c = 300.000 km/s"
          />
        </KitabedahHud>
      }
    >
      {/* Card in empty upper space so it never covers the PCB */}
      <MicroDataCard
        eyebrow="RUMUS JARAK SATELIT"
        codeStrip="Jarak = c × (t_terima − t_kirim)"
        width={680}
        x={200}
        y={465}
        delayFrames={18}
      />
      <StageViewport scale={scale} offsetX={45} offsetY={260}>
        <SmartphoneGpsCutaway2D
          cutawayProgress={1}
          activePart="gnss"
          signalPhase={(frame / 24) % 1}
        />
      </StageViewport>
      <PartTag label="CHIP GNSS" x={210} y={900} arrow="right" variant="yellow" delayFrames={10} />
    </KitabedahStage>
  );
};

// --- Scene 9 (139f, 31.36-36.00s): Meleset 1 nanodetik = geser 30 cm! ---
const Scene9Nanosecond: React.FC = () => {
  const frame = useCurrentFrame();
  const driftNs = interpolate(frame, [10, 95], [0, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const errorCm = Math.round(driftNs * 30);
  const points = Array.from({ length: Math.max(2, Math.floor(frame / 4) + 2) }, (_, i) =>
    Math.min(300, (i / 24) * 300)
  );
  return (
    <KitabedahStage
      shakePx={frame >= 32 && frame <= 40 ? 7 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Meleset 1 nanodetik,\nposisi " },
              { text: "geser 30 cm", accent: true },
            ]}
          />
          <TelemetryBar
            value={`+${errorCm}`}
            unit="cm"
            alert={errorCm >= 30}
            sparkline={{
              points,
              totalSlots: 30,
              min: 0,
              max: 320,
              lineColor: KITABEDAH_PALETTE.red,
              thresholds: [{ value: 30, label: "1 ns", color: KITABEDAH_PALETTE.red }],
            }}
            status={{ label: "ERROR WAKTU", tone: "red" }}
            subReadout={`${driftNs.toFixed(1).replace(".", ",")} ns`}
          />
        </KitabedahHud>
      }
    >
      {/* Card placed in empty upper space, phone cleanly below and above CaptionBar */}
      <MicroDataCard
        eyebrow="KECEPATAN CAHAYA (c)"
        title="1 nanodetik = 30 sentimeter"
        codeStrip="10 ns meleset → ±3 meter melenceng"
        width={680}
        x={200}
        y={470}
        delayFrames={8}
      />
      <StageViewport scale={0.86} offsetX={-110} offsetY={205}>
        <SmartphoneGpsCutaway2D cutawayProgress={1} activePart="tcxo" signalPhase={(frame / 20) % 1} />
      </StageViewport>
      <ImpactStamp text="GESER 30 CM!" x={745} y={1080} variant="red" rotationDeg={-5} fontSize={52} delayFrames={26} />
    </KitabedahStage>
  );
};

// --- Scene 10 (120f, 36.00-40.00s): Trilaterasi 1 -> 2 -> 3 Satelit ---
const Scene10Trilateration: React.FC = () => {
  const frame = useCurrentFrame();
  const activeSats = frame < 30 ? 1 : frame < 65 ? 2 : 3;
  const subLabel = activeSats === 1 ? "BOLA RAKSASA" : activeSats === 2 ? "IRISAN LINGKARAN" : "2 TITIK KANDIDAT";
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "3 satelit cari irisan\nlewat " },
              { text: "trilaterasi", accent: true },
            ]}
          />
          <TelemetryBar
            value={`${activeSats} / 4`}
            unit="satelit"
            status={{ label: subLabel, tone: "amber" }}
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={0.92} offsetY={40}>
        <TrilaterationDiagram2D activeSatellites={activeSats} phase={(frame / 36) % 1} />
      </StageViewport>
    </KitabedahStage>
  );
};

// --- Scene 11a (99f, 40.00-43.30s): Jam kuarsa (TCXO) di HP kurang presisi ---
const Scene11aQuartzDrift: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 99], [1.22, 1.38]);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Jam kuarsa di HP " },
              { text: "nggak seakurat", accent: true },
              { text: " jam atom" },
            ]}
          />
          <TelemetryBar
            value="±500"
            unit="ns"
            alert
            status={{ label: "CLOCK DRIFT", tone: "red" }}
            subReadout="OSILATOR TCXO"
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetX={-75} offsetY={170}>
        <SmartphoneGpsCutaway2D cutawayProgress={1} activePart="tcxo" signalPhase={(frame / 22) % 1} />
      </StageViewport>
      <PartTag label="JAM KUARSA (TCXO)" x={810} y={840} arrow="left" variant="red" delayFrames={8} />
    </KitabedahStage>
  );
};

// --- Scene 11b (102f, 43.30-46.72s): Satelit ke-4 koreksi waktu -> Lock ±3 m ---
const Scene11bFourthSatLock: React.FC = () => {
  const frame = useCurrentFrame();
  const acc = interpolate(frame, [0, 48], [150, 3.0], { extrapolateRight: "clamp" });
  const locked = frame >= 36;
  return (
    <KitabedahStage
      shakePx={frame >= 36 && frame <= 42 ? 5 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Satelit ke-4 koreksi jam\nhingga " },
              { text: "akurat 3 meter", accent: true },
            ]}
          />
          <TelemetryBar
            value={`±${acc.toFixed(1).replace(".", ",")}`}
            unit="m"
            status={{ label: locked ? "POSISI TERKUNCI" : "KOREKSI JAM...", tone: locked ? "green" : "amber" }}
            subPill={{ label: "4 SATELIT LOCK", tone: "yellow" }}
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={0.9} offsetY={65}>
        <TrilaterationDiagram2D activeSatellites={4} phase={(frame / 30) % 1} />
      </StageViewport>
      <ImpactStamp text="TERKUNCI ±3 M!" x={540} y={530} variant="yellow" rotationDeg={-3} fontSize={58} delayFrames={34} />
    </KitabedahStage>
  );
};

// --- Scene 12a (84f, 46.72-49.50s): Rekap Checklist ---
const Scene12aRecap: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 84], [0.88, 0.94]);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "3 rahasia GPS HP " },
              { text: "tanpa internet", accent: true },
            ]}
          />
          <TelemetryBar value="±3,0" unit="m" status={{ label: "100% OFFLINE", tone: "green" }} />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetX={-240} offsetY={40}>
        <SmartphoneGpsCutaway2D cutawayProgress={0.85} activePart="gnss" signalPhase={(frame / 32) % 1} />
      </StageViewport>
      <CompactChecklistCard
        title="CARA KERJA GPS HP"
        items={[
          "Tangkap sinyal pasif 1 arah",
          "Hitung waktu tempuh jam atom",
          "4 satelit koreksi jam kuarsa",
        ]}
        x={495}
        y={790}
        delayFrames={6}
        staggerFrames={12}
      />
    </KitabedahStage>
  );
};

// --- Scene 12b (92f, 49.50-52.57s): Closing Hero ---
const Scene12bOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 92], [0.95, 1.02]);
  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Sekarang kamu tahu cara " },
              { text: "GPS HP bekerja", accent: true },
            ]}
          />
          <TelemetryBar
            value="4 / 31"
            unit="satelit"
            status={{ label: "TERKUNCI", tone: "green" }}
            subReadout="TANPA KUOTA"
          />
        </KitabedahHud>
      }
    >
      <StageViewport scale={scale} offsetX={-55} offsetY={35}>
        <SmartphoneGpsCutaway2D cutawayProgress={0.5} activePart="gnss" signalPhase={(frame / 30) % 1} />
      </StageViewport>
      <StageViewport scale={0.44} offsetX={270} offsetY={-190}>
        <GpsSatelliteCutaway2D cutawayProgress={0.5} activePart="clock" signalPhase={(frame / 28) % 1} />
      </StageViewport>
    </KitabedahStage>
  );
};

const SCENES: VideoSceneSpec[] = [
  { id: "01-hook-airplane", durationInFrames: 130, render: () => <Scene1Hook /> },
  { id: "02-tanpa-internet", durationInFrames: 91, render: () => <Scene2Question /> },
  { id: "03-kita-bongkar", durationInFrames: 29, render: () => <Scene3Bongkar /> },
  { id: "04-tidak-kirim-uplink", durationInFrames: 101, render: () => <Scene4NoUplink /> },
  { id: "05a-antena-gps", durationInFrames: 85, render: () => <Scene5aAntenna /> },
  { id: "05b-radio-fm", durationInFrames: 83, render: () => <Scene5bRadioFM /> },
  { id: "06-orbit-satelit", durationInFrames: 144, render: () => <Scene6Orbit /> },
  { id: "07-jam-atom", durationInFrames: 130, render: () => <Scene7AtomicClock /> },
  { id: "08-chip-gnss", durationInFrames: 149, render: () => <Scene8GnssChip /> },
  { id: "09-nanodetik-30cm", durationInFrames: 139, render: () => <Scene9Nanosecond /> },
  { id: "10-trilaterasi", durationInFrames: 120, render: () => <Scene10Trilateration /> },
  { id: "11a-jam-kuarsa", durationInFrames: 99, render: () => <Scene11aQuartzDrift /> },
  { id: "11b-satelit-keempat", durationInFrames: 102, render: () => <Scene11bFourthSatLock /> },
  { id: "12a-rekap", durationInFrames: 84, render: () => <Scene12aRecap /> },
  { id: "12b-outro", durationInFrames: 92, render: () => <Scene12bOutro /> },
];

export const GpsHpExplainer: React.FC = () => {
  return (
    <VideoShell
      thumbnail={<ThumbnailScene />}
      scenes={SCENES}
      words={WORDS}
      voiceoverSrc="videos/gps-hp-explainer/audio/audio_concat.wav"
      sfxCues={SFX_CUES}
    />
  );
};
