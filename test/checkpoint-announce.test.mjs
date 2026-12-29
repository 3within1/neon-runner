import { test } from "node:test";
import assert from "node:assert/strict";
import { formatCheckpointAnnounce } from "../src/story.js";

test("formatCheckpointAnnounce keeps the short live-region tag", () => {
  assert.equal(formatCheckpointAnnounce(), "CHECKPOINT");
});
