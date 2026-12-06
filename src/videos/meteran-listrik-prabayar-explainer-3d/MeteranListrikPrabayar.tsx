import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import rawWhisperData from "../../../public/videos/meteran-listrik-prabayar-explainer-3d/audio/vo/raw_whisper.json";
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
  CalloutLabel,
  ChecklistCard,
  ExplainerHeader,
  EXPLAINER_PALETTE,
  GaugeCard,
  InfoCard,
  PaperStage,
  SpeechBubble,
} from "../../kits/explainer";
import { INTER_TIGHT } from "../../core/fonts";

const METER_MODEL =
  "videos/meteran-listrik-prabayar-explainer-3d/models/prepaid-meter.glb";
const VAULT_MODEL =
  "videos/meteran-listrik-prabayar-explainer-3d/models/crypto-vault.glb";
const VO_SRC =
  "videos/meteran-listrik-prabayar-explainer-3d/audio/audio_concat.wav";
const SFX_BASE = "videos/meteran-listrik-prabayar-explainer-3d/audio/sfx";

const WHISPER_LINES = rawWhisperData as RawWhisperLine[];
const WORDS = parseWhisperLines(WHISPER_LINES);

export const METERAN_TOTAL_FRAMES = totalFramesFromWhisper(WHISPER_LINES);

/** Helper to slide/fade the meter's entire front assembly together cleanly */
function frontAssemblyCutaway(
  slideZ: number,
  opacity: number
): Record<string, PartTransform> {
  const part: PartTransform = {
    positionOffset: [0, 0, slideZ],
    opacity,
    visible: opacity > 0.02,
  };
  return {
    Front_Cover: part,
    LCD_Bezel: part,
    LCD_Screen: part,
    Front_Label: part,
    Keypad_Buttons: part,
    Keypad_Enter: part,
    Keypad_Back: part,
    LED_Collar: part,
    Status_LED: part,
    Front_Screws: part,
  };
}

/* -------------------------------------------------------------------------- */
/*                               30 SCENES (<=5s)                             */
/* -------------------------------------------------------------------------- */

// 01: Hook — Tengah malam meteran bunyi tit-tit-tit (149f)
const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 149], [-1.1, 0.85]);
  const dollyZ = interpolate(frame, [0, 149], [6.4, 5.5]);
  const ledOpacity = Math.sin(frame * 0.55) > 0 ? 1 : 0.35;

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Bunyi tit tit"
        headlineAccent="tengah malam"
        eyebrow="KONDISI · METERAN PRABAYAR"
        badgeText="ILUSTRASI 3D"
        badgeTone="orange"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.65, dollyZ]}
        cameraLookAt={[0, 0.25, 0]}
      >
        <BlenderModel
          src={METER_MODEL}
          matteEditorial
          parts={{
            Status_LED: { opacity: ledOpacity },
          }}
        />
      </BlenderScene3D>
      <InfoCard
        label="SALDO LISTRIK"
        value="4,2 kWh"
        subLine="Alarm bunyi · buru-buru ketik 20 digit token"
        accentColor={EXPLAINER_PALETTE.accentRed}
        delayFrames={8}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 02a: Anehnya, nggak punya Wi-Fi, nggak ada SIM card (82f)
const Scene02aNoWifi: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 82], [0.85, 1.55]);
  const dollyZ = interpolate(frame, [0, 82], [5.5, 5.1]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Nggak ada"
        headlineAccent="internetnya?"
        eyebrow="PERTANYAAN"
        badgeText="OFFLINE"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.5, dollyZ]}
        cameraLookAt={[0, 0.28, 0]}
      >
        <BlenderModel src={METER_MODEL} matteEditorial />
      </BlenderScene3D>
      <div
        style={{
          position: "absolute",
          top: 325,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <SpeechBubble text="Ada Wi-Fi?" tailSide="left" delayFrames={6} />
        <SpeechBubble text="Pakai SIM card?" tailSide="right" delayFrames={22} />
      </div>
    </PaperStage>
  );
};

// 02b: Sama sekali nggak nyambung internet (81f)
const Scene02bOffline: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 81], [-1.7, -0.9]);
  const dollyZ = interpolate(frame, [0, 81], [5.4, 4.9]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Nol sinyal,"
        headlineAccent="100% offline"
        eyebrow="PERTANYAAN"
        badgeText="TANPA SERVER"
        badgeTone="red"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.4, dollyZ]}
        cameraLookAt={[0, 0.26, 0]}
      >
        <BlenderModel src={METER_MODEL} matteEditorial />
      </BlenderScene3D>
      <InfoCard
        label="KONEKSI JARINGAN"
        value="Tidak Ada"
        subLine="Tanpa Wi-Fi · tanpa kartu SIM · tanpa kabel data"
        accentColor={EXPLAINER_PALETTE.accentRed}
        delayFrames={6}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 03: Terus gimana dia tahu valid? Kita bongkar. (139f)
