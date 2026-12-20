// Migrations are append-only. Refuses an edit to one that already exists.
import { existsSync, readFileSync } from "node:fs";

const { tool_input } = JSON.parse(readFileSync(0, "utf8"));
const path = tool_input.file_path.replaceAll("\\", "/");

if (path.includes("packages/domain/migrations/") && existsSync(path)) {
  console.error("Migrations are append-only. Add a new file instead of editing this one.");
  process.exit(2);
}
