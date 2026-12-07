import React from "react";
import { Freeze, interpolate, useCurrentFrame } from "remotion";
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
  ARCHIVAL_SURFACES,
  ARCHIVAL_SWATCHES,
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
  microPaperJitter,
  steppedProgress,
} from "../../kits/viral-case";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);
export const DIMAS_KANJENG_VIRAL_CASE_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const NEWS_CLIPPING_SRC =
  "videos/dimas-kanjeng-viral-case/assets/news-clipping.png";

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
 * Centered safe-zone container (keeps top 100px & bottom caption/watermark clear).
 */
const DeskStage: React.FC<{
  top?: number;
  gap?: number;
  children: React.ReactNode;
}> = ({ top = 230, gap = 40, children }) => (
  <div
    style={{
      position: "absolute",
      top,
      bottom: 350,
      left: 64,
      right: 64,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap,
    }}
  >
    {children}
  </div>
);

/**
 * Taped archival index card with monospaced typewriter header & concise evidence note.
 */
const ArchivalNoteCard: React.FC<{
  kicker: string;
  body: string;
  subline?: string;
  rotationDeg?: number;
  delayFrames?: number;
  graphPaper?: boolean;
  style?: React.CSSProperties;
}> = ({
  kicker,
  body,
  subline,
  rotationDeg = -1.2,
  delayFrames = 9,
  graphPaper = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 9, 3);
  const jitter = microPaperJitter(frame, kicker.length + 11, 6);
  if (p <= 0) return null;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        backgroundColor: graphPaper
          ? ARCHIVAL_SWATCHES.labelPaperLight
          : ARCHIVAL_SURFACES.agedParchment,
        backgroundImage: graphPaper
          ? "linear-gradient(to right, rgba(28,27,25,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,27,25,0.1) 1px, transparent 1px)"
          : undefined,
        backgroundSize: graphPaper ? "28px 28px" : undefined,
        padding: "28px 34px",
        border: `5px solid ${ARCHIVAL_SWATCHES.cutoutRim}`,
        boxShadow: ARCHIVAL_SWATCHES.deepPaperShadow,
        transform: `translate(${jitter.dx * 0.3}px, ${interpolate(p, [0, 1], [30, 0]) + jitter.dy * 0.3}px) rotate(${rotationDeg + jitter.rot * 0.3}deg)`,
        ...style,
      }}
    >
      {/* Top masking tape */}
      <div
        style={{
          position: "absolute",
          top: -15,
          left: "50%",
          width: 110,
          height: 24,
          transform: "translateX(-50%) rotate(-1.5deg)",
          backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
        }}
      />
      <div
        style={{
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: ARCHIVAL_SWATCHES.signalRed,
          marginBottom: 10,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          fontFamily: OSWALD,
          fontWeight: 700,
          fontSize: 48,
          lineHeight: 1.08,
          textTransform: "uppercase",
          color: ARCHIVAL_SWATCHES.ink,
        }}
      >
        {body}
      </div>
      {subline ? (
        <div
          style={{
            marginTop: 14,
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize: 20,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "rgba(28, 27, 25, 0.72)",
            borderTop: "1.5px solid rgba(28, 27, 25, 0.22)",
            paddingTop: 10,
          }}
        >
          {subline}
        </div>
      ) : null}
    </div>
  );
};

/**
 * Vintage cartographic map card with stylized Java/archipelago coastlines,
 * gridlines, brass pushpins, and taut red cotton string (matching ref.mp4 map spreads).
 */
