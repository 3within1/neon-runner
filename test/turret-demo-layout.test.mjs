import { test } from "node:test";
import assert from "node:assert/strict";
import { TILE } from "../src/constants.js";
import { resolveTurretDemoLayout } from "../src/state.js";

test("resolveTurretDemoLayout parks the runner in the Needle Path demo lane", () => {
  const layout = resolveTurretDemoLayout({
    tile: TILE,
    playerH: 40,
    levelWidth: 80 * TILE,
    levelHeight: 14 * TILE,
    viewW: 960,
    viewH: 540,
  });
  assert.equal(layout.playerX, 10.5 * TILE);
  assert.equal(layout.playerY, 10 * TILE - 40 - 0.5);
  assert.equal(layout.invuln, Infinity);
  assert.equal(layout.lives, 999);
  assert.equal(layout.fireCd, 0.05);
  assert.ok(layout.cameraX >= 0);
  assert.ok(layout.cameraX <= 80 * TILE - 960);
  assert.ok(layout.cameraY >= 0);
  assert.ok(layout.cameraY <= 14 * TILE - 540);
});

test("resolveTurretDemoLayout clamps camera when the level is smaller than the view", () => {
  const layout = resolveTurretDemoLayout({
    tile: TILE,
    playerH: 40,
    levelWidth: 400,
    levelHeight: 300,
    viewW: 960,
    viewH: 540,
  });
  assert.equal(layout.cameraX, 0);
  assert.equal(layout.cameraY, 0);
});
