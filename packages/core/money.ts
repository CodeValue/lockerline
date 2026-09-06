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
