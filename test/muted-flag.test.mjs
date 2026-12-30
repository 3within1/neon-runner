import { test } from "node:test";
import assert from "node:assert/strict";
import { parseMutedFlag, serializeMutedFlag } from "../src/audio.js";

test("parseMutedFlag accepts only the exact stored muted token", () => {
  assert.equal(parseMutedFlag("1"), true);
  assert.equal(parseMutedFlag("0"), false);
  assert.equal(parseMutedFlag(null), false);
  assert.equal(parseMutedFlag(undefined), false);
  assert.equal(parseMutedFlag("true"), false);
  assert.equal(parseMutedFlag(1), false);
  assert.equal(parseMutedFlag(true), false);
  assert.equal(parseMutedFlag(""), false);
});

test("serializeMutedFlag round-trips through parseMutedFlag", () => {
  assert.equal(serializeMutedFlag(true), "1");
  assert.equal(serializeMutedFlag(false), "0");
  assert.equal(parseMutedFlag(serializeMutedFlag(true)), true);
  assert.equal(parseMutedFlag(serializeMutedFlag(false)), false);
  assert.equal(parseMutedFlag(serializeMutedFlag(1)), true, "truthy coerces via Boolean in setMuted path");
  assert.equal(parseMutedFlag(serializeMutedFlag(0)), false);
});
