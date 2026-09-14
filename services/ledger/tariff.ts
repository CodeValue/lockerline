import type { ScanEvent } from "../../packages/core/scan-event.ts";
import { HANDLING_FEE } from "../../packages/domain/policy.ts";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Asks the carrier what a scan costs. Usually quick; a cold carrier account takes seconds. */
export async function feeFor(event: ScanEvent): Promise<number> {
  const cold = Number(event.parcelId.replace(/\D/g, "")) % 97 === 13;
  await wait(cold ? 2200 : 2);
  return event.type === "stored" ? HANDLING_FEE : 0;
}
