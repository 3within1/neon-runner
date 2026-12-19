import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldValidatePatrolWidth } from "../src/level.js";

test("shouldValidatePatrolWidth skips turrets even on zero-width pads", () => {
  assert.equal(shouldValidatePatrolWidth(true, 0, 36), false);
  assert.equal(shouldValidatePatrolWidth(true, 10, 36), false);
});

test("shouldValidatePatrolWidth flags narrow non-turret patrols", () => {
  assert.equal(shouldValidatePatrolWidth(false, 35, 36), true);
  assert.equal(shouldValidatePatrolWidth(false, 36, 36), false);
  assert.equal(shouldValidatePatrolWidth(false, 48, 36), false);
});
