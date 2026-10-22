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
