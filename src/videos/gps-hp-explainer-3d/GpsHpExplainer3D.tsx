import React, { useEffect, useMemo } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import rawWhisper from "../../../public/videos/gps-hp-explainer-3d/audio/vo/raw_whisper.json";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import { SfxCue } from "../../core/SfxTrack";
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
  MicroDataCard,
  PartTag,
  TelemetryBar,
} from "../../kits/explainer";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const GPS_HP_EXPLAINER_3D_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES); // 1579

const PHONE_GLB = "videos/gps-hp-explainer-3d/models/smartphone-gps.glb";
const SAT_GLB = "videos/gps-hp-explainer-3d/models/gps-satellite.glb";

const SFX_CUES: SfxCue[] = [
  { src: "videos/gps-hp-explainer-3d/audio/sfx/alert-pop.wav", atSec: 4.55, volume: 0.36 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/whoosh-open.wav", atSec: 7.38, volume: 0.42 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/rf-ping.wav", atSec: 12.1, volume: 0.34 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/rf-ping.wav", atSec: 15.0, volume: 0.30 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/whoosh-open.wav", atSec: 22.15, volume: 0.36 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/clock-tick.wav", atSec: 23.2, volume: 0.32 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/clock-tick.wav", atSec: 24.4, volume: 0.32 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/rf-ping.wav", atSec: 27.0, volume: 0.32 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/alert-pop.wav", atSec: 32.5, volume: 0.38 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/rf-ping.wav", atSec: 36.4, volume: 0.30 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/clock-tick.wav", atSec: 40.8, volume: 0.34 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/lock-chime.wav", atSec: 44.2, volume: 0.40 },
  { src: "videos/gps-hp-explainer-3d/audio/sfx/lock-chime.wav", atSec: 47.0, volume: 0.32 },
];

// Crisp procedural 3D GPS Map UI mounted flush onto the smartphone's Display_Glass plane
// Dimensions match Display_Glass in smartphone-gps.forma: width = 0.648, height = 1.408, front z = +0.064
const PhoneMapScreen3D: React.FC<{
  /** 0..1 progress of the moving blue GPS dot along the street */
  routeProgress?: number;
  /** Peel offset along +Z to stay locked to Display_Glass during cutaway */
  peelZ?: number;
  /** Opacity (0..1) */
  opacity?: number;
}> = ({ routeProgress = 0.45, peelZ = 0, opacity = 1 }) => {
  const texture = useMemo(() => {
    const W = 512;
    const H = 1112;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Map background (clean Google/Apple Maps style)
    ctx.fillStyle = "#F2F4F7";
    ctx.fillRect(0, 0, W, H);

    // Soft green park blocks
    ctx.fillStyle = "#D8EED5";
    ctx.beginPath();
    ctx.roundRect(24, 150, 155, 220, 18);
    ctx.roundRect(330, 560, 158, 250, 18);
    ctx.roundRect(35, 760, 130, 160, 16);
    ctx.fill();

    // Subtle river / canal curve
    ctx.strokeStyle = "#C3DDF9";
    ctx.lineWidth = 42;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-20, 420);
    ctx.bezierCurveTo(180, 460, 310, 320, 535, 365);
    ctx.stroke();

    // Subtle city building footprints
    ctx.fillStyle = "#E4E8EE";
    const blocks = [
      [210, 185, 88, 65],
      [325, 195, 115, 72],
      [215, 285, 75, 58],
      [48, 495, 120, 74],
      [210, 520, 92, 95],
      [210, 650, 88, 84],
      [335, 845, 125, 78],
      [195, 810, 105, 85],
    ];
    for (const [bx, by, bw, bh] of blocks) {
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 8);
      ctx.fill();
    }

    // Secondary roads (white)
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 22;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 265);
    ctx.lineTo(W, 290);
    ctx.moveTo(0, 625);
    ctx.lineTo(W, 600);
    ctx.moveTo(0, 825);
    ctx.lineTo(W, 855);
    ctx.moveTo(192, 90);
    ctx.lineTo(182, 1040);
    ctx.moveTo(318, 90);
    ctx.lineTo(312, 1040);
    ctx.stroke();

    // Main highway artery (soft yellow with subtle border)
    ctx.strokeStyle = "#E6B84C";
    ctx.lineWidth = 34;
    ctx.beginPath();
    ctx.moveTo(255, 1050);
    ctx.quadraticCurveTo(240, 640, 268, 120);
    ctx.stroke();
    ctx.strokeStyle = "#FCE38A";
    ctx.lineWidth = 26;
    ctx.stroke();

    // Active blue navigation route line
    ctx.strokeStyle = "#3E63DD";
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(255, 920);
    ctx.quadraticCurveTo(246, 660, 262, 320);
    ctx.stroke();

    // Animated blue GPS dot along route
    const t = Math.max(0, Math.min(1, routeProgress));
    const dotX = 254 + Math.sin(t * Math.PI) * 6;
    const dotY = 780 - t * 340;

    // Heading cone pointing up
    const grad = ctx.createRadialGradient(dotX, dotY, 10, dotX, dotY - 70, 95);
    grad.addColorStop(0, "rgba(62, 99, 221, 0.45)");
    grad.addColorStop(1, "rgba(62, 99, 221, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(dotX, dotY);
    ctx.arc(dotX, dotY, 95, -Math.PI * 0.72, -Math.PI * 0.28);
    ctx.closePath();
    ctx.fill();

    // Accuracy halo circle
    ctx.fillStyle = "rgba(62, 99, 221, 0.20)";
    ctx.beginPath();
    ctx.arc(dotX, dotY, 52, 0, Math.PI * 2);
    ctx.fill();

    // Crisp white border + blue GPS pin dot
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(dotX, dotY, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3E63DD";
    ctx.beginPath();
    ctx.arc(dotX, dotY, 15, 0, Math.PI * 2);
    ctx.fill();

    // Top status bar + Airplane Mode badge
    ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
    ctx.fillRect(0, 0, W, 118);

    ctx.fillStyle = "#16171B";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText("09:41", 32, 52);

    // Red OFFLINE / MODE PESAWAT pill on phone screen
    ctx.fillStyle = "#E5484D";
    ctx.beginPath();
    ctx.roundRect(148, 22, 226, 46, 23);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 21px monospace";
    ctx.textAlign = "center";
    ctx.fillText("✈ MODE PESAWAT", 261, 52);

    // Sub-banner: GPS LOCKED WITHOUT DATA
    ctx.fillStyle = "#1F2024";
    ctx.beginPath();
    ctx.roundRect(36, 940, W - 72, 124, 24);
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = "#30A46C";
    ctx.font = "bold 22px monospace";
    ctx.fillText("● GPS AKTIF (OFFLINE)", 66, 986);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 26px monospace";
    const lat = (-6.2088 - t * 0.0024).toFixed(4);
    ctx.fillText(`${lat}° S, 106.8456° E`, 66, 1034);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [Math.round(routeProgress * 45)]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  if (!texture || opacity <= 0.02) return null;

  return (
    <mesh position={[0, 0, 0.064 + peelZ]}>
      <planeGeometry args={[0.646, 1.404]} />
      <meshBasicMaterial
        map={texture}
        transparent={opacity < 0.999}
        opacity={opacity}
        toneMapped={false}
      />
    </mesh>
  );
};

// 3D Trilateration Orbital Stage: phone at center + up to 4 orbiting GPS satellites
// (Clean CAD geometry + static range spheres; zero fake moving signal rings)
const TrilaterationStage3D: React.FC<{
  activeSatellites: number;
  frame: number;
  locked?: boolean;
}> = ({ activeSatellites, frame, locked = false }) => {
  const orbitYaw = interpolate(frame, [0, 120], [-0.22, 0.22]);
  const camPos: Vec3 = [
    Math.sin(orbitYaw) * 9.2,
    2.2,
    Math.cos(orbitYaw) * 9.2,
  ];

  const satSpecs: Array<{ pos: Vec3; color: string }> = [
    { pos: [-0.95, 1.08, 0.35], color: KITABEDAH_PALETTE.blue },
    { pos: [0.95, 1.02, 0.30], color: KITABEDAH_PALETTE.green },
    { pos: [-0.92, -0.78, 0.45], color: KITABEDAH_PALETTE.amber },
    { pos: [0.92, -0.72, 0.40], color: KITABEDAH_PALETTE.red },
  ];

  return (
    <BlenderScene3D cameraPosition={camPos} cameraLookAt={[0, -0.1, 0]} fov={30}>
      <BlenderModel
        src={PHONE_GLB}
        position={[0, 0.08, 0]}
        scale={0.56}
        kitabedahLook
        parts={{
          Shell_Front: { visible: false },
          Display_Glass: { visible: false },
          GNSS_Chip: { highlightColor: locked ? KITABEDAH_PALETTE.yellow : KITABEDAH_PALETTE.blue },
        }}
      />

      <mesh position={[0, 0.08, 0.12]}>
        <sphereGeometry args={[locked ? 0.12 : 0.08, 20, 20]} />
        <meshBasicMaterial
          color={locked ? KITABEDAH_PALETTE.yellow : KITABEDAH_PALETTE.red}
          transparent
          opacity={0.85}
        />
      </mesh>

      {satSpecs.slice(0, activeSatellites).map((sat, idx) => {
        const radius = Math.hypot(sat.pos[0], sat.pos[1] - 0.08, sat.pos[2]);
        return (
          <group key={idx}>
            <BlenderModel
              src={SAT_GLB}
              position={sat.pos}
              scale={0.26}
              rotation={[0.22, -0.35 + idx * 0.45, 0]}
              kitabedahLook
            />
            <mesh position={sat.pos}>
              <sphereGeometry args={[radius, 24, 18]} />
              <meshBasicMaterial color={sat.color} wireframe transparent opacity={0.18} />
            </mesh>
          </group>
        );
      })}
    </BlenderScene3D>
  );
};

// --- Frame 0: Dedicated Thumbnail ---
const ThumbnailScene3D: React.FC = () => (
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
    <BlenderScene3D cameraPosition={[2.0, 0.85, 5.65]} cameraLookAt={[0.05, -0.08, 0]} fov={28}>
      <BlenderModel
        src={PHONE_GLB}
        position={[-0.28, -0.02, 0]}
        rotation={[0, -0.14, 0]}
        kitabedahLook
        parts={{
          Shell_Front: { positionOffset: [0, 0, 0.42], opacity: 0.25 },
          Display_Glass: { positionOffset: [0, 0, 0.42], opacity: 0.16 },
          GNSS_Chip: { highlightColor: KITABEDAH_PALETTE.yellow },
          GPS_Antenna: { highlightColor: KITABEDAH_PALETTE.yellow },
        }}
      />
      <BlenderModel
        src={SAT_GLB}
        position={[0.56, 0.62, -0.25]}
        rotation={[0.22, -0.52, -0.15]}
        scale={0.32}
        kitabedahLook
        parts={{
          Bus_Front: { visible: false },
          Atomic_Clock: { highlightColor: KITABEDAH_PALETTE.yellow },
        }}
      />
    </BlenderScene3D>
    <ImpactStamp text="TANPA KUOTA!" x={540} y={1540} variant="yellow" rotationDeg={-3} fontSize={58} />
  </KitabedahStage>
);

// --- Scene 1 (130f): HP Mode Pesawat — Pulled back cleanly in y=490..1460 ---
const Scene1Hook3D: React.FC = () => {
  const frame = useCurrentFrame();
  const lat = (-6.2088 - frame * 0.000012).toFixed(4).replace(".", ",");
  const camX = interpolate(frame, [0, 130], [2.25, 1.85]);
  const camZ = interpolate(frame, [0, 130], [6.65, 6.25]);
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
      <BlenderScene3D cameraPosition={[camX, 0.85, camZ]} cameraLookAt={[0, 0.0, 0]} fov={28}>
        <group position={[-0.14, -0.04, 0]}>
          <BlenderModel src={PHONE_GLB} kitabedahLook />
          <PhoneMapScreen3D routeProgress={interpolate(frame, [0, 130], [0.15, 0.85])} />
        </group>
      </BlenderScene3D>
      <PartTag label="MODE PESAWAT ✈" x={845} y={760} arrow="left" variant="red" delayFrames={16} />
    </KitabedahStage>
  );
};

// --- Scene 2 (91f): Kok bisa tanpa internet? ---
const Scene2Question3D: React.FC = () => {
  const frame = useCurrentFrame();
  const camZ = interpolate(frame, [0, 91], [6.45, 6.05]);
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
      <BlenderScene3D cameraPosition={[1.75, 0.78, camZ]} cameraLookAt={[0, 0.08, 0]} fov={28}>
        <group position={[0, -0.12, 0]}>
          <BlenderModel src={PHONE_GLB} kitabedahLook />
          <PhoneMapScreen3D routeProgress={interpolate(frame, [0, 91], [0.55, 0.92])} />
        </group>
      </BlenderScene3D>
      {/* Stamp placed in empty upper space between HUD and phone */}
      <ImpactStamp text="TANPA INTERNET" x={540} y={495} variant="red" rotationDeg={-4} fontSize={62} delayFrames={8} />
    </KitabedahStage>
  );
};

