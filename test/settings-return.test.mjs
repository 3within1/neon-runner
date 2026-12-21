import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveSettingsReturn } from "../src/state.js";

test("resolveSettingsReturn resumes pause when SETTINGS opened mid-run", () => {
  assert.equal(resolveSettingsReturn("paused"), "paused");
});

test("resolveSettingsReturn falls back to title for every other state", () => {
  assert.equal(resolveSettingsReturn("title"), "title");
  assert.equal(resolveSettingsReturn("playing"), "title");
  assert.equal(resolveSettingsReturn("settings"), "title");
  assert.equal(resolveSettingsReturn("dead"), "title");
  assert.equal(resolveSettingsReturn("won"), "title");
});
