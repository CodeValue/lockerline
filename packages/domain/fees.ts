import { now } from "../core/clock.ts";
import { daysBetween } from "../core/days.ts";
import type { Agorot } from "../core/money.ts";
import type { Parcel } from "./parcels.ts";
import { FREE_STORAGE_DAYS, STORAGE_FEE_PER_DAY } from "./policy.ts";

/** Storage is free for the first days, then charged for every day that starts. */
export function storageFee(parcel: Parcel, at = now()): Agorot {
  if (parcel.ready_at === null) return 0;
  const days = daysBetween(at, parcel.ready_at);
  return Math.max(0, days - FREE_STORAGE_DAYS) * STORAGE_FEE_PER_DAY;
}
