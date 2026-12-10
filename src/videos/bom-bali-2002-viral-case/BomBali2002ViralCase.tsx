import React from "react";
import { Freeze, Sequence } from "remotion";
import rawWhisper from "../../../public/videos/bom-bali-2002-viral-case/audio/vo/raw_whisper.json";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  COURIER_PRIME,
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
  NewsClipping,
  RedMarkerStroke,
  SilhouetteCutout,
  SplitCompareBoard,
} from "../../kits/viral-case";

const WHISPER_LINES = rawWhisper as RawWhisperLine[];

const fixCaptionWord = (word: string): string =>
  word
    .replace(/kutabali/gi, "Kuta Bali")
    .replace(/Sariklap/gi, "Sari Club")
    .replace(/serpahan|serpian/gi, "serpihan")
    .replace(/ujikir/gi, "uji KIR")
    .replace(/^Amin,?$/i, "Pada")
    .replace(/^Leman,?$/i, "5")
    .replace(/^Binur$/i, "bin")
    .replace(/^Hashim,?$/i, "Nurhasyim,")
    .replace(/Islamia\b/gi, "Islamiyah")
    .replace(/Muklas/gi, "Mukhlas")
    .replace(/Gufron/gi, "Ghufron")
    .replace(/\bbomb\b/gi, "bom")
    .replace(/\bdoktor\b/gi, "Dr.")
    .replace(/Topp/gi, "Top")
    .replace(/fonis/gi, "vonis")
    .replace(/kakakanya/gi, "kakak-kakaknya")
    .replace(/terpidara/gi, "terpidana")
    .replace(/meruntukan/gi, "meruntuhkan")
    .replace(/terror/gi, "teror");

const WORDS = parseWhisperLines(WHISPER_LINES).map((w) => ({
  ...w,
  word: fixCaptionWord(w.word),
}));

export const BOM_BALI_2002_VIRAL_CASE_TOTAL_FRAMES =
  totalFramesFromWhisper(WHISPER_LINES);

const T = BOM_BALI_2002_VIRAL_CASE_TOTAL_FRAMES;

const ASSETS = {
  newsKompas: "videos/bom-bali-2002-viral-case/assets/news-clipping-1.png",
  newsAntara: "videos/bom-bali-2002-viral-case/assets/news-clipping-2.png",
} as const;

const SFX_CUES: SfxCue[] = [
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 0.15, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 4.64, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 10.24, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 21.6, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 26.24, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 38.24, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav", atSec: 43.36, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 48.8, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 54.56, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/whoosh-open.wav", atSec: 65.28, volume: 0.34 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/alert-pop.wav", atSec: 74.88, volume: 0.36 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/clock-tick.wav", atSec: 91.68, volume: 0.35 },
  { src: "videos/sabun-minyak-explainer/audio/sfx/lock-chime.wav", atSec: 103.36, volume: 0.36 },
];

type BeatRange = {
  id: string;
  start: number;
  end: number;
  x: number;
  y: number;
  zoomMode?: "in" | "out";
};

const W = 1080;
const H = 1920;

/**
 * 33 beats (every beat <= 149 frames / <= 4.97 s), each on a unique (x, y) cell.
 * Camera drag path switches direction every 1-2 beats (never > 2 consecutive same-direction drags).
 */
