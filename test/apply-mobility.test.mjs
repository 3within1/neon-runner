import { test } from "node:test";
import assert from "node:assert/strict";
import { abilitiesForSector, applyMobilityFlags } from "../src/state.js";
import {
  UNLOCK_DASH_SECTOR,
  UNLOCK_DOUBLE_JUMP_SECTOR,
  UNLOCK_WALL_CLING_SECTOR,
} from "../src/constants.js";

test("applyMobilityFlags copies sector abilities onto the player slice", () => {
  const player = { maxAirJumps: 9, canDash: true, canWallCling: true };
  applyMobilityFlags(player, abilitiesForSector(0));
  assert.equal(player.maxAirJumps, 0);
  assert.equal(player.canDash, false);
  assert.equal(player.canWallCling, false);
});

test("applyMobilityFlags unlocks wall cling, double jump, then dash by sector", () => {
  const player = { maxAirJumps: 0, canDash: false, canWallCling: false };

  applyMobilityFlags(player, abilitiesForSector(UNLOCK_WALL_CLING_SECTOR));
  assert.equal(player.canWallCling, true);
  assert.equal(player.maxAirJumps, 0);
  assert.equal(player.canDash, false);

  applyMobilityFlags(player, abilitiesForSector(UNLOCK_DOUBLE_JUMP_SECTOR));
  assert.equal(player.maxAirJumps, 1);
  assert.equal(player.canDash, false);

  applyMobilityFlags(player, abilitiesForSector(UNLOCK_DASH_SECTOR));
  assert.equal(player.canDash, true);
  assert.equal(player.maxAirJumps, 1);
  assert.equal(player.canWallCling, true);
});
