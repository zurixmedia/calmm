/* ========================================
   STILL
======================================== */

function track(folder, file, title) {
  return {
    src: `assets/audio/${folder}/${file}`,
    title,
  };
}

const MOOD_LIBRARY = {
  Calm: {
    folder: "calm",
    resetName: "A quiet reset",
    resetDescription: "Soft music to keep the calm feeling around.",
    footer: "Ready when you are.",
    tracks: [
      track("calm", "What A Wonderful World.mp3", "What A Wonderful World"),
      track("calm", "Rock With You.mp3", "Rock With You"),
      track("calm", "La vie en rose.mp3", "La vie en rose"),
      track("calm", "L-O-V-E.mp3", "L-O-V-E"),
      track("calm", "Human Nature.mp3", "Human Nature"),
      track("calm", "Fly Me To The Moon.mp3", "Fly Me To The Moon"),
    ],
  },
  Stressed: {
    folder: "stressed",
    resetName: "A softer pace",
    resetDescription: "Gentle music for a quieter moment.",
    footer: "One step at a time.",
    tracks: [
      track("stressed", "Yellow.mp3", "Yellow"),
      track("stressed", "What A Wonderful World.mp3", "What A Wonderful World"),
      track("stressed", "The Scientist.mp3", "The Scientist"),
      track("stressed", "i want it that way.mp3", "I Want It That Way"),
      track("stressed", "Human Nature.mp3", "Human Nature"),
      track("stressed", "Fly Me To The Moon.mp3", "Fly Me To The Moon"),
    ],
  },
  Low: {
    folder: "Low",
    resetName: "Something gentle",
    resetDescription: "A softer mix for a slower moment.",
    footer: "Keep it simple.",
    tracks: [
      track("Low", "You Are Not Alone.mp3", "You Are Not Alone"),
      track("Low", "What A Wonderful World.mp3", "What A Wonderful World"),
      track("Low", "the scientist.mp3", "The Scientist"),
      track("Low", "i want it that way.mp3", "I Want It That Way"),
      track("Low", "give a little love.mp3", "Give a Little Love"),
      track("Low", "Fix You.mp3", "Fix You"),
    ],
  },
  Frustrated: {
    folder: "Frustrated",
    resetName: "A little space",
    resetDescription: "Music with a steadier rhythm for a pause.",
    footer: "Take the next moment as it comes.",
    tracks: [
      track("Frustrated", "You Rock My World.mp3", "You Rock My World"),
      track("Frustrated", "Viva La Vida.mp3", "Viva La Vida"),
      track("Frustrated", "the scientist.mp3", "The Scientist"),
      track("Frustrated", "Shape Of My Heart.mp3", "Shape Of My Heart"),
      track("Frustrated", "Human Nature.mp3", "Human Nature"),
      track("Frustrated", "give a little love.mp3", "Give a Little Love"),
    ],
  },
  Tired: {
    folder: "Tired",
    resetName: "A slower reset",
    resetDescription: "Easygoing tracks for a low-energy moment.",
    footer: "No rush.",
    tracks: [
      track("Tired", "Yellow.mp3", "Yellow"),
      track("Tired", "What A Wonderful World.mp3", "What A Wonderful World"),
      track("Tired", "The Scientist.mp3", "The Scientist"),
      track("Tired", "Something Just Like This.mp3", "Something Just Like This"),
      track("Tired", "Fly Me To The Moon.mp3", "Fly Me To The Moon"),
      track("Tired", "a million dreams.mp3", "A Million Dreams"),
    ],
  },
  Bored: {
    folder: "Bored",
    resetName: "Something fresh",
    resetDescription: "Music with a little more movement and lift.",
    footer: "A small change of pace.",
    tracks: [
      track("Bored", "Viva La Vida.mp3", "Viva La Vida"),
      track("Bored", "the greatest show.mp3", "The Greatest Show"),
      track("Bored", "Larger Than Life.mp3", "Larger Than Life"),
      track("Bored", "i want it that way.mp3", "I Want It That Way"),
      track(
        "Bored",
        "Don't Stop 'Til You Get Enough.mp3",
        "Don't Stop 'Til You Get Enough",
      ),
      track("Bored", "A Sky Full Of Stars.mp3", "A Sky Full Of Stars"),
    ],
  },
};

const REASON_LIBRARY = {
  Stressed: {
    question: "What's weighing on you?",
    options: [
      "School",
      "Work",
      "Deadlines",
      "Money",
      "Relationships",
      "Too much going on",
      "Something else",
    ],
  },
  Low: {
    question: "What's behind that feeling?",
    options: [
      "School",
      "Work",
      "Relationships",
      "Something happened",
      "Feeling alone",
      "I don't really know",
      "Something else",
    ],
  },
  Frustrated: {
    question: "What's frustrating you?",
    options: [
      "Work",
      "School",
      "Someone",
      "Something didn't go as planned",
      "I'm stuck on something",
      "Too much going on",
      "I don't know",
    ],
  },
  Tired: {
    question: "What's draining you?",
    options: [
      "Lack of sleep",
      "School",
      "Work",
      "Too much screen time",
      "Too much going on",
      "I just feel tired",
    ],
  },
  Bored: {
    question: "What do you need right now?",
    options: [
      "Something relaxing",
      "Something uplifting",
      "Something interesting",
      "Something to help me focus",
      "I don't know",
    ],
  },
  Calm: {
    question: "What would you like to keep feeling?",
    options: ["Peaceful", "Focused", "Relaxed", "Positive", "I just want some quiet"],
  },
};

