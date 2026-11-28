/**
 * STILL — Recovery Stage 1.1 Failure-Loop & Lifecycle Audit Tests
 *
 * Run with: node scripts/test_recovery_stage1_1.js
 *
 * Tests:
 *   1. Bounded retry when all tracks in a pool fail (no infinite loop)
 *   2. Duplicate error callbacks for the same playbackToken do not double-count or double-skip
 *   3. Stale playbackToken error callbacks are ignored
 *   4. Recovery when a new phase offers genuinely different non-failed tracks
 *   5. Natural track completion records COMPLETED without recording SKIPPED
 *   6. Ending an active session (resetSessionToHome) records STOPPED
 *   7. Storage write failure resilience (localStorage.setItem throws)
 */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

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

function createHarness(options = {}) {
  const store = {};
  let throwOnSetItem = Boolean(options.throwOnSetItem);

  const localStorage = {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
    setItem: (k, v) => {
      if (throwOnSetItem) throw new Error("QuotaExceededError");
      store[k] = String(v);
    },
    removeItem: (k) => {
      delete store[k];
    },
  };

  function makeEl(id = "") {
    const listeners = {};
    const el = {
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
      classList: {
        _set: new Set(),
        add(c) { this._set.add(c); },
        remove(c) { this._set.delete(c); },
        toggle(c, f) { if (f) this._set.add(c); else this._set.delete(c); },
        contains(c) { return this._set.has(c); },
      },
      attributes: {},
      setAttribute(k, v) { this.attributes[k] = String(v); },
      removeAttribute(k) { delete this.attributes[k]; if (k === "src") this.src = ""; },
      addEventListener(ev, fn) {
        listeners[ev] = listeners[ev] || [];
        listeners[ev].push(fn);
      },
      removeEventListener(ev, fn) {
        if (!listeners[ev]) return;
        listeners[ev] = listeners[ev].filter((f) => f !== fn);
      },
      dispatchEvent(ev) {
        const list = listeners[ev.type] || [];
        list.slice().forEach((fn) => fn(ev));
      },
      querySelectorAll: () => [],
      querySelector: () => null,
      closest: () => null,
      appendChild: () => {},
      load: () => {},
      pause: () => {},
      play: () => Promise.resolve(),
    };
    return el;
  }

  const elementsById = new Map();
  const getEl = (id) => {
    if (!elementsById.has(id)) elementsById.set(id, makeEl(id));
    return elementsById.get(id);
  };

  const musicPlayer = getEl("reset-music");
  const nowPlayingStrong = makeEl("now-playing-strong");

  const document = {
    getElementById: getEl,
    querySelectorAll: () => [],
    querySelector: (sel) => (sel === ".now-playing strong" ? nowPlayingStrong : makeEl(sel)),
    createElement: (tag) => makeEl(tag),
  };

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
    Event: class Event { constructor(type) { this.type = type; } },
    URLSearchParams: class URLSearchParams { has() { return false; } },
    window: { location: { search: "", protocol: "http:" } },
    navigator: {},
    localStorage,
    document,
    Audio: class Audio {
      constructor(src) {
        this.src = src || "";
        this.preload = "auto";
        this.volume = 0.45;
        this.currentTime = 0;
      }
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

  const catalogSource = fs.readFileSync(path.join(__dirname, "..", "js", "catalog.js"), "utf8");
  const appSource = fs.readFileSync(path.join(__dirname, "..", "js", "app.js"), "utf8");
  vm.createContext(sandbox);
  vm.runInContext(catalogSource, sandbox, { filename: "js/catalog.js" });
  vm.runInContext(
    appSource + "\n;this.__state = state; this.__MOOD_LIBRARY = MOOD_LIBRARY;",
    sandbox,
    { filename: "js/app.js" },
  );
  sandbox.state = sandbox.__state;
  sandbox.MOOD_LIBRARY = sandbox.__MOOD_LIBRARY;

  return {
    sandbox,
    musicPlayer,
    localStorage,
    store,
    setThrowOnSetItem: (v) => { throwOnSetItem = v; },
    getPlayingStatus: () => getEl("playing-status").textContent,
    getNowPlaying: () => nowPlayingStrong.textContent,
  };
}

// ── 1. Bounded retry when all tracks fail ─────────────────────────────────────
section("1. Bounded retry when all tracks fail");

{
  const { sandbox, musicPlayer, getPlayingStatus, getNowPlaying } = createHarness();
  const st = sandbox.state;

  let playAttempts = 0;
  musicPlayer.play = () => {
    playAttempts++;
    return Promise.reject(new Error("404 Not Found"));
  };

  st.mood = "Calm";
  st.reason = "Peaceful";
  st.duration = 10;
  sandbox.startSession();

  // Drain microtask queue for Promise.reject chains
  setImmediate(() => {
    setImmediate(() => {
      const uniqueCount = sandbox.getUniquePlayableCount(sandbox.MOOD_LIBRARY.Calm.tracks);
      assert(playAttempts === uniqueCount, `Play attempts bounded to unique pool size (${playAttempts} === ${uniqueCount})`);
      assert(st.audioUnavailable === true, "Engine entered terminal audioUnavailable state");
      assert(st.currentTrack === null, "currentTrack cleared in terminal fallback state");
      assert(getPlayingStatus() === "Audio unavailable", `Status shows 'Audio unavailable' (got '${getPlayingStatus()}')`);
      assert(getNowPlaying() === "Continuing in quiet mode", `Track label shows 'Continuing in quiet mode'`);
      assert(st.isRunning === true && st.sessionStatus === "active", "Session timer remains active in quiet mode");

      const history = sandbox.loadPlaybackHistory();
      assert(history.every((e) => e.event === "failed"), "Only FAILED events recorded");
      assert(sandbox.loadRecentTrackIds().length === 0, "Failed tracks did NOT enter recentTrackIds");

      // ── 2. Duplicate error callbacks ────────────────────────────────────────
      section("2. Duplicate error callbacks & stale tokens");
      {
        const h2 = createHarness();
        const st2 = h2.sandbox.state;
        let loadCount = 0;
        h2.musicPlayer.load = () => { loadCount++; };
        h2.musicPlayer.play = () => Promise.resolve();

        st2.mood = "Calm";
        st2.reason = "Peaceful";
        st2.duration = 10;
        h2.sandbox.startSession();

        const tokenBefore = st2.playbackToken;
        const loadsBefore = loadCount;

        // Fire error twice for the same playbackToken
        h2.sandbox.handleTrackFailure(tokenBefore);
        const loadsAfterFirst = loadCount;
        h2.sandbox.handleTrackFailure(tokenBefore); // stale token now because loadTrack incremented playbackToken
        assert(loadsAfterFirst === loadsBefore + 1, "First failure advances to next track");
        assert(loadCount === loadsAfterFirst, "Second error with stale token is ignored");

        // Also test calling handleTrackFailure twice with the SAME current token when pool is exhausted
        const h3 = createHarness();
        const st3 = h3.sandbox.state;
        h3.musicPlayer.play = () => Promise.resolve();
        st3.mood = "Calm";
        st3.reason = "Peaceful";
        st3.duration = 10;
        h3.sandbox.startSession();
        // Force failureHandledForToken to match current token
        st3.failureHandledForToken = st3.playbackToken;
        const countBefore = st3.trackFailureCount;
        h3.sandbox.handleTrackFailure(st3.playbackToken);
        assert(st3.trackFailureCount === countBefore, "Duplicate error for already-handled token is ignored");
      }

      // ── 3. Recovery on phase transition ─────────────────────────────────────
      section("3. Recovery when phase transitions to different candidates");
      {
        const h4 = createHarness();
        const st4 = h4.sandbox.state;
        let failMode = true;
        h4.musicPlayer.play = () => (failMode ? Promise.reject(new Error("fail")) : Promise.resolve());

        st4.mood = "Bored";
        st4.reason = "Something uplifting";
        st4.duration = 10;
        h4.sandbox.startSession();

        setImmediate(() => {
          assert(st4.audioUnavailable === true, "Primary phase entered audioUnavailable when all primary tracks failed");
          failMode = false;
          // Transition to shift phase (phase index 1 -> shift/groove)
          h4.sandbox.applyPhase(1, false);
          assert(st4.audioUnavailable === false, "Phase transition recovered from audioUnavailable");
          assert(st4.currentTrack !== null, "New phase loaded a playable track");
          assert(st4.currentPhase === "shift", "Phase is now shift");

          // ── 4. Natural end records COMPLETED only (not SKIPPED) ─────────────
          section("4. Natural end records COMPLETED without SKIPPED");
          {
            const h5 = createHarness();
            const st5 = h5.sandbox.state;
            h5.musicPlayer.play = () => Promise.resolve();
            st5.mood = "Calm";
            st5.reason = "Peaceful";
            st5.duration = 10;
            h5.sandbox.startSession();

            // Simulate track starting
            h5.musicPlayer.dispatchEvent(new h5.sandbox.Event("playing"));
            // Simulate natural end
            h5.musicPlayer.ended = true;
            h5.musicPlayer.dispatchEvent(new h5.sandbox.Event("ended"));

            const hist = h5.sandbox.loadPlaybackHistory();
            const events = hist.map((e) => e.event);
            assert(events.includes("started"), "STARTED recorded");
            assert(events.includes("completed"), "COMPLETED recorded");
            assert(!events.includes("skipped"), "SKIPPED NOT recorded on natural end");
          }

          // ── 5. Early stop (resetSessionToHome) records STOPPED ──────────────
          section("5. Early stop records STOPPED");
          {
            const h6 = createHarness();
            const st6 = h6.sandbox.state;
            h6.musicPlayer.play = () => Promise.resolve();
            st6.mood = "Calm";
            st6.reason = "Peaceful";
            st6.duration = 10;
            h6.sandbox.startSession();

            h6.musicPlayer.dispatchEvent(new h6.sandbox.Event("playing"));
            h6.sandbox.resetSessionToHome();

            const hist = h6.sandbox.loadPlaybackHistory();
            const events = hist.map((e) => e.event);
            assert(events.includes("started"), "STARTED recorded");
            assert(events.includes("stopped"), "STOPPED recorded when user ends active session");
          }

          // ── 6. Storage write failure resilience ─────────────────────────────
          section("6. Storage write failure resilience");
          {
            const h7 = createHarness({ throwOnSetItem: true });
            const st7 = h7.sandbox.state;
            h7.musicPlayer.play = () => Promise.resolve();
            st7.mood = "Calm";
            st7.reason = "Peaceful";
            st7.duration = 10;
            let threw = false;
            try {
              h7.sandbox.startSession();
              h7.musicPlayer.dispatchEvent(new h7.sandbox.Event("playing"));
              h7.musicPlayer.ended = true;
              h7.musicPlayer.dispatchEvent(new h7.sandbox.Event("ended"));
            } catch {
              threw = true;
            }
            assert(!threw, "Playback continues without throwing when localStorage.setItem fails");
            assert(st7.recentTrackIds.length >= 1, "In-memory recentTrackIds still updated");
          }

          process.stdout.write(`\n${"─".repeat(60)}\n`);
          process.stdout.write(`Results: ${passed} passed, ${failed} failed\n`);
          if (failures.length > 0) {
            failures.forEach((f) => process.stdout.write(`  • ${f}\n`));
          }
          process.stdout.write(`Verdict: ${failed === 0 ? "PASS" : "FAIL"}\n`);
          process.exit(failed === 0 ? 0 : 1);
        });
      }
    });
  });
}
