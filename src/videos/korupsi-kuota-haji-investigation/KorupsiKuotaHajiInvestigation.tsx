import React from "react";
import { Freeze, Img, Sequence, staticFile } from "remotion";
import rawWhisper from "../../../public/videos/korupsi-kuota-haji-investigation/audio/vo/raw_whisper.json";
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
} from "../../kits/investigation";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];

const cleanCaptionWord = (word: string, startSec: number): string => {
  let w = word
    .replace(/\bentre\b/gi, "antre")
    .replace(/\bArap\b/g, "Arab")
    .replace(/\bkuatah\b/gi, "kuota")
    .replace(/\bjema\b/gi, "jemaah")
    .replace(/\bregular\b/gi, "reguler")
    .replace(/\banteriannya\b/gi, "antreannya")
    .replace(/\bdukaan\b/gi, "dugaan")
    .replace(/\bbiru\b/gi, "biro")
    .replace(/\bpenghutan\b/gi, "pungutan")
    .replace(/\bPerkuata\b/gi, "per kuota")
    .replace(/\bmelayankan\b/gi, "melainkan")
    .replace(/\binstrument\b/gi, "instrumen")
    .replace(/\bmensubsi\b/gi, "mensubsidi")
    .replace(/\breal\b/gi, "riil")
    .replace(/\bkrekening\b/gi, "ke rekening")
    .replace(/\bpembahagian\b/gi, "pembagian");
  if (startSec >= 114 && startSec <= 121) {
    w = w.replace(/\b2022\b/g, "622");
  }
  if (startSec >= 122) {
    w = w.replace(/\bkota\b/gi, "kuota");
  }
  return w;
};

const WORDS = parseWhisperLines(WHISPER_LINES).map((w) => ({
  ...w,
  word: cleanCaptionWord(w.word, w.start),
}));

export const KORUPSI_KUOTA_HAJI_INVESTIGATION_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const T = KORUPSI_KUOTA_HAJI_INVESTIGATION_TOTAL_FRAMES;

const ASSETS = {
  newsAntara:
    "videos/korupsi-kuota-haji-investigation/assets/news-clipping-1.png",
  newsCnn:
    "videos/korupsi-kuota-haji-investigation/assets/news-clipping-2.png",
  newsDetik:
    "videos/korupsi-kuota-haji-investigation/assets/news-clipping-3.png",
  propDossier:
    "videos/korupsi-kuota-haji-investigation/assets/prop-quota-dossier-cutout.png",
  propEnvelope:
    "videos/korupsi-kuota-haji-investigation/assets/prop-fee-envelope-cutout.png",
  propVault:
    "videos/korupsi-kuota-haji-investigation/assets/prop-vault-ledger-cutout.png",
} as const;

const SFX_CUES: SfxCue[] = [
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 0.15, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 5.15, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 10.6, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 18.25, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 23.4, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav", atSec: 32.8, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 42.6, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 49.0, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 62.1, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 66.6, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 79.5, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 92.5, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 114.6, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 125.5, volume: 0.35 },
];

type BeatRange = {
  id: string;
  start: number;
  end: number;
  x: number;
  y: number;
};

/**
 * 27 unique world cells (every beat <= 192 frames / 6.4s <= 7s).
 * Randomized non-repeating path: max 2 consecutive drags in the same direction.
 */
const BEATS: BeatRange[] = [
  { id: "beat-01-antre-haji", start: 1, end: 155, x: 0, y: 0 },
  { id: "beat-02-kuota-korupsi-news", start: 155, end: 318, x: 1080, y: 0 },
  { id: "beat-03-uu-8-2019", start: 318, end: 433, x: 1080, y: 1920 },
  { id: "beat-04-rasio-92-8", start: 433, end: 548, x: 2160, y: 3840 },
  { id: "beat-05-dossier-18400", start: 548, end: 702, x: 3240, y: 3840 },
  { id: "beat-06-skema-50-50", start: 702, end: 843, x: 3240, y: 1920 },
  { id: "beat-07-compare-aturan-fakta", start: 843, end: 985, x: 4320, y: 1920 },
  { id: "beat-08-8400-tertunda", start: 985, end: 1131, x: 4320, y: 3840 },
  { id: "beat-09-32-wafat", start: 1131, end: 1278, x: 3240, y: 5760 },
  { id: "beat-10-celah-travel", start: 1278, end: 1470, x: 2160, y: 5760 },
  { id: "beat-11-news-uang-percepatan", start: 1470, end: 1599, x: 1080, y: 5760 },
  { id: "beat-12-amplop-usd", start: 1599, end: 1729, x: 1080, y: 7680 },
  { id: "beat-13-news-bpk-622m", start: 1729, end: 1863, x: 0, y: 7680 },
  { id: "beat-14-rincian-622m", start: 1863, end: 1998, x: 0, y: 9600 },
  { id: "beat-15-pivot-duit-jemaah", start: 1998, end: 2111, x: 1080, y: 11520 },
  { id: "beat-16-total-188-triliun", start: 2111, end: 2223, x: 2160, y: 11520 },
  { id: "beat-17-beda-pintu-bpkh", start: 2223, end: 2387, x: 2160, y: 9600 },
  { id: "beat-18-brankas-bpkh", start: 2387, end: 2550, x: 3240, y: 9600 },
  { id: "beat-19-80-persen-sbsn", start: 2550, end: 2663, x: 4320, y: 9600 },
  { id: "beat-20-portofolio-syariah", start: 2663, end: 2775, x: 4320, y: 11520 },
  { id: "beat-21-nilai-manfaat", start: 2775, end: 2946, x: 3240, y: 13440 },
  { id: "beat-22-subsidi-87-vs-54", start: 2946, end: 3116, x: 2160, y: 13440 },
  { id: "beat-23-virtual-account", start: 3116, end: 3251, x: 2160, y: 15360 },
  { id: "beat-24-pos-bpkh-diaudit", start: 3251, end: 3440, x: 1080, y: 15360 },
  { id: "beat-25-kebocoran-kuota", start: 3440, end: 3630, x: 0, y: 17280 },
  { id: "beat-26-quote-sistem", start: 3630, end: 3767, x: 1080, y: 17280 },
  { id: "beat-27-verdict-jemaah", start: 3767, end: T, x: 2160, y: 19200 },
];

