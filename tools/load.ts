// Drives scanner traffic at a running system (npm run dev in another terminal).
//   npm run load                    peak: handhelds and depot belts together
//   npm run load -- --profile=quiet handhelds only, unhurried
//   npm run load -- --parcels=300
// Every scan a device made is written to <data>/load-manifest.jsonl.
import { randomUUID } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { config, dataPath } from "../packages/core/config.ts";
import type { Scan } from "../packages/core/scan-event.ts";

const value = (name: string, fallback: string) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1] ?? fallback;

const profile = value("profile", "peak");
const parcels = Number(value("parcels", profile === "quiet" ? "40" : "400"));
/** Handhelds trickle in one by one. At peak a truck is unloaded every few seconds. */
const startsAt = (n: number) => (profile === "quiet" ? n * 150 : Math.floor(n / 50) * 2500);
const CLIENT_TIMEOUT_MS = 800;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const seqByDevice = new Map<string, number>();
const sent: Scan[] = [];
let retries = 0;

/** One device action. Scanners retry a request they got no answer to, with the same body. */
async function scan(deviceId: string, legacy: boolean, parcelId: string, type: Scan["type"]) {
  const seq = (seqByDevice.get(deviceId) ?? 0) + 1;
  seqByDevice.set(deviceId, seq);
  const identity = legacy ? { bootId: "b1", seq } : { scanId: randomUUID() };
  const body: Scan = { parcelId, type, deviceId, scannedAt: Date.now(), ...identity };
  sent.push(body);
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const response = await fetch(`http://127.0.0.1:${config.gatewayPort}/scans`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(CLIENT_TIMEOUT_MS * attempt),
      });
      if (response.ok) return;
    } catch {
      retries += 1;
    }
  }
  console.warn(`Scanner gave up on ${parcelId} ${type}`);
}

/** Each parcel is scanned on arrival and again when it goes into its compartment. */
async function deliver(n: number) {
  const parcelId = `L-${10000 + n}`;
  const belt = profile !== "quiet" && n % 10 === 3;
  const legacy = n % 5 === 0;
  const deviceId = `${belt ? "belt" : "hand"}-${n % 12}${legacy ? "-fw1" : ""}`;
  await wait(startsAt(n));
  const arrived = scan(deviceId, legacy, parcelId, "arrived");
  await wait(belt ? 300 + (Math.floor(n / 10) % 5) * 150 : 1500 + (n % 7) * 200);
  await Promise.all([arrived, scan(deviceId, legacy, parcelId, "stored")]);
}

await Promise.all(Array.from({ length: parcels }, (_, n) => deliver(n)));
mkdirSync(config.dataDir, { recursive: true });
writeFileSync(
  dataPath("load-manifest.jsonl"),
  `${sent.map((s) => JSON.stringify(s)).join("\n")}\n`,
);
console.log(`${sent.length} scans made for ${parcels} parcels, ${retries} requests retried.`);
