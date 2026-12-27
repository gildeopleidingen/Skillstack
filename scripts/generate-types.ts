
import "dotenv/config";

import { spawn } from "node:child_process";

const child = spawn(
  "kysely-codegen",
  [
    "--dialect",
    "postgres",
    "--out-file",
    "src/database/types.ts",
  ],
  {
    stdio: "inherit",
    shell: false,
  }
);

child.on("error", (error) => {
  console.error("Code generation failed:", error);
  process.exitCode = 1;
});

child.on("exit", (code) => {
  if (code !== 0) {
    process.exitCode = code ?? 1;
  }
});
