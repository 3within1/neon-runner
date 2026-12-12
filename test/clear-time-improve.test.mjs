import { test } from "node:test";
import assert from "node:assert/strict";
import { isImprovedClearTime } from "../src/meta.js";

test("isImprovedClearTime treats a missing PB as improved", () => {
  assert.equal(isImprovedClearTime(null, 120), true);
  assert.equal(isImprovedClearTime(null, 0.01), true);
});

test("isImprovedClearTime requires a strict faster clear (ties are not NEW BEST)", () => {
  assert.equal(isImprovedClearTime(100, 99.99), true);
  assert.equal(isImprovedClearTime(100, 100), false);
  assert.equal(isImprovedClearTime(100, 100.01), false);
});
