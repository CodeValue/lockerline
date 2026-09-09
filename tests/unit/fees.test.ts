import assert from "node:assert/strict";
import { test } from "node:test";
import { addHours } from "../../packages/core/calendar.ts";
import { elapsedDays } from "../../packages/core/days.ts";
import { roundHalfEven } from "../../packages/core/money.ts";
import { storageFee } from "../../packages/domain/fees.ts";
import { markReady } from "../../packages/domain/parcels.ts";
import { announce, NOON, network } from "./helpers.ts";

test("storage is free for two days, then every day that starts costs 2 shekels", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  const parcel = markReady(db, "P1", NOON);
  assert.equal(storageFee(parcel, addHours(NOON, 48)), 0);
  assert.equal(storageFee(parcel, addHours(NOON, 49)), 200);
  assert.equal(storageFee(parcel, addHours(NOON, 73)), 400);
});

test("elapsedDays counts whole or started days and keeps the sign", () => {
  assert.equal(elapsedDays(NOON, addHours(NOON, 25)), 1);
  assert.equal(elapsedDays(NOON, addHours(NOON, 25), { count: "started" }), 2);
  assert.equal(elapsedDays(addHours(NOON, 48), NOON), -2);
});

test("half an agora rounds to the even neighbour", () => {
  assert.deepEqual([0.5, 1.5, 2.5, 2.51].map(roundHalfEven), [0, 2, 2, 3]);
});
