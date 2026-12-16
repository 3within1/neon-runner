import { test } from "node:test";
import assert from "node:assert/strict";
import { canAcceptTransition } from "../src/state.js";

test("canAcceptTransition blocks mid-flight start/continue/overlay confirms", () => {
  assert.equal(canAcceptTransition(false), true);
  assert.equal(canAcceptTransition(true), false);
});

test("canAcceptTransition treats only strict true as locked", () => {
  assert.equal(canAcceptTransition(0), true, "0 is not locked");
  assert.equal(canAcceptTransition(""), true, "empty string is not locked");
  assert.equal(canAcceptTransition(null), true);
  assert.equal(canAcceptTransition(undefined), true);
});
