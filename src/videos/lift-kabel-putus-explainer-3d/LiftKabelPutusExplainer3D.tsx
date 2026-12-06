import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rawWhisperData from "../../../public/videos/lift-kabel-putus-explainer-3d/audio/vo/raw_whisper.json";
import { INTER_TIGHT } from "../../core/fonts";
import { SfxCue } from "../../core/SfxTrack";
import { ThumbnailFrame } from "../../core/ThumbnailFrame";
import { VideoSceneSpec, VideoShell } from "../../core/VideoShell";
import {
  parseWhisperLines,
  RawWhisperLine,
  totalFramesFromWhisper,
} from "../../core/whisper";
import { BlenderModel, BlenderScene3D, PartTransform } from "../../kits/blender";
import {
  BarComparisonCard,
  CalloutLabel,
  ChecklistCard,
  ExplainerHeader,
  EXPLAINER_PALETTE,
  GaugeCard,
  InfoCard,
  PaperStage,
  SpeechBubble,
} from "../../kits/explainer";

const SHAFT_MODEL = "videos/lift-kabel-putus-explainer-3d/models/elevator-shaft.glb";
const SAFETY_MODEL = "videos/lift-kabel-putus-explainer-3d/models/safety-gear.glb";
const VO_SRC = "videos/lift-kabel-putus-explainer-3d/audio/audio_concat.wav";
const SFX_BASE = "videos/lift-kabel-putus-explainer-3d/audio/sfx";

const WHISPER_LINES = rawWhisperData as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);

export const LIFT_EXPLAINER_3D_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES);

/* -------------------------------------------------------------------------- */
/*                           3D STAGE HELPERS                                 */
/* -------------------------------------------------------------------------- */

function shaftParts(opts: {
  frontOpen?: number; // 0 closed .. 1 hidden
  carOffsetY?: number;
  cwOffsetY?: number;
  cablesVisible?: boolean;
  cablesRecoilY?: number;
  brakeClamp?: number; // 0 open .. 1 clamped onto drum
  sheaveSpinRad?: number;
  govSpinRad?: number;
}): Record<string, PartTransform> {
  const open = opts.frontOpen ?? 1;
  const frontOpacity = Math.max(0, 1 - open);
  const frontSlideZ = open * 1.8;
  const carY = opts.carOffsetY ?? 0;
  const cwY = opts.cwOffsetY ?? -carY * 0.7;
  const brakeMove = (opts.brakeClamp ?? 0) * 0.08;
  const cablesVis = opts.cablesVisible ?? true;
  const recoil = opts.cablesRecoilY ?? 0;

  return {
    Shaft_Front_Wall: {
      positionOffset: [0, 0, frontSlideZ],
      opacity: frontOpacity,
      visible: frontOpacity > 0.02,
    },
    Front_Indicator: {
      positionOffset: [0, 0, frontSlideZ],
      opacity: frontOpacity,
      visible: frontOpacity > 0.02,
    },
    Elevator_Car: { positionOffset: [0, carY, 0] },
    Car_Doors_L: { positionOffset: [0, carY, 0] },
    Car_Doors_R: { positionOffset: [0, carY, 0] },
    Car_Safety_Clamps: { positionOffset: [0, carY, 0] },
    Car_Hitch_Shackles: { positionOffset: [0, carY, 0] },
    Counterweight: { positionOffset: [0, cwY, 0] },
    Counterweight_Plates: { positionOffset: [0, cwY, 0] },
    Hoist_Cables: {
      positionOffset: [0, recoil, 0],
      visible: cablesVis,
      opacity: cablesVis ? 1 : 0,
    },
    EM_Brake_L: { positionOffset: [0, 0, -brakeMove] },
    EM_Brake_R: { positionOffset: [0, 0, brakeMove] },
    Traction_Sheave: { rotationOffset: [opts.sheaveSpinRad ?? 0, 0, 0] },
    Governor_Wheel: { rotationOffset: [0, 0, opts.govSpinRad ?? 0] },
  };
}

