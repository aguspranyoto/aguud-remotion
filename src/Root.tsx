import { Composition } from "remotion";
import { FPS } from "./core/types";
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

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
    </>
  );
};
