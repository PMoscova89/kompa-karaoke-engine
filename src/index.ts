import fs from "fs";
import path from "path";
import { runKaraokeWorkflow } from "./workflows/run-karaoke-workflow";

const inputPath = process.argv[2];

if (!inputPath) {
  console.error("Please provide a path to a song file.");
  process.exit(1);
}

const resolvedPath = path.resolve(inputPath);

if (!fs.existsSync(resolvedPath)) {
  console.error(`File not found: ${resolvedPath}`);
  process.exit(1);
}

async function main() {
  try {
    const result = await runKaraokeWorkflow({
      filePath: resolvedPath,
    });

    console.log("Karaoke output:");
    console.log(result);
  } catch (error) {
    console.error("Something went wrong:");
    console.error(error);
    process.exit(1);
  }
}

main();