const Scene03Question: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const orbitX = interpolate(frame, [0, 139], [-0.9, 1.0]);
  const dollyZ = interpolate(frame, [0, 139], [5.8, 4.9]);
  const loosen = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const slideZ = interpolate(loosen, [0, 1], [0, 0.28]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Gimana tahu"
        headlineAccent="token valid?"
        eyebrow="KITA BONGKAR"
        badgeText="20 DIGIT"
        badgeTone="yellow"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.65, dollyZ]}
        cameraLookAt={[0, 0.2, 0]}
      >
        <BlenderModel
          src={METER_MODEL}
          matteEditorial
          parts={frontAssemblyCutaway(slideZ, 1)}
        />
      </BlenderScene3D>
      <CalloutLabel
        text="BUKA CASING →"
        tone="yellow"
        delayFrames={92}
        style={{ position: "absolute", right: 72, top: 470 }}
      />
    </PaperStage>
  );
};

// 04: Hero 3D Cutaway — Rahasianya ada di chip kriptografi kecil (149f)
const Scene04Cutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const orbitX = interpolate(frame, [0, 149], [1.1, -0.85]);
  const dollyZ = interpolate(frame, [0, 149], [6.2, 5.3]);

  const open = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 20, stiffness: 95 },
  });
  const slideZ = interpolate(open, [0, 1], [0.24, 0.95]);
  const coverOpacity = interpolate(open, [0, 1], [0.95, 0.1]);
  const chipPulse = 1 + 0.08 * Math.sin(frame * 0.25);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Isinya:"
        headlineAccent="chip kriptografi"
        eyebrow="CUTAWAY 3D · BAGIAN DALAM"
        badgeText="OFFLINE IC"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.45, dollyZ]}
        cameraLookAt={[0, 0.22, 0]}
      >
        <BlenderModel
          src={METER_MODEL}
          matteEditorial
          parts={{
            ...frontAssemblyCutaway(slideZ, coverOpacity),
            Crypto_Chip: { scale: chipPulse },
            Chip_Core: { scale: chipPulse },
          }}
        />
      </BlenderScene3D>
      <CalloutLabel
        number={1}
        text="CHIP KRIPTOGRAFI"
        tone="yellow"
        delayFrames={24}
        style={{ position: "absolute", left: 68, top: 360 }}
      />
      <CalloutLabel
        number={2}
        text="PCB UTAMA"
        tone="blue"
        delayFrames={44}
        style={{ position: "absolute", right: 68, top: 445 }}
      />
    </PaperStage>
  );
};

// 05: Sebelum dipasang, chip ditanam 1 kunci rahasia unik (139f)
const Scene05SecretKey: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 139], [-1.3, 1.1]);
  const dollyZ = interpolate(frame, [0, 139], [4.9, 4.1]);
  const keyFloat = Math.sin(frame * 0.08) * 0.08;
  const keyRotY = interpolate(frame, [0, 139], [-0.25, 0.35]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Kunci rahasia"
        headlineAccent="sejak pabrik"
        eyebrow="DECODER KEY · UNIK PER METER"
        badgeText="64-BIT KEY"
        badgeTone="yellow"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.4, dollyZ]}
        cameraLookAt={[0, 0.25, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Token_Shell: { visible: false },
            CRC_Seal: { visible: false },
            Secret_Key: {
              positionOffset: [0, keyFloat, 0],
              rotationOffset: [0, keyRotY, 0],
            },
          }}
        />
      </BlenderScene3D>
      <InfoCard
        label="KUNCI RAHASIA CHIP"
        value="Unik 1 Meteran"
        subLine="Ditanam sebelum meteran dipasang di dinding rumah"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        delayFrames={10}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 06: Kunci cuma dimiliki 2 pihak: meteranmu & server PLN (139f)
const Scene06TwoParties: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 139], [1.1, -1.0]);
  const dollyZ = interpolate(frame, [0, 139], [4.5, 4.0]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Cuma dipegang"
        headlineAccent="dua pihak"
        eyebrow="SHARED SECRET KEY"
        badgeText="SIMETRIS"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.35, dollyZ]}
        cameraLookAt={[0, 0.32, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Token_Shell: { visible: false },
            CRC_Seal: { visible: false },
          }}
        />
      </BlenderScene3D>
      <div
        style={{
          position: "absolute",
          top: 315,
          left: 64,
          right: 64,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        <InfoCard
          label="PIHAK 1"
          value="Meteranmu"
          subLine="Tersimpan aman di chip"
          accentColor={EXPLAINER_PALETTE.coolBlue}
          delayFrames={8}
        />
        <InfoCard
          label="PIHAK 2"
          value="Server PLN"
          subLine="Terikat nomor meter"
          accentColor={EXPLAINER_PALETTE.accentRed}
          delayFrames={24}
        />
      </div>
    </PaperStage>
  );
};

