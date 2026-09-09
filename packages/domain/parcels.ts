import { randomBytes } from "node:crypto";
import { addHours } from "../core/calendar.ts";
import { now } from "../core/clock.ts";
import { allocate, freeCompartment, occupyCompartment } from "./allocator.ts";
import { type Db, transaction } from "./db.ts";
import { CHILLED_PICKUP_WINDOW_HOURS, PICKUP_WINDOW_HOURS } from "./policy.ts";
import { cancelReminders, scheduleReminders } from "./reminders.ts";

export type ParcelStatus = "waitlisted" | "inbound" | "ready" | "collected" | "expired";

export type Parcel = {
  id: string;
  token: string;
  recipient: string;
  phone: string;
  size: "S" | "M" | "L";
  chilled: 0 | 1;
  status: ParcelStatus;
  locker_id: string;
  compartment_id: string | null;
  expected_at: number;
  ready_at: number | null;
  pickup_deadline: number | null;
};

export type NewParcel = {
  id: string;
  recipient: string;
  phone: string;
  size: "S" | "M" | "L";
  chilled?: boolean;
  lockerId: string;
  expectedAt: number;
};

export const getParcel = (db: Db, id: string) =>
  db.prepare("SELECT * FROM parcels WHERE id = ?").get(id) as Parcel | undefined;

export const getParcelByToken = (db: Db, token: string) =>
  db.prepare("SELECT * FROM parcels WHERE token = ?").get(token) as Parcel | undefined;

export const listParcels = (db: Db) =>
  db.prepare("SELECT * FROM parcels ORDER BY expected_at, id").all() as Parcel[];

/** Announces a parcel and finds it a compartment, now or later. */
export function registerParcel(db: Db, input: NewParcel): Parcel {
  return transaction(db, () => {
    const token = randomBytes(6).toString("hex");
    db.prepare(
      `INSERT INTO parcels (id, token, recipient, phone, size, chilled, status, locker_id, expected_at)
       VALUES (?, ?, ?, ?, ?, ?, 'inbound', ?, ?)`,
    ).run(
      input.id,
      token,
      input.recipient,
      input.phone,
      input.size,
      input.chilled ? 1 : 0,
      input.lockerId,
      input.expectedAt,
    );
    const compartment = allocate(db, getParcel(db, input.id)!);
    db.prepare("UPDATE parcels SET compartment_id = ?, status = ? WHERE id = ?").run(
      compartment,
      compartment ? "inbound" : "waitlisted",
      input.id,
    );
    return getParcel(db, input.id)!;
  });
}

/** The courier put the parcel in its compartment: the pickup window starts. */
export function markReady(db: Db, id: string, at = now()): Parcel {
  return transaction(db, () => {
    const parcel = getParcel(db, id)!;
    if (parcel.status !== "inbound") return parcel;
    const window = parcel.chilled ? CHILLED_PICKUP_WINDOW_HOURS : PICKUP_WINDOW_HOURS;
    const deadline = addHours(at, window);
    occupyCompartment(db, parcel);
    db.prepare(
      "UPDATE parcels SET status = 'ready', ready_at = ?, pickup_deadline = ? WHERE id = ?",
    ).run(at, deadline, id);
    scheduleReminders(db, id, deadline, at);
    return getParcel(db, id)!;
  });
}

/** The one way to move a pickup deadline. Reminders follow it. */
export function setDeadline(db: Db, id: string, deadline: number, at = now()): Parcel {
  const parcel = getParcel(db, id)!;
  db.prepare("UPDATE parcels SET pickup_deadline = ? WHERE id = ?").run(deadline, id);
  cancelReminders(db, id);
  scheduleReminders(db, id, deadline, at);
  return { ...parcel, pickup_deadline: deadline };
}

export function collect(db: Db, id: string): Parcel {
  return transaction(db, () => {
    db.prepare("UPDATE parcels SET status = 'collected' WHERE id = ?").run(id);
    cancelReminders(db, id);
    freeCompartment(db, id);
    return getParcel(db, id)!;
  });
}

/** Parcels past their deadline go back to the sender and free their compartment. */
export function expireOverdue(db: Db, at = now()): string[] {
  const overdue = db
    .prepare("SELECT id FROM parcels WHERE status = 'ready' AND pickup_deadline <= ?")
    .all(at) as { id: string }[];
  for (const { id } of overdue) {
    transaction(db, () => {
      db.prepare("UPDATE parcels SET status = 'expired' WHERE id = ?").run(id);
      cancelReminders(db, id);
      freeCompartment(db, id);
    });
  }
  return overdue.map((p) => p.id);
}
