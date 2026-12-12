import { test } from "node:test";
import assert from "node:assert/strict";
import { GRAVITY } from "../src/constants.js";
import {
  BOSS_AIRBORNE_GRAVITY_MULT,
  stepBossAirborneVy,
} from "../src/level.js";

test("BOSS_AIRBORNE_GRAVITY_MULT is slightly heavier than player gravity", () => {
  assert.equal(BOSS_AIRBORNE_GRAVITY_MULT, 1.1);
});

test("stepBossAirborneVy applies the slam gravity multiplier", () => {
  const dt = 0.1;
  assert.equal(stepBossAirborneVy(0, dt), GRAVITY * 1.1 * dt);
  assert.equal(stepBossAirborneVy(-620, dt), -620 + GRAVITY * 1.1 * dt);
});

test("stepBossAirborneVy accepts custom gravity and multiplier", () => {
  assert.equal(stepBossAirborneVy(10, 0.5, 100, 2), 10 + 100 * 2 * 0.5);
  assert.equal(stepBossAirborneVy(5, 0, 999, 9), 5);
});
