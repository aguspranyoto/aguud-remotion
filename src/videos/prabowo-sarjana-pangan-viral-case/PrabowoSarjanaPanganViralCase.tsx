import React from "react";
import { Freeze, Img, staticFile, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/prabowo-sarjana-pangan-viral-case/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  ArchivalCutout,
  COLLAGE_SWATCHES,
  CutoutStat,
  FoldedRedArrow,
  MilestoneCard,
  NewsClipping,
  NoirStage,
  RubberStamp,
  ScrapbookEnding,
  SilhouetteCutout,
  StackedTabChart,
  TornBanner,
  TypewriterStrip,
  WallCalendarFlip,
  computeBreathing,
  computeEntrance,
} from "../../kits/viral-case";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const PRABOWO_SARJANA_PANGAN_VIRAL_CASE_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const ASSETS = {
  newsClipping:
    "videos/prabowo-sarjana-pangan-viral-case/assets/news-clipping.png",
  togaCutout:
    "videos/prabowo-sarjana-pangan-viral-case/assets/toga-diploma-cutout.png",
  riceBowl:
    "videos/prabowo-sarjana-pangan-viral-case/assets/rice-paddy-bowl.jpg",
  fertilizerSoil:
    "videos/prabowo-sarjana-pangan-viral-case/assets/fertilizer-sack.jpg",
  podiumMic: "videos/prabowo-sarjana-pangan-viral-case/assets/podium-mic.jpg",
  smartphoneDebate:
    "videos/prabowo-sarjana-pangan-viral-case/assets/smartphone-debate.jpg",
  briefcaseCv:
    "videos/prabowo-sarjana-pangan-viral-case/assets/briefcase-cv.jpg",
} as const;

const SFX_CUES: SfxCue[] = [
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav",
    atSec: 0.15,
    volume: 0.35,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav",
    atSec: 5.76,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav",
    atSec: 15.68,
    volume: 0.35,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav",
    atSec: 28.48,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav",
    atSec: 36.64,
    volume: 0.36,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav",
    atSec: 42.08,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav",
    atSec: 49.28,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav",
    atSec: 56.0,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav",
    atSec: 64.0,
    volume: 0.35,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav",
    atSec: 78.4,
    volume: 0.35,
  },
];

/**
 * Floating transparent PNG paper-collage sticker cutout (from offline rembg)
 * with white paper-rim drop shadow, entrance overshoot, and gentle breathing.
 */
const StickerCutout: React.FC<{
  src: string;
  width: number;
  rotationDeg?: number;
  delayFrames?: number;
  entranceFrom?: "L" | "R" | "T" | "B";
  style?: React.CSSProperties;
}> = ({
  src,
  width,
  rotationDeg = -2,
  delayFrames = 6,
  entranceFrom = "B",
  style,
}) => {
  const frame = useCurrentFrame();
  const ent = computeEntrance(frame, {
    mode: "pop_settle",
    from: entranceFrom,
    delayFrames,
    durationFrames: 12,
    baseRotate: rotationDeg,
    spinDeg: 5,
    distancePx: 220,
  });
  const breath = computeBreathing(frame, delayFrames + 4, 0.6, 0.01);

  if (ent.opacity <= 0.01) return null;

  return (
    <div
      style={{
        display: "inline-block",
        width,
        opacity: ent.opacity,
        transform: `translate(${ent.translateX.toFixed(1)}px, ${ent.translateY.toFixed(1)}px) scale(${(ent.scale * breath.scaleMult).toFixed(4)}) rotate(${(ent.rotate + breath.rotateDelta).toFixed(2)}deg)`,
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          filter:
            "drop-shadow(0 0 6px #FAF6EC) drop-shadow(0 0 2px #FAF6EC) drop-shadow(10px 16px 20px rgba(8, 6, 4, 0.62))",
        }}
      />
    </div>
  );
};

/**
 * Frame 0 dedicated silent thumbnail (wrapped in Freeze so every element is settled).
 */
