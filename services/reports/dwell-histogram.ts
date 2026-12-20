import { daysBetween as dwell } from "../../packages/core/days.ts";
import type { Report } from "./row.ts";
import { countBy } from "./util.ts";

/** How many parcels stayed 1 day, 2 days, and so on. */
export const dwellHistogram: Report = (rows, at) => {
  const stays = rows.map((row): [number, number] => [row.collected_at ?? at, row.ready_at]);
  return countBy(
    stays.map((stay) => dwell(...stay)),
    (days) => `${days}d`,
  );
};
