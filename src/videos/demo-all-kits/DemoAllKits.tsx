import React from "react";
import { ThumbnailFrame } from "../../core/ThumbnailFrame";
import { WordTiming } from "../../core/types";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  CollageStage,
  CutoutStat,
  INVESTIGATION_BEATS,
  NewsClipping,
  TornBanner,
} from "../../kits/investigation";
import {
  NoirStage,
  SilhouetteCutout,
  TornBanner as ViralTornBanner,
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
  <CollageStage backgroundColor={INVESTIGATION_BEATS.hook.ground}>
    <TornBanner lead="FAKTA ATAU" accent="HOAKS?" />
    <div
      style={{
        position: "absolute",
        top: 390,
        left: 72,
        right: 72,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 36,
      }}
    >
      <NewsClipping
        fallbackHeadline="Benarkah klaim viral ini didukung data resmi nasional?"
        sourceCredit="BPS.GO.ID · 2024"
        stampText="CEK FAKTA"
        style={{ width: "100%" }}
      />
      <CutoutStat value="68%" label="ANGKA TERCATAT" delayFrames={14} />
    </div>
  </CollageStage>
);

const ViralCaseScene: React.FC = () => (
  <NoirStage beat="conflict" sunburst>
    <ViralTornBanner lead="KASUS" accent="VIRAL" />
    <div
      style={{
        position: "absolute",
        top: 470,
        left: 64,
        right: 64,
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
        width={250}
        rotationDeg={-3}
      />
      <SilhouetteCutout
        nameLabel="KUCING"
        kind="cat"
        fillColor="#C83226"
        width={220}
        rotationDeg={3}
        delayFrames={12}
      />
    </div>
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
