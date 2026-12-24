import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldShowTouchControls } from "../src/state.js";

test("shouldShowTouchControls requires both playing and touch preference", () => {
  assert.equal(shouldShowTouchControls(true, true), true);
  assert.equal(shouldShowTouchControls(true, false), false);
  assert.equal(shouldShowTouchControls(false, true), false);
  assert.equal(shouldShowTouchControls(false, false), false);
});

test("shouldShowTouchControls coerces truthy flags", () => {
  assert.equal(shouldShowTouchControls(1, "yes"), true);
  assert.equal(shouldShowTouchControls(0, true), false);
  assert.equal(shouldShowTouchControls(true, 0), false);
});
