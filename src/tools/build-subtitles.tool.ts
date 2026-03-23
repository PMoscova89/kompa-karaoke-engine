import fs from "fs";
import path from "path";
import type { SubtitleLine } from "../types/karaoke.ts";

function formatLrcTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${remainingSeconds
    .toFixed(2)
    .padStart(5, "0")}`;
}

export async function buildSubtitlesTool(
  lines: SubtitleLine[],
): Promise<string> {
  const outputPath = path.resolve("output/song.lrc");

  const content = lines
    .map(
      (line) =>
        `[${formatLrcTime(line.start)}] ${line.kreyol} | ${line.english}`,
    )
    .join("\n");

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, content, "utf-8");

  return outputPath;
}