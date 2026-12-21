import { test } from "node:test";
import assert from "node:assert/strict";
import { canAcceptMuteKeyEvent, isMuteHotkey } from "../src/input.js";

test("isMuteHotkey accepts the bound mute code and always KeyM", () => {
  assert.equal(isMuteHotkey("KeyM", "KeyM"), true);
  assert.equal(isMuteHotkey("KeyM", "KeyN"), true);
  assert.equal(isMuteHotkey("KeyN", "KeyN"), true);
  assert.equal(isMuteHotkey("KeyQ", "KeyN"), false);
});

test("canAcceptMuteKeyEvent rejects repeats, chords, and typing targets", () => {
  assert.equal(canAcceptMuteKeyEvent({}), true);
  assert.equal(canAcceptMuteKeyEvent({ repeat: true }), false);
  assert.equal(canAcceptMuteKeyEvent({ metaKey: true }), false);
  assert.equal(canAcceptMuteKeyEvent({ ctrlKey: true }), false);
  assert.equal(canAcceptMuteKeyEvent({ altKey: true }), false);
  assert.equal(canAcceptMuteKeyEvent({ targetTag: "INPUT" }), false);
  assert.equal(canAcceptMuteKeyEvent({ targetTag: "TEXTAREA" }), false);
  assert.equal(canAcceptMuteKeyEvent({ isContentEditable: true }), false);
  assert.equal(canAcceptMuteKeyEvent({ targetTag: "BUTTON" }), true);
});
