import { Composition } from "remotion";
import { FPS } from "./core/types";
import {
  MUTILASI_MAHASISWA_UMY_SLEMAN_VIRAL_CASE_TOTAL_FRAMES,
  MutilasiMahasiswaUmySlemanViralCase,
} from "./videos/mutilasi-mahasiswa-umy-sleman-viral-case/MutilasiMahasiswaUmySlemanViralCase";
import {
  BOM_BALI_2002_VIRAL_CASE_TOTAL_FRAMES,
  BomBali2002ViralCase,
} from "./videos/bom-bali-2002-viral-case/BomBali2002ViralCase";
import {
  PRABOWO_SARJANA_PANGAN_VIRAL_CASE_TOTAL_FRAMES,
  PrabowoSarjanaPanganViralCase,
} from "./videos/prabowo-sarjana-pangan-viral-case/PrabowoSarjanaPanganViralCase";
import {
  PEMUDA_BATAM_ETOMIDATE_VIRAL_CASE_TOTAL_FRAMES,
  PemudaBatamEtomidateViralCase,
} from "./videos/pemuda-batam-etomidate-viral-case/PemudaBatamEtomidateViralCase";
import {
  CIKANDE_PABRIK_PERMEN_VIRAL_CASE_TOTAL_FRAMES,
  CikandePabrikPermenViralCase,
} from "./videos/cikande-pabrik-permen-viral-case/CikandePabrikPermenViralCase";
import {
  DIMAS_KANJENG_VIRAL_CASE_TOTAL_FRAMES,
  DimasKanjengViralCase,
} from "./videos/dimas-kanjeng-viral-case/DimasKanjengViralCase";
import {
  ALL_KITS_TOTAL_FRAMES,
  DemoAllKits,
} from "./videos/demo-all-kits/DemoAllKits";
import {
  DEMO_KITABEDAH_TOTAL_FRAMES,
  DemoKitabedahExplainer,
} from "./videos/demo-kitabedah-explainer/DemoKitabedahExplainer";
import {
  GPS_HP_EXPLAINER_TOTAL_FRAMES,
  GpsHpExplainer,
} from "./videos/gps-hp-explainer/GpsHpExplainer";
import {
  GPS_HP_EXPLAINER_3D_TOTAL_FRAMES,
  GpsHpExplainer3D,
} from "./videos/gps-hp-explainer-3d/GpsHpExplainer3D";
import {
  KAMERA_ZOOM_EXPLAINER_TOTAL_FRAMES,
  KameraZoomHpExplainer,
} from "./videos/kamera-zoom-hp-explainer/KameraZoomHpExplainer";
import {
  KAMERA_ZOOM_EXPLAINER_3D_TOTAL_FRAMES,
  KameraZoomHpExplainer3D,
} from "./videos/kamera-zoom-hp-explainer-3d/KameraZoomHpExplainer3D";
import {
  LUBANG_KOMPOS_EXPLAINER_TOTAL_FRAMES,
  LubangKomposExplainer,
} from "./videos/lubang-kompos-explainer/LubangKomposExplainer";
import {
  SABUN_MINYAK_EXPLAINER_TOTAL_FRAMES,
  SabunMinyakExplainer,
} from "./videos/sabun-minyak-explainer/SabunMinyakExplainer";
import {
  SABUN_MINYAK_EXPLAINER_3D_TOTAL_FRAMES,
  SabunMinyakExplainer3D,
} from "./videos/sabun-minyak-explainer-3d/SabunMinyakExplainer3D";
import {
  TOKEN_LISTRIK_EXPLAINER_3D_TOTAL_FRAMES,
  TokenListrikExplainer3D,
} from "./videos/token-listrik-explainer-3d/TokenListrikExplainer3D";
import { TestTumblerObject3D } from "./videos/test-tumbler-object-3d/TestTumblerObject3D";
import { TestTumblerAnatomy3D } from "./videos/test-tumbler-anatomy-3d/TestTumblerAnatomy3D";
import {
  TEST_KIPAS_INDOOR_3D_TOTAL_FRAMES,
  TestKipasIndoor3D,
} from "./videos/test-kipas-indoor-3d/TestKipasIndoor3D";
import {
  TEST_KOLAM_OUTDOOR_3D_TOTAL_FRAMES,
  TestKolamOutdoor3D,
} from "./videos/test-kolam-outdoor-3d/TestKolamOutdoor3D";
import {
  DISPENSER_GALON_BAWAH_EXPLAINER_TOTAL_FRAMES,
  DispenserGalonBawahExplainer,
} from "./videos/dispenser-galon-bawah-explainer/DispenserGalonBawahExplainer";
import {
  DISPENSER_GALON_BAWAH_EXPLAINER_3D_TOTAL_FRAMES,
  DispenserGalonBawahExplainer3D,
} from "./videos/dispenser-galon-bawah-explainer-3d/DispenserGalonBawahExplainer3D";
import {
  KORUPSI_KUOTA_HAJI_INVESTIGATION_TOTAL_FRAMES,
  KorupsiKuotaHajiInvestigation,
} from "./videos/korupsi-kuota-haji-investigation/KorupsiKuotaHajiInvestigation";

