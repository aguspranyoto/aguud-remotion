import React from "react";
import { Freeze, Img, Sequence, staticFile } from "remotion";
import rawWhisper from "../../../public/videos/prabowo-sarjana-pangan-viral-case/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  COURIER_PRIME,
  INTER_TIGHT,
  MERRIWEATHER,
  PLAYFAIR_DISPLAY,
} from "../../core/fonts";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  CameraKeyframe,
  DOT_GRID_PALETTE,
  DashedGuidePath,
  DotGridBeat,
  DotGridStage,
  DotGridWorldCanvas,
  EditorialAccessories,
  EditorialQuoteCard,
  EditorialStatCard,
  FactStackCard,
  FoldedPaperReveal,
  FoldedTextReveal,
  HighlighterSweep,
  InkLabelStrip,
  RedMarkerStroke,
  SplitCompareBoard,
} from "../../kits/viral-case";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES).map((w) => ({
  ...w,
  word: w.word.replace(/tetani/gi, "petani"),
}));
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
    src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav",
    atSec: 2.86,
    volume: 0.34,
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

type BeatRange = {
  id: string;
  start: number;
  end: number;
  x: number;
  y: number;
};

const T = PRABOWO_SARJANA_PANGAN_VIRAL_CASE_TOTAL_FRAMES;

/**
 * Every beat has its own unique (x, y) cell on the 4-column x 7-row dot-grid world
 * so no two beats ever share a cell or collide during transitions.
 */
const BEATS: BeatRange[] = [
  { id: "beat-01-hook-title", start: 1, end: 86, x: 0, y: 0 },
  { id: "beat-02-hook-news", start: 86, end: 173, x: 1080, y: 0 },
  { id: "beat-03-date-2026", start: 173, end: 273, x: 2160, y: 0 },
  { id: "beat-04-ukri-podium", start: 273, end: 373, x: 3240, y: 0 },
  { id: "beat-05-chapter-1", start: 373, end: 471, x: 3240, y: 1920 },
  { id: "beat-06-438-wisudawan", start: 471, end: 574, x: 2160, y: 1920 },
  { id: "beat-07-pangan-fondasi", start: 574, end: 677, x: 1080, y: 1920 },
  { id: "beat-08-pupuk-panen", start: 677, end: 766, x: 0, y: 1920 },
  { id: "beat-09-pilar-pangan", start: 766, end: 855, x: 0, y: 3840 },
  { id: "beat-10-integritas-quote", start: 855, end: 977, x: 1080, y: 3840 },
  { id: "beat-11-pintar-jujur", start: 977, end: 1100, x: 2160, y: 3840 },
  { id: "beat-12-chapter-2-debat", start: 1100, end: 1181, x: 3240, y: 3840 },
  { id: "beat-13-potongan-viral", start: 1181, end: 1263, x: 3240, y: 5760 },
  { id: "beat-14-kritik-kelulusan", start: 1263, end: 1371, x: 2160, y: 5760 },
  { id: "beat-15-perjuangan-kuliah", start: 1371, end: 1479, x: 1080, y: 5760 },
  { id: "beat-16-compare-perut-riset", start: 1479, end: 1580, x: 0, y: 5760 },
  { id: "beat-17-jalan-beriringan", start: 1580, end: 1680, x: 0, y: 7680 },
  { id: "beat-18-lapangan-kerja", start: 1680, end: 1800, x: 1080, y: 7680 },
  { id: "beat-19-sarjana-kerja", start: 1800, end: 1920, x: 2160, y: 7680 },
  { id: "beat-20-chapter-3-pendukung", start: 1920, end: 2028, x: 3240, y: 7680 },
  { id: "beat-21-krisis-pangan-global", start: 2028, end: 2136, x: 3240, y: 9600 },
  { id: "beat-22-kampus-membumi", start: 2136, end: 2244, x: 2160, y: 9600 },
  { id: "beat-23-solusi-pertanian", start: 2244, end: 2352, x: 1080, y: 9600 },
  { id: "beat-24-compare-final", start: 2352, end: 2480, x: 0, y: 9600 },
  { id: "beat-25-verdict-bangsa", start: 2480, end: T, x: 0, y: 11520 },
];

/**
 * 1:1 infinite dot-grid camera track:
 * - Side-to-side whip drags across 4 columns
 * - Zoom-In beats: start at zoom 1.0 on compact 580-600px layout -> zoom to 1.45-1.50x (0 clipping)
 * - Zoom-Out beats: start tightly zoomed at 1.62-1.65x (outer edges outside frame) -> pull back to 1.0x
 */
