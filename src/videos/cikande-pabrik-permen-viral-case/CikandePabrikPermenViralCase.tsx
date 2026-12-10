import React from "react";
import { Freeze, Img, Sequence, staticFile } from "remotion";
import rawWhisper from "../../../public/videos/cikande-pabrik-permen-viral-case/audio/vo/raw_whisper.json";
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
export const CIKANDE_PABRIK_PERMEN_VIRAL_CASE_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const ASSETS = {
  news1: "videos/cikande-pabrik-permen-viral-case/assets/news-clipping-1.png",
  news2: "videos/cikande-pabrik-permen-viral-case/assets/news-clipping-2.png",
} as const;

const T = CIKANDE_PABRIK_PERMEN_VIRAL_CASE_TOTAL_FRAMES;

// Frame boundaries from whisper (frame 1 = VO start). Line 3 (9.3 s) is split in two so no scene > 7 s.
const LINE_FRAMES = WHISPER_LINES.map((l) => Math.round(l.dur * 30));
const SPLIT_LINE = 2;
const BEAT_FRAMES: number[] = [];
LINE_FRAMES.forEach((d, i) => {
  if (i === SPLIT_LINE) {
    BEAT_FRAMES.push(Math.floor(d / 2), d - Math.floor(d / 2));
  } else BEAT_FRAMES.push(d);
});
const STARTS: number[] = [];
let cur = 1;
BEAT_FRAMES.forEach((d) => {
  STARTS.push(cur);
  cur += d;
});

// Unique world cell per beat (col, row). Drag runs never exceed 2 in the same direction.
const CELLS: [number, number][] = [
  [0, 0], [1, 0], [2, 0], [2, 1], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [2, 3],
  [2, 2], [3, 2], [3, 3], [4, 3], [4, 2], [4, 1], [3, 1], [3, 0], [4, 0], [5, 0],
];
const IDS = [
  "hook", "tanya", "tanggal", "lokasi", "asap", "panik", "korsleting", "gula", "kantong", "laporan",
  "dvi", "teridentifikasi", "hilang", "kemnaker", "penyidikan", "bukti", "bpjs", "buruh", "tanggungjawab", "penutup",
];
type BeatRange = { id: string; start: number; end: number; x: number; y: number };
const BEATS: BeatRange[] = CELLS.map(([cx, cy], i) => ({
  id: `beat-${String(i + 1).padStart(2, "0")}-${IDS[i]}`,
  start: STARTS[i],
  end: i === CELLS.length - 1 ? T : STARTS[i] + BEAT_FRAMES[i],
  x: cx * 1080,
  y: cy * 1920,
}));

// Camera: whip to each beat, gentle drift; deep zoom-in on compact beats, one zoom-out.
const ZOOM_IN = new Set([6, 9, 14, 16]);
const ZOOM_OUT = 11;
const CAMERA_KEYFRAMES: CameraKeyframe[] = [];
BEATS.forEach((b, i) => {
  const z = ZOOM_IN.has(i);
  const y = z ? b.y - 120 : b.y;
  const hold = Math.max(b.start + 12, b.end - 10);
  if (i === ZOOM_OUT) {
    CAMERA_KEYFRAMES.push({ frame: b.start, x: b.x, y: b.y - 60, zoom: 1.62, ease: "whip" });
    CAMERA_KEYFRAMES.push({ frame: b.start + 40, x: b.x, y: b.y, zoom: 1.0, ease: "whip" });
    CAMERA_KEYFRAMES.push({ frame: hold, x: b.x, y: b.y, zoom: 1.0, ease: "smooth" });
    return;
  }
  CAMERA_KEYFRAMES.push({ frame: b.start, x: b.x, y, zoom: 1.0, ease: "whip" });
  if (z) {
    CAMERA_KEYFRAMES.push({ frame: b.start + 36, x: b.x, y, zoom: 2.1, ease: "whip" });
    CAMERA_KEYFRAMES.push({ frame: hold, x: b.x, y, zoom: 2.1, ease: "smooth" });
  } else {
    CAMERA_KEYFRAMES.push({ frame: hold, x: b.x, y, zoom: 1.04, ease: "smooth" });
  }
});

