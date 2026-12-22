import { test } from "node:test";
import assert from "node:assert/strict";
import {
  armCollapseUnderPlayer,
  isStandingOnPlatformLip,
} from "../src/level.js";

function playerAt(x, y, w = 28, h = 40) {
  return { x, y, w, h };
}

function pad(overrides = {}) {
  return {
    x: 100,
    y: 200,
    w: 96,
    kind: "collapse",
    fallen: false,
    collapseTimer: 0,
    ...overrides,
  };
}

test("isStandingOnPlatformLip requires horizontal overlap and feet on the top lip", () => {
  const p = pad();
  assert.equal(isStandingOnPlatformLip(playerAt(110, 160), p), true);
  assert.equal(isStandingOnPlatformLip(playerAt(40, 160), p), false, "left of pad");
  assert.equal(isStandingOnPlatformLip(playerAt(200, 160), p), false, "right of pad");
  assert.equal(isStandingOnPlatformLip(playerAt(110, 140), p), false, "feet above lip");
});

test("armCollapseUnderPlayer arms only when standing on a live collapse pad", () => {
  const live = pad();
  assert.equal(armCollapseUnderPlayer(playerAt(110, 160), live), true);
  assert.equal(live.collapseTimer, 0.45);

  const miss = pad({ collapseTimer: 0 });
  assert.equal(armCollapseUnderPlayer(playerAt(40, 160), miss), false);
  assert.equal(miss.collapseTimer, 0);

  const solid = pad({ kind: "solid", collapseTimer: 0 });
  assert.equal(armCollapseUnderPlayer(playerAt(110, 160), solid), false);
  assert.equal(solid.collapseTimer, 0);
});

test("armCollapseUnderPlayer does not reset an already-armed fuse", () => {
  const p = pad({ collapseTimer: 0.2 });
  assert.equal(armCollapseUnderPlayer(playerAt(110, 160), p), true);
  assert.equal(p.collapseTimer, 0.2);
});
