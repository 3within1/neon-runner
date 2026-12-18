import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveEdgePress } from "../src/input.js";

test("resolveEdgePress latches only on a rising edge", () => {
  assert.equal(resolveEdgePress(false, true), true);
  assert.equal(resolveEdgePress(true, true), false, "already held is not a press");
  assert.equal(resolveEdgePress(false, false), false, "no physical down");
  assert.equal(resolveEdgePress(true, false), false);
});

test("resolveEdgePress defaults isNewPhysical to true (touch down path)", () => {
  assert.equal(resolveEdgePress(false), true);
  assert.equal(resolveEdgePress(true), false);
});

test("resolveEdgePress rejects key-repeat when isNewPhysical is false", () => {
  assert.equal(resolveEdgePress(false, false), false);
});
