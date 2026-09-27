// The gate: types, lint, unit tests. Stops at the first failure.
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const bin = (path: string) => join(import.meta.dirname, "../node_modules", path);
const steps: [string, string[]][] = [
  ["types", [bin("typescript/bin/tsc"), "--noEmit"]],
  ["lint", [bin("@biomejs/biome/bin/biome"), "check", "."]],
  ["tests", ["tools/test.ts"]],
];

for (const [name, args] of steps) {
  const run = spawnSync(process.execPath, args, { encoding: "utf8" });
  if (run.status !== 0) {
    console.error(`FAILED: ${name}\n${run.stdout}${run.stderr}`);
    process.exit(1);
  }
  console.log(`ok ${name}`);
}
