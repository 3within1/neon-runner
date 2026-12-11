import { test } from "node:test";
import assert from "node:assert/strict";
import { beatSecFromBpm, electricHazardPulse } from "../src/level.js";
import { getSectorTheme, getSectorThemeCount } from "../src/sectorTheme.js";

test("beatSecFromBpm matches 60/BPM used by electric hazards", () => {
  assert.equal(beatSecFromBpm(120), 0.5);
  assert.equal(beatSecFromBpm(60), 1);
  assert.equal(beatSecFromBpm(112), 60 / 112);
});

test("every sector theme BPM yields a positive beat that drives the electric pulse", () => {
  const n = getSectorThemeCount();
  assert.ok(n >= 7);
  for (let i = 0; i < n; i++) {
    const { bpm } = getSectorTheme(i);
    const beat = beatSecFromBpm(bpm);
    assert.ok(beat > 0, `sector ${i} beat`);
    const pulse = electricHazardPulse(0, beat);
    assert.ok(Number.isFinite(pulse));
    assert.ok(pulse >= 0 && pulse <= 1);
  }
});
