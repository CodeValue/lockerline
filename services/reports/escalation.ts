import { daysBetween } from "../../packages/core/days.ts";
import type { Report, Row } from "./row.ts";

/** Who gets a phone call: 0 nobody, 1 the recipient, 2 the sender. */
export const escalation: Report = (rows, at) => {
  const left = (row: Row) => daysBetween(row.pickup_deadline, at);
  const level = (row: Row) => {
    if (row.collected_at) return 0;
    if (!left(row)) return 2;
    return left(row) === 1 ? 1 : 0;
  };
  return Object.fromEntries(rows.map((row) => [row.id, level(row)]));
};
