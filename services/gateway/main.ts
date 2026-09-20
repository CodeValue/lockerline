import { createBrokerClient } from "../../packages/core/broker-client.ts";
import { config, dataPath } from "../../packages/core/config.ts";
import { createLog } from "../../packages/core/log.ts";
import { openDb } from "../../packages/domain/db.ts";
import { createGateway } from "./server.ts";

await createGateway({
  db: openDb(dataPath("lockerline.db")),
  broker: createBrokerClient(config.brokerPort),
  log: createLog("gateway"),
}).listen(config.gatewayPort);
