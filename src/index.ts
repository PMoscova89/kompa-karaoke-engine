import path from "node:path";
import { existsSync } from "node:fs";
import { runKaraokeWorkflow } from "./workflows/run-karaoke-workflow.js";
import type { KaraokeInput } from "./types/karaoke.js";

function getFlagValue(flagName: string): string | undefined {
  const flagIndex = process.argv.indexOf(flagName);

  if (flagIndex === -1) {
    return undefined;
  }

  return process.argv[flagIndex + 1];
}

function resolveAndValidatePath(filePath: string, label: string): string {
  const resolvedPath = path.resolve(filePath);

  if (!existsSync(resolvedPath)) {
    throw new Error(`${label} not found: ${resolvedPath}`);
  }

  return resolvedPath;
}

async function main(): Promise<void> {
  try {
    const audioArg = getFlagValue("--audio");
    const lyricsArg = getFlagValue("--lyrics");

    if (!audioArg) {
      throw new Error(
        "Missing required --audio argument. Example: npm run dev -- --audio ./input/chokola.mp3"
      );
    }

  const input: KaraokeInput = {
  audioPath: resolveAndValidatePath(audioArg, "Audio file"),
};

if (lyricsArg) {
  input.lyricsPath = resolveAndValidatePath(lyricsArg, "Lyrics file");
}

    const result = await runKaraokeWorkflow(input);

console.log("Karaoke video output:");
console.log(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";

    console.error(message);
    process.exit(1);
  }
}

main();