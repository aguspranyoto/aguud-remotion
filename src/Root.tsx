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

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
