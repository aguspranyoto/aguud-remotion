import React from "react";
import { Freeze, Img, Sequence, staticFile } from "remotion";
import rawWhisper from "../../../public/videos/pemuda-batam-etomidate-viral-case/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  COURIER_PRIME,
  MERRIWEATHER,
  PLAYFAIR_DISPLAY,
} from "../../core/fonts";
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
const WORDS = parseWhisperLines(WHISPER_LINES);
export const PEMUDA_BATAM_ETOMIDATE_VIRAL_CASE_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const ASSETS = {
  news1: "videos/pemuda-batam-etomidate-viral-case/assets/news-clipping-1.png",
  news2: "videos/pemuda-batam-etomidate-viral-case/assets/news-clipping-2.png",
} as const;

const SFX_CUES: SfxCue[] = [
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 0.15, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 8.3, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 16.1, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 24.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav", atSec: 31.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 38.0, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 45.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 52.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 60.0, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 68.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 76.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 84.0, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 92.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav", atSec: 100.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 108.0, volume: 0.34 },
];

const T = PEMUDA_BATAM_ETOMIDATE_VIRAL_CASE_TOTAL_FRAMES;

// Cumulative frame boundaries from whisper (frame 1 = VO start)
const LINE_FRAMES = WHISPER_LINES.map((l) => Math.round(l.dur * 30));
const STARTS: number[] = [];
let cur = 1;
LINE_FRAMES.forEach((d) => { STARTS.push(cur); cur += d; });

type BeatRange = { id: string; start: number; end: number; x: number; y: number };
const BEATS: BeatRange[] = [
  { id: "beat-01-hook", start: STARTS[0], end: STARTS[0] + LINE_FRAMES[0], x: 0, y: 0 },
  { id: "beat-02-waktu", start: STARTS[1], end: STARTS[1] + LINE_FRAMES[1], x: 1080, y: 0 },
  { id: "beat-03-gocar", start: STARTS[2], end: STARTS[2] + LINE_FRAMES[2], x: 2160, y: 0 },
  { id: "beat-04-karung", start: STARTS[3], end: STARTS[3] + LINE_FRAMES[3], x: 3240, y: 0 },
  { id: "beat-05-driver", start: STARTS[4], end: STARTS[4] + LINE_FRAMES[4], x: 3240, y: 1920 },
  { id: "beat-06-kejar", start: STARTS[5], end: STARTS[5] + LINE_FRAMES[5], x: 2160, y: 1920 },
  { id: "beat-07-sita", start: STARTS[6], end: STARTS[6] + LINE_FRAMES[6], x: 1080, y: 1920 },
  { id: "beat-08-dirpolairud", start: STARTS[7], end: STARTS[7] + LINE_FRAMES[7], x: 0, y: 1920 },
  { id: "beat-09-etomidate", start: STARTS[8], end: STARTS[8] + LINE_FRAMES[8], x: 0, y: 3840 },
  { id: "beat-10-permenkes", start: STARTS[9], end: STARTS[9] + LINE_FRAMES[9], x: 1080, y: 3840 },
  { id: "beat-11-efek", start: STARTS[10], end: STARTS[10] + LINE_FRAMES[10], x: 2160, y: 3840 },
  { id: "beat-12-modus", start: STARTS[11], end: STARTS[11] + LINE_FRAMES[11], x: 3240, y: 3840 },
  { id: "beat-13-kabidhumas", start: STARTS[12], end: STARTS[12] + LINE_FRAMES[12], x: 3240, y: 5760 },
  { id: "beat-14-lab", start: STARTS[13], end: STARTS[13] + LINE_FRAMES[13], x: 2160, y: 5760 },
  { id: "beat-15-asal", start: STARTS[14], end: STARTS[14] + LINE_FRAMES[14], x: 1080, y: 5760 },
  { id: "beat-16-saksi", start: STARTS[15], end: STARTS[15] + LINE_FRAMES[15], x: 0, y: 5760 },
  { id: "beat-17-pasal", start: STARTS[16], end: STARTS[16] + LINE_FRAMES[16], x: 0, y: 7680 },
  { id: "beat-18-kuhp", start: STARTS[17], end: STARTS[17] + LINE_FRAMES[17], x: 1080, y: 7680 },
  { id: "beat-19-peringatan", start: STARTS[18], end: STARTS[18] + LINE_FRAMES[18], x: 2160, y: 7680 },
  { id: "beat-20-penutup", start: STARTS[19], end: T, x: 3240, y: 7680 },
];