// --- Scene 3 (29f): "Kita bongkar!" — Peel Front Display (already transparent from frame 0, zero blink) ---
const Scene3Bongkar3D: React.FC = () => {
  const frame = useCurrentFrame();
  const peel = interpolate(frame, [0, 24], [0.15, 1.0], { extrapolateRight: "clamp" });
  const coverOpacity = interpolate(frame, [0, 24], [0.22, 0.04], { extrapolateRight: "clamp" });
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
      <BlenderScene3D cameraPosition={[1.95, 0.78, 6.05]} cameraLookAt={[0, 0.06, 0]} fov={28}>
        <group position={[0, -0.10, 0]}>
          <BlenderModel
            src={PHONE_GLB}
            kitabedahLook
            parts={{
              Shell_Front: { positionOffset: [0, 0, peel * 0.65], opacity: coverOpacity },
              Display_Glass: { positionOffset: [0, 0, peel * 0.65], opacity: coverOpacity * 0.75 },
            }}
          />
          <PhoneMapScreen3D
            routeProgress={0.85}
            peelZ={peel * 0.65}
            opacity={coverOpacity}
          />
        </group>
      </BlenderScene3D>
      <ImpactStamp text="KITA BONGKAR!" x={540} y={495} variant="yellow" rotationDeg={-3} fontSize={62} delayFrames={4} />
    </KitabedahStage>
  );
};

