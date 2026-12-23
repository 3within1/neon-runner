/**
 * Persistent meta: unlocks, skins, settings, keybinds, sector best times.
 */

const META_KEY = "neon-runner-meta-v2";

/** @typedef {'default' | 'signal' | 'ember' | 'lockdown'} SkinId */

/**
 * @typedef {{
 *   hasCleared: boolean,
 *   lockdownCleared: boolean,
 *   unlockedSkins: SkinId[],
 *   skin: SkinId,
 *   bestTimes: number[],
 *   unlockedSector: number,
 *   bestClearTime: number,
 *   colorblind: boolean,
 *   forceReduceMotion: boolean | null,
 *   bindings: {
 *     left: string,
 *     right: string,
 *     jump: string,
 *     dash: string,
 *     pause: string,
 *     mute: string,
 *   },
 * }} MetaState
 */

export const DEFAULT_BINDINGS = {
  left: "ArrowLeft",
  right: "ArrowRight",
  jump: "Space",
  dash: "ShiftLeft",
  pause: "Escape",
  mute: "KeyM",
};

/** @type {MetaState} */
const defaults = {
  hasCleared: false,
  lockdownCleared: false,
  unlockedSkins: ["default"],
  skin: "default",
  bestTimes: [],
  unlockedSector: 0,
  bestClearTime: 0,
  colorblind: false,
  forceReduceMotion: null,
  bindings: { ...DEFAULT_BINDINGS },
};

/** @type {MetaState} */
let meta = load();

/**
 * Always keep GRID unlocked and first; drop unknown duplicates of default.
 * @param {unknown} parsedSkins
 * @returns {string[]}
 */
export function normalizeUnlockedSkins(parsedSkins) {
  if (!Array.isArray(parsedSkins)) return ["default"];
  return ["default", ...parsedSkins.filter((s) => s !== "default")];
}

/**
 * Floor junk sector indexes; legacy hasCleared-only saves unlock the full grid.
 * @param {{ unlockedSector?: unknown, hasCleared?: unknown }} parsed
 */
export function coerceUnlockedSector(parsed) {
  if (Number.isFinite(Number(parsed.unlockedSector))) {
    return Math.max(0, Math.floor(Number(parsed.unlockedSector)));
  }
  return parsed.hasCleared ? 99 : 0;
}

/**
 * Persist only positive finite clear times (0 means "no best yet").
 * @param {unknown} raw
 */
export function coerceBestClearTime(raw) {
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function load() {
  try {
    const raw = localStorage.getItem(META_KEY);
    if (!raw) return structuredClone(defaults);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaults),
      ...parsed,
      unlockedSkins: normalizeUnlockedSkins(parsed.unlockedSkins),
      bindings: { ...DEFAULT_BINDINGS, ...(parsed.bindings || {}) },
      bestTimes: Array.isArray(parsed.bestTimes) ? parsed.bestTimes.map(Number) : [],
      unlockedSector: coerceUnlockedSector(parsed),
      bestClearTime: coerceBestClearTime(parsed.bestClearTime),
    };
  } catch {
    return structuredClone(defaults);
  }
}

