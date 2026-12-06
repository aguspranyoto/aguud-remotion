import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import { WordTiming } from "../../core/types";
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

const SCENE_FRAMES = 90; // 3s per scene (well under 5s flow.md limit)
export const DEMO_KITABEDAH_TOTAL_FRAMES = 1 + SCENE_FRAMES * 3; // 271 frames

const DEMO_WORDS: WordTiming[] = [
  { word: "Meteran", start: 0.1, end: 0.5 },
  { word: "PDAM", start: 0.5, end: 0.9 },
  { word: "nggak", start: 0.9, end: 1.2 },
  { word: "pakai", start: 1.2, end: 1.6 },
  { word: "internet.", start: 1.6, end: 2.4 },
  { word: "Di", start: 3.1, end: 3.3 },
  { word: "dalamnya", start: 3.3, end: 3.8 },
  { word: "ada", start: 3.8, end: 4.1 },
  { word: "kopling", start: 4.1, end: 4.6 },
  { word: "magnet", start: 4.6, end: 5.2 },
  { word: "tembus", start: 5.2, end: 5.6 },
  { word: "dinding.", start: 5.6, end: 6.0 },
  { word: "Satu", start: 6.2, end: 6.6 },
  { word: "kubik", start: 6.6, end: 7.1 },
  { word: "itu", start: 7.1, end: 7.4 },
  { word: "1.000", start: 7.4, end: 8.0 },
  { word: "liter.", start: 8.0, end: 8.8 },
];

const MeterVisual: React.FC<{
  scale: number;
  offsetY?: number;
  cutawayOpacity?: number;
}> = ({ scale, offsetY = 0, cutawayOpacity = 1 }) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${offsetY}px) scale(${scale.toFixed(3)})`,
      }}
    >
      <Img
        src={staticFile("videos/demo-kitabedah-explainer/meter-base-2000.webp")}
        style={{
          width: "125%",
          height: "auto",
          objectFit: "contain",
          opacity: cutawayOpacity,
        }}
      />
    </div>
  );
};

const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const cubic = (1234.412 + frame * 0.00015).toFixed(4).replace(".", ",");
  const camScale = interpolate(frame, [0, SCENE_FRAMES], [1.0, 1.07]);

  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Tanpa listrik, tanpa\ninternet: " },
              { text: "kok PDAM tahu?", accent: true },
            ]}
          />
          <TelemetryBar
            value={`0${cubic}`}
            unit="m³"
            status={{ label: "KERAN DIBUKA", tone: "green" }}
          />
        </KitabedahHud>
      }
    >
      <MeterVisual scale={camScale} offsetY={170} />
      <ImpactStamp
        text="TANPA INTERNET"
        x={540}
        y={560}
        variant="red"
        rotationDeg={-6}
        fontSize={72}
        delayFrames={12}
      />
    </KitabedahStage>
  );
};

const Scene2Cutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const rpm = Math.round(interpolate(frame, [0, SCENE_FRAMES], [1700, 6510]));
  const kmh = Math.round(interpolate(frame, [0, SCENE_FRAMES], [0, 32]));
  const camScale = interpolate(frame, [0, SCENE_FRAMES], [1.18, 1.32]);

  const samples = Array.from({ length: Math.max(2, Math.floor(frame / 3) + 2) }, (_, i) => {
    const t = i / 30;
    return 1700 + Math.min(1, t * 1.4) * 4810;
  });

  return (
    <KitabedahStage
      shakePx={frame >= 38 && frame <= 46 ? 6 : 0}
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "Kopling " },
              { text: "magnet", accent: true },
              { text: " tembus dinding" },
            ]}
          />
          <TelemetryBar
            value={rpm.toLocaleString("id-ID")}
            unit="rpm"
            alert={rpm > 5500}
            sparkline={{
              points: samples,
              totalSlots: 32,
              min: 1200,
              max: 7200,
              thresholds: [
                { value: 6500, label: "nahan", color: KITABEDAH_PALETTE.red },
                { value: 1700, label: "1.700" },
              ],
            }}
            status={{ label: "GERAK LAMBAT", tone: "amber" }}
            subReadout={`${kmh} km/h`}
          />
        </KitabedahHud>
      }
    >
      <MeterVisual scale={camScale} offsetY={140} />
      <PartTag label="2 PUTARAN" x={370} y={760} arrow="none" variant="yellow" delayFrames={8} />
      <PartTag label="MAGNET" x={330} y={870} arrow="right" variant="blue" delayFrames={18} />
      <PartTag label="BALING-BALING" x={320} y={980} arrow="right" variant="dark" delayFrames={28} />
      <ImpactStamp
        text="GIGIT!"
        x={380}
        y={1320}
        variant="yellow"
        rotationDeg={-7}
        fontSize={92}
        delayFrames={38}
      />
    </KitabedahStage>
  );
};

const Scene3DataCard: React.FC = () => {
  const frame = useCurrentFrame();
  const cubic = (1234.414 + frame * 0.0001).toFixed(4).replace(".", ",");
  const camScale = interpolate(frame, [0, SCENE_FRAMES], [1.08, 1.14]);

  return (
    <KitabedahStage
      hud={
        <KitabedahHud>
          <KitabedahHeader
            segments={[
              { text: "1 m³ = " },
              { text: "1.000 liter", accent: true },
            ]}
          />
          <TelemetryBar
            value={`0${cubic}`}
            unit="m³"
            status={{ label: "KERAN DIBUKA", tone: "green" }}
            subPill={{ label: "1,16 : 1", tone: "yellow" }}
          />
        </KitabedahHud>
      }
    >
      <MeterVisual scale={camScale} offsetY={260} />
      <MicroDataCard
        x={56}
        y={430}
        width={470}
        eyebrow="DI DALAM OTAK METERAN"
        codeStrip="5174 2093 8816 0452"
        banner={{ text: "DITOLAK: kode cek nggak cocok", tone: "red" }}
        delayFrames={6}
      />
      <CompactChecklistCard
        x={560}
        y={430}
        title="CEK SEBELUM BELI"
        items={["Pemberat", "Katup pengaman", "Pengunci tutup"]}
        delayFrames={16}
      />
    </KitabedahStage>
  );
};

const ThumbnailKitabedah: React.FC = () => (
  <KitabedahStage
    hud={
      <KitabedahHud>
        <KitabedahHeader
          segments={[
            { text: "Tanpa listrik, tanpa\ninternet: " },
            { text: "kok PDAM tahu?", accent: true },
          ]}
        />
        <TelemetryBar
          value="01234,4124"
          unit="m³"
          status={{ label: "KERAN DIBUKA", tone: "green" }}
        />
      </KitabedahHud>
    }
  >
    <MeterVisual scale={1.08} offsetY={170} />
  </KitabedahStage>
);

export const DemoKitabedahExplainer: React.FC = () => {
  const scenes: VideoSceneSpec[] = [
    {
      id: "01-hook",
      durationInFrames: SCENE_FRAMES,
      render: () => <Scene1Hook />,
    },
    {
      id: "02-cutaway",
      durationInFrames: SCENE_FRAMES,
      render: () => <Scene2Cutaway />,
    },
    {
      id: "03-cards",
      durationInFrames: SCENE_FRAMES,
      render: () => <Scene3DataCard />,
    },
  ];

  return (
    <VideoShell
      thumbnail={<ThumbnailKitabedah />}
      scenes={scenes}
      words={DEMO_WORDS}
    />
  );
};
