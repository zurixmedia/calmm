/**
 * STILL — Stage 2.1 Test Suite: Catalog Repair, Song Identification & Readiness
 *
 * Run with: node scripts/test_stage_2_1.js
 */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const StillCatalog = require("../js/catalog.js");

const ROOT = path.join(__dirname, "..");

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
  const catalogSrc = fs.readFileSync(path.join(ROOT, "js", "catalog.js"), "utf8");
  const appSrc = fs.readFileSync(path.join(ROOT, "js", "app.js"), "utf8");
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

// ── 1. Corrected Requested Song Registry ──────────────────────────────────────
section("1. Corrected requested song registry (16 entries)");

{
  const reg = StillCatalog.PROPOSED_SONG_REGISTRY;
  assert(reg.length === 16, `16 entries present (got ${reg.length})`);

  const byTitle = new Map(reg.map((r) => [r.title, r]));
  assert(byTitle.get("Bootyman")?.artist === "Craig David", "Bootyman -> Craig David");
  assert(byTitle.get("Another Love")?.artist === "Tom Odell", "Another Love -> Tom Odell");
  assert(byTitle.get("Ordinary")?.artist === "Alex Warren", "Ordinary -> Alex Warren");
  assert(byTitle.get("Eternity")?.artist === "Alex Warren", "Eternity -> Alex Warren");
  assert(byTitle.get("Carry You Home")?.artist === "Alex Warren", "Carry You Home -> Alex Warren");
  assert(byTitle.get("Photograph")?.artist === "Ed Sheeran", "Photograph -> Ed Sheeran");
  assert(byTitle.get("La Da Dee")?.artist === "Cody Simpson", "La Da Dee -> Cody Simpson");
  assert(
    byTitle.get("Just the Way You Are")?.ambiguous === true &&
      byTitle.get("Just the Way You Are")?.artist === "unknown",
    "Just the Way You Are remains ambiguous / unconfirmed",
  );
  assert(reg.every((r) => r.playable === false && !StillCatalog.isTrackPlayable(r)), "All 16 proposed songs excluded from playback");
}

// ── 2. Repaired Asset References & Disk Integrity ─────────────────────────────
section("2. Repaired asset references & catalog integrity");

{
  const app = loadAppContext();
  const libs = app.AUDIO_LIBRARY_TRACKS;

  let totalEntries = 0;
  let missingOnDisk = 0;
  let zeroByteOnDisk = 0;
  let validOnDisk = 0;
  const playableUnique = new Set();

  for (const tracks of Object.values(libs)) {
    for (const t of tracks) {
      totalEntries++;
      const fullPath = path.join(ROOT, t.src);
      if (!fs.existsSync(fullPath)) {
        missingOnDisk++;
      } else {
        const size = fs.statSync(fullPath).size;
        if (size === 0) {
          zeroByteOnDisk++;
        } else {
          validOnDisk++;
          if (StillCatalog.isTrackPlayable(t)) {
            playableUnique.add(t.identity);
          }
        }
      }
    }
  }

  assert(totalEntries === 122, `Total catalog entries: ${totalEntries}`);
  assert(missingOnDisk === 0, `0 missing file paths on disk (got ${missingOnDisk})`);
  assert(zeroByteOnDisk === 1, `Exactly 1 zero-byte file (Die With A Smile.mp3) (got ${zeroByteOnDisk})`);
  assert(validOnDisk === 121, `121 valid non-zero audio references on disk (got ${validOnDisk})`);
  assert(playableUnique.size >= 67, `Playable unique identities >= 67 (got ${playableUnique.size})`);

  // Verify the 3 repaired tracks specifically
  const lovely = libs["shift/gentle"].find((t) => t.identity === "lovely");
  assert(lovely && lovely.artist === "Billie Eilish & Khalid" && StillCatalog.isTrackPlayable(lovely), "shift/gentle Lovely.mp3 repaired and playable");

  const delirio = libs["return/energetic"].find((t) => t.identity === "montagem delirio");
  assert(delirio && delirio.src.includes("MONTAGEM DELÍRIO.mp3") && StillCatalog.isTrackPlayable(delirio), "MONTAGEM DELÍRIO.mp3 accented path repaired and playable");

  const diabolica = libs["return/energetic"].find((t) => t.identity === "mtg diabolica");
  assert(diabolica && diabolica.src.includes("MTG DIABÓLICA.mp3") && StillCatalog.isTrackPlayable(diabolica), "MTG DIABÓLICA.mp3 accented path repaired and playable");

  const dieWithASmile = libs["shift/gentle"].find((t) => t.identity === "die with a smile");
  assert(
    dieWithASmile &&
      dieWithASmile.availabilityStatus === StillCatalog.AVAILABILITY_STATUS.EMPTY_FILE &&
      !StillCatalog.isTrackPlayable(dieWithASmile),
    "0-byte Die With A Smile.mp3 remains excluded",
  );
}

