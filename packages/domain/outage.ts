import { addHours } from "../core/calendar.ts";
import { now } from "../core/clock.ts";
import type { Db } from "./db.ts";
import { type Parcel, setDeadline } from "./parcels.ts";

/** A locker that was offline gives its waiting parcels the lost hours back. Chilled ones never. */
export function compensateOutage(db: Db, lockerId: string, hours: number, at = now()): Parcel[] {
  const waiting = db
    .prepare("SELECT * FROM parcels WHERE locker_id = ? AND status = 'ready' AND chilled = 0")
    .all(lockerId) as Parcel[];
  return waiting.map((p) => setDeadline(db, p.id, addHours(p.pickup_deadline!, hours), at));
}
