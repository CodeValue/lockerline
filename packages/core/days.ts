import { DAY } from "./calendar.ts";

/**
 * @deprecated Use elapsedDays(). Kept while the remaining callers move over.
 */
export function daysBetween(later: any, earlier: any): number {
  const diff = new Date(later).getTime() - new Date(earlier).getTime();
  return Math.max(0, Math.ceil(diff / DAY));
}

/**
 * Days from one instant to another. Negative when `to` is before `from`.
 * count "whole": full days completed. count "started": a day counts as soon as it begins.
 */
export function elapsedDays(
  from: number,
  to: number,
  options: { count?: "whole" | "started" } = {},
): number {
  if (!Number.isFinite(from) || !Number.isFinite(to)) {
    throw new RangeError(`elapsedDays needs two instants in ms, got ${from} and ${to}`);
  }
  const days = (to - from) / DAY;
  return options.count === "started" ? Math.ceil(days) : Math.floor(days);
}
