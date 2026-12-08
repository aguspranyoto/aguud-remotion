import { Easing, interpolate } from "remotion";

export type CameraEaseStyle = "whip" | "smooth" | "snappy" | "linear";

export type CameraKeyframe = {
  frame: number;
  /** World X coordinate centered in viewport (0 = first beat, +width = drag right to next beat) */
  x: number;
  /** World Y coordinate centered in viewport (0 = first row, +height = drag down) */
  y: number;
  /** Zoom factor (1.0 = normal, >1 = zoom in, <1 = zoom out) */
  zoom: number;
  rotateDeg?: number;
  ease?: CameraEaseStyle;
};

export type CameraWorldState = {
  x: number;
  y: number;
  zoom: number;
  rotateDeg: number;
  velocityPx: number;
  blurPx: number;
};

export type DotGridCameraMove =
  | "zoom_in"
  | "zoom_out"
  | "drag_left"
  | "drag_right"
  | "drag_up"
  | "drag_down"
  | "zoom_drag_left"
  | "zoom_drag_right"
  | "hold_breathe";

export type CameraRigState = {
  scale: number;
  translateX: number;
  translateY: number;
  rotateDeg: number;
  blurPx: number;
};

export type CameraRigOptions = {
  zoomAmount?: number;
  zoomFrom?: number;
  zoomTo?: number;
  dragPx?: number;
  dragWidthPx?: number;
  verticalDragPx?: number;
  exitDrag?: "left" | "right" | "up" | "down";
  rotateDeg?: number;
  maxBlurPx?: number;
};

const EASE_MAP: Record<CameraEaseStyle, (t: number) => number> = {
  whip: Easing.bezier(0.78, 0, 0.22, 1),
  snappy: Easing.bezier(0.22, 1, 0.36, 1),
  smooth: Easing.bezier(0.45, 0, 0.55, 1),
  linear: (t: number) => t,
};

function sampleKeyframesRaw(
  frame: number,
  sorted: CameraKeyframe[]
): { x: number; y: number; zoom: number; rotateDeg: number } {
  if (sorted.length === 0) {
    return { x: 0, y: 0, zoom: 1, rotateDeg: 0 };
  }
  const first = sorted[0];
  if (frame <= first.frame) {
    return {
      x: first.x,
      y: first.y,
      zoom: first.zoom,
      rotateDeg: first.rotateDeg ?? 0,
    };
  }
  const last = sorted[sorted.length - 1];
  if (frame >= last.frame) {
    return {
      x: last.x,
      y: last.y,
      zoom: last.zoom,
      rotateDeg: last.rotateDeg ?? 0,
    };
  }

  for (let i = 0; i < sorted.length - 1; i++) {
    const k0 = sorted[i];
    const k1 = sorted[i + 1];
    if (frame >= k0.frame && frame <= k1.frame) {
      const span = Math.max(1, k1.frame - k0.frame);
      const rawT = Math.max(0, Math.min(1, (frame - k0.frame) / span));
      const easeFn = EASE_MAP[k1.ease ?? "whip"];
      const p = easeFn(rawT);
      return {
        x: interpolate(p, [0, 1], [k0.x, k1.x]),
        y: interpolate(p, [0, 1], [k0.y, k1.y]),
        zoom: interpolate(p, [0, 1], [k0.zoom, k1.zoom]),
        rotateDeg: interpolate(p, [0, 1], [k0.rotateDeg ?? 0, k1.rotateDeg ?? 0]),
      };
    }
  }

  return {
    x: last.x,
    y: last.y,
    zoom: last.zoom,
    rotateDeg: last.rotateDeg ?? 0,
  };
}

/**
 * Evaluates a multi-keyframe world camera track on an infinite dot-grid canvas,
 * computing instantaneous velocity and velocity-coupled motion blur.
 */
