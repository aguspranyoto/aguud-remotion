import React from "react";
import { CollageStage } from "./CollageStage";
import { VoxCameraMove } from "./motion";
import { InvestigationBeatKey } from "./palette";

export type DossierSurface =
  | "manila"
  | "kraft"
  | "newsprint"
  | "map"
  | "tray"
  | "darkDesk";

export type DossierStageProps = {
  surface?: DossierSurface;
  beat?: InvestigationBeatKey;
  backgroundColor?: string;
  stackVariant?: 0 | 1 | 2 | 3;
  showFolderCrease?: boolean;
  layeredPaperStack?: boolean;
  animateBackground?: boolean;
  showNewsprintPeek?: boolean;
  cameraDrift?: boolean;
  cameraMove?: VoxCameraMove;
  sunburst?: boolean;
  confetti?: boolean;
  scraps?: boolean;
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

const SURFACE_TO_BEAT: Record<DossierSurface, InvestigationBeatKey> = {
  manila: "hook",
  kraft: "context",
  newsprint: "verdict",
  map: "conflict",
  tray: "data",
  darkDesk: "digital",
};

/**
 * Backwards-compatible wrapper delegating to vox-director's <CollageStage />.
 */
export const DossierStage: React.FC<DossierStageProps> = ({
  surface = "manila",
  beat,
  backgroundColor,
  stackVariant = 0,
  cameraDrift = true,
  cameraMove,
  sunburst = false,
  confetti = true,
  scraps = true,
  children,
}) => {
  const resolvedBeat = beat ?? SURFACE_TO_BEAT[surface];
  const resolvedMove: VoxCameraMove =
    cameraMove ?? (cameraDrift ? "push_in" : "static");

  return (
    <CollageStage
      beat={resolvedBeat}
      backgroundColor={backgroundColor}
      cameraMove={resolvedMove}
      sunburst={sunburst}
      confetti={confetti}
      scraps={scraps}
      scrapsVariant={stackVariant}
      darkVignette={surface === "darkDesk"}
    >
      {children}
    </CollageStage>
  );
};
