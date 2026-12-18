import { test } from "node:test";
import assert from "node:assert/strict";
import { isPauseHotkey } from "../src/input.js";

test("isPauseHotkey accepts the bound pause action or Escape", () => {
  assert.equal(isPauseHotkey("KeyP", "pause"), true);
  assert.equal(isPauseHotkey("Escape", "jump"), true, "Escape always pauses");
  assert.equal(isPauseHotkey("Escape", undefined), true);
});

test("isPauseHotkey ignores unrelated gameplay keys", () => {
  assert.equal(isPauseHotkey("Space", "jump"), false);
  assert.equal(isPauseHotkey("KeyA", "left"), false);
  assert.equal(isPauseHotkey("KeyM", "mute"), false);
  assert.equal(isPauseHotkey("Enter", undefined), false);
});
