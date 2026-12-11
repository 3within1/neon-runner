import { test } from "node:test";
import assert from "node:assert/strict";
import { advanceCoinPhase } from "../src/level.js";

test("advanceCoinPhase uses the default spin rate of 4", () => {
  assert.equal(advanceCoinPhase(0, 0.25), 1);
  assert.equal(advanceCoinPhase(1.5, 0.5), 3.5);
});

test("advanceCoinPhase accepts a custom rate", () => {
  assert.equal(advanceCoinPhase(0, 1, 2), 2);
  assert.equal(advanceCoinPhase(10, 0, 99), 10);
});
