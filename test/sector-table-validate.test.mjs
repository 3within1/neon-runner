import { test } from "node:test";
import assert from "node:assert/strict";
import { collectSectorTableIssues, LEVELS } from "../src/level.js";
import { SECTOR_THEMES } from "../src/sectorTheme.js";
import { SECTOR_STORIES } from "../src/story.js";
import { getMusicThemeCount } from "../src/audio.js";

test("collectSectorTableIssues is empty for the shipped tables", () => {
  const issues = collectSectorTableIssues({
    levels: LEVELS,
    themes: SECTOR_THEMES,
    stories: SECTOR_STORIES,
    musicCount: getMusicThemeCount(),
  });
  assert.deepEqual(issues, []);
});

test("collectSectorTableIssues reports length drift", () => {
  const issues = collectSectorTableIssues({
    levels: [{ id: "a", name: "A" }],
    themes: [{ id: "a", name: "A" }],
    stories: [],
    musicCount: 1,
  });
  assert.equal(issues.length, 1);
  assert.equal(issues[0].kind, "length");
  assert.match(issues[0].detail, /stories=0/);
});

test("collectSectorTableIssues reports theme and story identity mismatches", () => {
  const levels = [{ id: "a", name: "Alpha" }];
  const themes = [{ id: "b", name: "Beta" }];
  const stories = [{ id: "a", name: "Gamma" }];
  const issues = collectSectorTableIssues({
    levels,
    themes,
    stories,
    musicCount: 1,
  });
  assert.equal(issues.length, 2);
  assert.equal(issues[0].kind, "theme-identity");
  assert.equal(issues[0].index, 0);
  assert.equal(issues[1].kind, "story-identity");
  assert.equal(issues[1].index, 0);
});
