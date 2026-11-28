/* ========================================
   STILL
======================================== */

const AUDIO_ROOT = "assets/audio";
const PRIMARY_LAYER = "primary";
const SHIFT_LAYER = "shift";
const RETURN_LAYER = "return";
const SYSTEM_LAYER = "system";
const DEFAULT_MOOD = "Calm";

function normalizeTrackIdentity(value) {
  const baseName = String(value || "")
    .split(/[\\/]/)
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

function createLibraryKey(layer, folder) {
  return `${layer}/${folder}`;
}

const STILL_CATALOG =
  typeof StillCatalog !== "undefined"
    ? StillCatalog
    : typeof require === "function"
      ? (() => {
          try {
            return require("./catalog.js");
          } catch {
            return null;
          }
        })()
      : null;

function createTrack(layer, folder, file, title, options = {}) {
  const trackTitle = title || file.replace(/\.[^.]+$/, "");

  const baseTrack = {
    layer,
    folder,
    src: `${AUDIO_ROOT}/${layer}/${folder}/${file}`,
    title: trackTitle,
    identity: options.identity || normalizeTrackIdentity(file),
    playable: options.playable !== false,
    ...options,
  };

  return STILL_CATALOG && typeof STILL_CATALOG.enrichTrackMetadata === "function"
    ? STILL_CATALOG.enrichTrackMetadata(baseTrack)
    : baseTrack;
}

function createSystemTrack(file, title) {
  return {
    layer: SYSTEM_LAYER,
    folder: SYSTEM_LAYER,
    src: `${AUDIO_ROOT}/${SYSTEM_LAYER}/${file}`,
    title,
    identity: normalizeTrackIdentity(file),
    playable: true,
  };
}

const MOOD_LIBRARY = {
  Calm: {
    folder: "calm",
    libraryKey: createLibraryKey(PRIMARY_LAYER, "calm"),
    tracks: [
      createTrack(PRIMARY_LAYER, "calm", "What A Wonderful World.mp3", "What A Wonderful World"),
      createTrack(PRIMARY_LAYER, "calm", "Rock With You.mp3", "Rock With You"),
      createTrack(PRIMARY_LAYER, "calm", "La vie en rose.mp3", "La vie en rose"),
      createTrack(PRIMARY_LAYER, "calm", "L-O-V-E.mp3", "L-O-V-E"),
      createTrack(PRIMARY_LAYER, "calm", "Human Nature.mp3", "Human Nature"),
      createTrack(PRIMARY_LAYER, "calm", "Fly Me To The Moon.mp3", "Fly Me To The Moon"),
      createTrack(PRIMARY_LAYER, "calm", "Birds of a Feather.mp3", "Birds of a Feather"),
      createTrack(PRIMARY_LAYER, "calm", "Dandelions.mp3", "Dandelions"),
      createTrack(PRIMARY_LAYER, "calm", "Golden Hour.mp3", "Golden Hour"),
      createTrack(PRIMARY_LAYER, "calm", "Snooze.mp3", "Snooze"),
      createTrack(PRIMARY_LAYER, "calm", "Until I Found You.mp3", "Until I Found You"),
      createTrack(PRIMARY_LAYER, "calm", "Ordinary.mp3", "Ordinary"),
    ],
  },
  Stressed: {
    folder: "stressed",
    libraryKey: createLibraryKey(PRIMARY_LAYER, "stressed"),
    tracks: [
      createTrack(PRIMARY_LAYER, "stressed", "Yellow.mp3", "Yellow"),
      createTrack(PRIMARY_LAYER, "stressed", "What A Wonderful World.mp3", "What A Wonderful World"),
      createTrack(PRIMARY_LAYER, "stressed", "The Scientist.mp3", "The Scientist"),
      createTrack(PRIMARY_LAYER, "stressed", "i want it that way.mp3", "I Want It That Way"),
      createTrack(PRIMARY_LAYER, "stressed", "Human Nature.mp3", "Human Nature"),
      createTrack(PRIMARY_LAYER, "stressed", "Fly Me To The Moon.mp3", "Fly Me To The Moon"),
      createTrack(PRIMARY_LAYER, "stressed", "Birds of a Feather.mp3", "Birds of a Feather"),
      createTrack(PRIMARY_LAYER, "stressed", "Dandelions.mp3", "Dandelions"),
      createTrack(PRIMARY_LAYER, "stressed", "Golden Hour.mp3", "Golden Hour"),
      createTrack(PRIMARY_LAYER, "stressed", "Sweet Creature.mp3", "Sweet Creature"),
      createTrack(PRIMARY_LAYER, "stressed", "That's So True.mp3", "That's So True"),
      createTrack(PRIMARY_LAYER, "stressed", "Wildflower.mp3", "Wildflower"),
    ],
  },
  Low: {
    folder: "Low",
    libraryKey: createLibraryKey(PRIMARY_LAYER, "Low"),
    tracks: [
      createTrack(PRIMARY_LAYER, "Low", "You Are Not Alone.mp3", "You Are Not Alone"),
      createTrack(PRIMARY_LAYER, "Low", "What A Wonderful World.mp3", "What A Wonderful World"),
      createTrack(PRIMARY_LAYER, "Low", "the scientist.mp3", "The Scientist"),
      createTrack(PRIMARY_LAYER, "Low", "i want it that way.mp3", "I Want It That Way"),
      createTrack(PRIMARY_LAYER, "Low", "give a little love.mp3", "Give a Little Love"),
      createTrack(PRIMARY_LAYER, "Low", "Fix You.mp3", "Fix You"),
      createTrack(PRIMARY_LAYER, "Low", "Back to Friends.mp3", "Back to Friends"),
      createTrack(PRIMARY_LAYER, "Low", "Beautiful Things.mp3", "Beautiful Things"),
      createTrack(PRIMARY_LAYER, "Low", "Count on Me.mp3", "Count on Me"),
      createTrack(PRIMARY_LAYER, "Low", "Dandelions.mp3", "Dandelions"),
      createTrack(PRIMARY_LAYER, "Low", "Wildflower.mp3", "Wildflower"),
    ],
  },
  Frustrated: {
    folder: "Frustrated",
    libraryKey: createLibraryKey(PRIMARY_LAYER, "Frustrated"),
    tracks: [
      createTrack(PRIMARY_LAYER, "Frustrated", "You Rock My World.mp3", "You Rock My World"),
      createTrack(PRIMARY_LAYER, "Frustrated", "Viva La Vida.mp3", "Viva La Vida"),
      createTrack(PRIMARY_LAYER, "Frustrated", "the scientist.mp3", "The Scientist"),
      createTrack(PRIMARY_LAYER, "Frustrated", "Shape Of My Heart.mp3", "Shape Of My Heart"),
      createTrack(PRIMARY_LAYER, "Frustrated", "Human Nature.mp3", "Human Nature"),
      createTrack(PRIMARY_LAYER, "Frustrated", "give a little love.mp3", "Give a Little Love"),
      createTrack(PRIMARY_LAYER, "Frustrated", "Beautiful Things.mp3", "Beautiful Things"),
      createTrack(PRIMARY_LAYER, "Frustrated", "Back to Friends.mp3", "Back to Friends"),
      createTrack(PRIMARY_LAYER, "Frustrated", "Lose Control.mp3", "Lose Control"),
      createTrack(PRIMARY_LAYER, "Frustrated", "Love Me Not.mp3", "Love Me Not"),
      createTrack(PRIMARY_LAYER, "Frustrated", "That's So True.mp3", "That's So True"),
      createTrack(PRIMARY_LAYER, "Frustrated", "Too Sweet.mp3", "Too Sweet"),
    ],
  },
  Tired: {
    folder: "Tired",
    libraryKey: createLibraryKey(PRIMARY_LAYER, "Tired"),
    tracks: [
      createTrack(PRIMARY_LAYER, "Tired", "Yellow.mp3", "Yellow"),
      createTrack(PRIMARY_LAYER, "Tired", "What A Wonderful World.mp3", "What A Wonderful World"),
      createTrack(PRIMARY_LAYER, "Tired", "The Scientist.mp3", "The Scientist"),
      createTrack(PRIMARY_LAYER, "Tired", "Something Just Like This.mp3", "Something Just Like This"),
      createTrack(PRIMARY_LAYER, "Tired", "Fly Me To The Moon.mp3", "Fly Me To The Moon"),
      createTrack(PRIMARY_LAYER, "Tired", "a million dreams.mp3", "A Million Dreams"),
      createTrack(PRIMARY_LAYER, "Tired", "Birds of a Feather.mp3", "Birds of a Feather"),
      createTrack(PRIMARY_LAYER, "Tired", "Count on Me.mp3", "Count on Me"),
      createTrack(PRIMARY_LAYER, "Tired", "Dandelions.mp3", "Dandelions"),
      createTrack(PRIMARY_LAYER, "Tired", "Sweet Creature.mp3", "Sweet Creature"),
    ],
  },
  Bored: {
    folder: "Bored",
    libraryKey: createLibraryKey(PRIMARY_LAYER, "Bored"),
    tracks: [
      createTrack(PRIMARY_LAYER, "Bored", "Viva La Vida.mp3", "Viva La Vida"),
      createTrack(PRIMARY_LAYER, "Bored", "the greatest show.mp3", "The Greatest Show"),
      createTrack(PRIMARY_LAYER, "Bored", "Larger Than Life.mp3", "Larger Than Life"),
      createTrack(PRIMARY_LAYER, "Bored", "i want it that way.mp3", "I Want It That Way"),
      createTrack(
        PRIMARY_LAYER,
        "Bored",
        "Don't Stop 'Til You Get Enough.mp3",
        "Don't Stop 'Til You Get Enough",
      ),
      createTrack(PRIMARY_LAYER, "Bored", "A Sky Full Of Stars.mp3", "A Sky Full Of Stars"),
      createTrack(PRIMARY_LAYER, "Bored", "APT..mp3", "APT."),
      createTrack(PRIMARY_LAYER, "Bored", "Espresso.mp3", "Espresso"),
      createTrack(PRIMARY_LAYER, "Bored", "Ordinary.mp3", "Ordinary"),
      createTrack(PRIMARY_LAYER, "Bored", "Shake It Off.mp3", "Shake It Off"),
      createTrack(PRIMARY_LAYER, "Bored", "Pink Pony Club.mp3", "Pink Pony Club"),
      createTrack(PRIMARY_LAYER, "Bored", "Levitating.mp3", "Levitating"),
    ],
  },
};

const SHIFT_LIBRARY = {
  gentle: {
    libraryKey: createLibraryKey(SHIFT_LAYER, "gentle"),
    tracks: [
      createTrack(SHIFT_LAYER, "gentle", "Ordinary.mp3", "Ordinary"),
      createTrack(SHIFT_LAYER, "gentle", "Die With A Smile.mp3", "Die With A Smile"),
      createTrack(SHIFT_LAYER, "gentle", "Birds Of A Feather.mp3", "Birds Of A Feather"),
      createTrack(SHIFT_LAYER, "gentle", "Beautiful Things.mp3", "Beautiful Things"),
      createTrack(SHIFT_LAYER, "gentle", "A Sky Full Of Stars.mp3", "A Sky Full Of Stars"),
      createTrack(SHIFT_LAYER, "gentle", "Lovely Day.mp3", "Lovely Day"),
      createTrack(SHIFT_LAYER, "gentle", "Wildflower.mp3", "Wildflower"),
    ],
  },
  reflective: {
    libraryKey: createLibraryKey(SHIFT_LAYER, "reflective"),
    tracks: [
      createTrack(SHIFT_LAYER, "reflective", "The Scientist.mp3", "The Scientist"),
      createTrack(SHIFT_LAYER, "reflective", "Shape Of My Heart.mp3", "Shape Of My Heart"),
      createTrack(SHIFT_LAYER, "reflective", "Human Nature.mp3", "Human Nature"),
      createTrack(SHIFT_LAYER, "reflective", "Fix You.mp3", "Fix You"),
      createTrack(SHIFT_LAYER, "reflective", "Back to Friends.mp3", "Back to Friends"),
      createTrack(SHIFT_LAYER, "reflective", "Love Me Not.mp3", "Love Me Not"),
      createTrack(SHIFT_LAYER, "reflective", "That's So True.mp3", "That's So True"),
      createTrack(SHIFT_LAYER, "reflective", "Too Sweet.mp3", "Too Sweet"),
    ],
  },
  groove: {
    libraryKey: createLibraryKey(SHIFT_LAYER, "groove"),
    tracks: [
      createTrack(SHIFT_LAYER, "groove", "Desce Vai.mp3", "Desce Vai"),
      createTrack(SHIFT_LAYER, "groove", "APT..mp3", "APT."),
      createTrack(SHIFT_LAYER, "groove", "Espresso.mp3", "Espresso"),
      createTrack(SHIFT_LAYER, "groove", "Manchild.mp3", "Manchild"),
      createTrack(SHIFT_LAYER, "groove", "Pink Pony Club.mp3", "Pink Pony Club"),
    ],
  },
};

const RETURN_LIBRARY = {
  gentle: {
    libraryKey: createLibraryKey(RETURN_LAYER, "gentle"),
    tracks: [
      createTrack(RETURN_LAYER, "gentle", "Three Little Birds.mp3", "Three Little Birds"),
      createTrack(RETURN_LAYER, "gentle", "Lovely Day.mp3", "Lovely Day"),
      createTrack(RETURN_LAYER, "gentle", "Here Comes The Sun.mp3", "Here Comes The Sun"),
      createTrack(RETURN_LAYER, "gentle", "Count on Me.mp3", "Count on Me"),
      createTrack(RETURN_LAYER, "gentle", "A Sky Full Of Stars.mp3", "A Sky Full Of Stars"),
      createTrack(RETURN_LAYER, "gentle", "Ordinary.mp3", "Ordinary"),
    ],
  },
  groove: {
    libraryKey: createLibraryKey(RETURN_LAYER, "groove"),
    tracks: [
      createTrack(RETURN_LAYER, "groove", "Skate.mp3", "Skate"),
      createTrack(RETURN_LAYER, "groove", "Levitating.mp3", "Levitating"),
      createTrack(RETURN_LAYER, "groove", "Leave the Door Open.mp3", "Leave the Door Open"),
      createTrack(RETURN_LAYER, "groove", "Don't Start Now Lipa.mp3", "Don't Start Now"),
      createTrack(RETURN_LAYER, "groove", "CUFF IT.mp3", "CUFF IT"),
      createTrack(RETURN_LAYER, "groove", "About Damn Time.mp3", "About Damn Time"),
      createTrack(RETURN_LAYER, "groove", "24K Magic.mp3", "24K Magic"),
      createTrack(RETURN_LAYER, "groove", "APT..mp3", "APT."),
      createTrack(RETURN_LAYER, "groove", "Espresso.mp3", "Espresso"),
      createTrack(RETURN_LAYER, "groove", "Manchild.mp3", "Manchild"),
      createTrack(RETURN_LAYER, "groove", "Pink Pony Club.mp3", "Pink Pony Club"),
    ],
  },
  energetic: {
    libraryKey: createLibraryKey(RETURN_LAYER, "energetic"),
    tracks: [
      createTrack(RETURN_LAYER, "energetic", "Shadow.mp3", "Shadow"),
      createTrack(RETURN_LAYER, "energetic", "RAYELO.mp3", "RAYELO"),
      createTrack(RETURN_LAYER, "energetic", "RAVE.mp3", "RAVE"),
      createTrack(RETURN_LAYER, "energetic", "NEON BLADE.mp3", "NEON BLADE"),
      createTrack(RETURN_LAYER, "energetic", "MURDER IN MY MIND.mp3", "MURDER IN MY MIND"),
      createTrack(RETURN_LAYER, "energetic", "MONTAGEM KURO.mp3", "MONTAGEM KURO"),
      createTrack(RETURN_LAYER, "energetic", "METAMORPHOSIS.mp3", "METAMORPHOSIS"),
      createTrack(RETURN_LAYER, "energetic", "KILLKA.mp3", "KILLKA"),
      createTrack(RETURN_LAYER, "energetic", "Close Eyes.mp3", "Close Eyes"),
      createTrack(RETURN_LAYER, "energetic", "MONTAGEM DELIRIO.mp3", "MONTAGEM DELIRIO"),
      createTrack(RETURN_LAYER, "energetic", "MONTAGEM ELDER.mp3", "MONTAGEM ELDER"),
      createTrack(RETURN_LAYER, "energetic", "MONTAGEM PEGADORA.mp3", "MONTAGEM PEGADORA"),
      createTrack(RETURN_LAYER, "energetic", "MONTAGEM TACA.mp3", "MONTAGEM TACA"),
      createTrack(RETURN_LAYER, "energetic", "MONTAGEM URANIUM.mp3", "MONTAGEM URANIUM"),
      createTrack(RETURN_LAYER, "energetic", "MTG DIABOLICA.mp3", "MTG DIABOLICA"),
      createTrack(RETURN_LAYER, "energetic", "SEM DEMORA.mp3", "SEM DEMORA"),
    ],
  },
};

const SYSTEM_AUDIO = {
  completion: createSystemTrack("WAKE UP.mp3", "WAKE UP"),
};

const AUDIO_LIBRARY_TRACKS = {
  [MOOD_LIBRARY.Calm.libraryKey]: MOOD_LIBRARY.Calm.tracks,
  [MOOD_LIBRARY.Stressed.libraryKey]: MOOD_LIBRARY.Stressed.tracks,
  [MOOD_LIBRARY.Low.libraryKey]: MOOD_LIBRARY.Low.tracks,
  [MOOD_LIBRARY.Frustrated.libraryKey]: MOOD_LIBRARY.Frustrated.tracks,
  [MOOD_LIBRARY.Tired.libraryKey]: MOOD_LIBRARY.Tired.tracks,
  [MOOD_LIBRARY.Bored.libraryKey]: MOOD_LIBRARY.Bored.tracks,
  [SHIFT_LIBRARY.gentle.libraryKey]: SHIFT_LIBRARY.gentle.tracks,
  [SHIFT_LIBRARY.reflective.libraryKey]: SHIFT_LIBRARY.reflective.tracks,
  [SHIFT_LIBRARY.groove.libraryKey]: SHIFT_LIBRARY.groove.tracks,
  [RETURN_LIBRARY.gentle.libraryKey]: RETURN_LIBRARY.gentle.tracks,
  [RETURN_LIBRARY.groove.libraryKey]: RETURN_LIBRARY.groove.tracks,
  [RETURN_LIBRARY.energetic.libraryKey]: RETURN_LIBRARY.energetic.tracks,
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
    weights: [0.22, 0.5, 0.28],
    phases: [
      {
        id: "primary",
        label: "Settling",
        title: "Settle in.",
        note: "Take a moment.",
      },
      {
        id: "shift",
        label: "Shifting",
        title: "Let things soften.",
        note: "Keep breathing easy.",
      },
      {
        id: "return",
        label: "Returning",
        title: "Come back gently.",
        note: "No need to rush.",
      },
    ],
  },
  RELEASE: {
    label: "Release",
    weights: [0.25, 0.45, 0.3],
    phases: [
      {
        id: "primary",
        label: "Settling",
        title: "Let the tension settle.",
        note: "You do not have to hold it all.",
      },
      {
        id: "shift",
        label: "Shifting",
        title: "Ease into the next part.",
        note: "Give the edge some space.",
      },
      {
        id: "return",
        label: "Returning",
        title: "Return without pressure.",
        note: "You can move at your own pace.",
      },
    ],
  },
  LIFT: {
    label: "Lift",
    weights: [0.2, 0.45, 0.35],
    phases: [
      {
        id: "primary",
        label: "Settling",
        title: "Start where you are.",
        note: "A small lift can go a long way.",
      },
      {
        id: "shift",
        label: "Shifting",
        title: "Bring some energy back.",
        note: "Keep the pace light.",
      },
      {
        id: "return",
        label: "Returning",
        title: "Come back ready.",
        note: "Take this next step lightly.",
      },
    ],
  },
  FOCUS: {
    label: "Focus",
    weights: [0.24, 0.46, 0.3],
    phases: [
      {
        id: "primary",
        label: "Settling",
        title: "Settle in.",
        note: "Clear a little room.",
      },
      {
        id: "shift",
        label: "Shifting",
        title: "Give this moment your attention.",
        note: "One steady step at a time.",
      },
      {
        id: "return",
        label: "Returning",
        title: "Come back gently.",
        note: "You can carry the next step with you.",
      },
    ],
  },
  SHORT_RESET: {
    label: "Short reset",
    weights: [0.24, 0.46, 0.3],
    phases: [
      {
        id: "primary",
        label: "Settling",
        title: "Take a brief pause.",
        note: "Just enough time to slow down.",
      },
      {
        id: "shift",
        label: "Shifting",
        title: "Let things slow down.",
        note: "Keep it simple.",
      },
      {
        id: "return",
        label: "Returning",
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
const PROGRESS_RADIUS = 108;
const PROGRESS_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RADIUS;
const TEST_MODE = new URLSearchParams(window.location.search).has("phaseTest");
const TEST_TRACK_ADVANCE_MS = TEST_MODE ? 1200 : 0;
const RECENT_TRACK_STORAGE_KEY = "still_recent_tracks";
// How many recently-played identities to keep in persistent history.
// Kept at 20 so the window covers ~2 full rotations of the largest library
// without being so large that every track in a small pool is excluded.
const RECENT_TRACK_LIMIT = 20;
// Minimum candidates to keep available after history filtering.
// Raised to 4 so a pool of 8–14 tracks always has fresh choices.
const RECENT_TRACK_MIN_POOL = 4;
const AUDIO_DEBUG = false;

// ── Playback event types recorded in history ──────────────────────────────────
const PLAY_EVENT = {
  STARTED: "started",   // Audio actually began playing (canplay → playing)
  COMPLETED: "completed", // Track played to natural end (ended event)
  SKIPPED: "skipped",   // User or system advanced before natural end
  STOPPED: "stopped",   // Session ended / user quit while track was playing
  FAILED: "failed",    // Audio load/decode error
};
const PLAYBACK_HISTORY_KEY = "still_playback_history";
const PLAYBACK_HISTORY_LIMIT = 60; // max events kept in localStorage

/* ========================================
   STATE
======================================== */

const state = {
  mood: null,
  reason: null,
  duration: null,
  sessionType: null,
  sessionAudio: null,
  currentPhase: null,
  currentPhaseLibraryKey: null,
  phaseStartTime: null,
  phaseEndTime: null,
  phasePlan: [],
  phaseIndex: -1,
  sessionDurationSeconds: 0,
  currentTrack: null,
  currentTrackIndex: -1,
  currentTrackLibraryKey: null,
  currentTrackStarted: false,
  playbackToken: 0,
  shuffleQueue: [],
  shuffleQueueLibraryKey: null,
  playedThisCycle: [],
  remainingSeconds: 0,
  timer: null,
  isRunning: false,
  isPaused: false,
  sessionStatus: "idle",
  sessionId: 0,
  completionStarted: false,
  trackFailureCount: 0,
  failureHandledForToken: -1,
  audioUnavailable: false,
  failedTrackIds: new Set(),
  trackAdvanceTimer: null,
  trackAdvanceToken: 0,
  recentTrackIds: loadRecentTrackIds(),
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
const moodButtons = document.querySelectorAll(".mood-tile");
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
const activeBackButton = document.getElementById("active-back-button");
const sessionWaveform = document.getElementById("session-waveform");
const phaseTitle = document.getElementById("phase-title");
const phaseNote = document.getElementById("phase-note");
const phaseReflection = document.getElementById("phase-reflection");
const phaseCopy = document.querySelector(".phase-copy");
const timerDisplay = document.getElementById("timer-display");
const progressCircle = document.getElementById("progress-circle");
const completeDuration = document.getElementById("complete-duration");
const pauseButton = document.getElementById("pause-button");
const endResetButton = document.getElementById("end-reset-button");
const doneButton = document.getElementById("done-button");
const playingStatus = document.getElementById("playing-status");
const nowPlayingTrack = document.querySelector(".now-playing strong");
const musicPlayer = document.getElementById("reset-music");
const completionPlayer = new Audio(SYSTEM_AUDIO.completion.src);

musicPlayer.preload = "auto";
musicPlayer.volume = DEFAULT_VOLUME;
completionPlayer.preload = "auto";
completionPlayer.volume = DEFAULT_VOLUME;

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
      .map((item) => normalizeTrackIdentity(item))
      .filter((item) => item.length > 0)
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

// ── Structured playback history (Phase 4) ─────────────────────────────────────
// Each entry: { id: string, event: PLAY_EVENT.*, ts: number }
// Only STARTED events are used for repetition-prevention (recent track IDs
// derive from the recent-track store, not from the full history).
// The full history is kept for diagnostics / future personalisation.

function loadPlaybackHistory() {
  try {
    const raw = localStorage.getItem(PLAYBACK_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (e) =>
          e &&
          typeof e.id === "string" &&
          typeof e.event === "string" &&
          typeof e.ts === "number",
      )
      .slice(0, PLAYBACK_HISTORY_LIMIT);
  } catch {
    return [];
  }
}

function appendPlaybackEvent(trackId, event) {
  if (!trackId || !event) return;
  try {
    const history = loadPlaybackHistory();
    history.unshift({ id: trackId, event, ts: Date.now() });
    localStorage.setItem(
      PLAYBACK_HISTORY_KEY,
      JSON.stringify(history.slice(0, PLAYBACK_HISTORY_LIMIT)),
    );
  } catch {
    // Storage failures must never interrupt playback.
  }
}

function getTrackIdentifier(track) {
  if (!track) {
    return "";
  }

  return track.identity || normalizeTrackIdentity(track.title || track.src);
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
  return AUDIO_LIBRARY_TRACKS[libraryKey] || [];
}

function getPrimaryLibraryKeyForMood(mood) {
  const definition = getMoodDefinition(mood || DEFAULT_MOOD) || getMoodDefinition(DEFAULT_MOOD);

  return definition?.libraryKey || MOOD_LIBRARY[DEFAULT_MOOD].libraryKey;
}

function resolveShiftLibraryKey(mood, reason, sessionType, duration) {
  switch (mood) {
    case "Bored":
      return SHIFT_LIBRARY.groove.libraryKey;
    case "Frustrated":
      return sessionType === "RELEASE"
        ? SHIFT_LIBRARY.reflective.libraryKey
        : SHIFT_LIBRARY.groove.libraryKey;
    case "Low":
      return SHIFT_LIBRARY.reflective.libraryKey;
    case "Tired":
      return SHIFT_LIBRARY.gentle.libraryKey;
    case "Stressed":
      return reason === "School" || reason === "Work" || reason === "Deadlines"
        ? SHIFT_LIBRARY.reflective.libraryKey
        : SHIFT_LIBRARY.gentle.libraryKey;
    case "Calm":
    default:
      return duration <= 5 ? SHIFT_LIBRARY.gentle.libraryKey : SHIFT_LIBRARY.gentle.libraryKey;
  }
}

function resolveReturnLibraryKey(mood, reason, duration, sessionType) {
  switch (mood) {
    case "Bored":
      return duration >= 20 || sessionType === "LIFT"
        ? RETURN_LIBRARY.energetic.libraryKey
        : RETURN_LIBRARY.groove.libraryKey;
    case "Frustrated":
      return RETURN_LIBRARY.groove.libraryKey;
    case "Low":
      return RETURN_LIBRARY.gentle.libraryKey;
    case "Tired":
      return RETURN_LIBRARY.gentle.libraryKey;
    case "Stressed":
      return duration >= 20 && sessionType !== "SHORT_RESET"
        ? RETURN_LIBRARY.groove.libraryKey
        : RETURN_LIBRARY.gentle.libraryKey;
    case "Calm":
    default:
      return duration <= 5 ? RETURN_LIBRARY.gentle.libraryKey : RETURN_LIBRARY.groove.libraryKey;
  }
}

function buildSessionAudio(mood, reason, duration, sessionType) {
  const primaryLibraryKey = getPrimaryLibraryKeyForMood(mood);
  const shiftLibraryKey = resolveShiftLibraryKey(mood, reason, sessionType, duration);
  const returnLibraryKey = resolveReturnLibraryKey(mood, reason, duration, sessionType);

  return {
    primary: {
      layer: PRIMARY_LAYER,
      libraryKey: primaryLibraryKey,
      tracks: getTracksForLibraryKey(primaryLibraryKey),
    },
    shift: {
      layer: SHIFT_LAYER,
      libraryKey: shiftLibraryKey,
      tracks: getTracksForLibraryKey(shiftLibraryKey),
    },
    return: {
      layer: RETURN_LAYER,
      libraryKey: returnLibraryKey,
      tracks: getTracksForLibraryKey(returnLibraryKey),
    },
  };
}

function getPhaseAudioDefinition(phaseId = state.currentPhase) {
  return state.sessionAudio ? state.sessionAudio[phaseId] || null : null;
}

function getCurrentPhaseLibraryKey(phaseId = state.currentPhase) {
  const phaseAudio = getPhaseAudioDefinition(phaseId);

  if (phaseAudio?.libraryKey) {
    return phaseAudio.libraryKey;
  }

  return getPrimaryLibraryKeyForMood(state.mood);
}

function isCatalogTrackPlayable(track) {
  if (STILL_CATALOG && typeof STILL_CATALOG.isTrackPlayable === "function") {
    return STILL_CATALOG.isTrackPlayable(track);
  }
  return Boolean(track && track.playable !== false && track.src);
}

function buildTrackPool(tracks, options = {}) {
  const {
    avoidTrackIdentity = null,
    recentTrackIds = [],
    useRecentHistory = false,
    failedTrackIds = new Set(),
    style = null,
    strictStyle = false,
    phase = null,
    mood = null,
  } = options;

  const playableTracks = [];
  const seenTrackIds = new Set();

  tracks.forEach((track) => {
    const trackId = getTrackIdentifier(track);

    if (
      isCatalogTrackPlayable(track) &&
      trackId &&
      !failedTrackIds.has(trackId) &&
      !seenTrackIds.has(trackId)
    ) {
      seenTrackIds.add(trackId);
      playableTracks.push(track);
    }
  });

  if (!playableTracks.length) {
    return [];
  }

  let candidates = playableTracks.slice();

  // Optional verified style filter; distinguishes unavailable style from playback failure.
  if (style && style !== "unknown") {
    const styleMatches = candidates.filter(
      (track) => Array.isArray(track.styles) && track.styles.includes(style),
    );
    if (styleMatches.length > 0) {
      candidates = styleMatches;
    } else if (strictStyle) {
      if (typeof state === "object" && state) {
        state.lastSelectionNote = "style_unavailable";
      }
      return [];
    }
  }

  // Softly narrow by verified phase suitability when metadata is present,
  // preserving tracks with unknown/empty phase metadata and keeping enough
  // candidates for repetition prevention.
  if (phase && candidates.length > 1) {
    const minKeep = Math.min(RECENT_TRACK_MIN_POOL, candidates.length);
    const phaseMatches = candidates.filter(
      (track) =>
        !Array.isArray(track.phases) ||
        track.phases.length === 0 ||
        track.phases.includes(phase),
    );
    if (phaseMatches.length >= minKeep) {
      candidates = phaseMatches;
    }
  }

  // Softly narrow by verified mood suitability when metadata is present,
  // only when enough candidates remain to avoid tiny-pool repetition.
  if (mood && candidates.length > 1) {
    const minKeep = Math.min(RECENT_TRACK_MIN_POOL, candidates.length);
    const moodMatches = candidates.filter(
      (track) =>
        !Array.isArray(track.moods) ||
        track.moods.length === 0 ||
        track.moods.includes(mood),
    );
    if (moodMatches.length >= minKeep) {
      candidates = moodMatches;
    }
  }

  if (avoidTrackIdentity && candidates.length > 1) {
    const withoutAvoidTrack = candidates.filter(
      (track) => getTrackIdentifier(track) !== avoidTrackIdentity,
    );

    if (withoutAvoidTrack.length > 0) {
      candidates = withoutAvoidTrack;
    }
  }

  if (useRecentHistory && candidates.length > 1) {
    const recentSet = new Set(recentTrackIds);
    const withoutRecentTracks = candidates.filter(
      (track) => !recentSet.has(getTrackIdentifier(track)),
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

        if (trackId === avoidTrackIdentity) {
          continue;
        }

        const track = candidates.find((item) => getTrackIdentifier(item) === trackId);

        if (
          track &&
          !restored.some((item) => getTrackIdentifier(item) === getTrackIdentifier(track))
        ) {
          restored.push(track);
        }
      }

      candidates = restored;
    }
  }

  return candidates;
}

function buildShuffleQueue(libraryKey, options = {}) {
  const desiredLibraryKey = libraryKey || getCurrentPhaseLibraryKey();
  const recentTrackIds = loadRecentTrackIds();
  const primaryTracks = getTracksForLibraryKey(desiredLibraryKey);
  const pool = buildTrackPool(primaryTracks, {
    avoidTrackIdentity: options.avoidTrackIdentity || null,
    recentTrackIds,
    useRecentHistory: Boolean(options.useRecentHistory),
    failedTrackIds: state.failedTrackIds,
    style: options.style || null,
    strictStyle: Boolean(options.strictStyle),
    phase: options.phase || state.currentPhase || null,
    mood: options.mood || state.mood || null,
  });

  if (pool.length > 0) {
    return {
      libraryKey: desiredLibraryKey,
      queue: shuffleArray(pool),
    };
  }

  return {
    libraryKey: desiredLibraryKey,
    queue: [],
  };
}

function prepareShuffleQueue(options = {}) {
  const { libraryKey, queue } = buildShuffleQueue(options.libraryKey, options);

  state.shuffleQueue = queue;
  state.shuffleQueueLibraryKey = queue.length > 0 ? libraryKey : null;
  state.playedThisCycle = [];

  if (queue.length > 1 && options.avoidTrackIdentity) {
    const firstTrackId = getTrackIdentifier(queue[0]);

    if (firstTrackId === options.avoidTrackIdentity) {
      const swapIndex = 1 + Math.floor(Math.random() * (queue.length - 1));
      [queue[0], queue[swapIndex]] = [queue[swapIndex], queue[0]];
    }
  }

  if (AUDIO_DEBUG) {
    console.info("[CALMM audio] queue", {
      phase: state.currentPhase,
      library: libraryKey,
      size: queue.length,
      recentExcluded: options.useRecentHistory !== false,
    });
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
  if (
    !TEST_MODE ||
    state.sessionStatus !== "active" ||
    !state.isRunning ||
    state.isPaused ||
    !state.currentTrack
  ) {
    return;
  }

  clearTrackAdvanceTimer();

  const token = state.trackAdvanceToken;

  state.trackAdvanceTimer = setTimeout(() => {
    if (
      token !== state.trackAdvanceToken ||
      state.sessionStatus !== "active" ||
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
  appendPlaybackEvent(trackId, PLAY_EVENT.STARTED);
  scheduleTrackAdvanceTimer();
}

function registerTrackCompleted(track) {
  if (!track) return;
  appendPlaybackEvent(getTrackIdentifier(track), PLAY_EVENT.COMPLETED);
}

function registerTrackSkipped(track) {
  if (!track) return;
  // Only record a skip when the track had actually started (guard against
  // recording a skip for a track that never played).
  if (state.currentTrackStarted) {
    appendPlaybackEvent(getTrackIdentifier(track), PLAY_EVENT.SKIPPED);
  }
}

function registerTrackStopped(track) {
  if (!track) return;
  if (state.currentTrackStarted) {
    appendPlaybackEvent(getTrackIdentifier(track), PLAY_EVENT.STOPPED);
  }
}

function registerTrackFailed(track) {
  if (!track) return;
  // Do NOT record failed tracks in recentTrackIds — a failed track was
  // never actually heard, so it must remain eligible after failedTrackIds
  // is cleared.
  appendPlaybackEvent(getTrackIdentifier(track), PLAY_EVENT.FAILED);
}

function getTrackIndexInLibrary(track, libraryKey) {
  const tracks = getTracksForLibraryKey(libraryKey);

  return tracks.findIndex(
    (item) => getTrackIdentifier(item) === getTrackIdentifier(track),
  );
}

function ensureShuffleQueue(options = {}) {
  const desiredLibraryKey = options.libraryKey || getCurrentPhaseLibraryKey();

  if (
    !state.shuffleQueue.length ||
    state.shuffleQueueLibraryKey !== desiredLibraryKey
  ) {
    return prepareShuffleQueue({
      ...options,
      libraryKey: desiredLibraryKey,
    });
  }

  return true;
}

function clearShuffleState() {
  state.shuffleQueue = [];
  state.shuffleQueueLibraryKey = null;
  state.playedThisCycle = [];
  state.currentTrackStarted = false;
  state.failedTrackIds.clear();
  state.trackFailureCount = 0;
  state.failureHandledForToken = -1;
  state.audioUnavailable = false;
  clearTrackAdvanceTimer();
}

function playNextTrackFromQueue(options = {}) {
  if (state.sessionStatus !== "active" || !state.isRunning || state.isPaused) {
    return false;
  }

  const shouldUseRecentHistory = Boolean(options.useRecentHistory);
  const avoidTrackIdentity =
    options.avoidTrackIdentity || getTrackIdentifier(state.currentTrack) || null;
  const desiredLibraryKey = options.libraryKey || getCurrentPhaseLibraryKey();

  if (
    !ensureShuffleQueue({
      libraryKey: desiredLibraryKey,
      useRecentHistory: shouldUseRecentHistory,
      avoidTrackIdentity,
    })
  ) {
    return false;
  }

  const nextTrack = state.shuffleQueue.shift();

  if (!nextTrack) {
    return false;
  }

  // If we are advancing away from a track that started and did not complete
  // naturally (ended event), record it as skipped.
    if (options.fromNaturalEnd !== true && state.currentTrack && state.currentTrackStarted) {
      registerTrackSkipped(state.currentTrack);
    }

    const currentLibraryKey = state.shuffleQueueLibraryKey;
    const trackIndex = getTrackIndexInLibrary(nextTrack, currentLibraryKey);

    if (AUDIO_DEBUG) {
      console.info("[CALMM audio] selected", {
        phase: state.currentPhase,
        library: currentLibraryKey,
        queueSize: state.shuffleQueue.length,
        track: nextTrack.title,
        identity: getTrackIdentifier(nextTrack),
      });
    }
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
    pauseButton.innerHTML = isPaused
      ? '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" style="margin-left: 3px;"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86z"/></svg>'
      : '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
    pauseButton.setAttribute(
      "aria-label",
      isPaused ? "Resume session" : "Pause session",
    );
  }

  function animatePhaseChange() {
    phaseCopy.classList.remove("phase-change");

    requestAnimationFrame(() => {
      phaseCopy.classList.add("phase-change");
    });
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

    if (progressCircle) {
      progressCircle.style.strokeDasharray = String(PROGRESS_CIRCUMFERENCE);
      progressCircle.style.strokeDashoffset = String(offset);
    }

    const elapsedRatio = totalSeconds > 0 ? Math.max(0, Math.min(1, 1 - progress)) : 0;
    const waveform = sessionWaveform || document.getElementById("session-waveform");
    if (waveform) {
      waveform.style.setProperty("--progress-pct", `${(elapsedRatio * 100).toFixed(2)}%`);
      waveform.setAttribute("aria-valuenow", String(Math.round(elapsedRatio * 100)));
    }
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

    const previousPhase = state.currentPhase;
    const previousTrackIdentity = getTrackIdentifier(state.currentTrack) || null;
    const phaseChanged = Boolean(previousPhase && previousPhase !== phase.id);
    state.phaseIndex = index;
    state.currentPhase = phase.id;
    state.currentPhaseLibraryKey = getCurrentPhaseLibraryKey(phase.id);
    state.phaseStartTime = phase.startRemaining;
    state.phaseEndTime = phase.endRemaining;

    phaseTitle.textContent = phase.label;
    phaseNote.textContent = phase.note;
    phaseReflection.textContent = getReflectionForMood(state.mood, phase.id);

    if (phaseChanged) {
      animatePhaseChange();
    }

    if (phaseChanged && AUDIO_DEBUG) {
      console.info("[STILL] Phase transition:", `${previousPhase.toUpperCase()} → ${phase.id.toUpperCase()}`);
      console.info("[STILL] Active audio library:", state.currentPhaseLibraryKey);
    }

    if (
      state.sessionStatus === "active" &&
      state.isRunning &&
      (force || previousPhase !== phase.id || state.shuffleQueueLibraryKey !== state.currentPhaseLibraryKey)
    ) {
      if (phaseChanged) {
        // Keep the current song playing if audio is active. The next ended event
        // will build a queue from this newly active phase instead of the old phase.
        state.shuffleQueue = [];
        state.shuffleQueueLibraryKey = null;
        state.playedThisCycle = [];

        // If previous phase exhausted all tracks (audioUnavailable), allow recovery
        // when the new phase has genuinely different candidates available.
        if (state.audioUnavailable && !state.isPaused) {
          state.audioUnavailable = false;
          state.trackFailureCount = 0;
          const recovered = playNextTrackFromQueue({
            useRecentHistory: true,
            avoidTrackIdentity: previousTrackIdentity,
            libraryKey: state.currentPhaseLibraryKey,
          });
          if (!recovered) {
            enterAudioFallbackState();
          }
        }
      } else if (force) {
        prepareShuffleQueue({
          libraryKey: state.currentPhaseLibraryKey,
          useRecentHistory: true,
          avoidTrackIdentity: previousTrackIdentity,
        });
      }
    }
  }

  function syncPhaseFromRemaining(force = false) {
    if (state.sessionStatus !== "active" || !state.isRunning) {
      return;
    }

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
        description: `A calm ${durationLabel} reset to make a little room before you return.`,
      };
    }

    if (mood === "Frustrated" && reason === "Work") {
      return {
        title: "Let's give your mind some space.",
        description: `A ${durationLabel} reset to step away and come back gently.`,
      };
    }

    if (mood === "Tired" && reason === "Lack of sleep") {
      return {
        title: "You can rest for a while.",
        description: `A gentle ${durationLabel} reset with time to rest and return.`,
      };
    }

    if (mood === "Bored" && reason === "Something uplifting") {
      return {
        title: "Let's change the energy.",
        description: `A lighter ${durationLabel.toLowerCase()} reset to shift the energy.`,
      };
    }

    if (sessionType === "FOCUS") {
      return {
        title: "Give this moment your attention.",
        description: `A steady ${durationLabel.toLowerCase()} reset for the next step.`,
      };
    }

    if (sessionType === "RELEASE") {
      return {
        title: "Let's give your mind some space.",
        description: `A ${durationLabel} reset to step away and come back gently.`,
      };
    }

    if (sessionType === "LIFT") {
      return {
        title: "Let's change the energy.",
        description: `A lighter ${durationLabel.toLowerCase()} reset to change the energy.`,
      };
    }

    if (sessionType === "SHORT_RESET") {
      return {
        title: "Let's take a brief pause.",
        description: `A short ${durationLabel.toLowerCase()} reset to settle and return.`,
      };
    }

    return {
      title: "Let's slow things down.",
      description: "We'll start quietly, shift the energy, then bring you back.",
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
    if (!track || track.playable === false) {
      return null;
    }

    state.currentTrackStarted = false;
    state.playbackToken += 1;
    state.failureHandledForToken = -1;
    state.audioUnavailable = false;
    state.currentTrackLibraryKey = libraryKey;

    musicPlayer.src = track.src;
    musicPlayer.load();
    musicPlayer.volume = DEFAULT_VOLUME;
    musicPlayer.currentTime = 0;

    updateNowPlaying(track, index);

    return track;
  }

  function playCurrentTrack(playbackToken = state.playbackToken) {
    const playPromise = musicPlayer.play();

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (
          playbackToken === state.playbackToken &&
          state.sessionStatus === "active" &&
          state.isRunning &&
          !state.isPaused
        ) {
          handleTrackFailure(playbackToken);
        }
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

    // If a track was actually playing when we stop, record it as stopped
    // (session ended / user quit). This is distinct from a natural completion.
    if (state.currentTrack && state.currentTrackStarted && state.sessionStatus === "active") {
      registerTrackStopped(state.currentTrack);
    }

    musicPlayer.pause();
    state.playbackToken += 1;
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

      function enterAudioFallbackState() {
        clearTrackAdvanceTimer();
        musicPlayer.pause();
        state.playbackToken += 1;
        musicPlayer.volume = DEFAULT_VOLUME;
        musicPlayer.removeAttribute("src");
        musicPlayer.load();

        state.currentTrack = null;
        state.currentTrackIndex = -1;
        state.currentTrackLibraryKey = null;
        state.currentTrackStarted = false;
        state.audioUnavailable = true;
        state.shuffleQueue = [];
        state.shuffleQueueLibraryKey = null;

        setPlayingStatus("Audio unavailable");
        nowPlayingTrack.textContent = "Continuing in quiet mode";
      }

      function getUniquePlayableCount(tracks) {
        const ids = new Set();
        tracks.forEach((track) => {
          const id = getTrackIdentifier(track);
          if (isCatalogTrackPlayable(track) && id) {
            ids.add(id);
          }
        });
        return ids.size;
      }

      function handleTrackFailure(expectedToken = state.playbackToken) {
        if (state.sessionStatus !== "active" || !state.isRunning || state.isPaused) {
          return;
        }

        if (expectedToken !== state.playbackToken) {
          return;
        }

        if (state.failureHandledForToken === state.playbackToken) {
          return;
        }

        state.failureHandledForToken = state.playbackToken;

        const failedTrack = state.currentTrack;
        const failedTrackId = getTrackIdentifier(failedTrack);

        if (failedTrackId) {
          state.failedTrackIds.add(failedTrackId);
          // Record failure but do NOT add to recentTrackIds — a failed track was
          // never heard and must stay eligible if recovery occurs later.
          registerTrackFailed(failedTrack);
        }

        state.trackFailureCount += 1;

        const currentTracks = getTracksForLibraryKey(getCurrentPhaseLibraryKey());
        const uniqueCount = Math.max(getUniquePlayableCount(currentTracks), 1);

          if (state.trackFailureCount >= uniqueCount) {
            enterAudioFallbackState();
            return;
          }

            const startedNext = playNextTrackFromQueue({
              useRecentHistory: true,
              avoidTrackIdentity: failedTrackId || null,
              libraryKey: getCurrentPhaseLibraryKey(),
            });

            if(!startedNext) {
              enterAudioFallbackState();
            }
          }

function stopCompletionAudio() {
              completionPlayer.pause();
              completionPlayer.currentTime = 0;
            }

function playCompletionAudio(sessionId) {
              return new Promise((resolve) => {
                if (sessionId !== state.sessionId || state.completionStarted) {
                  resolve();
                  return;
                }

                state.completionStarted = true;
                stopCompletionAudio();
                completionPlayer.src = SYSTEM_AUDIO.completion.src;
                completionPlayer.currentTime = 0;

                const cleanup = () => {
                  completionPlayer.removeEventListener("ended", onEnded);
                  completionPlayer.removeEventListener("error", onError);
                };

                const onEnded = () => {
                  cleanup();
                  resolve();
                };

                const onError = () => {
                  cleanup();
                  resolve();
                };

                completionPlayer.addEventListener("ended", onEnded, { once: true });
                completionPlayer.addEventListener("error", onError, { once: true });

                completionPlayer
                  .play()
                  .catch(() => {
                    cleanup();
                    resolve();
                  });
              });
            }

function clearSessionState() {
              state.sessionType = null;
              state.sessionAudio = null;
              state.currentPhase = null;
              state.currentPhaseLibraryKey = null;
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
              state.sessionStatus = "idle";
              state.completionStarted = false;
            }

function clearSelectionState() {
              state.mood = null;
              state.reason = null;
              state.duration = null;
            }

function resetPhaseCopy() {
              phaseTitle.textContent = "Settling";
              phaseNote.textContent = "Take a moment.";
              phaseReflection.textContent = "";
            }

function resetSessionToHome() {
              stopTimerLoop();

              // Stop music BEFORE marking sessionStatus = "idle" so an active playing
              // track is accurately recorded as STOPPED.
              stopCompletionAudio();
              stopMusic(true);

              state.isRunning = false;
              state.isPaused = false;
              state.sessionStatus = "idle";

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
              const sessionAudio = buildSessionAudio(
                state.mood,
                state.reason,
                state.duration,
                sessionType,
              );

              stopCompletionAudio();
              cancelAnimationFrame(state.fadeFrame);
              state.fadeFrame = null;

              state.sessionId += 1;
              state.isRunning = true;
              state.isPaused = false;
              state.sessionStatus = "active";
              state.completionStarted = false;
              state.trackFailureCount = 0;
              state.sessionType = sessionType;
              state.sessionAudio = sessionAudio;
              state.phasePlan = phasePlan;
              state.sessionDurationSeconds = sessionDurationSeconds;
              state.remainingSeconds = sessionDurationSeconds;
              clearShuffleState();
              state.recentTrackIds = loadRecentTrackIds();

              nowPlayingTrack.textContent = `Preparing your ${formatDurationLabel(state.duration)} reset...`;
              setPlayingStatus("Preparing");

              syncPhaseFromRemaining(true);
              updateTimerDisplay();
              updateProgress();
              updatePauseButton(false);
              setPlayingStatus("Playing");

              showScreen(screens.active);
              playNextTrackFromQueue({
                useRecentHistory: true,
                avoidTrackIdentity: state.recentTrackIds[0] || null,
                libraryKey: getCurrentPhaseLibraryKey(),
              });

              startTimerLoop(state.sessionId);
            }

/* ========================================
   AUDIO EVENTS
======================================== */

musicPlayer.addEventListener("ended", () => {
              clearTrackAdvanceTimer();

              if (
                state.sessionStatus !== "active" ||
                !state.isRunning ||
                state.isPaused ||
                !state.currentTrackStarted ||
                (!musicPlayer.ended && !TEST_MODE)
              ) {
                return;
              }

              // Record completion before advancing to the next track.
              registerTrackCompleted(state.currentTrack);

              // Resolve the library at the moment the track ends. A phase may have
              // changed while this track was playing.
              playNextTrackFromQueue({
                useRecentHistory: true,
                avoidTrackIdentity: getTrackIdentifier(state.currentTrack) || null,
                libraryKey: getCurrentPhaseLibraryKey(),
                fromNaturalEnd: true,
              });
            });

          musicPlayer.addEventListener("error", () => {
            clearTrackAdvanceTimer();

            if (state.sessionStatus !== "active" || !state.isRunning || state.isPaused) {
              return;
            }

            handleTrackFailure(state.playbackToken);
          });

          musicPlayer.addEventListener("playing", () => {
            if (state.sessionStatus !== "active" || !state.isRunning || state.isPaused) {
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
              if (
                sessionId !== state.sessionId ||
                state.sessionStatus !== "active" ||
                !state.isRunning ||
                state.isPaused
              ) {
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
            if (sessionId !== state.sessionId || state.sessionStatus !== "active") {
              return;
            }

            // Invalidate every playback path before touching the audio element.
            state.sessionStatus = "finishing";
            state.isRunning = false;
            state.isPaused = false;
            stopTimerLoop();
            clearTrackAdvanceTimer();
            cancelAnimationFrame(state.fadeFrame);
            state.fadeFrame = null;
            state.shuffleQueue = [];
            state.shuffleQueueLibraryKey = null;
            stopMusic(true);

            updatePauseButton(false);
            setPlayingStatus("Playing");

            await playCompletionAudio(sessionId);

            if (sessionId !== state.sessionId) {
              return;
            }

            completeDuration.textContent = `${state.duration} MINUTES`;
            state.sessionStatus = "complete";
            showScreen(screens.complete);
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

          if (activeBackButton) {
            activeBackButton.addEventListener("click", () => {
              state.sessionId += 1;
              resetSessionToHome();
            });
          }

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

          function registerServiceWorker() {
            if (
              !("serviceWorker" in navigator) ||
              !["http:", "https:"].includes(window.location.protocol)
            ) {
              return;
            }

            navigator.serviceWorker
              .register("./service-worker.js", { updateViaCache: "none" })
              .catch(() => {
                // Offline/PWA support must never prevent the app from starting.
              });
          }

          registerServiceWorker();
