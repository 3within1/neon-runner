import { test } from "node:test";
import assert from "node:assert/strict";
import { formatCampaignClearBestNote } from "../src/story.js";

test("formatCampaignClearBestNote uses an em dash for NEW BEST", () => {
  assert.equal(
    formatCampaignClearBestNote(true, "3:01.20", "3:05.00"),
    " Clear 3:01.20 — NEW BEST."
  );
});

test("formatCampaignClearBestNote keeps prior PB when not improved", () => {
  assert.equal(
    formatCampaignClearBestNote(false, "3:10.00", "3:01.20"),
    " Clear 3:10.00. Best 3:01.20."
  );
});

test("formatCampaignClearBestNote leading space joins RUN_STORY win lines", () => {
  const note = formatCampaignClearBestNote(true, "1:00.00", "9:99.99");
  assert.equal(note[0], " ");
  assert.match(note, /^ Clear /);
});
