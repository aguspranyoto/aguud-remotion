import React from "react";
import { Freeze, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import rawWhisper from "../../../public/videos/dimas-kanjeng-viral-case/audio/vo/raw_whisper.json";
import { COURIER_PRIME, OSWALD } from "../../core/fonts";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  ARCHIVAL_DESK_ASSETS,
  ARCHIVAL_SURFACES,
  ARCHIVAL_SWATCHES,
  ArchivalCutout,
  BrassPushpin,
  CutoutStat,
  DossierFolderCover,
  FilmStrip,
  FoldedRedArrow,
  MilestoneCard,
  NewsClipping,
  NoirStage,
  RedStringNetwork,
  RubberStamp,
  ShippingTag,
  SilhouetteCutout,
  StackedTabChart,
  TornMapFissure,
  TypewriterStrip,
  WallCalendarFlip,
  steppedProgress,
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
 * Real photographic vintage map cutout with brass pushpins & taut crimson cotton string
 * (matches ref-t25.png & ref-t03.png map cutouts).
 */
const RealVintageMapCutout: React.FC<{
  title: string;
  mode: "hub" | "route";
  delayFrames?: number;
  style?: React.CSSProperties;
}> = ({ title, mode, delayFrames = 6, style }) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 9, 3);
  if (p <= 0) return null;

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
    { x: 720, y: 290, variant: "brass" as const }, // Probolinggo
    { x: 470, y: 250, variant: "brass" as const },
    { x: 210, y: 360, variant: "red" as const }, // Wonogiri
  ];

  return (
    <div
      style={{
        position: "relative",
        width: 920,
        height: 580,
        backgroundColor: ARCHIVAL_SURFACES.mapTan,
        border: `7px solid ${ARCHIVAL_SWATCHES.cutoutRim}`,
        boxShadow: ARCHIVAL_SWATCHES.deepPaperShadow,
        transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px) rotate(-1.2deg)`,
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
          filter: "saturate(0.30) sepia(0.32) brightness(0.95) contrast(1.08)",
        }}
      />

      {/* Map title tag */}
      <div
        style={{
          position: "absolute",
          top: 18,
          left: 18,
          backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
          border: `2px solid ${ARCHIVAL_SWATCHES.ink}`,
          padding: "6px 14px",
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: "0.08em",
          color: ARCHIVAL_SWATCHES.ink,
          boxShadow: "2px 4px 8px rgba(0,0,0,0.28)",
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
            backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
            padding: "5px 14px",
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize: 19,
            color: ARCHIVAL_SWATCHES.ink,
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
              backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
              padding: "5px 14px",
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 18,
              color: ARCHIVAL_SWATCHES.ink,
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
              backgroundColor: ARCHIVAL_SWATCHES.signalRed,
              padding: "6px 14px",
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 18,
              color: ARCHIVAL_SWATCHES.cutoutRim,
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
        height={580}
        delayFrames={delayFrames + 9}
        staggerFrames={4}
        pinSize={24}
      />
    </div>
  );
};

/**
 * Signature ref-t43.png closing artifact: torn real parchment map/sheet
 * stitched together with black zigzag hand-stitching + red yarn strip.
 */
const StitchedParchmentVerdict: React.FC<{
  headline: string;
  subline: string;
  delayFrames?: number;
}> = ({ headline, subline, delayFrames = 6 }) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 9, 3);
  if (p <= 0) return null;

  return (
    <div
      style={{
        position: "relative",
        width: 880,
        padding: "48px 44px",
        boxShadow: ARCHIVAL_SWATCHES.deepPaperShadow,
        clipPath:
          "polygon(1% 3%, 14% 0%, 34% 2%, 58% 0%, 82% 3%, 99% 1%, 98% 97%, 84% 100%, 60% 98%, 35% 100%, 10% 97%, 0% 99%)",
        transform: `scale(${interpolate(p, [0, 1], [0.94, 1])}) rotate(-0.9deg)`,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile(ARCHIVAL_DESK_ASSETS.parchment2)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <div style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            fontFamily: OSWALD,
            fontWeight: 700,
            fontSize: 56,
            lineHeight: 1.06,
            textTransform: "uppercase",
            color: ARCHIVAL_SWATCHES.ink,
            textAlign: "center",
            marginBottom: 24,
          }}
        >
          {headline}
        </div>

        <svg width="100%" height="36" viewBox="0 0 760 36" style={{ display: "block" }}>
          <line x1="10" y1="18" x2="750" y2="18" stroke="rgba(28,27,25,0.4)" strokeWidth="2" />
          <polyline
            fill="none"
            stroke={ARCHIVAL_SWATCHES.ink}
            strokeWidth="4.4"
            strokeLinejoin="round"
            strokeLinecap="round"
            points="30,18 52,6 74,30 96,6 118,30 140,6 162,30 184,6 206,30 228,6 250,30 272,6 294,30 316,6 338,30 360,6 382,30 404,6 426,30 448,6 470,30 492,6 514,30 536,6 558,30 580,6 602,30 624,6 646,30 668,6 690,30 712,6 730,18"
          />
        </svg>

        <div
          style={{
            marginTop: 20,
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: ARCHIVAL_SWATCHES.ink,
            textAlign: "center",
          }}
        >
          {subline}
        </div>
      </div>
    </div>
  );
};

/**
 * Dedicated Thumbnail Frame (frame 0, silent, no caption bar, watermark drawn last).
 * Photo-first archival dossier collage matching ref-t03.png / ref-t08.png.
 */
const ThumbnailScene: React.FC = () => (
  <Freeze frame={28}>
    <NoirStage beat="hook" stackVariant={0} animateBackground={false} cameraDrift={false}>
      <div style={{ position: "absolute", top: 126, left: 68 }}>
        <TypewriterStrip text="BERKAS KASUS · 2016" withTape withRedYarn delayFrames={0} />
      </div>

      {/* Real B&W news screenshot overlapping left */}
      <div style={{ position: "absolute", top: 270, left: 64, width: 640 }}>
        <NewsClipping
          imageSrc={NEWS_CLIPPING_SRC}
          sourceCredit="ANTARA · 2017"
          stampText="ARSIP KASUS"
          pinStyle="brass"
          rotationDeg={-2.2}
          delayFrames={0}
        />
      </div>

      {/* Overlapping cash cutout + crimson silhouette on right */}
      <div style={{ position: "absolute", top: 960, right: 64, width: 520, height: 340 }}>
        <ArchivalCutout
          imageSrc={PHOTOS.cash}
          rimStyle="white"
          fastener="tape"
          rotationDeg={3}
          delayFrames={0}
          style={{ width: 520, height: 340 }}
        />
      </div>
      <div style={{ position: "absolute", top: 760, left: 86 }}>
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

      <RedStringNetwork
        mode="chain"
        points={[
          { x: 220, y: 860, variant: "brass" },
          { x: 660, y: 310, variant: "brass" },
          { x: 760, y: 1020, variant: "red" },
        ]}
        delayFrames={0}
      />
    </NoirStage>
  </Freeze>
);

/**
 * 20 Photo-First Archival Stop-Motion Tableaux matching vox-style-ref/frames (ref.mp4)
 * Synced frame-accurately to raw_whisper.json (every scene <= 150 frames; total = 2062 + 1).
 */
const SCENES: VideoSceneSpec[] = [
  // Line 1 (0.0 -> 4.8s = 144f) — Real news clipping + brass pins + red string + shipping tag
  {
    id: "01a-hook-dossier",
    durationInFrames: 144,
    render: () => (
      <NoirStage beat="hook" stackVariant={0}>
        <div style={{ position: "absolute", top: 120, left: 68 }}>
          <TypewriterStrip text="BERKAS 01 · KASUS VIRAL" withTape withRedYarn delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 270, left: 110, width: 780 }}>
          <NewsClipping
            imageSrc={NEWS_CLIPPING_SRC}
            sourceCredit="ANTARA NEWS · 2017"
            stampText="ARSIP KASUS"
            pinStyle="brass"
            rotationDeg={-1.4}
            delayFrames={6}
          />
        </div>
        <div style={{ position: "absolute", top: 1245, left: 170 }}>
          <ShippingTag text="2 SANTRI TEWAS DIBUNUH" rotationDeg={2} delayFrames={24} />
        </div>
        <RedStringNetwork
          mode="chain"
          points={[
            { x: 150, y: 300, variant: "brass" },
            { x: 860, y: 285, variant: "brass" },
            { x: 720, y: 1275, variant: "red" },
          ]}
          delayFrames={21}
        />
      </NoirStage>
    ),
  },

  // Line 2 (4.8 -> 9.6s = 144f) — B&W cash photo plate + crimson-rimmed Dimas Kanjeng silhouette + TIPUAN stamp (like ref-t03.png)
  {
    id: "01b-hook-trick",
    durationInFrames: 144,
    render: () => (
      <NoirStage beat="hook" stackVariant={1}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="TAAT PRIBADI · BALIK JUBAH" withTape delayFrames={3} />
        </div>
        {/* Large B&W archival cash plate bleeding right */}
        <div style={{ position: "absolute", top: 340, right: 48, width: 760, height: 500 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.cash}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={1.8}
            delayFrames={6}
            style={{ width: 760, height: 500 }}
          />
        </div>
        {/* Overlapping crimson-outlined silhouette left-foreground (like soldier in ref-t03.png) */}
        <div style={{ position: "absolute", top: 610, left: 76 }}>
          <SilhouetteCutout
            nameLabel="DIMAS KANJENG"
            kind="person"
            fillColor="#1C1B19"
            rimStyle="crimson"
            width={290}
            rotationDeg={-2.5}
            delayFrames={15}
          />
        </div>
        {/* Arrow pointing down-right from cash plate straight onto TIPUAN! stamp */}
        <div style={{ position: "absolute", top: 870, left: 530 }}>
          <FoldedRedArrow width={175} height={84} rotationDeg={90} delayFrames={24} />
        </div>
        <div style={{ position: "absolute", top: 1090, left: 465 }}>
          <RubberStamp
            text="CUMA TIPUAN!"
            color={ARCHIVAL_SWATCHES.signalRed}
            rotationDeg={-7}
            delayFrames={33}
            style={{ backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight }}
          />
        </div>
        <div style={{ position: "absolute", top: 1250, right: 76 }}>
          <FilmStrip frames={3} rotationDeg={-4} delayFrames={36} />
        </div>
      </NoirStage>
    ),
  },

  // Line 3a (9.6 -> 12.4s = 84f) — Closed brown manila folder + taped 2016 milestone sheet (like ref-t34.png & ref-t25.png)
  {
    id: "02a-kompas-2016",
    durationInFrames: 84,
    render: () => (
      <NoirStage beat="context" stackVariant={2}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="CATATAN KOMPAS · 2016" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 380, left: 82 }}>
          <DossierFolderCover title={"CATATAN\nKOMPAS\n2016"} rotationDeg={-6} delayFrames={6} />
        </div>
        <div style={{ position: "absolute", top: 470, right: 74 }}>
          <MilestoneCard lead="TAHUN" year="2016" rotationDeg={2.4} delayFrames={15} />
        </div>
        <div style={{ position: "absolute", top: 1030, left: 200 }}>
          <ShippingTag text="SUMBER: KOMPAS.COM · 2016" rotationDeg={-2} delayFrames={24} />
        </div>
      </NoirStage>
    ),
  },

  // Line 3b (12.4 -> 15.2s = 84f) — Real vintage map w/ radial hub-and-spoke red string + B&W crowd photo overlapping bottom (like ref-t25.png)
  {
    id: "02b-probolinggo-map",
    durationInFrames: 84,
    render: () => (
      <NoirStage beat="context" stackVariant={3}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="PADEPOKAN PROBOLINGGO" withTape withRedYarn delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 260, left: 80 }}>
          <RealVintageMapCutout title="JAWA TIMUR · RIBUAN PENGIKUT" mode="hub" delayFrames={6} />
        </div>
        {/* Overlapping B&W documentary crowd photo pinned bottom-right */}
        <div style={{ position: "absolute", top: 880, right: 72, width: 640, height: 420 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.crowd}
            rimStyle="white"
            fastener="brass"
            rotationDeg={2.6}
            delayFrames={18}
            style={{ width: 640, height: 420 }}
          />
        </div>
        <div style={{ position: "absolute", top: 1220, left: 84 }}>
          <TypewriterStrip text="RIBUAN PENGIKUT" withTape rotationDeg={-3} delayFrames={27} />
        </div>
      </NoirStage>
    ),
  },

  // Line 4 (15.2 -> 19.84s = 139f) — Stacked torn-paper step chart overlapping B&W cash photo (like ref-t16.png!)
  {
    id: "02c-mahar-chart",
    durationInFrames: 139,
    render: () => (
      <NoirStage beat="context" stackVariant={0}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="SETORAN MAHAR" withTape delayFrames={3} />
        </div>
        {/* B&W cash stack peeking behind top-left */}
        <div style={{ position: "absolute", top: 260, left: 68, width: 620, height: 410 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.cash}
            rimStyle="white"
            fastener="tape"
            rotationDeg={-2.8}
            delayFrames={6}
            style={{ width: 620, height: 410 }}
          />
        </div>
        {/* Ascending torn-paper step chart overlapping right-bottom */}
        <div style={{ position: "absolute", top: 690, left: 64, right: 64 }}>
          <StackedTabChart
            rows={[
              { label: "TAHAP 1: JUTAAN RUPIAH" },
              { label: "TAHAP 2: PULUHAN JUTA" },
              { label: "TAHAP 3: RATUSAN JUTA" },
              { label: "PUNCAK: MILIARAN RUPIAH" },
            ]}
            peakTag="JANJI BERLIPAT GANDA"
            delayFrames={15}
            staggerFrames={9}
          />
        </div>
        <div style={{ position: "absolute", top: 1240, left: 100 }}>
          <FilmStrip frames={3} rotationDeg={-3} delayFrames={45} />
        </div>
      </NoirStage>
    ),
  },

  // Line 5a (19.84 -> 23.3s = 104f) — Two labeled insider silhouettes wired with red string over crowd photo
  {
    id: "03a-insiders",
    durationInFrames: 104,
    render: () => (
      <NoirStage beat="conflict" stackVariant={1}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="DUA ORANG DALAM" withTape withRedYarn delayFrames={3} />
        </div>
        {/* Desaturated background crowd photo plate */}
        <div style={{ position: "absolute", top: 280, left: 80, width: 920, height: 460 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.crowd}
            rimStyle="white"
            fastener="tape"
            rotationDeg={-1}
            delayFrames={6}
            style={{ width: 920, height: 460 }}
          />
        </div>
        {/* Two labeled silhouettes overlapping the bottom of the photo plate */}
        <div style={{ position: "absolute", top: 660, left: 110 }}>
          <SilhouetteCutout
            nameLabel="ISMAIL HIDAYAH"
            kind="person"
            fillColor="#1C1B19"
            rimStyle="white"
            width={280}
            rotationDeg={-3}
            delayFrames={12}
          />
        </div>
        <div style={{ position: "absolute", top: 680, right: 110 }}>
          <SilhouetteCutout
            nameLabel="ABDUL GANI"
            kind="person"
            fillColor="#262421"
            rimStyle="white"
            width={280}
            rotationDeg={3}
            delayFrames={18}
          />
        </div>
        <RedStringNetwork
          mode="chain"
          points={[
            { x: 250, y: 760, variant: "brass" },
            { x: 830, y: 780, variant: "brass" },
          ]}
          delayFrames={24}
        />
      </NoirStage>
    ),
  },

  // Line 5b (23.3 -> 26.72s = 103f) — Signature ref-t11.png REAL vintage map ripping apart to crimson chasm!
  {
    id: "03b-silenced-fissure",
    durationInFrames: 103,
    render: () => (
      <TornMapFissure maxGapPx={136} delayFrames={6}>
        <div style={{ position: "absolute", top: 150, left: 64 }}>
          <TypewriterStrip text="BONGKAR PENIPUAN" withTape delayFrames={9} />
        </div>
        <div style={{ position: "absolute", top: 520, right: 64 }}>
          <TypewriterStrip
            text="NYAWA DIHABISI"
            withTape
            withRedYarn
            rotationDeg={2}
            delayFrames={21}
          />
        </div>
        <div style={{ position: "absolute", top: 880, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <RubberStamp
            text="DIBUNGKAM"
            color={ARCHIVAL_SWATCHES.signalRed}
            rotationDeg={-9}
            delayFrames={30}
            style={{ backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight }}
          />
        </div>
        <BrassPushpin x={540} y={420} size={30} delayFrames={15} variant="brass" />
        <BrassPushpin x={540} y={770} size={30} delayFrames={24} variant="brass" />
      </TornMapFissure>
    ),
  },

  // Line 6a (26.72 -> 30.32s = 108f) — Real B&W sugarcane field photo + crimson Ismail silhouette + 2015 milestone
  {
    id: "03c-ismail-2015",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict" stackVariant={2}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="KEBUN TEBU · PROBOLINGGO" withTape delayFrames={3} />
        </div>
        {/* Real B&W archival sugarcane field photo */}
        <div style={{ position: "absolute", top: 270, left: 74, width: 930, height: 560 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.sugarcane}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={-1.4}
            delayFrames={6}
            style={{ width: 930, height: 560 }}
          />
        </div>
        {/* Overlapping crimson silhouette + 2015 milestone card */}
        <div style={{ position: "absolute", top: 750, left: 100 }}>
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
        <div style={{ position: "absolute", top: 860, right: 90 }}>
          <MilestoneCard lead="TAHUN" year="2015" rotationDeg={2.5} delayFrames={21} />
        </div>
        <RedStringNetwork
          mode="chain"
          points={[
            { x: 220, y: 820, variant: "brass" },
            { x: 680, y: 540, variant: "red" },
          ]}
          delayFrames={27}
        />
      </NoirStage>
    ),
  },

  // Line 6b (30.32 -> 33.92s = 108f) — Closed police autopsy folder -> arrow down -> B&W police investigation photo (like ref-t34.png)
  {
    id: "03d-ismail-exhumed",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict" stackVariant={3}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="MAKAM DIBONGKAR POLISI" withTape withRedYarn delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 270, left: 100 }}>
          <DossierFolderCover
            title={"BERKAS\nOTOPSI\nPOLISI"}
            rotationDeg={-5}
            delayFrames={6}
            style={{ minHeight: 360 }}
          />
        </div>
        {/* Arrow pointing right-down from folder directly onto the forensic evidence photo */}
        <div style={{ position: "absolute", top: 530, left: 480 }}>
          <FoldedRedArrow width={170} height={82} rotationDeg={42} delayFrames={18} />
        </div>
        <div style={{ position: "absolute", top: 690, right: 70, width: 720, height: 470 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.policeRaid}
            rimStyle="white"
            fastener="brass"
            rotationDeg={2}
            delayFrames={21}
            style={{ width: 720, height: 470 }}
          />
        </div>
        <div style={{ position: "absolute", top: 1120, left: 96 }}>
          <RubberStamp
            text="BUKTI FORENSIK"
            color={ARCHIVAL_SWATCHES.signalRed}
            rotationDeg={-8}
            delayFrames={33}
            style={{ backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight }}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 7a (33.92 -> 36.48s = 77f) — Real vintage route map Probolinggo -> Wonogiri w/ red arrow directly on map
  {
    id: "04a-gani-route",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="data" stackVariant={0}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="KORBAN 2 · LINTAS PROVINSI" withTape withRedYarn delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 320, left: 80 }}>
          <RealVintageMapCutout title="RUTE PEMBUANGAN · JATIM → JATENG" mode="route" delayFrames={6} />
          <div style={{ position: "absolute", left: 320, top: 155 }}>
            <FoldedRedArrow width={250} height={94} rotationDeg={172} delayFrames={18} />
          </div>
        </div>
        <div style={{ position: "absolute", top: 960, left: 160 }}>
          <ShippingTag text="PROBOLINGGO → WADUK GAJAH MUNGKUR" delayFrames={24} />
        </div>
      </NoirStage>
    ),
  },

  // Line 7b (36.48 -> 39.04s = 76f) — Real misty B&W reservoir lake photo + crimson Abdul Gani silhouette + film strip
  {
    id: "04b-gani-wonogiri",
    durationInFrames: 76,
    render: () => (
      <NoirStage beat="data" stackVariant={1}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="WADUK GAJAH MUNGKUR · 2016" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 270, left: 74, width: 930, height: 560 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.reservoir}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={1.4}
            delayFrames={6}
            style={{ width: 930, height: 560 }}
          />
        </div>
        <div style={{ position: "absolute", top: 760, right: 100 }}>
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

  // Line 8a (39.04 -> 42.64s = 108f) — Real vintage CRT TV photo + flipping 2016 wall calendar (matching ref-t29.png!)
  {
    id: "04c-makassar-loss",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="data" stackVariant={2}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="LAPORAN MEDIA · MAKASSAR" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 290, left: 74, width: 640, height: 480 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.vintageTv}
            rimStyle="white"
            fastener="tape"
            rotationDeg={-2}
            delayFrames={6}
            style={{ width: 640, height: 480 }}
          />
        </div>
        <div style={{ position: "absolute", top: 690, right: 76 }}>
          <WallCalendarFlip years={["2015", "2016"]} footer="LAPORAN MEDIA" rotationDeg={3.5} delayFrames={15} />
        </div>
        <div style={{ position: "absolute", top: 1020, left: 88 }}>
          <ShippingTag text="1 KORBAN ASAL MAKASSAR" rotationDeg={-2} delayFrames={24} />
        </div>
        <RedStringNetwork
          mode="chain"
          points={[
            { x: 390, y: 310, variant: "brass" },
            { x: 840, y: 720, variant: "brass" },
          ]}
          delayFrames={21}
        />
      </NoirStage>
    ),
  },

  // Line 8b (42.64 -> 46.24s = 108f) — RP 200 M taped stat + stacked torn-paper chart overlapping cash photo
  {
    id: "04d-200-billion",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="data" stackVariant={3}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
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
        <div style={{ position: "absolute", top: 340, left: 68 }}>
          <CutoutStat
            value="RP 200 M"
            label="RUGI 1 KORBAN"
            color={ARCHIVAL_SWATCHES.signalRed}
            delayFrames={12}
          />
        </div>
        <div style={{ position: "absolute", top: 790, left: 64, right: 64 }}>
          <StackedTabChart
            rows={[
              { label: "SETORAN AWAL: JUTAAN" },
              { label: "AKUMULASI: MILIARAN" },
              { label: "1 KORBAN: RP 200 MILIAR" },
            ]}
            peakTag="ANGKA FANTASTIS"
            delayFrames={21}
            staggerFrames={8}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 9 (46.24 -> 51.2s = 149f) — Signature ref-t38.png ("APRIL 30, 1975"): B&W raid photo + huge crimson swallowtail arrow + 22 SEP 2016 + triangulated red string!
  {
    id: "05a-raid-2016",
    durationInFrames: 149,
    render: () => (
      <NoirStage beat="digital" stackVariant={0}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="PENGGEREBEKAN PADEPOKAN" withTape withRedYarn delayFrames={3} />
        </div>
        {/* Real B&W police arrest photo */}
        <div style={{ position: "absolute", top: 360, left: 72, width: 880, height: 580 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.policeRaid}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={-1}
            delayFrames={6}
            style={{ width: 880, height: 580 }}
          />
        </div>
        {/* Stamped 22 SEP 2016 milestone card tucked top-right like APRIL 30, 1975 in ref-t38.png */}
        <div style={{ position: "absolute", top: 210, right: 64 }}>
          <MilestoneCard lead="22 SEP" year="2016" rotationDeg={4} delayFrames={15} />
        </div>
        {/* Bold crimson arrow sweeping diagonally from top-left directly onto the handcuffs in the photo! */}
        <div style={{ position: "absolute", top: 420, left: 100 }}>
          <FoldedRedArrow width={280} height={116} rotationDeg={28} delayFrames={24} />
        </div>
        {/* Purple-slate ARCHIVAL stamp bottom-right */}
        <div style={{ position: "absolute", top: 1030, right: 90 }}>
          <RubberStamp
            text="DIGEREBEK POLISI"
            color={ARCHIVAL_SWATCHES.stampPurple}
            rotationDeg={-7}
            delayFrames={36}
            style={{ backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight }}
          />
        </div>
        <RedStringNetwork
          mode="chain"
          points={[
            { x: 180, y: 920, variant: "brass" },
            { x: 540, y: 690, variant: "red" },
            { x: 890, y: 890, variant: "brass" },
          ]}
          delayFrames={30}
        />
      </NoirStage>
    ),
  },

  // Line 10a (51.2 -> 54.9s = 111f) — Real B&W courtroom gavel photo + 18 THN stat + closed PUTUSAN folder
  {
    id: "05b-verdict-18",
    durationInFrames: 111,
    render: () => (
      <NoirStage beat="digital" stackVariant={1}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="CATATAN ANTARA · 2017" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 270, right: 68, width: 720, height: 470 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.gavel}
            rimStyle="white"
            fastener="brass"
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
            color={ARCHIVAL_SWATCHES.signalRed}
            delayFrames={21}
          />
        </div>
        <div style={{ position: "absolute", top: 1160, right: 120 }}>
          <ShippingTag text="SUMBER: ANTARA · 2017" delayFrames={30} />
        </div>
      </NoirStage>
    ),
  },

  // Line 10b (54.9 -> 58.56s = 110f) — Haunting B&W prison bars photo + flipping wall calendar 2017 -> 2025!
  {
    id: "05c-parole-2025",
    durationInFrames: 110,
    render: () => (
      <NoirStage beat="digital" stackVariant={2}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="BEBAS BERSYARAT · 2025" withTape withRedYarn delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 280, left: 74, width: 880, height: 550 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.prison}
            rimStyle="white"
            fastener="tape"
            tornEdge
            rotationDeg={-1.5}
            delayFrames={6}
            style={{ width: 880, height: 550 }}
          />
        </div>
        {/* Flipping calendar overlapping bottom-right showing 2017 -> 2021 -> 2025! */}
        <div style={{ position: "absolute", top: 760, right: 86 }}>
          <WallCalendarFlip
            years={["2017", "2021", "2025"]}
            footer="BEBAS BERSYARAT"
            rotationDeg={3}
            delayFrames={12}
          />
        </div>
        <div style={{ position: "absolute", top: 1020, left: 90 }}>
          <RubberStamp
            text="UPDATE 2025"
            color={ARCHIVAL_SWATCHES.stampPurple}
            rotationDeg={-8}
            delayFrames={30}
            style={{ backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight }}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 11a (58.56 -> 61.12s = 77f) — Desk evidence montage: real news clipping (2nd & final use) + 200M & 18 THN stats
  {
    id: "06a-payoff-recap",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="verdict" stackVariant={3}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="RINGKASAN BERKAS" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 250, left: 100, width: 620 }}>
          <NewsClipping
            imageSrc={NEWS_CLIPPING_SRC}
            sourceCredit="ANTARA NEWS · 2017"
            pinStyle="tape"
            rotationDeg={-2}
            delayFrames={6}
          />
        </div>
        <div style={{ position: "absolute", top: 960, left: 90 }}>
          <CutoutStat
            value="200 M"
            label="RUGI 1 KORBAN"
            color={ARCHIVAL_SWATCHES.signalRed}
            delayFrames={12}
            style={{ transform: "scale(0.76) rotate(-2deg)" }}
          />
        </div>
        <div style={{ position: "absolute", top: 980, right: 90 }}>
          <CutoutStat
            value="18 THN"
            label="VONIS PENJARA"
            color={ARCHIVAL_SWATCHES.ink}
            delayFrames={18}
            style={{ transform: "scale(0.76) rotate(2deg)" }}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 11b (61.12 -> 63.68s = 77f) — Signature ref-t43.png stitched parchment over prison photo
  {
    id: "06b-stitched-lesson",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="verdict" stackVariant={0}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="POLA YANG BERULANG" withTape withRedYarn delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 380, left: 100 }}>
          <StitchedParchmentVerdict
            headline="JANJI UANG INSTAN TANPA LOGIKA"
            subline="UJUNGNYA SELALU MAKAN KORBAN"
            delayFrames={6}
          />
        </div>
      </NoirStage>
    ),
  },

  // Line 12a (63.68 -> 66.21s = 76f) — B&W gavel + crimson arrow pointing straight to CEK LOGIKANYA strip
  {
    id: "06c-check-logic",
    durationInFrames: 76,
    render: () => (
      <NoirStage beat="verdict" stackVariant={1}>
        <div style={{ position: "absolute", top: 122, left: 68 }}>
          <TypewriterStrip text="CEK LOGIKANYA" withTape delayFrames={3} />
        </div>
        <div style={{ position: "absolute", top: 280, left: 120, width: 840, height: 520 }}>
          <ArchivalCutout
            imageSrc={PHOTOS.gavel}
            rimStyle="white"
            fastener="tape"
            rotationDeg={-1.5}
            delayFrames={6}
            style={{ width: 840, height: 520 }}
          />
        </div>
        <div style={{ position: "absolute", top: 830, left: 500 }}>
          <FoldedRedArrow width={155} height={76} rotationDeg={90} delayFrames={15} />
        </div>
        <div style={{ position: "absolute", top: 1030, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <TypewriterStrip text="TIDAK ADA UANG GANDA INSTAN" withTape withRedYarn delayFrames={21} />
        </div>
      </NoirStage>
    ),
  },

  // Line 12b (66.21 -> 68.71s = 75f) — Locked static ref-t43.png stitched parchment closing payoff
  {
    id: "06d-closing-verdict",
    durationInFrames: 75,
    render: () => (
      <NoirStage beat="verdict" stackVariant={2} cameraDrift={false}>
        <div style={{ position: "absolute", top: 350, left: 100 }}>
          <StitchedParchmentVerdict
            headline="YANG BERLIPAT GANDA CUMA RISIKONYA"
            subline="WASPADA JANJI PENGGANDAAN UANG"
            delayFrames={3}
          />
        </div>
        <div style={{ position: "absolute", top: 870, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <TypewriterStrip text="ARSIP KASUS DITUTUP" withTape withRedYarn rotationDeg={0} delayFrames={12} />
        </div>
        <div style={{ position: "absolute", top: 1020, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <ShippingTag text="SUMBER: KOMPAS · DETIK · ANTARA" delayFrames={18} />
        </div>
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
