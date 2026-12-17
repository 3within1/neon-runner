import { test } from "node:test";
import assert from "node:assert/strict";
import { applyReplaySample } from "../src/state.js";

test("applyReplaySample restores pose fields from a recorded sample", () => {
  const target = {
    x: 0,
    y: 0,
    facing: 1,
    anim: "idle",
    frame: 0,
    dashTimer: 0,
  };
  const ok = applyReplaySample(target, {
    x: 120,
    y: 40,
    facing: -1,
    anim: "run",
    frame: 2,
    dash: false,
  });
  assert.equal(ok, true);
  assert.equal(target.x, 120);
  assert.equal(target.y, 40);
  assert.equal(target.facing, -1);
  assert.equal(target.anim, "run");
  assert.equal(target.frame, 2);
  assert.equal(target.dashTimer, 0);
});

test("applyReplaySample lights a short dashTimer when the sample was dashing", () => {
  const target = {
    x: 0,
    y: 0,
    facing: 1,
    anim: "idle",
    frame: 0,
    dashTimer: 0,
  };
  applyReplaySample(target, {
    x: 10,
    y: 20,
    facing: 1,
    anim: "run",
    frame: 1,
    dash: true,
  });
  assert.equal(target.dashTimer, 0.05);
});

test("applyReplaySample no-ops on a missing sample", () => {
  const target = {
    x: 7,
    y: 8,
    facing: 1,
    anim: "fall",
    frame: 3,
    dashTimer: 0.2,
  };
  assert.equal(applyReplaySample(target, null), false);
  assert.equal(target.x, 7);
  assert.equal(target.dashTimer, 0.2);
});
