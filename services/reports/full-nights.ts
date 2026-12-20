import { daysBetween } from "../../packages/core/days.ts";
import type { Report } from "./row.ts";

/** Nights a compartment was taken. A parcel that comes and goes the same day costs none. */
export const fullNights: Report = (rows, at) =>
  rows.reduce((sum, row) => {
    const nights = daysBetween(row.collected_at ?? at, row.ready_at) - 1;
    return sum + Math.max(0, nights);
  }, 0);
