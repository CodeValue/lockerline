# Exported session, part 5: exploring

**Claude:** Let me read the rest of the services to be sure.

```ts
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import type { createBrokerClient } from "../../packages/core/broker-client.ts";
import { humanDuration } from "../../packages/core/calendar.ts";
import { now } from "../../packages/core/clock.ts";
import { createRouter, HttpError, sendJson } from "../../packages/core/http.ts";
import type { Log } from "../../packages/core/log.ts";
import { type Scan, scanKey } from "../../packages/core/scan-event.ts";
import { setOutOfService } from "../../packages/domain/allocator.ts";
import type { Db } from "../../packages/domain/db.ts";
import { storageFee } from "../../packages/domain/fees.ts";
import { compensateOutage } from "../../packages/domain/outage.ts";
import {
  collect,
  getParcel,
  getParcelByToken,
  listParcels,
  markReady,
  type Parcel,
  registerParcel,
} from "../../packages/domain/parcels.ts";

const webDir = join(import.meta.dirname, "../../web");
const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
};

type Options = { db: Db; broker: Pick<ReturnType<typeof createBrokerClient>, "publish">; log: Log };

export function createGateway({ db, broker, log }: Options) {
  const router = createRouter(async (path, res) => {
    const file = path === "/" ? "/console.html" : path.startsWith("/p/") ? "/pickup.html" : path;
    const full = normalize(join(webDir, file));
    if (!full.startsWith(webDir)) throw new HttpError(404, "Not found");
    const content = await readFile(full).catch(() => {
      throw new HttpError(404, "Not found");
    });
    res.writeHead(200, { "content-type": contentTypes[extname(full)] ?? "text/plain" });
    res.end(content);
  });

  const mustFind = (parcel: Parcel | undefined) => {
    if (!parcel) throw new HttpError(404, "No such parcel");
    return parcel;
  };

  router.on("GET /healthz", () => ({ ok: true }));

  router.on("POST /scans", async ({ body }, res) => {
    const scan = body as Scan;
    if (!scan.parcelId || !scan.type || !scan.deviceId) throw new HttpError(400, "Incomplete scan");
    const receivedAt = now();
    const traceId = randomUUID().slice(0, 8);
    const key = scanKey(scan, receivedAt);
    log.info("scan accepted", { traceId, key, ...scan });

    if (getParcel(db, scan.parcelId)) {
      if (scan.type === "stored") markReady(db, scan.parcelId, receivedAt);
      if (scan.type === "collected") collect(db, scan.parcelId);
    }
    await broker.publish({ ...scan, key, receivedAt, traceId });
    log.debug("scan published", { traceId, waitedMs: now() - receivedAt });
    sendJson(res, 202, { traceId });
  });

  router.on("POST /api/parcels", ({ body }) => registerParcel(db, body));
  router.on("GET /api/parcels", () => {
    const at = now();
    return listParcels(db).map((parcel) => ({
      ...toView(parcel, at),
      waiting: parcel.status === "ready" ? humanDuration(at - parcel.ready_at!) : null,
    }));
  });

  router.on("GET /api/parcels/:id", ({ params }) =>
    toView(mustFind(getParcel(db, params.id!)), now()),
  );

  router.on("GET /api/pickup/:token", ({ params }) =>
    toPickupView(mustFind(getParcelByToken(db, params.token!)), now()),
  );

  router.on("POST /api/pickup/:token/collect", ({ params }) => {
    const parcel = mustFind(getParcelByToken(db, params.token!));
    if (parcel.status !== "ready")
      throw new HttpError(409, "This parcel is not waiting for pickup");
    return toPickupView(collect(db, parcel.id), now());
  });

  router.on("POST /api/lockers/:id/outage", ({ params, body }) =>
    compensateOutage(db, params.id!, Number(body.hours)).map((p) => p.id),
  );

  router.on("POST /api/compartments/:id/out-of-service", ({ params, body }) => {
    if (!setOutOfService(db, params.id!, body.outOfService !== false)) {
      throw new HttpError(404, "No such compartment");
    }
    log.info("compartment service state", { compartmentId: params.id, ...body });
  });

  return router;
}

/** What the ops console sees. */
function toView(parcel: Parcel, at: number) {
  return {
    id: parcel.id,
    recipient: parcel.recipient,
    size: parcel.size,
    chilled: parcel.chilled === 1,
    status: parcel.status,
    lockerId: parcel.locker_id,
    compartmentId: parcel.compartment_id,
    readyAt: parcel.ready_at,
    pickupDeadline: parcel.pickup_deadline,
    storageFee: storageFee(parcel, at),
  };
}

/** What the recipient sees. Anyone with the link can open it, so it carries no phone number. */
function toPickupView(parcel: Parcel, at: number) {
  return {
    id: parcel.id,
    firstName: parcel.recipient.split(" ")[0],
    status: parcel.status,
    compartmentId: parcel.compartment_id,
    pickupDeadline: parcel.pickup_deadline,
    storageFee: storageFee(parcel, at),
  };
}
```
```ts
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
```
```ts
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { ScanEvent } from "../../packages/core/scan-event.ts";

/** The ledger's own database: who held each parcel and when, and what we charge the sender for it. */
export function openLedger(path = ":memory:") {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS custody (
      key TEXT PRIMARY KEY,
      parcel_id TEXT NOT NULL,
      type TEXT NOT NULL,
      device_id TEXT NOT NULL,
      scanned_at INTEGER NOT NULL,
      received_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS charges (
      custody_key TEXT PRIMARY KEY REFERENCES custody (key),
      parcel_id TEXT NOT NULL,
      amount INTEGER NOT NULL
    );
  `);
  return {
    db,
    has: (key: string) => db.prepare("SELECT 1 FROM custody WHERE key = ?").get(key) !== undefined,
    /** Records a scan once. Returns false when the key is already there. */
    record(event: ScanEvent, fee: number): boolean {
      const result = db
        .prepare(
          `INSERT INTO custody (key, parcel_id, type, device_id, scanned_at, received_at)
           VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (key) DO NOTHING`,
        )
        .run(
          event.key,
          event.parcelId,
          event.type,
          event.deviceId,
          event.scannedAt,
          event.receivedAt,
        );
      if (result.changes === 0) return false;
      if (fee > 0) {
        db.prepare("INSERT INTO charges (custody_key, parcel_id, amount) VALUES (?, ?, ?)").run(
          event.key,
          event.parcelId,
          fee,
        );
      }
      return true;
    },
  };
}