// --- Scene 4 (101f): HP tidak kirim sinyal ke luar angkasa ---
const Scene4NoUplink3D: React.FC = () => {
  const frame = useCurrentFrame();
  const camX = interpolate(frame, [0, 101], [1.95, 1.45]);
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
      {/* Card in empty upper whitespace, phone shifted cleanly below card & above CaptionBar */}
      <MicroDataCard
        eyebrow="ARAH KOMUNIKASI GPS"
        title="Satu arah: Satelit → HP"
        banner={{ text: "✗ HP TIDAK MENGIRIM DATA BALIK", tone: "red" }}
        width={620}
        x={230}
        y={465}
        delayFrames={12}
      />
      <BlenderScene3D cameraPosition={[camX, 0.65, 6.85]} cameraLookAt={[0, 0.14, 0]} fov={28}>
        <BlenderModel
          src={PHONE_GLB}
          position={[0, -0.18, 0]}
          kitabedahLook
          parts={{
            Shell_Front: { visible: false },
            Display_Glass: { visible: false },
            GPS_Antenna: { highlightColor: KITABEDAH_PALETTE.yellow },
          }}
        />
      </BlenderScene3D>
    </KitabedahStage>
  );
};

// --- Scene 5a (85f): Zoom ke GPS_Antenna atas HP ---
const Scene5aAntenna3D: React.FC = () => {
  const frame = useCurrentFrame();
  const camZ = interpolate(frame, [0, 85], [3.45, 2.95]);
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
      <BlenderScene3D cameraPosition={[0.95, 0.72, camZ]} cameraLookAt={[-0.02, 0.24, 0]} fov={26}>
        <BlenderModel
          src={PHONE_GLB}
          position={[0.06, -0.08, 0]}
          kitabedahLook
          parts={{
            Shell_Front: { visible: false },
            Display_Glass: { visible: false },
            GPS_Antenna: { highlightColor: KITABEDAH_PALETTE.yellow },
            RF_Coax_Cable: { highlightColor: KITABEDAH_PALETTE.blue },
          }}
        />
      </BlenderScene3D>
      <PartTag label="ANTENA GPS ATAS" x={250} y={660} arrow="right" variant="yellow" delayFrames={8} />
    </KitabedahStage>
  );
};

