import React from "react";
import { ThumbnailFrame } from "../../core/ThumbnailFrame";
import { WordTiming } from "../../core/types";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  DossierStage,
  FoldedRedArrow,
  NewsClipping,
  RedStringNetwork,
  ShippingTag,
  StackedTabChart,
  TypewriterStrip,
} from "../../kits/investigation";
import {
  FilmStrip,
  NoirStage,
  RedStringNetwork as ViralStringNetwork,
  SilhouetteCutout,
  TypewriterStrip as ViralTypewriterStrip,
} from "../../kits/viral-case";
import {
  EditorialStage,
  EscalationBlock,
  KineticPhrase,
  STORYTELLER_PALETTE,
} from "../../kits/storyteller";

const DEMO_WORDS: WordTiming[] = [
  { word: "Ini", start: 0.1, end: 0.4 },
  { word: "contoh", start: 0.41, end: 0.8 },
  { word: "kit", start: 0.81, end: 1.1 },
  { word: "investigasi", start: 1.11, end: 2.0 },
  { word: "Lalu", start: 3.1, end: 3.5 },
  { word: "mode", start: 3.51, end: 3.9 },
  { word: "dark", start: 3.91, end: 4.3 },
  { word: "viral-case", start: 4.31, end: 5.2 },
  { word: "Dan", start: 6.1, end: 6.4 },
  { word: "editorial", start: 6.41, end: 7.0 },
  { word: "storyteller", start: 7.01, end: 7.9 },
];

const InvestigationScene: React.FC = () => (
  <DossierStage surface="manila" showFolderCrease showNewsprintPeek>
    <div style={{ position: "absolute", top: 122, left: 68 }}>
      <TypewriterStrip text="MARET 2024 · ARSIP" withTape withRedYarn delayFrames={3} />
    </div>
    <div
      style={{
        position: "absolute",
        top: 260,
        left: 64,
        right: 64,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 42,
      }}
    >
      <NewsClipping
        fallbackHeadline="Benarkah klaim viral ini didukung data resmi nasional?"
        sourceCredit="BPS.GO.ID · 2024"
        stampText="ARSIP"
        pinStyle="brass"
        style={{ width: "100%" }}
      />
      <StackedTabChart
        rows={[
          { label: "2022: 184.300" },
          { label: "2023: 385.300" },
          { label: "2024: 536.100" },
        ]}
        peakTag="ANGKA NAIK"
        delayFrames={15}
      />
      <ShippingTag text="ROLL 3 · DATA BPS 2024" delayFrames={30} />
    </div>
    <RedStringNetwork
      mode="chain"
      points={[
        { x: 100, y: 295, variant: "brass" },
        { x: 960, y: 295, variant: "brass" },
        { x: 930, y: 780, variant: "red" },
      ]}
      delayFrames={24}
    />
  </DossierStage>
);

const ViralCaseScene: React.FC = () => (
  <NoirStage beat="hook">
    <div style={{ position: "absolute", top: 124, left: 68 }}>
      <ViralTypewriterStrip text="KASUS VIRAL · BERKAS 01" withTape withRedYarn delayFrames={3} />
    </div>
    <div
      style={{
        position: "absolute",
        top: 320,
        left: 64,
        right: 64,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 44,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: 64,
        }}
      >
        <SilhouetteCutout
          nameLabel="RIZAL"
          kind="person"
          fillColor="#1C1B19"
          rimStyle="crimson"
          width={250}
          rotationDeg={-3}
        />
        <SilhouetteCutout
          nameLabel="SAKSI A"
          kind="person"
          fillColor="#2A2825"
          rimStyle="white"
          width={235}
          rotationDeg={3}
          delayFrames={12}
        />
      </div>
      <FoldedRedArrow width={300} height={116} rotationDeg={-4} delayFrames={21} />
      <FilmStrip frames={3} rotationDeg={-5} delayFrames={24} />
    </div>
    <ViralStringNetwork
      mode="chain"
      points={[
        { x: 260, y: 420, variant: "brass" },
        { x: 800, y: 440, variant: "brass" },
        { x: 540, y: 920, variant: "red" },
      ]}
      delayFrames={18}
    />
  </NoirStage>
);

const StorytellerScene: React.FC = () => (
  <EditorialStage
    backgroundColor={STORYTELLER_PALETTE.softGrey}
    accentBarColor={STORYTELLER_PALETTE.accentYellow}
  >
    <div
      style={{
        position: "absolute",
        top: 170,
        left: 72,
        right: 72,
        display: "flex",
        flexDirection: "column",
        gap: 56,
      }}
    >
      <KineticPhrase
        words={["Kalo", "kamu", "nyalain", "AC", "di", "kamar..."]}
        highlightIndices={[3]}
        fontSize={88}
      />
      <EscalationBlock
        stepTag="01 · INI NAMANYA"
        title="Siklus Refrigeran"
        description="Bukan bikin dingin, tapi mindahin panas keluar ruangan."
        accentColor={STORYTELLER_PALETTE.accentRed}
        delayFrames={16}
      />
    </div>
  </EditorialStage>
);

export const ALL_KITS_SCENES: VideoSceneSpec[] = [
  { id: "01-investigation", durationInFrames: 90, render: () => <InvestigationScene /> },
  { id: "02-viral-case", durationInFrames: 90, render: () => <ViralCaseScene /> },
  { id: "03-storyteller", durationInFrames: 90, render: () => <StorytellerScene /> },
];

export const ALL_KITS_TOTAL_FRAMES =
  1 + ALL_KITS_SCENES.reduce((sum, s) => sum + s.durationInFrames, 0);

export const DemoAllKits: React.FC = () => (
  <VideoShell
    thumbnail={
      <ThumbnailFrame
        titleLead="Semua kit"
        titleAccent="siap pakai"
        cueBadge="5 FORMAT"
        hero={
          <div
            style={{
              display: "flex",
              gap: 20,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {["INVESTIGATION", "VIRAL-CASE", "STORYTELLER"].map((tag) => (
              <div
                key={tag}
                style={{
                  backgroundColor: "#1C1B19",
                  color: "#F2EAD8",
                  padding: "16px 26px",
                  borderRadius: 14,
                  fontWeight: 800,
                  fontSize: 28,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        }
      />
    }
    scenes={ALL_KITS_SCENES}
    words={DEMO_WORDS}
    elevatedCaptionShadow
  />
);
