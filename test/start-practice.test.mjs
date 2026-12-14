import { test } from "node:test";
import assert from "node:assert/strict";
import { canStartFromState, resolveStartPractice } from "../src/state.js";

test("canStartFromState allows title, end screens, and settings only", () => {
  assert.equal(canStartFromState("title"), true);
  assert.equal(canStartFromState("dead"), true);
  assert.equal(canStartFromState("won"), true);
  assert.equal(canStartFromState("settings"), true);
  assert.equal(canStartFromState("playing"), false);
  assert.equal(canStartFromState("paused"), false);
  assert.equal(canStartFromState("cleared"), false);
  assert.equal(canStartFromState("replaying"), false);
});

test("resolveStartPractice honors explicit opt and pending selection", () => {
  assert.equal(
    resolveStartPractice({
      optsPractice: true,
      pendingPractice: false,
      practiceMode: false,
      state: "title",
    }),
    true
  );
  assert.equal(
    resolveStartPractice({
      optsPractice: false,
      pendingPractice: true,
      practiceMode: false,
      state: "title",
    }),
    true
  );
});

test("resolveStartPractice keeps practice on dead/won retry only", () => {
  assert.equal(
    resolveStartPractice({
      optsPractice: false,
      pendingPractice: false,
      practiceMode: true,
      state: "dead",
    }),
    true
  );
  assert.equal(
    resolveStartPractice({
      optsPractice: false,
      pendingPractice: false,
      practiceMode: true,
      state: "won",
    }),
    true
  );
  assert.equal(
    resolveStartPractice({
      optsPractice: false,
      pendingPractice: false,
      practiceMode: true,
      state: "title",
    }),
    false,
    "title start must not inherit a stale practiceMode flag"
  );
  assert.equal(
    resolveStartPractice({
      optsPractice: false,
      pendingPractice: false,
      practiceMode: true,
      state: "settings",
    }),
    false
  );
});
