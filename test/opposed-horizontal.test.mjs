import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveOpposedHorizontal, resolveLastDir } from "../src/input.js";

test("resolveOpposedHorizontal keeps only lastDir when both strafe keys are held", () => {
  assert.deepEqual(resolveOpposedHorizontal(true, true, "left"), {
    left: true,
    right: false,
  });
  assert.deepEqual(resolveOpposedHorizontal(true, true, "right"), {
    left: false,
    right: true,
  });
});

test("resolveOpposedHorizontal passes through single-side and idle holds", () => {
  assert.deepEqual(resolveOpposedHorizontal(true, false, "right"), {
    left: true,
    right: false,
  });
  assert.deepEqual(resolveOpposedHorizontal(false, true, "left"), {
    left: false,
    right: true,
  });
  assert.deepEqual(resolveOpposedHorizontal(false, false, "left"), {
    left: false,
    right: false,
  });
});

test("resolveOpposedHorizontal coerces truthy inputs without inventing a hold", () => {
  assert.deepEqual(resolveOpposedHorizontal(0, 1, "left"), {
    left: false,
    right: true,
  });
});

test("resolveLastDir updates only on left/right actions", () => {
  assert.equal(resolveLastDir("left", "right"), "left");
  assert.equal(resolveLastDir("right", "left"), "right");
  assert.equal(resolveLastDir("jump", "left"), "left");
  assert.equal(resolveLastDir("dash", "right"), "right");
  assert.equal(resolveLastDir("pause", "left"), "left");
});
