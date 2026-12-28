import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDefaultSectorEyebrow } from "../src/story.js";

test("formatDefaultSectorEyebrow prefixes the sector number or label", () => {
  assert.equal(formatDefaultSectorEyebrow(2084), "SECTOR 2084");
  assert.equal(formatDefaultSectorEyebrow(1), "SECTOR 1");
  assert.equal(formatDefaultSectorEyebrow("REX"), "SECTOR REX");
});
