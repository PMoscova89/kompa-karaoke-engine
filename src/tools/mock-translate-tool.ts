import type { SubtitleLine, TranscriptResult } from "../types/karaoke.ts";

export async function mockTranslateTool(
  transcript: TranscriptResult,
): Promise<SubtitleLine[]> {
  return transcript.segments.map((segment) => ({
    start: segment.start,
    end: segment.end,
    kreyol: segment.text,
    english:
      segment.text === "Mwen la toujou"
        ? "I am still here"
        : "I will never leave you",
  }));
}