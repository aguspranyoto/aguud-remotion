import React from "react";
import { Freeze, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rawWhisper from "../../../public/videos/dimas-kanjeng-viral-case/audio/vo/raw_whisper.json";
import { ANTON, INTER_TIGHT } from "../../core/fonts";
import { SfxCue } from "../../core/SfxTrack";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import {
  COLLAGE_SWATCHES,
  CutoutStat,
  NewsClipping,
  NoirStage,
  RubberStamp,
  SilhouetteCutout,
  TornBanner,
  VIRAL_CASE_BEATS,
  ViralCaseBeatKey,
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

type CameraKind =
  | "push_in"
  | "pull_out"
  | "pan"
  | "tilt"
  | "parallax"
  | "element"
  | "static";

const CameraMove: React.FC<{
  kind: CameraKind;
  children: React.ReactNode;
}> = ({ kind, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  let scale = 1;
  let tx = 0;
  let ty = 0;

  if (kind === "push_in") scale = interpolate(t, [0, 1], [1, 1.045]);
  else if (kind === "pull_out") scale = interpolate(t, [0, 1], [1.05, 1]);
  else if (kind === "pan") tx = interpolate(t, [0, 1], [-18, 18]);
  else if (kind === "tilt") ty = interpolate(t, [0, 1], [16, -16]);
  else if (kind === "parallax") {
    scale = interpolate(t, [0, 1], [1.01, 1.035]);
    tx = Math.sin(t * Math.PI) * 10;
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`,
      }}
    >
      {children}
    </div>
  );
};

const PaperScraps: React.FC<{ beat: ViralCaseBeatKey }> = ({ beat }) => {
  const frame = useCurrentFrame();
  const { accent, companion } = VIRAL_CASE_BEATS[beat];
  const sway = Math.sin(frame * 0.05) * 6;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 390 + sway,
          left: 44,
          width: 44,
          height: 44,
          backgroundColor: accent,
          clipPath: "polygon(0 0, 100% 35%, 25% 100%)",
          transform: "rotate(-14deg)",
          opacity: 0.85,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 1360 - sway,
          right: 52,
          width: 38,
          height: 38,
          borderRadius: "50%",
          backgroundColor: companion,
          opacity: 0.85,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 520 - sway * 0.7,
          right: 48,
          fontFamily: ANTON,
          fontSize: 44,
          color: companion,
          opacity: 0.55,
          transform: "rotate(12deg)",
        }}
      >
        {">>>"}
      </div>
    </div>
  );
};

const PaperCard: React.FC<{
  title: string;
  body: string;
  source?: string;
  accentColor?: string;
  rotationDeg?: number;
  delayFrames?: number;
  children?: React.ReactNode;
}> = ({
  title,
  body,
  source,
  accentColor = COLLAGE_SWATCHES.stampRed,
  rotationDeg = -1.4,
  delayFrames = 4,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const translateY = interpolate(enter, [0, 1], [48, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "relative",
        width: 880,
        backgroundColor: COLLAGE_SWATCHES.newsprint,
        border: `6px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
        boxShadow: COLLAGE_SWATCHES.paperShadow,
        padding: "36px 40px",
        transform: `translateY(${translateY}px) rotate(${rotationDeg}deg)`,
        opacity,
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      {/* Washi tape */}
      <div
        style={{
          position: "absolute",
          top: -18,
          left: 42,
          width: 120,
          height: 30,
          backgroundColor: COLLAGE_SWATCHES.washiTape,
          transform: "rotate(-8deg)",
          boxShadow: "0 2px 6px rgba(0,0,0,0.16)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -16,
          right: 42,
          width: 120,
          height: 30,
          backgroundColor: COLLAGE_SWATCHES.washiTape,
          transform: "rotate(7deg)",
          boxShadow: "0 2px 6px rgba(0,0,0,0.16)",
        }}
      />

      <div
        style={{
          fontFamily: INTER_TIGHT,
          fontWeight: 900,
          fontSize: 26,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: accentColor,
          borderBottom: `3px solid ${COLLAGE_SWATCHES.ink}`,
          paddingBottom: 10,
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontFamily: ANTON,
          fontSize: 54,
          lineHeight: 1.06,
          textTransform: "uppercase",
          color: COLLAGE_SWATCHES.ink,
        }}
      >
        {body}
      </div>

      {children}

      {source ? (
        <div
          style={{
            alignSelf: "flex-start",
            marginTop: 6,
            backgroundColor: COLLAGE_SWATCHES.ink,
            color: COLLAGE_SWATCHES.newsprint,
            fontFamily: INTER_TIGHT,
            fontWeight: 700,
            fontSize: 20,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "6px 14px",
          }}
        >
          {source}
        </div>
      ) : null}
    </div>
  );
};

const StageBody: React.FC<{
  top?: number;
  children: React.ReactNode;
}> = ({ top = 430, children }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 50,
      right: 50,
      bottom: 390,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 28,
    }}
  >
    {children}
  </div>
);

const BanknoteStackSvg: React.FC = () => (
  <svg
    width={420}
    height={190}
    viewBox="0 0 420 190"
    style={{ filter: "drop-shadow(8px 12px 12px rgba(0,0,0,0.45))" }}
  >
    {[
      { x: 16, y: 24, rot: -6, fill: "#3FA796" },
      { x: 34, y: 14, rot: 4, fill: "#D13B2E" },
      { x: 24, y: 4, rot: -1, fill: "#F2C14E" },
    ].map((b, idx) => (
      <g key={idx} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot}, 180, 75)`}>
        <rect
          x={0}
          y={0}
          width={360}
          height={145}
          rx={6}
          fill="#FAF6EC"
          stroke="#1C1B19"
          strokeWidth={4}
        />
        <rect x={14} y={14} width={332} height={117} fill={b.fill} />
        <circle cx={180} cy={72} r={34} fill="#FAF6EC" stroke="#1C1B19" strokeWidth={4} />
        <text
          x={180}
          y={84}
          textAnchor="middle"
          fontFamily={ANTON}
          fontSize={36}
          fill="#1C1B19"
        >
          RP
        </text>
      </g>
    ))}
  </svg>
);

const AnimatedLossBars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const grow = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 8 }}>
      <div>
        <div
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 800,
            fontSize: 22,
            color: COLLAGE_SWATCHES.ink,
            marginBottom: 6,
          }}
        >
          KORBAN LAIN · JUTAAN – MILIARAN RP
        </div>
        <div
          style={{
            height: 36,
            width: `${Math.round(interpolate(grow, [0, 1], [0, 28]))}%`,
            backgroundColor: COLLAGE_SWATCHES.cobalt,
            border: `3px solid ${COLLAGE_SWATCHES.ink}`,
          }}
        />
      </div>
      <div>
        <div
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 900,
            fontSize: 24,
            color: COLLAGE_SWATCHES.stampRed,
            marginBottom: 6,
          }}
        >
          HJ. NAJMIAH (MAKASSAR) · RP 200 MILIAR
        </div>
        <div
          style={{
            height: 44,
            width: `${Math.round(interpolate(grow, [0, 1], [0, 96]))}%`,
            backgroundColor: COLLAGE_SWATCHES.stampRed,
            border: `3px solid ${COLLAGE_SWATCHES.ink}`,
          }}
        />
      </div>
    </div>
  );
};

// --- Frame 0: Thumbnail (Silent, No Caption) ---
const ThumbnailScene: React.FC = () => (
  <Freeze frame={30}>
    <NoirStage beat="hook" sunburst>
      <PaperScraps beat="hook" />
      <TornBanner lead="DIMAS KANJENG" accent="PENGGANDA UANG?" />
      <StageBody top={410}>
        <NewsClipping
          imageSrc={NEWS_CLIPPING_SRC}
          sourceCredit="VIK KOMPAS · 2016"
          stampText="SANTRI DIKUBUR?"
          rotationDeg={1.4}
          delayFrames={0}
          style={{ width: 720 }}
        />
      </StageBody>
    </NoirStage>
  </Freeze>
);

const SCENES: VideoSceneSpec[] = [
  {
    id: "01a-hook-wide",
    durationInFrames: 144,
    render: () => (
      <NoirStage beat="hook">
        <CameraMove kind="push_in">
          <PaperScraps beat="hook" />
          <TornBanner lead="DIMAS" accent="KANJENG" />
          <StageBody top={410}>
            <NewsClipping
              imageSrc={NEWS_CLIPPING_SRC}
              sourceCredit="VIK KOMPAS · 2016"
              stampText="VIRAL!"
              rotationDeg={-1.5}
              style={{ width: 720 }}
            />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "01b-hook-close",
    durationInFrames: 144,
    render: () => (
      <NoirStage beat="hook">
        <CameraMove kind="parallax">
          <PaperScraps beat="hook" />
          <StageBody top={220}>
            <PaperCard
              title="TAAT PRIBADI · PROBOLINGGO"
              body="UANG DARI BALIK JUBAH TERNYATA CUMA TIPUAN"
              source="SUMBER: KOMPAS.COM · 2016"
              rotationDeg={1.5}
            >
              <div
                style={{
                  height: 8,
                  width: "75%",
                  backgroundColor: COLLAGE_SWATCHES.stampRed,
                }}
              />
            </PaperCard>
            <RubberStamp text="TIPUAN!" rotationDeg={-9} delayFrames={14} />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "02a-context-wide",
    durationInFrames: 84,
    render: () => (
      <NoirStage beat="context" sunburst>
        <CameraMove kind="pan">
          <PaperScraps beat="context" />
          <TornBanner
            lead="AWAL"
            accent="PADEPOKAN"
            accentColor={COLLAGE_SWATCHES.cobalt}
          />
          <StageBody top={430}>
            <CutoutStat
              value="2016"
              label="PROBOLINGGO, JAWA TIMUR"
              color={COLLAGE_SWATCHES.ink}
            />
            <div
              style={{
                backgroundColor: COLLAGE_SWATCHES.ink,
                color: COLLAGE_SWATCHES.newsprint,
                fontFamily: INTER_TIGHT,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "0.1em",
                padding: "8px 18px",
              }}
            >
              SUMBER: KOMPAS.COM · 2016
            </div>
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "02b-context-map",
    durationInFrames: 84,
    render: () => (
      <NoirStage beat="context">
        <CameraMove kind="tilt">
          <PaperScraps beat="context" />
          <StageBody top={220}>
            <PaperCard
              title="LOKASI PADEPOKAN"
              body="DESA WANGKAL, GADING — RIBUAN PENGIKUT"
              source="SUMBER: KOMPAS.COM · 2016"
              accentColor={COLLAGE_SWATCHES.cobalt}
              rotationDeg={-1.8}
            />
            <RubberStamp
              text="PADEPOKAN"
              color={COLLAGE_SWATCHES.cobalt}
              rotationDeg={7}
              delayFrames={10}
            />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "02c-context-mahar",
    durationInFrames: 139,
    render: () => (
      <NoirStage beat="context">
        <CameraMove kind="push_in">
          <PaperScraps beat="context" />
          <StageBody top={220}>
            <PaperCard
              title="MODUS PENGGANDAAN"
              body="SETOR MAHAR JUTAAN SAMPAI MILIARAN RP"
              source="SUMBER: KOMPAS.COM · 2016"
              rotationDeg={1.2}
            >
              <div style={{ display: "flex", justifyContent: "center", paddingTop: 8 }}>
                <BanknoteStackSvg />
              </div>
            </PaperCard>
            <RubberStamp text="MAHAR" rotationDeg={-11} delayFrames={12} />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "03a-conflict-wide",
    durationInFrames: 104,
    render: () => (
      <NoirStage beat="conflict">
        <CameraMove kind="pull_out">
          <PaperScraps beat="conflict" />
          <TornBanner lead="SANTRI" accent="DIBUNGKAM" />
          <StageBody top={430}>
            <div style={{ display: "flex", gap: 48, alignItems: "flex-end" }}>
              <SilhouetteCutout
                nameLabel="ISMAIL HIDAYAH"
                width={250}
                rotationDeg={-3}
              />
              <SilhouetteCutout
                nameLabel="ABDUL GANI"
                width={250}
                rotationDeg={3}
                delayFrames={12}
              />
            </div>
            <RubberStamp text="BERDARAH" rotationDeg={-7} delayFrames={18} />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "03b-conflict-silenced",
    durationInFrames: 103,
    render: () => (
      <NoirStage beat="conflict">
        <CameraMove kind="element">
          <PaperScraps beat="conflict" />
          <StageBody top={220}>
            <PaperCard
              title="MOTIF PEMBUNUHAN"
              body="MAU BONGKAR PENIPUAN — NYAWA DIHABISI"
              source="SUMBER: DETIK.COM · 2016"
              rotationDeg={-1.5}
            />
            <RubberStamp text="DIHABISI" rotationDeg={8} delayFrames={12} />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "03c-ismail-wide",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict">
        <CameraMove kind="pan">
          <PaperScraps beat="conflict" />
          <TornBanner lead="ISMAIL" accent="HIDAYAH" />
          <StageBody top={430}>
            <SilhouetteCutout nameLabel="ISMAIL HIDAYAH" width={260} />
            <CutoutStat
              value="2015"
              label="KEBUN TEBU PROBOLINGGO"
              color={COLLAGE_SWATCHES.stampRed}
            />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "03d-ismail-close",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="conflict">
        <CameraMove kind="tilt">
          <PaperScraps beat="conflict" />
          <StageBody top={220}>
            <PaperCard
              title="TEMUAN & EKSHUMASI"
              body="TEGALSIWALAN — MAKAM DIBONGKAR POLISI"
              source="SUMBER: KOMPAS.COM · 2016"
              rotationDeg={1.4}
            />
            <RubberStamp text="OTOPSI 2016" rotationDeg={-10} delayFrames={12} />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "04a-gani-wide",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="data">
        <CameraMove kind="push_in">
          <PaperScraps beat="data" />
          <TornBanner
            lead="ABDUL"
            accent="GANI"
            accentColor={COLLAGE_SWATCHES.cobalt}
          />
          <StageBody top={430}>
            <SilhouetteCutout nameLabel="ABDUL GANI" width={260} />
            <div
              style={{
                backgroundColor: COLLAGE_SWATCHES.newsprint,
                color: COLLAGE_SWATCHES.ink,
                fontFamily: ANTON,
                fontSize: 40,
                padding: "14px 28px",
                border: `4px solid ${COLLAGE_SWATCHES.cutoutEdge}`,
                boxShadow: COLLAGE_SWATCHES.paperShadow,
              }}
            >
              PROBOLINGGO → WONOGIRI
            </div>
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "04b-gani-close",
    durationInFrames: 76,
    render: () => (
      <NoirStage beat="data">
        <CameraMove kind="parallax">
          <PaperScraps beat="data" />
          <StageBody top={220}>
            <PaperCard
              title="APRIL 2016 · JAWA TENGAH"
              body="JASAD DIBUANG KE WADUK GAJAH MUNGKUR"
              source="SUMBER: KOMPAS.COM · 2016"
              accentColor={COLLAGE_SWATCHES.cobalt}
              rotationDeg={-1.6}
            />
            <RubberStamp text="DIBUANG" rotationDeg={9} delayFrames={10} />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "04c-loss-wide",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="data">
        <CameraMove kind="pull_out">
          <PaperScraps beat="data" />
          <TornBanner lead="KORBAN" accent="RUGI BESAR" />
          <StageBody top={430}>
            <CutoutStat
              value="200 M"
              label="1 KORBAN ASAL MAKASSAR"
              color={COLLAGE_SWATCHES.stampRed}
            />
            <div
              style={{
                backgroundColor: COLLAGE_SWATCHES.ink,
                color: COLLAGE_SWATCHES.newsprint,
                fontFamily: INTER_TIGHT,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "0.1em",
                padding: "8px 18px",
              }}
            >
              SUMBER: DETIK.COM · 2016
            </div>
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "04d-loss-bars",
    durationInFrames: 108,
    render: () => (
      <NoirStage beat="data">
        <CameraMove kind="pan">
          <PaperScraps beat="data" />
          <StageBody top={220}>
            <PaperCard
              title="SKALA KERUGIAN KORBAN"
              body="SETORAN FANTASTIS BERUJUNG ZONK"
              source="SUMBER: DETIK.COM · 2016"
              rotationDeg={1.2}
            >
              <AnimatedLossBars />
            </PaperCard>
            <RubberStamp text="PENIPUAN" rotationDeg={-8} delayFrames={14} />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "05a-raid-wide",
    durationInFrames: 149,
    render: () => (
      <NoirStage beat="digital">
        <CameraMove kind="parallax">
          <PaperScraps beat="digital" />
          <TornBanner lead="DIGEREBEK" accent="POLISI" />
          <StageBody top={430}>
            <CutoutStat
              value="22 SEPT"
              label="2016 · PADEPOKAN PROBOLINGGO"
              color={COLLAGE_SWATCHES.ink}
            />
            <RubberStamp text="DITANGKAP" rotationDeg={-9} delayFrames={14} />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "05b-verdict-18",
    durationInFrames: 111,
    render: () => (
      <NoirStage beat="digital">
        <CameraMove kind="push_in">
          <PaperScraps beat="digital" />
          <StageBody top={220}>
            <CutoutStat
              value="18 THN"
              label="VONIS PENJARA"
              color={COLLAGE_SWATCHES.stampRed}
            />
            <PaperCard
              title="PUTUSAN PENGADILAN"
              body="PN KABUPATEN PROBOLINGGO"
              source="SUMBER: ANTARA · 2017"
              rotationDeg={-1.2}
            />
            <RubberStamp text="TERBUKTI" rotationDeg={7} delayFrames={14} />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "05c-parole-2025",
    durationInFrames: 110,
    render: () => (
      <NoirStage beat="digital">
        <CameraMove kind="element">
          <PaperScraps beat="digital" />
          <StageBody top={220}>
            <PaperCard
              title="PERKEMBANGAN TERBARU"
              body="APRIL 2025 — BEBAS BERSYARAT"
              source="SUMBER: DETIK.COM · 2025"
              accentColor={COLLAGE_SWATCHES.cobalt}
              rotationDeg={1.4}
            />
            <RubberStamp
              text="UPDATE 2025"
              color={COLLAGE_SWATCHES.cobalt}
              rotationDeg={-9}
              delayFrames={12}
            />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "06a-payoff-wide",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="verdict" sunburst>
        <CameraMove kind="pull_out">
          <PaperScraps beat="verdict" />
          <TornBanner lead="JADI" accent="PELAJARANNYA" />
          <StageBody top={410}>
            <NewsClipping
              imageSrc={NEWS_CLIPPING_SRC}
              sourceCredit="VIK KOMPAS · 2016"
              rotationDeg={-1.8}
              style={{ width: 520 }}
            />
            <div style={{ display: "flex", gap: 24 }}>
              <CutoutStat
                value="200 M"
                label="RUGI 1 KORBAN"
                color={COLLAGE_SWATCHES.stampRed}
                style={{ transform: "scale(0.62) rotate(-2deg)" }}
              />
              <CutoutStat
                value="18 THN"
                label="VONIS PENJARA"
                color={COLLAGE_SWATCHES.ink}
                style={{ transform: "scale(0.62) rotate(2deg)" }}
              />
            </div>
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "06b-payoff-montage",
    durationInFrames: 77,
    render: () => (
      <NoirStage beat="verdict" sunburst>
        <CameraMove kind="pan">
          <PaperScraps beat="verdict" />
          <StageBody top={220}>
            <PaperCard
              title="POLA PENIPUAN"
              body="JANJI UANG INSTAN TANPA LOGIKA SELALU MAKAN KORBAN"
              rotationDeg={-1.2}
            />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "06c-closing-wide",
    durationInFrames: 76,
    render: () => (
      <NoirStage beat="verdict" sunburst>
        <CameraMove kind="push_in">
          <PaperScraps beat="verdict" />
          <TornBanner lead="CEK" accent="LOGIKANYA" />
          <StageBody top={430}>
            <PaperCard
              title="KESIMPULAN"
              body="YANG BERLIPAT GANDA CUMA RISIKONYA"
              rotationDeg={1.4}
            />
          </StageBody>
        </CameraMove>
      </NoirStage>
    ),
  },
  {
    id: "06d-closing-static",
    durationInFrames: 75,
    render: () => (
      <NoirStage beat="verdict" sunburst>
        <CameraMove kind="static">
          <PaperScraps beat="verdict" />
          <StageBody top={220}>
            <PaperCard
              title="INGAT SELALU"
              body="TIDAK ADA UANG GANDA DARI BALIK JUBAH"
              source="KOMPAS · DETIK · ANTARA"
              rotationDeg={0}
            />
            <RubberStamp text="WASPADA!" rotationDeg={-7} delayFrames={8} />
          </StageBody>
        </CameraMove>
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