// --- Scene 5b (83f): Siaran radio gratis kayak radio FM ---
const Scene5bRadioFM3D: React.FC = () => {
  const frame = useCurrentFrame();
  const camX = interpolate(frame, [0, 83], [0.95, -0.65]);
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
      <BlenderScene3D cameraPosition={[camX, 0.72, 3.35]} cameraLookAt={[0, 0.28, 0]} fov={26}>
        <BlenderModel
          src={PHONE_GLB}
          position={[0, -0.12, 0]}
          kitabedahLook
          parts={{
            Shell_Front: { visible: false },
            Display_Glass: { visible: false },
            GPS_Antenna: { highlightColor: KITABEDAH_PALETTE.yellow },
          }}
        />
      </BlenderScene3D>
      <ImpactStamp text="KAYAK RADIO FM!" x={540} y={530} variant="blue" rotationDeg={2} fontSize={54} delayFrames={14} />
    </KitabedahStage>
  );
};

// --- Scene 6 (144f): 31 Satelit GPS mengorbit di 20.200 km ---
const Scene6Orbit3D: React.FC = () => {
  const frame = useCurrentFrame();
  const alt = Math.round(interpolate(frame, [0, 50], [18400, 20200], { extrapolateRight: "clamp" }));
  const rotY = interpolate(frame, [0, 144], [-0.42, 0.32]);
  const floatY = Math.sin(frame * 0.08) * 0.06;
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
      <BlenderScene3D cameraPosition={[2.6, 1.35, 6.2]} cameraLookAt={[0, -0.12, 0]} fov={28}>
        <BlenderModel
          src={SAT_GLB}
          position={[0, floatY, 0]}
          rotation={[0.14, rotY, -0.08]}
          kitabedahLook
        />
      </BlenderScene3D>
      <PartTag label="PANEL SURYA" x={235} y={680} arrow="right" variant="blue" delayFrames={14} />
      <PartTag label="12 ANTENA HELIKS" x={785} y={1320} arrow="left" variant="dark" delayFrames={36} />
    </KitabedahStage>
  );
};

