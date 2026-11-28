/**
 * STILL — Stage 2.0 Test Suite: Music Catalog Expansion & Intelligence Foundation
 *
 * Run with: node scripts/test_stage_2_0.js
 */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const StillCatalog = require("../js/catalog.js");

let passed = 0;
let failed = 0;
const failures = [];

function assert(cond, label) {
  if (cond) {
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

function loadAppContext() {
  const store = {};
  const makeEl = (id = "") => ({
    id,
    textContent: "",
    innerHTML: "",
    src: "",
    volume: 0.45,
    currentTime: 0,
    preload: "auto",
    ended: false,
    dataset: {},
    style: { setProperty: () => {} },
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute() {},
    removeAttribute() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {},
    querySelectorAll: () => [],
    querySelector: () => null,
    load() {},
    pause() {},
    play: () => Promise.resolve(),
  });
  const sandbox = {
    console,
    Math,
    Date,
    Set,
    Map,
    Array,
    Object,
    String,
    Number,
    Boolean,
    JSON,
    Promise,
    Error,
    Event: class Event { constructor(t) { this.type = t; } },
    URLSearchParams: class URLSearchParams { has() { return false; } },
    window: { location: { search: "", protocol: "http:" } },
    navigator: {},
    localStorage: {
      getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; },
    },
    document: {
      getElementById: (id) => makeEl(id),
      querySelectorAll: () => [],
      querySelector: () => makeEl("q"),
      createElement: (t) => makeEl(t),
    },
    Audio: class Audio {
      constructor(src) { this.src = src || ""; this.preload = "auto"; this.volume = 0.45; this.currentTime = 0; }
      addEventListener() {}
      removeEventListener() {}
      pause() {}
      play() { return Promise.resolve(); }
    },
    setInterval: () => 1,
    clearInterval: () => {},
    setTimeout: () => 1,
    clearTimeout: () => {},
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
  };
  const catalogSrc = fs.readFileSync(path.join(__dirname, "..", "js", "catalog.js"), "utf8");
  const appSrc = fs.readFileSync(path.join(__dirname, "..", "js", "app.js"), "utf8");
  vm.createContext(sandbox);
  vm.runInContext(catalogSrc, sandbox, { filename: "js/catalog.js" });
  vm.runInContext(
    appSrc + "\n;this.__state = state; this.__AUDIO_LIBRARY_TRACKS = AUDIO_LIBRARY_TRACKS;",
    sandbox,
    { filename: "js/app.js" },
  );
  sandbox.state = sandbox.__state;
  sandbox.AUDIO_LIBRARY_TRACKS = sandbox.__AUDIO_LIBRARY_TRACKS;
  return sandbox;
}

// ── 1. Schema Validation ──────────────────────────────────────────────────────
section("1. Schema validation");

{
  const validTrack = StillCatalog.enrichTrackMetadata({
    layer: "primary",
    folder: "calm",
    src: "assets/audio/primary/calm/Golden Hour.mp3",
    title: "Golden Hour",
    identity: "golden hour",
    playable: true,
  });
  const res = StillCatalog.validateCatalogRecord(validTrack);
  assert(res.valid, "Enriched Golden Hour track passes schema validation");
  assert(validTrack.artist === "JVKE", "Artist verified as JVKE");
  assert(validTrack.styles.includes(StillCatalog.STYLES.POP), "Includes pop style");
  assert(validTrack.styles.includes(StillCatalog.STYLES.INDIE_ALT), "Supports multiple style tags");

  const invalid = StillCatalog.validateCatalogRecord({
    id: "x",
    title: "Bad",
    styles: ["not_a_real_style"],
    phases: ["invalid_phase"],
  });
  assert(!invalid.valid && invalid.errors.length >= 2, "Invalid style and phase caught by validator");
}

// ── 2. Missing & Unknown Metadata ─────────────────────────────────────────────
section("2. Missing and unknown metadata");

{
  const unknownTrack = StillCatalog.enrichTrackMetadata({
    layer: "primary",
    folder: "Frustrated",
    src: "assets/audio/primary/Frustrated/give a little love.mp3",
    title: "Give a Little Love",
    identity: "give a little love",
    playable: true,
  });
  const res = StillCatalog.validateCatalogRecord(unknownTrack);
  assert(res.valid, "Track with unknown metadata still passes schema validation");
  assert(unknownTrack.artist === "unknown", "Unknown artist preserved as 'unknown'");
  assert(unknownTrack.styles.includes(StillCatalog.STYLES.UNKNOWN), "Unknown style preserved");
  assert(unknownTrack.verificationStatus === StillCatalog.VERIFICATION_STATUS.UNVERIFIED, "Marked unverified");
}

// ── 3. Proposed Song Registry (All 16 Requested Songs) ────────────────────────
section("3. Proposed song registry (16 requested songs)");

{
  const proposed = StillCatalog.PROPOSED_SONG_REGISTRY;
  assert(proposed.length === 16, `Registry contains all 16 requested songs (got ${proposed.length})`);
  assert(proposed.every((s) => s.playable === false), "All 16 proposed songs have playable: false");
  assert(
    proposed.every((s) => s.availabilityStatus === StillCatalog.AVAILABILITY_STATUS.PROPOSED_ONLY),
    "All 16 proposed songs have availabilityStatus: proposed_only",
  );
  assert(
    proposed.every((s) => !StillCatalog.isTrackPlayable(s)),
    "isTrackPlayable() returns false for all 16 proposed songs",
  );

  const ambiguousTitles = proposed.filter((s) => s.ambiguous).map((s) => s.title);
  assert(ambiguousTitles.includes("Booty Man"), "Booty Man marked ambiguous");
  assert(ambiguousTitles.includes("Just the Way You Are"), "Just the Way You Are marked ambiguous");
  assert(ambiguousTitles.includes("Eternity"), "Eternity marked ambiguous");
  assert(ambiguousTitles.includes("Carry You Home"), "Carry You Home marked ambiguous");
  assert(ambiguousTitles.includes("Ordinary"), "Ordinary marked ambiguous");
}

// ── 4. Asset & Permission Verification (Phase 5) ──────────────────────────────
section("4. Asset and permission verification");

{
  const app = loadAppContext();
  const dieWithASmile = app.AUDIO_LIBRARY_TRACKS["shift/gentle"].find(
    (t) => t.identity === "die with a smile",
  );
  assert(
    dieWithASmile.availabilityStatus === StillCatalog.AVAILABILITY_STATUS.EMPTY_FILE,
    "0-byte Die With A Smile.mp3 marked empty_file",
  );
  assert(!StillCatalog.isTrackPlayable(dieWithASmile), "0-byte file excluded from isTrackPlayable()");

  const goldenHour = app.AUDIO_LIBRARY_TRACKS["primary/calm"].find(
    (t) => t.identity === "golden hour",
  );
  const assessment = StillCatalog.assessTrackAsset(goldenHour);
  assert(assessment.hasMetadata === true, "Golden Hour has metadata");
  assert(assessment.hasAudioFile === true, "Golden Hour has audio file");
  assert(assessment.devPlayable === true, "Golden Hour is devPlayable");
  assert(assessment.hasPlaybackPermission === false, "Local unverified commercial asset has hasPlaybackPermission: false");
  assert(assessment.productionPlayable === false, "Local unverified commercial asset is NOT productionPlayable");
}

// ── 5. Selection Integration, Style Availability & Repetition Prevention ──────
section("5. Selection integration (style, phase, mood, repetition, proposed exclusion)");

{
  const app = loadAppContext();
  const calmTracks = app.AUDIO_LIBRARY_TRACKS["primary/calm"];

  // Proposed songs mixed into a candidate list must be excluded by buildTrackPool
  const withProposed = calmTracks.concat(StillCatalog.PROPOSED_SONG_REGISTRY);
  const pool = app.buildTrackPool(withProposed, {});
  assert(
    !pool.some((t) => t.availabilityStatus === StillCatalog.AVAILABILITY_STATUS.PROPOSED_ONLY),
    "Proposed songs excluded from buildTrackPool()",
  );

  // Style filtering
  const jazzPool = app.buildTrackPool(calmTracks, { style: StillCatalog.STYLES.JAZZ_STANDARD });
  assert(
    jazzPool.length >= 3 && jazzPool.every((t) => t.styles.includes(StillCatalog.STYLES.JAZZ_STANDARD)),
    `Style filter selects jazz_standard tracks (${jazzPool.length} found)`,
  );

  // Unavailable style with strictStyle distinguishes from playback failure
  app.state.lastSelectionNote = null;
  const unavailableStylePool = app.buildTrackPool(calmTracks, {
    style: StillCatalog.STYLES.PHONK_DRIFT,
    strictStyle: true,
  });
  assert(unavailableStylePool.length === 0, "Strict unavailable style returns empty pool");
  assert(app.state.lastSelectionNote === "style_unavailable", "Records style_unavailable note (distinct from audioUnavailable)");

  // Phase & Mood suitability + repetition prevention still active
  const recentPool = app.buildTrackPool(calmTracks, {
    phase: "primary",
    mood: "Calm",
    useRecentHistory: true,
    recentTrackIds: ["what a wonderful world", "snooze"],
    avoidTrackIdentity: "golden hour",
  });
  assert(!recentPool.some((t) => t.identity === "golden hour"), "Direct prior track avoided");
  assert(!recentPool.some((t) => t.identity === "snooze"), "Recent track avoided");
  assert(recentPool.length >= 4, "Healthy candidate pool remains");

  // Three-phase session still works end-to-end
  app.state.mood = "Calm";
  app.state.reason = "Peaceful";
  app.state.duration = 10;
  app.startSession();
  assert(app.state.currentPhase === "primary", "Session starts in primary phase");
  app.applyPhase(1, false);
  assert(app.state.currentPhase === "shift", "Transitions to shift phase");
  app.applyPhase(2, false);
  assert(app.state.currentPhase === "return", "Transitions to return phase");
}

process.stdout.write(`\n${"─".repeat(60)}\n`);
process.stdout.write(`Results: ${passed} passed, ${failed} failed\n`);
if (failures.length > 0) {
  failures.forEach((f) => process.stdout.write(`  • ${f}\n`));
}
process.stdout.write(`Verdict: ${failed === 0 ? "PASS" : "FAIL"}\n`);
process.exit(failed === 0 ? 0 : 1);
