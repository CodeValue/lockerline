// Plain JavaScript: the partner runs this file as it is.
import { daysBetween } from "../../packages/core/days.ts";

/** Days since the sender handed the parcel over, plus one line per locker. */
export const partnerFeed = (rows, at) => {
  const sinceSent = (row) => daysBetween(at, new Date(row.sent_s * 1000));
  const lines = rows.map((row) => `${row.id};${sinceSent(row)};${daysBetween(at, row.ready_iso)}`);
  return lines.join("\n");
};