const DEFAULT_MOOD = "Calm";
const DEFAULT_VOLUME = 0.45;
const FADE_OUT_DURATION = 1800;
const PROGRESS_RADIUS = 108;
const PROGRESS_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RADIUS;

/* ========================================
   STATE
======================================== */

const state = {
  mood: null,
  reason: null,
  duration: null,
  currentTrack: null,
  currentTrackIndex: -1,
  remainingSeconds: 0,
  timer: null,
  isRunning: false,
  isPaused: false,
  sessionId: 0,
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
  mood: document.getElementById("mood-screen"),
  reason: document.getElementById("reason-screen"),
  duration: document.getElementById("duration-screen"),
  recommendation: document.getElementById("recommendation-screen"),
  active: document.getElementById("active-screen"),
  complete: document.getElementById("complete-screen"),
};

const currentTime = document.getElementById("current-time");
const startButton = document.getElementById("start-button");
const moodBackButton = document.getElementById("mood-back-button");
const reasonBackButton = document.getElementById("reason-back-button");
const durationBackButton = document.getElementById("duration-back-button");
const recommendationBackButton = document.getElementById(
  "recommendation-back-button",
);
const moodButtons = document.querySelectorAll(".mood-card");
const reasonQuestion = document.getElementById("reason-question");
const reasonOptions = document.getElementById("reason-options");
const durationButtons = document.querySelectorAll(".duration-card");
const recommendationLines = [
  document.getElementById("recommendation-line-1"),
  document.getElementById("recommendation-line-2"),
  document.getElementById("recommendation-line-3"),
  document.getElementById("recommendation-line-4"),
  document.getElementById("recommendation-line-5"),
];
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
musicPlayer.volume = DEFAULT_VOLUME;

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

function getMoodDefinition(mood) {
  return mood ? MOOD_LIBRARY[mood] || null : null;
}

