import { test } from "node:test";
import assert from "node:assert/strict";
import { PAUSE_ACTIONS } from "../src/story.js";

test("PAUSE_ACTIONS labels the resume / settings / abort controls", () => {
  assert.equal(PAUSE_ACTIONS.resume, "RESUME");
  assert.equal(PAUSE_ACTIONS.settings, "SETTINGS");
  assert.equal(PAUSE_ACTIONS.abort, "ABORT RUN");
  assert.notEqual(PAUSE_ACTIONS.abort, PAUSE_ACTIONS.resume);
});
