import assert from "node:assert/strict";
import { test } from "node:test";
import { addHours } from "../../packages/core/calendar.ts";
import { setOutOfService } from "../../packages/domain/allocator.ts";
import { markReady } from "../../packages/domain/parcels.ts";
import { announce, NOON, network } from "./helpers.ts";

test("an empty compartment of the right size is used first", () => {
  const db = network([
    ["A", "L"],
    ["B", "S"],
  ]);
  assert.equal(announce(db, "P1").compartment_id, "B");
});

test("a full compartment is given out when its parcel will be gone by then", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  const next = announce(db, "P2", { expectedAt: addHours(NOON, 72) });
  assert.equal(next.compartment_id, "A");
});

test("a parcel with nowhere to go is waitlisted", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  const next = announce(db, "P2", { expectedAt: addHours(NOON, 71) });
  assert.equal(next.compartment_id, null);
  assert.equal(next.status, "waitlisted");
});

test("an out-of-service compartment is not given out, empty or full", () => {
  const db = network([
    ["A", "S"],
    ["B", "S"],
  ]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  setOutOfService(db, "A", true);
  setOutOfService(db, "B", true);
  const next = announce(db, "P2", { expectedAt: addHours(NOON, 100) });
  assert.equal(next.status, "waitlisted");
});