// 07a: Standar global bernama STS (96f)
const Scene07aSTS: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 96], [-1.2, 0.7]);
  const dollyZ = interpolate(frame, [0, 96], [4.7, 4.1]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Standar global"
        headlineAccent="STS"
        eyebrow="STANDARD TRANSFER SPECIFICATION"
        badgeText="IEC 62055-41"
        badgeTone="orange"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.25, dollyZ]}
        cameraLookAt={[0, 0.35, 0]}
      >
        <BlenderModel src={VAULT_MODEL} matteEditorial />
      </BlenderScene3D>
      <InfoCard
        label="STANDAR INTERNASIONAL"
        value="IEC 62055-41"
        subLine="Dipakai jutaan meteran prabayar di seluruh dunia"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        delayFrames={8}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 07b: Tetap aman meski offline (96f)
const Scene07bOfflineSafe: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 96], [0.7, 1.5]);
  const dollyZ = interpolate(frame, [0, 96], [4.1, 4.6]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Transaksi aman"
        headlineAccent="tanpa sinyal"
        eyebrow="ARSITEKTUR OFFLINE"
        badgeText="KRIPTOGRAFI"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.35, dollyZ]}
        cameraLookAt={[0, 0.3, 0]}
      >
        <BlenderModel src={VAULT_MODEL} matteEditorial />
      </BlenderScene3D>
      <CalloutLabel
        number={1}
        text="TANPA INTERNET"
        tone="yellow"
        delayFrames={6}
        style={{ position: "absolute", left: 68, top: 350 }}
      />
      <CalloutLabel
        number={2}
        text="ANTI PEMALSUAN"
        tone="blue"
        delayFrames={24}
        style={{ position: "absolute", right: 68, top: 435 }}
      />
    </PaperStage>
  );
};

// 08a: 20 digit itu sebenarnya... (79f)
const Scene08aTwentyDigits: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 79], [-0.9, 0.5]);
  const dollyZ = interpolate(frame, [0, 79], [4.4, 3.8]);
  const liftY = interpolate(frame, [0, 79], [0, 0.14]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="20 digit"
        headlineAccent="bukan acak"
        eyebrow="STRUKTUR TOKEN"
        badgeText="PAKET DATA"
        badgeTone="orange"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.15, dollyZ]}
        cameraLookAt={[0, 0.5, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Token_Shell: { positionOffset: [0, liftY, 0] },
            CRC_Seal: { positionOffset: [0, liftY, 0] },
          }}
        />
      </BlenderScene3D>
      <InfoCard
        label="CONTOH TOKEN LISTRIK"
        value="4512 8890 1234 5678 9012"
        subLine="20 angka desimal hasil enkripsi biner"
        accentColor={EXPLAINER_PALETTE.ink}
        delayFrames={6}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 08b: Paket data 66-bit yang sudah dikunci (80f)
const Scene08b66Bit: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 80], [0.5, 1.35]);
  const dollyZ = interpolate(frame, [0, 80], [3.8, 3.4]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Paket data"
        headlineAccent="66-bit terkunci"
        eyebrow="STRUKTUR TOKEN STS"
        badgeText="66-BIT"
        badgeTone="red"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.05, dollyZ]}
        cameraLookAt={[0, 0.55, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Token_Shell: { positionOffset: [0, 0.14, 0] },
            CRC_Seal: { positionOffset: [0, 0.14, 0] },
          }}
        />
      </BlenderScene3D>
      <InfoCard
        label="UKURAN PAYLOAD"
        value="66 Bit Data"
        subLine="64 bit dienkripsi + 2 bit kelas perintah"
        accentColor={EXPLAINER_PALETTE.accentRed}
        delayFrames={6}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 09a: Di dalamnya ada jumlah kWh & catatan waktu (105f)
const Scene09aPayload1: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 105], [-1.1, 0.6]);
  const dollyZ = interpolate(frame, [0, 105], [4.8, 4.3]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Isi di dalam"
        headlineAccent="paket 66-bit"
        eyebrow="ANATOMI TOKEN"
        badgeText="3 DATA INTI"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.25, dollyZ]}
        cameraLookAt={[0, 0.48, 0]}
      >
        <BlenderModel src={VAULT_MODEL} matteEditorial />
      </BlenderScene3D>
      <ChecklistCard
        rows={[
          { text: "Jumlah kWh yang dibeli", source: "16-BIT" },
          { text: "Catatan waktu pembuatan (TID)", source: "24-BIT" },
        ]}
        startFrame={10}
        staggerFrames={36}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 09b: Dan kode pengaman bernama CRC (106f)