// --- Scene 7 (130f): Cutaway Satelit -> Jam Atom (already transparent from frame 0, zero blink) ---
const Scene7AtomicClock3D: React.FC = () => {
  const frame = useCurrentFrame();
  const peel = interpolate(frame, [0, 30], [0.18, 1.0], { extrapolateRight: "clamp" });
  const coverOpacity = interpolate(frame, [0, 30], [0.22, 0.04], { extrapolateRight: "clamp" });
  const camZ = interpolate(frame, [0, 130], [5.1, 4.4]);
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
      <BlenderScene3D cameraPosition={[1.55, 0.72, camZ]} cameraLookAt={[0, -0.06, 0]} fov={28}>
        <BlenderModel
          src={SAT_GLB}
          position={[0, 0.04, 0]}
          rotation={[0.08, -0.22, 0]}
          kitabedahLook
          parts={{
            Bus_Front: { positionOffset: [0, 0, peel * 0.72], opacity: coverOpacity },
            Atomic_Clock: { highlightColor: KITABEDAH_PALETTE.yellow },
            Waveguide_Cable: { highlightColor: KITABEDAH_PALETTE.blue },
          }}
        />
      </BlenderScene3D>
      <PartTag label="JAM ATOM RUBIDIUM" x={260} y={640} arrow="right" variant="yellow" delayFrames={18} />
    </KitabedahStage>
  );
};

