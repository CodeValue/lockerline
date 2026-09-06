import { appendFileSync, mkdirSync } from "node:fs";
import { config, dataPath } from "./config.ts";

type Fields = Record<string, unknown>;

/** JSON lines to data/logs/<service>.jsonl, and to the terminal unless LOG_QUIET is set. */
export function createLog(service: string) {
  mkdirSync(`${config.dataDir}/logs`, { recursive: true });
  const file = dataPath(`logs/${service}.jsonl`);
  const write = (level: string, msg: string, fields: Fields = {}) => {
    const line = JSON.stringify({ at: new Date().toISOString(), service, level, msg, ...fields });
    appendFileSync(file, `${line}\n`);
    if (!process.env.LOG_QUIET && level !== "debug") console.log(line);
  };
  return {
    debug: (msg: string, fields?: Fields) => write("debug", msg, fields),
    info: (msg: string, fields?: Fields) => write("info", msg, fields),
    warn: (msg: string, fields?: Fields) => write("warn", msg, fields),
    error: (msg: string, fields?: Fields) => write("error", msg, fields),
  };
}

export type Log = ReturnType<typeof createLog>;
