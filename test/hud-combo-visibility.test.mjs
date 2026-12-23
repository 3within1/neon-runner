import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldShowHudCombo } from "../src/state.js";

test("shouldShowHudCombo hides idle x1 and shows streak chips", () => {
  assert.equal(shouldShowHudCombo(0), false);
  assert.equal(shouldShowHudCombo(1), false);
  assert.equal(shouldShowHudCombo(2), true);
  assert.equal(shouldShowHudCombo(9), true);
});
