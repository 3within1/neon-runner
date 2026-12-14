import { test } from "node:test";
import assert from "node:assert/strict";
import { dashFrameInputClear } from "../src/physics.js";

test("dashFrameInputClear wipes jump and dash latches", () => {
  assert.deepEqual(dashFrameInputClear(), {
    jumpPressed: false,
    jumpReleased: false,
    dashPressed: false,
  });
});

test("dashFrameInputClear overrides sticky true latches via Object.assign", () => {
  const input = {
    jumpPressed: true,
    jumpReleased: true,
    dashPressed: true,
    left: true,
  };
  Object.assign(input, dashFrameInputClear());
  assert.equal(input.jumpPressed, false);
  assert.equal(input.jumpReleased, false);
  assert.equal(input.dashPressed, false);
  assert.equal(input.left, true, "unrelated axes stay intact");
});