function persist() {
  try {
    localStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch {
    /* ignore */
  }
}

export function getMeta() {
  return meta;
}

export function saveMeta(patch) {
  meta = { ...meta, ...patch };
  persist();
  return meta;
}

export function unlockSkin(id) {
  if (!meta.unlockedSkins.includes(id)) {
    meta.unlockedSkins = [...meta.unlockedSkins, id];
    persist();
  }
}

export function setSkin(id) {
  if (!meta.unlockedSkins.includes(id)) return meta.skin;
  meta.skin = id;
  persist();
  return meta.skin;
}

export function markCleared(lockdown = false) {
  meta.hasCleared = true;
  if (lockdown) meta.lockdownCleared = true;
  unlockSkin("ember");
  if (lockdown) unlockSkin("lockdown");
  persist();
}

/** Highest campaign sector index the player may start from (0-based). */
export function getUnlockedSector() {
  return Math.max(0, Math.floor(meta.unlockedSector) || 0);
}

/** @param {number} index */
export function unlockSector(index) {
  const next = Math.max(0, Math.floor(index));
  if (next > meta.unlockedSector) {
    meta.unlockedSector = next;
    persist();
  }
  return meta.unlockedSector;
}

/** @returns {number | null} */
export function getBestClearTime() {
  return meta.bestClearTime > 0 ? meta.bestClearTime : null;
}

/**
 * Record a full-campaign clear time (seconds).
 * @param {number} durationSec
 * @returns {number | null}
 */
export function recordClearTime(durationSec) {
  const t = Number(durationSec);
  if (!Number.isFinite(t) || t <= 0) return getBestClearTime();
  const prev = getBestClearTime();
  if (prev === null || t < prev) {
    meta.bestClearTime = t;
    persist();
    return t;
  }
  return prev;
}

/** Award signal skin at 500+ DATA lifetime best via run score. */
export function considerScoreUnlocks(score) {
  if (score >= 500) unlockSkin("signal");
}

/**
 * @param {number} sectorIndex
 * @param {number} seconds
 * @returns {{ best: number, improved: boolean }}
 */
export function recordSectorTime(sectorIndex, seconds) {
  if (!(seconds > 0) || sectorIndex < 0) return { best: Infinity, improved: false };
  const times = meta.bestTimes.slice();
  while (times.length <= sectorIndex) times.push(0);
  const prev = times[sectorIndex] || 0;
  const improved = prev <= 0 || seconds < prev;
  if (improved) {
    times[sectorIndex] = seconds;
    meta.bestTimes = times;
    persist();
  }
  return { best: improved ? seconds : prev, improved };
}

export function getSectorBestTime(sectorIndex) {
  return meta.bestTimes[sectorIndex] || 0;
}

export function formatClock(sec) {
  const s = Math.max(0, sec);
  const mins = Math.floor(s / 60);
  const secs = Math.floor(s % 60);
  const ms = Math.floor((s % 1) * 100);
  return `${mins}:${String(secs).padStart(2, "0")}.${String(ms).padStart(2, "0")}`;
}

/**
 * Title-screen best-clear HUD line, or null when there is no recorded clear.
 * @param {number | null | undefined} bestSec
 * @returns {string | null}
 */
export function formatBestClearHud(bestSec) {
  if (bestSec == null) return null;
  return `BEST CLEAR ${formatClock(bestSec)}`;
}

/**
 * Settings skin button title: unlock hint when locked, skin name when unlocked.
 * @param {string} skinId
 * @param {boolean} unlocked
 * @param {string} skinName
 */
export function resolveSkinButtonTitle(skinId, unlocked, skinName) {
  if (unlocked) return skinName;
  if (skinId === "signal") return "Unlock at 500 DATA";
  if (skinId === "ember") return "Unlock by clearing the grid";
  if (skinId === "lockdown") return "Unlock by clearing LOCKDOWN";
  return "Locked";
}

export const RUNNER_SKINS = {
  default: {
    id: "default",
    name: "GRID",
    body: "#10182a",
    accent: "#35f0ff",
    trim: "#ff2bd6",
    core: "#b6ff3b",
  },
  signal: {
    id: "signal",
    name: "SIGNAL",
    body: "#0a2010",
    accent: "#b6ff3b",
    trim: "#35f0ff",
    core: "#ffb347",
  },
  ember: {
    id: "ember",
    name: "EMBER",
    body: "#201008",
    accent: "#ffb347",
    trim: "#ff2bd6",
    core: "#35f0ff",
  },
  lockdown: {
    id: "lockdown",
    name: "LOCKDOWN",
    body: "#1a0610",
    accent: "#ff2bd6",
    trim: "#ffb347",
    core: "#ff6060",
  },
};

export function getActiveSkin() {
  return RUNNER_SKINS[meta.skin] || RUNNER_SKINS.default;
}
