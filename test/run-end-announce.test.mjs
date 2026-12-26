import { test } from "node:test";
import assert from "node:assert/strict";
import { formatRunEndAnnounce } from "../src/story.js";

test("formatRunEndAnnounce practice omits breakdown", () => {
  assert.equal(
    formatRunEndAnnounce("practice", {
      title: "PRACTICE CLEAR",
      tagline: "Rex core jacked.",
      breakdown: "should not appear",
    }),
    "PRACTICE CLEAR. Rex core jacked."
  );
});

test("formatRunEndAnnounce qualify prompts for initials with breakdown", () => {
  assert.equal(
    formatRunEndAnnounce("qualify", {
      title: "JACKPOT",
      tagline: "ignored for qualify",
      breakdown: "S01 DATA 0120",
    }),
    "JACKPOT. Enter initials for the top runs board. S01 DATA 0120"
  );
});

test("formatRunEndAnnounce summary joins title, tagline, and breakdown", () => {
  // Taglines often already end with `.`; preserve the literal join used by presentRunEnd.
  assert.equal(
    formatRunEndAnnounce("summary", {
      title: "SYSTEM CRASH",
      tagline: "The grid swallowed you. Try again, runner.",
      breakdown: "S03 DATA 0042",
    }),
    "SYSTEM CRASH. The grid swallowed you. Try again, runner.. S03 DATA 0042"
  );
});
