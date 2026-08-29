/* ========================================
   STILL V1
======================================== */

const TRACKS = [
  { src: "assets/audio/a million dreams.mp3", title: "A Million Dreams" },
  { src: "assets/audio/sleep-music.mp3", title: "Sleep Music" },
  { src: "assets/audio/spring-flowers.mp3", title: "Spring Flowers" },
  { src: "assets/audio/the greatest show.mp3", title: "The Greatest Show" },
];

const DEFAULT_MUSIC_VOLUME = 0.45;
const FADE_OUT_DURATION = 1800;

/* ========================================
   STATE
======================================== */

const state = {
  duration: 20,
  remainingSeconds: 20 * 60,
  timer: null,
  isRunning: false,
  isPaused: false,
  sessionId: 0,
  currentTrackIndex: 0,
  currentTrackTitle: "",
  trackFailureCount: 0,
  wakeContext: null,
  wakeOscillator: null,
  wakeGain: null,
  fadeFrame: null,
};

/* ========================================
   ELEMENTS
======================================== */

const screens = {
  home: document.getElementById("home-screen"),
  setup: document.getElementById("setup-screen"),
  active: document.getElementById("active-screen"),
  complete: document.getElementById("complete-screen"),
};

const currentTime = document.getElementById("current-time");
const startButton = document.getElementById("start-button");
const durationButtons = document.querySelectorAll(".duration-button");
const setupDurationButtons = document.querySelectorAll(".setup-duration");
const selectedDuration = document.getElementById("selected-duration");
const setupBackButton = document.getElementById("setup-back-button");
const beginResetButton = document.getElementById("begin-reset-button");
const timerDisplay = document.getElementById("timer-display");
const progressCircle = document.getElementById("progress-circle");
const completeDuration = document.getElementById("complete-duration");
const pauseButton = document.getElementById("pause-button");
const endResetButton = document.getElementById("end-reset-button");
const doneButton = document.getElementById("done-button");
const playingStatus = document.getElementById("playing-status");
const nowPlayingTrack = document.querySelector(".now-playing strong");
const musicPlayer = document.getElementById("reset-music");

musicPlayer.preload = "auto";
musicPlayer.volume = DEFAULT_MUSIC_VOLUME;

/* ========================================
   SCREEN NAVIGATION
======================================== */

function showScreen(screen) {
  Object.values(screens).forEach((item) => {
    item.classList.remove("active");
  });

  screen.classList.add("active");
}

/* ========================================
   CLOCK
======================================== */

function updateClock() {
  const now = new Date();

  currentTime.textContent = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

updateClock();
setInterval(updateClock, 1000);

/* ========================================
   HELPERS
======================================== */

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(state.remainingSeconds);
}

function setPlayingStatus(text) {
  playingStatus.textContent = text;
}

function updateNowPlaying(title) {
  state.currentTrackTitle = title;
  nowPlayingTrack.textContent = title || "";
}

function updatePauseButton(isPaused) {
  pauseButton.textContent = isPaused ? "▶" : "Ⅱ";
}

function updateDurationButtons() {
  durationButtons.forEach((button) => {
    const duration = Number(button.dataset.duration);
    button.classList.toggle("selected", duration === state.duration);
  });

  setupDurationButtons.forEach((button) => {
    const duration = Number(button.dataset.duration);
    button.classList.toggle("selected", duration === state.duration);
  });
}

function updateProgress() {
  const totalSeconds = state.duration * 60;
  const circumference = 2 * Math.PI * 108;
  const progress = totalSeconds > 0 ? state.remainingSeconds / totalSeconds : 0;
  const offset = circumference * (1 - progress);

  progressCircle.style.strokeDasharray = circumference;
  progressCircle.style.strokeDashoffset = offset;
}

function stopTimerLoop() {
  clearInterval(state.timer);
  state.timer = null;
}

function startTimerLoop(sessionId) {
  stopTimerLoop();

  state.timer = setInterval(() => {
    if (
      sessionId !== state.sessionId ||
      !state.isRunning ||
      state.isPaused
    ) {
      return;
    }

    state.remainingSeconds = Math.max(0, state.remainingSeconds - 1);
    updateTimerDisplay();
    updateProgress();

    if (state.remainingSeconds === 0) {
      finishReset(sessionId);
    }
  }, 1000);
}