// --- Scene 8 (149f): Zoom ke GNSS_Chip menghitung selisih waktu tempuh ---
const Scene8GnssChip3D: React.FC = () => {
  const frame = useCurrentFrame();
  const camZ = interpolate(frame, [0, 149], [3.35, 2.85]);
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
      {/* Card placed in empty upper whitespace, phone zoomed below */}
      <MicroDataCard
        eyebrow="RUMUS JARAK SATELIT"
        codeStrip="Jarak = c × (t_terima − t_kirim)"
        width={680}
        x={200}
        y={465}
        delayFrames={18}
      />
      <BlenderScene3D cameraPosition={[0.75, 0.55, camZ]} cameraLookAt={[-0.08, 0.34, 0]} fov={26}>
        <BlenderModel
          src={PHONE_GLB}
          position={[0.04, -0.18, 0]}
          kitabedahLook
          parts={{
            Shell_Front: { visible: false },
            Display_Glass: { visible: false },
            GNSS_Chip: { highlightColor: KITABEDAH_PALETTE.yellow },
            RF_Coax_Cable: { highlightColor: KITABEDAH_PALETTE.blue },
          }}
        />
      </BlenderScene3D>
      <PartTag label="CHIP GNSS" x={200} y={960} arrow="right" variant="yellow" delayFrames={10} />
    </KitabedahStage>
  );
};

// --- Scene 9 (139f): Meleset 1 nanodetik = geser 30 cm ---
const Scene9Nanosecond3D: React.FC = () => {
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
      {/* Card in empty upper space, phone shifted left, stamp in open right whitespace */}
      <MicroDataCard
        eyebrow="KECEPATAN CAHAYA (c)"
        title="1 nanodetik = 30 sentimeter"
        codeStrip="10 ns meleset → ±3 meter melenceng"
        width={680}
        x={200}
        y={470}
        delayFrames={8}
      />
      <BlenderScene3D cameraPosition={[0.95, 0.55, 5.2]} cameraLookAt={[0.22, 0.22, 0]} fov={28}>
        <BlenderModel
          src={PHONE_GLB}
          position={[-0.18, -0.18, 0]}
          kitabedahLook
          parts={{
            Shell_Front: { visible: false },
            Display_Glass: { visible: false },
            TCXO_Oscillator: { highlightColor: KITABEDAH_PALETTE.red },
            Clock_Trace: { highlightColor: KITABEDAH_PALETTE.red },
          }}
        />
      </BlenderScene3D>
      <ImpactStamp text="GESER 30 CM!" x={755} y={1080} variant="red" rotationDeg={-5} fontSize={52} delayFrames={26} />
    </KitabedahStage>
  );
};

// --- Scene 10 (120f): 3D Trilateration 1 -> 2 -> 3 Satellites ---
const Scene10Trilateration3D: React.FC = () => {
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
      <TrilaterationStage3D activeSatellites={activeSats} frame={frame} />
    </KitabedahStage>
  );
};

// --- Scene 11a (99f): Zoom ke TCXO_Oscillator (jam kuarsa HP) ---
const Scene11aQuartzDrift3D: React.FC = () => {
  const frame = useCurrentFrame();
  const camZ = interpolate(frame, [0, 99], [3.35, 2.85]);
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
      <BlenderScene3D cameraPosition={[-0.65, 0.55, camZ]} cameraLookAt={[0.14, 0.24, 0]} fov={26}>
        <BlenderModel
          src={PHONE_GLB}
          position={[-0.12, -0.06, 0]}
          kitabedahLook
          parts={{
            Shell_Front: { visible: false },
            Display_Glass: { visible: false },
            TCXO_Oscillator: { highlightColor: KITABEDAH_PALETTE.red },
            Clock_Trace: { highlightColor: KITABEDAH_PALETTE.red },
          }}
        />
      </BlenderScene3D>
      <PartTag label="JAM KUARSA (TCXO)" x={810} y={840} arrow="left" variant="red" delayFrames={8} />
    </KitabedahStage>
  );
};

// --- Scene 11b (102f): Satelit ke-4 masuk -> Lock ±3 m ---
const Scene11bFourthSatLock3D: React.FC = () => {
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
      <TrilaterationStage3D activeSatellites={4} frame={frame} locked={locked} />
      <ImpactStamp text="TERKUNCI ±3 M!" x={540} y={530} variant="yellow" rotationDeg={-3} fontSize={58} delayFrames={34} />
    </KitabedahStage>
  );
};

