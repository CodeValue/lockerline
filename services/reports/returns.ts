import type { Report } from "./row.ts";
import { daysBetween } from "./util.ts";

/** Days a parcel sat before it went back. */
export const returns: Report = (rows) =>
  rows.map((row) => ({
    id: row.id,
    waited: daysBetween(row.returned_at, row.pickup_deadline) || "n/a",
  }));