const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // Beat 1 (0, 0)
  { frame: 1, x: 0, y: 0, zoom: 1.0 },
  { frame: 74, x: 0, y: 0, zoom: 1.04, ease: "smooth" },
  // Beat 2 (1080, 0) - Drag Right
  { frame: 94, x: 1080, y: 0, zoom: 1.0, ease: "whip" },
  { frame: 160, x: 1080, y: 0, zoom: 1.04, ease: "smooth" },
  // Beat 3 (2160, 0) - Drag Right
  { frame: 181, x: 2160, y: 0, zoom: 1.0, ease: "whip" },
  { frame: 258, x: 2160, y: 0, zoom: 1.03, ease: "smooth" },
  // Beat 4 (3240, 0) - Drag Right + DEEP ZOOM IN 2x faster (396px * 2.15 = 851px)
  { frame: 282, x: 3240, y: -120, zoom: 1.0, ease: "whip" },
  { frame: 320, x: 3240, y: -120, zoom: 2.15, ease: "whip" },
  { frame: 358, x: 3240, y: -120, zoom: 2.15, ease: "smooth" },
  // Beat 5 (3240, 1920) - Drag Down + Reset Zoom
  { frame: 382, x: 3240, y: 1920, zoom: 1.0, ease: "whip" },
  { frame: 458, x: 3240, y: 1920, zoom: 1.04, ease: "smooth" },
  // Beat 6 (2160, 1920) - Drag Left + TRUE ZOOM OUT 2x faster (1.65x -> 1.0x)
  { frame: 480, x: 2160, y: 1790, zoom: 1.65, ease: "whip" },
  { frame: 520, x: 2160, y: 1920, zoom: 1.0, ease: "whip" },
  { frame: 560, x: 2160, y: 1920, zoom: 1.0, ease: "smooth" },
  // Beat 7 (1080, 1920) - Drag Left + DEEP ZOOM IN 2x faster (396px * 2.12 = 840px)
  { frame: 583, x: 1080, y: 1800, zoom: 1.0, ease: "whip" },
  { frame: 622, x: 1080, y: 1800, zoom: 2.12, ease: "whip" },
  { frame: 662, x: 1080, y: 1800, zoom: 2.12, ease: "smooth" },
  // Beat 8 (0, 1920) - Drag Left + Reset Zoom
  { frame: 686, x: 0, y: 1920, zoom: 1.0, ease: "whip" },
  { frame: 752, x: 0, y: 1920, zoom: 1.03, ease: "smooth" },
  // Beat 9 (0, 3840) - Drag Down + DEEP ZOOM IN 2x faster (396px * 2.10 = 832px)
  { frame: 775, x: 0, y: 3720, zoom: 1.0, ease: "whip" },
  { frame: 808, x: 0, y: 3720, zoom: 2.1, ease: "whip" },
  { frame: 842, x: 0, y: 3720, zoom: 2.1, ease: "smooth" },
  // Beat 10 (1080, 3840) - Drag Right + TRUE ZOOM OUT 2x faster (1.62x -> 1.0x)
  { frame: 865, x: 1080, y: 3780, zoom: 1.62, ease: "whip" },
  { frame: 914, x: 1080, y: 3840, zoom: 1.0, ease: "whip" },
  { frame: 964, x: 1080, y: 3840, zoom: 1.0, ease: "smooth" },
  // Beat 11 (2160, 3840) - Drag Right
  { frame: 987, x: 2160, y: 3840, zoom: 1.0, ease: "whip" },
  { frame: 1086, x: 2160, y: 3840, zoom: 1.04, ease: "smooth" },
  // Beat 12 (3240, 3840) - Drag Right + DEEP ZOOM IN 2x faster (396px * 2.12 = 840px)
  { frame: 1110, x: 3240, y: 3720, zoom: 1.0, ease: "whip" },
  { frame: 1139, x: 3240, y: 3720, zoom: 2.12, ease: "whip" },
  { frame: 1168, x: 3240, y: 3720, zoom: 2.12, ease: "smooth" },
  // Beat 13 (3240, 5760) - Drag Down + Reset Zoom
  { frame: 1190, x: 3240, y: 5760, zoom: 1.0, ease: "whip" },
  { frame: 1250, x: 3240, y: 5760, zoom: 1.04, ease: "smooth" },
  // Beat 14 (2160, 5760) - Drag Left
  { frame: 1272, x: 2160, y: 5760, zoom: 1.0, ease: "whip" },
  { frame: 1358, x: 2160, y: 5760, zoom: 1.04, ease: "smooth" },
  // Beat 15 (1080, 5760) - Drag Left + DEEP ZOOM IN 2x faster (396px * 2.10 = 832px)
  { frame: 1380, x: 1080, y: 5640, zoom: 1.0, ease: "whip" },
  { frame: 1423, x: 1080, y: 5640, zoom: 2.1, ease: "whip" },
  { frame: 1466, x: 1080, y: 5640, zoom: 2.1, ease: "smooth" },
  // Beat 16 (0, 5760) - Drag Left + TRUE ZOOM OUT 2x faster (1.65x -> 1.0x)
  { frame: 1489, x: 0, y: 5460, zoom: 1.65, ease: "whip" },
  { frame: 1527, x: 0, y: 5760, zoom: 1.0, ease: "whip" },
  { frame: 1566, x: 0, y: 5760, zoom: 1.0, ease: "smooth" },
  // Beat 17 (0, 7680) - Drag Down
  { frame: 1589, x: 0, y: 7680, zoom: 1.0, ease: "whip" },
  { frame: 1666, x: 0, y: 7680, zoom: 1.04, ease: "smooth" },
  // Beat 18 (1080, 7680) - Drag Right + DEEP ZOOM IN 2x faster (396px * 2.12 = 840px)
  { frame: 1689, x: 1080, y: 7560, zoom: 1.0, ease: "whip" },
  { frame: 1737, x: 1080, y: 7560, zoom: 2.12, ease: "whip" },
  { frame: 1786, x: 1080, y: 7560, zoom: 2.12, ease: "smooth" },
  // Beat 19 (2160, 7680) - Drag Right + Reset Zoom
  { frame: 1809, x: 2160, y: 7680, zoom: 1.0, ease: "whip" },
  { frame: 1906, x: 2160, y: 7680, zoom: 1.04, ease: "smooth" },
  // Beat 20 (3240, 7680) - Drag Right + TRUE ZOOM OUT 2x faster (1.62x -> 1.0x)
  { frame: 1929, x: 3240, y: 7600, zoom: 1.62, ease: "whip" },
  { frame: 1971, x: 3240, y: 7680, zoom: 1.0, ease: "whip" },
  { frame: 2014, x: 3240, y: 7680, zoom: 1.0, ease: "smooth" },
  // Beat 21 (3240, 9600) - Drag Down + DEEP ZOOM IN 2x faster (396px * 2.10 = 832px)
  { frame: 2037, x: 3240, y: 9480, zoom: 1.0, ease: "whip" },
  { frame: 2079, x: 3240, y: 9480, zoom: 2.1, ease: "whip" },
  { frame: 2122, x: 3240, y: 9480, zoom: 2.1, ease: "smooth" },
  // Beat 22 (2160, 9600) - Drag Left + Reset Zoom
  { frame: 2145, x: 2160, y: 9600, zoom: 1.0, ease: "whip" },
  { frame: 2230, x: 2160, y: 9600, zoom: 1.04, ease: "smooth" },
  // Beat 23 (1080, 9600) - Drag Left
  { frame: 2253, x: 1080, y: 9600, zoom: 1.0, ease: "whip" },
  { frame: 2338, x: 1080, y: 9600, zoom: 1.04, ease: "smooth" },
  // Beat 24 (0, 9600) - Drag Left + TRUE ZOOM OUT 2x faster (1.65x -> 1.0x)
  { frame: 2361, x: 0, y: 9320, zoom: 1.65, ease: "whip" },
  { frame: 2413, x: 0, y: 9600, zoom: 1.0, ease: "whip" },
  { frame: 2466, x: 0, y: 9600, zoom: 1.0, ease: "smooth" },
  // Beat 25 (0, 11520) - Drag Down + Final Settle
  { frame: 2489, x: 0, y: 11520, zoom: 1.0, ease: "whip" },
  { frame: T, x: 0, y: 11520, zoom: 1.05, ease: "smooth" },
];

