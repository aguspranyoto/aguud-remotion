import React from "react";
import { Freeze, Sequence } from "remotion";
import rawWhisper from "../../../public/videos/mutilasi-mahasiswa-umy-sleman-viral-case/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import { MERRIWEATHER } from "../../core/fonts";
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
  NewsClipping,
  RedMarkerStroke,
  SilhouetteCutout,
  SplitCompareBoard,
} from "../../kits/viral-case";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];

const WORD_FIXES: Record<string, string> = {
  "Masih": "Mahasiswa",
  "suak": "UMY",
  "UM": "UMY",
  "ya": "",
  "dukaan": "dugaan",
  "turi": "Turi",
  "digegarkan": "digegerkan",
  "redotri": "Redho Tri",
  "DIU": "DIY",
  "lakunya": "Pelakunya",
  "melayankan": "melainkan",
  "Selas": "Selasa",
  "sama": "malam,",
  "alam,": "",
  "Redo": "Redho",
  "redo": "Redho",
  "Waliin": "Waliyin",
  "riduan": "Ridduan",
  "Siddang": "Sidang",
  "kompas": "Kompas,",
  "Jogjakarta": "Yogyakarta",
  "Makama": "Mahkamah",
  "plaku": "pelaku",
};

const WORDS = parseWhisperLines(WHISPER_LINES)
  .map((w) => {
    const fixed = WORD_FIXES[w.word];
    return fixed === undefined ? w : { ...w, word: fixed };
  })
  .filter((w) => w.word.length > 0);

export const MUTILASI_MAHASISWA_UMY_SLEMAN_VIRAL_CASE_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const T = MUTILASI_MAHASISWA_UMY_SLEMAN_VIRAL_CASE_TOTAL_FRAMES;

const ASSETS = {
  news1: "videos/mutilasi-mahasiswa-umy-sleman-viral-case/assets/news-clipping-1.png",
  news2: "videos/mutilasi-mahasiswa-umy-sleman-viral-case/assets/news-clipping-2.png",
} as const;

// Cumulative frame starts per whisper line (frame 1 = VO start)
const LINE_FRAMES = WHISPER_LINES.map((l) => Math.round(l.dur * 30));
const STARTS: number[] = [];
let cur = 1;
LINE_FRAMES.forEach((d) => {
  STARTS.push(cur);
  cur += d;
});

type BeatMode = "normal" | "zoom_in" | "zoom_out";
type BeatSpec = {
  id: string;
  start: number;
  end: number;
  x: number;
  y: number;
  mode: BeatMode;
};

// Split lines > 210f (lines 9, 15, 17, 18) into two beats so every scene <= 7s.
// Unique (x, y) cells; max 2 consecutive camera drags in the same direction.
const splitLine = (idx: number) => {
  const s = STARTS[idx];
  const d = LINE_FRAMES[idx];
  const half = Math.floor(d / 2);
  return [
    { start: s, end: s + half },
    { start: s + half, end: s + d },
  ] as const;
};

const [L09A, L09B] = splitLine(8);
const [L15A, L15B] = splitLine(14);
const [L17A, L17B] = splitLine(16);
const [L18A, L18B] = splitLine(17);

