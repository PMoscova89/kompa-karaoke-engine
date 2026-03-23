export interface TranscriptSegment {
  text: string;
  start: number;
  end: number;
}

export interface TranscriptResult {
  language: string;
  segments: TranscriptSegment[];
}

export interface SubtitleLine {
  start: number;
  end: number;
  kreyol: string;
  english: string;
}


export type KaraokeWorkflowResult = {
  subtitlePath: string;
};

export type KaraokeInput = {
  audioPath: string;
  lyricsPath?: string;
};

export type KaraokeOutput = {
  videoPath: string;
};

export type OfficialLyricLine = {
  lineNumber: number;
  kreyol: string;
  english?: string;
};

export type OfficialLyricsDocument = {
  sourcePath: string;
  lines: OfficialLyricLine[];
};

export type TimedLyricLine = {
  start: number;
  end: number;
  kreyol: string;
  english?: string;
};