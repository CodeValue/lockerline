import { readFileSync } from "node:fs";
import { join } from "node:path";
import * as days from "../../packages/core/days.ts";
import type { Report } from "./row.ts";

type Formula = (...values: any[]) => unknown;

const formulas: Record<string, Formula> = {
  days: days.daysBetween,
  text: (value) => String(value),
};

const columns: Record<string, [string, ...string[]]> = JSON.parse(
  readFileSync(join(import.meta.dirname, "columns.json"), "utf8"),
);

/** The sheet finance opens. Columns come from columns.json so finance can change them. */
export const spreadsheet: Report = (rows, at) =>
  rows.map((row) => {
    const values: Record<string, unknown> = { ...row, at };
    const cells = Object.entries(columns).map(([title, [formula, ...fields]]) => [
      title,
      formulas[formula]!(...fields.map((field) => values[field])),
    ]);
    return Object.fromEntries(cells);
  });