const BEATS: BeatRange[] = [
  { id: "b01-hook-kuta", start: 1, end: 140, x: 0 * W, y: 0 * H },
  { id: "b02-tiga-bom", start: 140, end: 224, x: 1 * W, y: 0 * H },
  { id: "b03-konsulat-as", start: 224, end: 308, x: 1 * W, y: 1 * H, zoomMode: "in" },
  { id: "b04-202-tewas", start: 308, end: 390, x: 2 * W, y: 1 * H },
  { id: "b05-korban-negara", start: 390, end: 471, x: 3 * W, y: 2 * H, zoomMode: "out" },
  { id: "b06-200-luka", start: 471, end: 560, x: 2 * W, y: 2 * H },
  { id: "b07-teror-terbesar", start: 560, end: 649, x: 2 * W, y: 3 * H },
  { id: "b08-jejak-dikikir", start: 649, end: 788, x: 1 * W, y: 3 * H, zoomMode: "in" },
  { id: "b09-pelat-kir", start: 788, end: 886, x: 0 * W, y: 2 * H },
  { id: "b10-mitsubishi-l300", start: 886, end: 985, x: 0 * W, y: 3 * H, zoomMode: "out" },
  { id: "b11-lacak-polri", start: 985, end: 1066, x: 0 * W, y: 4 * H },
  { id: "b12-tenggulun", start: 1066, end: 1148, x: 1 * W, y: 4 * H, zoomMode: "in" },
  { id: "b13-5-nov-2002", start: 1148, end: 1225, x: 2 * W, y: 5 * H },
  { id: "b14-amrozi-tangkap", start: 1225, end: 1302, x: 3 * W, y: 5 * H },
  { id: "b15-sendirian-tanya", start: 1302, end: 1383, x: 3 * W, y: 4 * H, zoomMode: "in" },
  { id: "b16-tunggal-vs-jaringan", start: 1383, end: 1465, x: 4 * W, y: 4 * H, zoomMode: "out" },
  { id: "b17-jemaah-islamiyah", start: 1465, end: 1551, x: 4 * W, y: 5 * H },
  { id: "b18-sel-asean", start: 1551, end: 1638, x: 5 * W, y: 6 * H },
  { id: "b19-tiga-saudara", start: 1638, end: 1729, x: 4 * W, y: 6 * H },
  { id: "b20-peran-keluarga", start: 1729, end: 1820, x: 3 * W, y: 6 * H, zoomMode: "in" },
  { id: "b21-mukhlas", start: 1820, end: 1959, x: 3 * W, y: 7 * H },
  { id: "b22-imam-samudra", start: 1959, end: 2108, x: 2 * W, y: 7 * H },
  { id: "b23-azahari-noordin", start: 2108, end: 2247, x: 1 * W, y: 6 * H, zoomMode: "out" },
  { id: "b24-arsip-antara", start: 2247, end: 2348, x: 1 * W, y: 7 * H },
  { id: "b25-vonis-mati", start: 2348, end: 2449, x: 0 * W, y: 7 * H, zoomMode: "in" },
  { id: "b26-ali-imron", start: 2449, end: 2528, x: 0 * W, y: 8 * H },
  { id: "b27-banding-vonis", start: 2528, end: 2607, x: 1 * W, y: 8 * H, zoomMode: "out" },
  { id: "b28-pk-ditolak", start: 2607, end: 2751, x: 2 * W, y: 9 * H },
  { id: "b29-eksekusi-2008", start: 2751, end: 2833, x: 3 * W, y: 9 * H, zoomMode: "in" },
  { id: "b30-antara-akhir", start: 2833, end: 2915, x: 3 * W, y: 8 * H },
  { id: "b31-densus-88", start: 2915, end: 3008, x: 4 * W, y: 8 * H },
  { id: "b32-uu-antiteror", start: 3008, end: 3112, x: 4 * W, y: 9 * H },
  { id: "b33-payoff-pelat", start: 3112, end: T, x: 5 * W, y: 9 * H },
];

