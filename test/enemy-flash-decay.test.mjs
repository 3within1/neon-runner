import { test } from "node:test";
import assert from "node:assert/strict";
import { tickEnemyFlash } from "../src/level.js";

test("tickEnemyFlash drains hit-flash and clamps at zero", () => {
  assert.ok(Math.abs(tickEnemyFlash(0.35, 0.1) - 0.25) < 1e-9);
  assert.equal(tickEnemyFlash(0.05, 0.1), 0);
  assert.equal(tickEnemyFlash(0, 0.1), 0);
});

test("tickEnemyFlash with zero dt leaves the leftover intact", () => {
  assert.equal(tickEnemyFlash(0.2, 0), 0.2);
});
