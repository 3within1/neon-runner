import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveTitleIdleCamera } from "../src/state.js";

test("resolveTitleIdleCamera sways within 20% of overflow and parks y at 40", () => {
  const wide = resolveTitleIdleCamera(0, 2000, 960);
  assert.equal(wide.y, 40);
  const span = 2000 - 960;
  assert.ok(wide.x >= 0 && wide.x <= span * 0.2);
  assert.equal(wide.x, (Math.sin(0) * 0.5 + 0.5) * span * 0.2);

  const mid = resolveTitleIdleCamera(Math.PI / (2 * 0.15), 2000, 960);
  assert.ok(Math.abs(mid.x - span * 0.2) < 1e-9, "peak of sine maps to full sway");
});

test("resolveTitleIdleCamera clamps when the level is not wider than the view", () => {
  assert.deepEqual(resolveTitleIdleCamera(1.5, 800, 960), { x: 0, y: 40 });
  assert.deepEqual(resolveTitleIdleCamera(1.5, 960, 960), { x: 0, y: 40 });
});
