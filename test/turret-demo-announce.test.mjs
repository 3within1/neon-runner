import { test } from "node:test";
import assert from "node:assert/strict";
import { formatTurretDemoAnnounce } from "../src/story.js";

test("formatTurretDemoAnnounce keeps the LOCKDOWN gun demo briefing stable", () => {
  assert.equal(
    formatTurretDemoAnnounce(),
    "TURRET DEMO — LOCKDOWN guns. Amber turrets fire when you share their lane."
  );
  assert.match(formatTurretDemoAnnounce(), /LOCKDOWN/i);
  assert.match(formatTurretDemoAnnounce(), /lane/i);
});
