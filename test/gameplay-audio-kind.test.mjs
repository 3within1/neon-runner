import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveGameplayUnlockSfx } from "../src/state.js";

test("resolveGameplayUnlockSfx routes start vs continue/resume", () => {
  assert.equal(resolveGameplayUnlockSfx("start"), "start");
  assert.equal(resolveGameplayUnlockSfx("continue"), "ui");
  assert.equal(resolveGameplayUnlockSfx(""), "ui");
  assert.equal(resolveGameplayUnlockSfx("anything"), "ui");
});
