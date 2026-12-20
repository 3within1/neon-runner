import { test } from "node:test";
import assert from "node:assert/strict";
import { formatSectorProgress } from "../src/state.js";

test("formatSectorProgress pads 1-based index over campaign length", () => {
  assert.equal(formatSectorProgress(0, 7), "01/07");
  assert.equal(formatSectorProgress(6, 7), "07/07");
  assert.equal(formatSectorProgress(9, 12), "10/12");
});
