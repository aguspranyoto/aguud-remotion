import React from "react";
import { DossierStage, DossierSurface } from "./DossierStage";

export type CollageStageProps = {
  backgroundColor?: string;
  surface?: DossierSurface;
  /** Deprecated legacy prop (ignored in ref.mp4 archival dossier style) */
  sunburst?: boolean;
  /** Deprecated legacy prop (ignored in ref.mp4 archival dossier style) */
  sunburstColor?: string;
  /** Deprecated legacy prop (ignored in ref.mp4 archival dossier style) */
  halftone?: boolean;
  showFolderCrease?: boolean;
  showNewsprintPeek?: boolean;
  cameraDrift?: boolean;
  children: React.ReactNode;
};

/**
 * Backwards-compatible wrapper over <DossierStage /> matching ref.mp4's
 * overhead archival paper desk & open manila dossier look.
 */
export const CollageStage: React.FC<CollageStageProps> = ({
  backgroundColor,
  surface = "manila",
  showFolderCrease,
  showNewsprintPeek,
  cameraDrift = true,
  children,
}) => {
  return (
    <DossierStage
      surface={surface}
      backgroundColor={backgroundColor}
      showFolderCrease={showFolderCrease}
      showNewsprintPeek={showNewsprintPeek}
      cameraDrift={cameraDrift}
    >
      {children}
    </DossierStage>
  );
};