// ── 3. Distinct Condition Diagnostics (Phase 6) ───────────────────────────────
section("3. Distinct condition codes");

{
  const app = loadAppContext();
  const C = StillCatalog.CONDITION_CODES;

  assert(StillCatalog.diagnoseTrackCondition(null) === C.NO_SUITABLE_TRACK, "null track -> no_suitable_track");

  const emptyTrack = app.AUDIO_LIBRARY_TRACKS["shift/gentle"].find((t) => t.identity === "die with a smile");
  assert(StillCatalog.diagnoseTrackCondition(emptyTrack) === C.ASSET_MISSING, "0-byte track -> asset_missing");

  const proposedTrack = StillCatalog.PROPOSED_SONG_REGISTRY[0];
  assert(StillCatalog.diagnoseTrackCondition(proposedTrack) === C.PERMISSION_UNAVAILABLE, "proposed track -> permission_unavailable");

  const unverifiedLocal = app.AUDIO_LIBRARY_TRACKS["primary/Frustrated"].find((t) => t.identity === "give a little love");
  assert(StillCatalog.diagnoseTrackCondition(unverifiedLocal) === C.METADATA_MISSING, "unverified artist -> metadata_missing");
  assert(
    StillCatalog.diagnoseTrackCondition(unverifiedLocal, { requireProductionPermission: true }) === C.PERMISSION_UNAVAILABLE,
    "unlicensed local track in production mode -> permission_unavailable",
  );

  const verifiedLocal = app.AUDIO_LIBRARY_TRACKS["primary/calm"].find((t) => t.identity === "golden hour");
  assert(StillCatalog.diagnoseTrackCondition(verifiedLocal) === C.OK, "verified local track in dev mode -> ok");
  assert(
    StillCatalog.diagnoseTrackCondition(verifiedLocal, { playbackFailed: true }) === C.PLAYBACK_FAILED,
    "playback failure -> playback_failed",
  );
}

// ── 4. Style, Phase, Mood & Repetition Compatibility ──────────────────────────
section("4. Selection engine integration & repetition prevention");

{
  const app = loadAppContext();
  const shiftGentle = app.AUDIO_LIBRARY_TRACKS["shift/gentle"];
  const pool = app.buildTrackPool(shiftGentle, {
    phase: "shift",
    mood: "Calm",
    useRecentHistory: true,
    recentTrackIds: ["ordinary"],
  });
  assert(pool.length >= 4, `shift/gentle pool stays healthy (${pool.length} tracks)`);
  assert(!pool.some((t) => t.identity === "die with a smile"), "0-byte track excluded from pool");
  assert(!pool.some((t) => t.identity === "ordinary"), "Recent track avoided");
  assert(pool.some((t) => t.identity === "lovely"), "Repaired Lovely.mp3 included in shift/gentle pool");
}

process.stdout.write(`\n${"─".repeat(60)}\n`);
process.stdout.write(`Results: ${passed} passed, ${failed} failed\n`);
if (failures.length > 0) {
  failures.forEach((f) => process.stdout.write(`  • ${f}\n`));
}
process.stdout.write(`Verdict: ${failed === 0 ? "PASS" : "FAIL"}\n`);
process.exit(failed === 0 ? 0 : 1);
