import React from "react";
import { Freeze, Img, staticFile, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/dimas-kanjeng-viral-case/audio/vo/raw_whisper.json";
import { COURIER_PRIME } from "../../core/fonts";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  ARCHIVAL_DESK_ASSETS,
  ArchivalCutout,
  BrassPushpin,
  COLLAGE_SWATCHES,
  CutoutStat,
  DossierFolderCover,
  FilmStrip,
  FoldedRedArrow,
  MilestoneCard,
  NewsClipping,
  NoirStage,
  RedStringNetwork,
  RubberStamp,
  ScrapbookEnding,
  ShippingTag,
  SilhouetteCutout,
  StackedTabChart,
  TornBanner,
  TornMapFissure,
  TypewriterStrip,
  WallCalendarFlip,
  computeBreathing,
  computeEntrance,
} from "../../kits/viral-case";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const DIMAS_KANJENG_VIRAL_CASE_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const NEWS_CLIPPING_SRC =
  "videos/dimas-kanjeng-viral-case/assets/news-clipping.png";

const PHOTOS = {
  cash: "videos/dimas-kanjeng-viral-case/assets/photos/cash-stack.jpg",
  crowd: "videos/dimas-kanjeng-viral-case/assets/photos/crowd-gathering.jpg",
  sugarcane: "videos/dimas-kanjeng-viral-case/assets/photos/sugarcane-field.jpg",
  policeRaid: "videos/dimas-kanjeng-viral-case/assets/photos/police-raid.jpg",
  reservoir: "videos/dimas-kanjeng-viral-case/assets/photos/reservoir-lake.jpg",
  gavel: "videos/dimas-kanjeng-viral-case/assets/photos/court-gavel.jpg",
  prison: "videos/dimas-kanjeng-viral-case/assets/photos/prison-bars.jpg",
  vintageTv: "videos/dimas-kanjeng-viral-case/assets/photos/vintage-tv.jpg",
} as const;

const SFX_CUES: SfxCue[] = [
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav",
    atSec: 0.15,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav",
    atSec: 9.6,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav",
    atSec: 19.84,
    volume: 0.36,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav",
    atSec: 33.92,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav",
    atSec: 39.04,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav",
    atSec: 46.24,
    volume: 0.36,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav",
    atSec: 51.2,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav",
    atSec: 58.56,
    volume: 0.34,
  },
  {
    src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav",
    atSec: 66.2,
    volume: 0.34,
  },
];

/**
 * Vintage map cutout with crisp scissor-cut paper border, halftone contrast,
 * brass pushpins & taut crimson string.
 */
