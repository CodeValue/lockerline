import { config } from "../../packages/core/config.ts";
import { startBroker } from "./server.ts";

await startBroker(config.brokerPort);
