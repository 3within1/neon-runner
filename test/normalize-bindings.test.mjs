import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_BINDINGS,
  normalizeBindings,
} from "../src/meta.js";
import {
  applyBindings,
  bindingsWithExclusiveCode,
  getBindings,
} from "../src/input.js";

test("normalizeBindings restores defaults for missing / non-object patches", () => {
  assert.deepEqual(normalizeBindings(undefined), DEFAULT_BINDINGS);
  assert.deepEqual(normalizeBindings(null), DEFAULT_BINDINGS);
  assert.deepEqual(normalizeBindings("jump"), DEFAULT_BINDINGS);
  assert.deepEqual(normalizeBindings(42), DEFAULT_BINDINGS);
});

test("normalizeBindings keeps string overrides including exclusive-rebind empties", () => {
  const next = normalizeBindings({ jump: "KeyJ", dash: "" });
  assert.equal(next.jump, "KeyJ");
  assert.equal(next.dash, "", "empty string from exclusive rebind must stick");
  assert.equal(next.left, DEFAULT_BINDINGS.left);
  assert.equal(next.mute, DEFAULT_BINDINGS.mute);
});

test("normalizeBindings rejects non-string values and unknown keys", () => {
  const next = normalizeBindings({
    jump: 123,
    left: null,
    pause: { code: "Escape" },
    mute: true,
    extra: "KeyX",
    foo: "bar",
  });
  assert.deepEqual(next, DEFAULT_BINDINGS, "junk cannot clobber catalog defaults");
  assert.equal("extra" in next, false);
  assert.equal("foo" in next, false);
});

test("applyBindings routes through normalizeBindings so junk cannot stick", () => {
  applyBindings({ jump: "KeyJ", left: 99, ghost: "KeyG" });
  const bound = getBindings();
  assert.equal(bound.jump, "KeyJ");
  assert.equal(bound.left, DEFAULT_BINDINGS.left, "non-string left falls back");
  assert.equal("ghost" in bound, false);

  // Exclusive empty still survives applyBindings (must not restore Space).
  const vacated = bindingsWithExclusiveCode({ ...DEFAULT_BINDINGS }, "dash", DEFAULT_BINDINGS.jump);
  applyBindings(vacated);
  assert.equal(getBindings().jump, "");
  assert.equal(getBindings().dash, DEFAULT_BINDINGS.jump);

  applyBindings({ ...DEFAULT_BINDINGS });
});
