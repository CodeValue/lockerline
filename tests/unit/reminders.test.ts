import assert from "node:assert/strict";
import { test } from "node:test";
import { addHours } from "../../packages/core/calendar.ts";
import { markReady } from "../../packages/domain/parcels.ts";
import { pendingReminders, sendDueReminders } from "../../packages/domain/reminders.ts";
import { announce, NOON, network } from "./helpers.ts";

test("reminders go out 24 and 3 hours before the deadline", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  assert.equal(sendDueReminders(db, addHours(NOON, 47)), 0);
  assert.equal(sendDueReminders(db, addHours(NOON, 48)), 1);
  assert.equal(sendDueReminders(db, addHours(NOON, 69)), 1);
  assert.equal(sendDueReminders(db, addHours(NOON, 70)), 0);
});

test("a reminder that falls at night waits for 07:00 at the locker", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", addHours(NOON, 11)); // 23:00, so the 24h reminder is due at 23:00
  assert.equal(sendDueReminders(db, addHours(NOON, 59)), 0);
  assert.equal(pendingReminders(db, "P1")[0]?.due_at, addHours(NOON, 67)); // 07:00
});

test("a night reminder is dropped when the deadline comes before morning", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", addHours(NOON, 14)); // 02:00: the 3h reminder is due 23:00, deadline 02:00
  sendDueReminders(db, addHours(NOON, 14 + 48));
  assert.equal(sendDueReminders(db, addHours(NOON, 14 + 69)), 0);
  assert.equal(pendingReminders(db, "P1").filter((r) => r.due_at > addHours(NOON, 80)).length, 0);
});
