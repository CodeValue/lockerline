import { join } from "node:path";

const gatewayPort = Number(process.env.PORT ?? 4000);

export const config = {
  gatewayPort,
  brokerPort: Number(process.env.BROKER_PORT ?? gatewayPort + 1),
  dataDir: process.env.LOCKERLINE_DATA ?? "data",
  /** Events the ledger handles at the same time within a batch. */
  ledgerConcurrency: Number(process.env.LEDGER_CONCURRENCY ?? 8),
};

export const dataPath = (name: string): string => join(config.dataDir, name);