function safetyGearParts(opts: {
  flyout?: number; // 0..1
  wedgeEngage?: number; // 0..1
  govSpinRad?: number;
}): Record<string, PartTransform> {
  const fly = opts.flyout ?? 0;
  const engage = opts.wedgeEngage ?? 0;
  const liftY = engage * 0.24;
  const inwardX = engage * 0.07;

  return {
    Governor_Sheave: { rotationOffset: [0, 0, opts.govSpinRad ?? 0] },
    Flyweight_A: {
      positionOffset: [fly * 0.14, fly * 0.06, 0],
      rotationOffset: [0, 0, fly * 0.28],
    },
    Flyweight_B: {
      positionOffset: [-fly * 0.14, -fly * 0.06, 0],
      rotationOffset: [0, 0, fly * 0.28],
    },
    Pull_Linkage: { positionOffset: [0, liftY, 0] },
    Wedge_Left: { positionOffset: [inwardX, liftY, 0] },
    Wedge_Right: { positionOffset: [-inwardX, liftY, 0] },
  };
}

/* -------------------------------------------------------------------------- */
/*                            30 SCENES (<= 149f)                             */
/* -------------------------------------------------------------------------- */

const S01aHook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Di film aksi:" headlineAccent="langsung jatuh?" eyebrow="MITOS FILM" badgeText="ILUSTRASI 3D" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 89], [-1.6, 1.2]), 0.4, interpolate(frame, [0, 89], [7.2, 6.4])]}
        cameraLookAt={[0, -0.1, 0]}
      >
        <BlenderModel
          src={SHAFT_MODEL}
          matteEditorial
          parts={shaftParts({ frontOpen: 0.12, carOffsetY: interpolate(frame, [0, 89], [0.35, -0.55]) })}
        />
      </BlenderScene3D>
    </PaperStage>
  );
};

const S01bHookDrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Meluncur bebas" headlineAccent="kayak batu?" eyebrow="MITOS FILM" badgeText="9,8 M/S²" badgeTone="red" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 89], [1.2, 2.0]), -0.2, 6.2]}
        cameraLookAt={[0, -0.35, 0]}
      >
        <BlenderModel
          src={SHAFT_MODEL}
          matteEditorial
          parts={shaftParts({ frontOpen: 0.35, carOffsetY: interpolate(frame, [0, 89], [-0.35, -0.95]), cablesVisible: false })}
        />
      </BlenderScene3D>
      <InfoCard
        label="ADEGAN FILM AKSI"
        value="Kabel putus = jatuh bebas"
        subLine="Bikin orang parno tiap naik lift gedung tinggi"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S02aReality: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Di dunia nyata:" headlineAccent="hampir mustahil" eyebrow="FAKTA TEKNIK" badgeText="LIFT MODERN" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 84], [-1.8, -0.6]), 0.2, 6.8]}
        cameraLookAt={[0, -0.15, 0]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 0 })} />
      </BlenderScene3D>
      <SpeechBubble text="Cuma 1 kabel?" tailSide="left" delayFrames={8} style={{ position: "absolute", top: 335, left: 72 }} />
      <SpeechBubble text="Mati lampu jatuh?" tailSide="right" delayFrames={22} style={{ position: "absolute", top: 430, right: 72 }} />
    </PaperStage>
  );
};

const S02bRealitySafe: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Pengaman" headlineAccent="berlapis-lapis" eyebrow="FAKTA TEKNIK" badgeText="4 LAPIS" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 84], [-0.6, 1.1]), 0.25, 6.6]}
        cameraLookAt={[0, -0.15, 0]}
      >
        <BlenderModel
          src={SHAFT_MODEL}
          matteEditorial
          parts={shaftParts({ frontOpen: interpolate(frame, [0, 84], [0, 0.35]) })}
        />
      </BlenderScene3D>
      <InfoCard
        label="KECELAKAAN KABEL PUTUS"
        value="Nyaris 0%"
        subLine="Lift modern punya 4 sistem pengaman independen"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S03KitaBongkar: React.FC = () => {
  const frame = useCurrentFrame();
  const cutaway = interpolate(frame, [0, 85], [0.35, 1], { extrapolateRight: "clamp" });
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Semua kabel" headlineAccent="putus sekaligus?" eyebrow="KITA BONGKAR" badgeText="CUTAWAY 3D" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 144], [1.1, -1.2]), 0.25, interpolate(frame, [0, 144], [6.6, 5.9])]}
        cameraLookAt={[0, -0.1, 0]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: cutaway })} />
      </BlenderScene3D>
      <CalloutLabel text="KABEL BAJA" number={1} delayFrames={30} style={{ position: "absolute", top: 770, left: 64 }} />
      <CalloutLabel text="MESIN + REM" number={2} delayFrames={44} style={{ position: "absolute", top: 560, right: 64 }} />
      <CalloutLabel text="REM BAJI" number={3} tone="red" delayFrames={58} style={{ position: "absolute", top: 1210, left: 64 }} />
    </PaperStage>
  );
};

