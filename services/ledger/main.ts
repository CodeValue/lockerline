import { createBrokerClient } from "../../packages/core/broker-client.ts";
import { config, dataPath } from "../../packages/core/config.ts";
import { createLog } from "../../packages/core/log.ts";
import { openLedger } from "./store.ts";
import { startWorker } from "./worker.ts";

startWorker({
  broker: createBrokerClient(config.brokerPort),
  ledger: openLedger(dataPath("ledger.db")),
  log: createLog("ledger"),
  concurrency: config.ledgerConcurrency,
});
