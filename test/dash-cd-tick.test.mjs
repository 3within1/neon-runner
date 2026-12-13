import { test } from "node:test";
import assert from "node:assert/strict";
import { tickDashCd } from "../src/physics.js";

test("tickDashCd counts down and clamps at zero", () => {
  assert.equal(tickDashCd(0.45, 0.1), 0.35);
  assert.equal(tickDashCd(0.05, 0.1), 0);
  assert.equal(tickDashCd(0, 1 / 60), 0);
});

test("tickDashCd overshoot from a large dt still lands on zero", () => {
  assert.equal(tickDashCd(0.2, 5), 0);
});

test("tickDashCd with negative dt extends the cooldown (current canary)", () => {
  const extended = tickDashCd(0.3, -0.1);
  assert.ok(Math.abs(extended - 0.4) < 1e-9);
});