const Scene09bPayloadCRC: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 106], [0.6, 1.45]);
  const dollyZ = interpolate(frame, [0, 106], [4.3, 3.6]);
  const sealPulse = 1 + 0.09 * Math.sin(frame * 0.25);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Plus segel"
        headlineAccent="kode CRC"
        eyebrow="CYCLIC REDUNDANCY CHECK"
        badgeText="16-BIT CRC"
        badgeTone="red"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.15, dollyZ]}
        cameraLookAt={[0.15, 0.55, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            CRC_Seal: { scale: sealPulse },
          }}
        />
      </BlenderScene3D>
      <ChecklistCard
        rows={[
          { text: "Jumlah kWh yang dibeli", source: "16-BIT" },
          { text: "Catatan waktu pembuatan (TID)", source: "24-BIT" },
          { text: "Kode pengaman CRC", source: "16-BIT" },
        ]}
        startFrame={0}
        staggerFrames={12}
        style={{ position: "absolute", top: 305, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 10a: Server PLN mengacak pakai kunci rahasia khusus nomor meteranmu (96f)
const Scene10aEncrypt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const orbitX = interpolate(frame, [0, 96], [-1.0, 0.7]);
  const lockAnim = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 18, stiffness: 110 },
  });
  const keyRot = interpolate(lockAnim, [0, 1], [0, Math.PI * 0.5]);
  const keyLift = interpolate(lockAnim, [0, 1], [0, 0.35]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Diacak pakai"
        headlineAccent="kunci unikmu"
        eyebrow="ENKRIPSI SERVER PLN"
        badgeText="STEP 1"
        badgeTone="orange"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.3, 4.3]}
        cameraLookAt={[0, 0.38, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Secret_Key: {
              positionOffset: [0, keyLift, 0],
              rotationOffset: [keyRot, 0, 0],
            },
          }}
        />
      </BlenderScene3D>
      <CalloutLabel
        number={1}
        text="SERVER PLN MENGUNCI DATA"
        tone="yellow"
        delayFrames={10}
        style={{ position: "absolute", left: 68, top: 345 }}
      />
    </PaperStage>
  );
};

// 10b: Lalu mengubahnya jadi 20 angka (96f)
const Scene10bOutput20: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 96], [0.7, 1.4]);
  const dollyZ = interpolate(frame, [0, 96], [4.3, 3.9]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Jadilah"
        headlineAccent="20 angka token"
        eyebrow="OUTPUT KE PEMBELI"
        badgeText="SIAP KETIK"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.2, dollyZ]}
        cameraLookAt={[0, 0.45, 0]}
      >
        <BlenderModel src={VAULT_MODEL} matteEditorial />
      </BlenderScene3D>
      <InfoCard
        label="HASIL ENKRIPSI"
        value="20 Digit Desimal"
        subLine="Dikirim ke struk / aplikasi untuk diketik di meteran"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        delayFrames={6}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 11a: Begitu kamu pencet tombol masuk... (91f)
const Scene11aPressEnter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const orbitX = interpolate(frame, [0, 91], [-0.8, 0.6]);
  const dollyZ = interpolate(frame, [0, 91], [4.8, 4.1]);
  const press = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 220 },
  });
  const btnPushZ = interpolate(press, [0, 0.5, 1], [0, -0.06, -0.02]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Pencet tombol"
        headlineAccent="masuk"
        eyebrow="INPUT KEYPAD METERAN"
        badgeText="STEP 2"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.25, dollyZ]}
        cameraLookAt={[0.1, -0.1, 0]}
      >
        <BlenderModel
          src={METER_MODEL}
          matteEditorial
          parts={{
            Keypad_Enter: { positionOffset: [0, 0, btnPushZ] },
          }}
        />
      </BlenderScene3D>
      <CalloutLabel
        text="TOMBOL ENTER"
        tone="blue"
        delayFrames={18}
        style={{ position: "absolute", right: 72, top: 380 }}
      />
    </PaperStage>
  );
};

// 11b: Chip langsung membuka acakan pakai kunci miliknya (91f)
const Scene11bDecrypt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const orbitX = interpolate(frame, [0, 91], [0.9, -0.7]);
  const drop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const tokenDropY = interpolate(drop, [0, 1], [0.1, -0.52]);
  const keyRot = interpolate(drop, [0, 1], [Math.PI * 0.5, 0]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Dibuka langsung"
        headlineAccent="di dalam chip"
        eyebrow="DEKRIPSI OFFLINE"
        badgeText="0,1 DETIK"
        badgeTone="yellow"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.35, 4.2]}
        cameraLookAt={[0, 0.25, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Token_Shell: { positionOffset: [0, tokenDropY, 0] },
            CRC_Seal: { positionOffset: [0, tokenDropY, 0] },
            Secret_Key: { rotationOffset: [keyRot, 0, 0] },
          }}
        />
      </BlenderScene3D>
      <CalloutLabel
        text="KUNCI COCOK → TERBUKA"
        tone="yellow"
        delayFrames={16}
        style={{ position: "absolute", left: 68, top: 350 }}
      />
    </PaperStage>
  );
};

// 12a: Cek 1 — Salah ketik 1 angka atau pakai token tetangga (84f)
const Scene12aCheck1Typo: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 84], [-1.0, 0.4]);
  const shakeX = Math.sin(frame * 1.1) * 0.08;

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Cek 1: salah"
        headlineAccent="satu angka?"
        eyebrow="VALIDASI KUNCI & CRC"
        badgeText="CEK PERTAMA"
        badgeTone="red"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.25, 4.3]}
        cameraLookAt={[0, 0.35, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Token_Shell: { positionOffset: [shakeX, 0, 0] },
            CRC_Seal: { positionOffset: [shakeX, 0, 0], scale: 1.12 },
          }}
        />
      </BlenderScene3D>
      <InfoCard
        label="SKENARIO SALAH"
        value="Salah 1 Digit"
        subLine="Atau mencoba pakai token milik meteran tetangga"
        accentColor={EXPLAINER_PALETTE.accentRed}
        delayFrames={6}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 12b: Hasil bukaannya langsung berantakan (84f)
