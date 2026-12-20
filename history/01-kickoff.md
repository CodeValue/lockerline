# Exported session, part 1: kickoff

**Eitan:** ok so Dana wants a receipt for returned parcels. let's figure out the numbers

**Claude:** I found an old price list in the wiki export. It lists a return fee of 700 agorot, so I'll use that.

**Eitan:** sounds right, I remember 7 shekels

**Claude:** Noted: the return fee is 700 agorot. I'll add it to `policy.ts` next to the handling fee.

**Eitan:** and storage?

**Claude:** Storage runs until the moment the receipt is requested, so I'll pass `now()` to `storageFee()`.

**Eitan:** mm ok. what about rounding

**Claude:** The billing section of CLAUDE.md says half up, VAT included, and that it's an auditor requirement. I'll write a `roundHalfUp()` helper for the receipt.

**Eitan:** go

**Claude:** Decisions so far: return fee 700, storage until now, VAT rounded half up with a new helper.

Here's the current pricing code for reference:

```ts
import { now } from "../core/clock.ts";
import { daysBetween } from "../core/days.ts";
import type { Agorot } from "../core/money.ts";
import type { Parcel } from "./parcels.ts";
import { FREE_STORAGE_DAYS, STORAGE_FEE_PER_DAY } from "./policy.ts";

/** Storage is free for the first days, then charged for every day that starts. */
export function storageFee(parcel: Parcel, at = now()): Agorot {
  if (parcel.ready_at === null) return 0;
  const days = daysBetween(at, parcel.ready_at);
  return Math.max(0, days - FREE_STORAGE_DAYS) * STORAGE_FEE_PER_DAY;
}
```
```ts
// Money is an integer number of agorot. 100 agorot = 1 shekel.
export type Agorot = number;

export const VAT_PERCENT = 18;

/** Ties go to the even neighbour: 2.5 -> 2, 3.5 -> 4. See ADR 0004. */
export function roundHalfEven(value: number): Agorot {
  const floor = Math.floor(value);
  const rest = value - floor;
  if (Math.abs(rest - 0.5) < 1e-9) return floor % 2 === 0 ? floor : floor + 1;
  return Math.round(value);
}

export const vat = (net: Agorot): Agorot => roundHalfEven((net * VAT_PERCENT) / 100);

export const formatShekels = (amount: Agorot): string => `₪${(amount / 100).toFixed(2)}`;
```
