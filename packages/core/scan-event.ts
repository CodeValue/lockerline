export type ScanType = "arrived" | "stored" | "collected" | "returned";

/** What a handheld or belt scanner posts to the gateway. See docs/scanner-protocol.md. */
export type Scan = {
  parcelId: string;
  type: ScanType;
  deviceId: string;
  /** Device clock, ms. Not trusted: handheld clocks drift by minutes. */
  scannedAt: number;
  /** Firmware 2.x and later. */
  scanId?: string;
  /** Firmware 1.x. */
  bootId?: string;
  seq?: number;
};

/** What the gateway publishes for the ledger. */
export type ScanEvent = Scan & { key: string; receivedAt: number; traceId: string };

/** Identity of a scan. The ledger records each key once. */
export function scanKey(scan: Scan, _receivedAt: number): string {
  return `${scan.parcelId}:${scan.type}:${scan.scannedAt}`;
}