const VintageMapCard: React.FC<{
  title: string;
  mode: "hub" | "route";
  delayFrames?: number;
}> = ({ title, mode, delayFrames = 6 }) => {
  const frame = useCurrentFrame();
  const p = steppedProgress(frame, delayFrames, 9, 3);
  if (p <= 0) return null;

  const hubPoints = [
    { x: 460, y: 310, variant: "red" as const }, // Probolinggo hub
    { x: 140, y: 150, variant: "brass" as const },
    { x: 240, y: 420, variant: "brass" as const },
    { x: 350, y: 120, variant: "brass" as const },
    { x: 640, y: 140, variant: "brass" as const },
    { x: 760, y: 260, variant: "brass" as const },
    { x: 690, y: 430, variant: "brass" as const },
  ];

  const routePoints = [
    { x: 690, y: 290, variant: "brass" as const }, // Probolinggo
    { x: 470, y: 250, variant: "brass" as const }, // Jawa Timur -> Tengah
    { x: 230, y: 340, variant: "red" as const }, // Wonogiri (Waduk Gajah Mungkur)
  ];

  return (
    <div
      style={{
        position: "relative",
        width: 920,
        height: 540,
        backgroundColor: ARCHIVAL_SURFACES.mapSlate,
        border: `6px solid ${ARCHIVAL_SWATCHES.cutoutRim}`,
        boxShadow: ARCHIVAL_SWATCHES.deepPaperShadow,
        transform: `translateY(${interpolate(p, [0, 1], [32, 0])}px) rotate(-0.8deg)`,
        overflow: "hidden",
      }}
    >
      {/* Cartographic gridlines & landmass parchment polygons */}
      <svg
        width="920"
        height="540"
        viewBox="0 0 920 540"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <pattern id="map-grid-dk" width="92" height="90" patternUnits="userSpaceOnUse">
            <path
              d="M 92 0 L 0 0 0 90"
              fill="none"
              stroke="rgba(28,27,25,0.16)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="920" height="540" fill="url(#map-grid-dk)" />

        {/* Stylized Java / East-Central Java topographic landmass */}
        <path
          d="M 40 240 L 140 205 L 260 220 L 380 180 L 530 195 L 670 175 L 840 230 L 890 320 L 790 385 L 640 375 L 510 410 L 330 420 L 170 390 L 65 340 Z"
          fill={ARCHIVAL_SURFACES.mapTan}
          stroke="rgba(28,27,25,0.45)"
          strokeWidth="2.5"
        />
        {/* Secondary island contour */}
        <path
          d="M 590 120 L 710 105 L 770 140 L 690 162 L 605 152 Z"
          fill={ARCHIVAL_SURFACES.agedParchment}
          stroke="rgba(28,27,25,0.35)"
          strokeWidth="2"
        />
        {/* Subtle elevation contour line */}
        <path
          d="M 160 280 Q 340 245, 490 285 T 760 295"
          fill="none"
          stroke="rgba(28,27,25,0.22)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Location labels on the map */}
      {mode === "hub" ? (
        <div
          style={{
            position: "absolute",
            left: 486,
            top: 294,
            backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
            padding: "4px 12px",
            fontFamily: COURIER_PRIME,
            fontWeight: 700,
            fontSize: 18,
            color: ARCHIVAL_SWATCHES.ink,
            boxShadow: "2px 4px 8px rgba(0,0,0,0.28)",
          }}
        >
          PROBOLINGGO
        </div>
      ) : (
        <>
          <div
            style={{
              position: "absolute",
              left: 620,
              top: 320,
              backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight,
              padding: "4px 12px",
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 18,
              color: ARCHIVAL_SWATCHES.ink,
            }}
          >
            PROBOLINGGO
          </div>
          <div
            style={{
              position: "absolute",
              left: 110,
              top: 374,
              backgroundColor: ARCHIVAL_SWATCHES.signalRed,
              padding: "5px 14px",
              fontFamily: COURIER_PRIME,
              fontWeight: 700,
              fontSize: 18,
              color: ARCHIVAL_SWATCHES.cutoutRim,
            }}
          >
            WONOGIRI · WADUK
          </div>
        </>
      )}

      {/* Map title box top-left */}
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
        }}
      >
        {title}
      </div>

      {/* Taut red cotton string & brass pushpins */}
      <RedStringNetwork
        mode={mode === "hub" ? "hub" : "chain"}
        hubIndex={0}
        points={mode === "hub" ? hubPoints : routePoints}
        width={920}
        height={540}
        delayFrames={delayFrames + 9}
        staggerFrames={4}
        pinSize={22}
      />
    </div>
  );
};

