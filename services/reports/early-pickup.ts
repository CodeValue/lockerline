import { daysBetween } from "../../packages/core/days.ts";
import type { Report } from "./row.ts";

/** Days a recipient left unused. Feeds the average that marketing quotes. */
export const earlyPickup: Report = (rows) => {
  const collected = rows.filter((row) => row.collected_at !== null);
  const spare = collected.map((row) => daysBetween(row.pickup_deadline, row.collected_at));
  return { average: spare.reduce((a, b) => a + b, 0) / collected.length, spare };
};
