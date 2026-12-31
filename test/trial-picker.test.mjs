import { test } from "node:test";
import assert from "node:assert/strict";
import { SECTOR_SELECT, TRIAL_PICKER } from "../src/story.js";

test("TRIAL_PICKER pins start / back / carousel glyphs", () => {
  assert.equal(TRIAL_PICKER.start, "START TRIAL");
  assert.equal(TRIAL_PICKER.back, "BACK");
  assert.equal(TRIAL_PICKER.prev, "◀");
  assert.equal(TRIAL_PICKER.next, "▶");
});

test("TRIAL_PICKER back stays distinct from start and sector-select chrome", () => {
  assert.notEqual(TRIAL_PICKER.back, TRIAL_PICKER.start);
  assert.notEqual(TRIAL_PICKER.back, SECTOR_SELECT.title);
  assert.notEqual(TRIAL_PICKER.prev, TRIAL_PICKER.next);
});

test("SECTOR_SELECT title pins the campaign start-sector header", () => {
  assert.equal(SECTOR_SELECT.title, "START SECTOR");
});
