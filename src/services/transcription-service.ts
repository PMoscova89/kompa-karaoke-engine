import path from "node:path";
import type { TranscriptResult, TranscriptSegment } from "../types/karaoke.js";
import { runPythonScript } from "./python-runner.js";

type PythonTranscriptSegment = {
  start: number;
  end: number;
  text: string;
};

type PythonTranscriptResult = {
  language?: string;
  segments?: PythonTranscriptSegment[];
};

function isValidPythonTranscriptSegment(
  value: unknown,
): value is PythonTranscriptSegment {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.start === "number" &&
    typeof candidate.end === "number" &&
    typeof candidate.text === "string"
  );
}

function mapPythonTranscriptResult(raw: unknown): TranscriptResult {
  if (typeof raw !== "object" || raw === null) {
    throw new Error("Python transcript output must be an object.");
  }

  const candidate = raw as PythonTranscriptResult;

  if (typeof candidate.language !== "string") {
    throw new Error("Python transcript output is missing a valid language.");
  }

  if (!Array.isArray(candidate.segments)) {
    throw new Error("Python transcript output is missing a valid segments array.");
  }

  const segments: TranscriptSegment[] = candidate.segments.map((segment) => {
    if (!isValidPythonTranscriptSegment(segment)) {
      throw new Error("Python transcript output contains an invalid segment.");
    }

    return {
      start: segment.start,
      end: segment.end,
      text: segment.text.trim(),
    };
  });

  return {
    language: candidate.language,
    segments,
  };
}

export async function transcribeAudio(
  audioPath: string,
): Promise<TranscriptResult> {
  const scriptPath = path.resolve("python/transcribe_song.py");
  const rawResult = await runPythonScript(scriptPath, [audioPath]);

  return mapPythonTranscriptResult(rawResult);
}