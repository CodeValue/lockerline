import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runAll } from "./index.ts";

const file = process.argv[2] ?? join(import.meta.dirname, "fixture.json");
const { rows, at } = JSON.parse(readFileSync(file, "utf8"));
console.log(JSON.stringify(runAll(rows, at), null, 2));
