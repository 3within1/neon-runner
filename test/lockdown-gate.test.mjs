import { test } from "node:test";
import assert from "node:assert/strict";
import { canStartLockdown } from "../src/meta.js";

test("canStartLockdown requires a prior campaign clear", () => {
  assert.equal(canStartLockdown(false), false);
  assert.equal(canStartLockdown(true), true);
});

test("canStartLockdown coerces truthy hasCleared flags", () => {
  assert.equal(canStartLockdown(1), true);
  assert.equal(canStartLockdown(0), false);
  assert.equal(canStartLockdown(""), false);
});
