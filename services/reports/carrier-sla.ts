import { daysBetween } from "../../packages/core/days.ts";
import type { Report, Row } from "./row.ts";

const SLA_DAYS = 2;

const transit = (row: any) => daysBetween(row.ready_iso, row.created_iso);

/** Parcels a carrier took too long to bring. */
export const carrierSla: Report = (rows: Row[]) => ({
  late: rows.filter((row) => transit(row) > SLA_DAYS).map((row) => row.id),
  transit: Object.fromEntries(rows.map((row) => [row.id, transit(row)])),
});