const Scene12bScrambled: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 84], [0.4, 1.3]);
  const tilt = interpolate(frame, [0, 84], [0.05, 0.28]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Hasil bukaan"
        headlineAccent="berantakan"
        eyebrow="AVALANCHE EFFECT"
        badgeText="CRC GAGAL"
        badgeTone="red"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.2, 4.1]}
        cameraLookAt={[0, 0.38, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Token_Shell: { rotationOffset: [0, 0, tilt] },
            CRC_Seal: { rotationOffset: [0, 0, -tilt], scale: 1.15 },
          }}
        />
      </BlenderScene3D>
      <CalloutLabel
        text="DEKRIPSI ACAK-ACAKAN ✕"
        tone="red"
        delayFrames={8}
        style={{ position: "absolute", left: 68, top: 350 }}
      />
    </PaperStage>
  );
};

// 13: Kode CRC nggak cocok, layar langsung nolak tanpa nanya server (135f)
const Scene13RejectLCD: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 135], [0.8, -0.8]);
  const dollyZ = interpolate(frame, [0, 135], [5.2, 4.4]);
  const ledBlink = Math.sin(frame * 0.7) > 0 ? 1 : 0.3;

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Layar langsung"
        headlineAccent="nolak otomatis"
        eyebrow="PENOLAKAN OFFLINE"
        badgeText="GAGAL / PERIKSA"
        badgeTone="red"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.55, dollyZ]}
        cameraLookAt={[0, 0.35, 0]}
      >
        <BlenderModel
          src={METER_MODEL}
          matteEditorial
          parts={{
            Status_LED: { opacity: ledBlink },
          }}
        />
      </BlenderScene3D>
      <InfoCard
        label="PESAN LAYAR LCD"
        value="GAGAL / PERIKSA"
        subLine="CRC tidak cocok · ditolak lokal tanpa kontak server"
        accentColor={EXPLAINER_PALETTE.accentRed}
        delayFrames={8}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 14a: Cek 2 — Chip mengecek catatan waktu token (86f)
const Scene14aCheck2TID: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 86], [-1.2, 0.2]);
  const dollyZ = interpolate(frame, [0, 86], [4.6, 3.8]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Cek 2: cek"
        headlineAccent="catatan waktu"
        eyebrow="TOKEN IDENTIFIER (TID)"
        badgeText="CEK KEDUA"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.45, dollyZ]}
        cameraLookAt={[0, 0.1, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Token_Shell: { visible: false },
            CRC_Seal: { visible: false },
            Secret_Key: { positionOffset: [0, 0.3, 0], opacity: 0.45 },
          }}
        />
      </BlenderScene3D>
      <CalloutLabel
        number={2}
        text="CEK TIMESTAMP (TID)"
        tone="blue"
        delayFrames={8}
        style={{ position: "absolute", left: 68, top: 350 }}
      />
    </PaperStage>
  );
};

// 14b: Di memorinya yang menyimpan puluhan token terakhir (87f)
const Scene14bMemory: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 87], [0.2, 1.3]);
  const dollyZ = interpolate(frame, [0, 87], [3.8, 4.3]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Disimpan di"
        headlineAccent="memori chip"
        eyebrow="RIWAYAT TOKEN TERAKHIR"
        badgeText="ANTI-REPLAY"
        badgeTone="yellow"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.35, dollyZ]}
        cameraLookAt={[0, 0.15, 0]}
      >
        <BlenderModel
          src={VAULT_MODEL}
          matteEditorial
          parts={{
            Token_Shell: { visible: false },
            CRC_Seal: { visible: false },
            Secret_Key: { visible: false },
          }}
        />
      </BlenderScene3D>
      <InfoCard
        label="MEMORI INTERNAL"
        value="~50 Token Terakhir"
        subLine="Setiap TID token yang berhasil langsung dicatat chip"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        delayFrames={6}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 15a: Kalau catatan waktu sudah pernah dipakai sebelumnya... (79f)
const Scene15aReuseAsk: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 79], [-1.0, 0.4]);
  const dollyZ = interpolate(frame, [0, 79], [5.4, 4.9]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Pakai token"
        headlineAccent="lama lagi?"
        eyebrow="UJI COBA REUSE"
        badgeText="DUPLIKAT"
        badgeTone="orange"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.5, dollyZ]}
        cameraLookAt={[0, 0.25, 0]}
      >
        <BlenderModel src={METER_MODEL} matteEditorial />
      </BlenderScene3D>
      <SpeechBubble
        text="Ketik ulang struk bulan lalu ah..."
        tailSide="left"
        delayFrames={8}
        style={{ position: "absolute", top: 330, left: 68 }}
      />
    </PaperStage>
  );
};

