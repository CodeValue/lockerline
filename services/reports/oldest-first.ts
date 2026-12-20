import type { Report } from "./row.ts";
import { daysBetween } from "./util.ts";

/** Waiting order for the morning round. Same-day parcels keep the export's order. */
export const oldestFirst: Report = (rows) =>
  [...rows]
    .sort((a, b) => daysBetween(a.ready_at, b.ready_at) - daysBetween(b.ready_at, a.ready_at))
    .map((row) => row.id);
