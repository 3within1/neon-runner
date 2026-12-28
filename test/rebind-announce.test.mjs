import { test } from "node:test";
import assert from "node:assert/strict";
import { formatRebindAnnounce } from "../src/input.js";

test("formatRebindAnnounce confirms the action and physical code", () => {
  assert.equal(formatRebindAnnounce("jump", "Space"), "jump bound to Space");
  assert.equal(formatRebindAnnounce("dash", "ShiftLeft"), "dash bound to ShiftLeft");
  assert.equal(formatRebindAnnounce("pause", "KeyP"), "pause bound to KeyP");
});
