import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { ScanEvent } from "../../packages/core/scan-event.ts";

/** The ledger's own database: who held each parcel and when, and what we charge the sender for it. */
export function openLedger(path = ":memory:") {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS custody (
      key TEXT PRIMARY KEY,
      parcel_id TEXT NOT NULL,
      type TEXT NOT NULL,
      device_id TEXT NOT NULL,
      scanned_at INTEGER NOT NULL,
      received_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS charges (
      custody_key TEXT PRIMARY KEY REFERENCES custody (key),
      parcel_id TEXT NOT NULL,
      amount INTEGER NOT NULL
    );
  `);
  return {
    db,
    has: (key: string) => db.prepare("SELECT 1 FROM custody WHERE key = ?").get(key) !== undefined,
    /** Records a scan once. Returns false when the key is already there. */
    record(event: ScanEvent, fee: number): boolean {
      const result = db
        .prepare(
          `INSERT INTO custody (key, parcel_id, type, device_id, scanned_at, received_at)
           VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (key) DO NOTHING`,
        )
        .run(
          event.key,
          event.parcelId,
          event.type,
          event.deviceId,
          event.scannedAt,
          event.receivedAt,
        );
      if (result.changes === 0) return false;
      if (fee > 0) {
        db.prepare("INSERT INTO charges (custody_key, parcel_id, amount) VALUES (?, ?, ?)").run(
          event.key,
          event.parcelId,
          fee,
        );
      }
      return true;
    },
  };
}

export type Ledger = ReturnType<typeof openLedger>;
