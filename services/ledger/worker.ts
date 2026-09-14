import type { createBrokerClient } from "../../packages/core/broker-client.ts";
import type { Log } from "../../packages/core/log.ts";
import type { ScanEvent } from "../../packages/core/scan-event.ts";
import type { Ledger } from "./store.ts";
import { feeFor } from "./tariff.ts";

const BATCH = 20;
const VISIBILITY_MS = 2000;

type Options = {
  broker: ReturnType<typeof createBrokerClient>;
  ledger: Ledger;
  log: Log;
};

/** Pulls scan events from the broker and records each one once. */
export function startWorker({ broker, ledger, log }: Options) {
  let running = true;

  const handle = async (event: ScanEvent) => {
    const fields = { key: event.key, parcelId: event.parcelId, traceId: event.traceId };
    if (ledger.has(event.key)) {
      log.info("duplicate event ignored", { ...fields, type: event.type });
      return;
    }
    const fee = await feeFor(event);
    if (ledger.record(event, fee)) log.debug("recorded", { ...fields, type: event.type });
    else log.info("duplicate event ignored", { ...fields, type: event.type });
  };

  const loop = async () => {
    while (running) {
      const messages = await broker.lease(BATCH, VISIBILITY_MS).catch(() => []);
      for (const message of messages) {
        await handle(message.body);
        await broker.ack(message.id);
      }
      if (messages.length === 0) await new Promise((resolve) => setTimeout(resolve, 50));
    }
  };

  const done = loop();
  return {
    stop() {
      running = false;
      return done;
    },
  };
}