// --- Scene 12a (84f): Rekap Checklist ---
const Scene12aRecap3D: React.FC = () => {
  const frame = useCurrentFrame();
  const rotY = interpolate(frame, [0, 84], [-0.22, 0.14]);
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
      <BlenderScene3D cameraPosition={[1.15, 0.55, 5.45]} cameraLookAt={[0.32, -0.06, 0]} fov={28}>
        <BlenderModel
          src={PHONE_GLB}
          position={[-0.36, -0.02, 0]}
          rotation={[0, rotY, 0]}
          kitabedahLook
          parts={{
            Shell_Front: { visible: false },
            Display_Glass: { visible: false },
            GNSS_Chip: { highlightColor: KITABEDAH_PALETTE.yellow },
          }}
        />
      </BlenderScene3D>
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

// --- Scene 12b (92f): Outro Hero Phone + Satellite ---
const Scene12bOutro3D: React.FC = () => {
  const frame = useCurrentFrame();
  const rotY = interpolate(frame, [0, 92], [-0.18, 0.20]);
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
      <BlenderScene3D cameraPosition={[2.0, 0.85, 5.65]} cameraLookAt={[0.05, -0.08, 0]} fov={28}>
        <BlenderModel
          src={PHONE_GLB}
          position={[-0.28, -0.02, 0]}
          rotation={[0, rotY, 0]}
          kitabedahLook
          parts={{
            Shell_Front: { positionOffset: [0, 0, 0.32], opacity: 0.28 },
            Display_Glass: { positionOffset: [0, 0, 0.32], opacity: 0.18 },
            GNSS_Chip: { highlightColor: KITABEDAH_PALETTE.yellow },
          }}
        />
        <BlenderModel
          src={SAT_GLB}
          position={[0.56, 0.62, -0.25]}
          rotation={[0.22, -0.52 + rotY, -0.15]}
          scale={0.32}
          kitabedahLook
          parts={{
            Bus_Front: { visible: false },
            Atomic_Clock: { highlightColor: KITABEDAH_PALETTE.yellow },
          }}
        />
      </BlenderScene3D>
    </KitabedahStage>
  );
};

const SCENES_3D: VideoSceneSpec[] = [
  { id: "01-hook-airplane", durationInFrames: 130, render: () => <Scene1Hook3D /> },
  { id: "02-tanpa-internet", durationInFrames: 91, render: () => <Scene2Question3D /> },
  { id: "03-kita-bongkar", durationInFrames: 29, render: () => <Scene3Bongkar3D /> },
  { id: "04-tidak-kirim-uplink", durationInFrames: 101, render: () => <Scene4NoUplink3D /> },
  { id: "05a-antena-gps", durationInFrames: 85, render: () => <Scene5aAntenna3D /> },
  { id: "05b-radio-fm", durationInFrames: 83, render: () => <Scene5bRadioFM3D /> },
  { id: "06-orbit-satelit", durationInFrames: 144, render: () => <Scene6Orbit3D /> },
  { id: "07-jam-atom", durationInFrames: 130, render: () => <Scene7AtomicClock3D /> },
  { id: "08-chip-gnss", durationInFrames: 149, render: () => <Scene8GnssChip3D /> },
  { id: "09-nanodetik-30cm", durationInFrames: 139, render: () => <Scene9Nanosecond3D /> },
  { id: "10-trilaterasi", durationInFrames: 120, render: () => <Scene10Trilateration3D /> },
  { id: "11a-jam-kuarsa", durationInFrames: 99, render: () => <Scene11aQuartzDrift3D /> },
  { id: "11b-satelit-keempat", durationInFrames: 102, render: () => <Scene11bFourthSatLock3D /> },
  { id: "12a-rekap", durationInFrames: 84, render: () => <Scene12aRecap3D /> },
  { id: "12b-outro", durationInFrames: 92, render: () => <Scene12bOutro3D /> },
];

export const GpsHpExplainer3D: React.FC = () => {
  return (
    <VideoShell
      thumbnail={<ThumbnailScene3D />}
      scenes={SCENES_3D}
      words={WORDS}
      voiceoverSrc="videos/gps-hp-explainer-3d/audio/audio_concat.wav"
      sfxCues={SFX_CUES}
    />
  );
};