/**
 * Cropped real news screenshot (strips bottom white ad banner) framed in archival
 * newsprint with SUMBER credit strip.
 */
const CroppedNewsCard: React.FC<{
  delayFrames?: number;
  rotationDeg?: number;
  width?: number;
}> = ({ delayFrames = 4, rotationDeg = -1.2, width = 880 }) => (
  <FoldedPaperReveal
    delayFrames={delayFrames}
    durationFrames={18}
    rotationDeg={rotationDeg}
    style={{ width }}
  >
    <div
      style={{
        backgroundColor: DOT_GRID_PALETTE.paperFoldFront,
        padding: 18,
        border: "3px solid #141413",
      }}
    >
      <div
        style={{
          width: "100%",
          height: 440,
          overflow: "hidden",
          border: "1px solid rgba(20, 20, 19, 0.25)",
        }}
      >
        <Img
          src={staticFile(ASSETS.newsClipping)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            filter: "contrast(1.06) saturate(0.92)",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 14,
          display: "inline-flex",
          alignItems: "center",
          backgroundColor: DOT_GRID_PALETTE.inkBlack,
          color: DOT_GRID_PALETTE.cardText,
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: "0.06em",
          padding: "7px 14px",
          borderLeft: `5px solid ${DOT_GRID_PALETTE.markerRed}`,
        }}
      >
        SUMBER: JAWA POS · DESEMBER 2026
      </div>
    </div>
  </FoldedPaperReveal>
);

/**
 * Clean framed documentary photo with optional InkLabelStrip caption.
 */
const FramedPhoto: React.FC<{
  src: string;
  label?: string;
  width?: number;
  height?: number;
  delayFrames?: number;
  rotationDeg?: number;
  labelSize?: number;
}> = ({
  src,
  label,
  width = 860,
  height = 560,
  delayFrames = 4,
  rotationDeg = 0,
  labelSize = 32,
}) => (
  <FoldedPaperReveal
    delayFrames={delayFrames}
    durationFrames={18}
    rotationDeg={rotationDeg}
    style={{ width }}
  >
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        backgroundColor: DOT_GRID_PALETTE.inkBlack,
        border: "6px solid #F4F3EE",
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.06) saturate(0.88)",
        }}
      />
      {label ? (
        <div style={{ position: "absolute", left: 16, bottom: 16 }}>
          <InkLabelStrip
            text={label}
            delayFrames={delayFrames + 8}
            fontSize={labelSize}
          />
        </div>
      ) : null}
    </div>
  </FoldedPaperReveal>
);

/**
 * Transparent PNG cutout mounted on a warm archival card so FoldedPaperReveal
 * unfolds a realistic paper sheet with zero floating flaps.
 */
const ArchivalCutoutCard: React.FC<{
  src: string;
  label?: string;
  width?: number;
  delayFrames?: number;
  rotationDeg?: number;
}> = ({ src, label, width = 680, delayFrames = 14, rotationDeg = -2 }) => (
  <FoldedPaperReveal
    delayFrames={delayFrames}
    durationFrames={18}
    rotationDeg={rotationDeg}
    style={{ width }}
  >
    <div
      style={{
        backgroundColor: DOT_GRID_PALETTE.paperFoldFront,
        padding: "26px 28px",
        border: "2px solid rgba(20, 20, 19, 0.25)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{ width: "86%", height: "auto", display: "block" }}
      />
      {label ? (
        <InkLabelStrip
          text={label}
          delayFrames={delayFrames + 10}
          fontSize={32}
        />
      ) : null}
    </div>
  </FoldedPaperReveal>
);

/**
 * Stage safe-zone wrapper (y 100 -> 1530, keeping clear of CaptionBar & Watermark).
 */
const BeatLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "relative",
      width: 1080,
      height: 1920,
      padding: "110px 72px 390px 72px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: 34,
      boxSizing: "border-box",
    }}
  >
    {children}
  </div>
);

/**
 * Dedicated Frame-0 Thumbnail (silent, crisp Dot-Grid Editorial cover).
 */
