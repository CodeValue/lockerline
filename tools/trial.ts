// Sets up one replay:  node tools/trial.ts LL-101
// Makes a clean repo next to this one, as it was just before the ticket was built.
// It holds one commit, so nobody can look up how the story ended. Your current skills are copied in.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ticket = process.argv[2];
if (!ticket) {
  console.error("Which ticket? LL-101, LL-108 or LL-115");
  process.exit(1);
}

const root = resolve(import.meta.dirname, "..");
const target = resolve(root, `../lockerline-trials/${ticket}`);
const git = (...args: string[]) => {
  const run = spawnSync("git", args, { cwd: target, encoding: "utf8" });
  if (run.status !== 0) throw new Error(`git ${args.join(" ")}\n${run.stderr}`);
};

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
git("init", "--quiet", "--initial-branch=main");
git("fetch", "--quiet", "--depth=1", pathToFileURL(root).href, `refs/tags/base/${ticket}`);
git("reset", "--quiet", "--hard", "FETCH_HEAD");

const skills = join(root, ".claude/skills");
if (existsSync(skills)) cpSync(skills, join(target, ".claude/skills"), { recursive: true });

console.log(`Ready: ${target}`);
console.log(`Start Claude there and run your planning skill on docs/tickets/${ticket}.md`);
