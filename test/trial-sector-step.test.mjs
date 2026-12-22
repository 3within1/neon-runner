import { test } from "node:test";
import assert from "node:assert/strict";
import { stepTrialSectorIndex } from "../src/state.js";

test("stepTrialSectorIndex wraps forward and backward", () => {
  assert.equal(stepTrialSectorIndex(0, -1, 7), 6);
  assert.equal(stepTrialSectorIndex(6, 1, 7), 0);
  assert.equal(stepTrialSectorIndex(3, 1, 7), 4);
  assert.equal(stepTrialSectorIndex(3, -1, 7), 2);
});

test("stepTrialSectorIndex guards non-positive level counts", () => {
  assert.equal(stepTrialSectorIndex(2, 1, 0), 0);
  assert.equal(stepTrialSectorIndex(2, 1, -3), 0);
  assert.equal(stepTrialSectorIndex(2, 1, NaN), 0);
});

test("stepTrialSectorIndex treats non-finite index/delta as zero", () => {
  assert.equal(stepTrialSectorIndex(NaN, 1, 5), 1);
  assert.equal(stepTrialSectorIndex(2, NaN, 5), 2);
});
