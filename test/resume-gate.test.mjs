import { test } from "node:test";
import assert from "node:assert/strict";
import { canResumeFromState } from "../src/state.js";

test("canResumeFromState allows only the pause overlay", () => {
  assert.equal(canResumeFromState("paused"), true);
  assert.equal(canResumeFromState("playing"), false);
  assert.equal(canResumeFromState("title"), false);
  assert.equal(canResumeFromState("cleared"), false);
  assert.equal(canResumeFromState("dead"), false);
  assert.equal(canResumeFromState("won"), false);
  assert.equal(canResumeFromState("settings"), false);
  assert.equal(canResumeFromState("replaying"), false);
});
