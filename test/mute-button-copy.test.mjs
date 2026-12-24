import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveMuteButtonPresentation } from "../src/audio.js";

test("resolveMuteButtonPresentation locks the control when audio is unavailable", () => {
  const next = resolveMuteButtonPresentation(false, false);
  assert.deepEqual(next, {
    text: "AUDIO N/A",
    ariaPressed: "true",
    ariaLabel: "AUDIO N/A. Sound is unavailable in this browser.",
    disabled: true,
    isMutedClass: true,
  });
});

test("resolveMuteButtonPresentation toggles ON/OFF copy and a11y", () => {
  assert.deepEqual(resolveMuteButtonPresentation(true, true), {
    text: "AUDIO OFF",
    ariaPressed: "true",
    ariaLabel: "AUDIO OFF. Sound is muted. Activate to unmute.",
    disabled: false,
    isMutedClass: true,
  });
  assert.deepEqual(resolveMuteButtonPresentation(true, false), {
    text: "AUDIO ON",
    ariaPressed: "false",
    ariaLabel: "AUDIO ON. Sound is on. Activate to mute.",
    disabled: false,
    isMutedClass: false,
  });
});