const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // Beat 1 (0, 0)
  { frame: 1, x: 0, y: 0, zoom: 1.0 },
  { frame: 142, x: 0, y: 0, zoom: 1.04, ease: "smooth" },
  // Beat 2 (1080, 0) - Right
  { frame: 165, x: 1080, y: 0, zoom: 1.0, ease: "whip" },
  { frame: 305, x: 1080, y: 0, zoom: 1.04, ease: "smooth" },
  // Beat 3 (1080, 1920) - Down + DEEP ZOOM IN
  { frame: 328, x: 1080, y: 1800, zoom: 1.0, ease: "whip" },
  { frame: 366, x: 1080, y: 1800, zoom: 2.12, ease: "whip" },
  { frame: 420, x: 1080, y: 1800, zoom: 2.12, ease: "smooth" },
  // Beat 4 (2160, 3840) - Diag-DR + TRUE ZOOM OUT
  { frame: 443, x: 2160, y: 3710, zoom: 1.64, ease: "whip" },
  { frame: 484, x: 2160, y: 3840, zoom: 1.0, ease: "whip" },
  { frame: 535, x: 2160, y: 3840, zoom: 1.0, ease: "smooth" },
  // Beat 5 (3240, 3840) - Right
  { frame: 558, x: 3240, y: 3840, zoom: 1.0, ease: "whip" },
  { frame: 688, x: 3240, y: 3840, zoom: 1.04, ease: "smooth" },
  // Beat 6 (3240, 1920) - Up + DEEP ZOOM IN
  { frame: 712, x: 3240, y: 1800, zoom: 1.0, ease: "whip" },
  { frame: 752, x: 3240, y: 1800, zoom: 2.12, ease: "whip" },
  { frame: 830, x: 3240, y: 1800, zoom: 2.12, ease: "smooth" },
  // Beat 7 (4320, 1920) - Right
  { frame: 853, x: 4320, y: 1920, zoom: 1.0, ease: "whip" },
  { frame: 972, x: 4320, y: 1920, zoom: 1.03, ease: "smooth" },
  // Beat 8 (4320, 3840) - Down + TRUE ZOOM OUT
  { frame: 995, x: 4320, y: 3710, zoom: 1.64, ease: "whip" },
  { frame: 1037, x: 4320, y: 3840, zoom: 1.0, ease: "whip" },
  { frame: 1118, x: 4320, y: 3840, zoom: 1.0, ease: "smooth" },
  // Beat 9 (3240, 5760) - Diag-DL + DEEP ZOOM IN
  { frame: 1141, x: 3240, y: 5640, zoom: 1.0, ease: "whip" },
  { frame: 1180, x: 3240, y: 5640, zoom: 2.1, ease: "whip" },
  { frame: 1265, x: 3240, y: 5640, zoom: 2.1, ease: "smooth" },
  // Beat 10 (2160, 5760) - Left
  { frame: 1288, x: 2160, y: 5760, zoom: 1.0, ease: "whip" },
  { frame: 1456, x: 2160, y: 5760, zoom: 1.04, ease: "smooth" },
  // Beat 11 (1080, 5760) - Left
  { frame: 1480, x: 1080, y: 5760, zoom: 1.0, ease: "whip" },
  { frame: 1586, x: 1080, y: 5760, zoom: 1.03, ease: "smooth" },
  // Beat 12 (1080, 7680) - Down + TRUE ZOOM OUT
  { frame: 1609, x: 1080, y: 7550, zoom: 1.62, ease: "whip" },
  { frame: 1650, x: 1080, y: 7680, zoom: 1.0, ease: "whip" },
  { frame: 1716, x: 1080, y: 7680, zoom: 1.0, ease: "smooth" },
  // Beat 13 (0, 7680) - Left
  { frame: 1739, x: 0, y: 7680, zoom: 1.0, ease: "whip" },
  { frame: 1850, x: 0, y: 7680, zoom: 1.04, ease: "smooth" },
  // Beat 14 (0, 9600) - Down
  { frame: 1873, x: 0, y: 9600, zoom: 1.0, ease: "whip" },
  { frame: 1985, x: 0, y: 9600, zoom: 1.04, ease: "smooth" },
  // Beat 15 (1080, 11520) - Diag-DR + DEEP ZOOM IN
  { frame: 2008, x: 1080, y: 11400, zoom: 1.0, ease: "whip" },
  { frame: 2046, x: 1080, y: 11400, zoom: 2.12, ease: "whip" },
  { frame: 2098, x: 1080, y: 11400, zoom: 2.12, ease: "smooth" },
  // Beat 16 (2160, 11520) - Right
  { frame: 2121, x: 2160, y: 11520, zoom: 1.0, ease: "whip" },
  { frame: 2210, x: 2160, y: 11520, zoom: 1.04, ease: "smooth" },
  // Beat 17 (2160, 9600) - Up
  { frame: 2233, x: 2160, y: 9600, zoom: 1.0, ease: "whip" },
  { frame: 2374, x: 2160, y: 9600, zoom: 1.04, ease: "smooth" },
  // Beat 18 (3240, 9600) - Right
  { frame: 2397, x: 3240, y: 9600, zoom: 1.0, ease: "whip" },
  { frame: 2536, x: 3240, y: 9600, zoom: 1.04, ease: "smooth" },
  // Beat 19 (4320, 9600) - Right + DEEP ZOOM IN
  { frame: 2560, x: 4320, y: 9480, zoom: 1.0, ease: "whip" },
  { frame: 2598, x: 4320, y: 9480, zoom: 2.1, ease: "whip" },
  { frame: 2650, x: 4320, y: 9480, zoom: 2.1, ease: "smooth" },
  // Beat 20 (4320, 11520) - Down + TRUE ZOOM OUT
  { frame: 2673, x: 4320, y: 11390, zoom: 1.64, ease: "whip" },
  { frame: 2714, x: 4320, y: 11520, zoom: 1.0, ease: "whip" },
  { frame: 2762, x: 4320, y: 11520, zoom: 1.0, ease: "smooth" },
  // Beat 21 (3240, 13440) - Diag-DL
  { frame: 2785, x: 3240, y: 13440, zoom: 1.0, ease: "whip" },
  { frame: 2932, x: 3240, y: 13440, zoom: 1.04, ease: "smooth" },
  // Beat 22 (2160, 13440) - Left
  { frame: 2956, x: 2160, y: 13440, zoom: 1.0, ease: "whip" },
  { frame: 3102, x: 2160, y: 13440, zoom: 1.04, ease: "smooth" },
  // Beat 23 (2160, 15360) - Down + DEEP ZOOM IN
  { frame: 3126, x: 2160, y: 15240, zoom: 1.0, ease: "whip" },
  { frame: 3164, x: 2160, y: 15240, zoom: 2.12, ease: "whip" },
  { frame: 3238, x: 2160, y: 15240, zoom: 2.12, ease: "smooth" },
  // Beat 24 (1080, 15360) - Left + TRUE ZOOM OUT
  { frame: 3261, x: 1080, y: 15230, zoom: 1.62, ease: "whip" },
  { frame: 3305, x: 1080, y: 15360, zoom: 1.0, ease: "whip" },
  { frame: 3426, x: 1080, y: 15360, zoom: 1.0, ease: "smooth" },
  // Beat 25 (0, 17280) - Diag-DL
  { frame: 3450, x: 0, y: 17280, zoom: 1.0, ease: "whip" },
  { frame: 3616, x: 0, y: 17280, zoom: 1.04, ease: "smooth" },
  // Beat 26 (1080, 17280) - Right
  { frame: 3640, x: 1080, y: 17280, zoom: 1.0, ease: "whip" },
  { frame: 3754, x: 1080, y: 17280, zoom: 1.04, ease: "smooth" },
  // Beat 27 (2160, 19200) - Diag-DR + Final Settle
  { frame: 3777, x: 2160, y: 19200, zoom: 1.0, ease: "whip" },
  { frame: T, x: 2160, y: 19200, zoom: 1.05, ease: "smooth" },
];