const S04aLayer1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Lapis 1:" headlineAccent="bukan 1 kabel" eyebrow="REDUNDANSI KABEL" badgeText="LAPIS 1" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 79], [-1.2, 0.7]), 1.35, interpolate(frame, [0, 79], [4.6, 3.8])]}
        cameraLookAt={[-0.1, 1.15, 0]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1 })} />
      </BlenderScene3D>
    </PaperStage>
  );
};

const S04bMultiCable: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Bukan digantung" headlineAccent="satu tali saja" eyebrow="REDUNDANSI KABEL" badgeText="BAJA PILIN" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 79], [0.7, 1.5]), 1.25, 3.9]}
        cameraLookAt={[-0.1, 1.1, 0]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1 })} />
      </BlenderScene3D>
      <InfoCard
        label="SISTEM GANTUNG"
        value="Multi-kabel paralel"
        subLine="Tiap kabel terpasang independen di puncak kabin"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S05aRopes: React.FC = () => {
  const frame = useCurrentFrame();
  const carY = interpolate(frame, [0, 92], [-0.25, 0.25]);
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="4 sampai 8" headlineAccent="kabel baja pilin" eyebrow="TOPANGAN UTAMA" badgeText="LAPIS 1" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 92], [-1.3, 0.4]), 0.65, 5.4]}
        cameraLookAt={[0.1, 0.45, 0]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1, carOffsetY: carY, sheaveSpinRad: frame * 0.05 })} />
      </BlenderScene3D>
      <CalloutLabel text="6 KABEL BAJA PILIN" delayFrames={8} style={{ position: "absolute", top: 750, left: 64 }} />
    </PaperStage>
  );
};

const S05bCounterweight: React.FC = () => {
  const frame = useCurrentFrame();
  const carY = interpolate(frame, [0, 91], [0.25, -0.25]);
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Dibantu" headlineAccent="bandul penyeimbang" eyebrow="TOPANGAN UTAMA" badgeText="COUNTERWEIGHT" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 91], [0.6, 2.2]), 0.1, 5.3]}
        cameraLookAt={[0.45, -0.2, -0.3]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1, carOffsetY: carY, sheaveSpinRad: -frame * 0.05 })} />
      </BlenderScene3D>
      <CalloutLabel text="BANDUL PENYEIMBANG" tone="blue" delayFrames={8} style={{ position: "absolute", top: 960, right: 56 }} />
      <InfoCard
        label="PENYEIMBANG BEBAN"
        value="≈ 40–50% berat penuh"
        subLine="Motor nggak kerja berat · kabel jauh lebih awet"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S06aSingleCable: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Cuma 1 kabel" headlineAccent="tetap kuat!" eyebrow="FAKTOR KEAMANAN" badgeText="8–12× LIPAT" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 82], [-1.0, 0.8]), 0.9, 4.4]}
        cameraLookAt={[-0.1, 0.7, 0]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1 })} />
      </BlenderScene3D>
      <CalloutLabel text="1 KABEL SAJA CUKUP" delayFrames={8} style={{ position: "absolute", top: 760, left: 64 }} />
    </PaperStage>
  );
};

const S06bLoadCompare: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Kuat tahan" headlineAccent="kabin penuh" eyebrow="FAKTOR KEAMANAN" badgeText="STANDAR EN 81" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 81], [0.8, -0.8]), -0.2, 6.2]}
        cameraLookAt={[0, -0.2, 0]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1 })} />
      </BlenderScene3D>
      <BarComparisonCard
        title="DAYA TAHAN vs BEBAN PENUH"
        items={[
          { label: "BEBAN", percent: 38, color: EXPLAINER_PALETTE.accentRed },
          { label: "1 KABEL", percent: 94, color: EXPLAINER_PALETTE.coolBlue },
        ]}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S07aEmBrake: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Lapis 2:" headlineAccent="rem terbalik" eyebrow="MESIN PENGGERAK ATAS" badgeText="LAPIS 2" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 84], [-1.1, 0.9]), 2.1, 3.6]}
        cameraLookAt={[0.15, 1.9, -0.2]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1, sheaveSpinRad: frame * 0.08, brakeClamp: 0 })} />
      </BlenderScene3D>
      <CalloutLabel text="MOTOR & RODA MESIN" delayFrames={10} style={{ position: "absolute", top: 700, left: 64 }} />
    </PaperStage>
  );
};