function setDuration(minutes) {
  state.duration = minutes;
  state.remainingSeconds = minutes * 60;

  selectedDuration.textContent = formatTime(state.remainingSeconds);

  updateDurationButtons();
  updateTimerDisplay();
  updateProgress();
}

function pickRandomTrackIndex(excludedIndex = null) {
  const candidates = TRACKS.map((_, index) => index).filter(
    (index) => index !== excludedIndex,
  );

  const pool =
    candidates.length > 0 ? candidates : TRACKS.map((_, index) => index);

  return pool[Math.floor(Math.random() * pool.length)];
}

function loadTrack(index) {
  const track = TRACKS[index];

  state.currentTrackIndex = index;
  state.trackFailureCount = 0;

  musicPlayer.src = track.src;
  musicPlayer.load();
  musicPlayer.volume = DEFAULT_MUSIC_VOLUME;
  updateNowPlaying(track.title);
}

function playCurrentTrack() {
  const playPromise = musicPlayer.play();

  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      // Load or playback failures are handled by the audio error event.
    });
  }
}

function playTrack(index) {
  loadTrack(index);
  playCurrentTrack();
}

function playRandomTrack(excludedIndex = null) {
  const nextIndex = pickRandomTrackIndex(excludedIndex);
  playTrack(nextIndex);
}

function stopMusic(clearSource = true) {
  cancelAnimationFrame(state.fadeFrame);
  state.fadeFrame = null;

  musicPlayer.pause();
  musicPlayer.volume = DEFAULT_MUSIC_VOLUME;

  if (clearSource) {
    musicPlayer.removeAttribute("src");
    musicPlayer.load();
  }

  state.currentTrackIndex = -1;
  state.currentTrackTitle = "";
  state.trackFailureCount = 0;
  updateNowPlaying("");
}

function handleTrackFailure(excludedIndex) {
  if (!state.isRunning || state.isPaused) {
    return;
  }

  state.trackFailureCount += 1;

  if (state.trackFailureCount >= TRACKS.length) {
    stopMusic(true);
    return;
  }

  playRandomTrack(excludedIndex);
}

function stopWakeChime() {
  if (state.wakeOscillator) {
    try {
      state.wakeOscillator.onended = null;
      state.wakeOscillator.stop();
    } catch {
      // Ignore oscillator shutdown errors.
    }

    try {
      state.wakeOscillator.disconnect();
    } catch {
      // Ignore disconnect issues.
    }

    state.wakeOscillator = null;
  }

  if (state.wakeGain) {
    try {
      state.wakeGain.disconnect();
    } catch {
      // Ignore disconnect issues.
    }

    state.wakeGain = null;
  }

  if (state.wakeContext) {
    const context = state.wakeContext;
    state.wakeContext = null;
    context.close().catch(() => {
      // Ignore close failures.
    });
  }
}

function ensureWakeContext() {
  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextCtor) {
    return null;
  }

  if (state.wakeContext && state.wakeContext.state !== "closed") {
    return state.wakeContext;
  }

  state.wakeContext = new AudioContextCtor();
  return state.wakeContext;
}

function playWakeChime(sessionId) {
  return new Promise((resolve) => {
    if (sessionId !== state.sessionId) {
      resolve();
      return;
    }

    const context = ensureWakeContext();

    if (!context) {
      resolve();
      return;
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    state.wakeOscillator = oscillator;
    state.wakeGain = gain;

    oscillator.type = "sine";
    oscillator.connect(gain);
    gain.connect(context.destination);

    const startTime = context.currentTime + 0.05;
    const endTime = startTime + 1.1;

    oscillator.frequency.setValueAtTime(523.25, startTime);
    oscillator.frequency.setValueAtTime(659.25, startTime + 0.36);
    oscillator.frequency.setValueAtTime(783.99, startTime + 0.72);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.05, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, endTime);

    oscillator.onended = () => {
      stopWakeChime();
      resolve();
    };

    context
      .resume()
      .catch(() => {
        // If the browser refuses to resume, we still try to play.
      })
      .finally(() => {
        if (sessionId !== state.sessionId) {
          stopWakeChime();
          resolve();
          return;
        }

        try {
          oscillator.start(startTime);
          oscillator.stop(endTime);
        } catch {
          stopWakeChime();
          resolve();
        }
      });
  });
}

function resetSessionToHome() {
  stopTimerLoop();

  state.isRunning = false;
  state.isPaused = false;

  stopWakeChime();
  stopMusic(true);
  updatePauseButton(false);
  setPlayingStatus("Playing");

  setDuration(state.duration);
  showScreen(screens.home);
}