const NewsCard: React.FC<{
  src: string;
  credit: string;
  height?: number;
  delayFrames?: number;
  rotationDeg?: number;
  width?: number;
}> = ({
  src,
  credit,
  height = 720,
  delayFrames = 4,
  rotationDeg = -1.2,
  width = 880,
}) => (
  <FoldedPaperReveal
    delayFrames={delayFrames}
    durationFrames={48}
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
          height,
          overflow: "hidden",
          border: "1px solid rgba(20, 20, 19, 0.25)",
          backgroundColor: "#FFFFFF",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            filter: "contrast(1.05) saturate(0.94)",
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
          fontSize: 32,
          letterSpacing: "0.05em",
          padding: "8px 16px",
          borderLeft: `6px solid ${DOT_GRID_PALETTE.markerRed}`,
        }}
      >
        {credit}
      </div>
    </div>
  </FoldedPaperReveal>
);

const ArchivalCutoutCard: React.FC<{
  src: string;
  label?: string;
  width?: number;
  delayFrames?: number;
  rotationDeg?: number;
}> = ({ src, label, width = 760, delayFrames = 4, rotationDeg = -1.6 }) => (
  <FoldedPaperReveal
    delayFrames={delayFrames}
    durationFrames={48}
    rotationDeg={rotationDeg}
    style={{ width }}
  >
    <div
      style={{
        backgroundColor: DOT_GRID_PALETTE.paperFoldFront,
        padding: "28px 30px",
        border: "3px solid #141413",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{ width: "84%", maxHeight: 540, objectFit: "contain", display: "block" }}
      />
      {label ? (
        <InkLabelStrip text={label} delayFrames={delayFrames + 12} fontSize={32} />
      ) : null}
    </div>
  </FoldedPaperReveal>
);

const BeatLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "relative",
      width: 1080,
      height: 1920,
      padding: "120px 72px 390px 72px",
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
 * Dedicated Frame-0 Thumbnail (silent, crisp Dot-Grid Editorial cover).
 * Does not reuse any of the 3 news clippings or 3 prop cutouts.
 */
const ThumbnailCard: React.FC = () => (
  <DotGridStage cameraMove="hold_breathe" enableMotionBlur={false}>
    <Freeze frame={60}>
      <div style={{ position: "relative", width: 1080, height: 1920 }}>
        <EditorialAccessories
          caseCode="INVESTIGASI // KUOTA HAJI 2024–2026"
          chapterTag="DOKUMEN UTAMA"
          stampText="KASUS"
          seed={99}
        />
        <BeatLayout>
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 18,
            }}
          >
            <InkLabelStrip text="INVESTIGASI · DANA & KUOTA HAJI" delayFrames={0} fontSize={32} />
            <HighlighterSweep width="100%" height={138} delayFrames={0}>
              <div
                style={{
                  padding: "16px 22px",
                  fontFamily: MERRIWEATHER,
                  fontWeight: 900,
                  fontSize: 78,
                  lineHeight: 1.08,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              >
                KORUPSI KUOTA HAJI
              </div>
            </HighlighterSweep>
            <div
              style={{
                fontFamily: PLAYFAIR_DISPLAY,
                fontWeight: 900,
                fontSize: 56,
                lineHeight: 1.15,
                color: DOT_GRID_PALETTE.inkBlack,
              }}
            >
              Duit Jemaah Haji Ke Mana Aja?
            </div>
          </div>

          <div style={{ position: "relative", width: "100%" }}>
            <EditorialStatCard
              label="AUDIT BPK RI · PERSIDANGAN 2026"
              stat="Rp622,09 M"
              context="8.400 porsi haji reguler bergeser · Total dana jemaah di BPKH Rp188 Triliun"
              delayFrames={0}
              style={{ width: 936 }}
            />
            <RedMarkerStroke
              variant="circle"
              width={590}
              height={185}
              delayFrames={0}
              style={{ position: "absolute", left: 18, top: 68 }}
            />
          </div>
        </BeatLayout>
      </div>
    </Freeze>
  </DotGridStage>
);

const WorldContent: React.FC = () => {
  const wrapBeat = (idx: number, content: React.ReactNode) => {
    const b = BEATS[idx];
    const from = idx === 0 ? 1 : Math.max(1, b.start - 28);
    const to = Math.min(T, b.end + 26);
    const chapterTag = idx < 9 ? "01 / 03" : idx < 14 ? "02 / 03" : "03 / 03";
    const stamps = ["ARSIP", "KASUS", "FAKTA", "DATA", "BUKTI", "AUDIT"];
    return (
      <DotGridBeat key={b.id} x={b.x} y={b.y}>
        <Sequence from={from} durationInFrames={Math.max(1, to - from)} layout="none">
          <div style={{ position: "relative", width: 1080, height: 1920 }}>
            <EditorialAccessories
              caseCode="INVESTIGASI // KUOTA HAJI 2024–2026"
              chapterTag={chapterTag}
              stampText={stamps[idx % stamps.length]}
              showAguudStamp={idx === 13}
              seed={idx + 11}
            />
            {content}
          </div>
        </Sequence>
      </DotGridBeat>
    );
  };

  return (
    <>
      {/* Beat 1: 5,5 Juta Antre, 26 Tahun Tunggu */}
      {wrapBeat(
        0,
        <BeatLayout>
          <DashedGuidePath
            variant="horizontal"
            width={936}
            height={18}
            delayFrames={2}
            style={{ position: "absolute", top: 245, left: 72 }}
          />
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
            <InkLabelStrip text="DAFTAR TUNGGU HAJI INDONESIA" delayFrames={2} fontSize={32} />
            <HighlighterSweep width="100%" height={180} delayFrames={6} durationFrames={16}>
              <div style={{ padding: "14px 20px" }}>
                <FoldedTextReveal
                  text={"5,5 JUTA ORANG\nANTRE HAJI"}
                  mode="line"
                  delayFrames={6}
                  staggerFrames={5}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 72,
                    lineHeight: 1.08,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
          </div>
          <div style={{ position: "relative", width: "100%" }}>
            <EditorialStatCard
              label="RATA-RATA MASA TUNGGU REGULER"
              stat="26 TAHUN"
              context="Menabung & menunggu puluhan tahun demi satu nomor porsi ke Tanah Suci"
              delayFrames={14}
              style={{ width: 936 }}
            />
            <RedMarkerStroke
              variant="underline"
              width={480}
              height={42}
              delayFrames={24}
              style={{ position: "absolute", left: 40, top: 215 }}
            />
          </div>
        </BeatLayout>
      )}

      {/* Beat 2: News Clipping 1 (ANTARA) - Tambahan 20.000 Kuota 2024 */}
      {wrapBeat(
        1,
        <BeatLayout>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
            <InkLabelStrip text="TAMBAHAN 20.000 KUOTA · 2024" delayFrames={4} fontSize={32} />
            <FoldedTextReveal
              text="Malah Jadi Kasus Korupsi"
              mode="word"
              delayFrames={6}
              staggerFrames={3}
              style={{
                fontFamily: PLAYFAIR_DISPLAY,
                fontWeight: 900,
                fontSize: 64,
                lineHeight: 1.1,
                color: DOT_GRID_PALETTE.inkBlack,
              }}
            />
          </div>
          <NewsCard
            src={ASSETS.newsAntara}
            credit="SUMBER: ANTARA NEWS · AGUSTUS 2025"
            height={780}
            delayFrames={4}
            rotationDeg={-1.1}
          />
        </BeatLayout>
      )}

      {/* Beat 3: UU No. 8 Tahun 2019 (Deep Zoom-In) */}
      {wrapBeat(
        2,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip text="ATURAN RESMI NEGARA" delayFrames={2} fontSize={34} />
            <HighlighterSweep width="100%" height={185} delayFrames={4} durationFrames={16}>
              <div style={{ padding: "14px 20px" }}>
                <FoldedTextReveal
                  text={"UU NO. 8\nTAHUN 2019"}
                  mode="line"
                  delayFrames={4}
                  staggerFrames={4}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 80,
                    lineHeight: 1.06,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
            <EditorialStatCard
              label="PASAL 64 AYAT (2)"
              stat="92% : 8%"
              context="Proporsi wajib kuota haji reguler berbanding haji khusus"
              delayFrames={8}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 4: SplitCompare 92% Reguler vs 8% Khusus (True Zoom-Out) */}
      {wrapBeat(
        3,
        <BeatLayout>
          <FoldedTextReveal
            text="Jatah Wajib Sesuai Undang-Undang"
            mode="word"
            delayFrames={4}
            staggerFrames={3}
            style={{
              fontFamily: PLAYFAIR_DISPLAY,
              fontWeight: 900,
              fontSize: 58,
              lineHeight: 1.12,
              color: DOT_GRID_PALETTE.inkBlack,
              textAlign: "center",
            }}
          />
          <SplitCompareBoard
            left={{
              kicker: "PORSI MAYORITAS",
              title: "92% Reguler",
              rows: [
                { year: "18.400", detail: "Jemaah antre reguler", highlighted: true },
              ],
              bottomLabel: "TUJUAN",
              bottomValue: "Pangkas Antrean",
            }}
            right={{
              kicker: "PORSI TERBATAS",
              title: "8% Khusus",
              rows: [
                { year: "1.600", detail: "Via travel haji khusus", highlighted: false },
              ],
              bottomLabel: "BATAS",
              bottomValue: "Maksimal 8%",
            }}
            delayFrames={6}
          />
        </BeatLayout>
      )}

      {/* Beat 5: Prop Dossier Cutout - 18.400 vs 10.000 */}
      {wrapBeat(
        4,
        <BeatLayout>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
            <InkLabelStrip text="HITUNGAN KUOTA TAMBAHAN" delayFrames={4} fontSize={32} />
            <HighlighterSweep width="100%" height={116} delayFrames={6} durationFrames={16}>
              <div style={{ padding: "12px 18px" }}>
                <FoldedTextReveal
                  text="HARUSNYA 18.400 REGULER"
                  mode="word"
                  delayFrames={6}
                  staggerFrames={3}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 56,
                    lineHeight: 1.1,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
          </div>
          <ArchivalCutoutCard
            src={ASSETS.propDossier}
            label="BUKAN CUMA 10.000 PORSI REGULER"
            width={780}
            delayFrames={4}
            rotationDeg={1.4}
          />
        </BeatLayout>
      )}

      {/* Beat 6: Skema 50:50 Kemenag (Deep Zoom-In) */}
      {wrapBeat(
        5,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip text="KEBIJAKAN KEMENAG 2024" delayFrames={2} fontSize={34} />
            <div style={{ position: "relative", width: "100%" }}>
              <EditorialStatCard
                label="DIUBAH JADI BAGI RATA"
                stat="50 : 50"
                context="10.000 Reguler · 10.000 Haji Khusus lewat keputusan menteri"
                delayFrames={4}
                style={{ width: 880 }}
              />
              <RedMarkerStroke
                variant="circle"
                width={420}
                height={180}
                delayFrames={16}
                style={{ position: "absolute", left: 220, top: 75 }}
              />
            </div>
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 7: Compare Aturan vs Praktik -> 8.400 Porsi Bergeser */}
      {wrapBeat(
        6,
        <BeatLayout>
          <HighlighterSweep width="100%" height={112} delayFrames={4} durationFrames={16}>
            <div style={{ padding: "12px 20px" }}>
              <FoldedTextReveal
                text="8.400 PORSI BERPINDAH"
                mode="word"
                delayFrames={4}
                staggerFrames={3}
                style={{
                  fontFamily: MERRIWEATHER,
                  fontWeight: 900,
                  fontSize: 60,
                  lineHeight: 1.1,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
            </div>
          </HighlighterSweep>
          <SplitCompareBoard
            left={{
              kicker: "SEHARUSNYA (92:8)",
              title: "18.400",
              rows: [
                { year: "KHUSUS", detail: "Cuma 1.600 kuota", highlighted: false },
              ],
              bottomLabel: "DASAR",
              bottomValue: "UU 8/2019",
            }}
            right={{
              kicker: "PRAKTIK (50:50)",
              title: "10.000",
              rows: [
                { year: "KHUSUS", detail: "Melonjak jadi 10.000", highlighted: true },
              ],
              bottomLabel: "SELISIH",
              bottomValue: "+8.400 Khusus",
            }}
            delayFrames={8}
          />
        </BeatLayout>
      )}

      {/* Beat 8: 8.400 Calon Jemaah Tertunda (True Zoom-Out) */}
      {wrapBeat(
        7,
        <BeatLayout>
          <InkLabelStrip text="DAMPAK LANGSUNG KE JEMAAH" delayFrames={4} fontSize={32} />
          <EditorialStatCard
            label="TERTUNDA BERANGKAT"
            stat="8.400"
            context="Calon jemaah haji reguler yang sudah melunasi biaya harus mundur antrean"
            delayFrames={6}
            style={{ width: 936 }}
          />
          <DashedGuidePath
            variant="arc"
            width={760}
            height={140}
            delayFrames={16}
          />
        </BeatLayout>
      )}

      {/* Beat 9: 32 Wafat Saat Menunggu (Deep Zoom-In) */}
      {wrapBeat(
        8,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip text="CATATAN JAKSA KPK DI SIDANG" delayFrames={2} fontSize={34} />
            <div style={{ position: "relative", width: "100%" }}>
              <EditorialStatCard
                label="WAFAT SAAT MASIH MENUNGGU"
                stat="32 JEMAAH"
                context="Tak sempat menginjakkan kaki ke Tanah Suci akibat penundaan porsi"
                delayFrames={4}
                style={{ width: 880 }}
              />
              <RedMarkerStroke
                variant="underline"
                width={520}
                height={42}
                delayFrames={16}
                style={{ position: "absolute", left: 40, top: 215 }}
              />
            </div>
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 10: Chapter 2 - Celah Travel Khusus */}
      {wrapBeat(
        9,
        <BeatLayout>
          <InkLabelStrip text="BABAK 02 · JEJAK ALIRAN DANA" delayFrames={4} fontSize={32} />
          <HighlighterSweep width="100%" height={180} delayFrames={6} durationFrames={16}>
            <div style={{ padding: "14px 20px" }}>
              <FoldedTextReveal
                text={"CELAH JUAL BELI\nKUOTA TRAVEL"}
                mode="line"
                delayFrames={6}
                staggerFrames={5}
                style={{
                  fontFamily: MERRIWEATHER,
                  fontWeight: 900,
                  fontSize: 72,
                  lineHeight: 1.08,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
            </div>
          </HighlighterSweep>
          <FactStackCard
            rows={[
              { headline: "MODUS", sublabel: "Pengalihan 8.400 kuota reguler ke jalur haji khusus" },
              { headline: "JALUR", sublabel: "Distribusi lewat asosiasi & biro travel haji khusus (PIHK)" },
              { headline: "CELAH", sublabel: "Menawarkan keberangkatan cepat tanpa masa tunggu" },
            ]}
            delayFrames={12}
            style={{ width: 936 }}
          />
        </BeatLayout>
      )}

      {/* Beat 11: News Clipping 3 (detikNews) - Uang Percepatan Ribuan USD */}
      {wrapBeat(
        10,
        <BeatLayout>
          <InkLabelStrip text="BUKTI PEMBERITAAN · KPK" delayFrames={4} fontSize={32} />
          <NewsCard
            src={ASSETS.newsDetik}
            credit="SUMBER: DETIKNEWS · SEPTEMBER 2025"
            height={820}
            delayFrames={4}
            rotationDeg={1.2}
          />
        </BeatLayout>
      )}

      {/* Beat 12: Prop Envelope Cutout - USD 2.600 - 7.000 (True Zoom-Out) */}
      {wrapBeat(
        11,
        <BeatLayout>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
            <InkLabelStrip text="PUNGUTAN UANG PERCEPATAN" delayFrames={4} fontSize={32} />
            <HighlighterSweep width="100%" height={116} delayFrames={6} durationFrames={16}>
              <div style={{ padding: "12px 18px" }}>
                <FoldedTextReveal
                  text="USD 2.600 – 7.000 / KUOTA"
                  mode="word"
                  delayFrames={6}
                  staggerFrames={3}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 54,
                    lineHeight: 1.1,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
          </div>
          <ArchivalCutoutCard
            src={ASSETS.propEnvelope}
            label="FEE DI LUAR KETENTUAN RESMI · TANPA ANTRE"
            width={820}
            delayFrames={4}
            rotationDeg={-1.5}
          />
        </BeatLayout>
      )}

      {/* Beat 13: News Clipping 2 (CNN Indonesia) - Auditor BPK Rp622 M */}
      {wrapBeat(
        12,
        <BeatLayout>
          <InkLabelStrip text="AUDIT RESMI BPK RI · 2026" delayFrames={4} fontSize={32} />
          <NewsCard
            src={ASSETS.newsCnn}
            credit="SUMBER: CNN INDONESIA · OKTOBER 2026"
            height={760}
            delayFrames={4}
            rotationDeg={-1.0}
          />
        </BeatLayout>
      )}

      {/* Beat 14: Rincian Kerugian Negara Rp622,09 Miliar + SINGLE @aguud Blue Stamp */}
      {wrapBeat(
        13,
        <BeatLayout>
          <div style={{ position: "relative", width: "100%" }}>
            <EditorialStatCard
              label="TOTAL KERUGIAN NEGARA (AUDIT BPK)"
              stat="Rp622,09 M"
              context="Terungkap di Pengadilan Tipikor Jakarta (2026)"
              delayFrames={4}
              style={{ width: 936 }}
            />
            <RedMarkerStroke
              variant="circle"
              width={590}
              height={185}
              delayFrames={16}
              style={{ position: "absolute", left: 18, top: 68 }}
            />
          </div>
          <FactStackCard
            rows={[
              { headline: "Rp438,2 M", sublabel: "Selisih penerimaan & biaya PIHK jemaah tak berhak" },
              { headline: "Rp143,9 M", sublabel: "Fee percepatan pengisian kuota khusus 2023–2024" },
              { headline: "Rp39,9 M", sublabel: "Penjualan kuota petugas haji khusus 2024" },
            ]}
            delayFrames={12}
            style={{ width: 936 }}
          />
        </BeatLayout>
      )}

      {/* Beat 15: Pivot - Duit Jemaah Haji Ke Mana Aja? (Deep Zoom-In) */}
      {wrapBeat(
        14,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip text="BABAK 03 · PENELUSURAN DANA" delayFrames={2} fontSize={34} />
            <HighlighterSweep width="100%" height={240} delayFrames={4} durationFrames={16}>
              <div style={{ padding: "18px 22px" }}>
                <FoldedTextReveal
                  text={"DUIT JEMAAH\nLARI KE MANA?"}
                  mode="line"
                  delayFrames={4}
                  staggerFrames={4}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 78,
                    lineHeight: 1.08,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 16: Setoran Awal Rp25 Juta -> Total Rp188 Triliun */}
      {wrapBeat(
        15,
        <BeatLayout>
          <InkLabelStrip text="AKUMULASI DANA HAJI NASIONAL" delayFrames={4} fontSize={32} />
          <EditorialStatCard
            label="TOTAL DANA KELOLAAN BPKH"
            stat="Rp188 T"
            context="Terkumpul dari setoran awal Rp25 juta milik jutaan calon jemaah tunggu"
            delayFrames={6}
            style={{ width: 936 }}
          />
          <RedMarkerStroke
            variant="underline"
            width={520}
            height={40}
            delayFrames={16}
          />
        </BeatLayout>
      )}

      {/* Beat 17: Beda Pintu - Kemenag vs BPKH */}
      {wrapBeat(
        16,
        <BeatLayout>
          <HighlighterSweep width="100%" height={112} delayFrames={4} durationFrames={16}>
            <div style={{ padding: "12px 20px" }}>
              <FoldedTextReveal
                text="PERTAMA: BEDA PINTU"
                mode="word"
                delayFrames={4}
                staggerFrames={3}
                style={{
                  fontFamily: MERRIWEATHER,
                  fontWeight: 900,
                  fontSize: 62,
                  lineHeight: 1.1,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
            </div>
          </HighlighterSweep>
          <SplitCompareBoard
            left={{
              kicker: "OPERASIONAL & KUOTA",
              title: "Kemenag",
              rows: [
                { year: "TUGAS", detail: "Atur kuota & layanan haji", highlighted: false },
              ],
              bottomLabel: "DANA POKOK",
              bottomValue: "Bukan Pengelola",
            }}
            right={{
              kicker: "PENGELOLA DANA",
              title: "BPKH",
              rows: [
                { year: "TUGAS", detail: "Simpan & investasikan dana", highlighted: true },
              ],
              bottomLabel: "STATUS",
              bottomValue: "Lembaga Mandiri",
            }}
            delayFrames={8}
          />
        </BeatLayout>
      )}

      {/* Beat 18: Prop Vault & Audit Ledger Cutout */}
      {wrapBeat(
        17,
        <BeatLayout>
          <InkLabelStrip text="DANA POKOK DIKELOLA BPKH" delayFrames={4} fontSize={32} />
          <ArchivalCutoutCard
            src={ASSETS.propVault}
            label="DISIMPAN & DIINVESTASIKAN SECARA SYARIAH"
            width={820}
            delayFrames={4}
            rotationDeg={1.3}
          />
        </BeatLayout>
      )}

      {/* Beat 19: 80% Instrumen Syariah / SBSN (Deep Zoom-In) */}
      {wrapBeat(
        18,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip text="ALOKASI INVESTASI BPKH" delayFrames={2} fontSize={34} />
            <EditorialStatCard
              label="INSTRUMEN SYARIAH AMAN & LIKUID"
              stat="~80%"
              context="Ditempatkan pada Surat Berharga Syariah Negara (SBSN) & sukuk"
              delayFrames={4}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 20: Portofolio Lengkap BPKH (True Zoom-Out) */}
      {wrapBeat(
        19,
        <BeatLayout>
          <FoldedTextReveal
            text="Ke Mana Dana Rp188 Triliun Ditaruh?"
            mode="word"
            delayFrames={4}
            staggerFrames={3}
            style={{
              fontFamily: PLAYFAIR_DISPLAY,
              fontWeight: 900,
              fontSize: 58,
              lineHeight: 1.12,
              color: DOT_GRID_PALETTE.inkBlack,
              textAlign: "center",
            }}
          />
          <FactStackCard
            rows={[
              { headline: "~80% SBSN", sublabel: "Surat Berharga Syariah Negara & investasi syariah" },
              { headline: "~20% BANK", sublabel: "Penempatan di perbankan syariah untuk likuiditas harian" },
              { headline: "DIAUDIT", sublabel: "Syariah, aman, likuid, dan diaudit BPK setiap tahun" },
            ]}
            delayFrames={8}
            style={{ width: 936 }}
          />
        </BeatLayout>
      )}

      {/* Beat 21: Nilai Manfaat untuk Subsidi Haji */}
      {wrapBeat(
        20,
        <BeatLayout>
          <InkLabelStrip text="HASIL PENGELOLAAN DANA" delayFrames={4} fontSize={32} />
          <HighlighterSweep width="100%" height={180} delayFrames={6} durationFrames={16}>
            <div style={{ padding: "14px 20px" }}>
              <FoldedTextReveal
                text={"NILAI MANFAAT\nSUBSIDI JEMAAH"}
                mode="line"
                delayFrames={6}
                staggerFrames={5}
                style={{
                  fontFamily: MERRIWEATHER,
                  fontWeight: 900,
                  fontSize: 72,
                  lineHeight: 1.08,
                  color: DOT_GRID_PALETTE.inkBlack,
                }}
              />
            </div>
          </HighlighterSweep>
          <EditorialQuoteCard
            quote="Keuntungan investasi dana haji diputar balik untuk meringankan biaya keberangkatan jemaah."
            attribution="MEKANISME BPIH · BPKH"
            delayFrames={12}
            style={{ width: 936 }}
          />
        </BeatLayout>
      )}

      {/* Beat 22: Biaya Riil Rp87 Juta vs Jemaah Bayar Rp54 Juta */}
      {wrapBeat(
        21,
        <BeatLayout>
          <InkLabelStrip text="SIMULASI BIAYA HAJI REGULER" delayFrames={4} fontSize={32} />
          <SplitCompareBoard
            left={{
              kicker: "BIAYA RIIL (BPIH)",
              title: "Rp87 Jt",
              rows: [
                { year: "TOTAL", detail: "Pesawat, hotel, katering, visa", highlighted: false },
              ],
              bottomLabel: "SUBSIDI",
              bottomValue: "~Rp33 Jt (BPKH)",
            }}
            right={{
              kicker: "DIBAYAR JEMAAH",
              title: "Rp54 Jt",
              rows: [
                { year: "BIPIH", detail: "Pelunasan saat berangkat", highlighted: true },
              ],
              bottomLabel: "SELISIH",
              bottomValue: "Ditutup Manfaat",
            }}
            delayFrames={6}
          />
        </BeatLayout>
      )}

      {/* Beat 23: Virtual Account Jemaah Tunggu (Deep Zoom-In) */}
      {wrapBeat(
        22,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip text="HAK JEMAAH MASA TUNGGU" delayFrames={2} fontSize={34} />
            <EditorialStatCard
              label="REKENING VIRTUAL (VA)"
              stat="MASUK AKUN"
              context="Sisa nilai manfaat dicatat ke Virtual Account masing-masing untuk bantu pelunasan"
              delayFrames={4}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 24: Pos BPKH Terpisah & Diaudit (True Zoom-Out) */}
      {wrapBeat(
        23,
        <BeatLayout>
          <InkLabelStrip text="RINGKASAN INVESTIGASI" delayFrames={4} fontSize={32} />
          <FactStackCard
            rows={[
              { headline: "BPKH", sublabel: "Dana tabungan Rp188 T punya pos investasi sendiri & diaudit" },
              { headline: "MANFAAT", sublabel: "Imbal hasil kembali jadi subsidi BPIH & Virtual Account" },
              { headline: "RISIKO", sublabel: "Masalah utama muncul saat pembagian kuota dimainkan" },
            ]}
            delayFrames={6}
            style={{ width: 936 }}
          />
        </BeatLayout>
      )}

      {/* Beat 25: Kebocoran Rp622 M di Permainan Kuota & Travel Khusus */}
      {wrapBeat(
        24,
        <BeatLayout>
          <InkLabelStrip text="TITIK KEBOCORAN KASUS" delayFrames={4} fontSize={32} />
          <div style={{ position: "relative", width: "100%" }}>
            <EditorialStatCard
              label="BUKAN DARI REKENING TABUNGAN BPKH"
              stat="KUOTA TRAVEL"
              context="Kebocoran Rp622 miliar terjadi di permainan kuota tambahan 50:50 & fee jalur khusus"
              delayFrames={6}
              style={{ width: 936 }}
            />
            <RedMarkerStroke
              variant="circle"
              width={480}
              height={180}
              delayFrames={16}
              style={{ position: "absolute", left: 30, top: 70 }}
            />
          </div>
        </BeatLayout>
      )}

      {/* Beat 26: Quote Penutup */}
      {wrapBeat(
        25,
        <BeatLayout>
          <DashedGuidePath
            variant="arc"
            width={780}
            height={180}
            delayFrames={4}
          />
          <EditorialQuoteCard
            quote="Mau sekokoh apa pun sistem keuangannya, begitu pembagian kuota dimainkan, kepercayaan publik langsung runtuh."
            attribution="KESIMPULAN INVESTIGASI"
            delayFrames={6}
            style={{ width: 936 }}
          />
        </BeatLayout>
      )}

      {/* Beat 27: Final Verdict */}
      {wrapBeat(
        26,
        <BeatLayout>
          <div style={{ position: "relative", width: "100%" }}>
            <HighlighterSweep width="100%" height={200} delayFrames={4} durationFrames={16}>
              <div style={{ padding: "14px 22px" }}>
                <FoldedTextReveal
                  text={"JEMAAH BIASA\nPALING RUGI"}
                  mode="line"
                  delayFrames={4}
                  staggerFrames={5}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 74,
                    lineHeight: 1.08,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
            <RedMarkerStroke
              variant="underline"
              width={560}
              height={42}
              delayFrames={18}
              style={{ position: "absolute", left: 22, top: 192 }}
            />
          </div>
          <EditorialStatCard
            label="HARAPAN 5,5 JUTA ANTREAN"
            stat="TRANSPARANSI"
            context="Menabung & antre puluhan tahun butuh kuota yang adil, bukan cuma brankas yang aman"
            delayFrames={10}
            style={{ width: 936 }}
          />
          <div
            style={{
              fontFamily: INTER_TIGHT,
              fontWeight: 700,
              fontSize: 32,
              color: DOT_GRID_PALETTE.inkMuted,
              letterSpacing: "0.04em",
            }}
          >
            SUMBER: UU 8/2019 · BPKH · KPK · BPK · ANTARA · DETIK · CNN
          </div>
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

export const KorupsiKuotaHajiInvestigation: React.FC = () => {
  return (
    <VideoShell
      thumbnail={<ThumbnailCard />}
      scenes={SCENES}
      words={WORDS}
      voiceoverSrc="videos/korupsi-kuota-haji-investigation/audio/audio_concat.wav"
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