const S07bEmBrakeExplain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Rem elektro-" headlineAccent="magnetik" eyebrow="MESIN PENGGERAK ATAS" badgeText="FAIL-SAFE" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 84], [0.9, 1.6]), 2.15, 3.4]}
        cameraLookAt={[0.18, 1.92, -0.2]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1, sheaveSpinRad: frame * 0.08, brakeClamp: 0 })} />
      </BlenderScene3D>
      <InfoCard
        label="CARA KERJA TERBALIK"
        value="Listrik = buka rem"
        subLine="Selama listrik nyala, magnet menahan pegas agar terbuka"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S08aPowerCut: React.FC = () => {
  const frame = useCurrentFrame();
  const clamp = interpolate(frame, [24, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Pas mati lampu:" headlineAccent="otomatis ngunci!" eyebrow="FAIL-SAFE BRAKE" badgeText="MATI LAMPU" badgeTone="red" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 91], [1.4, 0.1]), 2.15, 3.2]}
        cameraLookAt={[0.18, 1.92, -0.2]}
      >
        <BlenderModel
          src={SHAFT_MODEL}
          matteEditorial
          parts={shaftParts({ frontOpen: 1, brakeClamp: clamp, sheaveSpinRad: frame < 34 ? frame * 0.08 : 34 * 0.08 })}
        />
      </BlenderScene3D>
      <GaugeCard
        label="ARUS LISTRIK SOLENOID"
        fromProgress={0.85}
        toProgress={0.05}
        leftLabel="MATI (NGUNCI)"
        midLabel="TRANSISI"
        rightLabel="NYALA (BUKA)"
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S08bPowerCutLocked: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Pegas langsung" headlineAccent="jepit roda!" eyebrow="FAIL-SAFE BRAKE" badgeText="TERKUNCI" badgeTone="red" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 91], [0.1, -0.9]), 2.15, 3.3]}
        cameraLookAt={[0.18, 1.92, -0.2]}
      >
        <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1, brakeClamp: 1 })} />
      </BlenderScene3D>
      <InfoCard
        label="STATUS RODA MESIN"
        value="Berhenti total"
        subLine="Mati lampu bikin lift berhenti diam, bukan meluncur"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S09WorstCase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const snapped = frame >= 24;
  const pop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 10, stiffness: 220 } });
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Gimana kalau" headlineAccent="semua putus?" eyebrow="SKENARIO TERBURUK" badgeText="DARURAT" badgeTone="red" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 135], [-1.0, 1.0]), 0.15, 6.2]}
        cameraLookAt={[0, -0.15, 0]}
      >
        <BlenderModel
          src={SHAFT_MODEL}
          matteEditorial
          parts={shaftParts({
            frontOpen: 1,
            cablesVisible: !snapped,
            carOffsetY: interpolate(frame, [24, 135], [0, -0.65], { extrapolateLeft: "clamp" }),
          })}
        />
      </BlenderScene3D>
      {snapped ? (
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 0,
            right: 0,
            textAlign: "center",
            transform: `rotate(-7deg) scale(${interpolate(pop, [0, 1], [0.5, 1])})`,
            fontFamily: INTER_TIGHT,
            fontWeight: 900,
            fontSize: 124,
            color: EXPLAINER_PALETTE.paper,
            WebkitTextStroke: `7px ${EXPLAINER_PALETTE.accentRed}`,
            letterSpacing: "-0.04em",
          }}
        >
          KLAK!
        </div>
      ) : null}
    </PaperStage>
  );
};

const S10aGovernorIntro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Lapis 3:" headlineAccent="governor" eyebrow="PENGATUR KECEPATAN" badgeText="LAPIS 3" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 79], [-0.9, 0.7]), 1.35, 4.4]}
        cameraLookAt={[0, 1.05, 0]}
      >
        <BlenderModel src={SAFETY_MODEL} matteEditorial parts={safetyGearParts({ govSpinRad: frame * 0.06 })} />
      </BlenderScene3D>
      <CalloutLabel text="RODA GOVERNOR" delayFrames={8} style={{ position: "absolute", top: 690, left: 64 }} />
    </PaperStage>
  );
};

