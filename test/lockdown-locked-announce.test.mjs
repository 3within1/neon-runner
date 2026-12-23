import { test } from "node:test";
import assert from "node:assert/strict";
import { lockdownLockedAnnounce } from "../src/story.js";

test("lockdownLockedAnnounce keeps the title-screen unlock gate copy stable", () => {
  assert.equal(
    lockdownLockedAnnounce(),
    "Clear the grid once to unlock LOCKDOWN."
  );
});
