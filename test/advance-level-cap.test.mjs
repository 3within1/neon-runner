import { test } from "node:test";
import assert from "node:assert/strict";
import { hasNextSector } from "../src/state.js";

test("hasNextSector is false at and past the finale index", () => {
  assert.equal(hasNextSector(5, 7), true);
  assert.equal(hasNextSector(6, 7), false);
  assert.equal(hasNextSector(7, 7), false);
  assert.equal(hasNextSector(0, 1), false);
});

test("hasNextSector allows the first step when more than one sector exists", () => {
  assert.equal(hasNextSector(0, 7), true);
  assert.equal(hasNextSector(-1, 7), true);
});
