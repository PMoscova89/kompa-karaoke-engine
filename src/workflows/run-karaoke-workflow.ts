import path from "node:path";
import type {
  KaraokeInput,
  KaraokeOutput,
  SubtitleLine,
  TimedLyricLine,
} from "../types/karaoke.js";
import { loadOfficialLyricsTool } from "../tools/load-official-lyrics.tool.js";
import { matchOfficialLyricsTool } from "../tools/match-official-lyrics.tool.js";
import { normalizeTranscriptTool } from "../tools/normalize-transcript.tool.js";
import { mockTranslateTool } from "../tools/mock-translate-tool.js";
import { transcribeAudio } from "../services/transcription-service.js";
import { translateTimedLyrics } from "../services/translation-service.js";
import { renderKaraokeVideo } from "../services/rendering-service.js";

function transcriptSubtitleLinesToTimedLyricLines(
  lines: SubtitleLine[],
): TimedLyricLine[] {
  return lines.map((line) => ({
    start: line.start,
    end: line.end,
    kreyol: line.kreyol,
    english: line.english,
  }));
}

export async function runKaraokeWorkflow(
  input: KaraokeInput,
): Promise<KaraokeOutput> {
  const officialLyrics = input.lyricsPath
    ? await loadOfficialLyricsTool(input.lyricsPath)
    : undefined;

  const rawTranscript = await transcribeAudio(input.audioPath);
  const normalizedTranscript = normalizeTranscriptTool(rawTranscript);

  const timedLines: TimedLyricLine[] = officialLyrics
    ? matchOfficialLyricsTool(rawTranscript, officialLyrics)
    : transcriptSubtitleLinesToTimedLyricLines(
        await mockTranslateTool(normalizedTranscript),
      );

  const translatedTimedLines = await translateTimedLyrics(timedLines);

  const audioBaseName = path.basename(
    input.audioPath,
    path.extname(input.audioPath),
  );
  const outputPath = path.resolve("output", `${audioBaseName}.mp4`);

  const videoPath = await renderKaraokeVideo({
    audioPath: input.audioPath,
    lines: translatedTimedLines,
    outputPath,
  });

  return {
    videoPath,
  };
}
// import type {
//   KaraokeInput,
//   KaraokeOutput,
//   SubtitleLine,
//   TimedLyricLine,
// } from "../types/karaoke.js";
// import { buildSubtitlesTool } from "../tools/build-subtitles.tool.js";
// import { loadOfficialLyricsTool } from "../tools/load-official-lyrics.tool.js";
// import { matchOfficialLyricsTool } from "../tools/match-official-lyrics.tool.js";
// import { normalizeTranscriptTool } from "../tools/normalize-transcript.tool.js";
// import { mockTranslateTool } from "../tools/mock-translate-tool.js";
// import { transcribeAudio } from "../services/transcription-service.js";
// import { translateTimedLyrics } from "../services/translation-service.js";

// function transcriptSubtitleLinesToTimedLyricLines(
//   lines: SubtitleLine[],
// ): TimedLyricLine[] {
//   return lines.map((line) => ({
//     start: line.start,
//     end: line.end,
//     kreyol: line.kreyol,
//     english: line.english,
//   }));
// }

// function timedLyricLinesToSubtitleLines(
//   lines: TimedLyricLine[],
// ): SubtitleLine[] {
//   return lines.map((line) => ({
//     start: line.start,
//     end: line.end,
//     kreyol: line.kreyol,
//     english: line.english ?? "[English pending]",
//   }));
// }

// export async function runKaraokeWorkflow(
//   input: KaraokeInput,
// ): Promise<KaraokeOutput> {
//   const officialLyrics = input.lyricsPath
//     ? await loadOfficialLyricsTool(input.lyricsPath)
//     : undefined;

//   const rawTranscript = await transcribeAudio(input.audioPath);
//   const normalizedTranscript = normalizeTranscriptTool(rawTranscript);

//   const timedLines: TimedLyricLine[] = officialLyrics
//     ? matchOfficialLyricsTool(rawTranscript, officialLyrics)
//     : transcriptSubtitleLinesToTimedLyricLines(
//         await mockTranslateTool(normalizedTranscript),
//       );

//   const translatedTimedLines = await translateTimedLyrics(timedLines);
//   const subtitleLines = timedLyricLinesToSubtitleLines(translatedTimedLines);
//   const subtitlePath = await buildSubtitlesTool(subtitleLines);

//   return {
//     subtitlePath,
//   };
// }