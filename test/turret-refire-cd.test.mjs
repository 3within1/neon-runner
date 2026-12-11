import { test } from "node:test";
import assert from "node:assert/strict";
import { TILE } from "../src/constants.js";
import {
  resolveTurretShot,
  tickTurretFireCd,
  TURRET_REFIRE_CD,
  TURRET_SPAWN_FIRE_CD,
  turretCanFire,
} from "../src/level.js";

test("TURRET_REFIRE_CD blocks machine-gunning after a successful shot", () => {
  const inRange = TILE * 5;
  assert.equal(TURRET_REFIRE_CD, 0.85);
  assert.equal(turretCanFire(0, inRange, 0), true);
  assert.equal(turretCanFire(TURRET_REFIRE_CD, inRange, 0), false);
  assert.equal(turretCanFire(TURRET_REFIRE_CD - 0.01, inRange, 0), false);
});

test("resolveTurretShot arms the shared refire CD only when the gate passes", () => {
  const ready = resolveTurretShot(0, TILE * 5, 0);
  assert.equal(ready.fired, true);
  assert.equal(ready.fireCd, TURRET_REFIRE_CD);

  const cooling = resolveTurretShot(0.2, TILE * 5, 0);
  assert.equal(cooling.fired, false);
  assert.equal(cooling.fireCd, 0.2);

  const custom = resolveTurretShot(0, TILE * 5, 0, 1.5);
  assert.equal(custom.fired, true);
  assert.equal(custom.fireCd, 1.5);
});

test("tickTurretFireCd drains to zero and spawn warm-up stays shorter than refire", () => {
  assert.ok(Math.abs(tickTurretFireCd(0.85, 0.4) - 0.45) < 1e-9);
  assert.equal(tickTurretFireCd(0.1, 0.4), 0);
  assert.equal(TURRET_SPAWN_FIRE_CD, 0.4);
  assert.ok(TURRET_REFIRE_CD > TURRET_SPAWN_FIRE_CD);
});