export function computeCameraTrack(
  frame: number,
  keyframes: CameraKeyframe[],
  options: { maxBlurPx?: number; breathe?: boolean } = {}
): CameraWorldState {
  const maxBlurPx = options.maxBlurPx ?? 3.2;
  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);

  const cur = sampleKeyframesRaw(frame, sorted);
  const prev = sampleKeyframesRaw(Math.max(0, frame - 1), sorted);

  const dx = cur.x - prev.x;
  const dy = cur.y - prev.y;
  const dzoom = cur.zoom - prev.zoom;

  const velocityPx = Math.hypot(dx, dy) + Math.abs(dzoom) * 950;
  const blurPx =
    velocityPx < 2
      ? 0
      : Math.min(maxBlurPx, Math.max(0, (velocityPx - 2) * 0.045));

  if (options.breathe && velocityPx < 1.5) {
    const t = frame / 30;
    return {
      x: cur.x + 2.5 * Math.sin(t * 0.9),
      y: cur.y + 2.0 * Math.cos(t * 1.1),
      zoom: cur.zoom + 0.0035 * Math.sin(t * 1.4),
      rotateDeg: cur.rotateDeg,
      velocityPx,
      blurPx: 0,
    };
  }

  return {
    x: cur.x,
    y: cur.y,
    zoom: cur.zoom,
    rotateDeg: cur.rotateDeg,
    velocityPx,
    blurPx,
  };
}

const WHIP_EASE = EASE_MAP.whip;

function sampleStandaloneRig(
  frame: number,
  durationInFrames: number,
  move: DotGridCameraMove,
  options: CameraRigOptions
): { scale: number; translateX: number; translateY: number; rotateDeg: number } {
  const dur = Math.max(15, durationInFrames);
  const progress = Math.max(0, Math.min(1, frame / dur));
  const eased = WHIP_EASE(progress);

  const zoomAmount = options.zoomAmount ?? 0.24;
  const dragWidthPx = options.dragWidthPx ?? options.dragPx ?? 420;
  const verticalDragPx = options.verticalDragPx ?? 180;
  const baseRotate = options.rotateDeg ?? 0;

  // Optional exit whip-drag in the final 14 frames
  let exitX = 0;
  let exitY = 0;
  if (options.exitDrag && dur > 20) {
    const exitStart = dur - 14;
    if (frame > exitStart) {
      const ep = WHIP_EASE(Math.min(1, (frame - exitStart) / 14));
      if (options.exitDrag === "left") exitX = -dragWidthPx * ep;
      if (options.exitDrag === "right") exitX = dragWidthPx * ep;
      if (options.exitDrag === "up") exitY = -verticalDragPx * ep;
      if (options.exitDrag === "down") exitY = verticalDragPx * ep;
    }
  }

  const t = frame / 30;
  const breatheScale = 0.004 * Math.sin(t * 1.4);
  const breatheX = 3.0 * Math.sin(t * 0.9);
  const breatheY = 2.5 * Math.cos(t * 1.1);

  // Fast whip settle in the first 22 frames for side-to-side drags
  const settleFrames = Math.min(22, Math.round(dur * 0.45));
  const whipIn = WHIP_EASE(Math.max(0, Math.min(1, frame / Math.max(1, settleFrames))));

  switch (move) {
    case "zoom_in": {
      const z0 = options.zoomFrom ?? 1.0;
      const z1 = options.zoomTo ?? 1.0 + zoomAmount;
      return {
        scale: interpolate(eased, [0, 1], [z0, z1]) + breatheScale,
        translateX: breatheX + exitX,
        translateY: breatheY + exitY,
        rotateDeg: baseRotate,
      };
    }
    case "zoom_out": {
      const z0 = options.zoomFrom ?? 1.0 + zoomAmount + 0.04;
      const z1 = options.zoomTo ?? 1.0;
      return {
        scale: interpolate(eased, [0, 1], [z0, z1]) + breatheScale,
        translateX: breatheX + exitX,
        translateY: breatheY + exitY,
        rotateDeg: baseRotate,
      };
    }
    case "drag_left": {
      return {
        scale: 1.04 + breatheScale,
        translateX:
          interpolate(whipIn, [0, 1], [dragWidthPx, 0]) +
          interpolate(eased, [0, 1], [16, -24]) +
          exitX,
        translateY: breatheY + exitY,
        rotateDeg: baseRotate,
      };
    }
    case "drag_right": {
      return {
        scale: 1.04 + breatheScale,
        translateX:
          interpolate(whipIn, [0, 1], [-dragWidthPx, 0]) +
          interpolate(eased, [0, 1], [-16, 24]) +
          exitX,
        translateY: breatheY + exitY,
        rotateDeg: baseRotate,
      };
    }
    case "drag_up": {
      return {
        scale: 1.04 + breatheScale,
        translateX: breatheX + exitX,
        translateY:
          interpolate(whipIn, [0, 1], [verticalDragPx, 0]) +
          interpolate(eased, [0, 1], [14, -18]) +
          exitY,
        rotateDeg: baseRotate,
      };
    }
    case "drag_down": {
      return {
        scale: 1.04 + breatheScale,
        translateX: breatheX + exitX,
        translateY:
          interpolate(whipIn, [0, 1], [-verticalDragPx, 0]) +
          interpolate(eased, [0, 1], [-14, 18]) +
          exitY,
        rotateDeg: baseRotate,
      };
    }
    case "zoom_drag_left": {
      const z0 = options.zoomFrom ?? 1.02;
      const z1 = options.zoomTo ?? 1.02 + zoomAmount;
      return {
        scale: interpolate(eased, [0, 1], [z0, z1]) + breatheScale,
        translateX:
          interpolate(whipIn, [0, 1], [dragWidthPx * 0.85, 0]) +
          interpolate(eased, [0, 1], [14, -22]) +
          exitX,
        translateY: breatheY + exitY,
        rotateDeg: baseRotate,
      };
    }
    case "zoom_drag_right": {
      const z0 = options.zoomFrom ?? 1.02;
      const z1 = options.zoomTo ?? 1.02 + zoomAmount;
      return {
        scale: interpolate(eased, [0, 1], [z0, z1]) + breatheScale,
        translateX:
          interpolate(whipIn, [0, 1], [-dragWidthPx * 0.85, 0]) +
          interpolate(eased, [0, 1], [-14, 22]) +
          exitX,
        translateY: breatheY + exitY,
        rotateDeg: baseRotate,
      };
    }
    case "hold_breathe":
    default: {
      return {
        scale: 1.01 + breatheScale,
        translateX: breatheX * 1.2 + exitX,
        translateY: breatheY * 1.2 + exitY,
        rotateDeg: baseRotate + 0.18 * Math.sin(t * 0.8),
      };
    }
  }
}