const ThumbnailCard: React.FC = () => (
  <DotGridStage cameraMove="hold_breathe" enableMotionBlur={false}>
    <Freeze frame={40}>
      <BeatLayout>
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 14,
          }}
        >
          <InkLabelStrip text="PIDATO VIRAL · 2026" delayFrames={0} fontSize={26} />
          <HighlighterSweep width="100%" height={116} delayFrames={0}>
            <div
              style={{
                padding: "12px 20px",
                fontFamily: MERRIWEATHER,
                fontWeight: 900,
                fontSize: 64,
                lineHeight: 1.08,
                color: DOT_GRID_PALETTE.inkBlack,
              }}
            >
              BUAT APA JADI SARJANA?
            </div>
          </HighlighterSweep>
        </div>

        <div style={{ position: "relative" }}>
          <CroppedNewsCard delayFrames={0} rotationDeg={-1.4} width={900} />
          <RedMarkerStroke
            variant="circle"
            width={360}
            height={220}
            delayFrames={0}
            style={{ position: "absolute", right: -10, top: 150 }}
          />
        </div>
      </BeatLayout>
    </Freeze>
  </DotGridStage>
);

/**
 * Compact 45% world-scale wrapper for Deep Zoom-In beats (880px * 0.45 = 396px at 1.0x -> ~851px at 2.15x).
 */
const ZoomTarget: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      width: 880,
      transform: "scale(0.45)",
      transformOrigin: "center center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 24,
    }}
  >
    {children}
  </div>
);

/**
 * Renders all 25 beats at their unique world coordinates inside <DotGridWorldCanvas />.
 * Beats mount 28 frames early so incoming components are already present at their
 * destination on the dot-grid and glide in opposite to the camera drag.
 */