const CAMERA_KEYFRAMES: CameraKeyframe[] = BEATS.flatMap((b, idx) => {
  const arrive = idx === 0 ? 1 : b.start + 9;
  const holdEnd = idx === BEATS.length - 1 ? T : Math.max(arrive + 12, b.end - 12);

  if (b.zoomMode === "in") {
    const zoomDone = Math.min(holdEnd - 6, arrive + 36);
    return [
      { frame: arrive, x: b.x, y: b.y - 120, zoom: 1.0, ease: "whip" },
      { frame: zoomDone, x: b.x, y: b.y - 120, zoom: 2.12, ease: "whip" },
      { frame: holdEnd, x: b.x, y: b.y - 120, zoom: 2.12, ease: "smooth" },
    ];
  }
  if (b.zoomMode === "out") {
    const zoomDone = Math.min(holdEnd - 6, arrive + 38);
    return [
      { frame: arrive, x: b.x, y: b.y - 110, zoom: 1.64, ease: "whip" },
      { frame: zoomDone, x: b.x, y: b.y, zoom: 1.0, ease: "whip" },
      { frame: holdEnd, x: b.x, y: b.y, zoom: 1.0, ease: "smooth" },
    ];
  }
  return [
    { frame: arrive, x: b.x, y: b.y, zoom: 1.0, ease: idx === 0 ? undefined : "whip" },
    { frame: holdEnd, x: b.x, y: b.y, zoom: 1.04, ease: "smooth" },
  ];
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

const FoldedNewsCard: React.FC<{
  imageSrc: string;
  sourceCredit: string;
  stampText?: string;
  delayFrames?: number;
  durationFrames?: number;
  rotationDeg?: number;
  width?: number;
}> = ({
  imageSrc,
  sourceCredit,
  stampText,
  delayFrames = 2,
  durationFrames = 78,
  rotationDeg = -1.2,
  width = 880,
}) => (
  <FoldedPaperReveal
    delayFrames={delayFrames}
    durationFrames={durationFrames}
    rotationDeg={rotationDeg}
    style={{ width }}
  >
    <NewsClipping
      imageSrc={imageSrc}
      sourceCredit={sourceCredit}
      stampText={stampText}
      delayFrames={0}
      rotationDeg={0}
      style={{ width: "100%" }}
    />
  </FoldedPaperReveal>
);

const SilhouetteSheet: React.FC<{
  items: Array<{ name: string; color?: string; rim?: "white" | "crimson"; rot?: number }>;
  caption: string;
  delayFrames?: number;
}> = ({ items, caption, delayFrames = 2 }) => (
  <FoldedPaperReveal delayFrames={delayFrames} durationFrames={78} style={{ width: 880 }}>
    <div
      style={{
        backgroundColor: DOT_GRID_PALETTE.paperFoldFront,
        border: "3px solid #141413",
        padding: "36px 28px 28px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 24,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: items.length === 1 ? 0 : items.length === 2 ? 54 : 24,
          width: "100%",
        }}
      >
        {items.map((item, i) => (
          <SilhouetteCutout
            key={item.name}
            nameLabel={item.name}
            fillColor={item.color ?? "#141413"}
            rimStyle={item.rim ?? "crimson"}
            width={items.length === 1 ? 260 : items.length === 2 ? 220 : 190}
            rotationDeg={item.rot ?? (i % 2 === 0 ? -2 : 2)}
            delayFrames={delayFrames + i * 4}
          />
        ))}
      </div>
      <div
        style={{
          width: "100%",
          backgroundColor: DOT_GRID_PALETTE.inkBlack,
          color: DOT_GRID_PALETTE.cardText,
          fontFamily: COURIER_PRIME,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: "0.05em",
          padding: "12px 18px",
          borderLeft: `6px solid ${DOT_GRID_PALETTE.markerRed}`,
          textAlign: "center",
        }}
      >
        {caption}
      </div>
    </div>
  </FoldedPaperReveal>
);

const HeadlineBlock: React.FC<{
  kicker: string;
  title: string;
  delayFrames?: number;
  highlight?: boolean;
  fontSize?: number;
}> = ({ kicker, title, delayFrames = 2, highlight = true, fontSize = 74 }) => (
  <div
    style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 14,
    }}
  >
    <InkLabelStrip text={kicker} delayFrames={delayFrames} fontSize={32} />
    {highlight ? (
      <HighlighterSweep width="100%" height={fontSize * 2.4} delayFrames={delayFrames + 4}>
        <div style={{ padding: "12px 20px" }}>
          <FoldedTextReveal
            text={title}
            mode="line"
            delayFrames={delayFrames + 6}
            staggerFrames={4}
            style={{
              fontFamily: MERRIWEATHER,
              fontWeight: 900,
              fontSize,
              lineHeight: 1.08,
              color: DOT_GRID_PALETTE.inkBlack,
            }}
          />
        </div>
      </HighlighterSweep>
    ) : (
      <FoldedTextReveal
        text={title}
        mode="line"
        delayFrames={delayFrames + 4}
        staggerFrames={4}
        style={{
          fontFamily: PLAYFAIR_DISPLAY,
          fontWeight: 900,
          fontSize,
          lineHeight: 1.06,
          color: DOT_GRID_PALETTE.inkBlack,
        }}
      />
    )}
  </div>
);

/** Dedicated Frame-0 Thumbnail (silent, crisp Dot-Grid Editorial cover). */
const ThumbnailCard: React.FC = () => (
  <DotGridStage cameraMove="hold_breathe" enableMotionBlur={false}>
    <Freeze frame={90}>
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
          <InkLabelStrip text="ARSIP KASUS · 12 OKT 2002" delayFrames={0} fontSize={32} />
          <HighlighterSweep width="100%" height={180} delayFrames={0}>
            <div
              style={{
                padding: "14px 20px",
                fontFamily: MERRIWEATHER,
                fontWeight: 900,
                fontSize: 72,
                lineHeight: 1.06,
                color: DOT_GRID_PALETTE.inkBlack,
              }}
            >
              {"BOM BALI 2002:\nJARINGAN AMROZI?"}
            </div>
          </HighlighterSweep>
        </div>

        <div style={{ position: "relative", width: 880 }}>
          <FoldedNewsCard
            imageSrc={ASSETS.newsKompas}
            sourceCredit="KOMPAS.COM · 2020"
            stampText="ARSIP"
            delayFrames={0}
            durationFrames={18}
            rotationDeg={-1.3}
            width={880}
          />
          <RedMarkerStroke
            variant="circle"
            width={340}
            height={160}
            delayFrames={0}
            style={{ position: "absolute", right: 14, top: 48 }}
          />
        </div>
      </BeatLayout>
    </Freeze>
  </DotGridStage>
);

