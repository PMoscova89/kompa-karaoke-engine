import { readFile } from "node:fs/promises";
import path from "node:path";
import type { OfficialLyricLine, OfficialLyricsDocument } from "../types/karaoke.js";

function normalizeLines(fileContents: string): string[] {
  return fileContents
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function buildOfficialLyricLines(lines: string[]): OfficialLyricLine[] {
  return lines.map((line, index) => ({
    lineNumber: index + 1,
    kreyol: line,
  }));
}

export async function loadOfficialLyricsTool(
  lyricsPath: string
): Promise<OfficialLyricsDocument> {
  const resolvedPath = path.resolve(lyricsPath);
  const fileContents = await readFile(resolvedPath, "utf-8");

  const normalizedLines = normalizeLines(fileContents);
  const lyricLines = buildOfficialLyricLines(normalizedLines);

  return {
    sourcePath: resolvedPath,
    lines: lyricLines,
  };
}