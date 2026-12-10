import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { CaptionBar } from "./CaptionBar";
import { SfxCue, SfxTrack } from "./SfxTrack";
import { MAX_SCENE_FRAMES, WordTiming } from "./types";
import { Watermark } from "./Watermark";

export type VideoSceneSpec = {
  id: string;
  /** Duration in frames (must be <= 210 frames / 7s at 30fps per flow.md) */
  durationInFrames: number;
  render: () => React.ReactNode;
};

export type VideoShellProps = {
  /** Frame-0 dedicated thumbnail component */
  thumbnail: React.ReactNode;
  /** Ordered scenes starting at frame 1 */
  scenes: VideoSceneSpec[];
  /** Word timings from raw_whisper.json */
  words?: WordTiming[];
  /** Path inside public/ for audio_concat.wav (optional while in Stage 1 / preview) */
  voiceoverSrc?: string;
  /** Optional SFX cues timed in seconds relative to VO start */
  sfxCues?: SfxCue[];
  /** Stronger caption shadow for collage backgrounds (investigation / viral-case) */
  elevatedCaptionShadow?: boolean;
  /** Watermark handle */
  handle?: string;
  /**
   * Optional persistent full-timeline background stage (e.g. single <BlenderScene3D />
   * for explainer-3d) that stays mounted across scene boundaries to avoid WebGL
   * context recreation and enable smooth continuous camera transitions.
   */
  persistentStage?: React.ReactNode;
};

/**
 * Standard shell for all aguud-remotion videos:
 * - Frame 0: Thumbnail (1 frame, silent, no caption)
 * - Frame 1+: Sequential scenes (enforces <= 7s rule), VO audio, CaptionBar
 * - Always on top: Watermark
 */
export const VideoShell: React.FC<VideoShellProps> = ({
  thumbnail,
  scenes,
  words = [],
  voiceoverSrc,
  sfxCues = [],
  elevatedCaptionShadow = false,
  handle = "@aguud",
  persistentStage,
}) => {
  let cursor = 1; // Frame 0 is reserved for thumbnail

  return (
    <AbsoluteFill>
      {/* Optional persistent 3D/canvas stage spanning the full video */}
      {persistentStage ? (
        <AbsoluteFill style={{ zIndex: 0 }}>{persistentStage}</AbsoluteFill>
      ) : null}

      {/* Frame 0: Dedicated 1-frame thumbnail */}
      <Sequence durationInFrames={1} name="00-thumbnail">
        {thumbnail}
      </Sequence>

      {/* Frame 1+: Ordered video scenes */}
      {scenes.map((scene) => {
        if (scene.durationInFrames > MAX_SCENE_FRAMES) {
          console.warn(
            `[flow.md] Scene "${scene.id}" is ${scene.durationInFrames} frames (> ${MAX_SCENE_FRAMES} frames / 5s limit). Split it into shorter scenes.`
          );
        }
        const from = cursor;
        cursor += scene.durationInFrames;

        return (
          <Sequence
            key={scene.id}
            from={from}
            durationInFrames={scene.durationInFrames}
            name={scene.id}
          >
            {scene.render()}
          </Sequence>
        );
      })}

      {/* Voice-over starts at frame 1 (0.0333s) so frame 0 thumbnail is silent */}
      {voiceoverSrc ? (
        <Sequence from={1} name="voiceover">
          <Audio src={staticFile(voiceoverSrc)} />
        </Sequence>
      ) : null}

      {/* SFX cues synced to VO clock */}
      {sfxCues.length > 0 ? <SfxTrack cues={sfxCues} audioOffsetFrames={1} /> : null}

      {/* Captions synced to VO */}
      {words.length > 0 ? (
        <CaptionBar
          words={words}
          audioOffsetFrames={1}
          elevatedShadow={elevatedCaptionShadow}
        />
      ) : null}

      {/* Watermark always drawn last on top of every scene & thumbnail */}
      <Watermark handle={handle} />
    </AbsoluteFill>
  );
};
