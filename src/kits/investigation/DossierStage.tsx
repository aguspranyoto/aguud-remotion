import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ARCHIVAL_SURFACES, ARCHIVAL_SWATCHES } from "./palette";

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
  /** Optional explicit background color override */
  backgroundColor?: string;
  /** Show vertical center folder crease + right die-cut tab (manila/kraft) */
  showFolderCrease?: boolean;
  /** Show subtle vintage newsprint column strips peeking along outer edge */
  showNewsprintPeek?: boolean;
  /** Subtle overhead rostrum camera drift (2-3% over 4.5s) */
  cameraDrift?: boolean;
  children: React.ReactNode;
};

const SURFACE_BG: Record<DossierSurface, string> = {
  manila: ARCHIVAL_SURFACES.manila,
  kraft: ARCHIVAL_SURFACES.kraft,
  newsprint: ARCHIVAL_SURFACES.newsprint,
  map: ARCHIVAL_SURFACES.mapTan,
  tray: ARCHIVAL_SURFACES.deskTray,
  darkDesk: "#1E1C1A",
};

/**
 * Overhead flat-lay archival desk / open dossier stage matching ref.mp4:
 * - Physical manila folder crease, kraft fibers, vintage map grid, or dark evidence desk
 * - Subtle directional overhead studio softbox vignette
 * - Uncoated paper grain (~5%)
 */
export const DossierStage: React.FC<DossierStageProps> = ({
  surface = "manila",
  backgroundColor,
  showFolderCrease = surface === "manila" || surface === "kraft",
  showNewsprintPeek = surface === "manila" || surface === "kraft",
  cameraDrift = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const isDark = surface === "darkDesk";
  const bg = backgroundColor ?? SURFACE_BG[surface];

  // Subtle slow overhead rostrum push-in (~2.5% over 5 seconds)
  const driftScale = cameraDrift
    ? interpolate(frame, [0, 150], [1, 1.028], { extrapolateRight: "clamp" })
    : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${driftScale})`,
          transformOrigin: "50% 48%",
        }}
      >
        {/* Subtle vintage newsprint peek on left/top edge */}
        {showNewsprintPeek ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              borderLeft: `26px solid ${ARCHIVAL_SURFACES.newsprintLight}`,
              borderTop: `16px solid ${ARCHIVAL_SURFACES.agedParchment}`,
              boxShadow: "inset 10px 8px 18px rgba(22,18,14,0.16)",
              opacity: isDark ? 0.14 : 0.85,
            }}
          />
        ) : null}

        {/* Vintage map cartographic grid & subtle contour lines */}
        {surface === "map" ? (
          <AbsoluteFill
            style={{
              pointerEvents: "none",
              opacity: 0.24,
              backgroundImage:
                "linear-gradient(to right, rgba(28,27,25,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,27,25,0.22) 1px, transparent 1px)",
              backgroundSize: "120px 120px",
            }}
          />
        ) : null}

        {/* Enamel ceramic desk tray subtle curved rim */}
        {surface === "tray" ? (
          <div
            style={{
              position: "absolute",
              inset: 28,
              borderRadius: 64,
              border: "14px solid rgba(255,255,255,0.42)",
              boxShadow:
                "inset 0 8px 26px rgba(22,18,14,0.18), 0 4px 18px rgba(22,18,14,0.14)",
              pointerEvents: "none",
            }}
          />
        ) : null}

        {/* Open manila/kraft dossier vertical center spine crease + folder fold shadow */}
        {showFolderCrease ? (
          <>
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: "50%",
                width: 44,
                transform: "translateX(-50%)",
                background:
                  "linear-gradient(90deg, rgba(22,18,14,0) 0%, rgba(22,18,14,0.09) 46%, rgba(255,250,240,0.22) 52%, rgba(22,18,14,0.06) 62%, rgba(22,18,14,0) 100%)",
                pointerEvents: "none",
              }}
            />
            {/* Faint horizontal archival fold crease */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: "50%",
                height: 2,
                backgroundColor: "rgba(22,18,14,0.06)",
                pointerEvents: "none",
              }}
            />
          </>
        ) : null}

        {/* Faint age foxing / parchment warmth patches */}
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            background: isDark
              ? "radial-gradient(circle at 48% 38%, rgba(217,210,190,0.06) 0%, rgba(0,0,0,0.52) 100%)"
              : "radial-gradient(circle at 46% 36%, rgba(255,252,244,0.18) 0%, rgba(120,96,64,0.14) 72%, rgba(45,34,22,0.26) 100%)",
          }}
        />

        {children}
      </AbsoluteFill>

      {/* Uncoated archival paper grain overlay (~5.5%) */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: isDark ? 0.07 : 0.055,
          pointerEvents: "none",
          mixBlendMode: "overlay",
        }}
      >
        <filter id="aguud-archival-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#aguud-archival-paper-grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export { ARCHIVAL_SWATCHES };
