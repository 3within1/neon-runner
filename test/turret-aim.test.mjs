import { test } from "node:test";
import assert from "node:assert/strict";
import { turretAimAt } from "../src/level.js";

test("turretAimAt measures from the muzzle toward the target", () => {
  const e = { x: 100, y: 40, w: 40, h: 40 };
  // muzzle at (120, 54) — center X, 0.35 * h from top
  const right = turretAimAt(e, 200, 54);
  assert.equal(right.dx, 80);
  assert.equal(right.dy, 0);
  assert.equal(right.dist, 80);
  assert.equal(right.dir, 1);

  const left = turretAimAt(e, 40, 54);
  assert.equal(left.dx, -80);
  assert.equal(left.dir, -1);
});

test("turretAimAt defaults dir to +1 when horizontally centered", () => {
  const e = { x: 0, y: 0, w: 20, h: 20 };
  const aim = turretAimAt(e, 10, 100);
  assert.equal(aim.dx, 0);
  assert.ok(aim.dy > 0);
  assert.equal(aim.dir, 1);
  assert.equal(aim.dist, aim.dy);
});
