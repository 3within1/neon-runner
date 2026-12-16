import { test } from "node:test";
import assert from "node:assert/strict";
import { canContinueFromState } from "../src/state.js";

test("canContinueFromState allows only the sector-cleared overlay", () => {
  assert.equal(canContinueFromState("cleared"), true);
  assert.equal(canContinueFromState("playing"), false);
  assert.equal(canContinueFromState("paused"), false);
  assert.equal(canContinueFromState("title"), false);
  assert.equal(canContinueFromState("dead"), false);
  assert.equal(canContinueFromState("won"), false);
  assert.equal(canContinueFromState("settings"), false);
  assert.equal(canContinueFromState("replaying"), false);
});