function getReasonDefinition(mood) {
  return mood ? REASON_LIBRARY[mood] || null : null;
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatDurationLabel(minutes) {
  if (minutes === 1) {
    return "1 minute";
  }

  return `${minutes} minutes`;
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(state.remainingSeconds);
}

function setPlayingStatus(text) {
  playingStatus.textContent = text;
}

function updateNowPlaying(track, index = -1) {
  state.currentTrack = track || null;
  state.currentTrackIndex = track ? index : -1;
  nowPlayingTrack.textContent = track ? track.title : "";
}

function updatePauseButton(isPaused) {
  pauseButton.textContent = isPaused ? ">" : "||";
}

function updateMoodButtons() {
  moodButtons.forEach((button) => {
    button.classList.toggle("selected", button.dataset.mood === state.mood);
    button.setAttribute("aria-pressed", button.dataset.mood === state.mood);
  });
}

function updateDurationButtons() {
  durationButtons.forEach((button) => {
    const duration = Number(button.dataset.duration);
    const isSelected = duration === state.duration;

    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", isSelected);
  });
}

function updateReasonButtons() {
  const buttons = reasonOptions.querySelectorAll(".reason-card");

  buttons.forEach((button) => {
    button.classList.toggle("selected", button.dataset.reason === state.reason);
    button.setAttribute("aria-pressed", button.dataset.reason === state.reason);
  });
}

function updateProgress() {
  const totalSeconds = state.duration ? state.duration * 60 : 0;
  const progress = totalSeconds > 0 ? state.remainingSeconds / totalSeconds : 0;
  const offset = PROGRESS_CIRCUMFERENCE * (1 - progress);

  progressCircle.style.strokeDasharray = String(PROGRESS_CIRCUMFERENCE);
  progressCircle.style.strokeDashoffset = String(offset);
}

function stopTimerLoop() {
  clearInterval(state.timer);
  state.timer = null;
}

function startTimerLoop(sessionId) {
  stopTimerLoop();

  state.timer = setInterval(() => {
    if (sessionId !== state.sessionId || !state.isRunning || state.isPaused) {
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

function clearSessionSelections() {
  state.mood = null;
  state.reason = null;
  state.duration = null;
  state.currentTrack = null;
  state.currentTrackIndex = -1;
  state.remainingSeconds = 0;
}

function setMood(mood) {
  state.mood = mood;
  state.reason = null;

  updateMoodButtons();
  showScreen(screens.reason);
  renderReasonScreen();
}

function setReason(reason) {
  state.reason = reason;

  updateReasonButtons();
  showScreen(screens.duration);
  updateDurationButtons();
}

function setDuration(minutes) {
  state.duration = minutes;

  updateDurationButtons();
  showScreen(screens.recommendation);
  renderRecommendationScreen();
}

function renderReasonScreen() {
  const definition = getReasonDefinition(state.mood) || getReasonDefinition(DEFAULT_MOOD);

  if (!definition) {
    return;
  }

  reasonQuestion.textContent = definition.question;
  reasonOptions.innerHTML = "";

  definition.options.forEach((option) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "choice-card reason-card";
    button.dataset.reason = option;
    button.textContent = option;

    reasonOptions.appendChild(button);
  });

  updateReasonButtons();
}

function renderRecommendationScreen() {
  const moodDefinition = getMoodDefinition(state.mood);

  if (!moodDefinition || !state.reason || !state.duration) {
    return;
  }

  recommendationLines[0].textContent = `You chose ${state.mood} because of ${state.reason}.`;
  recommendationLines[1].textContent = formatDurationLabel(state.duration);
  recommendationLines[2].textContent = moodDefinition.resetName;
  recommendationLines[3].textContent = moodDefinition.resetDescription;
  recommendationLines[4].textContent = moodDefinition.footer;
}

function getActiveTracks() {
  const moodDefinition = getMoodDefinition(state.mood);

  return moodDefinition ? moodDefinition.tracks : [];
}

function pickRandomTrackIndex(tracks, excludedIndex = null) {
  const candidates = tracks
    .map((_, index) => index)
    .filter((index) => index !== excludedIndex);

  const pool = candidates.length > 0 ? candidates : tracks.map((_, index) => index);

  return pool[Math.floor(Math.random() * pool.length)];
}

function loadTrack(index) {
  const tracks = getActiveTracks();
  const trackData = tracks[index];

  if (!trackData) {
    return null;
  }

  state.trackFailureCount = 0;

  musicPlayer.src = trackData.src;
  musicPlayer.load();
  musicPlayer.volume = DEFAULT_VOLUME;

  updateNowPlaying(trackData, index);

  return trackData;
}

function playCurrentTrack() {
  const playPromise = musicPlayer.play();

  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      // Playback failures are handled by the audio error event.
    });
  }
}

function playTrack(index) {
  const trackData = loadTrack(index);

  if (!trackData) {
    return;
  }

  playCurrentTrack();
}

function playRandomTrack(excludedIndex = null) {
  const tracks = getActiveTracks();

  if (!tracks.length) {
    return;
  }

  const nextIndex = pickRandomTrackIndex(tracks, excludedIndex);

  playTrack(nextIndex);
}

function stopMusic(clearSource = true) {
  cancelAnimationFrame(state.fadeFrame);
  state.fadeFrame = null;

  musicPlayer.pause();
  musicPlayer.volume = DEFAULT_VOLUME;

  if (clearSource) {
    musicPlayer.removeAttribute("src");
    musicPlayer.load();
  }

  state.currentTrack = null;
  state.currentTrackIndex = -1;
  state.trackFailureCount = 0;
  nowPlayingTrack.textContent = "";
}

function handleTrackFailure(excludedIndex) {
  if (!state.isRunning || state.isPaused) {
    return;
  }

  state.trackFailureCount += 1;

  const tracks = getActiveTracks();

  if (state.trackFailureCount >= tracks.length) {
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
  clearSessionSelections();

  updateMoodButtons();
  updateDurationButtons();
  updatePauseButton(false);
  setPlayingStatus("Playing");
  updateTimerDisplay();
  updateProgress();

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

startButton.addEventListener("click", () => {
  showScreen(screens.mood);
  updateMoodButtons();
});

moodBackButton.addEventListener("click", () => {
  showScreen(screens.home);
});

reasonBackButton.addEventListener("click", () => {
  showScreen(screens.mood);
  updateMoodButtons();
});

durationBackButton.addEventListener("click", () => {
  showScreen(screens.reason);
  renderReasonScreen();
  updateDurationButtons();
});

recommendationBackButton.addEventListener("click", () => {
  showScreen(screens.duration);
  updateDurationButtons();
});

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setMood(button.dataset.mood);
  });
});

reasonOptions.addEventListener("click", (event) => {
  const button = event.target.closest(".reason-card");

  if (!button) {
    return;
  }

  setReason(button.dataset.reason);
});

durationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const duration = Number(button.dataset.duration);

    setDuration(duration);
  });
});

beginResetButton.addEventListener("click", () => {
  if (state.isRunning || !state.mood || !state.reason || !state.duration) {
    return;
  }

  const tracks = getActiveTracks();

  if (!tracks.length) {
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

  const sessionId = state.sessionId;

  if (state.wakeContext && state.wakeContext.state === "suspended") {
    state.wakeContext.resume().catch(() => {
      // The chime can still recover later when the timer completes.
    });
  } else {
    ensureWakeContext();

    if (state.wakeContext) {
      state.wakeContext.resume().catch(() => {
        // The chime will still attempt to play when the timer completes.
      });
    }
  }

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

updateMoodButtons();
updateDurationButtons();
updatePauseButton(false);
setPlayingStatus("Playing");
updateTimerDisplay();
updateProgress();