import {
  SEPTIC_TANK_EXPLAINER_TOTAL_FRAMES,
  SepticTankExplainer,
} from "./videos/septic-tank-explainer/SepticTankExplainer";
import {
  SEPTIC_TANK_EXPLAINER_3D_TOTAL_FRAMES,
  SepticTankExplainer3D,
} from "./videos/septic-tank-explainer-3d/SepticTankExplainer3D";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="mutilasi-mahasiswa-umy-sleman-viral-case"
        component={MutilasiMahasiswaUmySlemanViralCase}
        durationInFrames={MUTILASI_MAHASISWA_UMY_SLEMAN_VIRAL_CASE_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="bom-bali-2002-viral-case"
        component={BomBali2002ViralCase}
        durationInFrames={BOM_BALI_2002_VIRAL_CASE_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="prabowo-sarjana-pangan-viral-case"
        component={PrabowoSarjanaPanganViralCase}
        durationInFrames={PRABOWO_SARJANA_PANGAN_VIRAL_CASE_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="pemuda-batam-etomidate-viral-case"
        component={PemudaBatamEtomidateViralCase}
        durationInFrames={PEMUDA_BATAM_ETOMIDATE_VIRAL_CASE_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="cikande-pabrik-permen-viral-case"
        component={CikandePabrikPermenViralCase}
        durationInFrames={CIKANDE_PABRIK_PERMEN_VIRAL_CASE_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="dimas-kanjeng-viral-case"
        component={DimasKanjengViralCase}
        durationInFrames={DIMAS_KANJENG_VIRAL_CASE_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="sabun-minyak-explainer"
        component={SabunMinyakExplainer}
        durationInFrames={SABUN_MINYAK_EXPLAINER_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="lubang-kompos-explainer"
        component={LubangKomposExplainer}
        durationInFrames={LUBANG_KOMPOS_EXPLAINER_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="sabun-minyak-explainer-3d"
        component={SabunMinyakExplainer3D}
        durationInFrames={SABUN_MINYAK_EXPLAINER_3D_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="token-listrik-explainer-3d"
        component={TokenListrikExplainer3D}
        durationInFrames={TOKEN_LISTRIK_EXPLAINER_3D_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="kamera-zoom-hp-explainer"
        component={KameraZoomHpExplainer}
        durationInFrames={KAMERA_ZOOM_EXPLAINER_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="kamera-zoom-hp-explainer-3d"
        component={KameraZoomHpExplainer3D}
        durationInFrames={KAMERA_ZOOM_EXPLAINER_3D_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="gps-hp-explainer"
        component={GpsHpExplainer}
        durationInFrames={GPS_HP_EXPLAINER_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="gps-hp-explainer-3d"
        component={GpsHpExplainer3D}
        durationInFrames={GPS_HP_EXPLAINER_3D_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="demo-kitabedah-explainer"
        component={DemoKitabedahExplainer}
        durationInFrames={DEMO_KITABEDAH_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="demo-all-kits"
        component={DemoAllKits}
        durationInFrames={ALL_KITS_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="test-tumbler-object-3d"
        component={TestTumblerObject3D}
        durationInFrames={301}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="test-tumbler-anatomy-3d"
        component={TestTumblerAnatomy3D}
        durationInFrames={301}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="test-kipas-indoor-3d"
        component={TestKipasIndoor3D}
        durationInFrames={TEST_KIPAS_INDOOR_3D_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="test-kolam-outdoor-3d"
        component={TestKolamOutdoor3D}
        durationInFrames={TEST_KOLAM_OUTDOOR_3D_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="dispenser-galon-bawah-explainer"
        component={DispenserGalonBawahExplainer}
        durationInFrames={DISPENSER_GALON_BAWAH_EXPLAINER_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="dispenser-galon-bawah-explainer-3d"
        component={DispenserGalonBawahExplainer3D}
        durationInFrames={DISPENSER_GALON_BAWAH_EXPLAINER_3D_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="korupsi-kuota-haji-investigation"
        component={KorupsiKuotaHajiInvestigation}
        durationInFrames={KORUPSI_KUOTA_HAJI_INVESTIGATION_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="septic-tank-explainer"
        component={SepticTankExplainer}
        durationInFrames={SEPTIC_TANK_EXPLAINER_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="septic-tank-explainer-3d"
        component={SepticTankExplainer3D}
        durationInFrames={SEPTIC_TANK_EXPLAINER_3D_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