/**
 * Signature ref.mp4 closing artifact: torn parchment card with black zigzag hand-stitching
 * across the tear + taped index scraps.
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
        backgroundColor: ARCHIVAL_SURFACES.kraft,
        padding: "46px 44px",
        boxShadow: ARCHIVAL_SWATCHES.deepPaperShadow,
        clipPath:
          "polygon(1% 3%, 14% 0%, 34% 2%, 58% 0%, 82% 3%, 99% 1%, 98% 97%, 84% 100%, 60% 98%, 35% 100%, 10% 97%, 0% 99%)",
        transform: `scale(${interpolate(p, [0, 1], [0.94, 1])}) rotate(-0.8deg)`,
      }}
    >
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

      {/* Black zigzag hand-stitching across torn seam (like ref.mp4 ending map) */}
      <svg width="100%" height="36" viewBox="0 0 760 36" style={{ display: "block" }}>
        <line
          x1="10"
          y1="18"
          x2="750"
          y2="18"
          stroke="rgba(28,27,25,0.35)"
          strokeWidth="2"
        />
        <polyline
          fill="none"
          stroke={ARCHIVAL_SWATCHES.ink}
          strokeWidth="4.2"
          strokeLinejoin="round"
          strokeLinecap="round"
          points="30,18 52,6 74,30 96,6 118,30 140,6 162,30 184,6 206,30 228,6 250,30 272,6 294,30 316,6 338,30 360,6 382,30 404,6 426,30 448,6 470,30 492,6 514,30 536,6 558,30 580,6 602,30 624,6 646,30 668,6 690,30 712,6 730,18"
        />
      </svg>

      <div
        style={{
          marginTop: 22,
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
  );
};

/**
 * Dedicated Thumbnail Frame (frame 0, silent, no caption bar, watermark drawn on top).
 */
const ThumbnailScene: React.FC = () => (
  <Freeze frame={28}>
    <NoirStage beat="hook" cameraDrift={false}>
      <div style={{ position: "absolute", top: 130, left: 68 }}>
        <TypewriterStrip
          text="BERKAS KASUS · PROBOLINGGO"
          withTape
          withRedYarn
          delayFrames={0}
        />
      </div>
      <DeskStage top={290} gap={38}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            width: "100%",
          }}
        >
          <DossierFolderCover
            title={"DIMAS\nKANJENG\n2016"}
            rotationDeg={-5}
            delayFrames={0}
          />
          <SilhouetteCutout
            nameLabel="DIMAS KANJENG"
            kind="person"
            fillColor="#1C1B19"
            rimStyle="crimson"
            width={270}
            rotationDeg={3}
            delayFrames={0}
          />
        </div>
        <ArchivalNoteCard
          kicker="TRAGEDI PENGGANDAAN UANG"
          body="DUA SANTRI TEWAS · RUGI RP 200 MILIAR"
          subline="ARSIP KOMPAS · DETIK · ANTARA"
          rotationDeg={-1}
          delayFrames={0}
        />
      </DeskStage>
      <RedStringNetwork
        mode="chain"
        points={[
          { x: 160, y: 340, variant: "brass" },
          { x: 760, y: 390, variant: "brass" },
          { x: 540, y: 920, variant: "red" },
        ]}
        delayFrames={0}
      />
    </NoirStage>
  </Freeze>
);

/**
 * 20 Dark-Desk Archival Stop-Motion Tableaux synced frame-accurately to raw_whisper.json
 * (every scene <= 150 frames / 5s per flow.md; total = 2062 frames + 1 thumbnail frame).
 */
