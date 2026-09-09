import { addHours } from "../../packages/core/calendar.ts";
import { type Db, openDb } from "../../packages/domain/db.ts";
import { type NewParcel, registerParcel } from "../../packages/domain/parcels.ts";

/** A Sunday, 12:00 in Israel. */
export const NOON = Date.parse("2026-11-01T10:00:00Z");

export function network(compartments: [id: string, size: string, chilled?: number][]): Db {
  const db = openDb();
  db.prepare("INSERT INTO lockers (id, name, zone) VALUES ('T', 'Test', 'Asia/Jerusalem')").run();
  for (const [id, size, chilled = 0] of compartments) {
    db.prepare("INSERT INTO compartments (id, locker_id, size, chilled) VALUES (?, 'T', ?, ?)").run(
      id,
      size,
      chilled,
    );
  }
  return db;
}

export const announce = (db: Db, id: string, more: Partial<NewParcel> = {}) =>
  registerParcel(db, {
    id,
    recipient: "Test Person",
    phone: "050-0000000",
    size: "S",
    lockerId: "T",
    expectedAt: addHours(NOON, 1),
    ...more,
  });