const SFX_NAMES = ["whoosh-open", "alert-pop", "clock-tick", "lock-chime"];
const SFX_CUES: SfxCue[] = BEATS.filter((_, i) => i % 3 === 0).map((b, n) => ({
  src: `videos/sabun-minyak-explainer/audio/sfx/${SFX_NAMES[n % 4]}.wav`,
  atSec: b.start / 30 + 0.1,
  volume: 0.35,
}));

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

const wrapBeat = (idx: number, content: React.ReactNode) => {
  const b = BEATS[idx];
  const from = idx === 0 ? 1 : Math.max(1, b.start - 28);
  const to = Math.min(T, b.end + 26);
  const chapterTag = idx < 7 ? "01 / 03" : idx < 14 ? "02 / 03" : "03 / 03";
  const stamps = ["ARSIP", "VIRAL", "FAKTA", "KASUS", "DATA", "BUKTI"];
  return (
    <DotGridBeat key={b.id} x={b.x} y={b.y}>
      <Sequence from={from} durationInFrames={Math.max(1, to - from)} layout="none">
        <div style={{ position: "relative", width: 1080, height: 1920 }}>
          <EditorialAccessories caseCode="KASUS // PABRIK PERMEN CIKANDE 2026" chapterTag={chapterTag} stampText={stamps[idx % 6]} showAguudStamp={idx === 18} seed={idx + 1} />
          {content}
        </div>
      </Sequence>
    </DotGridBeat>
  );
};

const Title: React.FC<{ text: string; size?: number; delay?: number }> = ({ text, size = 56, delay = 8 }) => (
  <FoldedTextReveal text={text} delayFrames={delay} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: size, color: DOT_GRID_PALETTE.inkBlack }} />
);

const Marked: React.FC<{ text: string; size?: number; delay?: number }> = ({ text, size = 48, delay = 8 }) => (
  <HighlighterSweep width="100%" height={size * 2.2} delayFrames={delay} durationFrames={16}>
    <div style={{ padding: "10px 20px" }}>
      <FoldedTextReveal text={text} mode="line" delayFrames={delay + 2} staggerFrames={5} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: size, lineHeight: 1.08, color: DOT_GRID_PALETTE.inkBlack }} />
    </div>
  </HighlighterSweep>
);

const ThumbnailCard: React.FC = () => (
  <DotGridStage cameraMove="hold_breathe" enableMotionBlur={false}>
    <Freeze frame={40}>
      <BeatLayout>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
          <InkLabelStrip text="KASUS VIRAL · 2026" delayFrames={0} fontSize={26} />
          <HighlighterSweep width="100%" height={150} delayFrames={0}>
            <div style={{ padding: "12px 20px", fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 60, lineHeight: 1.08, color: DOT_GRID_PALETTE.inkBlack }}>
              KEBAKARAN PABRIK PERMEN CIKANDE
            </div>
          </HighlighterSweep>
        </div>
        <div style={{ position: "relative" }}>
          <CroppedNewsCard src={ASSETS.news1} credit="CNN INDONESIA · 2026" delayFrames={0} rotationDeg={-1.4} width={900} />
          <RedMarkerStroke variant="circle" width={360} height={220} delayFrames={0} style={{ position: "absolute", right: -10, top: 150 }} />
        </div>
      </BeatLayout>
    </Freeze>
  </DotGridStage>
);

