import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldSpawnEnemyForRunMode } from "../src/level.js";

test("shouldSpawnEnemyForRunMode keeps non-turrets in every mode", () => {
  assert.equal(shouldSpawnEnemyForRunMode("normal", false), true);
  assert.equal(shouldSpawnEnemyForRunMode("timeAttack", false), true);
  assert.equal(shouldSpawnEnemyForRunMode("lockdown", false), true);
});

test("shouldSpawnEnemyForRunMode gates turrets to LOCKDOWN only", () => {
  assert.equal(shouldSpawnEnemyForRunMode("lockdown", true), true);
  assert.equal(shouldSpawnEnemyForRunMode("normal", true), false);
  assert.equal(shouldSpawnEnemyForRunMode("timeAttack", true), false);
  assert.equal(shouldSpawnEnemyForRunMode("", true), false);
});
