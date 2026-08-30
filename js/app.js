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

const AUDIO_LIBRARY_PATHS = {
  uplifting: "assets/audio/Uplifting/",
};

const UPLIFTING_LIBRARY = {
  folder: "Uplifting",
  path: AUDIO_LIBRARY_PATHS.uplifting,
  tracks: [],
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

const SESSION_TYPES = {
  CALM: {
    label: "Calm",
    weights: [0.2, 0.6, 0.2],
    phases: [
      {
        id: "settle",
        title: "Settle in.",
        note: "Take a moment.",
      },
      {
        id: "reset",
        title: "Let everything slow down.",
        note: "Keep breathing easy.",
      },
      {
        id: "return",
        title: "Come back gently.",
        note: "No need to rush.",
      },
    ],
  },
  RELEASE: {
    label: "Release",
    weights: [0.25, 0.5, 0.25],
    phases: [
      {
        id: "release",
        title: "Let the tension settle.",
        note: "You do not have to hold it all.",
      },
      {
        id: "settle",
        title: "Let everything slow down.",
        note: "Give the edge some space.",
      },
      {
        id: "return",
        title: "Come back gently.",
        note: "You can move at your own pace.",
      },
    ],
  },
  LIFT: {
    label: "Lift",
    weights: [0.2, 0.6, 0.2],
    phases: [
      {
        id: "energize",
        title: "Let's shift the energy.",
        note: "A small lift can go a long way.",
      },
      {
        id: "uplift",
        title: "Bring some energy back.",
        note: "Keep the pace light.",
      },
      {
        id: "return",
        title: "Come back ready.",
        note: "Take this next step lightly.",
      },
    ],
  },
  FOCUS: {
    label: "Focus",
    weights: [0.2, 0.6, 0.2],
    phases: [
      {
        id: "settle",
        title: "Settle in.",
        note: "Clear a little room.",
      },
      {
        id: "focus",
        title: "Give this moment your attention.",
        note: "One steady step at a time.",
      },
      {
        id: "return",
        title: "Come back gently.",
        note: "You can carry the next step with you.",
      },
    ],
  },
  SHORT_RESET: {
    label: "Short reset",
    weights: [0.2, 0.6, 0.2],
    phases: [
      {
        id: "settle",
        title: "Take a brief pause.",
        note: "Just enough time to slow down.",
      },
      {
        id: "reset",
        title: "Let everything slow down.",
        note: "Keep it simple.",
      },
      {
        id: "return",
        title: "Come back gently.",
        note: "You are ready for the next step.",
      },
    ],
  },
};

const MOOD_SESSION_MAP = {
  Calm: "CALM",
  Stressed: "CALM",
  Low: "CALM",
  Frustrated: "RELEASE",
  Tired: "CALM",
  Bored: "LIFT",
};

const FOCUS_REASON_OVERRIDES = {
  Calm: new Set(["Focused"]),
  Bored: new Set(["Something to help me focus"]),
};

const REFLECTIONS = {
  stressed: [
    "One step is enough for now.",
    "You can begin where you are.",
    "Let the next minute be smaller.",
  ],
  frustrated: [
    "A little space can soften the edge.",
    "You do not have to solve it right now.",
    "Let the moment settle first.",
  ],
  low: [
    "Small moments still count.",
    "You do not need to move quickly.",
    "Let this be a quiet reset.",
  ],
  tired: [
    "Rest can be simple.",
    "An easier pace is enough.",
    "Let the session stay gentle.",
  ],
  bored: [
    "A small shift can change the feel.",
    "Let the next minute be a little different.",
    "Something new can start softly.",
  ],
  calm: [
    "You can keep this quiet close.",
    "Let the calm stay steady.",
    "Notice how settled this feels.",
  ],
};

const DEFAULT_VOLUME = 0.45;
const FADE_OUT_DURATION = 1800;
const PROGRESS_RADIUS = 108;
const PROGRESS_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RADIUS;
const TEST_MODE = new URLSearchParams(window.location.search).has("phaseTest");
const TEST_TRACK_ADVANCE_MS = TEST_MODE ? 1200 : 0;
const RECENT_TRACK_STORAGE_KEY = "still_recent_tracks";
const RECENT_TRACK_LIMIT = 5;
const RECENT_TRACK_MIN_POOL = 3;

/* ========================================
   STATE
======================================== */

const state = {
  mood: null,
  reason: null,
  duration: null,
  sessionType: null,
  currentPhase: null,
  phaseStartTime: null,
  phaseEndTime: null,
  phasePlan: [],
  phaseIndex: -1,
  sessionDurationSeconds: 0,
  currentTrack: null,
  currentTrackIndex: -1,
  currentTrackLibraryKey: null,
  currentTrackStarted: false,
  shuffleQueue: [],
  shuffleQueueLibraryKey: null,
  playedThisCycle: [],
  remainingSeconds: 0,
  timer: null,
  isRunning: false,
  isPaused: false,
  sessionId: 0,
  trackFailureCount: 0,
  trackAdvanceTimer: null,
  trackAdvanceToken: 0,
  recentTrackIds: loadRecentTrackIds(),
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
const recommendationTitle = document.getElementById("recommendation-title");
const recommendationKicker = document.getElementById("recommendation-kicker");
const recommendationDescription = document.getElementById(
  "recommendation-description",
);
const recommendationMeta = document.getElementById("recommendation-meta");
const beginResetButton = document.getElementById("begin-reset-button");
const phaseTitle = document.getElementById("phase-title");
const phaseNote = document.getElementById("phase-note");
const phaseReflection = document.getElementById("phase-reflection");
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

function getSessionTypeDefinition(sessionType) {
  return sessionType ? SESSION_TYPES[sessionType] || SESSION_TYPES.CALM : SESSION_TYPES.CALM;
}

function loadRecentTrackIds() {
  try {
    const raw = localStorage.getItem(RECENT_TRACK_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter((item) => typeof item === "string" && item.length > 0)
      .slice(0, RECENT_TRACK_LIMIT);
  } catch {
    return [];
  }
}

function saveRecentTrackIds(trackIds) {
  try {
    localStorage.setItem(
      RECENT_TRACK_STORAGE_KEY,
      JSON.stringify(trackIds.slice(0, RECENT_TRACK_LIMIT)),
    );
  } catch {
    // Ignore storage failures in privacy-restricted environments.
  }
}

function updateRecentTrackIds(trackId) {
  if (!trackId) {
    return;
  }

  const recentTrackIds = loadRecentTrackIds();
  const nextRecentTrackIds = [
    trackId,
    ...recentTrackIds.filter((item) => item !== trackId),
  ].slice(0, RECENT_TRACK_LIMIT);

  saveRecentTrackIds(nextRecentTrackIds);
  state.recentTrackIds = nextRecentTrackIds;
}

function getTrackIdentifier(track) {
  return track ? track.src : "";
}

function shuffleArray(items) {
  const shuffled = items.slice();

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

function getMoodTracks(mood) {
  return getMoodDefinition(mood)?.tracks || [];
}

function getTracksForLibraryKey(libraryKey) {
  if (libraryKey === "uplifting") {
    return UPLIFTING_LIBRARY.tracks;
  }

  return getMoodTracks(libraryKey);
}

function hasUpliftingTracks() {
  return UPLIFTING_LIBRARY.tracks.length > 0;
}

function shouldUseUpliftingLibrary(phaseId, mood) {
  if (!hasUpliftingTracks()) {
    return false;
  }

  if (phaseId === "uplift") {
    return true;
  }

  return (
    phaseId === "return" &&
    ["Stressed", "Frustrated", "Low", "Bored"].includes(mood)
  );
}

function getPreferredLibraryKeyForCurrentPhase() {
  if (shouldUseUpliftingLibrary(state.currentPhase, state.mood)) {
    return "uplifting";
  }

  return state.mood;
}

function buildTrackPool(tracks, options = {}) {
  const {
    avoidTrackId = null,
    recentTrackIds = [],
    useRecentHistory = false,
  } = options;

  if (!tracks.length) {
    return [];
  }

  let candidates = tracks.slice();

  if (avoidTrackId && candidates.length > 1) {
    const withoutAvoidTrack = candidates.filter(
      (track) => track.src !== avoidTrackId,
    );

    if (withoutAvoidTrack.length > 0) {
      candidates = withoutAvoidTrack;
    }
  }

  if (useRecentHistory && candidates.length > 1) {
    const recentSet = new Set(recentTrackIds);
    const withoutRecentTracks = candidates.filter(
      (track) => !recentSet.has(track.src),
    );
    const minimumPoolSize = Math.min(RECENT_TRACK_MIN_POOL, candidates.length);

    if (withoutRecentTracks.length >= minimumPoolSize) {
      candidates = withoutRecentTracks;
    } else if (withoutRecentTracks.length > 0) {
      const restored = withoutRecentTracks.slice();

      for (const trackId of recentTrackIds.slice().reverse()) {
        if (restored.length >= minimumPoolSize) {
          break;
        }

        if (trackId === avoidTrackId) {
          continue;
        }

        const track = candidates.find((item) => item.src === trackId);

        if (
          track &&
          !restored.some((item) => item.src === track.src)
        ) {
          restored.push(track);
        }
      }

      candidates = restored;
    }
  }

  return candidates;
}

function buildShuffleQueue(options = {}) {
  const preferredLibraryKey = getPreferredLibraryKeyForCurrentPhase();
  const recentTrackIds = loadRecentTrackIds();
  const primaryTracks = getTracksForLibraryKey(preferredLibraryKey);
  const pool = buildTrackPool(primaryTracks, {
    avoidTrackId: options.avoidTrackId || null,
    recentTrackIds,
    useRecentHistory: Boolean(options.useRecentHistory),
  });

  if (pool.length > 0) {
    return {
      libraryKey: preferredLibraryKey,
      queue: shuffleArray(pool),
    };
  }

  if (preferredLibraryKey === "uplifting") {
    const fallbackTracks = getTracksForLibraryKey(state.mood);
    const fallbackPool = buildTrackPool(fallbackTracks, {
      avoidTrackId: options.avoidTrackId || null,
      recentTrackIds,
      useRecentHistory: Boolean(options.useRecentHistory),
    });

    return {
      libraryKey: state.mood,
      queue: shuffleArray(fallbackPool),
    };
  }

  return {
    libraryKey: preferredLibraryKey,
    queue: [],
  };
}

function prepareShuffleQueue(options = {}) {
  const { libraryKey, queue } = buildShuffleQueue(options);

  state.shuffleQueue = queue;
  state.shuffleQueueLibraryKey = queue.length > 0 ? libraryKey : null;
  state.playedThisCycle = [];

  if (queue.length > 1 && options.avoidTrackId) {
    const firstTrackId = queue[0].src;

    if (firstTrackId === options.avoidTrackId) {
      const swapIndex = 1 + Math.floor(Math.random() * (queue.length - 1));
      [queue[0], queue[swapIndex]] = [queue[swapIndex], queue[0]];
    }
  }

  return queue.length > 0;
}

function clearTrackAdvanceTimer() {
  if (state.trackAdvanceTimer) {
    clearTimeout(state.trackAdvanceTimer);
  }

  state.trackAdvanceTimer = null;
  state.trackAdvanceToken += 1;
}

function scheduleTrackAdvanceTimer() {
  if (!TEST_MODE || !state.isRunning || state.isPaused || !state.currentTrack) {
    return;
  }

  clearTrackAdvanceTimer();

  const token = state.trackAdvanceToken;

  state.trackAdvanceTimer = setTimeout(() => {
    if (
      token !== state.trackAdvanceToken ||
      !state.isRunning ||
      state.isPaused ||
      !state.currentTrack
    ) {
      return;
    }

    musicPlayer.dispatchEvent(new Event("ended"));
  }, TEST_TRACK_ADVANCE_MS);
}

function registerTrackStart(track) {
  if (!track || state.currentTrackStarted) {
    scheduleTrackAdvanceTimer();
    return;
  }

  const trackId = getTrackIdentifier(track);

  state.currentTrackStarted = true;
  state.playedThisCycle.push(track);
  updateRecentTrackIds(trackId);
  scheduleTrackAdvanceTimer();
}

function getTrackIndexInLibrary(track, libraryKey) {
  const tracks = getTracksForLibraryKey(libraryKey);

  return tracks.findIndex((item) => item.src === track.src);
}

function ensureShuffleQueue(options = {}) {
  const desiredLibraryKey = getPreferredLibraryKeyForCurrentPhase();

  if (
    !state.shuffleQueue.length ||
    state.shuffleQueueLibraryKey !== desiredLibraryKey
  ) {
    return prepareShuffleQueue(options);
  }

  return true;
}

function clearShuffleState() {
  state.shuffleQueue = [];
  state.shuffleQueueLibraryKey = null;
  state.playedThisCycle = [];
  state.currentTrackStarted = false;
  clearTrackAdvanceTimer();
}

function playNextTrackFromQueue(options = {}) {
  const shouldUseRecentHistory = Boolean(options.useRecentHistory);
  const avoidTrackId = options.avoidTrackId || state.currentTrack?.src || null;

  if (!ensureShuffleQueue({ useRecentHistory: shouldUseRecentHistory, avoidTrackId })) {
    return false;
  }

  const nextTrack = state.shuffleQueue.shift();

  if (!nextTrack) {
    return false;
  }

  const currentLibraryKey = state.shuffleQueueLibraryKey;
  const trackIndex = getTrackIndexInLibrary(nextTrack, currentLibraryKey);

  loadTrack(nextTrack, currentLibraryKey, trackIndex);
  playCurrentTrack();

  return true;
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

function getSessionRuntimeSeconds(minutes) {
  return minutes * (TEST_MODE ? 1 : 60);
}

function pickRandomItem(items, excludedValue = null) {
  const pool =
    excludedValue === null
      ? items
      : items.filter((item) => item !== excludedValue);

  const source = pool.length > 0 ? pool : items;

  return source[Math.floor(Math.random() * source.length)];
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
    const isSelected = button.dataset.mood === state.mood;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function updateDurationButtons() {
  durationButtons.forEach((button) => {
    const duration = Number(button.dataset.duration);
    const isSelected = duration === state.duration;

    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function updateReasonButtons() {
  const buttons = reasonOptions.querySelectorAll(".reason-card");

  buttons.forEach((button) => {
    const isSelected = button.dataset.reason === state.reason;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function updateProgress() {
  const totalSeconds = state.duration ? getSessionRuntimeSeconds(state.duration) : 0;
  const progress = totalSeconds > 0 ? state.remainingSeconds / totalSeconds : 0;
  const offset = PROGRESS_CIRCUMFERENCE * (1 - progress);

  progressCircle.style.strokeDasharray = String(PROGRESS_CIRCUMFERENCE);
  progressCircle.style.strokeDashoffset = String(offset);
}

function stopTimerLoop() {
  clearInterval(state.timer);
  state.timer = null;
}

function distributeDurations(totalSeconds, weights) {
  const rawDurations = weights.map((weight) => totalSeconds * weight);
  const durations = rawDurations.map((value) => Math.floor(value));
  let remainder =
    totalSeconds - durations.reduce((sum, value) => sum + value, 0);

  const order = rawDurations
    .map((value, index) => ({
      index,
      fraction: value - durations[index],
    }))
    .sort((a, b) => b.fraction - a.fraction);

  let cursor = 0;

  while (remainder > 0) {
    const target = order[cursor % order.length];
    durations[target.index] += 1;
    remainder -= 1;
    cursor += 1;
  }

  return durations;
}

function resolveSessionType(mood, reason, duration) {
  const baseType = MOOD_SESSION_MAP[mood] || "CALM";

  if (mood && FOCUS_REASON_OVERRIDES[mood] && FOCUS_REASON_OVERRIDES[mood].has(reason)) {
    return "FOCUS";
  }

  if (baseType === "CALM" && duration <= 5) {
    return "SHORT_RESET";
  }

  return baseType;
}

function buildPhasePlan(sessionType, durationMinutes) {
  const definition = getSessionTypeDefinition(sessionType);
  const totalSeconds = getSessionRuntimeSeconds(durationMinutes);
  const phaseDurations = distributeDurations(totalSeconds, definition.weights);

  let cursor = totalSeconds;

  return definition.phases.map((phase, index) => {
    const duration = phaseDurations[index];
    const startRemaining = cursor;
    cursor = Math.max(0, cursor - duration);

    return {
      ...phase,
      duration,
      startRemaining,
      endRemaining: cursor,
    };
  });
}

function getPhaseIndexForRemaining(remainingSeconds) {
  return state.phasePlan.findIndex((phase) => {
    if (remainingSeconds === 0) {
      return false;
    }

    return (
      remainingSeconds <= phase.startRemaining &&
      remainingSeconds > phase.endRemaining
    );
  });
}

function getReflectionForMood(mood, phaseId) {
  const moodKey = String(mood || DEFAULT_MOOD).toLowerCase();
  const messages = REFLECTIONS[moodKey] || REFLECTIONS.calm;
  return pickRandomItem(messages.length > 0 ? messages : REFLECTIONS.calm);
}

function applyPhase(index, force = false) {
  const phase = state.phasePlan[index];

  if (!phase) {
    return;
  }

  if (!force && state.phaseIndex === index) {
    return;
  }

  state.phaseIndex = index;
  state.currentPhase = phase.id;
  state.phaseStartTime = phase.startRemaining;
  state.phaseEndTime = phase.endRemaining;

  phaseTitle.textContent = phase.title;
  phaseNote.textContent = phase.note;
  phaseReflection.textContent = getReflectionForMood(state.mood, phase.id);
}

function syncPhaseFromRemaining(force = false) {
  const index = getPhaseIndexForRemaining(state.remainingSeconds);

  if (index === -1) {
    return;
  }

  applyPhase(index, force);
}

function buildRecommendationCopy(mood, reason, duration, sessionType) {
  const durationLabel = formatDurationLabel(duration);

  if (mood === "Stressed" && reason === "School") {
    return {
      title: "Let's slow things down.",
      description: `A ${durationLabel} reset with calm music.`,
    };
  }

  if (mood === "Frustrated" && reason === "Work") {
    return {
      title: "Let's give your mind some space.",
      description: `A ${durationLabel} reset to step away and come back.`,
    };
  }

  if (mood === "Tired" && reason === "Lack of sleep") {
    return {
      title: "You can rest for a while.",
      description: `A gentle ${durationLabel} reset.`,
    };
  }

  if (mood === "Bored" && reason === "Something uplifting") {
    return {
      title: "Let's change the energy.",
      description: `A lighter, more upbeat ${durationLabel.toLowerCase()} reset.`,
    };
  }

  if (sessionType === "FOCUS") {
    return {
      title: "Give this moment your attention.",
      description: `A steady ${durationLabel.toLowerCase()} reset for a clearer next step.`,
    };
  }

  if (sessionType === "RELEASE") {
    return {
      title: "Let's give your mind some space.",
      description: `A ${durationLabel} reset to step away and come back.`,
    };
  }

  if (sessionType === "LIFT") {
    return {
      title: "Let's change the energy.",
      description: `A lighter, more upbeat ${durationLabel.toLowerCase()} reset.`,
    };
  }

  if (sessionType === "SHORT_RESET") {
    return {
      title: "Let's take a brief pause.",
      description: `A short ${durationLabel.toLowerCase()} reset.`,
    };
  }

  return {
    title: "Let's slow things down.",
    description: `A ${durationLabel} reset with calm music.`,
  };
}

function renderReasonScreen() {
  const definition =
    getReasonDefinition(state.mood) || getReasonDefinition("Calm");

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
  if (!state.mood || !state.reason || !state.duration) {
    return;
  }

  const sessionTypeDefinition = getSessionTypeDefinition(state.sessionType);
  const recommendation = buildRecommendationCopy(
    state.mood,
    state.reason,
    state.duration,
    state.sessionType,
  );

  recommendationKicker.textContent = `${state.duration}-minute reset`;
  recommendationTitle.textContent = recommendation.title;
  recommendationDescription.textContent = recommendation.description;
  recommendationMeta.textContent = `${state.mood} · ${state.reason} · ${sessionTypeDefinition.label}`;
}

function loadTrack(track, libraryKey, index) {
  if (!track) {
    return null;
  }

  state.trackFailureCount = 0;
  state.currentTrackStarted = false;
  state.currentTrackLibraryKey = libraryKey;

  musicPlayer.src = track.src;
  musicPlayer.load();
  musicPlayer.volume = DEFAULT_VOLUME;

  updateNowPlaying(track, index);

  return track;
}

function playCurrentTrack() {
  const playPromise = musicPlayer.play();

  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      // Playback failures are handled by the audio error event.
    });
  }
}

function playTrack(track, libraryKey, index) {
  const trackData = loadTrack(track, libraryKey, index);

  if (!trackData) {
    return;
  }

  playCurrentTrack();
}

function stopMusic(clearSource = true) {
  cancelAnimationFrame(state.fadeFrame);
  state.fadeFrame = null;
  clearTrackAdvanceTimer();

  musicPlayer.pause();
  musicPlayer.volume = DEFAULT_VOLUME;

  if (clearSource) {
    musicPlayer.removeAttribute("src");
    musicPlayer.load();
  }

  state.currentTrack = null;
  state.currentTrackIndex = -1;
  state.currentTrackLibraryKey = null;
  state.currentTrackStarted = false;
  state.trackFailureCount = 0;
  nowPlayingTrack.textContent = "";
}

function handleTrackFailure() {
  if (!state.isRunning || state.isPaused) {
    return;
  }

  state.trackFailureCount += 1;

  const currentTracks = getTracksForLibraryKey(
    getPreferredLibraryKeyForCurrentPhase(),
  );

  if (state.trackFailureCount >= Math.max(currentTracks.length, 1)) {
    stopMusic(true);
    return;
  }

  playNextTrackFromQueue({ avoidTrackId: state.currentTrack?.src || null });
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

function clearSessionState() {
  state.sessionType = null;
  state.currentPhase = null;
  state.phaseStartTime = null;
  state.phaseEndTime = null;
  state.phasePlan = [];
  state.phaseIndex = -1;
  state.sessionDurationSeconds = 0;
  state.currentTrack = null;
  state.currentTrackIndex = -1;
  state.currentTrackLibraryKey = null;
  state.currentTrackStarted = false;
  state.remainingSeconds = 0;
  state.shuffleQueue = [];
  state.shuffleQueueLibraryKey = null;
  state.playedThisCycle = [];
}

function clearSelectionState() {
  state.mood = null;
  state.reason = null;
  state.duration = null;
}

function resetPhaseCopy() {
  phaseTitle.textContent = "Settle in.";
  phaseNote.textContent = "Take a moment.";
  phaseReflection.textContent = "";
}

function resetSessionToHome() {
  stopTimerLoop();

  state.isRunning = false;
  state.isPaused = false;

  stopWakeChime();
  stopMusic(true);
  clearShuffleState();
  clearSessionState();
  clearSelectionState();

  updateMoodButtons();
  updateDurationButtons();
  updatePauseButton(false);
  setPlayingStatus("Playing");
  updateTimerDisplay();
  updateProgress();
  resetPhaseCopy();

  showScreen(screens.home);
}

function startSession() {
  const moodDefinition = getMoodDefinition(state.mood);

  if (!state.mood || !state.reason || !state.duration || !moodDefinition) {
    return;
  }

  const tracks = moodDefinition.tracks;

  if (!tracks.length) {
    return;
  }

  const sessionType = resolveSessionType(state.mood, state.reason, state.duration);
  const phasePlan = buildPhasePlan(sessionType, state.duration);
  const sessionDurationSeconds = getSessionRuntimeSeconds(state.duration);

  stopWakeChime();
  cancelAnimationFrame(state.fadeFrame);
  state.fadeFrame = null;

  state.sessionId += 1;
  state.isRunning = true;
  state.isPaused = false;
  state.trackFailureCount = 0;
  state.sessionType = sessionType;
  state.phasePlan = phasePlan;
  state.sessionDurationSeconds = sessionDurationSeconds;
  state.remainingSeconds = sessionDurationSeconds;
  clearShuffleState();
  state.recentTrackIds = loadRecentTrackIds();

  syncPhaseFromRemaining(true);
  updateTimerDisplay();
  updateProgress();
  updatePauseButton(false);
  setPlayingStatus("Playing");

  showScreen(screens.active);
  playNextTrackFromQueue({
    useRecentHistory: true,
    avoidTrackId: state.recentTrackIds[0] || null,
  });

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
}

/* ========================================
   AUDIO EVENTS
======================================== */

musicPlayer.addEventListener("ended", () => {
  clearTrackAdvanceTimer();

  if (!state.isRunning || state.isPaused) {
    return;
  }

  playNextTrackFromQueue({ avoidTrackId: state.currentTrack?.src || null });
});

musicPlayer.addEventListener("error", () => {
  clearTrackAdvanceTimer();

  if (!state.isRunning || state.isPaused) {
    return;
  }

  handleTrackFailure();
});

musicPlayer.addEventListener("playing", () => {
  if (!state.isRunning || state.isPaused) {
    return;
  }

  state.trackFailureCount = 0;
  setPlayingStatus("Playing");

  if (state.currentTrack) {
    registerTrackStart(state.currentTrack);
  }
});

/* ========================================
   TIMER LOOP
======================================== */

function startTimerLoop(sessionId) {
  stopTimerLoop();

  state.timer = setInterval(() => {
    if (sessionId !== state.sessionId || !state.isRunning || state.isPaused) {
      return;
    }

    state.remainingSeconds = Math.max(0, state.remainingSeconds - 1);
    updateTimerDisplay();
    updateProgress();
    syncPhaseFromRemaining();

    if (state.remainingSeconds === 0) {
      finishReset(sessionId);
    }
  }, 1000);
}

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
    state.mood = button.dataset.mood;
    state.reason = null;
    updateMoodButtons();
    renderReasonScreen();
    showScreen(screens.reason);
  });
});

reasonOptions.addEventListener("click", (event) => {
  const button = event.target.closest(".reason-card");

  if (!button) {
    return;
  }

  state.reason = button.dataset.reason;
  updateReasonButtons();
  showScreen(screens.duration);
  updateDurationButtons();
});

durationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.duration = Number(button.dataset.duration);
    updateDurationButtons();
    state.sessionType = resolveSessionType(state.mood, state.reason, state.duration);
    showScreen(screens.recommendation);
    renderRecommendationScreen();
  });
});

beginResetButton.addEventListener("click", () => {
  if (state.isRunning) {
    return;
  }

  startSession();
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
  clearTrackAdvanceTimer();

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
resetPhaseCopy();
