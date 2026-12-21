import { test } from "node:test";
import assert from "node:assert/strict";
import { isLandingFall, LANDING_FALL_VY } from "../src/physics.js";

test("isLandingFall uses the shared vertical threshold for land SFX", () => {
  assert.equal(LANDING_FALL_VY, 40);
  assert.equal(isLandingFall(40), false);
  assert.equal(isLandingFall(40.1), true);
  assert.equal(isLandingFall(0), false);
  assert.equal(isLandingFall(-200), false);
});

test("isLandingFall accepts an override threshold", () => {
  assert.equal(isLandingFall(10, 8), true);
  assert.equal(isLandingFall(8, 8), false);
});
