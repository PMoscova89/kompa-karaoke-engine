export interface SeparationResult {
  vocalsPath: string;
  instrumentalPath: string;
}

export async function separateAudio(
  filePath: string,
): Promise<SeparationResult> {
  void filePath;

  throw new Error("separateAudio is not implemented yet.");
}