import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ARCHIVAL_SURFACES, ARCHIVAL_SWATCHES } from "./palette";
import { steppedProgress } from "./stopMotion";

export type DossierSurface =
  | "manila"
  | "kraft"
  | "newsprint"
  | "map"
  | "tray"
  | "darkDesk";

export type DossierStageProps = {
  /** Preset archival surface (defaults to "manila" open dossier folder) */
  surface?: DossierSurface;
  /** Optional explicit background color override / tint */
  backgroundColor?: string;
  /** Choose among 4 layered paper/newspaper/folder stack arrangements & enter/exit motions */
  stackVariant?: 0 | 1 | 2 | 3;
  /** Show vertical center folder crease (manila/kraft) */
  showFolderCrease?: boolean;
  /** Show layered vintage newspaper & brown manila folder stack (default true) */
  layeredPaperStack?: boolean;
  /** Animate background paper layers entering & exiting in stepped stop-motion (default true) */
  animateBackground?: boolean;
  /** Backwards-compat alias */
  showNewsprintPeek?: boolean;
  /** Subtle overhead rostrum camera drift (2-3% over 4.5s) */
  cameraDrift?: boolean;
  children: React.ReactNode;
};

export const ARCHIVAL_DESK_ASSETS = {
  newspaper1: "assets/archival-desk/newspaper-1.jpg",
  newspaper2: "assets/archival-desk/newspaper-2.jpg",
  manilaBrown: "assets/archival-desk/manila-brown.jpg",
  kraftSmooth: "assets/archival-desk/kraft-smooth.jpg",
  kraftCrumpled: "assets/archival-desk/kraft-crumpled.jpg",
  parchment1: "assets/archival-desk/parchment-1.jpg",
  parchment2: "assets/archival-desk/parchment-2.jpg",
  vintageMap: "assets/archival-desk/vintage-map-flat.jpg",
} as const;

const SURFACE_BG: Record<DossierSurface, string> = {
  manila: ARCHIVAL_SURFACES.manila,
  kraft: ARCHIVAL_SURFACES.kraft,
  newsprint: ARCHIVAL_SURFACES.newsprint,
  map: ARCHIVAL_SURFACES.mapTan,
  tray: ARCHIVAL_SURFACES.deskTray,
  darkDesk: "#1E1C1A",
};

const TORN_CLIP_A =
  "polygon(0% 2%, 9% 0%, 24% 2%, 41% 0%, 62% 2%, 81% 0%, 98% 2%, 100% 12%, 98% 36%, 100% 62%, 99% 86%, 100% 98%, 87% 100%, 68% 98%, 47% 100%, 22% 98%, 2% 100%, 0% 89%, 2% 64%, 0% 37%, 1% 14%)";

const TORN_CLIP_B =
  "polygon(1% 0%, 17% 2%, 38% 0%, 59% 2%, 78% 0%, 99% 3%, 98% 24%, 100% 51%, 98% 77%, 100% 99%, 82% 98%, 61% 100%, 37% 98%, 14% 100%, 0% 97%, 2% 72%, 0% 44%, 2% 19%)";

/**
 * Overhead flat-lay archival desk & animated multi-layered physical paper stack stage:
 * Stacks real photographic vintage newspapers, worn brown manila folders, crumpled kraft,
 * and coffee-stained parchment — with stepped stop-motion ENTER & EXIT choreography per scene.
 */