/* ========================================
   AUDIO EVENTS
======================================== */

musicPlayer.addEventListener("ended", () => {
  if (!state.isRunning || state.isPaused) {
    return;
  }

  playRandomTrack(state.currentTrackIndex);
});

musicPlayer.addEventListener("error", () => {
  if (!state.isRunning || state.isPaused) {
    return;
  }

  handleTrackFailure(state.currentTrackIndex);
});

musicPlayer.addEventListener("playing", () => {
  if (!state.isRunning || state.isPaused) {
    return;
  }

  state.trackFailureCount = 0;
  setPlayingStatus("Playing");
});

/* ========================================
   TIMER LOOP
======================================== */

async function finishReset(sessionId) {
  if (sessionId !== state.sessionId) {
    return;
  }

  stopTimerLoop();

  state.isRunning = false;
  state.isPaused = false;

  updatePauseButton(false);
  setPlayingStatus("Playing");

  await fadeMusicOut(sessionId);

  if (sessionId !== state.sessionId) {
    return;
  }

  await playWakeChime(sessionId);

  if (sessionId !== state.sessionId) {
    return;
  }

  completeDuration.textContent = `${state.duration} MINUTES`;
  showScreen(screens.complete);
}

function fadeMusicOut(sessionId) {
  return new Promise((resolve) => {
    if (sessionId !== state.sessionId) {
      resolve();
      return;
    }

    if (musicPlayer.paused) {
      stopMusic(true);
      resolve();
      return;
    }

    const startVolume = musicPlayer.volume;
    const startTime = performance.now();

    const step = (now) => {
      if (sessionId !== state.sessionId) {
        resolve();
        return;
      }

      const progress = Math.min((now - startTime) / FADE_OUT_DURATION, 1);
      musicPlayer.volume = Math.max(0, startVolume * (1 - progress));

      if (progress < 1) {
        state.fadeFrame = requestAnimationFrame(step);
        return;
      }

      stopMusic(true);
      resolve();
    };

    state.fadeFrame = requestAnimationFrame(step);
  });
}

/* ========================================
   USER ACTIONS
======================================== */

durationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const duration = Number(button.dataset.duration);
    setDuration(duration);
    showScreen(screens.setup);
  });
});

setupDurationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const duration = Number(button.dataset.duration);
    setDuration(duration);
  });
});

startButton.addEventListener("click", () => {
  showScreen(screens.setup);
});

setupBackButton.addEventListener("click", () => {
  showScreen(screens.home);
});

beginResetButton.addEventListener("click", () => {
  if (state.isRunning) {
    return;
  }

  stopWakeChime();
  cancelAnimationFrame(state.fadeFrame);
  state.fadeFrame = null;

  state.sessionId += 1;
  state.isRunning = true;
  state.isPaused = false;
  state.trackFailureCount = 0;
  state.remainingSeconds = state.duration * 60;

  updateTimerDisplay();
  updateProgress();
  updatePauseButton(false);
  setPlayingStatus("Playing");

  showScreen(screens.active);

  playRandomTrack();

  if (state.wakeContext && state.wakeContext.state === "suspended") {
    state.wakeContext.resume().catch(() => {
      // The chime still has a later fallback if the resume call fails now.
    });
  } else {
    ensureWakeContext();
    if (state.wakeContext) {
      state.wakeContext.resume().catch(() => {
        // The chime will still attempt to play when the timer completes.
      });
    }
  }

  const sessionId = state.sessionId;

  startTimerLoop(sessionId);
});

pauseButton.addEventListener("click", () => {
  if (!state.isRunning) {
    return;
  }

  if (state.isPaused) {
    state.isPaused = false;
    updatePauseButton(false);
    setPlayingStatus("Playing");
    playCurrentTrack();

    const sessionId = state.sessionId;

    startTimerLoop(sessionId);
    return;
  }

  stopTimerLoop();

  state.isPaused = true;
  updatePauseButton(true);
  setPlayingStatus("Paused");
  musicPlayer.pause();
});

endResetButton.addEventListener("click", () => {
  state.sessionId += 1;
  resetSessionToHome();
});

doneButton.addEventListener("click", () => {
  state.sessionId += 1;
  resetSessionToHome();
});

/* ========================================
   INITIAL STATE
======================================== */

setDuration(state.duration);
updatePauseButton(false);
setPlayingStatus("Playing");
