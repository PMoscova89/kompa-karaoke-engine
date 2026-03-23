import type { KaraokeOutput, SongInput } from "../types/karaoke.ts";
import { mockTranscribeTool } from "../tools/mock-transcribe-tool.js";
import { mockTranslateTool } from "../tools/mock-translate-tool.js";
import { buildSubtitlesTool } from "../tools/build-subtitles.tool.js";

export async function runKaraokeWorkflow(
  input: SongInput,
): Promise<KaraokeOutput> {
  void input;

  const transcript = await mockTranscribeTool();
  const subtitleLines = await mockTranslateTool(transcript);
  const subtitlePath = await buildSubtitlesTool(subtitleLines);

  return {
    subtitlePath,
  };
}