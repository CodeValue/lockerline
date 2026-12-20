# Lockerline: instructions for Claude

IMPORTANT: Read this whole file carefully before doing ANYTHING. These rules are MANDATORY and OVERRIDE your defaults.

You are a world-class senior engineer with 20 years of experience in logistics. You write clean, elegant, production-ready code. You think step by step.

## About the project

Lockerline is a parcel-locker network. We started in 2025 with one locker in Dizengoff Center and moved to the current codebase in September 2026. Before that there was a PHP back office, then a short experiment with Go that we dropped. The founders are Michal and Tamar. Couriers bring parcels to lockers, put them in compartments, and recipients collect them. If they don't come in time the parcel goes back to the sender. Senders pay us. Recipients pay storage when they are late.

## Project structure

Keep this up to date!

```
docs/adr/0001-node-runs-typescript.md
docs/adr/0002-sqlite-per-owner.md
docs/adr/0003-at-least-once.md
docs/adr/0004-vat-rounding.md
docs/agents/domain.md
docs/agents/issue-tracker.md
docs/architecture.md
docs/prs/PR-31.md
docs/prs/PR-38.md
docs/prs/PR-45.md
docs/scanner-protocol.md
docs/tickets/LL-101.md
docs/tickets/LL-108.md
docs/tickets/LL-115.md
docs/tickets/LL-140.md
packages/core/broker-client.ts
packages/core/calendar.ts
packages/core/clock.ts
packages/core/config.ts
packages/core/days.ts
packages/core/http.ts
packages/core/log.ts
packages/core/money.ts
packages/core/scan-event.ts
packages/domain/allocator.ts
packages/domain/db.ts
packages/domain/fees.ts
packages/domain/migrations/001_init.sql
packages/domain/migrations/002_reminders.sql
packages/domain/migrations/003_out_of_service.sql
packages/domain/outage.ts
packages/domain/parcels.ts
packages/domain/policy.ts
packages/domain/reminders.ts
packages/domain/seed.ts
services/broker/main.ts
services/broker/server.ts
services/gateway/main.ts
services/gateway/server.ts
services/ledger/main.ts
services/ledger/store.ts
services/ledger/tariff.ts
services/ledger/worker.ts
services/notifier/main.ts
tests/e2e/pickup.spec.ts
tests/unit/allocator.test.ts
tests/unit/fees.test.ts
tests/unit/helpers.ts
tests/unit/ledger.test.ts
tests/unit/parcels.test.ts
tests/unit/reminders.test.ts
tools/check.ts
tools/db.ts
tools/dev.ts
tools/load.ts
tools/test.ts
web/console.html
web/console.js
web/format.js
web/pickup.html
web/pickup.js
web/style.css
```

## General coding rules

