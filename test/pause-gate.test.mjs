import { test } from "node:test";
import assert from "node:assert/strict";
import { canPauseFromState } from "../src/state.js";

test("canPauseFromState allows only active gameplay", () => {
  assert.equal(canPauseFromState("playing"), true);
  assert.equal(canPauseFromState("paused"), false);
  assert.equal(canPauseFromState("title"), false);
  assert.equal(canPauseFromState("cleared"), false);
  assert.equal(canPauseFromState("dead"), false);
  assert.equal(canPauseFromState("won"), false);
  assert.equal(canPauseFromState("settings"), false);
  assert.equal(canPauseFromState("replaying"), false);
});
