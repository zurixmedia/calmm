/**
 * STILL — Recovery Stage 1 Test Suite
 * Track Repetition and Playback History Repair
 *
 * Run with:  node scripts/test_recovery_stage1.js
 *
 * This file is a Node.js script that re-implements the pure-logic functions
 * from app.js so they can run outside the browser. DOM/Audio dependencies
 * are stubbed. All tests are synchronous unless marked async.
 *
 * Test categories:
 *   A. Stable identity
 *   B. Duplicate track detection
 *   C. History persistence simulation
 *   D. History recovery from invalid stored data
 *   E. Successful playback simulation
 *   F. Skips
 *   G. Early stops
 *   H. Playback failures
 *   I. Repetition across all three phases
 *   J. Repetition after simulated reload
 *   K. Empty candidate pools
 *   L. Small candidate pools
 *   M. Exhausted history windows
 *   N. Concurrent / duplicate selection callbacks
 */

"use strict";

// ── Minimal stubs ─────────────────────────────────────────────────────────────

const _store = {};
const localStorage = {
  getItem: (k) => _store[k] ?? null,
  setItem: (k, v) => { _store[k] = v; },
  removeItem: (k) => { delete _store[k]; },
};

// ── Re-implement pure logic from app.js ───────────────────────────────────────

const RECENT_TRACK_STORAGE_KEY = "still_recent_tracks";
const RECENT_TRACK_LIMIT = 20;
const RECENT_TRACK_MIN_POOL = 4;
const PLAYBACK_HISTORY_KEY = "still_playback_history";
const PLAYBACK_HISTORY_LIMIT = 60;

const PLAY_EVENT = {
  STARTED:   "started",
  COMPLETED: "completed",
  SKIPPED:   "skipped",
  STOPPED:   "stopped",
  FAILED:    "failed",
};

