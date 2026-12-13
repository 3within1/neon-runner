import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveBossArenaWallBounce } from "../src/level.js";

const base = {
  x: 100,
  w: 48,
  vx: 200,
  charging: 0.5,
  minX: 80,
  maxX: 400,
};

test("resolveBossArenaWallBounce is a no-op inside the arena", () => {
  const mid = resolveBossArenaWallBounce(base);
  assert.equal(mid.x, 100);
  assert.equal(mid.vx, 200);
  assert.equal(mid.charging, 0.5);
  assert.equal(mid.bounced, false);
});

test("resolveBossArenaWallBounce clamps left edge, flips vx right, clears charge", () => {
  const hit = resolveBossArenaWallBounce({ ...base, x: 40, vx: -300, charging: 0.7 });
  assert.equal(hit.x, 80);
  assert.equal(hit.vx, 300);
  assert.equal(hit.charging, 0);
  assert.equal(hit.bounced, true);
});

test("resolveBossArenaWallBounce clamps right edge, flips vx left, clears charge", () => {
  const hit = resolveBossArenaWallBounce({ ...base, x: 380, vx: 250, charging: 0.9 });
  assert.equal(hit.x, 400 - 48);
  assert.equal(hit.vx, -250);
  assert.equal(hit.charging, 0);
  assert.equal(hit.bounced, true);
});

test("resolveBossArenaWallBounce keeps zero vx magnitude when already stopped at a wall", () => {
  const left = resolveBossArenaWallBounce({ ...base, x: 10, vx: 0, charging: 0.2 });
  assert.equal(left.x, 80);
  assert.equal(left.vx, 0);
  assert.equal(left.charging, 0);
  assert.equal(left.bounced, true);
});
