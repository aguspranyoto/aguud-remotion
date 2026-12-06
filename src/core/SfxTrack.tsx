import React from "react";
import { Sequence, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";

export type SfxCue = {
  /** Path inside public/, e.g. "videos/ac-explainer/audio/sfx/pop.wav" */
  src: string;
  /** Time in seconds relative to audio_concat.wav start (frame 1) */
  atSec: number;
  /** Volume multiplier (0..1, default 0.35 so SFX never drowns VO) */
  volume?: number;
  /** Optional clip duration in seconds */
  durationSec?: number;
};

export type SfxTrackProps = {
  cues: SfxCue[];
  audioOffsetFrames?: number;
};

/**
 * Places sound effect cues frame-accurately along the VO timeline.
 */
export const SfxTrack: React.FC<SfxTrackProps> = ({
  cues,
  audioOffsetFrames = 1,
}) => {
  const { fps } = useVideoConfig();

  return (
    <>
      {cues.map((cue, idx) => {
        const from = audioOffsetFrames + Math.max(0, Math.round(cue.atSec * fps));
        const durationInFrames = cue.durationSec
          ? Math.max(1, Math.round(cue.durationSec * fps))
          : undefined;

        return (
          <Sequence
            key={`${cue.src}-${idx}`}
            from={from}
            durationInFrames={durationInFrames}
            name={`sfx-${idx + 1}`}
          >
            <Audio src={staticFile(cue.src)} volume={cue.volume ?? 0.35} />
          </Sequence>
        );
      })}
    </>
  );
};
