import { daysBetween } from "../../packages/core/days.ts";
import type { Report } from "./row.ts";

/** How old each waiting parcel is, counting today. */
export const aging: Report = (rows, at) =>
  rows
    .filter((row) => row.collected_at === null)
    .map((row) => ({ id: row.id, day: daysBetween(at, row.ready_at) }));
