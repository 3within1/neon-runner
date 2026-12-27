import { test } from "node:test";
import assert from "node:assert/strict";
import { SCORE_PACK, SCORE_STOMP } from "../src/constants.js";
import {
  formatScoringNoticeAnnounce,
  SCORING_NOTICE_VERSION,
  shouldAnnounceScoringNotice,
} from "../src/leaderboard.js";

test("formatScoringNoticeAnnounce mirrors current pack/stomp weights", () => {
  assert.equal(
    formatScoringNoticeAnnounce(),
    `Scoring updated — packs +${SCORE_PACK}, stomps +${SCORE_STOMP}. Local TOP RUNS board reset.`
  );
  assert.equal(
    formatScoringNoticeAnnounce(7, 13),
    "Scoring updated — packs +7, stomps +13. Local TOP RUNS board reset."
  );
});

test("shouldAnnounceScoringNotice fires when marker is missing or stale", () => {
  assert.equal(shouldAnnounceScoringNotice(null), true);
  assert.equal(shouldAnnounceScoringNotice(undefined), true);
  assert.equal(shouldAnnounceScoringNotice(""), true);
  assert.equal(shouldAnnounceScoringNotice("1.0"), true);
  assert.equal(shouldAnnounceScoringNotice(SCORING_NOTICE_VERSION), false);
});