const BEATS: BeatSpec[] = [
  { id: "beat-01-hook", start: STARTS[0], end: STARTS[0] + LINE_FRAMES[0], x: 0, y: 0, mode: "normal" },
  { id: "beat-02-teaser", start: STARTS[1], end: STARTS[1] + LINE_FRAMES[1], x: 1080, y: 0, mode: "zoom_in" },
  { id: "beat-03-turi", start: STARTS[2], end: STARTS[2] + LINE_FRAMES[2], x: 1080, y: 1920, mode: "normal" },
  { id: "beat-04-redho", start: STARTS[3], end: STARTS[3] + LINE_FRAMES[3], x: 2160, y: 1920, mode: "normal" },
  { id: "beat-05-rumor", start: STARTS[4], end: STARTS[4] + LINE_FRAMES[4], x: 2160, y: 3840, mode: "zoom_in" },
  { id: "beat-06-polda", start: STARTS[5], end: STARTS[5] + LINE_FRAMES[5], x: 1080, y: 3840, mode: "normal" },
  { id: "beat-07-pelaku", start: STARTS[6], end: STARTS[6] + LINE_FRAMES[6], x: 0, y: 3840, mode: "zoom_out" },
  { id: "beat-08-medsos", start: STARTS[7], end: STARTS[7] + LINE_FRAMES[7], x: 0, y: 5760, mode: "normal" },
  { id: "beat-09a-tanggal", start: L09A.start, end: L09A.end, x: 1080, y: 5760, mode: "zoom_in" },
  { id: "beat-09b-tkp", start: L09B.start, end: L09B.end, x: 2160, y: 5760, mode: "normal" },
  { id: "beat-10-kekerasan", start: STARTS[9], end: STARTS[9] + LINE_FRAMES[9], x: 2160, y: 7680, mode: "normal" },
  { id: "beat-11-fatal", start: STARTS[10], end: STARTS[10] + LINE_FRAMES[10], x: 3240, y: 7680, mode: "zoom_in" },
  { id: "beat-12-panik", start: STARTS[11], end: STARTS[11] + LINE_FRAMES[11], x: 3240, y: 5760, mode: "normal" },
  { id: "beat-13-mutilasi", start: STARTS[12], end: STARTS[12] + LINE_FRAMES[12], x: 3240, y: 3840, mode: "zoom_out" },
  { id: "beat-14-forensik", start: STARTS[13], end: STARTS[13] + LINE_FRAMES[13], x: 4320, y: 3840, mode: "normal" },
  { id: "beat-15a-bogor", start: L15A.start, end: L15A.end, x: 4320, y: 5760, mode: "zoom_in" },
  { id: "beat-15b-barbuk", start: L15B.start, end: L15B.end, x: 4320, y: 7680, mode: "normal" },
  { id: "beat-16-sidang", start: STARTS[15], end: STARTS[15] + LINE_FRAMES[15], x: 5400, y: 7680, mode: "normal" },
  { id: "beat-17a-cnn", start: L17A.start, end: L17A.end, x: 5400, y: 9600, mode: "normal" },
  { id: "beat-17b-vonis-mati", start: L17B.start, end: L17B.end, x: 4320, y: 9600, mode: "zoom_in" },
  { id: "beat-18a-kompas", start: L18A.start, end: L18A.end, x: 3240, y: 9600, mode: "normal" },
  { id: "beat-18b-banding", start: L18B.start, end: L18B.end, x: 3240, y: 11520, mode: "normal" },
  { id: "beat-19-kasasi", start: STARTS[18], end: STARTS[18] + LINE_FRAMES[18], x: 2160, y: 11520, mode: "zoom_in" },
  { id: "beat-20-final", start: STARTS[19], end: STARTS[19] + LINE_FRAMES[19], x: 2160, y: 13440, mode: "zoom_out" },
  { id: "beat-21-penutup", start: STARTS[20], end: T, x: 1080, y: 13440, mode: "normal" },
];

// Build camera keyframes directly from BEATS (whip drags + 36f zoom-in/out + reading holds)
const CAMERA_KEYFRAMES: CameraKeyframe[] = (() => {
  const kf: CameraKeyframe[] = [];
  BEATS.forEach((b, i) => {
    const enter = i === 0 ? 1 : b.start;
    const holdEnd = i === BEATS.length - 1 ? T : Math.max(enter + 12, b.end - 10);
    if (b.mode === "zoom_in") {
      const zy = b.y - 110;
      kf.push({ frame: enter, x: b.x, y: zy, zoom: 1.0, ease: "whip" });
      kf.push({ frame: Math.min(holdEnd, enter + 36), x: b.x, y: zy, zoom: 2.1, ease: "whip" });
      kf.push({ frame: holdEnd, x: b.x, y: zy, zoom: 2.12, ease: "smooth" });
    } else if (b.mode === "zoom_out") {
      kf.push({ frame: enter, x: b.x, y: b.y - 90, zoom: 1.64, ease: "whip" });
      kf.push({ frame: Math.min(holdEnd, enter + 38), x: b.x, y: b.y, zoom: 1.0, ease: "whip" });
      kf.push({ frame: holdEnd, x: b.x, y: b.y, zoom: 1.02, ease: "smooth" });
    } else {
      kf.push({ frame: enter, x: b.x, y: b.y, zoom: 1.0, ease: i === 0 ? "smooth" : "whip" });
      kf.push({ frame: holdEnd, x: b.x, y: b.y, zoom: 1.04, ease: "smooth" });
    }
  });
  return kf;
})();

