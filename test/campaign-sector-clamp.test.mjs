import { test } from "node:test";
import assert from "node:assert/strict";
import { clampCampaignSectorIndex } from "../src/state.js";

test("clampCampaignSectorIndex never exceeds unlock or campaign end", () => {
  assert.equal(clampCampaignSectorIndex(0, 0, 6), 0);
  assert.equal(clampCampaignSectorIndex(3, 2, 6), 2);
  assert.equal(clampCampaignSectorIndex(9, 99, 6), 6);
  assert.equal(clampCampaignSectorIndex(-1, 3, 6), 0);
  assert.equal(clampCampaignSectorIndex(2, 5, 6), 2);
});

test("clampCampaignSectorIndex treats non-finite selection as 0", () => {
  assert.equal(clampCampaignSectorIndex(NaN, 4, 6), 0);
  assert.equal(clampCampaignSectorIndex(Infinity, 4, 6), 0);
});
