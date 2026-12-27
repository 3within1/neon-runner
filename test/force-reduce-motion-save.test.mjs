import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveForceReduceMotionSave } from "../src/meta.js";

test("resolveForceReduceMotionSave writes true when checked", () => {
  assert.equal(resolveForceReduceMotionSave(true), true);
});

test("resolveForceReduceMotionSave clears override with null when unchecked (never false)", () => {
  assert.equal(resolveForceReduceMotionSave(false), null);
  assert.notEqual(resolveForceReduceMotionSave(false), false);
});
