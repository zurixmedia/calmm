/* ========================================
   STILL — V1
======================================== */

/* ========================================
   STATE
======================================== */

const state = {
  duration: 20,
  remainingSeconds: 20 * 60,
  timer: null,
  isRunning: false,
  isPaused: false,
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
   DURATION
======================================== */

function setDuration(minutes) {
  state.duration = minutes;
  state.remainingSeconds = minutes * 60;

  selectedDuration.textContent = formatTime(state.remainingSeconds);

  updateDurationButtons();
  updateTimerDisplay();
  updateProgress();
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

/* ========================================
   TIMER DISPLAY
======================================== */

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);

  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(state.remainingSeconds);
}

/* ========================================
   PROGRESS RING
======================================== */

const radius = 108;

const circumference = 2 * Math.PI * radius;

progressCircle.style.strokeDasharray = circumference;

function updateProgress() {
  const totalSeconds = state.duration * 60;

  const progress = state.remainingSeconds / totalSeconds;

  const offset = circumference * (1 - progress);

  progressCircle.style.strokeDashoffset = offset;
}

updateProgress();

/* ========================================
   SETUP NAVIGATION
======================================== */

startButton.addEventListener("click", () => {
  showScreen(screens.setup);
});

setupBackButton.addEventListener("click", () => {
  showScreen(screens.home);
});

/* ========================================
   BEGIN RESET
======================================== */

beginResetButton.addEventListener("click", () => {
  startReset();
});

function startReset() {
  clearInterval(state.timer);

  state.remainingSeconds = state.duration * 60;

  state.isRunning = true;
  state.isPaused = false;

  updateTimerDisplay();
  updateProgress();

  showScreen(screens.active);

  state.timer = setInterval(() => {
    state.remainingSeconds--;

    updateTimerDisplay();
    updateProgress();

    if (state.remainingSeconds <= 0) {
      finishReset();
    }
  }, 1000);
}

/* ========================================
   PAUSE
======================================== */

pauseButton.addEventListener("click", () => {
  if (state.isPaused) {
    resumeReset();
  } else {
    pauseReset();
  }
});

function pauseReset() {
  clearInterval(state.timer);

  state.isPaused = true;

  pauseButton.textContent = "▶";

  document.getElementById("playing-status").textContent = "Paused";
}

function resumeReset() {
  state.isPaused = false;

  pauseButton.textContent = "Ⅱ";

  document.getElementById("playing-status").textContent = "Playing";

  state.timer = setInterval(() => {
    state.remainingSeconds--;

    updateTimerDisplay();
    updateProgress();

    if (state.remainingSeconds <= 0) {
      finishReset();
    }
  }, 1000);
}

/* ========================================
   END RESET
======================================== */

endResetButton.addEventListener("click", () => {
  clearInterval(state.timer);

  state.isRunning = false;
  state.isPaused = false;

  setDuration(state.duration);

  showScreen(screens.home);
});

/* ========================================
   FINISH
======================================== */

function finishReset() {
  clearInterval(state.timer);

  state.isRunning = false;
  state.isPaused = false;

  completeDuration.textContent = `${state.duration} MINUTES`;

  showScreen(screens.complete);
}

/* ========================================
   DONE
======================================== */

doneButton.addEventListener("click", () => {
  setDuration(state.duration);

  showScreen(screens.home);
});
