import assert from "node:assert/strict";
import { test } from "node:test";
import { addHours } from "../../packages/core/calendar.ts";
import { compensateOutage } from "../../packages/domain/outage.ts";
import {
  collect,
  expireOverdue,
  getParcel,
  markReady,
  setDeadline,
} from "../../packages/domain/parcels.ts";
import { pendingReminders } from "../../packages/domain/reminders.ts";
import { announce, NOON, network } from "./helpers.ts";

test("the pickup window is 72 hours, 24 for chilled", () => {
  const db = network([
    ["A", "S"],
    ["C", "S", 1],
  ]);
  announce(db, "P1");
  announce(db, "P2", { chilled: true });
  assert.equal(markReady(db, "P1", NOON).pickup_deadline, addHours(NOON, 72));
  assert.equal(markReady(db, "P2", NOON).pickup_deadline, addHours(NOON, 24));
});

test("moving a deadline is stored and moves the reminders with it", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  setDeadline(db, "P1", addHours(NOON, 100), NOON);
  assert.equal(getParcel(db, "P1")?.pickup_deadline, addHours(NOON, 100));
  assert.deepEqual(
    pendingReminders(db, "P1").map((r) => r.due_at),
    [addHours(NOON, 76), addHours(NOON, 97)],
  );
});

test("an outage gives waiting parcels their hours back", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  compensateOutage(db, "T", 5, NOON);
  assert.equal(getParcel(db, "P1")?.pickup_deadline, addHours(NOON, 77));
});

test("collecting and expiring both free the compartment", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  collect(db, "P1");
  assert.equal(announce(db, "P2").compartment_id, "A");
  markReady(db, "P2", NOON);
  assert.deepEqual(expireOverdue(db, addHours(NOON, 72)), ["P2"]);
  assert.equal(announce(db, "P3").compartment_id, "A");
});
