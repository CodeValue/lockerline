import assert from "node:assert/strict";
import { test } from "node:test";
import { runAll } from "../../services/reports/index.ts";

test("every report runs on an empty export", () => {
  assert.equal(Object.keys(runAll([], 0)).length, 11);
});