const S10bGovernorTop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Terpasang di" headlineAccent="puncak lorong" eyebrow="PENGATUR KECEPATAN" badgeText="MEKANIS" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 79], [0.7, 1.3]), 1.35, 4.8]}
        cameraLookAt={[0, 1.15, 0]}
      >
        <BlenderModel src={SAFETY_MODEL} matteEditorial parts={safetyGearParts({ govSpinRad: frame * 0.07 })} />
      </BlenderScene3D>
      <InfoCard
        label="FUNGSI GOVERNOR"
        value="Sensor kecepatan mekanis"
        subLine="Memantau laju kabin terus-menerus tanpa butuh listrik"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S11SeparateRope: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Ada kabel" headlineAccent="terpisah" eyebrow="KABEL GOVERNOR" badgeText="INDEPENDEN" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 144], [-2.1, -1.3]), interpolate(frame, [0, 144], [0.9, -0.4]), 4.8]}
        cameraLookAt={[-0.75, 0, 0]}
      >
        <BlenderModel
          src={SHAFT_MODEL}
          matteEditorial
          parts={shaftParts({ frontOpen: 1, cablesVisible: false, carOffsetY: interpolate(frame, [0, 144], [0.1, -0.45]) })}
        />
      </BlenderScene3D>
      <CalloutLabel text="KABEL GOVERNOR (TERPISAH)" tone="blue" delayFrames={10} style={{ position: "absolute", top: 720, left: 56 }} />
      <InfoCard
        label="JIKA KABEL UTAMA PUTUS"
        value="Kabel governor tetap utuh"
        subLine="Ikut berputar seiring kecepatan turun kabin tiap detik"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S12aOverspeed: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Turun +25%" headlineAccent="terlalu cepat!" eyebrow="DETEKSI OVERSPEED" badgeText="+25% LIMIT" badgeTone="red" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 108], [-0.8, 0.8]), 0.95, 3.0]}
        cameraLookAt={[0, 0.88, 0]}
      >
        <BlenderModel
          src={SAFETY_MODEL}
          matteEditorial
          parts={safetyGearParts({ govSpinRad: frame * 0.16, flyout: interpolate(frame, [0, 108], [0.1, 0.6]) })}
        />
      </BlenderScene3D>
      <GaugeCard
        label="KECEPATAN TURUN KABIN"
        fromProgress={0.38}
        toProgress={0.94}
        leftLabel="NORMAL"
        midLabel="BATAS AMAN"
        rightLabel="+25% OVERSPEED"
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S12bCentrifugal: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Gaya sentrifugal" headlineAccent="lempar bandul!" eyebrow="DETEKSI OVERSPEED" badgeText="SENTRIFUGAL" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 108], [0.8, -0.4]), 0.95, 2.8]}
        cameraLookAt={[0, 0.88, 0]}
      >
        <BlenderModel
          src={SAFETY_MODEL}
          matteEditorial
          parts={safetyGearParts({ govSpinRad: frame * 0.22, flyout: interpolate(frame, [0, 108], [0.6, 1]) })}
        />
      </BlenderScene3D>
      <CalloutLabel text="BANDUL SENTRIFUGAL" tone="red" delayFrames={8} style={{ position: "absolute", top: 690, right: 64 }} />
    </PaperStage>
  );
};

const S13GovernorLock: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Roda governor" headlineAccent="langsung ngunci!" eyebrow="PENGUNCI MENDADAK" badgeText="TERKUNCI" badgeTone="red" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 130], [-0.4, 0.9]), 0.85, 3.2]}
        cameraLookAt={[0, 0.85, 0]}
      >
        <BlenderModel src={SAFETY_MODEL} matteEditorial parts={safetyGearParts({ govSpinRad: 0.5, flyout: 1 })} />
      </BlenderScene3D>
      <InfoCard
        label="STATUS GOVERNOR"
        value="Roda & kabel terkunci mati"
        subLine="Kabel pengaman berhenti mendadak saat kabin masih turun"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S14aLinkagePull: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Tarikan kabel" headlineAccent="angkat tuas!" eyebrow="AKTIVASI REM BAJI" badgeText="MEKANIS" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 89], [-1.1, 0.5]), interpolate(frame, [0, 89], [0.4, -0.2]), 3.9]}
        cameraLookAt={[0, -0.1, 0]}
      >
        <BlenderModel
          src={SAFETY_MODEL}
          matteEditorial
          parts={safetyGearParts({ flyout: 1, wedgeEngage: interpolate(frame, [0, 89], [0, 0.55]) })}
        />
      </BlenderScene3D>
      <CalloutLabel text="TUAS PENGUNGKIT" delayFrames={8} style={{ position: "absolute", top: 720, left: 64 }} />
    </PaperStage>
  );
};

