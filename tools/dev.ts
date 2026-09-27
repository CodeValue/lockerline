// Runs the whole system: broker, gateway, ledger, notifier.
//   node tools/dev.ts [--fresh] [--quiet] [--port=4000] [--data=data]
import { spawn } from "node:child_process";
import { rmSync } from "node:fs";
import { join } from "node:path";
import { openDb } from "../packages/domain/db.ts";
import { seed } from "../packages/domain/seed.ts";

const flag = (name: string) => process.argv.includes(`--${name}`);
const value = (name: string, fallback: string) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1] ?? fallback;

const port = value("port", process.env.PORT ?? "4000");
const data = value("data", process.env.LOCKERLINE_DATA ?? "data");

if (flag("fresh")) rmSync(data, { recursive: true, force: true });
const db = openDb(join(data, "lockerline.db"));
if (!db.prepare("SELECT 1 FROM lockers").get()) seed(db);
db.close();

const env = {
  ...process.env,
  PORT: port,
  LOCKERLINE_DATA: data,
  NODE_NO_WARNINGS: "1",
  ...(flag("quiet") ? { LOG_QUIET: "1" } : {}),
};
const children = ["broker", "gateway", "ledger", "notifier"].map((name) =>
  spawn(process.execPath, [`services/${name}/main.ts`], { env, stdio: "inherit" }),
);

const stop = () => {
  for (const child of children) child.kill();
  process.exit();
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
for (const child of children) child.on("exit", (code) => code && stop());

console.log(`Ops console   http://127.0.0.1:${port}/`);
console.log(`Pickup page   http://127.0.0.1:${port}/p/demo-waiting`);
