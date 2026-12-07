import { useCurrentFrame } from "remotion";

/**
 * Quantizes the 30 fps timeline to stepped stop-motion cadence (~10–12 fps on 2s–3s),
 * matching the physical rostrum-camera feel measured in ref.mp4.
 */
export const quantizeFrame = (frame: number, step = 3): number => {
  if (step <= 1) return frame;
  return Math.floor(frame / step) * step;
};

export const useSteppedFrame = (step = 3): number => {
  const frame = useCurrentFrame();
  return quantizeFrame(frame, step);
};

/**
 * Stepped 0 -> 1 progress for physical paper entrances (snappy ease-out quantized on 3s).
 */
export const steppedProgress = (
  frame: number,
  startFrame: number,
  durationFrames = 12,
  step = 3
): number => {
  const qFrame = quantizeFrame(frame, step);
  if (qFrame < startFrame) return 0;
  const raw = Math.min(1, (qFrame - startFrame) / Math.max(1, durationFrames));
  // Cubic ease-out for tactile stop-motion settle
  return 1 - Math.pow(1 - raw, 3);
};

/**
 * Subtle hand-shot micro-jitter (rotation deg & xy px) at low stepped cadence (~6 fps).
 */
export const microPaperJitter = (
  frame: number,
  seed = 1,
  step = 5
): { rot: number; dx: number; dy: number } => {
  const tick = Math.floor(frame / step);
  const s1 = Math.sin(tick * 12.9898 + seed * 78.233) * 43758.5453;
  const s2 = Math.sin(tick * 93.9898 + seed * 19.137) * 24634.6345;
  const n1 = (s1 - Math.floor(s1)) * 2 - 1;
  const n2 = (s2 - Math.floor(s2)) * 2 - 1;
  return {
    rot: n1 * 0.35,
    dx: n2 * 0.9,
    dy: n1 * 0.7,
  };
};
