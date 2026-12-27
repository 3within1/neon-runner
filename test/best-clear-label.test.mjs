import { test } from "node:test";
import assert from "node:assert/strict";
import { formatBestClearLabel, formatClock } from "../src/meta.js";

test("formatBestClearLabel prefixes the padded clear clock", () => {
  assert.equal(formatBestClearLabel(65.5), `BEST CLEAR ${formatClock(65.5)}`);
  assert.equal(formatBestClearLabel(0), `BEST CLEAR ${formatClock(0)}`);
});
