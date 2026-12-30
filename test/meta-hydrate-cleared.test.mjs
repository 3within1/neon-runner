import { test } from "node:test";
import assert from "node:assert/strict";

/**
 * meta.js loads once at import time. Seed localStorage before the dynamic
 * import so we can assert clear-flag coerce on hydrate. This file must not
 * statically import meta.js (or modules that pull it in).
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

test("meta load rejects truthy junk clear flags so LOCKDOWN stays gated", async () => {
  globalThis.localStorage = memStorage({
    "neon-runner-meta-v2": JSON.stringify({
      hasCleared: "true",
      lockdownCleared: 1,
      unlockedSector: "nope",
    }),
  });

  const { getMeta } = await import("../src/meta.js");
  const meta = getMeta();
  assert.equal(meta.hasCleared, false, "string 'true' must not unlock LOCKDOWN");
  assert.equal(meta.lockdownCleared, false, "numeric 1 must not count as LOCKDOWN clear");
  assert.equal(meta.unlockedSector, 0, "legacy full unlock requires strict hasCleared");
});
