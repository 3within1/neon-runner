import { test } from "node:test";
import assert from "node:assert/strict";
import { PAUSE_STORY, SETTINGS_STORY, TITLE_STORY } from "../src/story.js";

test("TITLE_STORY keeps the brand-first title overlay contract", () => {
  assert.equal(TITLE_STORY.title, "NEON RUNNER");
  assert.equal(TITLE_STORY.button, "JACK IN");
  assert.equal(TITLE_STORY.eyebrow, "SECTOR 2084");
  assert.match(TITLE_STORY.tagline, /stolen city core/i);
  assert.match(TITLE_STORY.tagline, /lockdown/i);
});

test("PAUSE_STORY freezes the grid with resume / settings / abort copy", () => {
  assert.equal(PAUSE_STORY.title, "PAUSED");
  assert.equal(PAUSE_STORY.button, "RESUME");
  assert.equal(PAUSE_STORY.eyebrow, "HOLD");
  assert.match(PAUSE_STORY.tagline, /Grid frozen/i);
  assert.match(PAUSE_STORY.tagline, /settings/i);
  assert.match(PAUSE_STORY.tagline, /abort/i);
});

test("SETTINGS_STORY covers remap / skins / accessibility", () => {
  assert.equal(SETTINGS_STORY.title, "SETTINGS");
  assert.equal(SETTINGS_STORY.eyebrow, "SYSTEM");
  assert.match(SETTINGS_STORY.tagline, /Remap inputs/i);
  assert.match(SETTINGS_STORY.tagline, /skins/i);
  assert.match(SETTINGS_STORY.tagline, /accessibility/i);
});
