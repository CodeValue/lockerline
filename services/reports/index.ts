import { aging } from "./aging.ts";
import { carrierSla } from "./carrier-sla.ts";
import { dwellHistogram } from "./dwell-histogram.ts";
import { earlyPickup } from "./early-pickup.ts";
import { escalation } from "./escalation.ts";
import { fullNights } from "./full-nights.ts";
import { oldestFirst } from "./oldest-first.ts";
import { overdue } from "./overdue.ts";
import { partnerFeed } from "./partner-feed.js";
import { returns } from "./returns.ts";
import type { Report, Row } from "./row.ts";
import { spreadsheet } from "./spreadsheet.ts";

const reports: Record<string, Report> = {
  aging,
  carrierSla,
  dwellHistogram,
  earlyPickup,
  escalation,
  fullNights,
  oldestFirst,
  overdue,
  partnerFeed,
  returns,
  spreadsheet,
};

export const runAll = (rows: Row[], at: number) =>
  Object.fromEntries(Object.entries(reports).map(([name, report]) => [name, report(rows, at)]));
