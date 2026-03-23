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

export interface SongInput {
  filePath: string;
}

export interface KaraokeOutput {
  subtitlePath: string;
}