const RealVintageMapCutout: React.FC<{
  title: string;
  mode: "hub" | "route";
  delayFrames?: number;
  style?: React.CSSProperties;
}> = ({ title, mode, delayFrames = 6, style }) => {
  const frame = useCurrentFrame();
  const ent = computeEntrance(frame, {
    mode: "fly_in",
    from: "L",
    delayFrames,
    durationFrames: 12,
    baseRotate: -1.4,
    spinDeg: 3,
    distancePx: 240,
  });
  const breath = computeBreathing(frame, 11, 0.45, 0.006);

  if (ent.opacity <= 0.01) return null;

  const hubPoints = [
    { x: 460, y: 310, variant: "red" as const },
    { x: 140, y: 150, variant: "brass" as const },
    { x: 240, y: 450, variant: "brass" as const },
    { x: 350, y: 120, variant: "brass" as const },
    { x: 670, y: 140, variant: "brass" as const },
    { x: 780, y: 270, variant: "brass" as const },
    { x: 700, y: 460, variant: "brass" as const },
  ];

  const routePoints = [
    { x: 720, y: 290, variant: "brass" as const },
    { x: 470, y: 250, variant: "brass" as const },
    { x: 210, y: 360, variant: "red" as const },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: 920,
        height: 560,
        backgroundColor: "#D8C3A5",
        border: `8px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
        boxShadow: COLLAGE_SWATCHES.deepPaperShadow,
        opacity: ent.opacity,
        transform: `translate(${ent.translateX.toFixed(1)}px, ${ent.translateY.toFixed(1)}px) scale(${(ent.scale * breath.scaleMult).toFixed(4)}) rotate(${(ent.rotate + breath.rotateDelta).toFixed(2)}deg)`,
        overflow: "hidden",
        ...style,
      }}
    >
      <Img
        src={staticFile(ARCHIVAL_DESK_ASSETS.vintageMap)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "saturate(0.45) contrast(1.12)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 18,
          left: 18,
          backgroundColor: COLLAGE_SWATCHES.newsprint,
          border: `3px solid ${COLLAGE_SWATCHES.ink}`,
          padding: "6px 14px",
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: "0.08em",
          color: COLLAGE_SWATCHES.ink,
          boxShadow: "3px 5px 10px rgba(0,0,0,0.3)",
        }}
      >
        {title}
      </div>

      {mode === "hub" ? (
        <div
          style={{
            position: "absolute",
            left: 486,
            top: 294,
            backgroundColor: COLLAGE_SWATCHES.newsprint,
            padding: "5px 14px",
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize: 19,
            color: COLLAGE_SWATCHES.ink,
            boxShadow: "3px 5px 10px rgba(0,0,0,0.34)",
          }}
        >
          PROBOLINGGO
        </div>
      ) : (
        <>
          <div
            style={{
              position: "absolute",
              left: 650,
              top: 318,
              backgroundColor: COLLAGE_SWATCHES.newsprint,
              padding: "5px 14px",
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 18,
              color: COLLAGE_SWATCHES.ink,
              boxShadow: "3px 5px 10px rgba(0,0,0,0.32)",
            }}
          >
            PROBOLINGGO
          </div>
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 392,
              backgroundColor: COLLAGE_SWATCHES.stampRed,
              padding: "6px 14px",
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 18,
              color: COLLAGE_SWATCHES.cutoutEdge,
              boxShadow: "3px 5px 10px rgba(0,0,0,0.38)",
            }}
          >
            WONOGIRI · WADUK
          </div>
        </>
      )}

      <RedStringNetwork
        mode={mode === "hub" ? "hub" : "chain"}
        hubIndex={0}
        points={mode === "hub" ? hubPoints : routePoints}
        width={920}
        height={560}
        delayFrames={delayFrames + 8}
        staggerFrames={4}
        pinSize={24}
      />
    </div>
  );
};

/**
 * Dedicated Thumbnail Frame (frame 0, silent, no caption bar, watermark drawn last).
 * Bold vox-director torn-paper collage poster.
 */
const ThumbnailScene: React.FC = () => (
  <Freeze frame={28}>
    <NoirStage beat="hook" cameraMove="static" sunburst confetti={false} scraps scrapsVariant={0}>
      <TornBanner lead="DIMAS KANJENG" accent="GANDA UANG" sealText="2016" delayFrames={0} />

      <div style={{ position: "absolute", top: 375, left: 64, width: 620 }}>
        <NewsClipping
          imageSrc={NEWS_CLIPPING_SRC}
          sourceCredit="ANTARA · 2017"
          stampText="KASUS VIRAL"
          pinStyle="tape"
          rotationDeg={-2.4}
          delayFrames={0}
        />
      </div>

      <div style={{ position: "absolute", top: 1020, right: 64, width: 500, height: 320 }}>
        <ArchivalCutout
          imageSrc={PHOTOS.cash}
          rimStyle="white"
          fastener="tape"
          rotationDeg={3}
          delayFrames={0}
          style={{ width: 500, height: 320 }}
        />
      </div>

      <div style={{ position: "absolute", top: 820, left: 82 }}>
        <SilhouetteCutout
          nameLabel="DIMAS KANJENG"
          kind="person"
          fillColor="#1C1B19"
          rimStyle="crimson"
          width={255}
          rotationDeg={-3}
          delayFrames={0}
        />
      </div>
    </NoirStage>
  </Freeze>
);

/**
 * 20 Vox-Director Mixed-Media Paper-Collage Scenes
 * Synced frame-accurately to raw_whisper.json (every scene <= 150 frames; total = 2062 + 1).
 * Alternating WIDE (TornBanner) -> CLOSE/DETAIL (no TornBanner) + anti-monotony cameraMove.
 */
const SCENES: VideoSceneSpec[] = [
  // Line 1 (0.0 -> 4.8s = 144f) — WIDE hook: bold TornBanner + real news clipping + seal
  {
    id: "01a-hook-dossier",
    durationInFrames: 144,
    render: () => (
      <NoirStage beat="hook" cameraMove="push_in" impactFrame={8} scrapsVariant={0}>
        <TornBanner lead="GANDA UANG" accent="BERUJUNG MAUT" sealText="2016" delayFrames={2} />
        <div style={{ position: "absolute", top: 380, left: 100, width: 790 }}>
          <NewsClipping
            imageSrc={NEWS_CLIPPING_SRC}
            sourceCredit="ANTARA NEWS · 2017"
            stampText="KASUS VIRAL"
            pinStyle="tape"
            rotationDeg={-1.6}
            delayFrames={8}
          />
        </div>
        <div style={{ position: "absolute", top: 1320, left: 170 }}>
          <ShippingTag text="2 SANTRI TEWAS DIBUNUH" rotationDeg={2} delayFrames={24} />
        </div>
      </NoirStage>
    ),
  },

  // Line 2 (4.8 -> 9.6s = 144f) — CLOSE/DETAIL: cash cutout + Dimas Kanjeng silhouette + TIPUAN seal
  {
    id: "01b-hook-trick",
    durationInFrames: 144,
    render: () => (
      <NoirStage beat="hook" cameraMove="parallax" impactFrame={28} scrapsVariant={1}>
        <div style={{ position: "absolute", top: 145, left: 68 }}>
          <TypewriterStrip text="TAAT PRIBADI · BALIK JUBAH" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 280, right: 56, width: 780, height: 500 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.cash}
            rimStyle="white"
            fastener="tape"
            tornEdge
            entrance="fly_in"
            entranceFrom="R"
            rotationDeg={2}
            delayFrames={6}
            style={{ width: 780, height: 500 }}
          />
        </div>
        <div style={{ position: "absolute", top: 590, left: 72 }}>
          <SilhouetteCutout
            nameLabel="DIMAS KANJENG"
            kind="person"
            fillColor="#1C1B19"
            rimStyle="crimson"
            width={290}
            rotationDeg={-2.5}
            delayFrames={14}
          />
        </div>
        <div style={{ position: "absolute", top: 840, left: 530 }}>
          <FoldedRedArrow width={175} height={84} rotationDeg={90} delayFrames={20} />
        </div>
        <div style={{ position: "absolute", top: 1060, left: 485 }}>
          <RubberStamp variant="seal" text="TIPUAN!" delayFrames={26} />
        </div>
        <div style={{ position: "absolute", top: 1245, right: 76 }}>
          <FilmStrip frames={3} rotationDeg={-4} delayFrames={34} />
        </div>
      </NoirStage>
    ),
  },

  // Line 3a (9.6 -> 12.4s = 84f) — WIDE context: TornBanner + dossier folder + 2016 milestone
  {
    id: "02a-kompas-2016",
    durationInFrames: 84,
    render: () => (
      <NoirStage beat="context" cameraMove="pan" scrapsVariant={2}>
        <TornBanner lead="AWAL KASUS" accent="TAHUN 2016" delayFrames={2} />
        <div style={{ position: "absolute", top: 430, left: 76 }}>
          <DossierFolderCover title={"CATATAN\nKOMPAS\n2016"} rotationDeg={-6} delayFrames={8} />
        </div>
        <div style={{ position: "absolute", top: 520, right: 70 }}>
          <MilestoneCard lead="TAHUN" year="2016" rotationDeg={2.8} delayFrames={14} />
        </div>
        <div style={{ position: "absolute", top: 1080, left: 190 }}>
          <ShippingTag text="SUMBER: KOMPAS.COM · 2016" rotationDeg={-2} delayFrames={22} />
        </div>
      </NoirStage>
    ),
  },

  // Line 3b (12.4 -> 15.2s = 84f) — CLOSE/DETAIL: vintage map hub + crowd photo
  {
    id: "02b-probolinggo-map",
    durationInFrames: 84,
    render: () => (
      <NoirStage beat="context" cameraMove="pull_out" scrapsVariant={3}>
        <div style={{ position: "absolute", top: 145, left: 68 }}>
          <TypewriterStrip text="PADEPOKAN PROBOLINGGO" withTape withRedYarn delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 270, left: 80 }}>
          <RealVintageMapCutout title="JAWA TIMUR · RIBUAN PENGIKUT" mode="hub" delayFrames={6} />
        </div>
        <div style={{ position: "absolute", top: 870, right: 68, width: 640, height: 420 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.crowd}
            rimStyle="white"
            fastener="brass"
            entrance="fly_in"
            entranceFrom="R"
            rotationDeg={2.6}
            delayFrames={16}
            style={{ width: 640, height: 420 }}
          />
        </div>
        <div style={{ position: "absolute", top: 1210, left: 84 }}>
          <TypewriterStrip text="RIBUAN PENGIKUT" withTape rotationDeg={-3} delayFrames={24} />
        </div>
      </NoirStage>
    ),
  },

  // Line 4 (15.2 -> 19.84s = 139f) — WIDE context: TornBanner + cash photo + stacked step chart
  {
    id: "02c-mahar-chart",
    durationInFrames: 139,
    render: () => (
      <NoirStage beat="context" cameraMove="tilt" scrapsVariant={0}>
        <TornBanner lead="SETORAN MAHAR" accent="MILIARAN" delayFrames={2} />
        <div style={{ position: "absolute", top: 370, left: 68, width: 610, height: 390 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.cash}
            rimStyle="white"
            fastener="tape"
            entrance="fly_in"
            entranceFrom="L"
            rotationDeg={-2.8}
            delayFrames={8}
            style={{ width: 610, height: 390 }}
          />
        </div>
        <div style={{ position: "absolute", top: 760, left: 64, right: 64 }}>
          <StackedTabChart
            rows={[
              { label: "TAHAP 1: JUTAAN RUPIAH" },
              { label: "TAHAP 2: PULUHAN JUTA" },
              { label: "TAHAP 3: RATUSAN JUTA" },
              { label: "PUNCAK: MILIARAN RUPIAH" },
            ]}
            peakTag="JANJI BERLIPAT GANDA"
            delayFrames={16}
            staggerFrames={8}
          />
        </div>
        <div style={{ position: "absolute", top: 1280, left: 100 }}>
          <FilmStrip frames={3} rotationDeg={-3} delayFrames={42} />
        </div>
      </NoirStage>
    ),
  },

  // Line 5a (19.84 -> 23.3s = 104f) — WIDE conflict: TornBanner + crowd + 2 labeled silhouettes
  {
    id: "03a-insiders",
    durationInFrames: 104,
    render: () => (
      <NoirStage beat="conflict" cameraMove="push_in" scrapsVariant={1}>
        <TornBanner lead="DUA ORANG" accent="DALAM" sealText="SAKSI" delayFrames={2} />
        <div style={{ position: "absolute", top: 380, left: 80, width: 920, height: 420 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.crowd}
            rimStyle="white"
            fastener="tape"
            rotationDeg={-1}
            delayFrames={6}
            style={{ width: 920, height: 420 }}
          />
        </div>
        <div style={{ position: "absolute", top: 720, left: 110 }}>
          <SilhouetteCutout
            nameLabel="ISMAIL HIDAYAH"
            kind="person"
            fillColor="#1C1B19"
            rimStyle="white"
            width={275}
            rotationDeg={-3}
            delayFrames={12}
          />
        </div>
        <div style={{ position: "absolute", top: 735, right: 110 }}>
          <SilhouetteCutout
            nameLabel="ABDUL GANI"
            kind="person"
            fillColor="#262421"
            rimStyle="white"
            width={275}
            rotationDeg={3}
            delayFrames={18}
          />
        </div>
        <RedStringNetwork
          mode="chain"
          points={[
            { x: 250, y: 820, variant: "brass" },
            { x: 830, y: 835, variant: "brass" },
          ]}
          delayFrames={24}
        />
      </NoirStage>
    ),
  },

  // Line 5b (23.3 -> 26.72s = 103f) — CLOSE/DETAIL: TornMapFissure crimson chasm + DIBUNGKAM seal
  {
    id: "03b-silenced-fissure",
    durationInFrames: 103,
    render: () => (
      <TornMapFissure maxGapPx={136} delayFrames={6}>
        <div style={{ position: "absolute", top: 155, left: 64 }}>
          <TypewriterStrip text="BONGKAR PENIPUAN" withTape delayFrames={9} />
        </div>
        <div style={{ position: "absolute", top: 510, right: 64 }}>
          <TypewriterStrip
            text="NYAWA DIHABISI"
            withTape
            withRedYarn
            rotationDeg={2}
            delayFrames={21}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 860,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <RubberStamp variant="seal" text="DIBUNGKAM" delayFrames={28} />
        </div>
        <BrassPushpin x={540} y={420} size={30} delayFrames={15} variant="brass" />
        <BrassPushpin x={540} y={770} size={30} delayFrames={24} variant="brass" />
      </TornMapFissure>
    ),
  },

  // Line 6a (26.72 -> 30.32s = 108f) — WIDE conflict: TornBanner + sugarcane photo + Ismail silhouette
  {
    id: "03c-ismail-2015",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict" cameraMove="parallax" scrapsVariant={2}>
        <TornBanner lead="KEBUN TEBU" accent="PROBOLINGGO" delayFrames={2} />
        <div style={{ position: "absolute", top: 370, left: 74, width: 930, height: 520 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.sugarcane}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={-1.4}
            delayFrames={6}
            style={{ width: 930, height: 520 }}
          />
        </div>
        <div style={{ position: "absolute", top: 800, left: 100 }}>
          <SilhouetteCutout
            nameLabel="ISMAIL HIDAYAH"
            kind="person"
            fillColor="#1C1B19"
            rimStyle="crimson"
            width={240}
            rotationDeg={-2.5}
            delayFrames={15}
          />
        </div>
        <div style={{ position: "absolute", top: 900, right: 90 }}>
          <MilestoneCard lead="TAHUN" year="2015" rotationDeg={2.5} delayFrames={21} />
        </div>
      </NoirStage>
    ),
  },

  // Line 6b (30.32 -> 33.92s = 108f) — CLOSE/DETAIL: police autopsy folder -> arrow -> raid photo
  {
    id: "03d-ismail-exhumed",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict" cameraMove="pull_out" impactFrame={30} scrapsVariant={3}>
        <div style={{ position: "absolute", top: 145, left: 68 }}>
          <TypewriterStrip text="MAKAM DIBONGKAR POLISI" withTape withRedYarn delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 280, left: 96 }}>
          <DossierFolderCover
            title={"BERKAS\nOTOPSI\nPOLISI"}
            rotationDeg={-5}
            delayFrames={6}
            style={{ minHeight: 360 }}
          />
        </div>
        <div style={{ position: "absolute", top: 530, left: 480 }}>
          <FoldedRedArrow width={170} height={82} rotationDeg={42} delayFrames={16} />
        </div>
        <div style={{ position: "absolute", top: 690, right: 70, width: 720, height: 460 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.policeRaid}
            rimStyle="white"
            fastener="brass"
            entrance="fly_in"
            entranceFrom="R"
            rotationDeg={2}
            delayFrames={20}
            style={{ width: 720, height: 460 }}
          />
        </div>
        <div style={{ position: "absolute", top: 1120, left: 96 }}>
          <RubberStamp text="BUKTI FORENSIK" rotationDeg={-8} delayFrames={30} />
        </div>
      </NoirStage>
    ),
  },

  // Line 7a (33.92 -> 36.48s = 77f) — WIDE data: TornBanner + vintage route map + folded arrow
  {
    id: "04a-gani-route",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="data" cameraMove="pan" scrapsVariant={0}>
        <TornBanner lead="KORBAN KEDUA" accent="LINTAS PROVINSI" delayFrames={2} />
        <div style={{ position: "absolute", top: 380, left: 80 }}>
          <RealVintageMapCutout title="RUTE PEMBUANGAN · JATIM → JATENG" mode="route" delayFrames={8} />
          <div style={{ position: "absolute", left: 320, top: 155 }}>
            <FoldedRedArrow width={250} height={94} rotationDeg={172} delayFrames={18} />
          </div>
        </div>
        <div style={{ position: "absolute", top: 1020, left: 160 }}>
          <ShippingTag text="PROBOLINGGO → WADUK GAJAH MUNGKUR" delayFrames={24} />
        </div>
      </NoirStage>
    ),
  },

  // Line 7b (36.48 -> 39.04s = 76f) — CLOSE/DETAIL: reservoir photo + Abdul Gani silhouette
  {
    id: "04b-gani-wonogiri",
    durationInFrames: 76,
    render: () => (
      <NoirStage beat="data" cameraMove="push_in" scrapsVariant={1}>
        <div style={{ position: "absolute", top: 145, left: 68 }}>
          <TypewriterStrip text="WADUK GAJAH MUNGKUR · 2016" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 270, left: 74, width: 930, height: 550 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.reservoir}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={1.4}
            delayFrames={6}
            style={{ width: 930, height: 550 }}
          />
        </div>
        <div style={{ position: "absolute", top: 750, right: 100 }}>
          <SilhouetteCutout
            nameLabel="ABDUL GANI"
            kind="person"
            fillColor="#1C1B19"
            rimStyle="crimson"
            width={240}
            rotationDeg={2.5}
            delayFrames={15}
          />
        </div>
        <div style={{ position: "absolute", top: 960, left: 88 }}>
          <ShippingTag text="LOKASI: WONOGIRI · 2016" rotationDeg={-3} delayFrames={21} />
        </div>
        <div style={{ position: "absolute", top: 1110, left: 100 }}>
          <FilmStrip frames={3} rotationDeg={-4} delayFrames={27} />
        </div>
      </NoirStage>
    ),
  },

  // Line 8a (39.04 -> 42.64s = 108f) — WIDE data: TornBanner + vintage TV + wall calendar
  {
    id: "04c-makassar-loss",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="data" cameraMove="tilt" scrapsVariant={2}>
        <TornBanner lead="LAPORAN" accent="MAKASSAR" delayFrames={2} />
        <div style={{ position: "absolute", top: 380, left: 74, width: 640, height: 470 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.vintageTv}
            rimStyle="white"
            fastener="tape"
            entrance="fly_in"
            entranceFrom="L"
            rotationDeg={-2}
            delayFrames={8}
            style={{ width: 640, height: 470 }}
          />
        </div>
        <div style={{ position: "absolute", top: 740, right: 76 }}>
          <WallCalendarFlip years={["2015", "2016"]} footer="LAPORAN MEDIA" rotationDeg={3.5} delayFrames={16} />
        </div>
        <div style={{ position: "absolute", top: 1080, left: 88 }}>
          <ShippingTag text="1 KORBAN ASAL MAKASSAR" rotationDeg={-2} delayFrames={24} />
        </div>
      </NoirStage>
    ),
  },

  // Line 8b (42.64 -> 46.24s = 108f) — CLOSE/DETAIL: RP 200 M CutoutStat + cash + stacked chart
  {
    id: "04d-200-billion",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="data" cameraMove="parallax" impactFrame={14} scrapsVariant={3}>
        <div style={{ position: "absolute", top: 145, left: 68 }}>
          <TypewriterStrip text="SKALA KERUGIAN" withTape withRedYarn delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 270, right: 64, width: 680, height: 440 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.cash}
            rimStyle="white"
            fastener="brass"
            rotationDeg={2.2}
            delayFrames={6}
            style={{ width: 680, height: 440 }}
          />
        </div>
        <div style={{ position: "absolute", top: 340, left: 64 }}>
          <CutoutStat
            value="RP 200 M"
            label="RUGI 1 KORBAN"
            color={COLLAGE_SWATCHES.stampRed}
            delayFrames={12}
          />
        </div>
        <div style={{ position: "absolute", top: 800, left: 64, right: 64 }}>
          <StackedTabChart
            rows={[
              { label: "SETORAN AWAL: JUTAAN" },
              { label: "AKUMULASI: MILIARAN" },
              { label: "1 KORBAN: RP 200 MILIAR" },
            ]}
            peakTag="ANGKA FANTASTIS"
            delayFrames={20}
            staggerFrames={8}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 9 (46.24 -> 51.2s = 149f) — WIDE digital: TornBanner + police raid + 22 SEP 2016 + red arrow
  {
    id: "05a-raid-2016",
    durationInFrames: 149,
    render: () => (
      <NoirStage beat="digital" cameraMove="push_in" impactFrame={34} scrapsVariant={0}>
        <TornBanner lead="DIGEREBEK" accent="POLISI" sealText="2016" delayFrames={2} />
        <div style={{ position: "absolute", top: 410, left: 72, width: 880, height: 550 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.policeRaid}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={-1}
            delayFrames={8}
            style={{ width: 880, height: 550 }}
          />
        </div>
        <div style={{ position: "absolute", top: 310, right: 64 }}>
          <MilestoneCard lead="22 SEP" year="2016" rotationDeg={4} delayFrames={16} />
        </div>
        <div style={{ position: "absolute", top: 470, left: 100 }}>
          <FoldedRedArrow width={280} height={116} rotationDeg={28} delayFrames={24} />
        </div>
        <div style={{ position: "absolute", top: 1050, right: 90 }}>
          <RubberStamp variant="seal" text="TERTANGKAP" delayFrames={32} />
        </div>
      </NoirStage>
    ),
  },

  // Line 10a (51.2 -> 54.9s = 111f) — CLOSE/DETAIL: gavel + PUTUSAN folder + 18 THN CutoutStat
  {
    id: "05b-verdict-18",
    durationInFrames: 111,
    render: () => (
      <NoirStage beat="digital" cameraMove="pull_out" impactFrame={22} scrapsVariant={1}>
        <div style={{ position: "absolute", top: 145, left: 68 }}>
          <TypewriterStrip text="CATATAN ANTARA · 2017" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 270, right: 68, width: 720, height: 470 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.gavel}
            rimStyle="white"
            fastener="brass"
            entrance="fly_in"
            entranceFrom="R"
            rotationDeg={2}
            delayFrames={6}
            style={{ width: 720, height: 470 }}
          />
        </div>
        <div style={{ position: "absolute", top: 650, left: 72 }}>
          <DossierFolderCover
            title={"PUTUSAN\nVONIS\n2017"}
            rotationDeg={-5}
            delayFrames={12}
            style={{ minHeight: 360 }}
          />
        </div>
        <div style={{ position: "absolute", top: 760, right: 76 }}>
          <CutoutStat
            value="18 THN"
            label="VONIS PENJARA"
            color={COLLAGE_SWATCHES.stampRed}
            delayFrames={20}
          />
        </div>
        <div style={{ position: "absolute", top: 1160, right: 120 }}>
          <ShippingTag text="SUMBER: ANTARA · 2017" delayFrames={30} />
        </div>
      </NoirStage>
    ),
  },

  // Line 10b (54.9 -> 58.56s = 110f) — WIDE digital: TornBanner + prison bars + wall calendar 2017->2025
  {
    id: "05c-parole-2025",
    durationInFrames: 110,
    render: () => (
      <NoirStage beat="digital" cameraMove="pan" scrapsVariant={2}>
        <TornBanner lead="BEBAS BERSYARAT" accent="2025" delayFrames={2} />
        <div style={{ position: "absolute", top: 380, left: 74, width: 880, height: 520 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.prison}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={-1.5}
            delayFrames={8}
            style={{ width: 880, height: 520 }}
          />
        </div>
        <div style={{ position: "absolute", top: 820, right: 86 }}>
          <WallCalendarFlip
            years={["2017", "2021", "2025"]}
            footer="BEBAS BERSYARAT"
            rotationDeg={3}
            delayFrames={16}
          />
        </div>
        <div style={{ position: "absolute", top: 1080, left: 90 }}>
          <RubberStamp text="UPDATE 2025" rotationDeg={-8} delayFrames={28} />
        </div>
      </NoirStage>
    ),
  },

  // Line 11a (58.56 -> 61.12s = 77f) — WIDE verdict: TornBanner + real news clipping + 200M & 18 THN stats
  {
    id: "06a-payoff-recap",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="verdict" cameraMove="parallax" sunburst scrapsVariant={3}>
        <TornBanner lead="RINGKASAN" accent="BERKAS" delayFrames={2} />
        <div style={{ position: "absolute", top: 370, left: 100, width: 610 }}>
          <NewsClipping
            imageSrc={NEWS_CLIPPING_SRC}
            sourceCredit="ANTARA NEWS · 2017"
            pinStyle="tape"
            rotationDeg={-2}
            delayFrames={6}
          />
        </div>
        <div style={{ position: "absolute", top: 1020, left: 76 }}>
          <CutoutStat
            value="200 M"
            label="RUGI 1 KORBAN"
            color={COLLAGE_SWATCHES.stampRed}
            delayFrames={12}
            style={{ transform: "scale(0.76) rotate(-2deg)" }}
          />
        </div>
        <div style={{ position: "absolute", top: 1030, right: 76 }}>
          <CutoutStat
            value="18 THN"
            label="VONIS PENJARA"
            color={COLLAGE_SWATCHES.ink}
            delayFrames={18}
            style={{ transform: "scale(0.76) rotate(2deg)" }}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 11b (61.12 -> 63.68s = 77f) — CLOSE/DETAIL verdict: gold sunburst + bold TornBanner lesson + seal
  {
    id: "06b-stitched-lesson",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="verdict" cameraMove="push_in" sunburst scrapsVariant={0}>
        <div style={{ position: "absolute", top: 145, left: 68 }}>
          <TypewriterStrip text="POLA YANG BERULANG" withTape withRedYarn delayFrames={3} />
        </div>
        <TornBanner
          lead="JANJI UANG INSTAN"
          accent="MAKAN KORBAN"
          sealText="WASPADA"
          delayFrames={8}
          style={{ top: 430 }}
        />
        <div style={{ position: "absolute", top: 820, left: 140, width: 800, height: 420 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.cash}
            rimStyle="crimson"
            fastener="tape"
            rotationDeg={-2}
            delayFrames={14}
            style={{ width: 800, height: 420 }}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 12a (63.68 -> 66.21s = 76f) — CLOSE/DETAIL: gavel cutout -> crimson arrow -> CEK LOGIKANYA
  {
    id: "06c-check-logic",
    durationInFrames: 76,
    render: () => (
      <NoirStage beat="verdict" cameraMove="pull_out" sunburst scrapsVariant={1}>
        <div style={{ position: "absolute", top: 145, left: 68 }}>
          <TypewriterStrip text="CEK LOGIKANYA" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 280, left: 120, width: 840, height: 500 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.gavel}
            rimStyle="white"
            fastener="tape"
            rotationDeg={-1.5}
            delayFrames={6}
            style={{ width: 840, height: 500 }}
          />
        </div>
        <div style={{ position: "absolute", top: 810, left: 500 }}>
          <FoldedRedArrow width={155} height={76} rotationDeg={90} delayFrames={14} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 1020,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <TypewriterStrip text="TIDAK ADA UANG GANDA INSTAN" withTape withRedYarn delayFrames={20} />
        </div>
      </NoirStage>
    ),
  },

  // Line 12b (66.21 -> 68.71s = 75f) — STATIC PAYOFF: ScrapbookEnding over rotating gold sunburst rays
  {
    id: "06d-closing-verdict",
    durationInFrames: 75,
    render: () => (
      <NoirStage beat="verdict" cameraMove="static" sunburst scrapsVariant={2}>
        <ScrapbookEnding
          cards={[
            { imageSrc: PHOTOS.cash, caption: "JANJI GANDA", rotationDeg: -6 },
            { imageSrc: PHOTOS.crowd, caption: "RIBUAN KORBAN", rotationDeg: 5 },
            { imageSrc: PHOTOS.policeRaid, caption: "DIGEREBEK 2016", rotationDeg: 4 },
            { imageSrc: PHOTOS.gavel, caption: "VONIS 18 THN", rotationDeg: -5 },
          ]}
          headline="YANG GANDA CUMA RISIKONYA"
          subline="SUMBER: KOMPAS · DETIK · ANTARA"
          delayFrames={3}
        />
      </NoirStage>
    ),
  },
];

export const DimasKanjengViralCase: React.FC = () => (
  <VideoShell
    thumbnail={<ThumbnailScene />}
    scenes={SCENES}
    words={WORDS}
    voiceoverSrc="videos/dimas-kanjeng-viral-case/audio/audio_concat.wav"
    sfxCues={SFX_CUES}
    elevatedCaptionShadow
  />
);