export const DossierStage: React.FC<DossierStageProps> = ({
  surface = "manila",
  backgroundColor,
  stackVariant = 0,
  showFolderCrease = surface === "manila" || surface === "kraft",
  layeredPaperStack = true,
  animateBackground = true,
  cameraDrift = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const isDark = surface === "darkDesk";
  const bg = backgroundColor ?? SURFACE_BG[surface];

  const driftScale = cameraDrift
    ? interpolate(frame, [0, Math.max(30, durationInFrames)], [1, 1.028], {
        extrapolateRight: "clamp",
      })
    : 1;

  const v = stackVariant % 4;
  const baseSheet =
    v === 0
      ? ARCHIVAL_DESK_ASSETS.kraftSmooth
      : v === 1
        ? ARCHIVAL_DESK_ASSETS.parchment1
        : v === 2
          ? ARCHIVAL_DESK_ASSETS.newspaper2
          : ARCHIVAL_DESK_ASSETS.kraftCrumpled;

  const newsLayer =
    v % 2 === 0 ? ARCHIVAL_DESK_ASSETS.newspaper1 : ARCHIVAL_DESK_ASSETS.newspaper2;

  const folderLayer =
    v === 0 || v === 2
      ? ARCHIVAL_DESK_ASSETS.manilaBrown
      : ARCHIVAL_DESK_ASSETS.parchment2;

  const scrapLayer =
    v % 2 === 0
      ? ARCHIVAL_DESK_ASSETS.kraftCrumpled
      : ARCHIVAL_DESK_ASSETS.kraftSmooth;

  // Stepped stop-motion ENTER (frames 0 -> 12) & EXIT (last 9 frames of scene)
  const canAnimate = animateBackground && durationInFrames > 18;
  const newsEnter = canAnimate ? steppedProgress(frame, 0, 9, 3) : 1;
  const scrapEnter = canAnimate ? steppedProgress(frame, 3, 9, 3) : 1;
  const folderEnter = canAnimate ? steppedProgress(frame, 3, 12, 3) : 1;
  const cornerEnter = canAnimate ? steppedProgress(frame, 9, 6, 3) : 1;

  const exitStart = Math.max(15, durationInFrames - 9);
  const exitP = canAnimate ? steppedProgress(frame, exitStart, 9, 3) : 0;

  // Compute physical slide/unfold transforms per variant
  const newsTx =
    interpolate(newsEnter, [0, 1], [-180, 0]) + interpolate(exitP, [0, 1], [0, -220]);
  const newsTy =
    interpolate(newsEnter, [0, 1], [-60, 0]) + interpolate(exitP, [0, 1], [0, -80]);
  const newsRot =
    (v % 2 === 0 ? -3.2 : 2.6) +
    interpolate(newsEnter, [0, 1], [-4, 0]) +
    interpolate(exitP, [0, 1], [0, -5]);

  const scrapTx =
    interpolate(scrapEnter, [0, 1], [190, 0]) + interpolate(exitP, [0, 1], [0, 230]);
  const scrapTy =
    interpolate(scrapEnter, [0, 1], [110, 0]) + interpolate(exitP, [0, 1], [0, 120]);
  const scrapRot =
    (v % 2 === 0 ? 4.2 : -3.6) +
    interpolate(scrapEnter, [0, 1], [5, 0]) +
    interpolate(exitP, [0, 1], [0, 6]);

  // Folder enters differently per variant: bottom-slide / left-slide / spine-unfold / right-slide
  const folderEnterTx =
    v === 1
      ? interpolate(folderEnter, [0, 1], [-240, 0])
      : v === 3
        ? interpolate(folderEnter, [0, 1], [240, 0])
        : 0;
  const folderEnterTy =
    v === 0 ? interpolate(folderEnter, [0, 1], [220, 0]) : 0;
  const folderScaleX =
    v === 2
      ? interpolate(folderEnter, [0, 1], [0.42, 1]) * interpolate(exitP, [0, 1], [1, 0.48])
      : 1;

  const folderExitTx =
    v === 1
      ? interpolate(exitP, [0, 1], [0, 260])
      : v === 3
        ? interpolate(exitP, [0, 1], [0, -260])
        : 0;
  const folderExitTy =
    v === 0 ? interpolate(exitP, [0, 1], [0, -240]) : 0;

  const folderBaseRot = v === 0 ? -1.1 : v === 1 ? 1.2 : v === 2 ? -0.8 : 0.9;
  const folderRot =
    folderBaseRot +
    interpolate(folderEnter, [0, 1], [v % 2 === 0 ? -3 : 3, 0]) +
    interpolate(exitP, [0, 1], [0, v % 2 === 0 ? 4 : -4]);

  const folderOpacity =
    interpolate(folderEnter, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }) *
    interpolate(exitP, [0.4, 1], [1, 0], { extrapolateLeft: "clamp" });

  // Keep crisp, authentic ref.mp4 archival paper brightness in BOTH modes:
  // `darkDesk` (viral-case) uses moodier aged-paper contrast & darker corner vignette
  // instead of muddy brightness(0.42), so newspaper columns, stains & red accents pop like ref.mp4!
  const imgFilter = isDark
    ? "brightness(0.84) contrast(1.12) sepia(0.16)"
    : "brightness(0.98) contrast(1.04) sepia(0.06)";

  const newsFilter = isDark
    ? "brightness(0.86) contrast(1.18) sepia(0.18)"
    : "brightness(0.96) contrast(1.08) sepia(0.12)";

  const folderFilter = isDark
    ? "brightness(0.88) contrast(1.08) sepia(0.12)"
    : "brightness(1.0) contrast(1.03)";

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${driftScale})`,
          transformOrigin: "50% 48%",
        }}
      >
        {layeredPaperStack ? (
          <>
            {/* LAYER 1: Full-bleed physical kraft / parchment / broadsheet base */}
            <Img
              src={staticFile(baseSheet)}
              style={{
                position: "absolute",
                inset: -24,
                width: "calc(100% + 48px)",
                height: "calc(100% + 48px)",
                objectFit: "cover",
                filter: imgFilter,
                opacity: isDark ? 0.82 : 0.96,
              }}
            />

            {isDark ? (
              <AbsoluteFill
                style={{
                  backgroundColor: bg,
                  opacity: 0.16,
                  mixBlendMode: "multiply",
                  pointerEvents: "none",
                }}
              />
            ) : null}

            {/* LAYER 2: Animated vintage newspaper spread sliding in & out */}
            <div
              style={{
                position: "absolute",
                top: v % 2 === 0 ? -36 : 48,
                left: v % 2 === 0 ? -44 : -26,
                width: "84%",
                height: "88%",
                transform: `translate(${newsTx}px, ${newsTy}px) rotate(${newsRot}deg)`,
                opacity: interpolate(exitP, [0.5, 1], [1, 0.2], {
                  extrapolateLeft: "clamp",
                }),
                filter: "drop-shadow(10px 16px 24px rgba(8, 6, 4, 0.56))",
                pointerEvents: "none",
              }}
            >
              <Img
                src={staticFile(newsLayer)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  clipPath: TORN_CLIP_A,
                  filter: newsFilter,
                }}
              />
            </div>

            {/* LAYER 3: Animated torn kraft/crumpled sheet sliding in & out from bottom-right */}
            <div
              style={{
                position: "absolute",
                bottom: -48,
                right: -52,
                width: "76%",
                height: "62%",
                transform: `translate(${scrapTx}px, ${scrapTy}px) rotate(${scrapRot}deg)`,
                opacity: interpolate(exitP, [0.5, 1], [1, 0.2], {
                  extrapolateLeft: "clamp",
                }),
                filter: "drop-shadow(-8px -10px 22px rgba(8, 6, 4, 0.5))",
                pointerEvents: "none",
              }}
            >
              <Img
                src={staticFile(scrapLayer)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  clipPath: TORN_CLIP_B,
                  filter: imgFilter,
                }}
              />
            </div>

            {/* LAYER 4: Animated worn brown manila dossier folder / parchment sheet */}
            <div
              style={{
                position: "absolute",
                top: 42,
                bottom: 48,
                left: 34,
                right: 40,
                transform: `translate(${folderEnterTx + folderExitTx}px, ${folderEnterTy + folderExitTy}px) scaleX(${folderScaleX}) rotate(${folderRot}deg)`,
                transformOrigin: "50% 50%",
                opacity: folderOpacity,
                filter: "drop-shadow(12px 18px 28px rgba(6, 5, 4, 0.58))",
                pointerEvents: "none",
              }}
            >
              {/* Die-cut right manila folder tab */}
              <div
                style={{
                  position: "absolute",
                  right: -24,
                  top: "14%",
                  width: 30,
                  height: 220,
                  borderTopRightRadius: 14,
                  borderBottomRightRadius: 14,
                  overflow: "hidden",
                  boxShadow: "6px 6px 14px rgba(0,0,0,0.35)",
                }}
              >
                <Img
                  src={staticFile(ARCHIVAL_DESK_ASSETS.manilaBrown)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: folderFilter,
                  }}
                />
              </div>

              <Img
                src={staticFile(folderLayer)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: 6,
                  filter: folderFilter,
                }}
              />

              {/* Taped newspaper corner scrap slapping down after folder lands */}
              <div
                style={{
                  position: "absolute",
                  top: -14,
                  right: 42,
                  width: 240,
                  height: 92,
                  transform: `translateY(${interpolate(cornerEnter, [0, 1], [-28, 0])}px) rotate(5deg)`,
                  opacity: cornerEnter > 0 ? 1 : 0,
                  overflow: "hidden",
                  boxShadow: "4px 8px 14px rgba(0,0,0,0.38)",
                }}
              >
                <Img
                  src={staticFile(ARCHIVAL_DESK_ASSETS.newspaper1)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    clipPath: TORN_CLIP_A,
                    filter: newsFilter,
                  }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  top: -22,
                  right: 120,
                  width: 96,
                  height: 24,
                  transform: `translateY(${interpolate(cornerEnter, [0, 1], [-28, 0])}px) rotate(-12deg)`,
                  backgroundColor: ARCHIVAL_SWATCHES.maskingTape,
                  opacity: cornerEnter > 0 ? (isDark ? 0.55 : 0.82) : 0,
                  boxShadow: "0 2px 6px rgba(0,0,0,0.22)",
                }}
              />
            </div>
          </>
        ) : null}

        {/* Open manila/kraft dossier vertical center spine crease */}
        {showFolderCrease ? (
          <>
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: "50%",
                width: 48,
                transform: "translateX(-50%)",
                opacity: folderOpacity,
                background:
                  "linear-gradient(90deg, rgba(22,18,14,0) 0%, rgba(16,12,8,0.16) 46%, rgba(255,250,240,0.18) 52%, rgba(16,12,8,0.10) 62%, rgba(22,18,14,0) 100%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: "50%",
                height: 2,
                opacity: folderOpacity,
                backgroundColor: "rgba(22,18,14,0.09)",
                pointerEvents: "none",
              }}
            />
          </>
        ) : null}

        {/* Overhead studio softbox / moody documentary desk-lamp vignette */}
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            background: isDark
              ? "radial-gradient(circle at 50% 42%, rgba(255,250,240,0.08) 0%, rgba(28,20,14,0.22) 66%, rgba(10,8,6,0.56) 100%)"
              : "radial-gradient(circle at 48% 38%, rgba(255,252,244,0.12) 0%, rgba(90,68,42,0.14) 74%, rgba(35,24,14,0.30) 100%)",
          }}
        />

        {/* Foreground content also exits gently with the scene's final sweep */}
        <AbsoluteFill
          style={{
            opacity: interpolate(exitP, [0.35, 1], [1, 0], {
              extrapolateLeft: "clamp",
            }),
            transform: `translateY(${interpolate(exitP, [0, 1], [0, -32])}px)`,
          }}
        >
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export { ARCHIVAL_SWATCHES };
