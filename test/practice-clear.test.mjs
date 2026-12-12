import { test } from "node:test";
import assert from "node:assert/strict";
import { resolvePracticeClearPresentation } from "../src/story.js";

test("resolvePracticeClearPresentation keeps Rex practice win copy stable", () => {
  const end = resolvePracticeClearPresentation();
  assert.equal(end.title, "PRACTICE CLEAR");
  assert.equal(end.button, "RETRY REX");
  assert.equal(end.eyebrow, "REX CORE");
  assert.match(end.tagline, /Rex core jacked/i);
  assert.match(end.tagline, /Drill again/i);
});
