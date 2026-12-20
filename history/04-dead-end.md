# Exported session, part 4: receipt table

**Claude:** I'll store receipts in their own table so they never change. I'll add it to `001_init.sql`.

```sql
CREATE TABLE receipts (
  id INTEGER PRIMARY KEY,
  parcel_id TEXT NOT NULL,
  handling INTEGER, storage INTEGER, return_fee INTEGER,
  net INTEGER, vat INTEGER, total INTEGER,
  created_at INTEGER NOT NULL
);
```

**Eitan:** hmm no, not in the old migration. actually do we need a table at all

**Claude:** You're right. I'll revert it. Let me re-read the domain code first.

```ts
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
```
```ts
import type { Db } from "./db.ts";
import type { Parcel } from "./parcels.ts";

/**
 * Finds a compartment for an inbound parcel and reserves it. Returns null when there is none.
 * An empty compartment is best. Otherwise a full one will do if it empties before we need it.
 */
export function allocate(db: Db, parcel: Parcel): string | null {
  const empty = db
    .prepare(
      `SELECT id FROM compartments
       WHERE locker_id = ? AND size = ? AND chilled = ?
         AND occupied_by IS NULL AND promised_to IS NULL
         AND out_of_service = 0
       ORDER BY id LIMIT 1`,
    )
    .get(parcel.locker_id, parcel.size, parcel.chilled) as { id: string } | undefined;

  const next =
    empty ??
    (db
      .prepare(
        `SELECT c.id FROM compartments c JOIN parcels p ON p.id = c.occupied_by
         WHERE c.locker_id = ? AND c.size = ? AND c.chilled = ?
           AND c.promised_to IS NULL AND p.pickup_deadline <= ?
           AND c.out_of_service = 0
         ORDER BY p.pickup_deadline LIMIT 1`,
      )
      .get(parcel.locker_id, parcel.size, parcel.chilled, parcel.expected_at) as
      | { id: string }
      | undefined);

  if (!next) return null;
  db.prepare("UPDATE compartments SET promised_to = ? WHERE id = ?").run(parcel.id, next.id);
  return next.id;
}

export function occupyCompartment(db: Db, parcel: Parcel): void {
  const compartment = db
    .prepare("SELECT occupied_by FROM compartments WHERE id = ?")
    .get(parcel.compartment_id) as { occupied_by: string | null } | undefined;
  if (compartment?.occupied_by && compartment.occupied_by !== parcel.id) {
    throw new Error(`Compartment ${parcel.compartment_id} still holds ${compartment.occupied_by}`);
  }
  db.prepare("UPDATE compartments SET occupied_by = ?, promised_to = NULL WHERE id = ?").run(
    parcel.id,
    parcel.compartment_id,
  );
}

export function freeCompartment(db: Db, parcelId: string): void {
  db.prepare("UPDATE compartments SET occupied_by = NULL WHERE occupied_by = ?").run(parcelId);
}

/** Takes a compartment out of service. A parcel already inside stays collectable. */
export function setOutOfService(db: Db, compartmentId: string, outOfService: boolean): boolean {
  const result = db
    .prepare("UPDATE compartments SET out_of_service = ? WHERE id = ?")
    .run(outOfService ? 1 : 0, compartmentId);
  return result.changes === 1;
}
```
```ts
import { addHours, localHour, nextLocalHour } from "../core/calendar.ts";
import { now } from "../core/clock.ts";
import type { Db } from "./db.ts";
import { QUIET_HOURS, REMINDER_HOURS_BEFORE_DEADLINE } from "./policy.ts";

export type Reminder = { id: number; parcel_id: string; due_at: number; sent_at: number | null };

export function scheduleReminders(db: Db, parcelId: string, deadline: number, at = now()): void {
  const insert = db.prepare("INSERT INTO reminders (parcel_id, due_at) VALUES (?, ?)");
  for (const hours of REMINDER_HOURS_BEFORE_DEADLINE) {
    const dueAt = addHours(deadline, -hours);
    if (dueAt > at) insert.run(parcelId, dueAt);
  }
}

export const cancelReminders = (db: Db, parcelId: string) =>
  db.prepare("DELETE FROM reminders WHERE parcel_id = ? AND sent_at IS NULL").run(parcelId);

export const pendingReminders = (db: Db, parcelId: string) =>
  db
    .prepare("SELECT * FROM reminders WHERE parcel_id = ? AND sent_at IS NULL ORDER BY due_at")
    .all(parcelId) as Reminder[];

type DueReminder = Reminder & { phone: string; zone: string; pickup_deadline: number };

/** Sends every reminder that is due. Returns the number sent. */
export function sendDueReminders(db: Db, at = now()): number {
  const due = db
    .prepare(
      `SELECT r.*, p.phone, p.pickup_deadline, l.zone FROM reminders r
       JOIN parcels p ON p.id = r.parcel_id JOIN lockers l ON l.id = p.locker_id
       WHERE r.sent_at IS NULL AND r.due_at <= ? AND p.status = 'ready'`,
    )
    .all(at) as DueReminder[];
  let sent = 0;
  for (const reminder of due) {
    if (postponeForQuietHours(db, reminder, at)) continue;
    db.prepare("INSERT INTO outbox (parcel_id, phone, text, sent_at) VALUES (?, ?, ?, ?)").run(
      reminder.parcel_id,
      reminder.phone,
      `Your parcel ${reminder.parcel_id} is waiting. Please collect it in time.`,
      at,
    );
    db.prepare("UPDATE reminders SET sent_at = ? WHERE id = ?").run(at, reminder.id);
    sent += 1;
  }
  return sent;
}

/** During quiet hours a reminder waits for morning, or is dropped if morning is too late to help. */
function postponeForQuietHours(db: Db, reminder: DueReminder, at: number): boolean {
  const hour = localHour(at, reminder.zone);
  if (hour < QUIET_HOURS.from && hour >= QUIET_HOURS.to) return false;
  const morning = nextLocalHour(at, QUIET_HOURS.to, reminder.zone);
  if (morning >= reminder.pickup_deadline) {
    db.prepare("DELETE FROM reminders WHERE id = ?").run(reminder.id);
  } else {
    db.prepare("UPDATE reminders SET due_at = ? WHERE id = ?").run(morning, reminder.id);
  }
  return true;
}
```

**Claude:** Reverted. We compute the receipt when it's asked for.

**Eitan:** leave the table idea in the notes, maybe later
