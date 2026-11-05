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
