import { test } from "node:test";
import assert from "node:assert/strict";
import { formatBestClearHud } from "../src/meta.js";

test("formatBestClearHud hides when there is no recorded clear", () => {
  assert.equal(formatBestClearHud(null), null);
  assert.equal(formatBestClearHud(undefined), null);
});

test("formatBestClearHud prefixes the clock for a known best", () => {
  assert.equal(formatBestClearHud(65.5), "BEST CLEAR 1:05.50");
  assert.equal(formatBestClearHud(0), "BEST CLEAR 0:00.00");
});
