import { test } from "node:test";
import assert from "node:assert/strict";
import { formatBoardClearedAnnounce } from "../src/leaderboard.js";

test("formatBoardClearedAnnounce confirms the TOP RUNS wipe", () => {
  assert.equal(formatBoardClearedAnnounce(), "Top runs board cleared.");
});
