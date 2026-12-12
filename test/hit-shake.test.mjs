import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEATH_REPLAY_INVULN,
  PLAYER_HIT_SHAKE,
  tickInvuln,
} from "../src/state.js";

test("PLAYER_HIT_SHAKE matches the on-hit camera punch", () => {
  assert.equal(PLAYER_HIT_SHAKE, 0.35);
});

test("DEATH_REPLAY_INVULN is non-finite so tickInvuln leaves it alone", () => {
  assert.equal(DEATH_REPLAY_INVULN, Infinity);
  assert.equal(tickInvuln(DEATH_REPLAY_INVULN, 1), Infinity);
  assert.equal(tickInvuln(DEATH_REPLAY_INVULN, 99), Infinity);
});
