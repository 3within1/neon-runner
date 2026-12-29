import { test } from "node:test";
import assert from "node:assert/strict";

/**
 * meta.js loads once at import time. Seed localStorage before the dynamic
 * import so load()-side a11y coerce stays covered without process isolation
 * gymnastics across suites.
 */

function memStorage(seed = {}) {
  const map = new Map(Object.entries(seed));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      map.set(k, String(v));
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

test("meta load coerces junk colorblind / forceReduceMotion / bestTimes", async () => {
  globalThis.localStorage = memStorage({
    "neon-runner-meta-v2": JSON.stringify({
      colorblind: "yes",
      forceReduceMotion: "true",
      bestTimes: [41, "bad", -2, 18],
      unlockedSector: 2,
    }),
  });

  const { getMeta } = await import("../src/meta.js");
  const meta = getMeta();
  assert.equal(meta.colorblind, false, "string colorblind must not enable outlines");
  assert.equal(meta.forceReduceMotion, null, "string forceReduceMotion falls to OS");
  assert.deepEqual(meta.bestTimes, [41, 0, 0, 18]);
  assert.equal(meta.unlockedSector, 2);
});