export type Ledger = ReturnType<typeof openLedger>;
```
```ts
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export type Request = { params: Record<string, string>; body: any; raw: IncomingMessage };
type Handler = (req: Request, res: ServerResponse) => unknown;

/** A very small router: "GET /api/parcels/:id" -> handler. A returned value is sent as JSON. */
export function createRouter(fallback?: (path: string, res: ServerResponse) => Promise<void>) {
  const routes: { method: string; pattern: RegExp; keys: string[]; handler: Handler }[] = [];

  const on = (route: string, handler: Handler) => {
    const [method, path] = route.split(" ") as [string, string];
    const keys = [...path.matchAll(/:(\w+)/g)].map((m) => m[1]!);
    const pattern = new RegExp(`^${path.replace(/:\w+/g, "([^/]+)")}$`);
    routes.push({ method, pattern, keys, handler });
  };

  const handle = async (raw: IncomingMessage, res: ServerResponse) => {
    const path = new URL(raw.url ?? "/", "http://localhost").pathname;
    try {
      for (const route of routes) {
        const match = route.method === raw.method && path.match(route.pattern);
        if (!match) continue;
        const params = Object.fromEntries(route.keys.map((k, i) => [k, match[i + 1]!]));
        const result = await route.handler({ params, body: await readJson(raw), raw }, res);
        if (!res.writableEnded) sendJson(res, 200, result ?? { ok: true });
        return;
      }
      if (fallback && raw.method === "GET") return await fallback(path, res);
      throw new HttpError(404, "Not found");
    } catch (error) {
      const status = error instanceof HttpError ? error.status : 500;
      sendJson(res, status, { error: (error as Error).message });
    }
  };

  return { on, listen: (port: number) => listen(createServer(handle), port) };
}

export function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

async function readJson(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    throw new HttpError(400, "Body is not valid JSON");
  }
}

function listen(server: Server, port: number): Promise<Server> {
  return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
}
```
```ts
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
```

**Claude:** None of these are needed for the receipt, but now I have the full picture.