const S14bUnderCarGear: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Aktifkan rem" headlineAccent="jepit baji" eyebrow="BAWAH LANTAI LIFT" badgeText="SAFETY GEAR" badgeTone="red" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 88], [0.5, 1.3]), -0.25, 4.5]}
        cameraLookAt={[0, -0.45, 0]}
      >
        <BlenderModel
          src={SAFETY_MODEL}
          matteEditorial
          parts={safetyGearParts({ flyout: 1, wedgeEngage: interpolate(frame, [0, 88], [0.55, 0.85]) })}
        />
      </BlenderScene3D>
      <InfoCard
        label="LOKASI MEKANISME"
        value="Di bawah lantai kabin"
        subLine="Tuas langsung mendorong baji baja naik ke rel pemandu"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S15aWedgeBite: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Dua baji baja" headlineAccent="gigit rel!" eyebrow="REM JEPIT BAJI" badgeText="LOCKED" badgeTone="red" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 84], [-1.0, 0.6]), -0.35, 4.2]}
        cameraLookAt={[0, -0.48, 0]}
      >
        <BlenderModel
          src={SAFETY_MODEL}
          matteEditorial
          parts={safetyGearParts({ flyout: 1, wedgeEngage: interpolate(frame, [0, 30], [0.8, 1], { extrapolateRight: "clamp" }) })}
        />
      </BlenderScene3D>
      <CalloutLabel text="REL PEMANDU BAJA" tone="blue" delayFrames={6} style={{ position: "absolute", top: 650, right: 64 }} />
      <CalloutLabel text="BAJI PENJEPIT" tone="red" delayFrames={16} style={{ position: "absolute", top: 1120, left: 64 }} />
    </PaperStage>
  );
};