const WorldContent: React.FC = () => {
  const wrapBeat = (idx: number, content: React.ReactNode) => {
    const b = BEATS[idx];
    const from = idx === 0 ? 1 : Math.max(1, b.start - 28);
    const to = Math.min(T, b.end + 26);
    const chapterTag = idx < 11 ? "01 / 03" : idx < 19 ? "02 / 03" : "03 / 03";
    const stampText =
      idx % 6 === 0
        ? "ARSIP"
        : idx % 6 === 1
          ? "VIRAL"
          : idx % 6 === 2
            ? "FAKTA"
            : idx % 6 === 3
              ? "KASUS"
              : idx % 6 === 4
                ? "DATA"
                : "BUKTI";
    return (
      <DotGridBeat key={b.id} x={b.x} y={b.y}>
        <Sequence from={from} durationInFrames={Math.max(1, to - from)} layout="none">
          <div style={{ position: "relative", width: 1080, height: 1920 }}>
            <EditorialAccessories
              caseCode="KASUS // SARJANA PANGAN 2026"
              chapterTag={chapterTag}
              stampText={stampText}
              showAguudStamp={idx === 23}
              seed={idx + 1}
            />
            {content}
          </div>
        </Sequence>
      </DotGridBeat>
    );
  };

  return (
    <>
      {/* Beat 1: Hook Title + Toga Cutout on Archival Card */}
      {wrapBeat(
        0,
        <BeatLayout>
          <DashedGuidePath
            variant="horizontal"
            width={936}
            height={18}
            delayFrames={2}
            style={{ position: "absolute", top: 240, left: 72 }}
          />
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
            <FoldedTextReveal
              text="Viral di Panggung Wisuda"
              delayFrames={6}
              style={{
                fontFamily: MERRIWEATHER,
                fontWeight: 700,
                fontSize: 44,
                color: DOT_GRID_PALETTE.inkMuted,
              }}
            />
            <HighlighterSweep width="100%" height={175} delayFrames={10} durationFrames={16}>
              <div style={{ padding: "14px 20px" }}>
                <FoldedTextReveal
                  text={"BUAT APA\nJADI SARJANA?"}
                  mode="line"
                  delayFrames={12}
                  staggerFrames={5}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 68,
                    lineHeight: 1.08,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
          </div>
          <ArchivalCutoutCard
            src={ASSETS.togaCutout}
            label="SIMBOL KELULUSAN SARJANA"
            width={660}
            delayFrames={18}
            rotationDeg={-2.2}
          />
        </BeatLayout>
      )}

      {/* Beat 2: News Clipping + "Kalau Tidak Ada Makan" (pre-present during drag) */}
      {wrapBeat(
        1,
        <BeatLayout>
          <div style={{ position: "relative" }}>
            <CroppedNewsCard delayFrames={4} rotationDeg={1.1} width={900} />
            <RedMarkerStroke
              variant="circle"
              width={320}
              height={210}
              delayFrames={32}
              style={{ position: "absolute", left: 260, top: 20 }}
            />
          </div>
          <HighlighterSweep width="92%" height={90} delayFrames={24}>
            <div style={{ padding: "12px 20px" }}>
              <FoldedTextReveal
                text="“Kalau tidak ada makan?”"
                delayFrames={26}
                style={{
                  fontFamily: MERRIWEATHER,
                  fontWeight: 900,
                  fontSize: 46,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
            </div>
          </HighlighterSweep>
        </BeatLayout>
      )}

      {/* Beat 3: Giant 2026 + 6 Desember Card */}
      {wrapBeat(
        2,
        <BeatLayout>
          <DashedGuidePath
            variant="arc"
            width={780}
            height={420}
            delayFrames={10}
            style={{ position: "absolute", top: 200, left: 150 }}
          />
          <HighlighterSweep width="82%" height={220} delayFrames={12} durationFrames={16}>
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                padding: "10px 0",
              }}
            >
              <FoldedTextReveal
                text="2026"
                mode="char"
                delayFrames={14}
                staggerFrames={3}
                style={{
                  fontFamily: PLAYFAIR_DISPLAY,
                  fontWeight: 900,
                  fontSize: 184,
                  lineHeight: 0.95,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
            </div>
          </HighlighterSweep>
          <EditorialStatCard
            label="LAPORAN JAWA POS SOLO BALAPAN"
            stat="6 DES"
            context="Pernyataan disampaikan langsung di podium wisuda Bandung"
            delta="Universitas Kebangsaan RI"
            delayFrames={20}
            style={{ width: 840 }}
          />
        </BeatLayout>
      )}

      {/* Beat 4: DEEP ZOOM IN (1.0 -> 2.15x) on compact 396px UKRI Podium Card */}
      {wrapBeat(
        3,
        <BeatLayout>
          <DashedGuidePath
            variant="arc"
            width={880}
            height={520}
            delayFrames={6}
            style={{ position: "absolute", top: 420, left: 100 }}
          />
          <ZoomTarget>
            <FramedPhoto
              src={ASSETS.podiumMic}
              label="WISUDA UKRI · BANDUNG"
              width={880}
              height={580}
              delayFrames={6}
              rotationDeg={-1}
              labelSize={24}
            />
            <div style={{ position: "relative", width: "100%" }}>
              <FoldedTextReveal
                text="Universitas Kebangsaan Republik Indonesia"
                delayFrames={12}
                style={{
                  fontFamily: MERRIWEATHER,
                  fontWeight: 900,
                  fontSize: 44,
                  lineHeight: 1.2,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
              <RedMarkerStroke
                variant="underline"
                width={640}
                height={26}
                delayFrames={30}
                style={{ marginTop: 8 }}
              />
            </div>
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 5: Chapter 1 Card (bold vertical portrait spread) */}
      {wrapBeat(
        4,
        <BeatLayout>
          <DashedGuidePath
            variant="horizontal"
            width={936}
            height={18}
            delayFrames={6}
          />
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 22 }}>
            <FoldedTextReveal
              text="01"
              mode="char"
              delayFrames={6}
              staggerFrames={3}
              style={{
                fontFamily: PLAYFAIR_DISPLAY,
                fontWeight: 900,
                fontSize: 164,
                lineHeight: 0.9,
                color: DOT_GRID_PALETTE.inkBlack,
              }}
            />
            <HighlighterSweep width="100%" height={154} delayFrames={10}>
              <div style={{ padding: "14px 26px" }}>
                <FoldedTextReveal
                  text="Babak 1"
                  delayFrames={12}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 112,
                    lineHeight: 1.02,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
            <InkLabelStrip
              text="PANGAN SEBAGAI FONDASI NEGARA"
              delayFrames={18}
              fontSize={36}
            />
          </div>
          <EditorialStatCard
            label="FOKUS UTAMA PIDATO"
            stat="KETAHANAN PANGAN"
            context="Menjadi fondasi sebelum bicara kemajuan lainnya"
            delayFrames={22}
            style={{ width: "100%" }}
          />
          <RedMarkerStroke
            variant="squiggle"
            width={760}
            height={110}
            delayFrames={26}
          />
        </BeatLayout>
      )}

      {/* Beat 6: TRUE ZOOM OUT (1.65x -> 1.0x) revealing 438 Wisudawan + Toga */}
      {wrapBeat(
        5,
        <BeatLayout>
          <div style={{ position: "relative", width: 860 }}>
            <EditorialStatCard
              label="AUDIENS WISUDA BANDUNG"
              stat="438"
              context="Wisudawan menyaksikan langsung pidato Presiden Prabowo"
              delta="Fokus utama: Ketahanan Pangan"
              delayFrames={8}
              style={{ width: "100%" }}
            />
            <RedMarkerStroke
              variant="circle"
              width={290}
              height={180}
              delayFrames={16}
              style={{ position: "absolute", left: 10, top: 68 }}
            />
          </div>
          <ArchivalCutoutCard
            src={ASSETS.togaCutout}
            label="WISUDAWAN DI BANDUNG"
            width={560}
            delayFrames={16}
            rotationDeg={2.4}
          />
        </BeatLayout>
      )}

      {/* Beat 7: DEEP ZOOM IN (1.0 -> 2.12x) on compact 396px Pangan Fondasi Utama + Rice */}
      {wrapBeat(
        6,
        <BeatLayout>
          <DashedGuidePath
            variant="horizontal"
            width={936}
            height={18}
            delayFrames={6}
            style={{ position: "absolute", top: 320, left: 72 }}
          />
          <ZoomTarget>
            <HighlighterSweep width="100%" height={106} delayFrames={8}>
              <div style={{ padding: "12px 20px" }}>
                <FoldedTextReveal
                  text="PANGAN = FONDASI UTAMA"
                  delayFrames={10}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 48,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
            <FramedPhoto
              src={ASSETS.riceBowl}
              label="KETAHANAN PANGAN NASIONAL"
              width={880}
              height={580}
              delayFrames={12}
              rotationDeg={1.2}
              labelSize={24}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 8: Kemandirian Pangan & Pupuk */}
      {wrapBeat(
        7,
        <BeatLayout>
          <DashedGuidePath
            variant="trend"
            width={920}
            height={220}
            delayFrames={10}
            style={{ position: "absolute", top: 180, left: 80 }}
          />
          <FoldedTextReveal
            text="Kemandirian Pangan"
            delayFrames={12}
            style={{
              fontFamily: MERRIWEATHER,
              fontWeight: 900,
              fontSize: 60,
              color: DOT_GRID_PALETTE.inkBlack,
            }}
          />
          <FramedPhoto
            src={ASSETS.fertilizerSoil}
            label="DISTRIBUSI PUPUK & PANEN PETANI"
            width={860}
            height={580}
            delayFrames={16}
            rotationDeg={-1.3}
          />
        </BeatLayout>
      )}

      {/* Beat 9: DEEP ZOOM IN (1.0 -> 2.10x) on compact 396px FactStackCard */}
      {wrapBeat(
        8,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip
              text="POIN KUNCI PIDATO PANGAN"
              delayFrames={6}
              fontSize={28}
            />
            <FactStackCard
              rows={[
                {
                  headline: "Kemandirian Pangan",
                  sublabel: "Prioritas utama agar bangsa tidak bergantung impor",
                },
                {
                  headline: "Kelancaran Pupuk",
                  sublabel: "Distribusi tepat waktu ke petani di lapangan",
                },
                {
                  headline: "Hasil Panen Terjaga",
                  sublabel: "Produksi petani tidak boleh terhambat birokrasi",
                },
              ]}
              delayFrames={10}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 10: TRUE ZOOM OUT (1.62x -> 1.0x) on Integritas Quote */}
      {wrapBeat(
        9,
        <BeatLayout>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 26 }}>
            <InkLabelStrip
              text="PESAN UTAMA PIDATO"
              delayFrames={4}
              fontSize={32}
            />
            <EditorialQuoteCard
              quote="Sarjana harus punya integritas dan kejujuran, bukan sekadar pintar secara akademis."
              attribution="Pesan Pidato Wisuda UKRI, 2026"
              delayFrames={8}
              style={{ width: "100%" }}
            />
            <HighlighterSweep width="100%" height={98} delayFrames={18}>
              <div style={{ padding: "12px 22px" }}>
                <FoldedTextReveal
                  text="INTEGRITAS > SEKADAR GELAR"
                  delayFrames={20}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 42,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
          </div>
          <RedMarkerStroke
            variant="squiggle"
            width={720}
            height={100}
            delayFrames={24}
          />
        </BeatLayout>
      )}

      {/* Beat 11: Akademis vs Integritas (portrait flex-col) */}
      {wrapBeat(
        10,
        <BeatLayout>
          <FoldedTextReveal
            text="Syarat Sarjana Ideal"
            delayFrames={8}
            style={{
              fontFamily: MERRIWEATHER,
              fontWeight: 900,
              fontSize: 64,
              color: DOT_GRID_PALETTE.inkBlack,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 24, width: "100%" }}>
            <EditorialStatCard
              label="ASPEK 01"
              stat="PINTAR"
              context="Cakap ilmu & riset akademis"
              delayFrames={12}
              style={{ width: "100%" }}
            />
            <EditorialStatCard
              label="ASPEK 02"
              stat="JUJUR"
              context="Punya integritas & moralitas"
              delayFrames={18}
              style={{ width: "100%" }}
            />
          </div>
          <RedMarkerStroke
            variant="arrow"
            width={480}
            height={90}
            delayFrames={26}
          />
        </BeatLayout>
      )}

      {/* Beat 12: DEEP ZOOM IN (1.0 -> 2.12x) on compact 396px Debat Medsos */}
      {wrapBeat(
        11,
        <BeatLayout>
          <ZoomTarget>
            <HighlighterSweep width="100%" height={106} delayFrames={6}>
              <div style={{ padding: "10px 20px" }}>
                <FoldedTextReveal
                  text="BABAK 2 · DEBAT MEDSOS"
                  delayFrames={8}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 48,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
            <div style={{ position: "relative" }}>
              <FramedPhoto
                src={ASSETS.smartphoneDebate}
                label="REAKSI WARGANET & PENGAMAT"
                width={880}
                height={560}
                delayFrames={10}
                rotationDeg={1.2}
                labelSize={24}
              />
              <RedMarkerStroke
                variant="circle"
                width={320}
                height={220}
                delayFrames={28}
                style={{ position: "absolute", left: 60, bottom: 20 }}
              />
            </div>
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 13: Potongan Kalimat Viral (News Clipping #2) */}
      {wrapBeat(
        12,
        <BeatLayout>
          <InkLabelStrip
            text="POTONGAN KALIMAT YANG MEMICU KONTROVERSI"
            delayFrames={10}
            fontSize={32}
          />
          <CroppedNewsCard delayFrames={14} rotationDeg={-1.4} width={880} />
          <FoldedTextReveal
            text="Langsung viral dan membelah opini publik"
            delayFrames={22}
            style={{
              fontFamily: INTER_TIGHT,
              fontWeight: 700,
              fontSize: 40,
              color: DOT_GRID_PALETTE.inkBlack,
            }}
          />
        </BeatLayout>
      )}

      {/* Beat 14: Kritik Warganet */}
      {wrapBeat(
        13,
        <BeatLayout>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 26 }}>
            <InkLabelStrip
              text="SUARA KRITIK WARGANET"
              delayFrames={8}
              fontSize={32}
            />
            <EditorialQuoteCard
              quote="Kalimat itu terkesan mengecilkan perjuangan kuliah, apalagi diucapkan di hari kelulusan."
              attribution="Sorotan Netizen & Pengamat Pendidikan"
              delayFrames={12}
              style={{ width: "100%" }}
            />
            <HighlighterSweep width="100%" height={98} delayFrames={20}>
              <div style={{ padding: "12px 22px" }}>
                <FoldedTextReveal
                  text="DIUCAPKAN DI HARI WISUDA"
                  delayFrames={22}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 42,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
          </div>
          <RedMarkerStroke
            variant="underline"
            width={700}
            height={28}
            delayFrames={26}
          />
        </BeatLayout>
      )}

      {/* Beat 15: DEEP ZOOM IN (1.0 -> 2.10x) on compact 396px Perjuangan Kuliah Stack */}
      {wrapBeat(
        14,
        <BeatLayout>
          <ZoomTarget>
            <FoldedTextReveal
              text="Kenapa Terasa Sensitif?"
              delayFrames={6}
              style={{
                fontFamily: MERRIWEATHER,
                fontWeight: 900,
                fontSize: 52,
                color: DOT_GRID_PALETTE.inkBlack,
              }}
            />
            <FactStackCard
              rows={[
                {
                  headline: "4+ Tahun Kuliah",
                  sublabel: "Kerja keras riset, tugas akhir, dan ujian",
                },
                {
                  headline: "Biaya & Pengorbanan",
                  sublabel: "Investasi besar keluarga demi gelar sarjana",
                },
                {
                  headline: "Hari Kelulusan Sakral",
                  sublabel: "Momen apresiasi pencapaian akademik mahasiswa",
                },
              ]}
              delayFrames={10}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 16: TRUE ZOOM OUT (1.65x -> 1.0x) on Split Compare Perut vs Riset */}
      {wrapBeat(
        15,
        <BeatLayout>
          <FoldedTextReveal
            text="Bukan Pilihan Biner"
            delayFrames={8}
            style={{
              fontFamily: MERRIWEATHER,
              fontWeight: 900,
              fontSize: 52,
              color: DOT_GRID_PALETTE.inkBlack,
            }}
          />
          <SplitCompareBoard
            left={{
              kicker: "KUBU A",
              title: "Perut",
              rows: [
                { year: "PANGAN", detail: "Kebutuhan dasar setiap warga", highlighted: true },
                { year: "PERTANIAN", detail: "Ketahanan stok nasional" },
              ],
              bottomLabel: "PERAN",
              bottomValue: "Fondasi",
            }}
            right={{
              kicker: "KUBU B",
              title: "Riset",
              rows: [
                { year: "KAMPUS", detail: "Mencetak inovasi & SDM", highlighted: true },
                { year: "TEKNOLOGI", detail: "Modernisasi sektor pangan" },
              ],
              bottomLabel: "PERAN",
              bottomValue: "Penggerak",
            }}
            delayFrames={10}
          />
        </BeatLayout>
      )}

      {/* Beat 17: Negara Modern - Riset & Pangan Beriringan */}
      {wrapBeat(
        16,
        <BeatLayout>
          <HighlighterSweep width="100%" height={106} delayFrames={10}>
            <div style={{ padding: "10px 20px" }}>
              <FoldedTextReveal
                text="RISET & PANGAN BERIRINGAN"
                delayFrames={12}
                style={{
                  fontFamily: MERRIWEATHER,
                  fontWeight: 900,
                  fontSize: 44,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
            </div>
          </HighlighterSweep>
          <FramedPhoto
            src={ASSETS.riceBowl}
            label="NEGARA MODERN TAK MEMBENTURKAN"
            width={860}
            height={560}
            delayFrames={16}
            rotationDeg={-1}
          />
        </BeatLayout>
      )}

      {/* Beat 18: DEEP ZOOM IN (1.0 -> 2.12x) on compact 396px Lapangan Kerja */}
      {wrapBeat(
        17,
        <BeatLayout>
          <ZoomTarget>
            <FoldedTextReveal
              text="Masalah Nyata Sarjana"
              delayFrames={6}
              style={{
                fontFamily: MERRIWEATHER,
                fontWeight: 900,
                fontSize: 52,
                color: DOT_GRID_PALETTE.inkBlack,
              }}
            />
            <FramedPhoto
              src={ASSETS.briefcaseCv}
              label="LAPANGAN KERJA YANG SEMPIT"
              width={880}
              height={550}
              delayFrames={10}
              rotationDeg={1.2}
              labelSize={24}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 19: Stat Card Sarjana Hari Ini */}
      {wrapBeat(
        18,
        <BeatLayout>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
            <InkLabelStrip
              text="REALITA LULUSAN BARU"
              delayFrames={6}
              fontSize={32}
            />
            <EditorialStatCard
              label="SOROTAN WARGANET HARI INI"
              stat="LAPANGAN KERJA"
              context="Masalah utama lulusan bukan cuma soal pangan, tapi akses kerja yang sesuai keahlian"
              delta="Butuh serapan industri & riset"
              delayFrames={12}
              style={{ width: "100%" }}
            />
            <HighlighterSweep width="100%" height={96} delayFrames={20}>
              <div style={{ padding: "12px 22px" }}>
                <FoldedTextReveal
                  text="AKSES KERJA SESUAI KEAHLIAN"
                  delayFrames={22}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 38,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
          </div>
          <RedMarkerStroke
            variant="underline"
            width={700}
            height={28}
            delayFrames={24}
          />
        </BeatLayout>
      )}

      {/* Beat 20: TRUE ZOOM OUT (1.62x -> 1.0x) on Chapter 3 - Kubu Pendukung */}
      {wrapBeat(
        19,
        <BeatLayout>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 26 }}>
            <HighlighterSweep width="100%" height={126} delayFrames={8}>
              <div style={{ padding: "14px 22px" }}>
                <FoldedTextReveal
                  text="BABAK 3 · KUBU PENDUKUNG"
                  delayFrames={10}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 54,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
            <EditorialQuoteCard
              quote="Ucapan Prabowo adalah bentuk realisme pemimpin menghadapi ancaman krisis pangan global."
              attribution="Pembelaan Pendukung"
              delayFrames={12}
              style={{ width: "100%" }}
            />
          </div>
          <RedMarkerStroke
            variant="squiggle"
            width={720}
            height={100}
            delayFrames={22}
          />
        </BeatLayout>
      )}

      {/* Beat 21: DEEP ZOOM IN (1.0 -> 2.10x) on compact 396px Krisis Pangan Global */}
      {wrapBeat(
        20,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip
              text="REALISME ANCAMAN GLOBAL"
              delayFrames={6}
              fontSize={28}
            />
            <FactStackCard
              rows={[
                {
                  headline: "Krisis Pangan Global",
                  sublabel: "Rantai pasok dunia makin rentan terhadap konflik & iklim",
                },
                {
                  headline: "Prioritas Nasional",
                  sublabel: "Stabilitas pangan menjaga daya tahan ekonomi rakyat",
                },
                {
                  headline: "Arah Pembangunan",
                  sublabel: "Mendorong fokus kebijakan yang langsung menyentuh perut",
                },
              ]}
              delayFrames={10}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 22: Kampus Membumi */}
      {wrapBeat(
        21,
        <BeatLayout>
          <FoldedTextReveal
            text="Kampus Lebih Membumi"
            delayFrames={10}
            style={{
              fontFamily: MERRIWEATHER,
              fontWeight: 900,
              fontSize: 54,
              color: DOT_GRID_PALETTE.inkBlack,
            }}
          />
          <FramedPhoto
            src={ASSETS.fertilizerSoil}
            label="MENYELESAIKAN PERSOALAN NYATA"
            width={860}
            height={560}
            delayFrames={14}
            rotationDeg={-1.2}
          />
        </BeatLayout>
      )}

      {/* Beat 23: Solusi Sektor Pertanian + Toga Cutout (#3) */}
      {wrapBeat(
        22,
        <BeatLayout>
          <ArchivalCutoutCard
            src={ASSETS.togaCutout}
            label="KONTRIBUSI NYATA SARJANA"
            width={580}
            delayFrames={10}
            rotationDeg={-2}
          />
          <RedMarkerStroke
            variant="arrow"
            width={440}
            height={110}
            delayFrames={18}
          />
          <HighlighterSweep width="94%" height={100} delayFrames={20}>
            <div style={{ padding: "10px 20px" }}>
              <FoldedTextReveal
                text="SARJANA TURUN KE PERTANIAN"
                delayFrames={22}
                style={{
                  fontFamily: MERRIWEATHER,
                  fontWeight: 900,
                  fontSize: 40,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
            </div>
          </HighlighterSweep>
        </BeatLayout>
      )}

      {/* Beat 24: TRUE ZOOM OUT (1.65x -> 1.0x) on Split Compare Final */}
      {wrapBeat(
        23,
        <BeatLayout>
          <FoldedTextReveal
            text="Satu Kesimpulan"
            delayFrames={8}
            style={{
              fontFamily: MERRIWEATHER,
              fontWeight: 900,
              fontSize: 56,
              color: DOT_GRID_PALETTE.inkBlack,
            }}
          />
          <SplitCompareBoard
            left={{
              kicker: "KEBUTUHAN 1",
              title: "Kenyang",
              rows: [
                { year: "PANGAN", detail: "Rakyat kuat & sehat", highlighted: true },
              ],
              bottomLabel: "POSISI",
              bottomValue: "Wajib",
            }}
            right={{
              kicker: "KEBUTUHAN 2",
              title: "Pintar",
              rows: [
                { year: "ILMU", detail: "Riset & inovasi maju", highlighted: true },
              ],
              bottomLabel: "POSISI",
              bottomValue: "Wajib",
            }}
            delayFrames={10}
          />
        </BeatLayout>
      )}

      {/* Beat 25: Final Verdict */}
      {wrapBeat(
        24,
        <BeatLayout>
          <DashedGuidePath
            variant="arc"
            width={780}
            height={380}
            delayFrames={8}
            style={{ position: "absolute", top: 240, left: 150 }}
          />
          <div style={{ position: "relative", width: "100%" }}>
            <HighlighterSweep width="100%" height={175} delayFrames={12} durationFrames={16}>
              <div style={{ padding: "14px 22px" }}>
                <FoldedTextReveal
                  text={"SAMA-SAMA\nDIBUTUHKAN"}
                  mode="line"
                  delayFrames={14}
                  staggerFrames={5}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 68,
                    lineHeight: 1.08,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
            <RedMarkerStroke
              variant="circle"
              width={420}
              height={210}
              delayFrames={24}
              style={{ position: "absolute", right: 10, top: -15 }}
            />
          </div>
          <EditorialStatCard
            label="MASA DEPAN BANGSA"
            stat="PERUT + ILMU"
            context="Pangan yang cukup dan pendidikan tinggi yang kuat berjalan beriringan"
            delayFrames={20}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}
    </>
  );
};

const SCENES: VideoSceneSpec[] = BEATS.map((b) => ({
  id: b.id,
  durationInFrames: b.end - b.start,
  render: () => null,
}));

export const PrabowoSarjanaPanganViralCase: React.FC = () => {
  return (
    <VideoShell
      thumbnail={<ThumbnailCard />}
      scenes={SCENES}
      words={WORDS}
      voiceoverSrc="videos/prabowo-sarjana-pangan-viral-case/audio/audio_concat.wav"
      sfxCues={SFX_CUES}
      elevatedCaptionShadow
      persistentStage={
        <DotGridWorldCanvas
          keyframes={CAMERA_KEYFRAMES}
          gridSpacing={84}
          chromaticAberration
          enableMotionBlur
          maxBlurPx={3.2}
        >
          <WorldContent />
        </DotGridWorldCanvas>
      }
    />
  );
};
