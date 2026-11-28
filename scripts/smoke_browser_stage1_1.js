/**
 * STILL — Recovery Stage 1.1 Real Browser Audio Smoke Test
 *
 * Serves the workspace over HTTP, launches headless Google Chrome with CDP
 * and --autoplay-policy=no-user-gesture-required, and exercises:
 *   1. Real track start -> STARTED event
 *   2. Pause and resume -> NO duplicate STARTED event
 *   3. Natural ended event -> COMPLETED event (and NO SKIPPED)
 *   4. Skip mid-track -> SKIPPED event
 *   5. End active session -> STOPPED event
 *   6. Failed track (404 src) -> FAILED event, NOT in recentTrackIds
 *   7. Page reload -> recentTrackIds & playback history preserved
 *   8. Phase transition (Primary -> Shift -> Return) -> avoids recent tracks
 *
 * Run with: node scripts/smoke_browser_stage1_1.js
 */

"use strict";

const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = path.join(__dirname, "..");
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".mp3": "audio/mpeg",
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
      const safeRel = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "");
      const filePath = path.join(ROOT, safeRel);
      if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      const stat = fs.statSync(filePath);
      const range = req.headers.range;
      if (range && ext === ".mp3") {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
        res.writeHead(206, {
          "Content-Range": `bytes ${start}-${end}/${stat.size}`,
          "Accept-Ranges": "bytes",
          "Content-Length": end - start + 1,
          "Content-Type": MIME[ext] || "application/octet-stream",
        });
        fs.createReadStream(filePath, { start, end }).pipe(res);
      } else {
        res.writeHead(200, {
          "Content-Length": stat.size,
          "Content-Type": MIME[ext] || "application/octet-stream",
        });
        fs.createReadStream(filePath).pipe(res);
      }
    });
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener("open", res);
      this.ws.addEventListener("error", rej);
    });
    this.ws.addEventListener("message", (msg) => {
      const data = JSON.parse(msg.data);
      if (data.id && this.pending.has(data.id)) {
        const { res, rej } = this.pending.get(data.id);
        this.pending.delete(data.id);
        if (data.error) rej(new Error(data.error.message));
        else res(data.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const r = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (r.exceptionDetails) {
      throw new Error(r.exceptionDetails.text || JSON.stringify(r.exceptionDetails));
    }
    return r.result ? r.result.value : undefined;
  }
  close() {
    this.ws.close();
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let passed = 0;
let failed = 0;
function assert(cond, label) {
  if (cond) {
    console.log(`  ✓ ${label}`);
    passed++;
  } else {
    console.log(`  ✗ ${label}`);
    failed++;
  }
}

async function main() {
  const { server, port } = await startStaticServer();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "still-smoke-"));

  const chrome = spawn(CHROME_PATH, [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--autoplay-policy=no-user-gesture-required",
    "--remote-debugging-port=0",
    `--user-data-dir=${userDataDir}`,
    `http://127.0.0.1:${port}/`,
  ], { stdio: ["ignore", "pipe", "pipe"] });

  let wsUrl = null;
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("Chrome DevTools timeout")), 15000);
    chrome.stderr.on("data", (chunk) => {
      const m = chunk.toString().match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) {
        clearTimeout(timeout);
        wsUrl = m[1];
        resolve();
      }
    });
  });

  // Get page target WebSocket
  const targets = await (await fetch(wsUrl.replace("ws://", "http://").replace(/\/devtools\/browser\/.*/, "/json/list"))).json();
  const pageTarget = targets.find((t) => t.type === "page");
  const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);

  try {
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    for (let i = 0; i < 40; i++) {
      await sleep(200);
      try {
        const ready = await cdp.eval(`document.readyState === "complete" && typeof loadRecentTrackIds === "function"`);
        if (ready) break;
      } catch {}
    }

    console.log("\n── Browser Smoke Test (Headless Chrome + Real Audio)");

    // Clear storage before starting
    await cdp.eval(`localStorage.clear(); true;`);

    // 1. Navigate UI to start a Calm / Peaceful / 10 min session
    await cdp.eval(`
      document.getElementById("start-button").click();
      document.getElementById("mood-calm").click();
    `);
    await sleep(150);
    await cdp.eval(`
      document.querySelector(".reason-card").click();
      document.querySelector('.duration-card[data-duration="10"]').click();
      document.getElementById("begin-reset-button").click();
    `);

    // Wait for real MP3 audio to begin playing
    let startedOk = false;
    for (let i = 0; i < 30; i++) {
      await sleep(250);
      const st = await cdp.eval(`({
        started: state.currentTrackStarted,
        paused: document.getElementById("reset-music").paused,
        title: state.currentTrack ? state.currentTrack.title : null,
        hist: loadPlaybackHistory()
      })`);
      if (st.started && !st.paused && st.hist.some((e) => e.event === "started")) {
        startedOk = true;
        break;
      }
    }
    assert(startedOk, "1. Real audio track started and recorded STARTED event");

    // 2. Pause and resume -> must NOT record another STARTED event
    const startedCountBefore = await cdp.eval(`loadPlaybackHistory().filter(e => e.event === "started").length`);
    await cdp.eval(`document.getElementById("pause-button").click();`);
    await sleep(250);
    await cdp.eval(`document.getElementById("pause-button").click();`);
    await sleep(400);
    const startedCountAfter = await cdp.eval(`loadPlaybackHistory().filter(e => e.event === "started").length`);
    assert(startedCountAfter === startedCountBefore, `2. Pause & resume did not duplicate STARTED (${startedCountBefore} -> ${startedCountAfter})`);

    // 3. Natural ended event -> records COMPLETED and NOT SKIPPED
    const track1Title = await cdp.eval(`state.currentTrack.title`);
    await cdp.eval(`
      const p = document.getElementById("reset-music");
      Object.defineProperty(p, "ended", { value: true, configurable: true });
      p.dispatchEvent(new Event("ended"));
      true;
    `);
    await sleep(800);
    const afterEnd = await cdp.eval(`({
      hist: loadPlaybackHistory(),
      title2: state.currentTrack ? state.currentTrack.title : null
    })`);
    assert(afterEnd.hist.some((e) => e.event === "completed"), "3. Natural track completion recorded COMPLETED");
    assert(!afterEnd.hist.some((e) => e.event === "skipped"), "3b. Natural completion did NOT record SKIPPED");
    assert(afterEnd.title2 && afterEnd.title2 !== track1Title, `3c. Next track selected (${track1Title} -> ${afterEnd.title2})`);

    // 4. Skip playing track -> records SKIPPED
    // Ensure track 2 has started playing first
    for (let i = 0; i < 20; i++) {
      if (await cdp.eval(`state.currentTrackStarted`)) break;
      await sleep(200);
    }
    await cdp.eval(`playNextTrackFromQueue({ useRecentHistory: true, libraryKey: getCurrentPhaseLibraryKey() });`);
    await sleep(800);
    const afterSkip = await cdp.eval(`loadPlaybackHistory().some(e => e.event === "skipped")`);
    assert(afterSkip, "4. Advancing mid-track recorded SKIPPED");

    // 5. End active session -> records STOPPED
    for (let i = 0; i < 20; i++) {
      if (await cdp.eval(`state.currentTrackStarted`)) break;
      await sleep(200);
    }
    await cdp.eval(`document.getElementById("end-reset-button").click();`);
    await sleep(200);
    const afterStop = await cdp.eval(`loadPlaybackHistory().some(e => e.event === "stopped")`);
    assert(afterStop, "5. Ending active session recorded STOPPED");

    // 6. Failed track -> records FAILED and NOT in recentTrackIds
    await cdp.eval(`
      state.mood = "Calm"; state.reason = "Peaceful"; state.duration = 10;
      startSession();
      const broken = { layer: "primary", folder: "calm", src: "assets/audio/primary/calm/DOES_NOT_EXIST_404.mp3", title: "Broken404", identity: "broken404", playable: true };
      loadTrack(broken, "primary/calm", 0);
      playCurrentTrack();
    `);
    await sleep(800);
    const afterFail = await cdp.eval(`({
      hasFailed: loadPlaybackHistory().some(e => e.id === "broken404" && e.event === "failed"),
      inRecent: loadRecentTrackIds().includes("broken404")
    })`);
    assert(afterFail.hasFailed, "6. Failed 404 track recorded FAILED event");
    assert(!afterFail.inRecent, "6b. Failed 404 track NOT in recentTrackIds");

    // 7. Page reload preserves recentTrackIds and playback history
    const recentBeforeReload = await cdp.eval(`loadRecentTrackIds()`);
    const histCountBeforeReload = await cdp.eval(`loadPlaybackHistory().length`);
    await cdp.send("Page.reload");
    for (let i = 0; i < 30; i++) {
      await sleep(250);
      try {
        const ready = await cdp.eval(`document.readyState === "complete" && typeof loadRecentTrackIds === "function"`);
        if (ready) break;
      } catch {}
    }
    const recentAfterReload = await cdp.eval(`loadRecentTrackIds()`);
    const histCountAfterReload = await cdp.eval(`loadPlaybackHistory().length`);
    assert(
      JSON.stringify(recentBeforeReload) === JSON.stringify(recentAfterReload) && recentAfterReload.length > 0,
      `7. Reload preserved recentTrackIds (${recentAfterReload.length} items)`
    );
    assert(
      histCountAfterReload === histCountBeforeReload && histCountAfterReload > 0,
      `7b. Reload preserved playback history (${histCountAfterReload} events)`
    );

    // 8. Phase transition (Primary -> Shift -> Return) avoids recently played tracks
    const phaseCheck = await cdp.eval(`
      (() => {
        localStorage.clear();
        state.mood = "Calm"; state.reason = "Peaceful"; state.duration = 10;
        startSession();
        // Pretend "ordinary" was played in primary
        updateRecentTrackIds("ordinary");
        // Transition to shift (shift/gentle contains Ordinary.mp3)
        applyPhase(1, false);
        const shiftQueueOk = prepareShuffleQueue({ libraryKey: getCurrentPhaseLibraryKey(), useRecentHistory: true });
        const shiftHasOrdinary = state.shuffleQueue.some(t => getTrackIdentifier(t) === "ordinary");
        // Transition to return (return/groove)
        applyPhase(2, false);
        updateRecentTrackIds("espresso");
        const returnQueueOk = prepareShuffleQueue({ libraryKey: getCurrentPhaseLibraryKey(), useRecentHistory: true });
        const returnHasEspresso = state.shuffleQueue.some(t => getTrackIdentifier(t) === "espresso");
        return { shiftQueueOk, shiftHasOrdinary, returnQueueOk, returnHasEspresso };
      })()
    `);
    assert(
      phaseCheck.shiftQueueOk && !phaseCheck.shiftHasOrdinary && phaseCheck.returnQueueOk && !phaseCheck.returnHasEspresso,
      "8. Primary -> Shift -> Return avoids recently played tracks when alternatives exist"
    );

    console.log(`\n────────────────────────────────────────────────────────────`);
    console.log(`Browser Smoke Results: ${passed} passed, ${failed} failed`);
    console.log(`Verdict: ${failed === 0 ? "PASS" : "FAIL"}`);
    process.exitCode = failed === 0 ? 0 : 1;
  } finally {
    try { cdp.close(); } catch {}
    try { chrome.kill("SIGKILL"); } catch {}
    try { server.close(); } catch {}
    await sleep(300);
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error("Smoke test error:", err);
  process.exit(1);
});
