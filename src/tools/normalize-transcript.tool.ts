import type {
  TranscriptResult,
  TranscriptSegment,
} from "../types/karaoke.js";

type NormalizeTranscriptOptions = {
  maxGapSeconds?: number;
  shortTextLength?: number;
};

function normalizeSegmentText(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function shouldMergeSegments(
  current: TranscriptSegment,
  next: TranscriptSegment,
  options: Required<NormalizeTranscriptOptions>,
): boolean {
  const gap = next.start - current.end;
  const currentTextLength = current.text.length;
  const nextTextLength = next.text.length;

  return (
    gap <= options.maxGapSeconds ||
    currentTextLength <= options.shortTextLength ||
    nextTextLength <= options.shortTextLength
  );
}

function mergeSegmentPair(
  current: TranscriptSegment,
  next: TranscriptSegment,
): TranscriptSegment {
  const mergedText = normalizeSegmentText(`${current.text} ${next.text}`);

  return {
    ...current,
    end: next.end,
    text: mergedText,
  };
}

export function normalizeTranscriptTool(
  transcript: TranscriptResult,
  options: NormalizeTranscriptOptions = {},
): TranscriptResult {
  const resolvedOptions: Required<NormalizeTranscriptOptions> = {
    maxGapSeconds: options.maxGapSeconds ?? 0.35,
    shortTextLength: options.shortTextLength ?? 18,
  };

  const cleanedSegments: TranscriptSegment[] = transcript.segments
    .map((segment) => ({
      ...segment,
      text: normalizeSegmentText(segment.text),
    }))
    .filter((segment) => segment.text.length > 0);

  if (cleanedSegments.length === 0) {
    return {
      language: transcript.language,
      segments: [],
    };
  }

  const firstSegment = cleanedSegments[0];

  if (!firstSegment) {
    return {
      language: transcript.language,
      segments: [],
    };
  }

  const normalizedSegments: TranscriptSegment[] = [];
  let workingSegment: TranscriptSegment = firstSegment;

  for (let index = 1; index < cleanedSegments.length; index += 1) {
    const nextSegment = cleanedSegments[index];

    if (!nextSegment) {
      continue;
    }

    if (shouldMergeSegments(workingSegment, nextSegment, resolvedOptions)) {
      workingSegment = mergeSegmentPair(workingSegment, nextSegment);
      continue;
    }

    normalizedSegments.push(workingSegment);
    workingSegment = nextSegment;
  }

  normalizedSegments.push(workingSegment);

  return {
    language: transcript.language,
    segments: normalizedSegments,
  };
}