/**
 * Computes continuous kinetic camera transforms for standalone `<DotGridStage />`
 * scenes, including snappy side-to-side whip drags and velocity-coupled motion blur.
 */
export function computeCameraRig(
  frame: number,
  durationInFrames: number,
  move: DotGridCameraMove = "zoom_in",
  options: CameraRigOptions = {}
): CameraRigState {
  const maxBlurPx = options.maxBlurPx ?? 3.2;
  const cur = sampleStandaloneRig(frame, durationInFrames, move, options);
  const prev = sampleStandaloneRig(
    Math.max(0, frame - 1),
    durationInFrames,
    move,
    options
  );

  const dx = cur.translateX - prev.translateX;
  const dy = cur.translateY - prev.translateY;
  const dscale = cur.scale - prev.scale;
  const velocityPx = Math.hypot(dx, dy) + Math.abs(dscale) * 950;
  const blurPx =
    velocityPx < 2
      ? 0
      : Math.min(maxBlurPx, Math.max(0, (velocityPx - 2) * 0.045));

  return {
    ...cur,
    blurPx,
  };
}

export function cameraRigToCssTransform(state: CameraRigState): string {
  return `translate3d(${state.translateX.toFixed(2)}px, ${state.translateY.toFixed(2)}px, 0) scale(${state.scale.toFixed(4)}) rotate(${state.rotateDeg.toFixed(3)}deg)`;
}
