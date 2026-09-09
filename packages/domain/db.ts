import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";

export type Db = DatabaseSync;

const migrationsDir = join(import.meta.dirname, "migrations");

/** Opens the operations database and applies any migration it has not seen. */
export function openDb(path = ":memory:"): Db {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec("PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;");
  db.exec("CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY)");
  const files = readdirSync(migrationsDir).filter((f) => f.endsWith(".sql"));
  for (const name of files.sort()) {
    if (db.prepare("SELECT 1 FROM migrations WHERE name = ?").get(name)) continue;
    db.exec(readFileSync(join(migrationsDir, name), "utf8"));
    db.prepare("INSERT INTO migrations (name) VALUES (?)").run(name);
  }
  return db;
}

/** Runs `work` in one transaction. Do not nest. */
export function transaction<T>(db: Db, work: () => T): T {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = work();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
