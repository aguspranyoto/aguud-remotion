import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThumbnailFrame } from "../../core/ThumbnailFrame";
import { WordTiming } from "../../core/types";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import { BlenderModel, BlenderScene3D } from "../../kits/blender";
import {
  CalloutLabel,
  ExplainerHeader,
  EXPLAINER_PALETTE,
  InfoCard,
  PaperStage,
} from "../../kits/explainer";

const MODEL_SRC = "videos/demo-explainer-3d/models/demo-ac-unit.glb";

const DEMO_WORDS: WordTiming[] = [
  { word: "Model", start: 0.1, end: 0.55 },
  { word: "Blender", start: 0.56, end: 1.05 },
  { word: "format", start: 1.06, end: 1.5 },
  { word: ".glb", start: 1.51, end: 2.0 },
  { word: "bisa", start: 2.1, end: 2.45 },
  { word: "cutaway", start: 2.46, end: 2.95 },
  { word: "dan", start: 2.96, end: 3.25 },
  { word: "animasi", start: 3.26, end: 3.9 },
  { word: "Semua", start: 4.1, end: 4.55 },
  { word: "rule", start: 4.56, end: 4.95 },
  { word: "flow.md", start: 4.96, end: 5.55 },
  { word: "otomatis", start: 5.56, end: 6.2 },
  { word: "jalan", start: 6.21, end: 6.7 },
  { word: "di", start: 6.71, end: 6.95 },
  { word: "timeline", start: 6.96, end: 7.8 },
];

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isLandscape = width > height;

  // Smooth one-way camera orbit + subtle dolly-in
  const orbitX = interpolate(frame, [0, 120], [-1.3, 1.1]);
  const dollyZ = interpolate(
    frame,
    [0, 120],
    [isLandscape ? 4.4 : 6.2, isLandscape ? 3.5 : 5.3]
  );

  // Smooth in-place cutaway on Blender's named `Front_Cover` mesh
  const cutaway = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 20, stiffness: 110 },
  });
  const coverSlideZ = interpolate(cutaway, [0, 1], [0, 0.75]);
  const coverOpacity = interpolate(cutaway, [0, 1], [1, 0.2]);

  // Continuous deterministic rotation on Blender's named `Fan_Rotor` mesh
  const fanAngle = (frame / fps) * Math.PI * 3.5;

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Model .glb"
        headlineAccent="dari Blender"
        eyebrow="EXPLAINER 3D · CUTAWAY OTOMATIS"
        badgeText="BLENDER .GLB"
        badgeTone="orange"
      />

      <BlenderScene3D
        cameraPosition={[orbitX, 0.9, dollyZ]}
        cameraLookAt={[0, -0.05, 0]}
      >
        <BlenderModel
          src={MODEL_SRC}
          matteEditorial
          parts={{
            Front_Cover: {
              positionOffset: [0, 0, coverSlideZ],
              opacity: coverOpacity,
            },
            Fan_Rotor: {
              rotationOffset: [fanAngle, 0, 0],
            },
          }}
        />
      </BlenderScene3D>

      <CalloutLabel
        number={1}
        text="COPPER COIL"
        tone="yellow"
        delayFrames={48}
        style={{
          position: "absolute",
          right: isLandscape ? 110 : 68,
          top: isLandscape ? 310 : 540,
        }}
      />

      <InfoCard
        label="WORKFLOW BLENDER"
        value=".GLB → Remotion"
        subLine="Animasi kamera & part per-frame via useCurrentFrame()"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        delayFrames={10}
        style={{
          position: "absolute",
          left: isLandscape ? 88 : 64,
          bottom: isLandscape ? 190 : 380,
          width: isLandscape ? 490 : 560,
        }}
      />
    </PaperStage>
  );
};

const Scene2: React.FC = () => {
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Semua rule"
        headlineAccent="otomatis jalan"
        eyebrow="SHARED CORE ENGINE"
        badgeText="MAX 5 DETIK"
        badgeTone="blue"
      />

      <div
        style={{
          position: "absolute",
          top: isLandscape ? 280 : 420,
          left: isLandscape ? 88 : 64,
          right: isLandscape ? 88 : 64,
          display: "grid",
          gridTemplateColumns: isLandscape ? "1fr 1fr" : "1fr",
          gap: 24,
        }}
      >
        <InfoCard
          label="FRAME 1 THUMBNAIL"
          value="Otomatis"
          subLine="Audio VO otomatis geser ke frame 1"
          accentColor={EXPLAINER_PALETTE.accentRed}
          delayFrames={4}
        />
        <InfoCard
          label="CAPTION & WATERMARK"
          value="Single Source"
          subLine="Baca raw_whisper.json · max 4 kata per bar"
          accentColor={EXPLAINER_PALETTE.coolBlue}
          delayFrames={14}
        />
      </div>
    </PaperStage>
  );
};

export const DEMO_SCENES: VideoSceneSpec[] = [
  { id: "01-blender-glb-cutaway", durationInFrames: 120, render: () => <Scene1 /> },
  { id: "02-core-rules", durationInFrames: 120, render: () => <Scene2 /> },
];

export const DEMO_TOTAL_FRAMES =
  1 + DEMO_SCENES.reduce((sum, s) => sum + s.durationInFrames, 0);

export const DemoExplainer3D: React.FC = () => {
  return (
    <VideoShell
      thumbnail={
        <ThumbnailFrame
          titleLead="Blender .glb"
          titleAccent="di Remotion"
          cueBadge="EXPLAINER 3D"
          hero={
            <div
              style={{
                width: 420,
                height: 260,
                borderRadius: 32,
                backgroundColor: EXPLAINER_PALETTE.cardWhite,
                border: `4px solid ${EXPLAINER_PALETTE.outline}`,
                boxShadow: "14px 14px 0px rgba(30,30,30,0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 280,
                  height: 36,
                  borderRadius: 12,
                  backgroundColor: EXPLAINER_PALETTE.copper,
                }}
              />
              <div
                style={{
                  width: 190,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: EXPLAINER_PALETTE.coolBlue,
                }}
              />
            </div>
          }
        />
      }
      scenes={DEMO_SCENES}
      words={DEMO_WORDS}
    />
  );
};
