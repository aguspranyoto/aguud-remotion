import React from "react";
import { Freeze, Img, Sequence, staticFile } from "remotion";
import rawWhisper from "../../../public/videos/dimas-kanjeng-viral-case/audio/vo/raw_whisper.json";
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
export const DIMAS_KANJENG_VIRAL_CASE_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const ASSETS = {
  news1: "videos/dimas-kanjeng-viral-case/assets/news-clipping-1.png",
  news2: "videos/dimas-kanjeng-viral-case/assets/news-clipping-2.png",
} as const;

const SFX_CUES: SfxCue[] = [
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 0.15, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 5.4, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 10.2, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 14.5, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav", atSec: 18.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 24.0, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 28.8, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 32.6, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 36.1, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 40.1, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 43.3, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 47.3, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 50.3, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav", atSec: 54.2, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 58.7, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 62.5, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 66.8, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 70.0, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 74.2, volume: 0.36 },
];

const T = DIMAS_KANJENG_VIRAL_CASE_TOTAL_FRAMES;

const LINE_FRAMES = WHISPER_LINES.map((l) => Math.round(l.dur * 30));
const STARTS: number[] = [];
let cur = 1;
LINE_FRAMES.forEach((d) => { STARTS.push(cur); cur += d; });

const POSITIONS: { x: number; y: number }[] = [
  { x: 0, y: 0 },
  { x: 1080, y: 0 },
  { x: 2160, y: 0 },
  { x: 3240, y: 0 },
  { x: 3240, y: 1920 },
  { x: 2160, y: 1920 },
  { x: 1080, y: 1920 },
  { x: 0, y: 1920 },
  { x: 0, y: 3840 },
  { x: 1080, y: 3840 },
  { x: 2160, y: 3840 },
  { x: 3240, y: 3840 },
  { x: 3240, y: 5760 },
  { x: 2160, y: 5760 },
  { x: 1080, y: 5760 },
  { x: 0, y: 5760 },
  { x: 0, y: 7680 },
  { x: 1080, y: 7680 },
  { x: 2160, y: 7680 },
  { x: 3240, y: 7680 },
];

type BeatRange = { id: string; start: number; end: number; x: number; y: number };
const BEATS: BeatRange[] = POSITIONS.map((p, i) => ({
  id: `beat-${String(i + 1).padStart(2, "0")}`,
  start: STARTS[i],
  end: i === POSITIONS.length - 1 ? T : STARTS[i] + LINE_FRAMES[i],
  x: p.x,
  y: p.y,
}));

