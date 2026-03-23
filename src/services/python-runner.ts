import { spawn } from "node:child_process";

export async function runPythonScript(
  scriptPath: string,
  args: string[],
): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const pythonProcess = spawn("python", [scriptPath, ...args]);

    let stdout = "";
    let stderr = "";

    pythonProcess.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });

    pythonProcess.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    pythonProcess.on("error", (error) => {
      reject(error);
    });

    pythonProcess.on("close", (exitCode) => {
      if (exitCode !== 0) {
        reject(
          new Error(
            `Python script failed with exit code ${exitCode}: ${stderr.trim()}`,
          ),
        );
        return;
      }

      try {
        const parsedOutput = JSON.parse(stdout);
        resolve(parsedOutput);
      } catch (error) {
        reject(
          new Error(
            `Failed to parse Python JSON output: ${
              error instanceof Error ? error.message : "Unknown parse error"
            }\nRaw stdout: ${stdout}`,
          ),
        );
      }
    });
  });
}