const SFX_FILES = [
  "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav",
  "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav",
  "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav",
  "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav",
] as const;

const SFX_CUES: SfxCue[] = [0, 1, 3, 5, 6, 8, 10, 13, 15, 18, 20, 22, 23].map(
  (beatIdx, n) => ({
    src: SFX_FILES[n % SFX_FILES.length],
    atSec: Number((BEATS[beatIdx].start / 30).toFixed(2)),
    volume: 0.35,
  }),
);

const BeatLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "relative",
      width: 1080,
      height: 1920,
      padding: "110px 68px 390px 68px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: 32,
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

const STAMPS = ["ARSIP", "VIRAL", "FAKTA", "KASUS", "DATA", "BUKTI"] as const;

const wrapBeat = (idx: number, content: React.ReactNode) => {
  const b = BEATS[idx];
  const from = idx === 0 ? 1 : Math.max(1, b.start - 28);
  const to = Math.min(T, b.end + 26);
  const chapterTag = idx < 8 ? "01 / 03" : idx < 17 ? "02 / 03" : "03 / 03";
  return (
    <DotGridBeat key={b.id} x={b.x} y={b.y}>
      <Sequence from={from} durationInFrames={Math.max(1, to - from)} layout="none">
        <div style={{ position: "relative", width: 1080, height: 1920 }}>
          <EditorialAccessories
            caseCode="KASUS // SLEMAN UMY 2023"
            chapterTag={chapterTag}
            stampText={STAMPS[idx % STAMPS.length]}
            showAguudStamp={idx === 23}
            seed={idx + 11}
          />
          {content}
        </div>
      </Sequence>
    </DotGridBeat>
  );
};

const ThumbnailCard: React.FC = () => (
  <DotGridStage cameraMove="hold_breathe" enableMotionBlur={false}>
    <Freeze frame={40}>
      <EditorialAccessories
        caseCode="KASUS // SLEMAN UMY 2023"
        chapterTag="ARSIP"
        stampText="VIRAL"
        seed={99}
      />
      <BeatLayout>
        <InkLabelStrip text="KASUS VIRAL · SLEMAN 2023" delayFrames={0} fontSize={32} />
        <div style={{ position: "relative", width: "100%" }}>
          <HighlighterSweep width="100%" height={220} delayFrames={0}>
            <div
              style={{
                padding: "16px 22px",
                fontFamily: MERRIWEATHER,
                fontWeight: 900,
                fontSize: 72,
                lineHeight: 1.08,
                color: DOT_GRID_PALETTE.inkBlack,
              }}
            >
              TEMAN KOS PELAKUNYA?
            </div>
          </HighlighterSweep>
          <RedMarkerStroke
            variant="underline"
            width={620}
            height={44}
            delayFrames={0}
            style={{ position: "absolute", left: 20, bottom: -18 }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "row", gap: 40, alignItems: "flex-end", marginTop: 12 }}>
          <SilhouetteCutout nameLabel="KORBAN" fillColor="#1C1B19" rimStyle="white" width={210} rotationDeg={-3} delayFrames={0} />
          <SilhouetteCutout nameLabel="PELAKU?" fillColor="#C81D25" rimStyle="white" width={210} rotationDeg={3} delayFrames={0} />
        </div>
        <EditorialStatCard
          label="MAHASISWA UMY"
          stat="SLEMAN"
          context="Fakta penyelidikan Polda DIY & putusan pengadilan"
          delayFrames={0}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    </Freeze>
  </DotGridStage>
);