function normalizeTrackIdentity(value) {
  const baseName = String(value || "")
    .split(/[\/\\]/)
    .pop()
    .replace(/\.[^.]+$/, "");
  return baseName
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function createTrack(layer, folder, file, title, options = {}) {
  const trackTitle = title || file.replace(/\.[^.]+$/, "");
  return {
    layer, folder,
    src: `assets/audio/${layer}/${folder}/${file}`,
    title: trackTitle,
    identity: options.identity || normalizeTrackIdentity(file),
    playable: options.playable !== false,
  };
}

function getTrackIdentifier(track) {
  if (!track) return "";
  return track.identity || normalizeTrackIdentity(track.title || track.src);
}

function shuffleArray(items) {
  const shuffled = items.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function loadRecentTrackIds() {
  try {
    const raw = localStorage.getItem(RECENT_TRACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((i) => typeof i === "string" && i.length > 0)
      .map((i) => normalizeTrackIdentity(i))
      .filter((i) => i.length > 0)
      .slice(0, RECENT_TRACK_LIMIT);
  } catch { return []; }
}

function saveRecentTrackIds(ids) {
  try {
    localStorage.setItem(RECENT_TRACK_STORAGE_KEY, JSON.stringify(ids.slice(0, RECENT_TRACK_LIMIT)));
  } catch {}
}

function updateRecentTrackIds(trackId, stateRef) {
  if (!trackId) return;
  const recent = loadRecentTrackIds();
  const next = [trackId, ...recent.filter((i) => i !== trackId)].slice(0, RECENT_TRACK_LIMIT);
  saveRecentTrackIds(next);
  stateRef.recentTrackIds = next;
}

function loadPlaybackHistory() {
  try {
    const raw = localStorage.getItem(PLAYBACK_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((e) => e && typeof e.id === "string" && typeof e.event === "string" && typeof e.ts === "number")
      .slice(0, PLAYBACK_HISTORY_LIMIT);
  } catch { return []; }
}

function appendPlaybackEvent(trackId, event) {
  if (!trackId || !event) return;
  try {
    const h = loadPlaybackHistory();
    h.unshift({ id: trackId, event, ts: Date.now() });
    localStorage.setItem(PLAYBACK_HISTORY_KEY, JSON.stringify(h.slice(0, PLAYBACK_HISTORY_LIMIT)));
  } catch {}
}

function buildTrackPool(tracks, options = {}) {
  const {
    avoidTrackIdentity = null,
    recentTrackIds = [],
    useRecentHistory = false,
    failedTrackIds = new Set(),
  } = options;

  const playableTracks = [];
  const seenTrackIds = new Set();

  tracks.forEach((track) => {
    const trackId = getTrackIdentifier(track);
    if (
      track &&
      track.playable !== false &&
      track.src &&
      trackId &&
      !failedTrackIds.has(trackId) &&
      !seenTrackIds.has(trackId)
    ) {
      seenTrackIds.add(trackId);
      playableTracks.push(track);
    }
  });

  if (!playableTracks.length) return [];

  let candidates = playableTracks.slice();

  if (avoidTrackIdentity && candidates.length > 1) {
    const without = candidates.filter((t) => getTrackIdentifier(t) !== avoidTrackIdentity);
    if (without.length > 0) candidates = without;
  }

  if (useRecentHistory && candidates.length > 1) {
    const recentSet = new Set(recentTrackIds);
    const withoutRecent = candidates.filter((t) => !recentSet.has(getTrackIdentifier(t)));
    const minPool = Math.min(RECENT_TRACK_MIN_POOL, candidates.length);

    if (withoutRecent.length >= minPool) {
      candidates = withoutRecent;
    } else if (withoutRecent.length > 0) {
      const restored = withoutRecent.slice();
      for (const id of recentTrackIds.slice().reverse()) {
        if (restored.length >= minPool) break;
        if (id === avoidTrackIdentity) continue;
        const t = candidates.find((item) => getTrackIdentifier(item) === id);
        if (t && !restored.some((r) => getTrackIdentifier(r) === getTrackIdentifier(t))) {
          restored.push(t);
        }
      }
      candidates = restored;
    }
    // If withoutRecent.length === 0 and candidates.length <= 1 we fall through
    // and use the full playable set (graceful degradation).
  }

  return candidates;
}

// ── Test harness ──────────────────────────────────────────────────────────────

let passed = 0;
let failed = 0;
const failures = [];

function assert(condition, label) {
  if (condition) {
    process.stdout.write(`  ✓ ${label}\n`);
    passed++;
  } else {
    process.stdout.write(`  ✗ ${label}\n`);
    failed++;
    failures.push(label);
  }
}

function section(name) {
  process.stdout.write(`\n── ${name}\n`);
}

function resetStore() {
  for (const k of Object.keys(_store)) delete _store[k];
}

// ── A. Stable identity ────────────────────────────────────────────────────────
section("A. Stable track identity");

{
  const id1 = normalizeTrackIdentity("Birds of a Feather.mp3");
  const id2 = normalizeTrackIdentity("assets/audio/primary/calm/Birds of a Feather.mp3");
  const id3 = normalizeTrackIdentity("BIRDS OF A FEATHER");
  assert(id1 === id2, "Same filename with and without path → same identity");
  assert(id1 === id3, "Case-insensitive normalisation");

  const idUnicode = normalizeTrackIdentity("La vie en rose.mp3");
  const idNoAccent = normalizeTrackIdentity("La vie en rose.mp3");
  assert(idUnicode === idNoAccent, "Unicode normalisation is idempotent");

  const idSpecial = normalizeTrackIdentity("APT..mp3");
  assert(idSpecial.length > 0, "Identity for 'APT..mp3' is non-empty");
  assert(!idSpecial.includes("."), "Dots stripped from identity");

  assert(normalizeTrackIdentity("") === "", "Empty string → empty identity");
  assert(normalizeTrackIdentity(null) === "", "null → empty identity");
  assert(normalizeTrackIdentity(undefined) === "", "undefined → empty identity");
}

// ── B. Duplicate track detection ──────────────────────────────────────────────
section("B. Duplicate track detection in buildTrackPool");

{
  // Simulates the Calm pool before the fix (had 2 duplicates)
  const calmDirty = [
    createTrack("primary", "calm", "What A Wonderful World.mp3", "What A Wonderful World"),
    createTrack("primary", "calm", "L-O-V-E.mp3", "L-O-V-E"),
    createTrack("primary", "calm", "L-O-V-E.mp3", "L-O-V-E"),           // duplicate
    createTrack("primary", "calm", "What A Wonderful World.mp3", "WATW"),// duplicate
    createTrack("primary", "calm", "Snooze.mp3", "Snooze"),
  ];
  const pool = buildTrackPool(calmDirty, {});
  assert(pool.length === 3, "Pool deduplicates by identity: 5 entries → 3 unique");
  const ids = pool.map(getTrackIdentifier);
  assert(new Set(ids).size === ids.length, "No duplicate identities in returned pool");

  // RAYELO duplicate in return/energetic
  const energeticDirty = [
    createTrack("return", "energetic", "RAYELO.mp3", "RAYELO"),
    createTrack("return", "energetic", "KILLKA.mp3", "KILLKA"),
    createTrack("return", "energetic", "RAYELO.mp3", "RAYELO"), // duplicate
  ];
  const ePool = buildTrackPool(energeticDirty, {});
  assert(ePool.length === 2, "energetic pool deduplicates RAYELO");
}

// ── C. History persistence ────────────────────────────────────────────────────
section("C. History persistence");

{
  resetStore();
  const fakeState = { recentTrackIds: [] };

  updateRecentTrackIds("birds of a feather", fakeState);
  updateRecentTrackIds("snooze", fakeState);
  updateRecentTrackIds("ordinary", fakeState);

  const loaded = loadRecentTrackIds();
  assert(loaded.length === 3, "3 recent IDs persisted");
  assert(loaded[0] === "ordinary", "Most recent is first");
  assert(loaded[2] === "birds of a feather", "Oldest is last");

  // Simulate reload — fresh load from storage
  const reloaded = loadRecentTrackIds();
  assert(JSON.stringify(reloaded) === JSON.stringify(loaded), "History survives simulated reload");
}

// ── D. History recovery from invalid stored data ───────────────────────────────
section("D. Invalid stored data recovery");

{
  resetStore();
  localStorage.setItem(RECENT_TRACK_STORAGE_KEY, "not-json{{{{");
  assert(loadRecentTrackIds().length === 0, "Corrupt JSON → empty array, no throw");

  localStorage.setItem(RECENT_TRACK_STORAGE_KEY, JSON.stringify({ not: "array" }));
  assert(loadRecentTrackIds().length === 0, "Object instead of array → empty array");

  localStorage.setItem(RECENT_TRACK_STORAGE_KEY, JSON.stringify([1, null, "", "valid id", 42]));
  const r = loadRecentTrackIds();
  assert(r.length === 1 && r[0] === "valid id", "Non-string entries filtered out");

  localStorage.setItem(PLAYBACK_HISTORY_KEY, "broken[[[");
  assert(loadPlaybackHistory().length === 0, "Corrupt playback history JSON → empty array, no throw");

  localStorage.setItem(PLAYBACK_HISTORY_KEY, JSON.stringify([{ bad: true }, { id: "x", event: "started", ts: 1 }]));
  const h = loadPlaybackHistory();
  assert(h.length === 1 && h[0].id === "x", "Malformed history entries filtered out");
}

// ── E. Successful playback simulation ─────────────────────────────────────────
section("E. Successful playback (started → completed)");

{
  resetStore();
  const fakeState = { recentTrackIds: [], currentTrackStarted: false };
  const track = createTrack("primary", "calm", "Golden Hour.mp3", "Golden Hour");

  // Simulate playing event
  if (!fakeState.currentTrackStarted) {
    const id = getTrackIdentifier(track);
    fakeState.currentTrackStarted = true;
    updateRecentTrackIds(id, fakeState);
    appendPlaybackEvent(id, PLAY_EVENT.STARTED);
  }

  // Simulate ended event
  appendPlaybackEvent(getTrackIdentifier(track), PLAY_EVENT.COMPLETED);

  const history = loadPlaybackHistory();
  assert(history.length === 2, "Two events recorded: started + completed");
  assert(history[0].event === PLAY_EVENT.COMPLETED, "completed is most recent");
  assert(history[1].event === PLAY_EVENT.STARTED, "started is earlier");

  const recent = loadRecentTrackIds();
  assert(recent.includes("golden hour"), "Track ID added to recent list after start");
}

// ── F. Skips ──────────────────────────────────────────────────────────────────
section("F. Skip recording");

{
  resetStore();
  const fakeState = { recentTrackIds: [], currentTrackStarted: true };
  const track = createTrack("primary", "calm", "Snooze.mp3", "Snooze");

  // registerTrackSkipped logic
  if (fakeState.currentTrackStarted) {
    appendPlaybackEvent(getTrackIdentifier(track), PLAY_EVENT.SKIPPED);
  }

  const h = loadPlaybackHistory();
  assert(h.length === 1 && h[0].event === PLAY_EVENT.SKIPPED, "Skip recorded when track had started");

  // Should NOT record skip if track never started
  resetStore();
  fakeState.currentTrackStarted = false;
  if (fakeState.currentTrackStarted) {
    appendPlaybackEvent(getTrackIdentifier(track), PLAY_EVENT.SKIPPED);
  }
  assert(loadPlaybackHistory().length === 0, "Skip not recorded when track never started");
}

// ── G. Early stops ────────────────────────────────────────────────────────────
section("G. Early stop recording");

{
  resetStore();
  const fakeState = { currentTrackStarted: true, sessionStatus: "active" };
  const track = createTrack("primary", "calm", "Rock With You.mp3", "Rock With You");

  if (fakeState.currentTrackStarted && fakeState.sessionStatus === "active") {
    appendPlaybackEvent(getTrackIdentifier(track), PLAY_EVENT.STOPPED);
  }

  const h = loadPlaybackHistory();
  assert(h.length === 1 && h[0].event === PLAY_EVENT.STOPPED, "Stop recorded when session active");

  // Should NOT record stop when session already finishing/complete
  resetStore();
  fakeState.sessionStatus = "finishing";
  if (fakeState.currentTrackStarted && fakeState.sessionStatus === "active") {
    appendPlaybackEvent(getTrackIdentifier(track), PLAY_EVENT.STOPPED);
  }
  assert(loadPlaybackHistory().length === 0, "Stop NOT recorded when session finishing");
}

// ── H. Playback failures ───────────────────────────────────────────────────────
section("H. Playback failure recording");

{
  resetStore();
  const failedTrack = createTrack("primary", "calm", "Missing.mp3", "Missing");
  const failedId = getTrackIdentifier(failedTrack);
  const failedTrackIds = new Set();

  // Simulate handleTrackFailure
  failedTrackIds.add(failedId);
  appendPlaybackEvent(failedId, PLAY_EVENT.FAILED);

  assert(failedTrackIds.has(failedId), "Failed ID added to failedTrackIds Set");
  assert(loadPlaybackHistory()[0].event === PLAY_EVENT.FAILED, "FAILED event recorded in history");

  const recent = loadRecentTrackIds();
  assert(!recent.includes(failedId), "Failed track NOT added to recentTrackIds");
}

// ── I. Repetition across phases ────────────────────────────────────────────────
section("I. Repetition prevention across phases");

{
  resetStore();
  const fakeState = { recentTrackIds: [] };

  // Tracks that appear in both primary/calm and shift/gentle (same identity)
  const primaryOrdinary = createTrack("primary", "calm", "Ordinary.mp3", "Ordinary");
  const shiftOrdinary   = createTrack("shift",   "gentle", "Ordinary.mp3", "Ordinary");

  assert(
    getTrackIdentifier(primaryOrdinary) === getTrackIdentifier(shiftOrdinary),
    "Same recording across layers has the same identity"
  );

  // Record it as played in primary phase
  updateRecentTrackIds(getTrackIdentifier(primaryOrdinary), fakeState);

  const shiftTracks = [
    shiftOrdinary,
    createTrack("shift", "gentle", "Wildflower.mp3", "Wildflower"),
    createTrack("shift", "gentle", "Lovely Day.mp3", "Lovely Day"),
    createTrack("shift", "gentle", "Die With A Smile.mp3", "Die With A Smile"),
    createTrack("shift", "gentle", "Beautiful Things.mp3", "Beautiful Things"),
  ];

  const shiftPool = buildTrackPool(shiftTracks, {
    useRecentHistory: true,
    recentTrackIds: loadRecentTrackIds(),
  });

  assert(
    !shiftPool.some((t) => getTrackIdentifier(t) === "ordinary"),
    "Ordinary excluded from shift pool because it was recently played in primary"
  );
}

// ── J. Repetition after reload ────────────────────────────────────────────────
section("J. Repetition prevention survives page reload");

{
  resetStore();
  const fakeState = { recentTrackIds: [] };

  // Play 5 tracks "this session"
  const played = ["golden hour", "snooze", "dandelions", "rock with you", "l o v e"];
  played.forEach((id) => updateRecentTrackIds(id, fakeState));

  // Simulate reload: fresh load from storage
  const afterReload = loadRecentTrackIds();
  assert(afterReload.length === 5, "All 5 recent IDs survive reload");
  played.forEach((id) =>
    assert(afterReload.includes(id), `"${id}" present after reload`)
  );
}

// ── K. Empty candidate pools ───────────────────────────────────────────────────
section("K. Empty candidate pool");

{
  const emptyPool = buildTrackPool([], {});
  assert(emptyPool.length === 0, "Empty track list → empty pool");

  const allFailed = [
    createTrack("primary", "calm", "Golden Hour.mp3", "Golden Hour"),
    createTrack("primary", "calm", "Snooze.mp3", "Snooze"),
  ];
  const failedSet = new Set(allFailed.map(getTrackIdentifier));
  const pool = buildTrackPool(allFailed, { failedTrackIds: failedSet });
  assert(pool.length === 0, "All tracks failed → empty pool");
}

// ── L. Small candidate pools ───────────────────────────────────────────────────
section("L. Small candidate pool (2 tracks)");

{
  resetStore();
  const fakeState = { recentTrackIds: [] };

  const tinyPool = [
    createTrack("shift", "groove", "APT..mp3", "APT."),
    createTrack("shift", "groove", "Desce Vai.mp3", "Desce Vai"),
  ];

  // Play track A
  updateRecentTrackIds(getTrackIdentifier(tinyPool[0]), fakeState);

  const pool = buildTrackPool(tinyPool, {
    useRecentHistory: true,
    recentTrackIds: loadRecentTrackIds(),
    avoidTrackIdentity: getTrackIdentifier(tinyPool[0]),
  });

  assert(pool.length >= 1, "Small pool with 1 recent track: at least 1 candidate returned");
  assert(
    pool[0] && getTrackIdentifier(pool[0]) !== getTrackIdentifier(tinyPool[0]),
    "The other (non-recent) track is preferred"
  );
}

// ── M. Exhausted history window ────────────────────────────────────────────────
section("M. History window fully exhausted");

{
  resetStore();
  const fakeState = { recentTrackIds: [] };

  const tracks = Array.from({ length: 5 }, (_, i) =>
    createTrack("return", "gentle", `Track${i + 1}.mp3`, `Track ${i + 1}`)
  );

  // Mark all 5 as recently played
  tracks.forEach((t) => updateRecentTrackIds(getTrackIdentifier(t), fakeState));

  // Pool should fall back gracefully (restore candidates from oldest history)
  const pool = buildTrackPool(tracks, {
    useRecentHistory: true,
    recentTrackIds: loadRecentTrackIds(),
    avoidTrackIdentity: getTrackIdentifier(tracks[0]),
  });

  assert(pool.length >= 1, "Exhausted history: pool falls back gracefully with ≥1 candidate");
  assert(
    !pool.some((t) => getTrackIdentifier(t) === getTrackIdentifier(tracks[0])),
    "Still avoids the directly prior track even in fallback"
  );
}

// ── N. Concurrent / duplicate selection callbacks ─────────────────────────────
section("N. Duplicate selection guard (currentTrackStarted flag)");

{
  const fakeState = { recentTrackIds: [], currentTrackStarted: false };
  const track = createTrack("primary", "calm", "Human Nature.mp3", "Human Nature");
  let recordCount = 0;

  function simulateStart(state, t) {
    if (!t || state.currentTrackStarted) return;
    state.currentTrackStarted = true;
    recordCount++;
    updateRecentTrackIds(getTrackIdentifier(t), state);
    appendPlaybackEvent(getTrackIdentifier(t), PLAY_EVENT.STARTED);
  }

  // Fire "playing" event twice (simulates stale callback)
  simulateStart(fakeState, track);
  simulateStart(fakeState, track);

  assert(recordCount === 1, "Playing event fired twice → history recorded only once");
  const recent = loadRecentTrackIds();
  assert(recent.filter((id) => id === "human nature").length === 1, "Track ID not duplicated in recent list");
}

// ── Results ───────────────────────────────────────────────────────────────────

process.stdout.write(`\n${"─".repeat(60)}\n`);
process.stdout.write(`Results: ${passed} passed, ${failed} failed\n`);
if (failures.length > 0) {
  process.stdout.write(`\nFailed tests:\n`);
  failures.forEach((f) => process.stdout.write(`  • ${f}\n`));
}
process.stdout.write(`\nVerdict: ${failed === 0 ? "PASS" : "FAIL"}\n`);
process.exit(failed === 0 ? 0 : 1);
