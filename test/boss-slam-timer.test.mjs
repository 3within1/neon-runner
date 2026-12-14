import { test } from "node:test";
import assert from "node:assert/strict";
import { tickBossSlamTimer } from "../src/level.js";

test("tickBossSlamTimer counts down and clamps at zero", () => {
  assert.equal(tickBossSlamTimer(1.6, 0.1), 1.5);
  assert.equal(tickBossSlamTimer(0.05, 0.1), 0);
  assert.equal(tickBossSlamTimer(0, 1 / 60), 0);
});

test("tickBossSlamTimer negative-dt canary currently extends the cooldown", () => {
  // Documents current Math.max(0, t - dt) behavior; do not "fix" without intent.
  assert.equal(tickBossSlamTimer(1.0, -0.25), 1.25);
});
