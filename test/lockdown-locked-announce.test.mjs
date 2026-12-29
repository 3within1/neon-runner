import { test } from "node:test";
import assert from "node:assert/strict";
import { formatLockdownLockedAnnounce } from "../src/story.js";

test("formatLockdownLockedAnnounce tells runners to clear once first", () => {
  const line = formatLockdownLockedAnnounce();
  assert.equal(line, "Clear the grid once to unlock LOCKDOWN.");
  assert.match(line, /LOCKDOWN/);
  assert.match(line, /clear/i);
});