const WorldContent: React.FC = () => (
  <>
    {wrapBeat(0, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={2} style={{ position: "absolute", top: 240, left: 72 }} />
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
          <FoldedTextReveal text="Tragedi Cikande" delayFrames={6} style={{ fontFamily: MERRIWEATHER, fontWeight: 700, fontSize: 44, color: DOT_GRID_PALETTE.inkMuted }} />
          <Marked text={"KEBAKARAN PABRIK\nPERMEN CIKANDE"} size={64} delay={10} />
        </div>
        <CroppedNewsCard src={ASSETS.news1} credit="CNN INDONESIA · 2026" delayFrames={18} rotationDeg={-2.2} width={900} />
      </BeatLayout>
    ))}

    {wrapBeat(1, (
      <BeatLayout>
        <Title text="Kenapa Sebanyak Itu?" size={60} delay={8} />
        <EditorialStatCard label="KORBAN TEWAS TERIDENTIFIKASI" stat="26 ORANG" context="Pekerja pabrik permen, mayoritas perempuan" delta="Per 4 Desember 2026" delayFrames={14} style={{ width: "100%" }} />
        <RedMarkerStroke variant="underline" width={700} height={28} delayFrames={26} />
      </BeatLayout>
    ))}

    {wrapBeat(2, (
      <BeatLayout>
        <DashedGuidePath variant="arc" width={780} height={420} delayFrames={10} style={{ position: "absolute", top: 200, left: 150 }} />
        <HighlighterSweep width="90%" height={220} delayFrames={12} durationFrames={16}>
          <div style={{ width: "100%", display: "flex", justifyContent: "center", padding: "10px 0" }}>
            <FoldedTextReveal text="21 NOV 2026" mode="char" delayFrames={14} staggerFrames={3} style={{ fontFamily: PLAYFAIR_DISPLAY, fontWeight: 900, fontSize: 112, lineHeight: 0.95, color: DOT_GRID_PALETTE.inkBlack }} />
          </div>
        </HighlighterSweep>
        <EditorialStatCard label="HARI KEJADIAN" stat="SABTU" context="Kebakaran terjadi pada siang hingga sore hari" delta="Cikande, Serang, Banten" delayFrames={20} style={{ width: 840 }} />
      </BeatLayout>
    ))}

    {wrapBeat(3, (
      <BeatLayout>
        <InkLabelStrip text="LOKASI KEJADIAN" delayFrames={6} fontSize={32} />
        <Title text="PT Fonusa Agung Mulia" size={56} delay={8} />
        <FactStackCard rows={[
          { headline: "Pabrik Permen", sublabel: "Produsen permen, PT FAM" },
          { headline: "KI Pancatama", sublabel: "Kawasan Industri Pancatama" },
          { headline: "Cikande, Serang", sublabel: "Provinsi Banten" },
        ]} delayFrames={12} style={{ width: 900 }} />
      </BeatLayout>
    ))}

    {wrapBeat(4, (
      <BeatLayout>
        <Marked text={"API & ASAP\nHITAM PEKAT"} size={64} delay={8} />
        <EditorialQuoteCard quote="Kobaran api disertai kepulan asap hitam pekat muncul dari area pabrik dan cepat membesar." attribution="Laporan media" delayFrames={14} style={{ width: "100%" }} />
        <RedMarkerStroke variant="squiggle" width={720} height={100} delayFrames={26} />
      </BeatLayout>
    ))}

    {wrapBeat(5, (
      <BeatLayout>
        <Title text="Terjebak di Lantai Dua" size={56} delay={10} />
        <EditorialStatCard label="POSISI PEKERJA" stat="LANTAI 2" context="Banyak pekerja panik dan sulit menemukan jalan keluar" delta="Akses evakuasi terbatas" delayFrames={14} style={{ width: "100%" }} />
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={8} />
      </BeatLayout>
    ))}

    {wrapBeat(6, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 240, left: 72 }} />
        <ZoomTarget>
          <InkLabelStrip text="DUGAAN PENYEBAB AWAL" delayFrames={6} fontSize={28} />
          <HighlighterSweep width="100%" height={106} delayFrames={8}>
            <div style={{ padding: "12px 20px" }}>
              <FoldedTextReveal text="KORSLETING AC" delayFrames={10} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 64, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <EditorialStatCard label="TITIK API" stat="AC LANTAI 2" context="Dugaan awal, belum hasil final penyelidikan" delta="Sumber: media" delayFrames={14} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {wrapBeat(7, (
      <BeatLayout>
        <Title text="Bahan Mudah Terbakar" size={56} delay={8} />
        <FactStackCard rows={[
          { headline: "Gula", sublabel: "Bahan baku, api cepat merambat" },
          { headline: "Belasan Jam", sublabel: "Waktu hingga api padam" },
        ]} delayFrames={12} style={{ width: "100%" }} />
        <RedMarkerStroke variant="underline" width={700} height={28} delayFrames={26} />
      </BeatLayout>
    ))}

    {wrapBeat(8, (
      <BeatLayout>
        <DashedGuidePath variant="arc" width={780} height={420} delayFrames={8} style={{ position: "absolute", top: 240, left: 150 }} />
        <Title text="Evakuasi Jenazah" size={56} delay={8} />
        <EditorialStatCard label="KANTONG JENAZAH" stat="27" context="Dievakuasi tim SAR gabungan ke RS Bhayangkara Polda Banten" delta="Rumah sakit Bhayangkara" delayFrames={12} style={{ width: "100%" }} />
      </BeatLayout>
    ))}

    {wrapBeat(9, (
      <BeatLayout>
        <ZoomTarget>
          <InkLabelStrip text="POSKO ORANG HILANG" delayFrames={6} fontSize={28} />
          <HighlighterSweep width="100%" height={200} delayFrames={8}>
            <div style={{ padding: "10px 20px", display: "flex", justifyContent: "center" }}>
              <FoldedTextReveal text="30 LAPORAN" mode="char" delayFrames={10} staggerFrames={3} style={{ fontFamily: PLAYFAIR_DISPLAY, fontWeight: 900, fontSize: 110, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <EditorialStatCard label="DARI KELUARGA" stat="30 LAPORAN" context="Diterima posko ante-mortem" delta="Orang hilang" delayFrames={14} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {wrapBeat(10, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 240, left: 72 }} />
        <Title text="Tim DVI Polda Banten" size={54} delay={8} />
        <FactStackCard rows={[
          { headline: "Data DNA", sublabel: "Pencocokan data primer" },
          { headline: "Data Medis", sublabel: "Pencocokan data sekunder" },
          { headline: "Kerja Maraton", sublabel: "Identifikasi korban bertahap" },
        ]} delayFrames={12} style={{ width: 900 }} />
      </BeatLayout>
    ))}

    {wrapBeat(11, (
      <BeatLayout>
        <Marked text={"26 JENAZAH\nTERIDENTIFIKASI"} size={60} delay={8} />
        <SplitCompareBoard
          left={{ kicker: "LAKI-LAKI", title: "9", rows: [{ year: "ORANG", detail: "Teridentifikasi", highlighted: true }], bottomLabel: "TOTAL", bottomValue: "26" }}
          right={{ kicker: "PEREMPUAN", title: "17", rows: [{ year: "ORANG", detail: "Teridentifikasi", highlighted: true }], bottomLabel: "TOTAL", bottomValue: "26" }}
          delayFrames={12}
        />
      </BeatLayout>
    ))}

    {wrapBeat(12, (
      <BeatLayout>
        <Title text="Masih Dicari" size={60} delay={8} />
        <EditorialStatCard label="DILAPORKAN HILANG" stat="4 ORANG" context="Dicari di bawah puing bangunan pabrik" delta="Menurut laporan media" delayFrames={12} style={{ width: "100%" }} />
        <RedMarkerStroke variant="circle" width={420} height={210} delayFrames={24} />
      </BeatLayout>
    ))}

    {wrapBeat(13, (
      <BeatLayout>
        <Title text="Kemnaker Turun Tangan" size={54} delay={8} />
        <CroppedNewsCard src={ASSETS.news2} credit="DETIKNEWS · 2026" delayFrames={12} rotationDeg={1.4} width={900} />
        <InkLabelStrip text="CEK: JALUR EVAKUASI · APAR · K3" delayFrames={24} fontSize={30} />
      </BeatLayout>
    ))}

    {wrapBeat(14, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={936} height={18} delayFrames={6} style={{ position: "absolute", top: 240, left: 72 }} />
        <ZoomTarget>
          <InkLabelStrip text="POLDA BANTEN" delayFrames={6} fontSize={28} />
          <HighlighterSweep width="100%" height={106} delayFrames={8}>
            <div style={{ padding: "10px 20px" }}>
              <FoldedTextReveal text="NAIK PENYIDIKAN" delayFrames={10} style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 56, color: DOT_GRID_PALETTE.inkBlack }} />
            </div>
          </HighlighterSweep>
          <EditorialStatCard label="DASAR" stat="DUGAAN KELALAIAN" context="Ada unsur kealpaan yang menyebabkan korban jiwa" delta="Belum ada tersangka" delayFrames={14} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {wrapBeat(15, (
      <BeatLayout>
        <InkLabelStrip text="BARANG BUKTI & SAKSI" delayFrames={6} fontSize={32} />
        <FactStackCard rows={[
          { headline: "Saksi Diperiksa", sublabel: "Manajemen, keamanan, penyintas" },
          { headline: "Dokumen K3", sublabel: "SOP, denah gedung, izin" },
          { headline: "Rekaman CCTV", sublabel: "Digital Video Recorder" },
        ]} delayFrames={10} style={{ width: 900 }} />
      </BeatLayout>
    ))}

    {wrapBeat(16, (
      <BeatLayout>
        <ZoomTarget>
          <InkLabelStrip text="KOMISI IX DPR RI" delayFrames={6} fontSize={28} />
          <EditorialQuoteCard quote="Ada korban yang belum terdaftar BPJS Ketenagakerjaan." attribution="Temuan kunjungan Komisi IX DPR" delayFrames={10} style={{ width: 880 }} />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {wrapBeat(17, (
      <BeatLayout>
        <DashedGuidePath variant="arc" width={780} height={380} delayFrames={8} style={{ position: "absolute", top: 240, left: 150 }} />
        <Title text="Nasib Buruh Lain" size={56} delay={8} />
        <EditorialStatCard label="TERANCAM KEHILANGAN KERJA" stat="±1.800" context="Buruh karena operasional pabrik lumpuh total" delta="Menurut laporan media" delayFrames={12} style={{ width: "100%" }} />
      </BeatLayout>
    ))}

    {wrapBeat(18, (
      <BeatLayout>
        <div style={{ position: "relative", width: "100%" }}>
          <Marked text={"SIAPA YANG\nBERTANGGUNG JAWAB?"} size={60} delay={10} />
          <RedMarkerStroke variant="circle" width={420} height={210} delayFrames={24} style={{ position: "absolute", right: 10, top: -15 }} />
        </div>
        <EditorialStatCard label="PENYIDIKAN BERJALAN" stat="BELUM FINAL" context="Penyebab pasti masih diselidiki Polda Banten & Puslabfor" delayFrames={20} style={{ width: 880 }} />
      </BeatLayout>
    ))}

    {wrapBeat(19, (
      <BeatLayout>
        <Title text="K3 Bukan Formalitas" size={56} delay={8} />
        <SplitCompareBoard
          left={{ kicker: "KORBAN", title: "26", rows: [{ year: "TEWAS", detail: "Teridentifikasi", highlighted: true }], bottomLabel: "HILANG", bottomValue: "4" }}
          right={{ kicker: "PROSES", title: "SIDIK", rows: [{ year: "POLDA BANTEN", detail: "Dugaan kelalaian", highlighted: true }], bottomLabel: "STATUS", bottomValue: "Berjalan" }}
          delayFrames={10}
        />
        <InkLabelStrip text="SUMBER: CNN INDONESIA · DETIKNEWS · KOMPAS 2026" delayFrames={22} fontSize={28} />
      </BeatLayout>
    ))}
  </>
);

const SCENES: VideoSceneSpec[] = BEATS.map((b) => ({
  id: b.id,
  durationInFrames: b.end - b.start,
  render: () => null,
}));

export const CikandePabrikPermenViralCase: React.FC = () => (
  <VideoShell
    thumbnail={<ThumbnailCard />}
    scenes={SCENES}
    words={WORDS}
    voiceoverSrc="videos/cikande-pabrik-permen-viral-case/audio/audio_concat.wav"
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

