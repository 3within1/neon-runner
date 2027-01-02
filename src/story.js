/**
 * Short diegetic mission beats — keep copy terse; overlays + announces only.
 * Sector ids/names must stay aligned with LEVELS / SECTOR_THEMES (asserted in game.js).
 */

/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   brief: string,
 *   clear: string,
 * }} SectorStory
 */

export const TITLE_STORY = {
  eyebrow: "SECTOR 2084",
  title: "NEON RUNNER",
  /** Shown on the title overlay — premise, not a mechanics dump. */
  tagline:
    "Jack the stolen city core before lockdown seals the grid for good.",
  button: "JACK IN",
};

/**
 * In-run HUD label chrome (prefix text outside the bold values).
 * Distinct from padHudStat / formatHudDataAriaLabel / combo visibility helpers.
 */
export const HUD_LABELS = {
  brand: "NEON RUNNER",
  stage: "STAGE",
  time: "TIME",
  data: "DATA",
  packs: "PACKS",
  kills: "KILLS",
  lives: "LIVES",
  combo: "COMBO",
};

/**
 * Title-overlay control help lines (move / jump / dash + ability unlock hints).
 * Distinct from TOUCH_CONTROLS pad glyphs and from binding-row labels.
 */
export const OVERLAY_CONTROLS = {
  line1:
    "← → / A D move \u00A0·\u00A0 SPACE / W / ↑ jump \u00A0·\u00A0 Shift / K dash \u00A0·\u00A0 Esc pause \u00A0·\u00A0 M mute",
  line2:
    "Air jump from Needle Path \u00A0·\u00A0 Dash from Blackout \u00A0·\u00A0 Packs +10 \u00A0·\u00A0 Stomp +20",
};

/** Canvas accessible name — keeps gameplay a11y copy out of raw HTML-only drift. */
export const GAMEPLAY_CANVAS = {
  ariaLabel:
    "Neon Runner gameplay. Use arrow keys or WASD to move and jump. Shift to dash when unlocked. Escape to pause.",
};

/**
 * Combo chip value text (`x2`, `x3`, …). Visibility gating stays separate.
 * @param {number} comboValue
 */
export function formatHudComboText(comboValue) {
  return `x${comboValue}`;
}

/**
 * Time-trial win tagline after a sector clear.
 * @param {boolean} improved
 * @param {string} clock
 * @param {string | null | undefined} bestClock
 */
export function formatTimeTrialClearNote(improved, clock, bestClock) {
  if (improved) return `Sector clear in ${clock}. NEW BEST.`;
  const best = bestClock ? bestClock : "--";
  return `Sector clear in ${clock}. Best ${best}.`;
}

/**
 * Full-campaign clear PB suffix appended to RUN_STORY win lines.
 * Leading space is intentional — joins against the win sentence.
 * @param {boolean} improved
 * @param {string} clearClock
 * @param {string} prevBestClock
 */
export function formatCampaignClearBestNote(improved, clearClock, prevBestClock) {
  return improved
    ? ` Clear ${clearClock} — NEW BEST.`
    : ` Clear ${clearClock}. Best ${prevBestClock}.`;
}

export const RUN_STORY = {
  death: "The grid swallowed you. Try again, runner.",
  /** @param {number} score */
  win: (score) =>
    `City core jacked. Lights flicker back — for now. DATA ${String(score).padStart(4, "0")}.`,
  lockdownWin: (score) =>
    `Lockdown broken. The grid remembers your tag. DATA ${String(score).padStart(4, "0")}.`,
};

export const BOSS_STORY = {
  online: "CYBER-REX ONLINE. Vault guardian engaged.",
  armorBreak: "CYBER-REX ARMOR CRACKED. Slam protocols online.",
  overclock: "CYBER-REX OVERCLOCKED. Core defense surging.",
  down: "CYBER-REX DOWN. City core unlocked.",
  exitLocked: "EXIT LOCKED. Defeat the guardian to jack the core.",
  sentinelOnline: "TOWER SENTINEL ONLINE. Clear the uplink ledge.",
  sentinelDown: "TOWER SENTINEL DOWN. Ascender uplink open.",
};

export const ABILITY_STORY = {
  wallCling: "WALL CLING ONLINE. Hold into a wall, then jump off.",
  doubleJump: "AIR JUMP ONLINE. Press jump again mid-air.",
  dash: "DASH ONLINE. Hold Shift / tap DASH to burst.",
};

/** @type {readonly SectorStory[]} */
export const SECTOR_STORIES = [
  {
    id: "grid-sprint",
    name: "GRID SPRINT",
    brief: "Surface streets. Pull the uplink key before the drones converge.",
    clear: "Uplink key acquired. The sealed towers are next.",
  },
  {
    id: "ascender",
    name: "ASCENDER",
    brief: "Climb the corp-locked uplink towers. Wall cling is live; a sentinel guards the top.",
    clear: "Towers clear. Needle defense ahead — air jump unlocked.",
  },
  {
    id: "needle-path",
    name: "NEEDLE PATH",
    brief: "Slip the thinned kill-grid. Air jump is live. Wall cling still online.",
    clear: "Needle grid cracked. Swarm response inbound.",
  },
  {
    id: "swarm-grid",
    name: "SWARM GRID",
    brief: "Cut through the hive before it closes the lanes.",
    clear: "Swarm broken. Overclock span ahead.",
  },
  {
    id: "overclock-span",
    name: "OVERCLOCK SPAN",
    brief: "Armored climb through a hot span. Lasers sync to the beat.",
    clear: "Span cracked. Dash unlocked for blackout.",
  },
  {
    id: "blackout-run",
    name: "BLACKOUT RUN",
    brief: "Power dies. Dash the gauntlet and climb to the vault door.",
    clear: "Vault door open. Cyber-Rex waits in the core.",
  },
  {
    id: "rex-core",
    name: "REX CORE",
    brief: "Vault guardian online. Break its phases and jack the core.",
    clear: "Core unlocked.",
  },
];

export function getSectorStoryCount() {
  return SECTOR_STORIES.length;
}

/** @param {number} index */
export function getSectorStory(index) {
  return SECTOR_STORIES[index] ?? SECTOR_STORIES[0];
}

/**
 * Sector-clear overlay body: story beat + DATA tally + next uplink name.
 * @param {number} index
 * @param {number} score
 * @param {{ name: string }} next
 */
export function formatSectorClearTagline(index, score, next) {
  const beat = getSectorStory(index);
  return `${beat.clear} Next uplink: ${next.name}. DATA ${String(score).padStart(4, "0")}.`;
}
