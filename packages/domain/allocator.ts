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
