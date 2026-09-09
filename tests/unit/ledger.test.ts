import assert from "node:assert/strict";
import { test } from "node:test";
import type { ScanEvent } from "../../packages/core/scan-event.ts";
import { openLedger } from "../../services/ledger/store.ts";

const event: ScanEvent = {
  key: "k1",
  parcelId: "P1",
  type: "stored",
  deviceId: "hand-1",
  scannedAt: 1,
  receivedAt: 2,
  traceId: "t1",
};

test("a redelivered event is recorded and charged once", () => {
  const ledger = openLedger();
  assert.equal(ledger.record(event, 150), true);
  assert.equal(ledger.record(event, 150), false);
  assert.equal(ledger.db.prepare("SELECT COUNT(*) AS n FROM charges").get()?.n, 1);
});