const SCENES: VideoSceneSpec[] = [
  // Line 1 (0.0 -> 4.8s = 144f)
  {
    id: "01a-hook-dossier",
    durationInFrames: 144,
    render: () => (
      <NoirStage beat="hook" showFolderCrease>
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="BERKAS 01 · KASUS VIRAL" withTape withRedYarn delayFrames={3} />
        </div>
        <DeskStage top={265} gap={36}>
          <NewsClipping
            imageSrc={NEWS_CLIPPING_SRC}
            sourceCredit="ANTARA NEWS · 2017"
            stampText="ARSIP KASUS"
            pinStyle="brass"
            rotationDeg={-1.2}
            delayFrames={6}
            style={{ width: 760 }}
          />
          <ShippingTag text="2 SANTRI TEWAS DIBUNUH" delayFrames={24} />
        </DeskStage>
        <RedStringNetwork
          mode="chain"
          points={[
            { x: 184, y: 455, variant: "brass" },
            { x: 896, y: 440, variant: "brass" },
            { x: 710, y: 1295, variant: "red" },
          ]}
          delayFrames={21}
        />
      </NoirStage>
    ),
  },

  // Line 2 (4.8 -> 9.6s = 144f)
  {
    id: "01b-hook-trick",
    durationInFrames: 144,
    render: () => (
      <NoirStage beat="hook">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="TAAT PRIBADI · MODUS JUBAH" withTape delayFrames={3} />
        </div>
        <DeskStage top={270} gap={38}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 44,
              width: "100%",
            }}
          >
            <SilhouetteCutout
              nameLabel="DIMAS KANJENG"
              kind="person"
              fillColor="#1C1B19"
              rimStyle="crimson"
              width={255}
              rotationDeg={-3}
              delayFrames={6}
            />
            <ArchivalNoteCard
              kicker="TRIK BALIK JUBAH"
              body="KANTONG RAHASIA & UANG SIMPANAN"
              subline="BUKAN GANDA · CUMA SULAP"
              graphPaper
              rotationDeg={2.2}
              delayFrames={15}
              style={{ width: 520 }}
            />
          </div>
          <FoldedRedArrow width={280} height={110} rotationDeg={-3} delayFrames={24} />
          <RubberStamp
            text="TIPUAN!"
            color={ARCHIVAL_SWATCHES.signalRed}
            rotationDeg={-8}
            delayFrames={33}
          />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 3a (9.6 -> 12.4s = 84f)
  {
    id: "02a-kompas-2016",
    durationInFrames: 84,
    render: () => (
      <NoirStage beat="context">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="CATATAN KOMPAS · 2016" withTape delayFrames={3} />
        </div>
        <DeskStage top={290} gap={42}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
            }}
          >
            <DossierFolderCover
              title={"CATATAN\nKOMPAS\n2016"}
              rotationDeg={-5}
              delayFrames={6}
            />
            <MilestoneCard lead="TAHUN" year="2016" rotationDeg={2} delayFrames={15} />
          </div>
          <ShippingTag text="SUMBER: KOMPAS.COM · 2016" delayFrames={24} />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 3b (12.4 -> 15.2s = 84f)
  {
    id: "02b-probolinggo-map",
    durationInFrames: 84,
    render: () => (
      <NoirStage beat="context">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="PADEPOKAN PROBOLINGGO" withTape withRedYarn delayFrames={3} />
        </div>
        <DeskStage top={280} gap={36}>
          <VintageMapCard title="JAWA TIMUR · JARINGAN PENGIKUT" mode="hub" delayFrames={6} />
          <ArchivalNoteCard
            kicker="BASIS PENGIKUT"
            body="RIBUAN ORANG DARI BERBAGAI DAERAH"
            rotationDeg={1}
            delayFrames={24}
          />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 4 (15.2 -> 19.84s = 139f)
  {
    id: "02c-mahar-chart",
    durationInFrames: 139,
    render: () => (
      <NoirStage beat="context">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="SKEMA SETORAN MAHAR" withTape delayFrames={3} />
        </div>
        <DeskStage top={285} gap={44}>
          <StackedTabChart
            rows={[
              { label: "TAHAP 1: SETOR JUTAAN RP" },
              { label: "TAHAP 2: PULUHAN JUTA RP" },
              { label: "TAHAP 3: RATUSAN JUTA RP" },
              { label: "PUNCAK: MILIARAN RUPIAH" },
            ]}
            peakTag="JANJI BERLIPAT GANDA"
            delayFrames={9}
            staggerFrames={9}
          />
          <FilmStrip frames={3} rotationDeg={-4} delayFrames={42} />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 5a (19.84 -> 23.3s = 104f)
  {
    id: "03a-insiders",
    durationInFrames: 104,
    render: () => (
      <NoirStage beat="conflict">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="DUA ORANG DALAM" withTape withRedYarn delayFrames={3} />
        </div>
        <DeskStage top={310} gap={40}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              gap: 64,
            }}
          >
            <SilhouetteCutout
              nameLabel="ISMAIL HIDAYAH"
              kind="person"
              fillColor="#1C1B19"
              rimStyle="white"
              width={255}
              rotationDeg={-3}
              delayFrames={6}
            />
            <SilhouetteCutout
              nameLabel="ABDUL GANI"
              kind="person"
              fillColor="#262421"
              rimStyle="white"
              width={255}
              rotationDeg={3}
              delayFrames={15}
            />
          </div>
          <ArchivalNoteCard
            kicker="SAKSI KUNCI"
            body="TAHU RAHASIA PENIPUAN DI DALAM PADEPOKAN"
            rotationDeg={-1}
            delayFrames={27}
          />
        </DeskStage>
        <RedStringNetwork
          mode="chain"
          points={[
            { x: 260, y: 420, variant: "brass" },
            { x: 820, y: 420, variant: "brass" },
          ]}
          delayFrames={21}
        />
      </NoirStage>
    ),
  },

  // Line 5b (23.3 -> 26.72s = 103f) — Signature ref.mp4 Torn Map Fissure!
  {
    id: "03b-silenced-fissure",
    durationInFrames: 103,
    render: () => (
      <TornMapFissure maxGapPx={128} delayFrames={6}>
        <div style={{ position: "absolute", top: 140, left: 64 }}>
          <TypewriterStrip text="MAU BONGKAR PENIPUAN" withTape delayFrames={9} />
        </div>
        <div style={{ position: "absolute", top: 520, right: 64 }}>
          <TypewriterStrip
            text="NYAWA MEREKA DIHABISI"
            withTape
            withRedYarn
            rotationDeg={1.8}
            delayFrames={21}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: 840,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <RubberStamp
            text="DIBUNGKAM"
            color={ARCHIVAL_SWATCHES.ink}
            rotationDeg={-9}
            delayFrames={33}
            style={{ backgroundColor: ARCHIVAL_SWATCHES.labelPaperLight }}
          />
        </div>
        <BrassPushpin x={540} y={420} size={28} delayFrames={15} variant="brass" />
        <BrassPushpin x={540} y={760} size={28} delayFrames={24} variant="brass" />
      </TornMapFissure>
    ),
  },

  // Line 6a (26.72 -> 30.32s = 108f)
  {
    id: "03c-ismail-2015",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="KORBAN 1 · PROBOLINGGO 2015" withTape delayFrames={3} />
        </div>
        <DeskStage top={280} gap={36}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 48,
            }}
          >
            <SilhouetteCutout
              nameLabel="ISMAIL HIDAYAH"
              kind="person"
              fillColor="#1C1B19"
              rimStyle="crimson"
              width={230}
              rotationDeg={-2}
              delayFrames={6}
            />
            <MilestoneCard lead="TAHUN" year="2015" rotationDeg={2} delayFrames={12} />
          </div>
          <ArchivalNoteCard
            kicker="LOKASI PENEMUAN"
            body="KEBUN TEBU · PROBOLINGGO"
            subline="KORBAN PERTAMA YANG MAU MEMBONGKAR"
            rotationDeg={-1}
            delayFrames={24}
          />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 6b (30.32 -> 33.92s = 108f)
  {
    id: "03d-ismail-exhumed",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="PENYELIDIKAN POLISI" withTape delayFrames={3} />
        </div>
        <DeskStage top={290} gap={40}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
            }}
          >
            <DossierFolderCover
              title={"BERKAS\nOTOPSI\nPOLISI"}
              rotationDeg={-6}
              delayFrames={6}
            />
            <FoldedRedArrow width={220} height={100} rotationDeg={0} delayFrames={18} />
          </div>
          <ArchivalNoteCard
            kicker="TINDAK LANJUT"
            body="MAKAM DIBONGKAR UNTUK BUKTI FORENSIK"
            rotationDeg={1.4}
            delayFrames={24}
          />
          <RubberStamp
            text="BUKTI FORENSIK"
            color={ARCHIVAL_SWATCHES.signalRed}
            rotationDeg={-7}
            delayFrames={36}
          />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 7a (33.92 -> 36.48s = 77f)
  {
    id: "04a-gani-route",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="data">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="KORBAN 2 · LINTAS PROVINSI" withTape withRedYarn delayFrames={3} />
        </div>
        <DeskStage top={280} gap={36}>
          <VintageMapCard title="RUTE PEMBUANGAN · JATIM → JATENG" mode="route" delayFrames={6} />
          <FoldedRedArrow width={280} height={105} rotationDeg={175} delayFrames={21} />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 7b (36.48 -> 39.04s = 76f)
  {
    id: "04b-gani-wonogiri",
    durationInFrames: 76,
    render: () => (
      <NoirStage beat="data">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="WADUK GAJAH MUNGKUR · 2016" withTape delayFrames={3} />
        </div>
        <DeskStage top={290} gap={34}>
          <SilhouetteCutout
            nameLabel="ABDUL GANI"
            kind="person"
            fillColor="#1C1B19"
            rimStyle="crimson"
            width={235}
            rotationDeg={2}
            delayFrames={6}
          />
          <ShippingTag text="LOKASI: WONOGIRI · 2016" delayFrames={18} />
          <FilmStrip frames={3} rotationDeg={-3} delayFrames={24} />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 8a (39.04 -> 42.64s = 108f)
  {
    id: "04c-makassar-loss",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="data">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="LAPORAN MEDIA · 2016" withTape delayFrames={3} />
        </div>
        <DeskStage top={280} gap={38}>
          <ArchivalNoteCard
            kicker="CATATAN KERUGIAN KORBAN"
            body="SATU KORBAN ASAL MAKASSAR"
            subline="MENYETOR MAHAR BERTAHAP DEMI JANJI GANDA"
            graphPaper
            rotationDeg={-1.4}
            delayFrames={6}
          />
          <ShippingTag text="SUMBER: LAPORAN MEDIA · 2016" delayFrames={21} />
          <RubberStamp
            text="TERCATAT 2016"
            color={ARCHIVAL_SWATCHES.stampPurple}
            rotationDeg={-8}
            delayFrames={30}
          />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 8b (42.64 -> 46.24s = 108f)
  {
    id: "04d-200-billion",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="data">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="SKALA KERUGIAN" withTape withRedYarn delayFrames={3} />
        </div>
        <DeskStage top={265} gap={38}>
          <CutoutStat
            value="RP 200 M"
            label="RUGI 1 KORBAN MAKASSAR"
            color={ARCHIVAL_SWATCHES.signalRed}
            delayFrames={6}
          />
          <StackedTabChart
            rows={[
              { label: "SETORAN AWAL: JUTAAN" },
              { label: "AKUMULASI: MILIARAN" },
              { label: "1 KORBAN: RP 200 MILIAR" },
            ]}
            peakTag="ANGKA FANTASTIS"
            delayFrames={18}
            staggerFrames={8}
          />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 9 (46.24 -> 51.2s = 149f)
  {
    id: "05a-raid-2016",
    durationInFrames: 149,
    render: () => (
      <NoirStage beat="digital">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="PENGGEREBEKAN PADEPOKAN" withTape withRedYarn delayFrames={3} />
        </div>
        <DeskStage top={270} gap={36}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
            }}
          >
            <MilestoneCard lead="22 SEP" year="2016" rotationDeg={-2} delayFrames={6} />
            <FoldedRedArrow width={260} height={116} rotationDeg={18} delayFrames={18} />
          </div>
          <ArchivalNoteCard
            kicker="OPERASI KEPOLISIAN"
            body="POLISI MENGGEREBEK PADEPOKAN PROBOLINGGO"
            subline="RATUSAN PERSONEL · PENANGKAPAN TAAT PRIBADI"
            rotationDeg={1.2}
            delayFrames={27}
          />
          <RubberStamp
            text="DIGEREBEK"
            color={ARCHIVAL_SWATCHES.signalRed}
            rotationDeg={-9}
            delayFrames={42}
          />
        </DeskStage>
        <RedStringNetwork
          mode="chain"
          points={[
            { x: 240, y: 310, variant: "brass" },
            { x: 840, y: 760, variant: "brass" },
            { x: 240, y: 950, variant: "red" },
          ]}
          delayFrames={30}
        />
      </NoirStage>
    ),
  },

  // Line 10a (51.2 -> 54.9s = 111f)
  {
    id: "05b-verdict-18",
    durationInFrames: 111,
    render: () => (
      <NoirStage beat="digital">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="CATATAN ANTARA · 2017" withTape delayFrames={3} />
        </div>
        <DeskStage top={270} gap={38}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
            }}
          >
            <DossierFolderCover
              title={"PUTUSAN\nVONIS\n2017"}
              rotationDeg={-5}
              delayFrames={6}
            />
            <CutoutStat
              value="18 THN"
              label="VONIS PENJARA"
              color={ARCHIVAL_SWATCHES.ink}
              delayFrames={15}
            />
          </div>
          <ShippingTag text="SUMBER: ANTARA · 2017" delayFrames={27} />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 10b (54.9 -> 58.56s = 110f)
  {
    id: "05c-parole-2025",
    durationInFrames: 110,
    render: () => (
      <NoirStage beat="digital">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="PERKEMBANGAN TERBARU" withTape withRedYarn delayFrames={3} />
        </div>
        <DeskStage top={290} gap={40}>
          <MilestoneCard lead="UPDATE" year="2025" rotationDeg={1.4} delayFrames={6} />
          <ArchivalNoteCard
            kicker="STATUS HUKUM"
            body="BEBAS BERSYARAT DI TAHUN 2025"
            subline="SETELAH MENJALANI MASA HUKUMAN"
            rotationDeg={-1}
            delayFrames={18}
          />
          <RubberStamp
            text="BEBAS BERSYARAT"
            color={ARCHIVAL_SWATCHES.stampPurple}
            rotationDeg={-6}
            delayFrames={30}
          />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 11a (58.56 -> 61.12s = 77f) — NewsClipping 2nd & final appearance (15 scenes after 01a)
  {
    id: "06a-payoff-recap",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="verdict">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="RINGKASAN BERKAS" withTape delayFrames={3} />
        </div>
        <DeskStage top={265} gap={32}>
          <NewsClipping
            imageSrc={NEWS_CLIPPING_SRC}
            sourceCredit="ANTARA NEWS · 2017"
            pinStyle="tape"
            rotationDeg={-1.6}
            delayFrames={6}
            style={{ width: 580 }}
          />
          <div style={{ display: "flex", gap: 28 }}>
            <CutoutStat
              value="200 M"
              label="RUGI 1 KORBAN"
              color={ARCHIVAL_SWATCHES.signalRed}
              delayFrames={12}
              style={{ transform: "scale(0.72) rotate(-2deg)" }}
            />
            <CutoutStat
              value="18 THN"
              label="VONIS PENJARA"
              color={ARCHIVAL_SWATCHES.ink}
              delayFrames={18}
              style={{ transform: "scale(0.72) rotate(2deg)" }}
            />
          </div>
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 11b (61.12 -> 63.68s = 77f) — Signature ref.mp4 stitched parchment!
  {
    id: "06b-stitched-lesson",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="verdict">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="POLA YANG BERULANG" withTape withRedYarn delayFrames={3} />
        </div>
        <DeskStage top={340} gap={40}>
          <StitchedParchmentVerdict
            headline="JANJI UANG INSTAN TANPA LOGIKA"
            subline="UJUNGNYA SELALU MAKAN KORBAN"
            delayFrames={6}
          />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 12a (63.68 -> 66.21s = 76f)
  {
    id: "06c-check-logic",
    durationInFrames: 76,
    render: () => (
      <NoirStage beat="verdict">
        <div style={{ position: "absolute", top: 122, left: 64 }}>
          <TypewriterStrip text="CEK LOGIKANYA" withTape delayFrames={3} />
        </div>
        <DeskStage top={310} gap={42}>
          <FoldedRedArrow width={300} height={116} rotationDeg={-4} delayFrames={6} />
          <ArchivalNoteCard
            kicker="TANDA BAHAYA"
            body="TIDAK ADA UANG GANDA DARI BALIK JUBAH"
            graphPaper
            rotationDeg={1.4}
            delayFrames={12}
          />
          <FilmStrip frames={3} rotationDeg={-4} delayFrames={21} />
        </DeskStage>
      </NoirStage>
    ),
  },

  // Line 12b (66.21 -> 68.71s = 75f) — Locked static rostrum payoff
  {
    id: "06d-closing-verdict",
    durationInFrames: 75,
    render: () => (
      <NoirStage beat="verdict" cameraDrift={false}>
        <DeskStage top={280} gap={42}>
          <StitchedParchmentVerdict
            headline="YANG BERLIPAT GANDA CUMA RISIKONYA"
            subline="WASPADA JANJI PENGGANDAAN UANG"
            delayFrames={3}
          />
          <TypewriterStrip
            text="ARSIP KASUS DITUTUP"
            withTape
            withRedYarn
            rotationDeg={0}
            delayFrames={12}
          />
          <ShippingTag text="SUMBER: KOMPAS · DETIK · ANTARA" delayFrames={18} />
        </DeskStage>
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
