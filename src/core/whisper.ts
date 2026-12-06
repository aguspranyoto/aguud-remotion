import { FPS, WordTiming } from "./types";

export type RawWhisperWord = {
  word: string;
  start: number;
  end: number;
};

export type RawWhisperLine = {
  line: number;
  dur: number;
  globalStart: number;
  globalEnd: number;
  words: RawWhisperWord[];
};

/**
 * Converts Colab VoxCPM2 `raw_whisper.json` lines into flat global WordTiming[].
 * - Adds each line's `globalStart` to per-word timestamps.
 * - Merges hyphen-prefixed Whisper fragments (e.g. "tiba" + "-tiba" -> "tiba-tiba").
 */
export function parseWhisperLines(lines: RawWhisperLine[]): WordTiming[] {
  const result: WordTiming[] = [];

  for (const line of lines) {
    const base = line.globalStart ?? 0;
    for (const raw of line.words ?? []) {
      const text = raw.word.trim();
      if (!text) continue;

      const start = Number((base + raw.start).toFixed(3));
      const end = Number((base + raw.end).toFixed(3));

      // Merge hyphen-continued fragments into previous word
      if (text.startsWith("-") && result.length > 0) {
        const prev = result[result.length - 1];
        prev.word = `${prev.word}${text}`;
        prev.end = Math.max(prev.end, end);
      } else {
        result.push({ word: text, start, end });
      }
    }
  }

  return result;
}

/**
 * Computes total video frames (including frame-0 thumbnail) from raw_whisper.json.
 */
export function totalFramesFromWhisper(
  lines: RawWhisperLine[],
  fps = FPS,
  tailPaddingSec = 0.25
): number {
  if (lines.length === 0) return 1;
  const lastEnd = lines[lines.length - 1].globalEnd;
  return 1 + Math.ceil((lastEnd + tailPaddingSec) * fps);
}