// Camera keyframes: whip drags + zoom in/out, varied directions
const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { frame: 1, x: 0, y: 0, zoom: 1.0 },
  { frame: Math.max(1, STARTS[1] - 10), x: 0, y: 0, zoom: 1.04, ease: "smooth" },
  // beat2 drag right
  { frame: STARTS[1], x: 1080, y: 0, zoom: 1.0, ease: "whip" },
  { frame: Math.max(STARTS[1], STARTS[2] - 10), x: 1080, y: 0, zoom: 1.04, ease: "smooth" },
  // beat3 drag right
  { frame: STARTS[2], x: 2160, y: 0, zoom: 1.0, ease: "whip" },
  { frame: Math.max(STARTS[2], STARTS[3] - 10), x: 2160, y: 0, zoom: 1.03, ease: "smooth" },
  // beat4 drag right + zoom in
  { frame: STARTS[3], x: 3240, y: -120, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[3] + 40), x: 3240, y: -120, zoom: 2.1, ease: "whip" },
  { frame: Math.min(T, STARTS[3] + 70), x: 3240, y: -120, zoom: 2.1, ease: "smooth" },
  // beat5 drag down + reset
  { frame: STARTS[4], x: 3240, y: 1920, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[5] - 10), x: 3240, y: 1920, zoom: 1.04, ease: "smooth" },
  // beat6 drag left
  { frame: STARTS[5], x: 2160, y: 1920, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[6] - 10), x: 2160, y: 1920, zoom: 1.04, ease: "smooth" },
  // beat7 drag left + zoom in
  { frame: STARTS[6], x: 1080, y: 1800, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[6] + 40), x: 1080, y: 1800, zoom: 2.1, ease: "whip" },
  { frame: Math.min(T, STARTS[6] + 70), x: 1080, y: 1800, zoom: 2.1, ease: "smooth" },
  // beat8 drag left + reset
  { frame: STARTS[7], x: 0, y: 1920, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[8] - 10), x: 0, y: 1920, zoom: 1.03, ease: "smooth" },
  // beat9 drag down + zoom in
  { frame: STARTS[8], x: 0, y: 3720, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[8] + 40), x: 0, y: 3720, zoom: 2.1, ease: "whip" },
  { frame: Math.min(T, STARTS[8] + 70), x: 0, y: 3720, zoom: 2.1, ease: "smooth" },
  // beat10 drag right + zoom out
  { frame: STARTS[9], x: 1080, y: 3780, zoom: 1.62, ease: "whip" },
  { frame: Math.min(T, STARTS[9] + 40), x: 1080, y: 3840, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[10] - 10), x: 1080, y: 3840, zoom: 1.0, ease: "smooth" },
  // beat11 drag right
  { frame: STARTS[10], x: 2160, y: 3840, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[11] - 10), x: 2160, y: 3840, zoom: 1.04, ease: "smooth" },
  // beat12 drag right + zoom in
  { frame: STARTS[11], x: 3240, y: 3720, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[11] + 40), x: 3240, y: 3720, zoom: 2.1, ease: "whip" },
  { frame: Math.min(T, STARTS[11] + 70), x: 3240, y: 3720, zoom: 2.1, ease: "smooth" },
  // beat13 drag down + reset
  { frame: STARTS[12], x: 3240, y: 5760, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[13] - 10), x: 3240, y: 5760, zoom: 1.04, ease: "smooth" },
  // beat14 drag left
  { frame: STARTS[13], x: 2160, y: 5760, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[14] - 10), x: 2160, y: 5760, zoom: 1.04, ease: "smooth" },
  // beat15 drag left + zoom in
  { frame: STARTS[14], x: 1080, y: 5640, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[14] + 40), x: 1080, y: 5640, zoom: 2.1, ease: "whip" },
  { frame: Math.min(T, STARTS[14] + 70), x: 1080, y: 5640, zoom: 2.1, ease: "smooth" },
  // beat16 drag left + zoom out
  { frame: STARTS[15], x: 0, y: 5460, zoom: 1.65, ease: "whip" },
  { frame: Math.min(T, STARTS[15] + 40), x: 0, y: 5760, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[16] - 10), x: 0, y: 5760, zoom: 1.0, ease: "smooth" },
  // beat17 drag down + zoom in
  { frame: STARTS[16], x: 0, y: 7560, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[16] + 40), x: 0, y: 7560, zoom: 2.1, ease: "whip" },
  { frame: Math.min(T, STARTS[16] + 70), x: 0, y: 7560, zoom: 2.1, ease: "smooth" },
  // beat18 drag right
  { frame: STARTS[17], x: 1080, y: 7680, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[18] - 10), x: 1080, y: 7680, zoom: 1.04, ease: "smooth" },
  // beat19 drag right + zoom in
  { frame: STARTS[18], x: 2160, y: 7560, zoom: 1.0, ease: "whip" },
  { frame: Math.min(T, STARTS[18] + 40), x: 2160, y: 7560, zoom: 2.1, ease: "whip" },
  { frame: Math.min(T, STARTS[18] + 70), x: 2160, y: 7560, zoom: 2.1, ease: "smooth" },
  // beat20 drag right + final settle
  { frame: STARTS[19], x: 3240, y: 7680, zoom: 1.0, ease: "whip" },
  { frame: T, x: 3240, y: 7680, zoom: 1.05, ease: "smooth" },
];