const WorldContent: React.FC = () => {
  const wrapBeat = (idx: number, content: React.ReactNode) => {
    const b = BEATS[idx];
    const from = idx === 0 ? 1 : Math.max(1, b.start - 28);
    const to = Math.min(T, b.end + 26);
    const chapterTag = idx < 11 ? "01 / 03" : idx < 23 ? "02 / 03" : "03 / 03";
    const stamps = ["ARSIP", "VIRAL", "FAKTA", "KASUS", "DATA", "BUKTI"] as const;
    return (
      <DotGridBeat key={b.id} x={b.x} y={b.y}>
        <Sequence from={from} durationInFrames={Math.max(1, to - from)} layout="none">
          <div style={{ position: "relative", width: 1080, height: 1920 }}>
            <EditorialAccessories
              caseCode="KASUS // BOM BALI 2002"
              chapterTag={chapterTag}
              stampText={stamps[idx % stamps.length]}
              showAguudStamp={idx === 31}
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
      {/* Beat 1: Hook + Kompas News Clipping #1 */}
      {wrapBeat(
        0,
        <BeatLayout>
          <HeadlineBlock
            kicker="12 OKTOBER 2002 · 23:15 WITA"
            title={"KUTA BALI\nJADI NERAKA"}
            delayFrames={0}
            fontSize={76}
          />
          <FoldedNewsCard
            imageSrc={ASSETS.newsKompas}
            sourceCredit="KOMPAS.COM · 2020"
            stampText="ARSIP"
            delayFrames={2}
            rotationDeg={-1.4}
          />
        </BeatLayout>
      )}

      {/* Beat 2: 3 Titik Ledakan - Paddy's Pub & Sari Club */}
      {wrapBeat(
        1,
        <BeatLayout>
          <HeadlineBlock
            kicker="JALAN LEGIAN · KUTA"
            title={"3 BOM MELEDAK\nNYARIS BERSAMAAN"}
            delayFrames={2}
            fontSize={72}
          />
          <FactStackCard
            rows={[
              { headline: "1. PADDY'S PUB", sublabel: "Bom rompi meledak di dalam bar" },
              { headline: "2. SARI CLUB", sublabel: "Bom mobil L300 di depan diskotek" },
            ]}
            delayFrames={4}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 3 (ZOOM IN): Titik Ke-3 Konsulat AS */}
      {wrapBeat(
        2,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip text="TITIK LEDAKAN KE-3" delayFrames={2} fontSize={34} />
            <EditorialStatCard
              label="RENON · DENPASAR"
              stat="100 M"
              context="Ledakan ketiga menghantam area dekat Konsulat Jenderal Amerika Serikat"
              delta="3 TITIK TERKOORDINASI"
              delayFrames={4}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 4: 202 Korban Tewas */}
      {wrapBeat(
        3,
        <BeatLayout>
          <DashedGuidePath
            variant="horizontal"
            width={920}
            height={20}
            delayFrames={2}
            style={{ position: "absolute", top: 340, left: 80 }}
          />
          <div style={{ position: "relative", width: 880 }}>
            <EditorialStatCard
              label="KORBAN JIWA · BOM BALI I"
              stat="202 TEWAS"
              context="Dari lebih dari 20 negara — mayoritas wisatawan asing dan warga lokal"
              delta="SUMBER: KOMPAS & ANTARA"
              delayFrames={2}
              style={{ width: 880 }}
            />
            <RedMarkerStroke
              variant="circle"
              width={420}
              height={180}
              delayFrames={10}
              style={{ position: "absolute", left: 20, top: 80 }}
            />
          </div>
        </BeatLayout>
      )}

      {/* Beat 5 (ZOOM OUT): Breakdown Korban Australia vs Indonesia */}
      {wrapBeat(
        4,
        <BeatLayout>
          <HeadlineBlock
            kicker="DATA KORBAN TEWAS"
            title={"DUKA LINTAS\nBANGSA"}
            delayFrames={2}
            highlight={false}
            fontSize={74}
          />
          <SplitCompareBoard
            left={{
              kicker: "WARGA ASING",
              title: "88 Australia",
              rows: [{ year: "TOTAL WNA", detail: "164 turis asing tewas", highlighted: true }],
              bottomLabel: "PROPORSIONAL",
              bottomValue: "81% Korban",
            }}
            right={{
              kicker: "WARGA LOKAL",
              title: "38 Indonesia",
              rows: [{ year: "PEKERJA & WARGA", detail: "Korban di area Legian", highlighted: true }],
              bottomLabel: "TOTAL",
              bottomValue: "202 Jiwa",
            }}
            delayFrames={4}
          />
        </BeatLayout>
      )}

      {/* Beat 6: 200+ Luka Parah */}
      {wrapBeat(
        5,
        <BeatLayout>
          <EditorialStatCard
            label="KORBAN LUKA-LUKA"
            stat="200+ LUKA"
            context="Ratusan korban mengalami luka bakar berat dan trauma ledakan di Kuta"
            delta="SERANGAN TEROR TERBESAR DI RI"
            delayFrames={2}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 7: Serangan Teror Terbesar + Kompas Clipping (use 2/3) */}
      {wrapBeat(
        6,
        <BeatLayout>
          <InkLabelStrip text="SEJARAH KELAM INDONESIA" delayFrames={2} fontSize={32} />
          <FoldedNewsCard
            imageSrc={ASSETS.newsKompas}
            sourceCredit="KOMPAS.COM · ARSIP TRAGEDI"
            stampText="FAKTA"
            delayFrames={3}
            rotationDeg={1.2}
          />
        </BeatLayout>
      )}

      {/* Beat 8 (ZOOM IN): Nomor Rangka Dikikir */}
      {wrapBeat(
        7,
        <BeatLayout>
          <ZoomTarget>
            <HeadlineBlock
              kicker="UPAYA HAPUS JEJAK"
              title={"NOMOR RANGKA\nDIKIKIR PELAKU"}
              delayFrames={2}
              fontSize={72}
            />
            <EditorialQuoteCard
              quote="Nomor sasis dan mesin mobil pembawa bom sengaja dirusak agar identitas pemilik hilang."
              attribution="INVESTIGASI BOM BALI · 2002"
              delayFrames={6}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 9: Pelat Uji KIR Selamat */}
      {wrapBeat(
        8,
        <BeatLayout>
          <HeadlineBlock
            kicker="BUKTI FORENSIK KUNCI"
            title={"PELAT UJI KIR\nSELAMAT!"}
            delayFrames={2}
            fontSize={76}
          />
          <EditorialStatCard
            label="NOMOR RANGKA ASLI TERUNGKAP"
            stat="GB 011230"
            context="Satu serpihan kecil pelat uji KIR bertahan utuh dari puing ledakan Sari Club"
            delta="SUMBER: DETIK & LIPUTAN6"
            delayFrames={6}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 10 (ZOOM OUT): Mitsubishi L300 */}
      {wrapBeat(
        9,
        <BeatLayout>
          <HeadlineBlock
            kicker="KENDARAAN PEMBAWA BOM"
            title={"MITSUBISHI\nL-300"}
            delayFrames={2}
            highlight={false}
            fontSize={80}
          />
          <FactStackCard
            rows={[
              { headline: "JENIS KENDARAAN", sublabel: "Minibus/pick-up pengangkut bahan peledak" },
              { headline: "LOKASI PARKIR", sublabel: "Tepat di depan Diskotek Sari Club, Kuta" },
              { headline: "TITIK TERANG", sublabel: "Serpihan KIR membuka jejak pemilik terakhir" },
            ]}
            delayFrames={5}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 11: Lacak Forensik Polri */}
      {wrapBeat(
        10,
        <BeatLayout>
          <HeadlineBlock
            kicker="TIM INVESTIGASI POLRI"
            title={"PENELUSURAN\nMARATON"}
            delayFrames={2}
            fontSize={74}
          />
          <FactStackCard
            rows={[
              { headline: "RE-ETCHING KIMIA", sublabel: "Sempat muncul nomor samaran yang buntu" },
              { headline: "JEJAK PELAT KIR", sublabel: "Mengungkap rantai jual-beli mobil L-300" },
            ]}
            delayFrames={5}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 12 (ZOOM IN): Desa Tenggulun, Lamongan */}
      {wrapBeat(
        11,
        <BeatLayout>
          <ZoomTarget>
            <EditorialStatCard
              label="JEJAK PEMILIK TERAKHIR"
              stat="LAMONGAN"
              context="Desa Tenggulun, Jawa Timur — lokasi pelacakan pemilik Mitsubishi L-300"
              delta="24 HARI PASCA LEDAKAN"
              delayFrames={3}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 13: 5 November 2002 */}
      {wrapBeat(
        12,
        <BeatLayout>
          <HeadlineBlock
            kicker="PENANGKAPAN PERDANA"
            title={"5 NOVEMBER\n2002"}
            delayFrames={2}
            fontSize={82}
          />
          <EditorialStatCard
            label="OPERASI PENANGKAPAN"
            stat="TERBONGKAR"
            context="Polisi menangkap pemilik mobil di Lamongan — pintu masuk pembongkaran seluruh sel"
            delayFrames={5}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 14: Silhouette AMROZI */}
      {wrapBeat(
        13,
        <BeatLayout>
          <InkLabelStrip text="TERDUGA UTAMA #1" delayFrames={2} fontSize={32} />
          <SilhouetteSheet
            items={[{ name: "AMROZI", color: "#141413", rim: "crimson", rot: -1.5 }]}
            caption="PENYEDIA BAHAN PELEDAK & MOBIL L-300"
            delayFrames={3}
          />
        </BeatLayout>
      )}

      {/* Beat 15 (ZOOM IN): Pertanyaan Besar */}
      {wrapBeat(
        14,
        <BeatLayout>
          <ZoomTarget>
            <InkLabelStrip text="PERTANYAAN BESAR" delayFrames={2} fontSize={34} />
            <EditorialQuoteCard
              quote="Apakah Amrozi bergerak sendirian — atau ada jaringan besar di belakangnya?"
              attribution="BABAK 02 // BONGKAR JARINGAN"
              delayFrames={5}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 16 (ZOOM OUT): Pelaku Tunggal vs Jaringan Besar */}
      {wrapBeat(
        15,
        <BeatLayout>
          <SplitCompareBoard
            left={{
              kicker: "DUGAAN AWAL",
              title: "Aksi Tunggal?",
              rows: [{ year: "FAKTA", detail: "Mustahil rakit bom 3 titik sendiri", highlighted: false }],
              bottomLabel: "STATUS",
              bottomValue: "Bantah",
            }}
            right={{
              kicker: "HASIL PENYIDIKAN",
              title: "Jaringan Sel",
              rows: [{ year: "TERBUKTI", detail: "Terorganisir rapi lintas negara", highlighted: true }],
              bottomLabel: "STATUS",
              bottomValue: "Terbukti",
            }}
            delayFrames={3}
          />
        </BeatLayout>
      )}

      {/* Beat 17: Jemaah Islamiyah */}
      {wrapBeat(
        16,
        <BeatLayout>
          <HeadlineBlock
            kicker="JARINGAN TEROR TERUNGKAP"
            title={"JEMAAH\nISLAMIYAH"}
            delayFrames={2}
            fontSize={80}
          />
          <EditorialStatCard
            label="SKALA OPERASI"
            stat="ASIA TENGGARA"
            context="Sel terorganisir lintas negara dengan pembagian peran komando, logistik, dan perakit"
            delayFrames={5}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 18: Struktur Sel */}
      {wrapBeat(
        17,
        <BeatLayout>
          <FactStackCard
            rows={[
              { headline: "KOMANDO & RESTU", sublabel: "Petinggi jaringan menyetujui target Bali" },
              { headline: "LOGISTIK & BAHAN", sublabel: "Pembelian kimia & mobil pengangkut" },
              { headline: "PERAKIT & EKSEKUTOR", sublabel: "Perakitan bom daya ledak tinggi & survei" },
            ]}
            delayFrames={3}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 19: Tiga Saudara Kandung */}
      {wrapBeat(
        18,
        <BeatLayout>
          <InkLabelStrip text="SEL KELUARGA · LAMONGAN" delayFrames={2} fontSize={32} />
          <SilhouetteSheet
            items={[
              { name: "AMROZI", color: "#141413", rim: "crimson", rot: -2 },
              { name: "MUKHLAS", color: "#2A2A28", rim: "crimson", rot: 1 },
              { name: "ALI IMRON", color: "#3E3E3A", rim: "white", rot: 2 },
            ]}
            caption="TIGA SAUDARA KANDUNG DALAM SATU JARINGAN"
            delayFrames={3}
          />
        </BeatLayout>
      )}

      {/* Beat 20 (ZOOM IN): Peran Tiga Saudara */}
      {wrapBeat(
        19,
        <BeatLayout>
          <ZoomTarget>
            <FactStackCard
              rows={[
                { headline: "MUKHLAS (ALI GHUFRON)", sublabel: "Kakak tertua · petinggi jaringan" },
                { headline: "AMROZI", sublabel: "Pengadaan bahan kimia & kendaraan" },
                { headline: "ALI IMRON", sublabel: "Adik · perakit & survei lapangan" },
              ]}
              delayFrames={3}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 21: Silhouette MUKHLAS */}
      {wrapBeat(
        20,
        <BeatLayout>
          <HeadlineBlock
            kicker="PETINGGI JARINGAN"
            title={"MUKHLAS ALIAS\nALI GHUFRON"}
            delayFrames={2}
            highlight={false}
            fontSize={72}
          />
          <SilhouetteSheet
            items={[{ name: "MUKHLAS", color: "#141413", rim: "crimson", rot: 1.5 }]}
            caption="MENYETUJUI LANGSUNG RENCANA PENGEBOMAN BALI"
            delayFrames={4}
          />
        </BeatLayout>
      )}

      {/* Beat 22: Silhouette IMAM SAMUDRA */}
      {wrapBeat(
        21,
        <BeatLayout>
          <HeadlineBlock
            kicker="KOMANDAN LAPANGAN"
            title={"IMAM\nSAMUDRA"}
            delayFrames={2}
            fontSize={76}
          />
          <SilhouetteSheet
            items={[{ name: "IMAM SAMUDRA", color: "#141413", rim: "crimson", rot: -1.5 }]}
            caption="DITANGKAP 21 NOV 2002 SAAT KABUR KE SUMATERA"
            delayFrames={4}
          />
        </BeatLayout>
      )}

      {/* Beat 23 (ZOOM OUT): Dr. Azahari & Noordin M. Top */}
      {wrapBeat(
        22,
        <BeatLayout>
          <InkLabelStrip text="PERAKIT BOM DAYA LEDAK TINGGI" delayFrames={2} fontSize={32} />
          <SilhouetteSheet
            items={[
              { name: "DR. AZAHARI", color: "#141413", rim: "crimson", rot: -2 },
              { name: "NOORDIN M. TOP", color: "#262624", rim: "crimson", rot: 2 },
            ]}
            caption="DI BALIK PERAKITAN BOM BERDAYA LEDAK TINGGI"
            delayFrames={3}
          />
        </BeatLayout>
      )}

      {/* Beat 24: News Clipping #2 ANTARA */}
      {wrapBeat(
        23,
        <BeatLayout>
          <InkLabelStrip text="CATATAN MEDIA · VONIS PENGADILAN" delayFrames={2} fontSize={32} />
          <FoldedNewsCard
            imageSrc={ASSETS.newsAntara}
            sourceCredit="ANTARA NEWS · 2008"
            stampText="BUKTI"
            delayFrames={3}
            rotationDeg={-1.1}
          />
        </BeatLayout>
      )}

      {/* Beat 25 (ZOOM IN): Vonis Mati */}
      {wrapBeat(
        24,
        <BeatLayout>
          <ZoomTarget>
            <EditorialStatCard
              label="PUTUSAN PENGADILAN NEGERI DENPASAR"
              stat="VONIS MATI"
              context="Dijerat hukuman mati: Amrozi, Mukhlas (Ali Ghufron), dan Imam Samudra"
              delta="SUMBER: KOMPAS & DETIK"
              delayFrames={3}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 26: Silhouette ALI IMRON */}
      {wrapBeat(
        25,
        <BeatLayout>
          <InkLabelStrip text="BERBEDA DENGAN KAKAKNYA" delayFrames={2} fontSize={32} />
          <SilhouetteSheet
            items={[{ name: "ALI IMRON", color: "#2E2E2B", rim: "white", rot: 1.5 }]}
            caption="KOOPERATIF · MEMBANTU POLRI BONGKAR JARINGAN"
            delayFrames={3}
          />
        </BeatLayout>
      )}

      {/* Beat 27 (ZOOM OUT): Compare Vonis Mati vs Seumur Hidup */}
      {wrapBeat(
        26,
        <BeatLayout>
          <SplitCompareBoard
            left={{
              kicker: "3 TERPIDANA UTAMA",
              title: "Vonis Mati",
              rows: [{ year: "PELAKU", detail: "Amrozi, Mukhlas, Imam Samudra", highlighted: true }],
              bottomLabel: "SIKAP",
              bottomValue: "Tidak Menyesal",
            }}
            right={{
              kicker: "ADIK KANDUNG",
              title: "Seumur Hidup",
              rows: [{ year: "ALI IMRON", detail: "Kooperatif bongkar sel teror", highlighted: true }],
              bottomLabel: "SIKAP",
              bottomValue: "Menyesal",
            }}
            delayFrames={3}
          />
        </BeatLayout>
      )}

      {/* Beat 28: Banding & PK Ditolak */}
      {wrapBeat(
        27,
        <BeatLayout>
          <HeadlineBlock
            kicker="UPAYA HUKUM BUNTU"
            title={"BANDING & PK\nDITOLAK"}
            delayFrames={2}
            fontSize={74}
          />
          <EditorialQuoteCard
            quote="Seluruh upaya banding hingga peninjauan kembali ketiga terpidana mati ditolak mentah-mentah."
            attribution="ARSIP PERADILAN · 2003–2008"
            delayFrames={5}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 29 (ZOOM IN): 9 November 2008 Nusakambangan */}
      {wrapBeat(
        28,
        <BeatLayout>
          <ZoomTarget>
            <EditorialStatCard
              label="LEMBAH NIRBAYA · NUSAKAMBANGAN"
              stat="9 NOV 2008"
              context="Dini hari, Amrozi, Mukhlas, dan Imam Samudra dieksekusi regu tembak Brimob"
              delta="6 TAHUN PASCA TRAGEDI"
              delayFrames={3}
              style={{ width: 880 }}
            />
          </ZoomTarget>
        </BeatLayout>
      )}

      {/* Beat 30: ANTARA Clipping #2 (use 2/3) */}
      {wrapBeat(
        29,
        <BeatLayout>
          <InkLabelStrip text="AKHIR DARI AMROZI CS" delayFrames={2} fontSize={32} />
          <FoldedNewsCard
            imageSrc={ASSETS.newsAntara}
            sourceCredit="ANTARA NEWS · 9 NOV 2008"
            stampText="ARSIP"
            delayFrames={3}
            rotationDeg={1.3}
          />
        </BeatLayout>
      )}

      {/* Beat 31: Densus 88 */}
      {wrapBeat(
        30,
        <BeatLayout>
          <HeadlineBlock
            kicker="DAMPAK KEAMANAN NASIONAL"
            title={"DENSUS 88\nANTITEROR"}
            delayFrames={2}
            fontSize={78}
          />
          <EditorialStatCard
            label="UNIT KHUSUS POLRI"
            stat="LAHIR PASCA BALI"
            context="Dibentuk untuk memburu dan memutus mata rantai jaringan terorisme di Indonesia"
            delayFrames={5}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 32: UU Antiterorisme (1x blue @aguud stamp via showAguudStamp={idx === 31}) */}
      {wrapBeat(
        31,
        <BeatLayout>
          <HeadlineBlock
            kicker="PAYUNG HUKUM BARU"
            title={"UU ANTI-\nTERORISME"}
            delayFrames={2}
            highlight={false}
            fontSize={76}
          />
          <FactStackCard
            rows={[
              { headline: "PERPPU NO. 1 / 2002", sublabel: "Diterbitkan 6 hari setelah tragedi Kuta" },
              { headline: "UU NO. 15 / 2003", sublabel: "Fondasi hukum pemberantasan terorisme RI" },
            ]}
            delayFrames={4}
            style={{ width: 880 }}
          />
        </BeatLayout>
      )}

      {/* Beat 33: Final Payoff */}
      {wrapBeat(
        32,
        <BeatLayout>
          <DashedGuidePath
            variant="arc"
            width={780}
            height={360}
            delayFrames={4}
            style={{ position: "absolute", top: 220, left: 150 }}
          />
          <div style={{ position: "relative", width: "100%" }}>
            <HighlighterSweep width="100%" height={185} delayFrames={6} durationFrames={16}>
              <div style={{ padding: "14px 22px" }}>
                <FoldedTextReveal
                  text={"SATU SERPIHAN\nPELAT BESI"}
                  mode="line"
                  delayFrames={8}
                  staggerFrames={5}
                  style={{
                    fontFamily: MERRIWEATHER,
                    fontWeight: 900,
                    fontSize: 72,
                    lineHeight: 1.06,
                    color: DOT_GRID_PALETTE.inkBlack,
                  }}
                />
              </div>
            </HighlighterSweep>
            <RedMarkerStroke
              variant="circle"
              width={400}
              height={200}
              delayFrames={18}
              style={{ position: "absolute", right: 10, top: -12 }}
            />
          </div>
          <EditorialStatCard
            label="KESIMPULAN KASUS"
            stat="JARINGAN RUNTUH"
            context="Satu serpihan pelat uji KIR cukup meruntuhkan jaringan teror yang merasa tak tersentuh"
            delayFrames={12}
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

export const BomBali2002ViralCase: React.FC = () => {
  return (
    <VideoShell
      thumbnail={<ThumbnailCard />}
      scenes={SCENES}
      words={WORDS}
      voiceoverSrc="videos/bom-bali-2002-viral-case/audio/audio_concat.wav"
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
