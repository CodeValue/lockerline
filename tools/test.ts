// Unit tests, or only the files you name: npm test -- tests/unit/fees.test.ts
import { spawnSync } from "node:child_process";
import { globSync } from "node:fs";

const named = process.argv.slice(2);
const files = named.length ? named : globSync("tests/unit/**/*.test.ts");
const run = spawnSync(process.execPath, ["--test", "--test-reporter=spec", ...files], {
  stdio: "inherit",
  env: { ...process.env, NODE_NO_WARNINGS: "1", LOG_QUIET: "1", LOCKERLINE_DATA: "data/test" },
});
process.exit(run.status ?? 1);
