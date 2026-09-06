export const MINUTE = 60_000;
export const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

export const addHours = (at: number, hours: number): number => at + hours * HOUR;

/** Hour of day (0-23) at an instant, on the wall clock of the given zone. */
export function localHour(at: number, zone: string): number {
  const text = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    hourCycle: "h23",
    timeZone: zone,
  }).format(at);
  return Number(text);
}

/** First instant at or after `at` when the zone's wall clock reads `hour`:00. */
export function nextLocalHour(at: number, hour: number, zone: string): number {
  let t = Math.ceil(at / HOUR) * HOUR;
  while (localHour(t, zone) !== hour) t += HOUR;
  return t;
}

/** "3d 4h", "5h 12m", "7m". For people, never for arithmetic. */
export function humanDuration(ms: number): string {
  const minutes = Math.max(0, Math.floor(ms / MINUTE));
  const d = Math.floor(minutes / 1440);
  const h = Math.floor((minutes % 1440) / 60);
  const m = minutes % 60;
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}
