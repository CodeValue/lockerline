import { daysBetween } from "../../packages/core/days.ts";
import type { Report } from "./row.ts";

/** Total days past deadline per locker. */
export const overdue: Report = (rows, at) => {
  const totals: Record<string, number> = {};
  for (const row of rows) {
    const late = daysBetween(row.collected_at ?? at, row.pickup_deadline);
    totals[row.locker] = (totals[row.locker] ?? 0) + late;
  }
  return totals;
};
