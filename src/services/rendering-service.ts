import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import type { TimedLyricLine } from "../types/karaoke.js";

type RenderVideoInput = {
  audioPath: string;
  lines: TimedLyricLine[];
  outputPath: string;
};

function escapeAssText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/{/g, "\\{")
    .replace(/}/g, "\\}")
    .replace(/\r?\n/g, " ")
    .trim();
}

function formatAssTime(seconds: number): string {
  const totalCentiseconds = Math.max(0, Math.round(seconds * 100));

  const hours = Math.floor(totalCentiseconds / 360000);
  const minutes = Math.floor((totalCentiseconds % 360000) / 6000);
  const secs = Math.floor((totalCentiseconds % 6000) / 100);
  const centiseconds = totalCentiseconds % 100;

  const minutesText = String(minutes).padStart(2, "0");
  const secondsText = String(secs).padStart(2, "0");
  const centisecondsText = String(centiseconds).padStart(2, "0");

  return `${hours}:${minutesText}:${secondsText}.${centisecondsText}`;
}

function buildAssHeader(): string {
  return [
    "[Script Info]",
    "ScriptType: v4.00+",
    "PlayResX: 1280",
    "PlayResY: 720",
    "ScaledBorderAndShadow: yes",
    "",
    "[V4+ Styles]",
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
    "Style: Kreyol,Arial,42,&H00FFFFFF,&H00FFFFFF,&H00000000,&H66000000,0,0,0,0,100,100,0,0,1,2,0,8,40,40,170,1",
    "Style: English,Arial,30,&H00FFFFFF,&H00FFFFFF,&H00000000,&H66000000,0,0,0,0,100,100,0,0,1,2,0,8,40,40,110,1",
    "",
    "[Events]",
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
  ].join("\n");
}

function buildAssDialogueLines(lines: TimedLyricLine[]): string[] {
  const dialogueLines: string[] = [];

  for (const line of lines) {
    const start = formatAssTime(line.start);
    const end = formatAssTime(line.end);

    const kreyolText = escapeAssText(line.kreyol);
    const englishText = escapeAssText(line.english ?? "[English pending]");

    if (kreyolText.length > 0) {
      dialogueLines.push(
        `Dialogue: 0,${start},${end},Kreyol,,0,0,0,,${kreyolText}`,
      );
    }

    if (englishText.length > 0) {
      dialogueLines.push(
        `Dialogue: 0,${start},${end},English,,0,0,0,,${englishText}`,
      );
    }
  }

  return dialogueLines;
}

function buildAssContent(lines: TimedLyricLine[]): string {
  const header = buildAssHeader();
  const dialogueLines = buildAssDialogueLines(lines);

  if (dialogueLines.length === 0) {
    return header;
  }

  return `${header}\n${dialogueLines.join("\n")}`;
}

async function runProcess(
  command: string,
  args: string[],
): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const child = spawn(command, args);

    let stderr = "";

    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("error", (error) => {
      reject(error);
    });

    child.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(
        new Error(
          `FFmpeg failed with exit code ${code ?? "unknown"}.\n${stderr}`,
        ),
      );
    });
  });
}

export async function renderKaraokeVideo(
  input: RenderVideoInput,
): Promise<string> {
  const outputDirectory = path.dirname(input.outputPath);
  await mkdir(outputDirectory, { recursive: true });

  const subtitlePath = path.join(outputDirectory, "karaoke-lines.ass");
  const assContent = buildAssContent(input.lines);

  await writeFile(subtitlePath, assContent, "utf-8");

  const escapedSubtitlePath = subtitlePath.replace(/'/g, "'\\''");

  const args = [
    "-y",
    "-f",
    "lavfi",
    "-i",
    "color=c=black:s=1280x720:r=30",
    "-i",
    input.audioPath,
    "-vf",
    `subtitles='${escapedSubtitlePath}'`,
    "-map",
    "0:v",
    "-map",
    "1:a",
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-shortest",
    input.outputPath,
  ];

  await runProcess("ffmpeg", args);

  return input.outputPath;
}