const S15bLeftRightGrip: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Kiri & kanan" headlineAccent="jepit sekuat tenaga" eyebrow="REM JEPIT BAJI" badgeText="GESEKAN TINGGI" badgeTone="red" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 84], [0.6, 1.4]), -0.35, 4.4]}
        cameraLookAt={[0, -0.45, 0]}
      >
        <BlenderModel src={SAFETY_MODEL} matteEditorial parts={safetyGearParts({ flyout: 1, wedgeEngage: 1 })} />
      </BlenderScene3D>
      <InfoCard
        label="GAYA CENGKERAM"
        value="Kabin berhenti halus"
        subLine="Dua baji bergerigi mengunci kedua sisi rel lorong"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S16SelfTightening: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Makin berat," headlineAccent="makin kencang!" eyebrow="PRINSIP BAJI MERUNCING" badgeText="SELF-LOCKING" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 149], [-1.3, 1.3]), -0.3, 4.5]}
        cameraLookAt={[0, -0.42, 0]}
      >
        <BlenderModel src={SAFETY_MODEL} matteEditorial parts={safetyGearParts({ flyout: 1, wedgeEngage: 1 })} />
      </BlenderScene3D>
      <InfoCard
        label="EFEK GRAVITASI"
        value="Berat kabin = tenaga rem"
        subLine="Gravitasi justru memaksa baji masuk makin dalam ke rongga sempit"
        accentColor={EXPLAINER_PALETTE.accentRed}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S17aOtisHistory: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Temuan Elisha" headlineAccent="Otis · 1852" eyebrow="SEJARAH TEKNIK" badgeText="170+ TAHUN" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 91], [-1.4, 0.2]), 0.1, 4.6]}
        cameraLookAt={[0, -0.05, 0]}
      >
        <BlenderModel src={SAFETY_MODEL} matteEditorial parts={safetyGearParts({ flyout: 1, wedgeEngage: 1 })} />
      </BlenderScene3D>
      <InfoCard
        label="ELISHA GRAVES OTIS"
        value="1852 · Crystal Palace"
        subLine="Mendemokan langsung dengan memotong kabel lift yang ia naiki"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S17bZeroElectricity: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Murni mekanis" headlineAccent="tanpa listrik!" eyebrow="PRINSIP KEAMANAN" badgeText="0% LISTRIK" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 91], [0.2, 1.6]), 0.15, 4.6]}
        cameraLookAt={[0, -0.05, 0]}
      >
        <BlenderModel src={SAFETY_MODEL} matteEditorial parts={safetyGearParts({ flyout: 1, wedgeEngage: 1 })} />
      </BlenderScene3D>
      <InfoCard
        label="KENAPA SUPER ANDAL?"
        value="Nggak butuh sensor/CPU"
        subLine="Fisika murni: sentrifugal + tuas + baji meruncing"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S18PitBuffer: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Lapis 4:" headlineAccent="peredam dasar" eyebrow="BANTALAN TERAKHIR" badgeText="LAPIS 4" badgeTone="orange" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 144], [-1.2, 1.2]), -1.55, 3.6]}
        cameraLookAt={[-0.1, -1.8, 0]}
      >
        <BlenderModel
          src={SHAFT_MODEL}
          matteEditorial
          parts={shaftParts({ frontOpen: 1, carOffsetY: interpolate(frame, [0, 144], [-0.1, -0.35]) })}
        />
      </BlenderScene3D>
      <CalloutLabel text="PEREDAM HIDROLIK" delayFrames={10} style={{ position: "absolute", top: 1210, right: 64 }} />
      <InfoCard
        label="PENGAMAN TERAKHIR"
        value="Piston oli hidrolik"
        subLine="Menyerap benturan di dasar lorong bila kabin melampaui lantai 1"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

const S19Finale: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PaperStage>
      <ExplainerHeader headlineLead="Selamat!" headlineAccent="kamu sudah tahu" eyebrow="4 LAPIS PENGAMAN LIFT" badgeText="AMAN ✓" badgeTone="blue" />
      <BlenderScene3D
        cameraPosition={[interpolate(frame, [0, 138], [-1.4, 1.4]), 0.1, 7.4]}
        cameraLookAt={[0, -0.35, 0]}
      >
        <BlenderModel
          src={SHAFT_MODEL}
          matteEditorial
          parts={shaftParts({ frontOpen: interpolate(frame, [0, 138], [1, 0.55]) })}
        />
      </BlenderScene3D>
      <ChecklistCard
        rows={[
          { text: "4–8 kabel baja paralel (1 cukup)", source: "LAPIS 1" },
          { text: "Rem elektromagnetik fail-safe", source: "LAPIS 2" },
          { text: "Governor + rem jepit baji Otis", source: "LAPIS 3" },
          { text: "Peredam hidrolik dasar lorong", source: "LAPIS 4" },
        ]}
        staggerFrames={14}
        startFrame={6}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

/* -------------------------------------------------------------------------- */
/*                         TIMELINE & SFX WIRING                              */
/* -------------------------------------------------------------------------- */