const WorldContent: React.FC = () => (
  <>
    {/* Beat 1: Hook */}
    {wrapBeat(0, (
      <BeatLayout>
        <InkLabelStrip text="KASUS VIRAL · YOGYAKARTA" delayFrames={2} fontSize={32} />
        <div style={{ position: "relative", width: "100%" }}>
          <HighlighterSweep width="100%" height={240} delayFrames={4} durationFrames={16}>
            <div style={{ padding: "18px 22px" }}>
              <FoldedTextReveal
                text={"MAHASISWA UMY\nDIMUTILASI"}
                mode="line"
                delayFrames={6}
                staggerFrames={4}
                style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 74, lineHeight: 1.08, color: DOT_GRID_PALETTE.inkBlack }}
              />
            </div>
          </HighlighterSweep>
          <RedMarkerStroke variant="underline" width={680} height={46} delayFrames={16} style={{ position: "absolute", left: 24, bottom: -20 }} />
        </div>
        <EditorialStatCard
          label="PERTANYAAN PUBLIK"
          stat="TEMAN KOS?"
          context="Benarkah pelaku orang terdekat di kos korban?"
          delayFrames={10}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}

    {/* Beat 2: Teaser (zoom_in) */}
    {wrapBeat(1, (
      <BeatLayout>
        <DashedGuidePath variant="horizontal" width={920} height={18} delayFrames={2} style={{ position: "absolute", top: 230, left: 80 }} />
        <ZoomTarget>
          <InkLabelStrip text="FAKTA SEBENARNYA" delayFrames={2} fontSize={34} />
          <EditorialStatCard
            label="TERUNGKAP"
            stat="LEBIH GELAP"
            context="Jauh melampaui dugaan awal publik"
            delayFrames={6}
            style={{ width: 880 }}
          />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 3: Juli 2023 Turi Sleman */}
    {wrapBeat(2, (
      <BeatLayout>
        <InkLabelStrip text="JULI 2023 · TURI, SLEMAN" delayFrames={2} fontSize={32} />
        <FoldedTextReveal
          text="2023"
          delayFrames={4}
          style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 120, lineHeight: 1, color: DOT_GRID_PALETTE.inkBlack }}
        />
        <EditorialQuoteCard
          quote="Warga sekitar jembatan di Turi, Sleman digegerkan penemuan potongan tubuh manusia."
          attribution="Arsip Berita · Juli 2023"
          delayFrames={8}
          style={{ width: "100%" }}
        />
        <RedMarkerStroke variant="squiggle" width={640} height={54} delayFrames={14} />
      </BeatLayout>
    ))}

    {/* Beat 4: Korban Redho */}
    {wrapBeat(3, (
      <BeatLayout>
        <InkLabelStrip text="LAPORAN ORANG HILANG" delayFrames={2} fontSize={32} />
        <FoldedPaperReveal delayFrames={4} durationFrames={48} rotationDeg={-1.5}>
          <div style={{ backgroundColor: DOT_GRID_PALETTE.paperFoldFront, padding: "26px 56px", border: "3px solid #141413" }}>
            <SilhouetteCutout nameLabel="REDHO TRI AGUSTIAN" fillColor="#1C1B19" rimStyle="white" width={220} rotationDeg={-1} delayFrames={6} />
          </div>
        </FoldedPaperReveal>
        <EditorialStatCard
          label="MAHASISWA UMY"
          stat="20 TAHUN"
          context="Dilaporkan hilang oleh keluarga sejak 13 Juli 2023"
          delayFrames={8}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}

    {/* Beat 5: Rumor beredar (zoom_in) */}
    {wrapBeat(4, (
      <BeatLayout>
        <ZoomTarget>
          <InkLabelStrip text="SPEKULASI AWAL" delayFrames={2} fontSize={34} />
          <EditorialStatCard
            label="RUMOR BEREDAR"
            stat="ORANG DEKAT?"
            context="Sempat diduga dilakukan teman sekos korban"
            delayFrames={6}
            style={{ width: 880 }}
          />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 6: Penyelidikan Polda DIY */}
    {wrapBeat(5, (
      <BeatLayout>
        <InkLabelStrip text="PENYELIDIKAN RESMI" delayFrames={2} fontSize={32} />
        <HighlighterSweep width="100%" height={132} delayFrames={4}>
          <div style={{ padding: "14px 22px" }}>
            <FoldedTextReveal
              text="POLDA DIY BUKA FAKTA"
              delayFrames={6}
              style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 56, color: DOT_GRID_PALETTE.inkBlack }}
            />
          </div>
        </HighlighterSweep>
        <EditorialQuoteCard
          quote="Hasil penyidikan mengungkap fakta yang jauh berbeda dari kabar yang beredar."
          attribution="Polda DIY · Juli 2023"
          delayFrames={8}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}

    {/* Beat 7: Twist Pelaku (zoom_out) */}
    {wrapBeat(6, (
      <BeatLayout>
        <SplitCompareBoard
          left={{
            kicker: "DUGAAN AWAL",
            title: "TEMAN KOS",
            rows: [{ year: "RUMOR", detail: "Orang dekat di kos korban", highlighted: false }],
            bottomLabel: "STATUS",
            bottomValue: "KELIRU",
          }}
          right={{
            kicker: "FAKTA POLDA DIY",
            title: "KENALAN MEDSOS",
            rows: [{ year: "PELAKU", detail: "Waliyin (29) & Ridduan (38)", highlighted: true }],
            bottomLabel: "STATUS",
            bottomValue: "TERBUKTI",
          }}
          delayFrames={4}
        />
        <FoldedPaperReveal delayFrames={6} durationFrames={48} rotationDeg={1}>
          <div style={{ backgroundColor: DOT_GRID_PALETTE.paperFoldFront, padding: "20px 44px", border: "3px solid #141413", display: "flex", gap: 48 }}>
            <SilhouetteCutout nameLabel="WALIYIN" fillColor="#1C1B19" rimStyle="crimson" width={175} rotationDeg={-2} delayFrames={8} />
            <SilhouetteCutout nameLabel="RIDDUAN" fillColor="#1C1B19" rimStyle="crimson" width={175} rotationDeg={2} delayFrames={10} />
          </div>
        </FoldedPaperReveal>
      </BeatLayout>
    ))}

    {/* Beat 8: Grup Media Sosial */}
    {wrapBeat(7, (
      <BeatLayout>
        <InkLabelStrip text="AWAL PERTEMUAN" delayFrames={2} fontSize={32} />
        <FoldedTextReveal
          text="Grup Media Sosial"
          delayFrames={4}
          style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 64, color: DOT_GRID_PALETTE.inkBlack }}
        />
        <FactStackCard
          rows={[
            { headline: "Grup Media Sosial", sublabel: "Awal perkenalan korban & kedua pelaku" },
            { headline: "Waliyin & Ridduan", sublabel: "Bukan teman sekos korban" },
            { headline: "Sepakat Bertemu", sublabel: "Janji temu langsung di Sleman" },
          ]}
          delayFrames={8}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}

    {/* Beat 9a: Tanggal 11 Juli 2023 (zoom_in) */}
    {wrapBeat(8, (
      <BeatLayout>
        <ZoomTarget>
          <InkLabelStrip text="MALAM KEJADIAN" delayFrames={2} fontSize={34} />
          <EditorialStatCard
            label="SELASA MALAM"
            stat="11 JULI 2023"
            context="Malam pertemuan di wilayah Sleman"
            delayFrames={6}
            style={{ width: 880 }}
          />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 9b: TKP Kos Waliyin */}
    {wrapBeat(9, (
      <BeatLayout>
        <InkLabelStrip text="LOKASI TKP" delayFrames={2} fontSize={32} />
        <HighlighterSweep width="100%" height={140} delayFrames={4}>
          <div style={{ padding: "14px 22px" }}>
            <FoldedTextReveal
              text="TRIHARJO, SLEMAN"
              delayFrames={6}
              style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 62, color: DOT_GRID_PALETTE.inkBlack }}
            />
          </div>
        </HighlighterSweep>
        <EditorialStatCard
          label="KAMAR KOS"
          stat="MILIK WALIYIN"
          context="Korban datang memenuhi janji pertemuan"
          delayFrames={8}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}

    {/* Beat 10: Aktivitas Tidak Wajar */}
    {wrapBeat(10, (
      <BeatLayout>
        <InkLabelStrip text="KETERANGAN POLDA DIY" delayFrames={2} fontSize={32} />
        <EditorialQuoteCard
          quote="Di kamar kos itu terjadi aktivitas tidak wajar disertai kekerasan berlebihan."
          attribution="Polda DIY · 2023"
          delayFrames={6}
          style={{ width: "100%" }}
        />
        <RedMarkerStroke variant="underline" width={680} height={44} delayFrames={14} />
      </BeatLayout>
    ))}

    {/* Beat 11: Berujung Fatal (zoom_in) */}
    {wrapBeat(11, (
      <BeatLayout>
        <ZoomTarget>
          <InkLabelStrip text="AKIBAT KEKERASAN" delayFrames={2} fontSize={34} />
          <EditorialStatCard
            label="KORBAN"
            stat="TEWAS DI TKP"
            context="Redho meninggal dunia di dalam kamar kos"
            delayFrames={6}
            style={{ width: 880 }}
          />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 12: Panik Hilangkan Jejak */}
    {wrapBeat(12, (
      <BeatLayout>
        <InkLabelStrip text="UPAYA MENUTUPI JEJAK" delayFrames={2} fontSize={32} />
        <div style={{ position: "relative", width: "100%" }}>
          <HighlighterSweep width="100%" height={136} delayFrames={4}>
            <div style={{ padding: "14px 22px" }}>
              <FoldedTextReveal
                text="PANIK SETELAH TEWAS"
                delayFrames={6}
                style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 56, color: DOT_GRID_PALETTE.inkBlack }}
              />
            </div>
          </HighlighterSweep>
        </div>
        <EditorialStatCard
          label="TINDAKAN PELAKU"
          stat="HILANGKAN JEJAK"
          context="Waliyin & Ridduan berupaya menghapus bukti"
          delayFrames={8}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}

    {/* Beat 13: Mutilasi & Dibuang Terpisah (zoom_out) */}
    {wrapBeat(13, (
      <BeatLayout>
        <InkLabelStrip text="REKONSTRUKSI KASUS" delayFrames={2} fontSize={32} />
        <FactStackCard
          rows={[
            { headline: "Triharjo, Sleman", sublabel: "Kamar kos pelaku — lokasi mutilasi" },
            { headline: "Kawasan Turi", sublabel: "Titik pembuangan potongan tubuh" },
            { headline: "Kawasan Tempel", sublabel: "Titik pembuangan terpisah lainnya" },
          ]}
          delayFrames={6}
          style={{ width: "100%" }}
        />
        <DashedGuidePath variant="arc" width={720} height={180} delayFrames={10} />
      </BeatLayout>
    ))}

    {/* Beat 14: Jejak Digital Forensik */}
    {wrapBeat(14, (
      <BeatLayout>
        <InkLabelStrip text="PENGUNGKAPAN POLISI" delayFrames={2} fontSize={32} />
        <FoldedTextReveal
          text="Jejak Digital Forensik"
          delayFrames={4}
          style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 60, color: DOT_GRID_PALETTE.inkBlack }}
        />
        <EditorialStatCard
          label="PELARIAN PELAKU"
          stat="BOGOR, JABAR"
          context="Polisi melacak pergerakan hingga Jawa Barat"
          delayFrames={8}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}

    {/* Beat 15a: Ditangkap 15 Juli 2023 (zoom_in) */}
    {wrapBeat(15, (
      <BeatLayout>
        <ZoomTarget>
          <InkLabelStrip text="PENANGKAPAN" delayFrames={2} fontSize={34} />
          <EditorialStatCard
            label="SABTU"
            stat="15 JULI 2023"
            context="Waliyin & Ridduan diringkus di Bogor"
            delayFrames={6}
            style={{ width: 880 }}
          />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 15b: Barang Bukti */}
    {wrapBeat(16, (
      <BeatLayout>
        <InkLabelStrip text="BARANG BUKTI DISITA" delayFrames={2} fontSize={32} />
        <FactStackCard
          rows={[
            { headline: "Pisau & Panci Besar", sublabel: "Alat yang disita penyidik Polda DIY" },
            { headline: "Tali & Barang TKP", sublabel: "Diamankan dari lokasi kejadian" },
            { headline: "Sepeda Motor", sublabel: "Kendaraan yang digunakan pelaku" },
          ]}
          delayFrames={6}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}

    {/* Beat 16: Drama Persidangan */}
    {wrapBeat(17, (
      <BeatLayout>
        <InkLabelStrip text="PROSES HUKUM · 2024" delayFrames={2} fontSize={32} />
        <HighlighterSweep width="100%" height={200} delayFrames={4}>
          <div style={{ padding: "16px 22px" }}>
            <FoldedTextReveal
              text={"DRAMA HUKUM\nDI PENGADILAN"}
              mode="line"
              delayFrames={6}
              staggerFrames={4}
              style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 66, lineHeight: 1.08, color: DOT_GRID_PALETTE.inkBlack }}
            />
          </div>
        </HighlighterSweep>
        <RedMarkerStroke variant="circle" width={420} height={140} delayFrames={12} />
      </BeatLayout>
    ))}

    {/* Beat 17a: News Clipping 1 (CNN Indonesia - Vonis Mati) */}
    {wrapBeat(18, (
      <BeatLayout>
        <InkLabelStrip text="29 FEBRUARI 2024 · PN SLEMAN" delayFrames={2} fontSize={32} />
        <FoldedPaperReveal delayFrames={4} durationFrames={48} rotationDeg={-1.2} style={{ width: 920 }}>
          <NewsClipping
            imageSrc={ASSETS.news1}
            sourceCredit="CNN INDONESIA · 2024"
            stampText="VONIS MATI"
            rotationDeg={0}
            delayFrames={0}
          />
        </FoldedPaperReveal>
      </BeatLayout>
    ))}

    {/* Beat 17b: Vonis Mati PN Sleman (zoom_in) */}
    {wrapBeat(19, (
      <BeatLayout>
        <ZoomTarget>
          <InkLabelStrip text="PUTUSAN PN SLEMAN" delayFrames={2} fontSize={34} />
          <EditorialStatCard
            label="PASAL 340 KUHP"
            stat="HUKUMAN MATI"
            context="Pembunuhan berencana disertai mutilasi"
            delayFrames={6}
            style={{ width: 880 }}
          />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 18a: News Clipping 2 (Kompas - Banding Dikabulkan) */}
    {wrapBeat(20, (
      <BeatLayout>
        <InkLabelStrip text="19 APRIL 2024 · PT YOGYAKARTA" delayFrames={2} fontSize={32} />
        <FoldedPaperReveal delayFrames={4} durationFrames={48} rotationDeg={1.2} style={{ width: 920 }}>
          <NewsClipping
            imageSrc={ASSETS.news2}
            sourceCredit="KOMPAS.COM · 2024"
            stampText="BANDING"
            rotationDeg={0}
            delayFrames={0}
          />
        </FoldedPaperReveal>
      </BeatLayout>
    ))}

    {/* Beat 18b: PT Yogyakarta Seumur Hidup */}
    {wrapBeat(21, (
      <BeatLayout>
        <InkLabelStrip text="PUTUSAN BANDING" delayFrames={2} fontSize={32} />
        <HighlighterSweep width="100%" height={140} delayFrames={4}>
          <div style={{ padding: "14px 22px" }}>
            <FoldedTextReveal
              text="BANDING DIKABULKAN"
              delayFrames={6}
              style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 58, color: DOT_GRID_PALETTE.inkBlack }}
            />
          </div>
        </HighlighterSweep>
        <EditorialStatCard
          label="PT YOGYAKARTA"
          stat="SEUMUR HIDUP"
          context="Vonis hukuman mati diubah menjadi penjara seumur hidup"
          delayFrames={8}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}

    {/* Beat 19: Kasasi MA Ditolak (zoom_in) */}
    {wrapBeat(22, (
      <BeatLayout>
        <ZoomTarget>
          <InkLabelStrip text="OKTOBER 2024 · MAHKAMAH AGUNG" delayFrames={2} fontSize={34} />
          <EditorialStatCard
            label="KASASI JAKSA"
            stat="DITOLAK MA"
            context="Putusan penjara seumur hidup berkekuatan hukum tetap"
            delayFrames={6}
            style={{ width: 880 }}
          />
        </ZoomTarget>
      </BeatLayout>
    ))}

    {/* Beat 20: Hasil Final (zoom_out + single blue @aguud stamp) */}
    {wrapBeat(23, (
      <BeatLayout>
        <InkLabelStrip text="PUTUSAN FINAL INKRACHT" delayFrames={2} fontSize={32} />
        <SplitCompareBoard
          left={{
            kicker: "PN SLEMAN · FEB 2024",
            title: "MATI",
            rows: [{ year: "TINGKAT 1", detail: "Vonis hukuman mati", highlighted: false }],
            bottomLabel: "STATUS",
            bottomValue: "DIANULIR",
          }}
          right={{
            kicker: "PT DIY & MA · OKT 2024",
            title: "SEUMUR HIDUP",
            rows: [{ year: "INKRACHT", detail: "Kasasi jaksa ditolak MA", highlighted: true }],
            bottomLabel: "STATUS",
            bottomValue: "FINAL",
          }}
          delayFrames={4}
        />
      </BeatLayout>
    ))}

    {/* Beat 21: Penutup */}
    {wrapBeat(24, (
      <BeatLayout>
        <InkLabelStrip text="PENGINGAT KERAS" delayFrames={2} fontSize={32} />
        <HighlighterSweep width="100%" height={206} delayFrames={4}>
          <div style={{ padding: "16px 22px" }}>
            <FoldedTextReveal
              text={"WASPADA KENALAN\nDARI INTERNET"}
              mode="line"
              delayFrames={6}
              staggerFrames={4}
              style={{ fontFamily: MERRIWEATHER, fontWeight: 900, fontSize: 64, lineHeight: 1.1, color: DOT_GRID_PALETTE.inkBlack }}
            />
          </div>
        </HighlighterSweep>
        <EditorialQuoteCard
          quote="Pertemuan dengan orang asing dari media sosial bisa menyimpan bahaya fatal."
          attribution="Sumber: CNN Indonesia · Kompas · Detik · Polda DIY"
          delayFrames={8}
          style={{ width: "100%" }}
        />
      </BeatLayout>
    ))}
  </>
);

const SCENES: VideoSceneSpec[] = BEATS.map((b) => ({
  id: b.id,
  durationInFrames: b.end - b.start,
  render: () => null,
}));

export const MutilasiMahasiswaUmySlemanViralCase: React.FC = () => (
  <VideoShell
    thumbnail={<ThumbnailCard />}
    scenes={SCENES}
    words={WORDS}
    voiceoverSrc="videos/mutilasi-mahasiswa-umy-sleman-viral-case/audio/audio_concat.wav"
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
