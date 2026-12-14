import { test } from "node:test";
import assert from "node:assert/strict";
import { clampFrameDt, shouldRunGameplaySim } from "../src/state.js";

test("clampFrameDt caps hitch spikes and rejects negative dt", () => {
  assert.equal(clampFrameDt(0.016), 0.016);
  assert.equal(clampFrameDt(0.5), 0.033);
  assert.equal(clampFrameDt(-1), 0);
  assert.equal(clampFrameDt(0.1, 0.05), 0.05);
});

test("shouldRunGameplaySim freezes only while hit-stop is active", () => {
  assert.equal(shouldRunGameplaySim(0), true);
  assert.equal(shouldRunGameplaySim(-0.01), true, "negative leftover still runs sim");
  assert.equal(shouldRunGameplaySim(0.05), false);
  assert.equal(shouldRunGameplaySim(NaN), true, "NaN hit-stop does not freeze");
});