const LIFT_EXPLAINER_3D_SCENES: VideoSceneSpec[] = [
  { id: "01a-hook", durationInFrames: 89, render: () => <S01aHook /> },
  { id: "01b-hook-drop", durationInFrames: 89, render: () => <S01bHookDrop /> },
  { id: "02a-reality", durationInFrames: 84, render: () => <S02aReality /> },
  { id: "02b-reality-safe", durationInFrames: 84, render: () => <S02bRealitySafe /> },
  { id: "03-kita-bongkar", durationInFrames: 144, render: () => <S03KitaBongkar /> },
  { id: "04a-layer1", durationInFrames: 79, render: () => <S04aLayer1 /> },
  { id: "04b-multi-cable", durationInFrames: 79, render: () => <S04bMultiCable /> },
  { id: "05a-ropes", durationInFrames: 92, render: () => <S05aRopes /> },
  { id: "05b-counterweight", durationInFrames: 91, render: () => <S05bCounterweight /> },
  { id: "06a-single-cable", durationInFrames: 82, render: () => <S06aSingleCable /> },
  { id: "06b-load-compare", durationInFrames: 81, render: () => <S06bLoadCompare /> },
  { id: "07a-em-brake", durationInFrames: 84, render: () => <S07aEmBrake /> },
  { id: "07b-em-brake-explain", durationInFrames: 84, render: () => <S07bEmBrakeExplain /> },
  { id: "08a-power-cut", durationInFrames: 91, render: () => <S08aPowerCut /> },
  { id: "08b-power-cut-locked", durationInFrames: 91, render: () => <S08bPowerCutLocked /> },
  { id: "09-worst-case", durationInFrames: 135, render: () => <S09WorstCase /> },
  { id: "10a-governor-intro", durationInFrames: 79, render: () => <S10aGovernorIntro /> },
  { id: "10b-governor-top", durationInFrames: 79, render: () => <S10bGovernorTop /> },
  { id: "11-separate-rope", durationInFrames: 144, render: () => <S11SeparateRope /> },
  { id: "12a-overspeed", durationInFrames: 108, render: () => <S12aOverspeed /> },
  { id: "12b-centrifugal", durationInFrames: 108, render: () => <S12bCentrifugal /> },
  { id: "13-governor-lock", durationInFrames: 130, render: () => <S13GovernorLock /> },
  { id: "14a-linkage-pull", durationInFrames: 89, render: () => <S14aLinkagePull /> },
  { id: "14b-under-car-gear", durationInFrames: 88, render: () => <S14bUnderCarGear /> },
  { id: "15a-wedge-bite", durationInFrames: 84, render: () => <S15aWedgeBite /> },
  { id: "15b-left-right-grip", durationInFrames: 84, render: () => <S15bLeftRightGrip /> },
  { id: "16-self-tightening", durationInFrames: 149, render: () => <S16SelfTightening /> },
  { id: "17a-otis-history", durationInFrames: 91, render: () => <S17aOtisHistory /> },
  { id: "17b-zero-electricity", durationInFrames: 91, render: () => <S17bZeroElectricity /> },
  { id: "18-pit-buffer", durationInFrames: 144, render: () => <S18PitBuffer /> },
  { id: "19-finale", durationInFrames: 138, render: () => <S19Finale /> },
];

const SFX_CUES: SfxCue[] = [
  { src: `${SFX_BASE}/cable-snap.wav`, atSec: 1.4, volume: 0.34 },
  { src: `${SFX_BASE}/whoosh-open.wav`, atSec: 15.36, volume: 0.32 },
  { src: `${SFX_BASE}/pop-tick.wav`, atSec: 21.6, volume: 0.28 },
  { src: `${SFX_BASE}/metal-clamp.wav`, atSec: 39.6, volume: 0.34 },
  { src: `${SFX_BASE}/cable-snap.wav`, atSec: 45.5, volume: 0.38 },
  { src: `${SFX_BASE}/beep-alarm.wav`, atSec: 60.0, volume: 0.24 },
  { src: `${SFX_BASE}/metal-clamp.wav`, atSec: 66.8, volume: 0.36 },
  { src: `${SFX_BASE}/metal-clamp.wav`, atSec: 77.2, volume: 0.38 },
  { src: `${SFX_BASE}/pop-tick.wav`, atSec: 93.6, volume: 0.28 },
  { src: `${SFX_BASE}/success-chime.wav`, atSec: 98.3, volume: 0.34 },
];

const Lift3DThumbnailHero: React.FC = () => (
  <div style={{ width: 680, height: 760, position: "relative" }}>
    <BlenderScene3D cameraPosition={[1.8, 0.3, 8.6]} cameraLookAt={[0, -0.1, 0]}>
      <BlenderModel src={SHAFT_MODEL} matteEditorial parts={shaftParts({ frontOpen: 1 })} />
    </BlenderScene3D>
  </div>
);

export const LiftKabelPutusExplainer3D: React.FC = () => {
  return (
    <VideoShell
      thumbnail={
        <ThumbnailFrame
          titleLead="Lift nggak jatuh meski"
          titleAccent="kabelnya putus?"
          cueBadge="EXPLAINER 3D"
          hero={<Lift3DThumbnailHero />}
        />
      }
      scenes={LIFT_EXPLAINER_3D_SCENES}
      words={WORDS}
      voiceoverSrc={VO_SRC}
      sfxCues={SFX_CUES}
    />
  );
};