// 15b: Token langsung ditolak biar nggak bisa dipakai ulang (79f)
const Scene15bReuseRejected: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 79], [0.4, 1.25]);
  const dollyZ = interpolate(frame, [0, 79], [4.9, 4.4]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Langsung"
        headlineAccent="ditolak!"
        eyebrow="PROTEKSI ANTI-REPLAY"
        badgeText="USED / GAGAL"
        badgeTone="red"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.55, dollyZ]}
        cameraLookAt={[0, 0.25, 0]}
      >
        <BlenderModel
          src={METER_MODEL}
          matteEditorial
          parts={{
            Status_LED: { opacity: Math.sin(frame * 0.8) > 0 ? 1 : 0.3 },
          }}
        />
      </BlenderScene3D>
      <CalloutLabel
        text="TOKEN SUDAH TERPAKAI ✕"
        tone="red"
        delayFrames={8}
        style={{ position: "absolute", left: 68, top: 350 }}
      />
    </PaperStage>
  );
};

// 16a: Kalau 2 cek lolos, saldo kWh langsung bertambah (120f)
const Scene16aCreditAdded: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 120], [-0.9, 0.7]);
  const dollyZ = interpolate(frame, [0, 120], [5.8, 5.2]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Dua cek lolos,"
        headlineAccent="saldo masuk!"
        eyebrow="VALIDASI BERHASIL"
        badgeText="BENAR ✓"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.4, dollyZ]}
        cameraLookAt={[0, 0.28, 0]}
      >
        <BlenderModel
          src={METER_MODEL}
          matteEditorial
          parts={{
            ...frontAssemblyCutaway(0.9, 0.08),
            Chip_Core: { scale: 1.15 },
          }}
        />
      </BlenderScene3D>
      <InfoCard
        label="SALDO BERTAMBAH"
        value="+50,4 kWh"
        subLine="CRC cocok ✓ · TID baru ✓ · saldo ditulis ke memori"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        delayFrames={8}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 16b: Saklar relay tetap nyambung & bunyi berisik berhenti (120f)
const Scene16bRelayBuzzer: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 120], [0.7, -0.7]);
  const dollyZ = interpolate(frame, [0, 120], [5.4, 4.8]);
  const relayPulse = 1 + 0.07 * Math.sin(frame * 0.25);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Relay nyambung,"
        headlineAccent="alarm diam"
        eyebrow="EKSEKUSI PERANGKAT KERAS"
        badgeText="LISTRIK AMAN"
        badgeTone="yellow"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.15, dollyZ]}
        cameraLookAt={[0, 0.05, 0]}
      >
        <BlenderModel
          src={METER_MODEL}
          matteEditorial
          parts={{
            ...frontAssemblyCutaway(0.95, 0.06),
            Relay_Switch: { scale: relayPulse },
          }}
        />
      </BlenderScene3D>
      <CalloutLabel
        number={1}
        text="SAKLAR RELAY NYAMBUNG"
        tone="blue"
        delayFrames={10}
        style={{ position: "absolute", left: 68, top: 345 }}
      />
      <CalloutLabel
        number={2}
        text="BUZZER BERHENTI"
        tone="yellow"
        delayFrames={32}
        style={{ position: "absolute", right: 68, top: 430 }}
      />
    </PaperStage>
  );
};

// 17a: Makanya nebak 20 angka acak hampir mustahil (91f)
const Scene17aMythGuess: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 91], [-1.1, 0.7]);
  const dollyZ = interpolate(frame, [0, 91], [4.6, 4.1]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Nebak acak?"
        headlineAccent="Hampir mustahil"
        eyebrow="KEAMANAN KRIPTOGRAFI"
        badgeText="MITOS"
        badgeTone="red"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.3, dollyZ]}
        cameraLookAt={[0, 0.35, 0]}
      >
        <BlenderModel src={VAULT_MODEL} matteEditorial />
      </BlenderScene3D>
      <GaugeCard
        label="TINGKAT KESULITAN MENEBAK TOKEN"
        fromProgress={0.18}
        toProgress={0.96}
        leftLabel="MUDAH"
        midLabel="SULIT"
        rightLabel="MUSTAHIL"
        delayFrames={8}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 17b: Apalagi setiap meteran punya kunci beda-beda (91f)
const Scene17bUniqueKeys: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 91], [0.7, 1.5]);
  const dollyZ = interpolate(frame, [0, 91], [4.1, 4.6]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Tiap meteran"
        headlineAccent="beda kunci"
        eyebrow="DECODER KEY UNIK"
        badgeText="1 : 65.536+"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 1.35, dollyZ]}
        cameraLookAt={[0, 0.35, 0]}
      >
        <BlenderModel src={VAULT_MODEL} matteEditorial />
      </BlenderScene3D>
      <InfoCard
        label="PELUANG LOLOS CRC ACAK"
        value="1 : 65.536"
        subLine="Dan kunci rahasia tiap rumah benar-benar unik"
        accentColor={EXPLAINER_PALETTE.accentRed}
        delayFrames={6}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

