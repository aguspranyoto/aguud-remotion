import { interpolate } from "remotion";

export type VoxCameraMove =
  | "static"
  | "push_in"
  | "pull_out"
  | "pan"
  | "tilt"
  | "parallax";

export type VoxEntranceMode = "fly_in" | "slap" | "drop" | "pop_settle";

export type VoxEntranceOptions = {
  mode?: VoxEntranceMode;
  from?: "L" | "R" | "T" | "B";
  delayFrames?: number;
  durationFrames?: number;
  baseRotate?: number;
  baseScale?: number;
  spinDeg?: number;
  distancePx?: number;
};

export type VoxTransformState = {
  translateX: number;
  translateY: number;
  scale: number;
  rotate: number;
  opacity: number;
};

const clamp01 = (p: number) => Math.max(0, Math.min(1, p));

export function easeOutCubic(p: number): number {
  const t = clamp01(p);
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Paper-snap overshoot easing (ported from vox-director/scripts/motion.py ease("back")).
 */
export function easeBack(p: number): number {
  const t = clamp01(p);
  const s = 1.70158;
  const q = t - 1;
  return 1 + (s + 1) * q * q * q + s * q * q;
}

/**
 * Drop-in bounce easing (ported from vox-director/scripts/motion.py ease("bounce")).
 */
export function easeBounce(p: number): number {
  let t = clamp01(p);
  if (t < 1 / 2.75) return 7.5625 * t * t;
  if (t < 2 / 2.75) {
    t -= 1.5 / 2.75;
    return 7.5625 * t * t + 0.75;
  }
  if (t < 2.5 / 2.75) {
    t -= 2.25 / 2.75;
    return 7.5625 * t * t + 0.9375;
  }
  t -= 2.625 / 2.75;
  return 7.5625 * t * t + 0.984375;
}

/**
 * Deterministic element entrance helper (ported from vox-director/scripts/motion.py:
 * fly_in, slap, drop, pop_settle).
 */
export function computeEntrance(
  frame: number,
  {
    mode = "fly_in",
    from = "B",
    delayFrames = 4,
    durationFrames = 14,
    baseRotate = 0,
    baseScale = 1,
    spinDeg = 8,
    distancePx = 420,
  }: VoxEntranceOptions = {}
): VoxTransformState {
  const local = frame - delayFrames;
  if (local < 0) {
    return {
      translateX: 0,
      translateY: 0,
      scale: baseScale,
      rotate: baseRotate,
      opacity: 0,
    };
  }

  const raw = clamp01(local / Math.max(1, durationFrames));

  if (mode === "slap") {
    const e = easeBack(raw);
    const scale = baseScale * (1.42 + (1 - 1.42) * e);
    const opacity = clamp01(raw * 5);
    return {
      translateX: 0,
      translateY: 0,
      scale,
      rotate: baseRotate + (1 - e) * spinDeg,
      opacity,
    };
  }

  if (mode === "pop_settle") {
    const e = easeOutCubic(raw);
    const scale = baseScale * (1.28 + (1 - 1.28) * e);
    const opacity = clamp01(raw * 6);
    return {
      translateX: 0,
      translateY: 0,
      scale,
      rotate: baseRotate + (1 - e) * spinDeg,
      opacity,
    };
  }

  if (mode === "drop") {
    const e = easeBounce(raw);
    const translateY = -distancePx * (1 - e);
    const opacity = clamp01(raw * 4);
    return {
      translateX: 0,
      translateY,
      scale: baseScale,
      rotate: baseRotate + (1 - e) * (spinDeg * 0.5),
      opacity,
    };
  }

  // fly_in (default)
  const e = easeBack(raw);
  const startOffset =
    from === "L"
      ? { x: -distancePx, y: 0 }
      : from === "R"
        ? { x: distancePx, y: 0 }
        : from === "T"
          ? { x: 0, y: -distancePx }
          : { x: 0, y: distancePx };

  const opacity = clamp01(raw * 4);
  return {
    translateX: startOffset.x * (1 - e),
    translateY: startOffset.y * (1 - e),
    scale: baseScale,
    rotate: baseRotate + (1 - e) * spinDeg,
    opacity,
  };
}

/**
 * Continuous low-frequency sway & scale-breath once settled (ported from motion.py
 * Layer.draw(): s *= 1 + pulse * sin(t * 2.1); r += sway * sin(t * 1.3)).
 */
export function computeBreathing(
  frame: number,
  seed = 1,
  swayDeg = 0.75,
  pulseAmp = 0.012
): { rotateDelta: number; scaleMult: number } {
  const t = frame / 30 + seed * 0.73;
  return {
    rotateDelta: swayDeg * Math.sin(t * 1.3),
    scaleMult: 1 + pulseAmp * Math.sin(t * 2.1),
  };
}

/**
 * Exponential-decay impact camera shake (ported from motion.py cam()).
 */
export function impactShake(
  frame: number,
  impactFrame = 6,
  ampPx = 10
): { x: number; y: number } {
  const dt = (frame - impactFrame) / 30;
  if (dt < 0 || dt > 0.5) return { x: 0, y: 0 };
  const decay = Math.exp(-dt * 9);
  return {
    x: ampPx * decay * Math.sin(dt * 48),
    y: ampPx * 0.7 * decay * Math.cos(dt * 42),
  };
}

/**
 * Flat-safe 2D camera move (ported from beat-layer.md: static | push_in | pull_out | pan | tilt | parallax).
 */
export function computeCameraMove(
  frame: number,
  durationInFrames: number,
  move: VoxCameraMove = "push_in"
): { scale: number; translateX: number; translateY: number } {
  const dur = Math.max(30, durationInFrames);
  if (move === "static") {
    return { scale: 1, translateX: 0, translateY: 0 };
  }
  if (move === "pull_out") {
    return {
      scale: interpolate(frame, [0, dur], [1.055, 1.0], {
        extrapolateRight: "clamp",
      }),
      translateX: 0,
      translateY: 0,
    };
  }
  if (move === "pan") {
    return {
      scale: 1.04,
      translateX: interpolate(frame, [0, dur], [16, -16], {
        extrapolateRight: "clamp",
      }),
      translateY: 0,
    };
  }
  if (move === "tilt") {
    return {
      scale: 1.04,
      translateX: 0,
      translateY: interpolate(frame, [0, dur], [14, -14], {
        extrapolateRight: "clamp",
      }),
    };
  }
  if (move === "parallax") {
    return {
      scale: interpolate(frame, [0, dur], [1.02, 1.045], {
        extrapolateRight: "clamp",
      }),
      translateX: interpolate(frame, [0, dur], [-8, 8], {
        extrapolateRight: "clamp",
      }),
      translateY: interpolate(frame, [0, dur], [6, -6], {
        extrapolateRight: "clamp",
      }),
    };
  }
  // push_in
  return {
    scale: interpolate(frame, [0, dur], [1.0, 1.048], {
      extrapolateRight: "clamp",
    }),
    translateX: 0,
    translateY: 0,
  };
}
