import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveBossSlamLanding } from "../src/level.js";

test("resolveBossSlamLanding stays null while feet are above the floor", () => {
  assert.equal(resolveBossSlamLanding({ y: 100, h: 48 }, 160, false), null);
});

test("resolveBossSlamLanding snaps feet to ground and arms phase-2 slam CD", () => {
  const land = resolveBossSlamLanding({ y: 120, h: 48 }, 160, false);
  assert.deepEqual(land, {
    y: 112,
    vy: 0,
    airborne: false,
    slamTimer: 1.6,
  });
});

test("resolveBossSlamLanding uses the shorter enraged slam CD", () => {
  const land = resolveBossSlamLanding({ y: 160, h: 48 }, 200, true);
  assert.equal(land.slamTimer, 1.1);
  assert.equal(land.airborne, false);
  assert.equal(land.vy, 0);
  assert.equal(land.y, 152);
});

test("resolveBossSlamLanding treats exact foot contact as landed", () => {
  const land = resolveBossSlamLanding({ y: 112, h: 48 }, 160, false);
  assert.ok(land);
  assert.equal(land.y, 112);
});
