import { addHours } from "../core/calendar.ts";
import { now } from "../core/clock.ts";
import type { Db } from "./db.ts";
import { markReady, registerParcel } from "./parcels.ts";

/** Fixed tokens so a person or a test can open a known pickup page. */
export const DEMO_TOKENS = {
  waiting: "demo-waiting",
  promised: "demo-promised",
  chilled: "demo-chilled",
};

/** A small network with one parcel in each interesting state. */
export function seed(db: Db, at = now()): void {
  const locker = db.prepare("INSERT INTO lockers (id, name, zone) VALUES (?, ?, 'Asia/Jerusalem')");
  locker.run("TLV1", "Dizengoff Center");
  locker.run("HFA1", "Haifa Port");

  const compartment = db.prepare(
    "INSERT INTO compartments (id, locker_id, size, chilled) VALUES (?, ?, ?, ?)",
  );
  for (const [id, size, chilled] of [
    ["TLV1-S1", "S", 0],
    ["TLV1-S2", "S", 0],
    ["TLV1-M1", "M", 0],
    ["TLV1-C1", "M", 1],
  ] as const) {
    compartment.run(id, "TLV1", size, chilled);
  }
  for (const id of ["HFA1-L1", "HFA1-L2"]) compartment.run(id, "HFA1", "L", 0);

  const add = (id: string, recipient: string, size: "S" | "M" | "L", more = {}) =>
    registerParcel(db, {
      id,
      recipient,
      phone: "050-0000000",
      size,
      lockerId: "TLV1",
      expectedAt: at,
      ...more,
    });
  const token = db.prepare("UPDATE parcels SET token = ? WHERE id = ?");

  add("P-1001", "Noa Levi", "S");
  markReady(db, "P-1001", addHours(at, -50));
  token.run(DEMO_TOKENS.waiting, "P-1001");

  add("P-1002", "Omar Haddad", "M");
  markReady(db, "P-1002", addHours(at, -66));
  token.run(DEMO_TOKENS.promised, "P-1002");

  add("P-1003", "Maya Cohen", "M", { chilled: true });
  markReady(db, "P-1003", addHours(at, -10));
  token.run(DEMO_TOKENS.chilled, "P-1003");

  add("P-1004", "Daniel Katz", "M", { expectedAt: addHours(at, 9) });
  add("P-1005", "Yael Mizrahi", "L", { lockerId: "HFA1", expectedAt: addHours(at, 5) });
}
