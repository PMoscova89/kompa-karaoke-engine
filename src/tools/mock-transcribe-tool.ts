import type { TranscriptResult } from "../types/karaoke.ts";

export async function mockTranscribeTool(): Promise<TranscriptResult> {
  return {
    language: "ht",
    segments: [
      {
        text: "Mwen la toujou",
        start: 0,
        end: 2.5,
      },
      {
        text: "Mwen pap janm kite w",
        start: 2.5,
        end: 5.5,
      },
    ],
  };
}