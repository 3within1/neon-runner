import { test } from "node:test";
import assert from "node:assert/strict";
import { emptyAbilityAnnounced } from "../src/story.js";

test("emptyAbilityAnnounced returns a fresh all-false latch bag", () => {
  const a = emptyAbilityAnnounced();
  assert.deepEqual(a, { wallCling: false, doubleJump: false, dash: false });
  a.wallCling = true;
  a.dash = true;
  const b = emptyAbilityAnnounced();
  assert.deepEqual(b, { wallCling: false, doubleJump: false, dash: false });
  assert.notEqual(a, b);
});
