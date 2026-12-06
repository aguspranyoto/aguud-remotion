import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Video } from "@remotion/media";

export type BlenderClipProps = {
  /** Path relative to public/, e.g. "videos/ac-explainer-3d/blender/scene-01.mp4" */
  src: string;
  /** Optional trim in seconds from start of clip */
  trimBeforeSec?: number;
  /** Playback speed multiplier (default 1) */
  playbackRate?: number;
  /** Mute clip audio by default (VO & SFX handled separately) */
  muted?: boolean;
  style?: React.CSSProperties;
};

/**
 * Composites a pre-rendered Blender video clip (MP4 / WebM with alpha / ProRes)
 * behind 2D HUD overlays with frame-accurate seeking.
 */
export const BlenderClip: React.FC<BlenderClipProps> = ({
  src,
  trimBeforeSec,
  playbackRate = 1,
  muted = true,
  style,
}) => {
  return (
    <AbsoluteFill>
      <Video
        src={staticFile(src)}
        trimBefore={trimBeforeSec}
        playbackRate={playbackRate}
        muted={muted}
        objectFit="cover"
        style={{
          width: "100%",
          height: "100%",
          ...style,
        }}
      />
    </AbsoluteFill>
  );
};
