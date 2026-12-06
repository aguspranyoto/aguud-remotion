import { Composition } from "remotion";
import { FPS } from "./core/types";
import {
  ALL_KITS_TOTAL_FRAMES,
  DemoAllKits,
} from "./videos/demo-all-kits/DemoAllKits";
import {
  DEMO_TOTAL_FRAMES,
  DemoExplainer3D,
} from "./videos/demo-explainer-3d/DemoExplainer3D";
import {
  METERAN_TOTAL_FRAMES,
  MeteranListrikPrabayar,
} from "./videos/meteran-listrik-prabayar-explainer-3d/MeteranListrikPrabayar";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="meteran-listrik-prabayar-explainer-3d"
        component={MeteranListrikPrabayar}
        durationInFrames={METERAN_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="demo-explainer-3d"
        component={DemoExplainer3D}
        durationInFrames={DEMO_TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="demo-explainer-3d-landscape"
        component={DemoExplainer3D}
        durationInFrames={DEMO_TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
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
