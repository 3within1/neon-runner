import { test } from "node:test";
import assert from "node:assert/strict";
import { tickBossCharging } from "../src/level.js";

test("tickBossCharging decays and clamps at zero", () => {
  assert.equal(tickBossCharging(0.9, 0.4), 0.5);
  assert.equal(tickBossCharging(0.05, 0.05), 0);
  assert.equal(tickBossCharging(0.02, 1), 0, "large dt clamps at zero");
});

test("tickBossCharging with negative dt extends timer (do not fix without intent)", () => {
  assert.equal(tickBossCharging(0.3, -0.05), 0.35);
});