// Local helpers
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

const CroppedNewsCard: React.FC<{ src: string; credit: string; delayFrames?: number; rotationDeg?: number; width?: number }> = ({
  src,
  credit,
  delayFrames = 4,
  rotationDeg = -1.2,
  width = 900,
}) => (
  <FoldedPaperReveal delayFrames={delayFrames} durationFrames={18} rotationDeg={rotationDeg} style={{ width }}>
    <div style={{ backgroundColor: DOT_GRID_PALETTE.paperFoldFront, padding: 18, border: "3px solid #141413" }}>
      <div style={{ width: "100%", height: 440, overflow: "hidden", border: "1px solid rgba(20,20,19,0.25)" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", filter: "contrast(1.06) saturate(0.92)" }} />
      </div>
      <div style={{ marginTop: 14, display: "inline-flex", alignItems: "center", backgroundColor: DOT_GRID_PALETTE.inkBlack, color: DOT_GRID_PALETTE.cardText, fontFamily: COURIER_PRIME, fontWeight: 700, fontSize: 28, letterSpacing: "0.06em", padding: "7px 14px", borderLeft: `5px solid ${DOT_GRID_PALETTE.markerRed}` }}>
        SUMBER: {credit}
      </div>
    </div>
  </FoldedPaperReveal>
);

const FramedPhoto: React.FC<{ src: string; label?: string; width?: number; height?: number; delayFrames?: number; rotationDeg?: number }> = ({
  src,
  label,
  width = 860,
  height = 560,
  delayFrames = 4,
  rotationDeg = 0,
}) => (
  <FoldedPaperReveal delayFrames={delayFrames} durationFrames={18} rotationDeg={rotationDeg} style={{ width }}>
    <div style={{ position: "relative", width, height, overflow: "hidden", backgroundColor: DOT_GRID_PALETTE.inkBlack, border: "6px solid #F4F3EE" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.06) saturate(0.88)" }} />
      {label ? (
        <div style={{ position: "absolute", left: 16, bottom: 16 }}>
          <InkLabelStrip text={label} delayFrames={delayFrames + 8} fontSize={24} />
        </div>
      ) : null}
    </div>
  </FoldedPaperReveal>
);

const wrapBeat = (idx: number, content: React.ReactNode) => {
  const b = BEATS[idx];
  const from = idx === 0 ? 1 : Math.max(1, b.start - 28);
  const to = Math.min(T, b.end + 26);
  const chapterTag = idx < 7 ? "01 / 03" : idx < 14 ? "02 / 03" : "03 / 03";
  const stampText = idx % 6 === 0 ? "ARSIP" : idx % 6 === 1 ? "VIRAL" : idx % 6 === 2 ? "FAKTA" : idx % 6 === 3 ? "KASUS" : idx % 6 === 4 ? "DATA" : "BUKTI";
  return (
    <DotGridBeat key={b.id} x={b.x} y={b.y}>
      <Sequence from={from} durationInFrames={Math.max(1, to - from)} layout="none">
        <div style={{ position: "relative", width: 1080, height: 1920 }}>
          <EditorialAccessories caseCode="KASUS // ETOMIDATE BATAM 2026" chapterTag={chapterTag} stampText={stampText} showAguudStamp={idx === 18} seed={idx + 1} />
          {content}
        </div>
      </Sequence>
    </DotGridBeat>
  );
};

const ThumbnailCard: React.FC = () => (
  <DotGridStage cameraMove="hold_breathe" enableMotionBlur={false}>
    <Freeze frame={40}>
      <BeatLayout>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
          <InkLabelStrip text="KASUS VIRAL · 2026" delayFrames={0} fontSize={26} />
          <HighlighterSweep width="100%" height={116} delayFrames={0}>
            <div style={{ padding: "12px 20px", fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 64, lineHeight: 1.08, color: DOT_GRID_PALETTE.inkBlack }}>
              1000 CARTRIDGE ETOMIDATE
            </div>
          </HighlighterSweep>
        </div>
        <div style={{ position: "relative" }}>
          <CroppedNewsCard src={ASSETS.news1} credit="LIPUTAN6 · 2026" delayFrames={0} rotationDeg={-1.4} width={900} />
          <RedMarkerStroke variant="circle" width={360} height={220} delayFrames={0} style={{ position: "absolute", right: -10, top: 150 }} />
        </div>
      </BeatLayout>
    </Freeze>
  </DotGridStage>
);

const WorldContent: React.FC = () => (
  <>
    {/* Beat 1: Hook */}
    {wrapBeat(0, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={2} style={{ position: "absolute", top: 240, left: 72 }} />
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
          <FoldedTextReveal text="Viral di Batam" delayFrames={6} style={{ fontFamily: MERRIWEATHER, fontWeight: 700, fontSize: 44, color: DOT_GRID_PALETTE.inkMuted }} />
          <HighlighterSweep width="100%" height={175} delayFrames={10} durationFrames={16}>
            <div style={{ padding: "14px 20px" }}>
              <FoldedTextReveal text={"1000 CARTRIDGE\nETOMIDATE"} mode="line" delayFrames={12} staggerFrames={5} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 68, lineHeight: 1.08, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
        </div>
        <CroppedNewsCard src={ASSETS.news1} credit="LIPUTAN6 · 2026" delayFrames={18} rotationDeg={-2.2} width={900} />
      </BeatLayout>
    ))}

    {/* Beat 2: Waktu & Lokasi */}
    {wrapBeat(1, (
      <BeatLayout>
        <DashedGuidePath variant="arc" width={780} height={420} delayFrames={10} style={{ position: "absolute", top: 200, left: 150 }} />
        <HighlighterSweep width="82%" height={220} delayFrames={12} durationFrames={16}>
          <div style={{ width: "100%", display: "flex", justifyContent: "center", padding: "10px 0" }}>
            <FoldedTextReveal text="4 DES 2026" mode="char" delayFrames={14} staggerFrames={3} style={{ fontFamily: PLAYFAIR_DISPLAY, fontWeight: 900, fontSize: 120, lineHeight: 0.95, color: DOT_GRID_PALETTE.inkBlack }} />
          </div>
        </HighlighterSweep>
        <EditorialStatCard label="LOKASI KEJADIAN" stat="SEKUPANG" context="Jl. R.E. Martadinata, depan Pos Lantas Simpang Empat" delta="Batam · 15:30 WIB" delayFrames={20} style={{ width: 840 }} />
      </BeatLayout>
    ))}

    {/* Beat 3: GoCar */}
    {wrapBeat(2, (
      <BeatLayout>
        <FoldedTextReveal text="Modus Transportasi Online" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 52, color: DOT_GRID_PALETTE.inkBlack }} />
        <FramedPhoto src={ASSETS.news2} label="GOCAR TOYOTA AGYA PUTIH" width={880} height={560} delayFrames={12} rotationDeg={1.2} />
        <InkLabelStrip text="PENUMPANG: R F · DRIVER: TIDAK TAHU ISI" delayFrames={20} fontSize={28} />
      </BeatLayout>
    ))}

    {/* Beat 4: Karung */}
    {wrapBeat(3, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 320, left: 72 }} />
        <ZoomTarget>
          <HighlighterSweep width="100%" height={106} delayFrames={8}>
            <div style={{ padding: "12px 20px" }}>
              <FoldedTextReveal text="KARUNG GONI PLASTIK" delayFrames={10} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 48, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <FramedPhoto src={ASSETS.news1} label="1000 CARTRIDGE BERBAGAI MEREK & RASA" width={880} height={560} delayFrames={12} rotationDeg={-1} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 5: Driver */}
    {wrapBeat(4, (
      <BeatLayout>
        <FoldedTextReveal text="Pengemudi Tidak Tahu" delayFrames={10} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 60, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialStatCard label="KETERANGAN DRIVER" stat="TIDAK TAHU" context="Pengemudi GoCar mengaku tidak mengetahui isi karung milik penumpang" delta="Saksi diperiksa polisi" delayFrames={14} style={{ width: "100%" }} />
      </BeatLayout>
    ))}

    {/* Beat 6: Kejar */}
    {wrapBeat(5, (
      <BeatLayout>
        <HighlighterSweep width="100%" height={106} delayFrames={10}>
          <div style={{ padding: "10px 20px" }}>
            <FoldedTextReveal text="KABUR LALU TERKEJAR" delayFrames={12} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 48, color: DOT_GRID_PALETTE.inkBlack }} />
          </div>
        </HighlighterSweep>
        <FramedPhoto src={ASSETS.news2} label="PENGEJARAN & PENANGKAPAN" width={860} height={560} delayFrames={16} rotationDeg={-1.2} />
        <RedMarkerStroke variant="squiggle" width={720} height={100} delayFrames={24} />
      </BeatLayout>
    ))}

    {/* Beat 7: Sita */}
    {wrapBeat(6, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 240, left: 72 }} />
        <ZoomTarget>
          <InkLabelStrip text="BARANG BUKTI DISITA" delayFrames={6} fontSize={28} />
          <FactStackCard rows={[
            { headline: "1000 Cartridge Vape", sublabel: "Berbagai merek dan varian rasa" },
            { headline: "1 Ponsel Redmi A5", sublabel: "Warna hitam" },
            { headline: "Rp 15.000 Tunai", sublabel: "Uang tunai yang disita" },
          ]} delayFrames={10} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 8: Dirpolairud */}
    {wrapBeat(7, (
      <BeatLayout>
        <FoldedTextReveal text="Dirpolairud Polda Kepri" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 54, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialStatCard label="DIREKTUR POLAIRUD" stat="KOMBES SANTOSO" context="Kombes Pol. Mohamad Santoso" delta="Pengungkapan bermula dari kegiatan personel Sekupang" delayFrames={12} style={{ width: "100%" }} />
        <FramedPhoto src={ASSETS.news1} label="PRESS CONFERENCE DIRPOLAIRUD" width={860} height={560} delayFrames={18} rotationDeg={1.2} />
      </BeatLayout>
    ))}

    {/* Beat 9: Etomidate */}
    {wrapBeat(8, (
      <BeatLayout>
        <DashedGuidePath variant="arc" width={780} height={420} delayFrames={8} style={{ position: "absolute", top: 240, left: 150 }} />
        <ZoomTarget>
          <HighlighterSweep width="100%" height={106} delayFrames={6}>
            <div style={{ padding: "10px 20px" }}>
              <FoldedTextReveal text="ETOMIDATE" mode="char" delayFrames={8} staggerFrames={3} style={{ fontFamily: PLAYFAIR_DISPLAY, fontWeight: 900, fontSize: 120, lineHeight: 0.95, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <EditorialStatCard label="KLASIFIKASI" stat="NARKOTIKA GOL II" context="Etomidate sebenarnya obat anestesi, kini masuk narkotika golongan dua" delayFrames={16} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 10: Permenkes */}
    {wrapBeat(9, (
      <BeatLayout>
        <FoldedTextReveal text="Permenkes No. 15 Tahun 2025" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 52, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialStatCard label="BERLAKU SEJAK" stat="21 NOV 2025" context="Peraturan Menteri Kesehatan No. 15 Tahun 2025 tentang Perubahan Penggolongan Narkotika" delta="Etomidate masuk Golongan II" delayFrames={12} style={{ width: "100%" }} />
        <FramedPhoto src={ASSETS.news2} label="KLASIFIKASI RESMI" width={860} height={560} delayFrames={18} rotationDeg={-1.2} />
      </BeatLayout>
    ))}

    {/* Beat 11: Efek */}
    {wrapBeat(10, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 320, left: 72 }} />
        <ZoomTarget>
          <HighlighterSweep width="100%" height={106} delayFrames={6}>
            <div style={{ padding: "10px 20px" }}>
              <FoldedTextReveal text="EFEK PENYALAHGUNAAN" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 44, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <FactStackCard rows={[
            { headline: "Koma", sublabel: "Kesadaran menurun drastis" },
            { headline: "Kejang", sublabel: "Gangguan neurologis" },
            { headline: "Gangguan Napas", sublabel: "Bisa berakibat fatal" },
          ]} delayFrames={10} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 12: Modus */}
    {wrapBeat(11, (
      <BeatLayout>
        <FoldedTextReveal text="Modus Baru" delayFrames={10} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 60, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialQuoteCard quote="Mempergunakan cartridge vape sebagai sarana peredaran zat berbahaya." attribution="Kabidhumas Polda Kepri" delayFrames={12} style={{ width: "100%" }} />
        <RedMarkerStroke variant="underline" width={700} height={28} delayFrames={26} />
      </BeatLayout>
    ))}

    {/* Beat 13: Kabidhumas */}
    {wrapBeat(12, (
      <BeatLayout>
        <FoldedTextReveal text="Kabidhumas Polda Kepri" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 54, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialStatCard label="KOMBES POL." stat="NONA OHEI" context="Kombes Pol. Nona Pricillia Ohei" delta="Pemberantasan narkotika akan terus dilakukan" delayFrames={12} style={{ width: "100%" }} />
        <FramedPhoto src={ASSETS.news1} label="PRESS CONFERENCE" width={860} height={560} delayFrames={18} rotationDeg={1.2} />
      </BeatLayout>
    ))}

    {/* Beat 14: Lab */}
    {wrapBeat(13, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 240, left: 72 }} />
        <ZoomTarget>
          <InkLabelStrip text="UJI LABORATORIUM" delayFrames={6} fontSize={28} />
          <EditorialStatCard label="STATUS SAMPEL" stat="PENDING" context="Polisi belum memastikan kandungan seluruh cartridge" delta="Sampel masih diuji lab" delayFrames={12} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 15: Asal */}
    {wrapBeat(14, (
      <BeatLayout>
        <FoldedTextReveal text="Asal-Usul Barang" delayFrames={10} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 60, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialQuoteCard quote="Penyidik mendalami asal-usul barang serta kemungkinan jaringan lain yang terlibat." attribution="Dirpolairud Polda Kepri" delayFrames={12} style={{ width: "100%" }} />
        <InkLabelStrip text="SUMBER: LIPUTAN6 · TRIBRATANEWS" delayFrames={24} fontSize={28} />
      </BeatLayout>
    ))}

    {/* Beat 16: Saksi */}
    {wrapBeat(15, (
      <BeatLayout>
        <HighlighterSweep width="100%" height={106} delayFrames={10}>
          <div style={{ padding: "10px 20px" }}>
            <FoldedTextReveal text="SAKSI DIPERIKSA" delayFrames={12} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 48, color: DOT_GRID_PALETTE.inkBlack }} />
          </div>
        </HighlighterSweep>
        <FramedPhoto src={ASSETS.news2} label="SAKSI TERMASUK DRIVER GOCAR" width={860} height={560} delayFrames={16} rotationDeg={-1.2} />
        <RedMarkerStroke variant="squiggle" width={720} height={100} delayFrames={24} />
      </BeatLayout>
    ))}

    {/* Beat 17: Pasal 119/132 */}
    {wrapBeat(16, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 240, left: 72 }} />
        <ZoomTarget>
          <InkLabelStrip text="PASAL 119 AYAT 2" delayFrames={6} fontSize={28} />
          <EditorialStatCard label="JUNCTO" stat="PASAL 132 AYAT 1" context="UU No. 35 Tahun 2009 tentang Narkotika" delta="R F disangkakan" delayFrames={12} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 18: KUHP */}
    {wrapBeat(17, (
      <BeatLayout>
        <FoldedTextReveal text="Pasal 609 Ayat 2 Huruf b" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 48, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialStatCard label="UU 1/2023 KUHP" stat="PASAL 609" context="Sebagaimana diubah UU No. 1 Tahun 2026" delta="Penyesuaian pidana" delayFrames={12} style={{ width: "100%" }} />
      </BeatLayout>
    ))}

    {/* Beat 19: Peringatan */}
    {wrapBeat(18, (
      <BeatLayout>
        <DashedGuidePath variant="arc" width={780} height={380} delayFrames={8} style={{ position: "absolute", top: 240, left: 150 }} />
        <div style={{ position: "relative", width: "100%" }}>
          <HighlighterSweep width="100%" height={175} delayFrames={12} durationFrames={16}>
            <div style={{ padding: "14px 22px" }}>
              <FoldedTextReveal text={"CARTRIDGE VAPE\nBUKAN MAINAN"} mode="line" delayFrames={14} staggerFrames={5} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 60, lineHeight: 1.08, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <RedMarkerStroke variant="circle" width={420} height={210} delayFrames={24} style={{ position: "absolute", right: 10, top: -15 }} />
        </div>
        <EditorialStatCard label="JALAN MASUK" stat="NARKOTIKA BARU" context="Cartridge vape bisa jadi media peredaran zat berbahaya" delayFrames={20} style={{ width: 880 }} />
      </BeatLayout>
    ))}

    {/* Beat 20: Penutup */}
    {wrapBeat(19, (
      <BeatLayout>
        <FoldedTextReveal text="Waspada Modus Baru" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 56, color: DOT_GRID_PALETTE.inkBlack }} />
        <SplitCompareBoard
          left={{ kicker: "FAKTA", title: "1000", rows: [{ year: "CARTRIDGE", detail: "Disita di Batam", highlighted: true }], bottomLabel: "STATUS", bottomValue: "Proses" }}
          right={{ kicker: "HUKUM", title: "GOL II", rows: [{ year: "ETOMIDATE", detail: "Narkotika", highlighted: true }], bottomLabel: "SANKSI", bottomValue: "Pidana" }}
          delayFrames={10}
        />
        <InkLabelStrip text="SUMBER: LIPUTAN6 · TRIBRATANEWS POLRI" delayFrames={22} fontSize={28} />
      </BeatLayout>
    ))}
  </>
);

const SCENES: VideoSceneSpec[] = BEATS.map((b) => ({
  id: b.id,
  durationInFrames: b.end - b.start,
  render: () => null,
}));

export const PemudaBatamEtomidateViralCase: React.FC = () => (
  <VideoShell
    thumbnail={<ThumbnailCard />}
    scenes={SCENES}
    words={WORDS}
    voiceoverSrc="videos/pemuda-batam-etomidate-viral-case/audio/audio_concat.wav"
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