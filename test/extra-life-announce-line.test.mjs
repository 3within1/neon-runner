import { test } from "node:test";
import assert from "node:assert/strict";
import { formatExtraLifeAnnounce } from "../src/state.js";

test("formatExtraLifeAnnounce is null without a gain and pluralizes", () => {
  assert.equal(formatExtraLifeAnnounce(0, 3), null);
  assert.equal(formatExtraLifeAnnounce(-1, 3), null);
  assert.equal(formatExtraLifeAnnounce(1, 4), "EXTRA LIFE. Lives 4.");
  assert.equal(formatExtraLifeAnnounce(2, 5), "2 EXTRA LIVES. Lives 5.");
});
