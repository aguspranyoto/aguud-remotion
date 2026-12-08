import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CameraKeyframe,
  cameraRigToCssTransform,
  computeCameraRig,
  computeCameraTrack,
  DotGridCameraMove,
} from "./cameraRig";
import { DOT_GRID_PALETTE } from "./dotGridPalette";

type InfiniteDotGridLayerProps = {
  width: number;
  height: number;
  gridSpacing: number;
  chromaticAberration: boolean;
  /** CSS/SVG patternTransform aligning the infinite dot grid 1:1 to world camera */
  patternTransform: string;
  idSuffix: string;
};

const InfiniteDotGridLayer: React.FC<InfiniteDotGridLayerProps> = ({
  width,
  height,
  gridSpacing,
  chromaticAberration,
  patternTransform,
  idSuffix,
}) => {
  const patternId = `infinite-dot-grid-${gridSpacing}-${chromaticAberration ? "rgb" : "mono"}-${idSuffix}`;
  const inkFilterId = `faded-ink-filter-${idSuffix}`;
  const half = gridSpacing / 2;

  return (
    <svg
      width={width}
      height={height}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      <defs>
        <filter id={inkFilterId} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.16"
            numOctaves="3"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feGaussianBlur stdDeviation="0.45" />
        </filter>
        <pattern
          id={patternId}
          width={gridSpacing}
          height={gridSpacing}
          patternUnits="userSpaceOnUse"
          patternTransform={patternTransform}
        >
          {/* Faded broken-ink graph hairlines centered in tile */}
          <path
            d={`M 0 ${half} L ${gridSpacing} ${half} M ${half} 0 L ${half} ${gridSpacing}`}
            fill="none"
            stroke={DOT_GRID_PALETTE.gridLine}
            strokeWidth="1.2"
            strokeDasharray="7 3 13 4 4 3"
            opacity={0.62}
          />
          {/* Subtle RGB print misregistration on intersection dots */}
          {chromaticAberration ? (
            <>
              <circle
                cx={half + 1.7}
                cy={half}
                r={2.8}
                fill={DOT_GRID_PALETTE.chromaticRed}
              />
              <circle
                cx={half - 1.7}
                cy={half}
                r={2.8}
                fill={DOT_GRID_PALETTE.chromaticCyan}
              />
            </>
          ) : null}
          {/* Faded analog intersection dot */}
          <circle
            cx={half}
            cy={half}
            r={3.1}
            fill={DOT_GRID_PALETTE.gridDot}
            opacity={0.82}
          />
        </pattern>
      </defs>
      <rect
        width={width}
        height={height}
        fill={`url(#${patternId})`}
        filter={`url(#${inkFilterId})`}
      />
    </svg>
  );
};

const PaperFinishOverlay: React.FC<{ width: number; height: number; idSuffix: string }> = ({
  width,
  height,
  idSuffix,
}) => {
  const grainId = `dot-grid-paper-grain-${idSuffix}`;
  return (
    <>
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: `radial-gradient(ellipse at 50% 48%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 56%, ${DOT_GRID_PALETTE.paperVignette} 100%)`,
        }}
      />
      <svg
        width={width}
        height={height}
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.045,
          pointerEvents: "none",
          mixBlendMode: "multiply",
        }}
      >
        <filter id={grainId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={width} height={height} filter={`url(#${grainId})`} />
      </svg>
    </>
  );
};

export type DotGridWorldCanvasProps = {
  /** Multi-keyframe world camera path (x, y, zoom) across the infinite dot-grid canvas */
  keyframes: CameraKeyframe[];
  gridSpacing?: number;
  chromaticAberration?: boolean;
  enableMotionBlur?: boolean;
  maxBlurPx?: number;
  breathe?: boolean;
  paperColor?: string;
  children: React.ReactNode;
};

/**
 * Primary 1:1 infinite dot-grid world canvas.
 * Place `<DotGridBeat x={...} y={...}>` children anywhere in world space and animate
 * the camera across them with zoom-ins, zoom-outs, and full side-to-side whip drags.
 */
