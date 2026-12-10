export const FPS = 30;
export const MAX_SCENE_SECONDS = 7;
export const MAX_SCENE_FRAMES = MAX_SCENE_SECONDS * FPS;

export type VideoType =
  | "explainer"
  | "explainer-3d"
  | "storyteller"
  | "investigation"
  | "viral-case";

export type WordTiming = {
  word: string;
  /** Start time in seconds relative to audio_concat.wav start */
  start: number;
  /** End time in seconds relative to audio_concat.wav start */
  end: number;
};

export type CaptionChunk = {
  words: WordTiming[];
  start: number;
  end: number;
};

/**
 * Splits word timings into single-line chunks of at most `maxWords` (default 4 per flow.md §3).
 */
export function chunkWords(
  words: WordTiming[],
  maxWords = 4
): CaptionChunk[] {
  const chunks: CaptionChunk[] = [];
  for (let i = 0; i < words.length; i += maxWords) {
    const slice = words.slice(i, i + maxWords);
    if (slice.length === 0) continue;
    chunks.push({
      words: slice,
      start: slice[0].start,
      end: slice[slice.length - 1].end,
    });
  }
  return chunks;
}
