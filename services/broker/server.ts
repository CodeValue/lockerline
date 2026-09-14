import { createRouter } from "../../packages/core/http.ts";
import { createLog } from "../../packages/core/log.ts";

/** The managed queue confirms a publish once its standby has it. Locally that costs the same wait. */
const REPLICATION_MS = 12;

type Message = { id: string; body: unknown; deliveries: number; visibleAt: number };

/**
 * At-least-once queue. A leased message comes back if it is not acknowledged in time,
 * so consumers must expect to see a message more than once.
 */
export function startBroker(port: number) {
  const log = createLog("broker");
  const messages = new Map<string, Message>();
  let nextId = 1;
  const router = createRouter();

  router.on("POST /publish", async ({ body }) => {
    await new Promise((resolve) => setTimeout(resolve, REPLICATION_MS));
    const id = String(nextId++);
    messages.set(id, { id, body: body.event, deliveries: 0, visibleAt: 0 });
    log.debug("published", { messageId: id, traceId: body.event?.traceId });
    return { id };
  });

  router.on("POST /lease", ({ body }) => {
    const leased: { id: string; body: unknown }[] = [];
    for (const message of messages.values()) {
      if (leased.length >= body.max) break;
      if (message.visibleAt > Date.now()) continue;
      message.visibleAt = Date.now() + body.visibilityMs;
      message.deliveries += 1;
      if (message.deliveries > 1) {
        log.warn("redelivered", { messageId: message.id, deliveries: message.deliveries });
      }
      leased.push({ id: message.id, body: message.body });
    }
    return { messages: leased };
  });

  router.on("POST /ack", ({ body }) => ({ removed: messages.delete(body.id) }));
  router.on("GET /depth", () => ({ depth: messages.size }));
  return router.listen(port);
}