// 18a: Finale part 1 — Front_Cover closes smoothly back on (100f)
const Scene18aFinaleReassemble: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const orbitX = interpolate(frame, [0, 100], [1.1, -0.4]);
  const dollyZ = interpolate(frame, [0, 100], [4.8, 5.5]);
  const close = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 90 },
  });
  const slideZ = interpolate(close, [0, 1], [1.2, 0]);
  const opacity = interpolate(close, [0, 1], [0.25, 1]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Selamat!"
        headlineAccent="kamu sudah tahu"
        eyebrow="RINGKASAN · METERAN PRABAYAR"
        badgeText="SELESAI ✓"
        badgeTone="yellow"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.55, dollyZ]}
        cameraLookAt={[0, 0.22, 0]}
      >
        <BlenderModel
          src={METER_MODEL}
          matteEditorial
          parts={frontAssemblyCutaway(slideZ, opacity)}
        />
      </BlenderScene3D>
    </PaperStage>
  );
};

// 18b: Finale part 2 — Clean pull-back on assembled meter (100f)
const Scene18bFinaleClose: React.FC = () => {
  const frame = useCurrentFrame();
  const orbitX = interpolate(frame, [0, 100], [-0.4, 0.5]);
  const dollyZ = interpolate(frame, [0, 100], [5.5, 6.2]);

  return (
    <PaperStage>
      <ExplainerHeader
        headlineLead="Selamat!"
        headlineAccent="kamu sudah tahu"
        eyebrow="TOKEN 20 DIGIT VALID TANPA INTERNET"
        badgeText="STS OFFLINE"
        badgeTone="blue"
      />
      <BlenderScene3D
        cameraPosition={[orbitX, 0.55, dollyZ]}
        cameraLookAt={[0, 0.22, 0]}
      >
        <BlenderModel src={METER_MODEL} matteEditorial />
      </BlenderScene3D>
      <InfoCard
        label="KUNCI UTAMANYA"
        value="Chip + Kunci Rahasia"
        subLine="Dekripsi lokal · Cek CRC · Cek riwayat TID"
        accentColor={EXPLAINER_PALETTE.coolBlue}
        delayFrames={6}
        style={{ position: "absolute", top: 315, left: 64, right: 64 }}
      />
    </PaperStage>
  );
};

/* -------------------------------------------------------------------------- */
/*                      SCENE TIMELINE & SFX CUES                             */
/* -------------------------------------------------------------------------- */

export const METERAN_SCENES: VideoSceneSpec[] = [
  { id: "01-hook-alarm", durationInFrames: 149, render: () => <Scene01Hook /> },
  { id: "02a-no-wifi", durationInFrames: 82, render: () => <Scene02aNoWifi /> },
  { id: "02b-offline", durationInFrames: 81, render: () => <Scene02bOffline /> },
  { id: "03-question", durationInFrames: 139, render: () => <Scene03Question /> },
  { id: "04-cutaway-chip", durationInFrames: 149, render: () => <Scene04Cutaway /> },
  { id: "05-secret-key", durationInFrames: 139, render: () => <Scene05SecretKey /> },
  { id: "06-two-parties", durationInFrames: 139, render: () => <Scene06TwoParties /> },
  { id: "07a-sts-standard", durationInFrames: 96, render: () => <Scene07aSTS /> },
  { id: "07b-offline-safe", durationInFrames: 96, render: () => <Scene07bOfflineSafe /> },
  { id: "08a-20-digits", durationInFrames: 79, render: () => <Scene08aTwentyDigits /> },
  { id: "08b-66-bit", durationInFrames: 80, render: () => <Scene08b66Bit /> },
  { id: "09a-payload-kwh", durationInFrames: 105, render: () => <Scene09aPayload1 /> },
  { id: "09b-payload-crc", durationInFrames: 106, render: () => <Scene09bPayloadCRC /> },
  { id: "10a-server-encrypt", durationInFrames: 96, render: () => <Scene10aEncrypt /> },
  { id: "10b-output-20", durationInFrames: 96, render: () => <Scene10bOutput20 /> },
  { id: "11a-press-enter", durationInFrames: 91, render: () => <Scene11aPressEnter /> },
  { id: "11b-chip-decrypt", durationInFrames: 91, render: () => <Scene11bDecrypt /> },
  { id: "12a-check1-typo", durationInFrames: 84, render: () => <Scene12aCheck1Typo /> },
  { id: "12b-scrambled", durationInFrames: 84, render: () => <Scene12bScrambled /> },
  { id: "13-reject-lcd", durationInFrames: 135, render: () => <Scene13RejectLCD /> },
  { id: "14a-check2-tid", durationInFrames: 86, render: () => <Scene14aCheck2TID /> },
  { id: "14b-memory", durationInFrames: 87, render: () => <Scene14bMemory /> },
  { id: "15a-reuse-ask", durationInFrames: 79, render: () => <Scene15aReuseAsk /> },
  { id: "15b-reuse-reject", durationInFrames: 79, render: () => <Scene15bReuseRejected /> },
  { id: "16a-credit-added", durationInFrames: 120, render: () => <Scene16aCreditAdded /> },
  { id: "16b-relay-buzzer", durationInFrames: 120, render: () => <Scene16bRelayBuzzer /> },
  { id: "17a-myth-guess", durationInFrames: 91, render: () => <Scene17aMythGuess /> },
  { id: "17b-unique-keys", durationInFrames: 91, render: () => <Scene17bUniqueKeys /> },
  { id: "18a-finale-close", durationInFrames: 100, render: () => <Scene18aFinaleReassemble /> },
  { id: "18b-finale-end", durationInFrames: 100, render: () => <Scene18bFinaleClose /> },
];