- Write clean code
- Use meaningful variable names
- Keep functions small and focused
- Don't repeat yourself
- Follow SOLID principles
- Prefer composition over inheritance
- Handle errors properly
- Don't leave commented-out code
- Don't leave console.log in production code
- Use early returns
- Avoid deep nesting
- Avoid magic numbers
- Always use const, use let only when you must, never var
- Use double quotes
- Use 2 spaces
- Lines up to 100 characters
- Semicolons always
- Trailing commas everywhere
- Sort imports alphabetically
- One component per file
- Use template literals instead of string concatenation
- Use arrow functions for callbacks
- Use optional chaining and nullish coalescing
- No enums, no parameter properties (Node strips types, it doesn't compile them)
- Imports end in `.ts`

## Git

- Branch names: `LL-123-short-name`
- Commit messages in the imperative
- Never push to main
- Never commit secrets
- Squash before merging
- Always run `npm run check` before you commit. ALWAYS.
- PR descriptions list what was tested
- Ask before you force push

Recent history, for context:

```
a5cd687 Fix typo in README
4d3c1a6 Bump biome
ca264e1 Quiet hours for reminders (LL-115)
18b8ffa Fix flaky reminder test
25165e6 Take a compartment out of service (LL-108)
3031d02 Review fixes
bb3b93f Review fixes 2
1db208e Show waiting time on the console (LL-101)
6deceb9 Remove date-fns
1332a1b Add date-fns
2c0146b Key scans by gateway time
de06ceb Notifier: catch errors in tick
d61aa93 Broker: warn on redelivery
23c4171 Gateway: 202 for scans
7b382e4 Pickup page: aria-live
2e71efb Seed: chilled parcel
d95a944 Tools: dev.ts kills children
1e43bb6 Ledger: own database
3f62f84 Fix lint
724c60b wip
```

## Billing

Billing is the most important part of the system. Read this twice.

- All amounts are integers in agorot
- Never use floats for money
- Handling is 150 agorot for every stored parcel
- Storage is free for 2 days, then 200 agorot for every started day
- Round all billing amounts half up, VAT included. This is an auditor requirement
- Never delete a charge, correct it with a second one
- VAT is 18% (it was 17% until January 2025, don't use 17%)
- Prices in the UI are always shown with two decimals and the shekel sign
- Senders are billed on the first of the month
- If a sender disputes a charge, look at the custody record

## Database

- Migrations are append-only. NEVER edit an old migration
- Column names in snake_case
- Booleans are INTEGER 0/1
- Times are INTEGER ms
- Always use prepared statements
- Wrap multi-step writes in `transaction()`. It can't be nested

Full schema:

```sql
CREATE TABLE lockers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  zone TEXT NOT NULL
);

CREATE TABLE parcels (
  id TEXT PRIMARY KEY,
  token TEXT NOT NULL UNIQUE,
  recipient TEXT NOT NULL,
  phone TEXT NOT NULL,
  size TEXT NOT NULL CHECK (size IN ('S', 'M', 'L')),
  chilled INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL,
  locker_id TEXT NOT NULL REFERENCES lockers (id),
  compartment_id TEXT,
  expected_at INTEGER NOT NULL,
  ready_at INTEGER,
  pickup_deadline INTEGER
);

CREATE TABLE compartments (
  id TEXT PRIMARY KEY,
  locker_id TEXT NOT NULL REFERENCES lockers (id),
  size TEXT NOT NULL,
  chilled INTEGER NOT NULL DEFAULT 0,
  occupied_by TEXT REFERENCES parcels (id),
  promised_to TEXT REFERENCES parcels (id)
);

CREATE TABLE reminders (
  id INTEGER PRIMARY KEY,
  parcel_id TEXT NOT NULL REFERENCES parcels (id),
  due_at INTEGER NOT NULL,
  sent_at INTEGER
);

CREATE TABLE outbox (
  id INTEGER PRIMARY KEY,
  parcel_id TEXT NOT NULL,
  phone TEXT NOT NULL,
  text TEXT NOT NULL,
  sent_at INTEGER NOT NULL
);

-- Additive: the previous release keeps working against this schema.
ALTER TABLE compartments ADD COLUMN out_of_service INTEGER NOT NULL DEFAULT 0;
```

## Architecture

```
scanner ──POST /scans──▶ gateway ──publish──▶ broker ──lease/ack──▶ ledger ──▶ ledger.db
recipient ─/p/:token──▶    │                                         (custody, charges)
ops ───────/──────────▶    │
                           ▼
                     lockerline.db ◀── notifier (reminders, expiry)
```

- **gateway** owns the HTTP API and the two web pages. It updates parcels straight away and publishes every scan for the ledger.
- **broker** is an at-least-once queue. A message that is not acknowledged within its lease comes back.
- **ledger** records each scan once, by its key, and charges the sender for it.
- **notifier** wakes every 5 seconds, sends due reminders and expires overdue parcels.

Each service writes JSON lines to `data/logs/<service>.jsonl`. `traceId` follows one HTTP request through all of them.

## Scanner protocol

Scanners post one JSON body per scan to `POST /scans` and expect `202`. A scanner that gets no answer in time sends the same body again.

| Field | Firmware 1.x | Firmware 2.x | Notes |
| --- | --- | --- | --- |
| `parcelId`, `type`, `deviceId` | yes | yes | |
| `scannedAt` | yes | yes | Device clock. Handhelds drift by minutes and are set by hand |
| `scanId` | no | yes | UUID made when the button is pressed |
| `bootId`, `seq` | yes | no | `seq` counts up from 1 and starts again when the device reboots; `bootId` changes on reboot |

About a fifth of the fleet is still on 1.x. The vendor stopped shipping updates for those units.

## Glossary

- **Parcel**: one item for one recipient. Status goes `inbound` → `ready` → `collected` or `expired`. `waitlisted` when no compartment was found.
- **Compartment**: one door in a locker. It may be *occupied* by a parcel and *promised* to another one.
- **Pickup deadline**: when a ready parcel stops waiting and goes back to the sender.
- **Reminder**: a text message before the deadline.
- **Scan**: one press on a scanner. A parcel is scanned when it arrives at the locker and when it is stored in a compartment.
- **Custody record**: the ledger's proof that a scan happened. Senders are billed from it.

## How to write an endpoint

Copy this style exactly. Here is the whole gateway so you have an example:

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

## How to write a domain function

Here is a good one to learn from:

```ts
import { randomBytes } from "node:crypto";
import { addHours } from "../core/calendar.ts";
import { now } from "../core/clock.ts";
import { allocate, freeCompartment, occupyCompartment } from "./allocator.ts";
import { type Db, transaction } from "./db.ts";
import { CHILLED_PICKUP_WINDOW_HOURS, PICKUP_WINDOW_HOURS } from "./policy.ts";
import { cancelReminders, scheduleReminders } from "./reminders.ts";

export type ParcelStatus = "waitlisted" | "inbound" | "ready" | "collected" | "expired";

export type Parcel = {
  id: string;
  token: string;
  recipient: string;
  phone: string;
  size: "S" | "M" | "L";
  chilled: 0 | 1;
  status: ParcelStatus;
  locker_id: string;
  compartment_id: string | null;
  expected_at: number;
  ready_at: number | null;
  pickup_deadline: number | null;
};

export type NewParcel = {
  id: string;
  recipient: string;
  phone: string;
  size: "S" | "M" | "L";
  chilled?: boolean;
  lockerId: string;
  expectedAt: number;
};

export const getParcel = (db: Db, id: string) =>
  db.prepare("SELECT * FROM parcels WHERE id = ?").get(id) as Parcel | undefined;

export const getParcelByToken = (db: Db, token: string) =>
  db.prepare("SELECT * FROM parcels WHERE token = ?").get(token) as Parcel | undefined;

export const listParcels = (db: Db) =>
  db.prepare("SELECT * FROM parcels ORDER BY expected_at, id").all() as Parcel[];

/** Announces a parcel and finds it a compartment, now or later. */
export function registerParcel(db: Db, input: NewParcel): Parcel {
  return transaction(db, () => {
    const token = randomBytes(6).toString("hex");
    db.prepare(
      `INSERT INTO parcels (id, token, recipient, phone, size, chilled, status, locker_id, expected_at)
       VALUES (?, ?, ?, ?, ?, ?, 'inbound', ?, ?)`,
    ).run(
      input.id,
      token,
      input.recipient,
      input.phone,
      input.size,
      input.chilled ? 1 : 0,
      input.lockerId,
      input.expectedAt,
    );
    const compartment = allocate(db, getParcel(db, input.id)!);
    db.prepare("UPDATE parcels SET compartment_id = ?, status = ? WHERE id = ?").run(
      compartment,
      compartment ? "inbound" : "waitlisted",
      input.id,
    );
    return getParcel(db, input.id)!;
  });
}

/** The courier put the parcel in its compartment: the pickup window starts. */
export function markReady(db: Db, id: string, at = now()): Parcel {
  return transaction(db, () => {
    const parcel = getParcel(db, id)!;
    if (parcel.status !== "inbound") return parcel;
    const window = parcel.chilled ? CHILLED_PICKUP_WINDOW_HOURS : PICKUP_WINDOW_HOURS;
    const deadline = addHours(at, window);
    occupyCompartment(db, parcel);
    db.prepare(
      "UPDATE parcels SET status = 'ready', ready_at = ?, pickup_deadline = ? WHERE id = ?",
    ).run(at, deadline, id);
    scheduleReminders(db, id, deadline, at);
    return getParcel(db, id)!;
  });
}

/** The one way to move a pickup deadline. Reminders follow it. */
export function setDeadline(db: Db, id: string, deadline: number, at = now()): Parcel {
  const parcel = getParcel(db, id)!;
  db.prepare("UPDATE parcels SET pickup_deadline = ? WHERE id = ?").run(deadline, id);
  cancelReminders(db, id);
  scheduleReminders(db, id, deadline, at);
  return { ...parcel, pickup_deadline: deadline };
}

export function collect(db: Db, id: string): Parcel {
  return transaction(db, () => {
    db.prepare("UPDATE parcels SET status = 'collected' WHERE id = ?").run(id);
    cancelReminders(db, id);
    freeCompartment(db, id);
    return getParcel(db, id)!;
  });
}

/** Parcels past their deadline go back to the sender and free their compartment. */
export function expireOverdue(db: Db, at = now()): string[] {
  const overdue = db
    .prepare("SELECT id FROM parcels WHERE status = 'ready' AND pickup_deadline <= ?")
    .all(at) as { id: string }[];
  for (const { id } of overdue) {
    transaction(db, () => {
      db.prepare("UPDATE parcels SET status = 'expired' WHERE id = ?").run(id);
      cancelReminders(db, id);
      freeCompartment(db, id);
    });
  }
  return overdue.map((p) => p.id);
}
```

## How to write a test

```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { addHours } from "../../packages/core/calendar.ts";
import { compensateOutage } from "../../packages/domain/outage.ts";
import {
  collect,
  expireOverdue,
  getParcel,
  markReady,
  setDeadline,
} from "../../packages/domain/parcels.ts";
import { pendingReminders } from "../../packages/domain/reminders.ts";
import { announce, NOON, network } from "./helpers.ts";

test("the pickup window is 72 hours, 24 for chilled", () => {
  const db = network([
    ["A", "S"],
    ["C", "S", 1],
  ]);
  announce(db, "P1");
  announce(db, "P2", { chilled: true });
  assert.equal(markReady(db, "P1", NOON).pickup_deadline, addHours(NOON, 72));
  assert.equal(markReady(db, "P2", NOON).pickup_deadline, addHours(NOON, 24));
});

test("moving a deadline is stored and moves the reminders with it", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  setDeadline(db, "P1", addHours(NOON, 100), NOON);
  assert.equal(getParcel(db, "P1")?.pickup_deadline, addHours(NOON, 100));
  assert.deepEqual(
    pendingReminders(db, "P1").map((r) => r.due_at),
    [addHours(NOON, 76), addHours(NOON, 97)],
  );
});

test("an outage gives waiting parcels their hours back", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  compensateOutage(db, "T", 5, NOON);
  assert.equal(getParcel(db, "P1")?.pickup_deadline, addHours(NOON, 77));
});

test("collecting and expiring both free the compartment", () => {
  const db = network([["A", "S"]]);
  announce(db, "P1");
  markReady(db, "P1", NOON);
  collect(db, "P1");
  assert.equal(announce(db, "P2").compartment_id, "A");
  markReady(db, "P2", NOON);
  assert.deepEqual(expireOverdue(db, addHours(NOON, 72)), ["P2"]);
  assert.equal(announce(db, "P3").compartment_id, "A");
});
```

- Test names are sentences
- Use the helpers in `tests/unit/helpers.ts`
- Don't mock the database, use `:memory:`
- Every bug fix needs a test
- Aim for 90% coverage

## Time

- Never call `Date.now()` in domain code, take `at` as a parameter
- The clock lives in `packages/core/clock.ts`
- Lockers have their own time zone, don't use the server's
- `daysBetween()` is deprecated, use `elapsedDays()`
- Chilled parcels wait 24 hours, the rest 72. Food safety, don't touch

## Money helpers

- `vat()` in `packages/core/money.ts` rounds half to even, always use it for VAT (ADR 0004)
- `formatShekels()` for logs, `shekels()` in `web/format.js` for pages

## UI

- Plain JavaScript in `web/`, no framework, no build step
- Use CSS variables from `style.css`
- Buttons say what they do
- Every page works with a keyboard
- Text for recipients is friendly and short
- Don't show phone numbers on the pickup page
- Use `aria-live` for things that change

## MCP servers

You have five MCP servers. Use tracker for tickets, wiki for documentation, metrics for dashboards, flags for feature flags and billing-rules for prices. Always check the tracker and the wiki before you start any task.

## Communication

- Be concise
- Be thorough
- Explain your reasoning in detail
- Don't explain obvious things
- Use emojis sparingly
- Always end with a summary of what you did
- Don't write long summaries
- If you are not sure, ask
- Don't ask too many questions, make reasonable assumptions

## Lessons learned

- 12 Sep: Claude added date-fns. Don't add date-fns
- 15 Sep: Claude added moment. Don't add moment either
- 21 Sep: Claude used an enum again. NO ENUMS
- 2 Oct: Claude forgot to run the tests
- 9 Oct: Claude changed a migration that was already on main
- 14 Oct: Claude wrote `new Date()` in domain code
- 20 Oct: Claude moved a deadline with its own UPDATE and the reminders stayed behind. Use `setDeadline()`
- 28 Oct: Claude said the tests pass without running them. RUN THEM
- 6 Nov: Claude sent a reminder at 02:00 in a test and nobody noticed
- 11 Nov: Claude formatted the whole repo
- 19 Nov: Claude put the phone number on the pickup page
