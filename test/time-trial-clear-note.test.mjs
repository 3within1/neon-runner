import { test } from "node:test";
import assert from "node:assert/strict";
import { formatTimeTrialClearNote } from "../src/story.js";

test("formatTimeTrialClearNote marks a new sector PB", () => {
  assert.equal(
    formatTimeTrialClearNote(true, "0:12.50", "0:13.00"),
    "Sector clear in 0:12.50. NEW BEST."
  );
});

test("formatTimeTrialClearNote shows Best clock or -- when not improved", () => {
  assert.equal(
    formatTimeTrialClearNote(false, "0:14.00", "0:12.50"),
    "Sector clear in 0:14.00. Best 0:12.50."
  );
  assert.equal(
    formatTimeTrialClearNote(false, "0:14.00", null),
    "Sector clear in 0:14.00. Best --."
  );
  assert.equal(
    formatTimeTrialClearNote(false, "0:14.00", ""),
    "Sector clear in 0:14.00. Best --."
  );
});
