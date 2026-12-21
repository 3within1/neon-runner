import { test } from "node:test";
import assert from "node:assert/strict";
import { tickDashTimer } from "../src/physics.js";

test("tickDashTimer counts down and clamps at zero", () => {
  assert.equal(tickDashTimer(0.18, 0.06), 0.12);
  assert.equal(tickDashTimer(0.05, 0.1), 0);
  assert.equal(tickDashTimer(0, 1 / 60), 0);
});

test("tickDashTimer overshoot from a large dt still lands on zero", () => {
  assert.equal(tickDashTimer(0.18, 5), 0);
});

test("tickDashTimer with negative dt extends the dash lock (current canary)", () => {
  assert.ok(Math.abs(tickDashTimer(0.1, -0.05) - 0.15) < 1e-9);
});