const CAMERA_KEYFRAMES: CameraKeyframe[] = BEATS.flatMap((b, i) => {
  const kfs: CameraKeyframe[] = [];
  kfs.push({ frame: Math.max(1, b.start), x: b.x, y: b.y, zoom: 1.0, ease: i === 0 ? "smooth" : "whip" });
  const mid = Math.min(T - 1, b.start + Math.max(8, Math.round((b.end - b.start) * 0.55)));
  if (mid > b.start) {
    kfs.push({ frame: mid, x: b.x, y: b.y, zoom: 1.04, ease: "smooth" });
  }
  return kfs;
});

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
          <EditorialAccessories caseCode="KASUS // DIMAS KANJENG 2016" chapterTag={chapterTag} stampText={stampText} showAguudStamp={idx === 18} seed={idx + 1} />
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
          <InkLabelStrip text="KASUS VIRAL · 2016" delayFrames={0} fontSize={26} />
          <HighlighterSweep width="100%" height={116} delayFrames={0}>
            <div style={{ padding: "12px 20px", fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 64, lineHeight: 1.08, color: DOT_GRID_PALETTE.inkBlack }}>
              DIMAS KANJENG
            </div>
          </HighlighterSweep>
        </div>
        <div style={{ position: "relative" }}>
          <CroppedNewsCard src={ASSETS.news1} credit="KOMPAS · 2016" delayFrames={0} rotationDeg={-1.4} width={900} />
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
          <FoldedTextReveal text="Dukun Pengganda Uang" delayFrames={6} style={{ fontFamily: MERRIWEATHER, fontWeight: 700, fontSize: 44, color: DOT_GRID_PALETTE.inkMuted }} />
          <HighlighterSweep width="100%" height={175} delayFrames={10} durationFrames={16}>
            <div style={{ padding: "14px 20px" }}>
              <FoldedTextReveal text={"DIMAS KANJENG\nTAAT PRIBADI"} mode="line" delayFrames={12} staggerFrames={5} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 68, lineHeight: 1.08, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
        </div>
        <CroppedNewsCard src={ASSETS.news1} credit="KOMPAS · 2016" delayFrames={18} rotationDeg={-2.2} width={900} />
      </BeatLayout>
    ))}

    {/* Beat 2: Mengaku bisa menggandakan */}
    {wrapBeat(1, (
      <BeatLayout>
        <DashedGuidePath variant="arc" width={780} height={420} delayFrames={10} style={{ position: "absolute", top: 200, left: 150 }} />
        <HighlighterSweep width="82%" height={220} delayFrames={12} durationFrames={16}>
          <div style={{ width: "100%", display: "flex", justifyContent: "center", padding: "10px 0" }}>
            <FoldedTextReveal text="1000x" mode="char" delayFrames={14} staggerFrames={3} style={{ fontFamily: PLAYFAIR_DISPLAY, fontWeight: 900, fontSize: 120, lineHeight: 0.95, color: DOT_GRID_PALETTE.inkBlack }} />
          </div>
        </HighlighterSweep>
        <EditorialStatCard label="KLAIM" stat="MENGGANDAKAN UANG" context="di Padepokan Probolinggo" delta="Janji pengembalian berlipat ganda" delayFrames={20} style={{ width: 840 }} />
      </BeatLayout>
    ))}

    {/* Beat 3: Padepokan ramai */}
    {wrapBeat(2, (
      <BeatLayout>
        <FoldedTextReveal text="Padepokan Probolinggo" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 52, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialStatCard label="PENGUNJUNG" stat="RIBUAN" context="dari berbagai daerah" delta="Padepokan ramai setiap hari" delayFrames={12} style={{ width: "100%" }} />
        <CroppedNewsCard src={ASSETS.news2} credit="KOMPAS · 2016" delayFrames={18} rotationDeg={1.2} width={880} />
      </BeatLayout>
    ))}

    {/* Beat 4: Mahar */}
    {wrapBeat(3, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 320, left: 72 }} />
        <ZoomTarget>
          <HighlighterSweep width="100%" height={106} delayFrames={8}>
            <div style={{ padding: "12px 20px" }}>
              <FoldedTextReveal text="MAHAR" mode="char" delayFrames={10} staggerFrames={3} style={{ fontFamily: PLAYFAIR_DISPLAY, fontWeight: 900, fontSize: 120, lineHeight: 0.95, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <EditorialStatCard label="SETORAN" stat="JUTAAN – RATUSAN JUTA" context="rupiah per pengikut" delta="Modus penggandaan uang" delayFrames={16} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 5: Fiktif */}
    {wrapBeat(4, (
      <BeatLayout>
        <FoldedTextReveal text="Janji Pengembalian" delayFrames={10} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 60, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialQuoteCard quote="Janji berlipat ganda ternyata fiktif." attribution="Kompas.com · 2016" delayFrames={12} style={{ width: "100%" }} />
        <RedMarkerStroke variant="underline" width={700} height={28} delayFrames={24} />
      </BeatLayout>
    ))}

    {/* Beat 6: Korban disingkirkan */}
    {wrapBeat(5, (
      <BeatLayout>
        <HighlighterSweep width="100%" height={106} delayFrames={10}>
          <div style={{ padding: "10px 20px" }}>
            <FoldedTextReveal text="KORBAN DISINGKIRKAN" delayFrames={12} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 48, color: DOT_GRID_PALETTE.inkBlack }} />
          </div>
        </HighlighterSweep>
        <EditorialStatCard label="MODUS" stat="BRUTAL" context="Korban yang curiga disingkirkan" delta="Pembungkaman saksi" delayFrames={16} style={{ width: "100%" }} />
        <RedMarkerStroke variant="squiggle" width={720} height={100} delayFrames={24} />
      </BeatLayout>
    ))}

    {/* Beat 7: Ismail Hidayah tewas */}
    {wrapBeat(6, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 240, left: 72 }} />
        <ZoomTarget>
          <InkLabelStrip text="KORBAN PERTAMA" delayFrames={6} fontSize={28} />
          <EditorialStatCard label="ISMAIL HIDAYAH" stat="TEWAS 2015" context="Kebun tebu, Probolinggo" delta="Korban pertama" delayFrames={12} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 8: Jenazah dibuang */}
    {wrapBeat(7, (
      <BeatLayout>
        <FoldedTextReveal text="Jenazah Dibongkar" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 54, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialStatCard label="BUKTI" stat="EKSHUMASI" context="Jenazah digali polisi" delta="Tegalsiwalan · 2016" delayFrames={12} style={{ width: "100%" }} />
        <CroppedNewsCard src={ASSETS.news1} credit="KOMPAS · 2016" delayFrames={18} rotationDeg={1.2} width={860} />
      </BeatLayout>
    ))}

    {/* Beat 9: Abdul Gani tewas */}
    {wrapBeat(8, (
      <BeatLayout>
        <DashedGuidePath variant="arc" width={780} height={420} delayFrames={8} style={{ position: "absolute", top: 240, left: 150 }} />
        <ZoomTarget>
          <InkLabelStrip text="KORBAN KEDUA" delayFrames={6} fontSize={28} />
          <EditorialStatCard label="ABDUL GANI" stat="TEWAS 2016" context="Wonogiri, Jawa Tengah" delta="Jasad dibuang ke waduk" delayFrames={12} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 10: Motif pembunuhan */}
    {wrapBeat(9, (
      <BeatLayout>
        <FoldedTextReveal text="Motif Pembunuhan" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 52, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialQuoteCard quote="Dibunuh karena bakal membongkar praktik penipuan." attribution="Kompas.com · 2016" delayFrames={12} style={{ width: "100%" }} />
        <RedMarkerStroke variant="circle" width={420} height={210} delayFrames={24} style={{ position: "absolute", right: 10, top: -15 }} />
      </BeatLayout>
    ))}

    {/* Beat 11: Polisi gerebek */}
    {wrapBeat(10, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 320, left: 72 }} />
        <ZoomTarget>
          <InkLabelStrip text="PENGGEREBEKAN" delayFrames={6} fontSize={28} />
          <EditorialStatCard label="6 JULI 2016" stat="PADepokan DIGEREBEK" context="Polisi menggerebek padepokan" delta=" ribuan pengikut tertipu" delayFrames={12} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 12: Ribuan tertipu */}
    {wrapBeat(11, (
      <BeatLayout>
        <HighlighterSweep width="100%" height={106} delayFrames={10}>
          <div style={{ padding: "10px 20px" }}>
            <FoldedTextReveal text="RIBUAN TERTIPU" delayFrames={12} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 48, color: DOT_GRID_PALETTE.inkBlack }} />
          </div>
        </HighlighterSweep>
        <EditorialStatCard label="KERUGIAN" stat="RATUSAN MILIAR" context="rupiah" delta="Pengikut kehilangan uang" delayFrames={16} style={{ width: "100%" }} />
        <RedMarkerStroke variant="squiggle" width={720} height={100} delayFrames={24} />
      </BeatLayout>
    ))}

    {/* Beat 13: Satu korban 200 miliar */}
    {wrapBeat(12, (
      <BeatLayout>
        <ZoomTarget>
          <HighlighterSweep width="100%" height={106} delayFrames={6}>
            <div style={{ padding: "10px 20px" }}>
              <FoldedTextReveal text="200 MILIAR" mode="char" delayFrames={8} staggerFrames={3} style={{ fontFamily: PLAYFAIR_DISPLAY, fontWeight: 900, fontSize: 120, lineHeight: 0.95, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <EditorialStatCard label="1 KORBAN" stat="RUGI HINGGA 200 M" context="rupiah" delta="Korban asal Makassar" delayFrames={16} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 14: Barang bukti */}
    {wrapBeat(13, (
      <BeatLayout>
        <FoldedTextReveal text="Barang Bukti Disita" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 52, color: DOT_GRID_PALETTE.inkBlack }} />
        <FactStackCard rows={[
          { headline: "Uang Palsu", sublabel: "Barang bukti sitaan" },
          { headline: "Benda-benda Sitaan", sublabel: "Diamankan polisi" },
        ]} delayFrames={12} style={{ width: "100%" }} />
        <CroppedNewsCard src={ASSETS.news2} credit="KOMPAS · 2016" delayFrames={18} rotationDeg={-1.2} width={860} />
      </BeatLayout>
    ))}

    {/* Beat 15: Vonis 18 tahun */}
    {wrapBeat(14, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 240, left: 72 }} />
        <ZoomTarget>
          <InkLabelStrip text="PUTUSAN PENGADILAN" delayFrames={6} fontSize={28} />
          <EditorialStatCard label="TAAT PRIBADI" stat="18 TAHUN PENJARA" context="Vonis 2017" delta="PN Kab. Probolinggo" delayFrames={12} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 16: Dijerat penipuan */}
    {wrapBeat(15, (
      <BeatLayout>
        <FoldedTextReveal text="Dijerat Kasus Penipuan" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 54, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialStatCard label="KASUS" stat="PENIPUAN" context="berkedok penggandaan uang" delta="Dijerat pasal penipuan" delayFrames={12} style={{ width: "100%" }} />
        <RedMarkerStroke variant="circle" width={360} height={220} delayFrames={18} style={{ position: "absolute", right: -10, top: 150 }} />
      </BeatLayout>
    ))}

    {/* Beat 17: Bebas bersyarat 2025 */}
    {wrapBeat(16, (
      <BeatLayout>
        <DashedGuidePath variant="arc" width={780} height={420} delayFrames={8} style={{ position: "absolute", top: 240, left: 150 }} />
        <ZoomTarget>
          <InkLabelStrip text="PERKEMBANGAN TERBARU" delayFrames={6} fontSize={28} />
          <EditorialStatCard label="APRIL 2025" stat="BEBAS BERSYARAT" context="Setelah hampir satu dekade" delta="Taat Pribadi bebas" delayFrames={12} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 18: Padepokan kembali dipadati */}
    {wrapBeat(17, (
      <BeatLayout>
        <FoldedTextReveal text="Padepokan Kembali Ramai" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 52, color: DOT_GRID_PALETTE.inkBlack }} />
        <EditorialQuoteCard quote="Padepokan kembali dipadati jemaah setelah kebebasannya." attribution="Kompas.com · 2025" delayFrames={12} style={{ width: "100%" }} />
        <RedMarkerStroke variant="squiggle" width={720} height={100} delayFrames={24} />
      </BeatLayout>
    ))}

    {/* Beat 19: Peringatan */}
    {wrapBeat(18, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 320, left: 72 }} />
        <ZoomTarget>
          <HighlighterSweep width="100%" height={106} delayFrames={6}>
            <div style={{ padding: "10px 20px" }}>
              <FoldedTextReveal text="PERINGATAN" mode="char" delayFrames={8} staggerFrames={3} style={{ fontFamily: PLAYFAIR_DISPLAY, fontWeight: 900, fontSize: 120, lineHeight: 0.95, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <EditorialStatCard label="JANJI UANG INSTAN" stat="SERING BERAKHIR PETAKA" context="Kasus Dimas Kanjeng" delayFrames={16} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 20: Penutup */}
    {wrapBeat(19, (
      <BeatLayout>
        <FoldedTextReveal text="Tidak Ada Uang Ganda Instan" delayFrames={8} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 56, color: DOT_GRID_PALETTE.inkBlack }} />
        <SplitCompareBoard
          left={{ kicker: "JANJI", title: "GANDA", rows: [{ year: "INSTAN", detail: "Tipuan", highlighted: true }], bottomLabel: "STATUS", bottomValue: "Fiktif" }}
          right={{ kicker: "REALITA", title: "RISIKO", rows: [{ year: "GANDA", detail: "Kerugian", highlighted: true }], bottomLabel: "KORBAN", bottomValue: "Ratusan M" }}
          delayFrames={10}
        />
        <InkLabelStrip text="SUMBER: KOMPAS · DETIK · ANTARA" delayFrames={22} fontSize={28} />
      </BeatLayout>
    ))}
  </>
);

const SCENES: VideoSceneSpec[] = BEATS.map((b) => ({
  id: b.id,
  durationInFrames: b.end - b.start,
  render: () => null,
}));

export const DimasKanjengViralCase: React.FC = () => (
  <VideoShell
    thumbnail={<ThumbnailCard />}
    scenes={SCENES}
    words={WORDS}
    voiceoverSrc="videos/dimas-kanjeng-viral-case/audio/audio_concat.wav"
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