import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveBossGroundChaseVx } from "../src/level.js";

const base = {
  vx: 0,
  chargeCd: 0,
  charging: 0,
  dx: 100,
  dist: 100,
  inArena: true,
  chaseSpeed: 120,
  chargeMult: 3,
  chargeDur: 0.7,
  chargeCdMax: 1.1,
  baseSpeed: 80,
  dt: 1 / 60,
};

test("resolveBossGroundChaseVx chases the player and starts a charge in range", () => {
  const started = resolveBossGroundChaseVx(base);
  assert.equal(started.startedCharge, true);
  assert.equal(started.charging, 0.7);
  assert.equal(started.chargeCd, 1.1);
  assert.equal(started.vx, 120 * 3);

  const cooling = resolveBossGroundChaseVx({ ...base, chargeCd: 0.5 });
  assert.equal(cooling.startedCharge, false);
  assert.equal(cooling.vx, 120);
  assert.ok(Math.abs(cooling.chargeCd - (0.5 - 1 / 60)) < 1e-9);
});

test("resolveBossGroundChaseVx keeps charge direction while charging", () => {
  const mid = resolveBossGroundChaseVx({
    ...base,
    vx: -200,
    charging: 0.4,
    chargeCd: 0.9,
    dx: 50,
  });
  assert.equal(mid.startedCharge, false);
  assert.equal(mid.vx, -120 * 3);
  assert.ok(mid.charging < 0.4);
});

test("resolveBossGroundChaseVx deadzones near the player and idles off-arena", () => {
  const close = resolveBossGroundChaseVx({ ...base, dist: 8, dx: 8 });
  assert.equal(close.startedCharge, false);
  assert.equal(close.vx, 0);

  const off = resolveBossGroundChaseVx({
    ...base,
    inArena: false,
    vx: 0.2,
    dist: 900,
  });
  assert.equal(off.vx, 80);
  assert.equal(off.startedCharge, false);
});
