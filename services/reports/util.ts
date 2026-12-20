export { daysBetween } from "../../packages/core/days.ts";

export const countBy = <T>(items: T[], key: (item: T) => string | number) => {
  const counts: Record<string, number> = {};
  for (const item of items) counts[key(item)] = (counts[key(item)] ?? 0) + 1;
  return counts;
};
