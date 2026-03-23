import type {
  OfficialLyricsDocument,
  TimedLyricLine,
  TranscriptResult,
} from "../types/karaoke.js";

export function matchOfficialLyricsTool(
  transcript: TranscriptResult,
  officialLyrics: OfficialLyricsDocument,
): TimedLyricLine[] {
  const lineCount = Math.min(
    transcript.segments.length,
    officialLyrics.lines.length,
  );

  const timedLines: TimedLyricLine[] = [];

  for (let index = 0; index < lineCount; index += 1) {
    const segment = transcript.segments[index];
    const lyricLine = officialLyrics.lines[index];
    if (!segment || !lyricLine) {
      continue;
    }

 const timedLine: TimedLyricLine = {
  start: segment.start,
  end: segment.end,
  kreyol: lyricLine.kreyol,
};

if (lyricLine.english) {
  timedLine.english = lyricLine.english;
}

timedLines.push(timedLine);
  }

  return timedLines;
}