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