const ThumbnailScene: React.FC = () => (
  <Freeze frame={18}>
    <NoirStage beat="hook" cameraMove="static" scrapsVariant={0}>
      <TornBanner
        lead="BUAT APA JADI"
        accent="SARJANA?"
        sealText="VIRAL"
        delayFrames={0}
      />
      <div style={{ position: "absolute", top: 410, left: 80, width: 700 }}>
        <NewsClipping
          imageSrc={ASSETS.newsClipping}
          sourceCredit="JAWA POS SOLO BALAPAN · 2026"
          stampText="GEGER"
          pinStyle="tape"
          rotationDeg={-2.2}
          delayFrames={0}
        />
      </div>
      <div style={{ position: "absolute", top: 1090, right: 64 }}>
        <StickerCutout
          src={ASSETS.togaCutout}
          width={420}
          rotationDeg={7}
          delayFrames={0}
        />
      </div>
      <div style={{ position: "absolute", top: 1180, left: 72 }}>
        <TypewriterStrip
          text="PANGAN VS PENDIDIKAN"
          withTape
          withRedYarn
          delayFrames={0}
        />
      </div>
    </NoirStage>
  </Freeze>
);

const SCENES: VideoSceneSpec[] = [
  // Line 1a (0.00 -> 3.00s = 90f) — WIDE hook: TornBanner + solo balapan news clipping
  {
    id: "01a-hook-wide",
    durationInFrames: 90,
    render: () => (
      <NoirStage beat="hook" cameraMove="push_in" scrapsVariant={0}>
        <TornBanner
          lead="BUAT APA JADI"
          accent="SARJANA?"
          sealText="VIRAL"
          delayFrames={2}
        />
        <div style={{ position: "absolute", top: 430, left: 90, width: 900 }}>
          <NewsClipping
            imageSrc={ASSETS.newsClipping}
            sourceCredit="JAWA POS SOLO BALAPAN · 2026"
            stampText="GEGER"
            pinStyle="tape"
            rotationDeg={-1.5}
            delayFrames={6}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 1b (3.00 -> 5.76s = 83f) — CLOSE hook: Toga cutout -> arrow -> Rice bowl
  {
    id: "01b-hook-close",
    durationInFrames: 83,
    render: () => (
      <NoirStage beat="hook" cameraMove="pan" scrapsVariant={1}>
        <div style={{ position: "absolute", top: 180, left: 100 }}>
          <StickerCutout
            src={ASSETS.togaCutout}
            width={480}
            rotationDeg={-5}
            delayFrames={3}
            entranceFrom="L"
          />
        </div>
        <div style={{ position: "absolute", top: 610, left: 450 }}>
          <FoldedRedArrow
            width={200}
            height={92}
            rotationDeg={90}
            delayFrames={10}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 780,
            right: 85,
            width: 580,
            height: 400,
          }}
        >
          <ArchivalCutout
            imageSrc={ASSETS.riceBowl}
            rimStyle="white"
            fastener="tape"
            rotationDeg={3}
            delayFrames={14}
            entranceFrom="R"
            style={{ width: 580, height: 400 }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1290,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="SARJANA VS MAKAN?"
            withTape
            withRedYarn
            delayFrames={18}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 2a (5.76 -> 9.09s = 100f) — WIDE context: Pidato Wisuda + calendar 2026
  {
    id: "02a-source-clip",
    durationInFrames: 100,
    render: () => (
      <NoirStage beat="context" cameraMove="tilt" scrapsVariant={1}>
        <TornBanner lead="PIDATO" accent="WISUDA" delayFrames={2} />
        <div style={{ position: "absolute", top: 470, left: 170 }}>
          <WallCalendarFlip
            years={["2024", "2025", "2026"]}
            footer="6 DESEMBER 2026"
            rotationDeg={-3}
            delayFrames={8}
            style={{ transform: "scale(1.38)", transformOrigin: "top left" }}
          />
        </div>
        <div style={{ position: "absolute", top: 1040, right: 86 }}>
          <MilestoneCard
            lead="DES"
            year="2026"
            rotationDeg={3}
            delayFrames={16}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1320,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="JAWA POS SOLO BALAPAN"
            withTape
            delayFrames={20}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 2b (9.09 -> 12.42s = 100f) — CLOSE context: Stage mic + Bandung UKRI
  {
    id: "02b-campus-stage",
    durationInFrames: 100,
    render: () => (
      <NoirStage beat="context" cameraMove="pull_out" scrapsVariant={2}>
        <div style={{ position: "absolute", top: 180, left: 86 }}>
          <TypewriterStrip
            text="BANDUNG · SIDANG SENAT"
            withTape
            delayFrames={3}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 330,
            left: 110,
            width: 860,
            height: 680,
          }}
        >
          <ArchivalCutout
            imageSrc={ASSETS.podiumMic}
            rimStyle="white"
            fastener="brass"
            rotationDeg={-1.8}
            delayFrames={6}
            style={{ width: 860, height: 680 }}
          />
        </div>
        <div style={{ position: "absolute", top: 1080, right: 80 }}>
          <RubberStamp text="WISUDA UKRI" rotationDeg={-6} delayFrames={16} />
        </div>
        <div style={{ position: "absolute", top: 1240, left: 80 }}>
          <TypewriterStrip
            text="UNIVERSITAS KEBANGSAAN RI"
            withTape
            withRedYarn
            delayFrames={20}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 2c (12.42 -> 15.68s = 97f) — DETAIL context: NewsClipping zoom + stamp 6 DES 2026
  {
    id: "02c-news-detail",
    durationInFrames: 97,
    render: () => (
      <NoirStage beat="context" cameraMove="parallax" scrapsVariant={3}>
        <div style={{ position: "absolute", top: 220, left: 65, width: 950 }}>
          <NewsClipping
            imageSrc={ASSETS.newsClipping}
            sourceCredit="SOLO BALAPAN · 7 DES 2026"
            stampText="ARSIP"
            pinStyle="brass"
            rotationDeg={1.4}
            delayFrames={4}
          />
        </div>
        <div style={{ position: "absolute", top: 1220, right: 90 }}>
          <RubberStamp
            text="6 DES 2026"
            variant="seal"
            delayFrames={16}
            style={{ transform: "scale(1.2)" }}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 3a (15.68 -> 19.18s = 105f) — WIDE context: 438 Wisudawan + Silhouette
  {
    id: "03a-graduates-stat",
    durationInFrames: 105,
    render: () => (
      <NoirStage beat="context" cameraMove="push_in" scrapsVariant={0}>
        <TornBanner lead="DI DEPAN" accent="WISUDAWAN" delayFrames={2} />
        <div style={{ position: "absolute", top: 430, left: 90 }}>
          <CutoutStat
            value="438"
            label="WISUDAWAN UKRI"
            color={COLLAGE_SWATCHES.stampRed}
            delayFrames={8}
          />
        </div>
        <div style={{ position: "absolute", top: 820, right: 110 }}>
          <SilhouetteCutout
            nameLabel="WISUDAWAN"
            fillColor="#1C1B19"
            rimStyle="white"
            width={280}
            rotationDeg={3}
            delayFrames={14}
          />
        </div>
        <div style={{ position: "absolute", top: 1020, left: 100 }}>
          <SilhouetteCutout
            nameLabel="PRABOWO"
            fillColor="#1C1B19"
            rimStyle="crimson"
            width={260}
            rotationDeg={-3}
            delayFrames={18}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 3b (19.18 -> 22.56s = 102f) — CLOSE context: Rice bowl + Pangan Fondasi Utama
  {
    id: "03b-food-foundation",
    durationInFrames: 102,
    render: () => (
      <NoirStage beat="context" cameraMove="pan" scrapsVariant={2}>
        <div style={{ position: "absolute", top: 165, left: 76 }}>
          <TypewriterStrip
            text="PANGAN = FONDASI UTAMA"
            withTape
            withRedYarn
            delayFrames={3}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 340,
            left: 110,
            width: 860,
            height: 620,
          }}
        >
          <ArchivalCutout
            imageSrc={ASSETS.riceBowl}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={-1.5}
            delayFrames={6}
            style={{ width: 860, height: 620 }}
          />
        </div>
        <div style={{ position: "absolute", top: 1060, right: 90 }}>
          <RubberStamp text="PRIORITAS" rotationDeg={-7} delayFrames={15} />
        </div>
        <div style={{ position: "absolute", top: 1240, left: 86 }}>
          <TypewriterStrip
            text="KEBUTUHAN PALING DASAR"
            withTape
            delayFrames={20}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 4a (22.56 -> 25.56s = 90f) — WIDE context: Mandiri Pangan + Rice seedlings
  {
    id: "04a-fertilizer-wide",
    durationInFrames: 90,
    render: () => (
      <NoirStage beat="context" cameraMove="tilt" scrapsVariant={3}>
        <TornBanner lead="MANDIRI" accent="PANGAN" delayFrames={2} />
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 130,
            width: 820,
            height: 760,
          }}
        >
          <ArchivalCutout
            imageSrc={ASSETS.fertilizerSoil}
            rimStyle="white"
            fastener="tape"
            rotationDeg={1.6}
            delayFrames={6}
            style={{ width: 820, height: 760 }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1260,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="DISTRIBUSI PUPUK PETANI"
            withTape
            withRedYarn
            delayFrames={16}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 4b (25.56 -> 28.48s = 87f) — CLOSE context: Pupuk Kunci Panen
  {
    id: "04b-harvest-close",
    durationInFrames: 87,
    render: () => (
      <NoirStage beat="context" cameraMove="pull_out" scrapsVariant={0}>
        <div style={{ position: "absolute", top: 240, left: 96 }}>
          <CutoutStat
            value="PUPUK"
            label="KUNCI PRODUKTIVITAS"
            color={COLLAGE_SWATCHES.ink}
            delayFrames={4}
          />
        </div>
        <div style={{ position: "absolute", top: 610, left: 440 }}>
          <FoldedRedArrow
            width={200}
            height={92}
            rotationDeg={90}
            delayFrames={11}
          />
        </div>
        <div style={{ position: "absolute", top: 820, right: 110 }}>
          <MilestoneCard
            lead="PANEN"
            year="PETANI"
            rotationDeg={-3}
            delayFrames={16}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1220,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="TIDAK BOLEH TERHAMBAT"
            withTape
            delayFrames={20}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 5a (28.48 -> 32.58s = 123f) — WIDE context: Integritas Sarjana + Toga cutout
  {
    id: "05a-integrity-wide",
    durationInFrames: 123,
    render: () => (
      <NoirStage beat="context" cameraMove="parallax" scrapsVariant={1}>
        <TornBanner lead="INTEGRITAS" accent="SARJANA" delayFrames={2} />
        <div style={{ position: "absolute", top: 440, left: 210 }}>
          <StickerCutout
            src={ASSETS.togaCutout}
            width={660}
            rotationDeg={-3}
            delayFrames={7}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1120,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="JUJUR, BUKAN SEKADAR PINTAR"
            withTape
            withRedYarn
            delayFrames={16}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 5b (32.58 -> 36.64s = 122f) — CLOSE context: Prabowo -> arrow -> Sarjana + Stamp
  {
    id: "05b-academic-close",
    durationInFrames: 122,
    render: () => (
      <NoirStage beat="context" cameraMove="push_in" scrapsVariant={2}>
        <div style={{ position: "absolute", top: 200, left: 76 }}>
          <TypewriterStrip
            text="PESAN MORAL AKADEMIK"
            withTape
            delayFrames={3}
          />
        </div>
        <div style={{ position: "absolute", top: 380, left: 90 }}>
          <SilhouetteCutout
            nameLabel="PRABOWO"
            fillColor="#1C1B19"
            rimStyle="white"
            width={250}
            rotationDeg={-2}
            delayFrames={6}
          />
        </div>
        <div style={{ position: "absolute", top: 530, left: 400 }}>
          <FoldedRedArrow width={220} height={96} delayFrames={12} />
        </div>
        <div style={{ position: "absolute", top: 380, right: 90 }}>
          <SilhouetteCutout
            nameLabel="SARJANA"
            fillColor="#1C1B19"
            rimStyle="white"
            width={250}
            rotationDeg={2}
            delayFrames={16}
          />
        </div>
        <div style={{ position: "absolute", top: 1020, left: 100 }}>
          <RubberStamp text="AKHLAK & ILMU" rotationDeg={-5} delayFrames={22} />
        </div>
      </NoirStage>
    ),
  },

  // Line 6a (36.64 -> 39.41s = 83f) — WIDE conflict: Debat Panas + Smartphone
  {
    id: "06a-viral-clash",
    durationInFrames: 83,
    render: () => (
      <NoirStage
        beat="conflict"
        cameraMove="pan"
        impactFrame={10}
        scrapsVariant={2}
      >
        <TornBanner
          lead="DEBAT"
          accent="PANAS"
          sealText="MEDSOS"
          delayFrames={2}
        />
        <div
          style={{
            position: "absolute",
            top: 430,
            left: 110,
            width: 860,
            height: 640,
          }}
        >
          <ArchivalCutout
            imageSrc={ASSETS.smartphoneDebate}
            rimStyle="crimson"
            fastener="tape"
            rotationDeg={-2}
            delayFrames={6}
            style={{ width: 860, height: 640 }}
          />
        </div>
        <div style={{ position: "absolute", top: 1170, right: 86 }}>
          <RubberStamp text="VIRAL" variant="seal" delayFrames={14} />
        </div>
      </NoirStage>
    ),
  },

  // Line 6b (39.41 -> 42.08s = 80f) — CLOSE conflict: Quote + Pro Kontra stamp + Warganet
  {
    id: "06b-quote-stamp",
    durationInFrames: 80,
    render: () => (
      <NoirStage
        beat="conflict"
        cameraMove="tilt"
        impactFrame={8}
        scrapsVariant={3}
      >
        <div
          style={{
            position: "absolute",
            top: 230,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="BUAT APA JADI SARJANA?"
            withTape
            withRedYarn
            fontSize={36}
            delayFrames={3}
          />
        </div>
        <div style={{ position: "absolute", top: 500, left: 140 }}>
          <SilhouetteCutout
            nameLabel="WARGANET"
            fillColor="#1C1B19"
            rimStyle="crimson"
            width={280}
            rotationDeg={-3}
            delayFrames={8}
          />
        </div>
        <div style={{ position: "absolute", top: 640, right: 100 }}>
          <RubberStamp text="PRO KONTRA" rotationDeg={-9} delayFrames={14} />
        </div>
        <div style={{ position: "absolute", top: 1160, left: 96 }}>
          <TypewriterStrip
            text="RAMAI DI LINI MASA"
            withTape
            delayFrames={18}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 7a (42.08 -> 45.68s = 108f) — WIDE conflict: Kritik Publik + Pengamat
  {
    id: "07a-critics-wide",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict" cameraMove="pull_out" scrapsVariant={0}>
        <TornBanner lead="KRITIK" accent="PUBLIK" delayFrames={2} />
        <div style={{ position: "absolute", top: 460, left: 100 }}>
          <SilhouetteCutout
            nameLabel="PENGAMAT"
            fillColor="#1C1B19"
            rimStyle="white"
            width={270}
            rotationDeg={-2}
            delayFrames={8}
          />
        </div>
        <div style={{ position: "absolute", top: 500, right: 90 }}>
          <MilestoneCard
            lead="MOMEN"
            year="WISUDA"
            rotationDeg={3}
            delayFrames={14}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1140,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="DINILAI MENGECILKAN KULIAH"
            withTape
            withRedYarn
            delayFrames={20}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 7b (45.68 -> 49.28s = 108f) — CLOSE conflict: Toga cutout + Sensitif stamp
  {
    id: "07b-graduation-close",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict" cameraMove="parallax" scrapsVariant={1}>
        <div style={{ position: "absolute", top: 200, left: 86 }}>
          <TypewriterStrip
            text="HARI SELEBRASI KELULUSAN"
            withTape
            delayFrames={3}
          />
        </div>
        <div style={{ position: "absolute", top: 390, left: 190 }}>
          <StickerCutout
            src={ASSETS.togaCutout}
            width={680}
            rotationDeg={4}
            delayFrames={7}
          />
        </div>
        <div style={{ position: "absolute", top: 1030, right: 90 }}>
          <RubberStamp text="SENSITIF" rotationDeg={-7} delayFrames={16} />
        </div>
      </NoirStage>
    ),
  },

  // Line 8a (49.28 -> 52.64s = 101f) — WIDE data: Perut vs Pendidikan + StackedTabChart
  {
    id: "08a-parallel-wide",
    durationInFrames: 101,
    render: () => (
      <NoirStage beat="data" cameraMove="push_in" scrapsVariant={3}>
        <TornBanner lead="PERUT VS" accent="PENDIDIKAN" delayFrames={2} />
        <div
          style={{
            position: "absolute",
            top: 520,
            left: 72,
            right: 72,
          }}
        >
          <StackedTabChart
            rows={[
              { label: "KETAHANAN PANGAN", widthRatio: 0.92 },
              { label: "RISET & PENDIDIKAN", widthRatio: 0.92 },
            ]}
            peakTag="JALAN BERIRINGAN"
            delayFrames={8}
            staggerFrames={10}
          />
        </div>
        <div style={{ position: "absolute", top: 1120, left: 90 }}>
          <TypewriterStrip
            text="BUKAN UNTUK DIBENTURKAN"
            withTape
            withRedYarn
            delayFrames={22}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 8b (52.64 -> 56.00s = 101f) — CLOSE data: Podium mic + Negara Modern
  {
    id: "08b-modern-state",
    durationInFrames: 101,
    render: () => (
      <NoirStage beat="data" cameraMove="pan" scrapsVariant={0}>
        <div style={{ position: "absolute", top: 185, left: 86 }}>
          <TypewriterStrip
            text="SYARAT NEGARA MAJU"
            withTape
            delayFrames={3}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 340,
            left: 110,
            width: 860,
            height: 680,
          }}
        >
          <ArchivalCutout
            imageSrc={ASSETS.podiumMic}
            rimStyle="white"
            fastener="tape"
            rotationDeg={1.5}
            delayFrames={6}
            style={{ width: 860, height: 680 }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1130,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="PANGAN & RISET HARUS SEJALAN"
            withTape
            withRedYarn
            delayFrames={16}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 9a (56.00 -> 60.00s = 120f) — WIDE data: Lapangan Kerja + Briefcase CV
  {
    id: "09a-jobs-wide",
    durationInFrames: 120,
    render: () => (
      <NoirStage beat="data" cameraMove="tilt" scrapsVariant={1}>
        <TornBanner lead="LAPANGAN" accent="KERJA" delayFrames={2} />
        <div
          style={{
            position: "absolute",
            top: 430,
            left: 100,
            width: 880,
            height: 540,
          }}
        >
          <ArchivalCutout
            imageSrc={ASSETS.briefcaseCv}
            rimStyle="white"
            fastener="brass"
            rotationDeg={-1.6}
            delayFrames={6}
            style={{ width: 880, height: 540 }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1100,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="TANTANGAN LULUSAN BARU"
            withTape
            withRedYarn
            delayFrames={16}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 9b (60.00 -> 64.00s = 120f) — CLOSE data: Stat Kerja + Kesenjangan
  {
    id: "09b-jobs-close",
    durationInFrames: 120,
    render: () => (
      <NoirStage beat="data" cameraMove="pull_out" scrapsVariant={2}>
        <div style={{ position: "absolute", top: 240, left: 96 }}>
          <CutoutStat
            value="KERJA"
            label="MASALAH UTAMA SARJANA"
            color={COLLAGE_SWATCHES.stampRed}
            delayFrames={4}
          />
        </div>
        <div style={{ position: "absolute", top: 610, left: 440 }}>
          <FoldedRedArrow
            width={200}
            height={92}
            rotationDeg={90}
            delayFrames={12}
          />
        </div>
        <div style={{ position: "absolute", top: 820, right: 90 }}>
          <RubberStamp text="LOWONGAN SEMPIT" rotationDeg={-6} delayFrames={16} />
        </div>
        <div style={{ position: "absolute", top: 1120, left: 86 }}>
          <TypewriterStrip
            text="GELAR BELUM TENTU TERSERAP"
            withTape
            delayFrames={22}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 10a (64.00 -> 67.60s = 108f) — WIDE digital: Realisme Pemimpin + Pendukung
  {
    id: "10a-supporters-wide",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="digital" cameraMove="parallax" scrapsVariant={1}>
        <TornBanner
          lead="REALISME"
          accent="PEMIMPIN"
          sealText="PRO"
          delayFrames={2}
        />
        <div style={{ position: "absolute", top: 470, left: 100 }}>
          <SilhouetteCutout
            nameLabel="PENDUKUNG"
            fillColor="#1A2736"
            rimStyle="white"
            width={270}
            rotationDeg={-2}
            delayFrames={8}
          />
        </div>
        <div style={{ position: "absolute", top: 510, right: 90 }}>
          <MilestoneCard
            lead="KRISIS"
            year="GLOBAL"
            rotationDeg={3}
            delayFrames={14}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1140,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="ANTISIPASI ANCAMAN PANGAN"
            withTape
            withRedYarn
            delayFrames={20}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 10b (67.60 -> 71.20s = 108f) — CLOSE digital: Rice bowl + Swasembada
  {
    id: "10b-global-food",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="digital" cameraMove="push_in" scrapsVariant={2}>
        <div style={{ position: "absolute", top: 185, left: 86 }}>
          <TypewriterStrip
            text="KETAHANAN PANGAN NASIONAL"
            withTape
            delayFrames={3}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 340,
            left: 110,
            width: 860,
            height: 620,
          }}
        >
          <ArchivalCutout
            imageSrc={ASSETS.riceBowl}
            rimStyle="white"
            fastener="tape"
            rotationDeg={-1.8}
            delayFrames={6}
            style={{ width: 860, height: 620 }}
          />
        </div>
        <div style={{ position: "absolute", top: 1040, right: 86 }}>
          <RubberStamp text="SWASEMBADA" rotationDeg={-6} delayFrames={16} />
        </div>
        <div style={{ position: "absolute", top: 1220, left: 86 }}>
          <TypewriterStrip
            text="RAKYAT TIDAK BOLEH LAPAR"
            withTape
            withRedYarn
            delayFrames={20}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 11a (71.20 -> 74.80s = 108f) — WIDE digital: Kampus Membumi + Rice seedlings
  {
    id: "11a-grounded-campus",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="digital" cameraMove="pan" scrapsVariant={3}>
        <TornBanner lead="KAMPUS" accent="MEMBUMI" delayFrames={2} />
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 130,
            width: 820,
            height: 740,
          }}
        >
          <ArchivalCutout
            imageSrc={ASSETS.fertilizerSoil}
            rimStyle="white"
            fastener="brass"
            rotationDeg={1.4}
            delayFrames={6}
            style={{ width: 820, height: 740 }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1240,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip
            text="SOLUSI NYATA SEKTOR TANI"
            withTape
            withRedYarn
            delayFrames={16}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 11b (74.80 -> 78.40s = 108f) — CLOSE digital: Two sides StackedTabChart
  {
    id: "11b-two-sides",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="digital" cameraMove="tilt" scrapsVariant={0}>
        <div style={{ position: "absolute", top: 200, left: 86 }}>
          <TypewriterStrip
            text="DUA SUDUT PANDANG PUBLIK"
            withTape
            delayFrames={3}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 480,
            left: 72,
            right: 72,
          }}
        >
          <StackedTabChart
            rows={[
              { label: "KRITIK: RISET & KERJA", widthRatio: 0.9 },
              { label: "PRO: PANGAN & TANI", widthRatio: 0.9 },
            ]}
            peakTag="DUA KEPENTINGAN"
            delayFrames={8}
            staggerFrames={10}
          />
        </div>
        <div style={{ position: "absolute", top: 1080, right: 90 }}>
          <RubberStamp text="DISKURSUS" rotationDeg={-6} delayFrames={20} />
        </div>
      </NoirStage>
    ),
  },

  // Line 12a (78.40 -> 82.66s = 128f) — CLOSE verdict: Perut kenyang & kepala pintar
  {
    id: "12a-balance-close",
    durationInFrames: 128,
    render: () => (
      <NoirStage beat="verdict" cameraMove="pull_out" sunburst scrapsVariant={2}>
        <div style={{ position: "absolute", top: 165, left: 68 }}>
          <TypewriterStrip
            text="PERUT KENYANG & KEPALA PINTAR"
            withTape
            withRedYarn
            delayFrames={3}
          />
        </div>
        <TornBanner
          lead="KEDUANYA"
          accent="SAMA PENTING"
          sealText="FAKTA"
          delayFrames={8}
          style={{ top: 430 }}
        />
        <div style={{ position: "absolute", top: 820, left: 100 }}>
          <CutoutStat
            value="PANGAN"
            label="FONDASI HIDUP"
            color={COLLAGE_SWATCHES.stampRed}
            delayFrames={14}
          />
        </div>
        <div style={{ position: "absolute", top: 820, right: 100 }}>
          <CutoutStat
            value="ILMU"
            label="MASA DEPAN"
            color={COLLAGE_SWATCHES.ink}
            delayFrames={20}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 12b (82.66 -> 87.00s = 130f) — STATIC PAYOFF: ScrapbookEnding
  {
    id: "12b-verdict-payoff",
    durationInFrames: 130,
    render: () => (
      <NoirStage beat="verdict" cameraMove="static" sunburst scrapsVariant={1}>
        <ScrapbookEnding
          cards={[
            {
              imageSrc: ASSETS.newsClipping,
              caption: "PIDATO UKRI",
              rotationDeg: -6,
            },
            {
              imageSrc: ASSETS.podiumMic,
              caption: "6 DES 2026",
              rotationDeg: 5,
            },
            {
              imageSrc: ASSETS.smartphoneDebate,
              caption: "DEBAT PUBLIK",
              rotationDeg: 4,
            },
            {
              imageSrc: ASSETS.briefcaseCv,
              caption: "MASA DEPAN",
              rotationDeg: -5,
            },
          ]}
          headline="PANGAN & ILMU SAMA PENTING"
          subline="SUMBER: JAWA POS SOLO BALAPAN · 2026"
          delayFrames={3}
        />
      </NoirStage>
    ),
  },
];

export const PrabowoSarjanaPanganViralCase: React.FC = () => (
  <VideoShell
    thumbnail={<ThumbnailScene />}
    scenes={SCENES}
    words={WORDS}
    voiceoverSrc="videos/prabowo-sarjana-pangan-viral-case/audio/audio_concat.wav"
    sfxCues={SFX_CUES}
    elevatedCaptionShadow
  />
);