export const DotGridWorldCanvas: React.FC<DotGridWorldCanvasProps> = ({
  keyframes,
  gridSpacing = 84,
  chromaticAberration = true,
  enableMotionBlur = true,
  maxBlurPx = 3.2,
  breathe = false,
  paperColor = DOT_GRID_PALETTE.paperBase,
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const cam = computeCameraTrack(frame, keyframes, { maxBlurPx, breathe });
  const cx = width / 2;
  const cy = height / 2;

  // Lock infinite dot-grid pattern 1:1 to world (x, y, zoom, rotateDeg)
  const patternTransform = `translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${cam.zoom.toFixed(4)}) rotate(${cam.rotateDeg.toFixed(3)}) translate(${(-cam.x).toFixed(2)}, ${(-cam.y).toFixed(2)})`;
  const worldTransform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) scale(${cam.zoom.toFixed(4)}) rotate(${cam.rotateDeg.toFixed(3)}deg) translate3d(${(-cam.x).toFixed(2)}px, ${(-cam.y).toFixed(2)}px, 0)`;

  const blurFilter =
    enableMotionBlur && cam.blurPx > 0.15
      ? `blur(${cam.blurPx.toFixed(2)}px)`
      : undefined;

  return (
    <AbsoluteFill style={{ backgroundColor: paperColor, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: blurFilter,
          willChange: "transform, filter",
        }}
      >
        <InfiniteDotGridLayer
          width={width}
          height={height}
          gridSpacing={gridSpacing}
          chromaticAberration={chromaticAberration}
          patternTransform={patternTransform}
          idSuffix="world"
        />

        {/* World Space Container */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 0,
            height: 0,
            transformOrigin: "0 0",
            transform: worldTransform,
          }}
        >
          {children}
        </div>
      </div>

      <PaperFinishOverlay width={width} height={height} idSuffix="world" />
    </AbsoluteFill>
  );
};

export type DotGridBeatProps = {
  /** World X center coordinate of this beat */
  x: number;
  /** World Y center coordinate of this beat */
  y: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/**
 * Places a documentary beat centered at world coordinates (x, y) inside `<DotGridWorldCanvas />`.
 */
export const DotGridBeat: React.FC<DotGridBeatProps> = ({
  x,
  y,
  width: customWidth,
  height: customHeight,
  style,
  children,
}) => {
  const { width: compW, height: compH } = useVideoConfig();
  const w = customWidth ?? compW;
  const h = customHeight ?? compH;

  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export type DotGridStageProps = {
  /** Camera motion across the dot-grid canvas (zoom in, zoom out, side-to-side drag) */
  cameraMove?: DotGridCameraMove;
  /** Extra zoom delta (default 0.24) */
  zoomAmount?: number;
  zoomFrom?: number;
  zoomTo?: number;
  /** Lateral drag distance in px (default 420) */
  dragPx?: number;
  dragWidthPx?: number;
  exitDrag?: "left" | "right" | "up" | "down";
  enableMotionBlur?: boolean;
  maxBlurPx?: number;
  /** Dot-grid cell size in px (default 84) */
  gridSpacing?: number;
  /** Enable subtle 1px RGB print chromatic fringe on grid dots (default true) */
  chromaticAberration?: boolean;
  /** Optional custom paper base color override */
  paperColor?: string;
  children?: React.ReactNode;
};

/**
 * Standalone archival dot-grid paper stage for single-scene Sequences.
 * Uses the infinite dot-grid renderer and velocity-coupled motion blur so every
 * zoom_in, zoom_out, and side-to-side drag moves seamlessly with the paper grid.
 */
export const DotGridStage: React.FC<DotGridStageProps> = ({
  cameraMove = "zoom_in",
  zoomAmount = 0.24,
  zoomFrom,
  zoomTo,
  dragPx,
  dragWidthPx = 420,
  exitDrag,
  enableMotionBlur = true,
  maxBlurPx = 3.2,
  gridSpacing = 84,
  chromaticAberration = true,
  paperColor = DOT_GRID_PALETTE.paperBase,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();

  const cam = computeCameraRig(frame, durationInFrames, cameraMove, {
    zoomAmount,
    zoomFrom,
    zoomTo,
    dragPx,
    dragWidthPx,
    exitDrag,
    maxBlurPx,
  });

  const cx = width / 2;
  const cy = height / 2;
  const patternTransform = `translate(${(cx + cam.translateX).toFixed(2)}, ${(cy + cam.translateY).toFixed(2)}) scale(${cam.scale.toFixed(4)}) rotate(${cam.rotateDeg.toFixed(3)}) translate(${(-cx).toFixed(2)}, ${(-cy).toFixed(2)})`;
  const blurFilter =
    enableMotionBlur && cam.blurPx > 0.15
      ? `blur(${cam.blurPx.toFixed(2)}px)`
      : undefined;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: paperColor,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: blurFilter,
          willChange: "transform, filter",
        }}
      >
        <InfiniteDotGridLayer
          width={width}
          height={height}
          gridSpacing={gridSpacing}
          chromaticAberration={chromaticAberration}
          patternTransform={patternTransform}
          idSuffix="stage"
        />

        {/* Moving Camera Rig Content Container */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformOrigin: "50% 50%",
            transform: cameraRigToCssTransform(cam),
          }}
        >
          <AbsoluteFill>{children}</AbsoluteFill>
        </div>
      </div>

      <PaperFinishOverlay width={width} height={height} idSuffix="stage" />
    </AbsoluteFill>
  );
};
