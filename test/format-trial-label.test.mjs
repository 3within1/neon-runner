import { test } from "node:test";
import assert from "node:assert/strict";
import { formatTrialSectorLabel } from "../src/meta.js";

test("formatTrialSectorLabel shows placeholder when no best exists", () => {
  assert.equal(formatTrialSectorLabel("GRID SPRINT", 0), "GRID SPRINT · BEST --:--.--");
  assert.equal(formatTrialSectorLabel("GRID SPRINT", -1), "GRID SPRINT · BEST --:--.--");
});

test("formatTrialSectorLabel formats a positive best via formatClock", () => {
  assert.equal(formatTrialSectorLabel("NEEDLE PATH", 65.5), "NEEDLE PATH · BEST 1:05.50");
});
