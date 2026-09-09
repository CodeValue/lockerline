import type { Agorot } from "../core/money.ts";

export const PICKUP_WINDOW_HOURS = 72;
/** Food-safety commitment to chilled senders. Not a preference. */
export const CHILLED_PICKUP_WINDOW_HOURS = 24;

export const REMINDER_HOURS_BEFORE_DEADLINE = [24, 3];

export const FREE_STORAGE_DAYS = 2;
export const STORAGE_FEE_PER_DAY: Agorot = 200;
export const HANDLING_FEE: Agorot = 150;
