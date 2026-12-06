import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThumbnailFrame } from "../../core/ThumbnailFrame";
import { WordTiming } from "../../core/types";
import { VideoShell, VideoSceneSpec } from "../../core/VideoShell";
import { BlenderScene3D } from "../../kits/blender/BlenderScene3D";
import { ExplainerHeader } from "../../kits/explainer/ExplainerHeader";
import { InfoCard } from "../../kits/explainer/InfoCard";
import { EXPLAINER_PALETTE } from "../../kits/explainer/palette";
import { PaperStage } from "../../kits/explainer/PaperStage";

/**
 * Sample procedural 3D hero block (swap with <BlenderModel src="videos/.../hero.glb" />
 * once you export a .glb from Blender).
 */
const DemoHeroBox3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const rotY = interpolate(frame, [0, 120], [-0.55, 0.75]);
  const floatY = Math.sin((frame / fps) * Math.PI * 1.4) * 0.12;

  return (
    <group
      position={[0, floatY, 0]}
      rotation={[0.22, rotY, 0]}
      scale={interpolate(pop, [0, 1], [0.6, 1])}
    >
      {/* Main casing */}
      <mesh>
        <boxGeometry args={[2.2, 1.0, 0.9]} />
        <meshStandardMaterial color="#FDFBF7" roughness={0.45} metalness={0.08} />
      </mesh>
      {/* Accent intake vent */}
      <mesh position={[0, -0.25, 0.46]}>
        <boxGeometry args={[1.85, 0.18, 0.04]} />
        <meshStandardMaterial color={EXPLAINER_PALETTE.coolBlue} roughness={0.35} />
      </mesh>
      {/* Status LED */}
      <mesh position={[0.78, 0.25, 0.46]}>
        <sphereGeometry args={[0.07, 20, 20]} />
        <meshStandardMaterial
          color={EXPLAINER_PALETTE.accentRed}
          emissive={EXPLAINER_PALETTE.accentRed}
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
};

const DEMO_WORDS: WordTiming[] = [
  { word: "Pipeline", start: 0.1, end: 0.55 },
  { word: "baru", start: 0.56, end: 0.9 },
  { word: "pakai", start: 0.91, end: 1.3 },
  { word: "Remotion", start: 1.31, end: 1.9 },
  { word: "siap", start: 2.0, end: 2.4 },
  { word: "gabung", start: 2.41, end: 2.85 },
  { word: "aset", start: 2.86, end: 3.3 },
  { word: "Blender", start: 3.31, end: 3.9 },
  { word: "3D", start: 4.1, end: 4.6 },
  { word: "langsung", start: 4.61, end: 5.15 },
  { word: "di", start: 5.16, end: 5.45 },
  { word: "timeline", start: 5.46, end: 6.1 },
  { word: "selamat!", start: 6.2, end: 6.75 },
  { word: "template", start: 6.76, end: 7.25 },
  { word: "sudah", start: 7.26, end: 7.55 },
  { word: "jalan", start: 7.56, end: 7.95 },
];

const Scene1: React.FC = () => {
  const { width, height } = useVideoConfig();
  const isLandscape = width > height;

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Siap gabung"
        headlineAccent="Blender 3D"
        eyebrow="PIPELINE BARU · REMOTION"
        badgeText="ILUSTRASI 3D"
        badgeTone="orange"
      />

      <BlenderScene3D cameraPosition={[0, 0.5, isLandscape ? 4.8 : 8.2]}>
        <DemoHeroBox3D />
      </BlenderScene3D>

      <InfoCard
        label="FORMAT SUPPORT"
        value=".GLB + MP4"
        subLine="Real-time Three.js atau pre-render Blender"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        delayFrames={10}
        style={{
          position: "absolute",
          left: isLandscape ? 88 : 64,
          bottom: isLandscape ? 220 : 380,
          width: isLandscape ? 460 : 540,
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
  { id: "01-blender-stage", durationInFrames: 120, render: () => <Scene1 /> },
  { id: "02-core-rules", durationInFrames: 120, render: () => <Scene2 /> },
];

export const DEMO_TOTAL_FRAMES =
  1 + DEMO_SCENES.reduce((sum, s) => sum + s.durationInFrames, 0);

export const DemoExplainer3D: React.FC = () => {
  return (
    <VideoShell
      thumbnail={
        <ThumbnailFrame
          titleLead="Template"
          titleAccent="Remotion"
          titleTail="siap pakai"
          cueBadge="BLENDER READY"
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
                  backgroundColor: EXPLAINER_PALETTE.coolBlue,
                }}
              />
              <div
                style={{
                  width: 190,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: EXPLAINER_PALETTE.highlightYellow,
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