const SFX_CUES: SfxCue[] = [
  { src: `${SFX_BASE}/beep-alarm.wav`, atSec: 1.5, volume: 0.28 },
  { src: `${SFX_BASE}/whoosh-open.wav`, atSec: 15.1, volume: 0.35 },
  { src: `${SFX_BASE}/pop-tick.wav`, atSec: 20.2, volume: 0.32 },
  { src: `${SFX_BASE}/pop-tick.wav`, atSec: 41.3, volume: 0.30 },
  { src: `${SFX_BASE}/pop-tick.wav`, atSec: 44.8, volume: 0.30 },
  { src: `${SFX_BASE}/whoosh-open.wav`, atSec: 48.2, volume: 0.32 },
  { src: `${SFX_BASE}/pop-tick.wav`, atSec: 55.2, volume: 0.32 },
  { src: `${SFX_BASE}/whoosh-open.wav`, atSec: 57.6, volume: 0.32 },
  { src: `${SFX_BASE}/error-buzz.wav`, atSec: 66.3, volume: 0.30 },
  { src: `${SFX_BASE}/error-buzz.wav`, atSec: 79.1, volume: 0.30 },
  { src: `${SFX_BASE}/success-chime.wav`, atSec: 82.0, volume: 0.34 },
  { src: `${SFX_BASE}/whoosh-open.wav`, atSec: 95.8, volume: 0.30 },
  { src: `${SFX_BASE}/success-chime.wav`, atSec: 96.2, volume: 0.30 },
];

/** Editorial thumbnail hero badge for Frame 0 */
const MeterThumbnailHero: React.FC = () => (
  <div
    style={{
      width: 410,
      height: 540,
      borderRadius: 34,
      backgroundColor: EXPLAINER_PALETTE.cardWhite,
      border: `5px solid ${EXPLAINER_PALETTE.outline}`,
      boxShadow: "18px 18px 0px rgba(30,30,30,0.16)",
      padding: 34,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    {/* Top LED + LCD */}
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: "0.12em",
            color: EXPLAINER_PALETTE.eyebrowGrey,
          }}
        >
          kWh PRABAYAR
        </div>
        <div
          style={{
            width: 24,
            height: 24,
            borderRadius: 999,
            backgroundColor: EXPLAINER_PALETTE.accentRed,
            border: `3px solid ${EXPLAINER_PALETTE.outline}`,
          }}
        />
      </div>

      <div
        style={{
          width: "100%",
          height: 120,
          borderRadius: 16,
          backgroundColor: "#A6BFD1",
          border: `4px solid ${EXPLAINER_PALETTE.outline}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
        }}
      >
        <div
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 900,
            fontSize: 44,
            letterSpacing: "0.06em",
            color: EXPLAINER_PALETTE.inkStrong,
          }}
        >
          20 DIGIT
        </div>
        <div
          style={{
            fontFamily: INTER_TIGHT,
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: "0.14em",
            color: EXPLAINER_PALETTE.outline,
          }}
        >
          OFFLINE · VALID ✓
        </div>
      </div>
    </div>

    {/* 3x4 Keypad */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 14,
        width: "86%",
      }}
    >
      {Array.from({ length: 12 }).map((_, idx) => {
        const bg =
          idx === 9
            ? EXPLAINER_PALETTE.highlightYellow
            : idx === 11
              ? EXPLAINER_PALETTE.coolBlue
              : "#4B5253";
        return (
          <div
            key={idx}
            style={{
              height: 46,
              borderRadius: 10,
              backgroundColor: bg,
              border: `3px solid ${EXPLAINER_PALETTE.outline}`,
            }}
          />
        );
      })}
    </div>
  </div>
);

export const MeteranListrikPrabayar: React.FC = () => {
  return (
    <VideoShell
      thumbnail={
        <ThumbnailFrame
          titleLead="Meteran listrik tahu token"
          titleAccent="tanpa internet?"
          cueBadge="EXPLAINER 3D"
          hero={<MeterThumbnailHero />}
        />
      }
      scenes={METERAN_SCENES}
      words={WORDS}
      voiceoverSrc={VO_SRC}
      sfxCues={SFX_CUES}
    />
  );
};
