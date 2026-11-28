/* ========================================
   STILL — CATALOG SCHEMA, METADATA & ASSET PROVENANCE (Stage 2.0)
   Works in both browser (window.StillCatalog) and Node.js (module.exports).
   ======================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.StillCatalog = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // ── Controlled Vocabularies (Phase 2) ───────────────────────────────────────

  const STYLES = Object.freeze({
    POP: "pop",
    RNB_SOUL: "rnb_soul",
    JAZZ_STANDARD: "jazz_standard",
    INDIE_ALT: "indie_alt",
    ELECTRONIC_DANCE: "electronic_dance",
    PHONK_DRIFT: "phonk_drift",
    FUNK_DISCO: "funk_disco",
    ROCK_ALT: "rock_alt",
    ACOUSTIC_FOLK: "acoustic_folk",
    AMBIENT_CHILL: "ambient_chill",
    UNKNOWN: "unknown",
  });

  const PHASES = Object.freeze({
    PRIMARY: "primary",
    SHIFT: "shift",
    RETURN: "return",
  });

  const MOODS = Object.freeze({
    CALM: "Calm",
    STRESSED: "Stressed",
    LOW: "Low",
    FRUSTRATED: "Frustrated",
    TIRED: "Tired",
    BORED: "Bored",
  });

  const ENERGY_LEVELS = Object.freeze({
    VERY_LOW: "very_low",
    LOW: "low",
    MEDIUM: "medium",
    HIGH: "high",
    VERY_HIGH: "very_high",
    UNKNOWN: "unknown",
  });

  const EMOTIONAL_CHARACTERS = Object.freeze({
    SOOTHING: "soothing",
    WARM: "warm",
    NOSTALGIC: "nostalgic",
    MELANCHOLIC: "melancholic",
    REFLECTIVE: "reflective",
    HOPEFUL: "hopeful",
    UPLIFTING: "uplifting",
    GROOVY: "groovy",
    INTENSE: "intense",
    UNKNOWN: "unknown",
  });

  const LICENSE_STATUS = Object.freeze({
    VERIFIED_LICENSED: "verified_licensed",
    UNVERIFIED_LOCAL_ASSET: "unverified_local_asset",
    COMMERCIAL_RESTRICTED: "commercial_restricted",
    REQUIRES_PROVIDER_SDK: "requires_provider_sdk",
    UNKNOWN: "unknown",
  });

  const VERIFICATION_STATUS = Object.freeze({
    VERIFIED: "verified",
    PARTIAL: "partial",
    UNVERIFIED: "unverified",
    AMBIGUOUS: "ambiguous",
  });

  const AVAILABILITY_STATUS = Object.freeze({
    AVAILABLE: "available",
    EMPTY_FILE: "empty_file",
    MISSING_FILE: "missing_file",
    PROPOSED_ONLY: "proposed_only",
    UNAVAILABLE: "unavailable",
  });

  const VALID_STYLE_SET = new Set(Object.values(STYLES));
  const VALID_PHASE_SET = new Set(Object.values(PHASES));
  const VALID_MOOD_SET = new Set(Object.values(MOODS));
  const VALID_ENERGY_SET = new Set(Object.values(ENERGY_LEVELS));
  const VALID_EMOTION_SET = new Set(Object.values(EMOTIONAL_CHARACTERS));
  const VALID_LICENSE_SET = new Set(Object.values(LICENSE_STATUS));
  const VALID_VERIFICATION_SET = new Set(Object.values(VERIFICATION_STATUS));
  const VALID_AVAILABILITY_SET = new Set(Object.values(AVAILABILITY_STATUS));

  // ── Existing Catalog Metadata Registry (Phase 3) ────────────────────────────
  // Keyed by normalized identity. Only verified or honestly partial metadata is
  // stored; unknown fields remain "unknown" / null rather than fabricated.
  const TRACK_METADATA_BY_IDENTITY = Object.freeze({
    "what a wonderful world": {
      artist: "Louis Armstrong",
      styles: [STYLES.JAZZ_STANDARD],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.SOOTHING],
      moods: [MOODS.CALM, MOODS.STRESSED, MOODS.LOW, MOODS.TIRED],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.VERY_LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "fly me to the moon": {
      artist: "Frank Sinatra",
      styles: [STYLES.JAZZ_STANDARD],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.NOSTALGIC],
      moods: [MOODS.CALM, MOODS.STRESSED, MOODS.TIRED],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "la vie en rose": {
      artist: "Édith Piaf",
      styles: [STYLES.JAZZ_STANDARD],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.SOOTHING],
      moods: [MOODS.CALM],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.VERY_LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.PARTIAL,
    },
    "l o v e": {
      artist: "Nat King Cole",
      styles: [STYLES.JAZZ_STANDARD],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.HOPEFUL],
      moods: [MOODS.CALM],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "rock with you": {
      artist: "Michael Jackson",
      styles: [STYLES.RNB_SOUL, STYLES.FUNK_DISCO],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.CALM],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "human nature": {
      artist: "Michael Jackson",
      styles: [STYLES.RNB_SOUL, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE, EMOTIONAL_CHARACTERS.SOOTHING],
      moods: [MOODS.CALM, MOODS.STRESSED, MOODS.FRUSTRATED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "you rock my world": {
      artist: "Michael Jackson",
      styles: [STYLES.RNB_SOUL, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY],
      moods: [MOODS.FRUSTRATED],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "you are not alone": {
      artist: "Michael Jackson",
      styles: [STYLES.RNB_SOUL, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.SOOTHING, EMOTIONAL_CHARACTERS.HOPEFUL],
      moods: [MOODS.LOW],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.VERY_LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "don t stop til you get enough": {
      artist: "Michael Jackson",
      styles: [STYLES.FUNK_DISCO, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING, EMOTIONAL_CHARACTERS.GROOVY],
      moods: [MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "birds of a feather": {
      artist: "Billie Eilish",
      styles: [STYLES.POP, STYLES.INDIE_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.HOPEFUL],
      moods: [MOODS.CALM, MOODS.STRESSED, MOODS.TIRED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    wildflower: {
      artist: "Billie Eilish",
      styles: [STYLES.INDIE_ALT, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE, EMOTIONAL_CHARACTERS.MELANCHOLIC],
      moods: [MOODS.STRESSED, MOODS.LOW],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.VERY_LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    snooze: {
      artist: "SZA",
      styles: [STYLES.RNB_SOUL],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.SOOTHING, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.CALM],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    dandelions: {
      artist: "Ruth B.",
      styles: [STYLES.POP, STYLES.ACOUSTIC_FOLK],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.HOPEFUL],
      moods: [MOODS.CALM, MOODS.STRESSED, MOODS.LOW, MOODS.TIRED],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "golden hour": {
      artist: "JVKE",
      styles: [STYLES.POP, STYLES.INDIE_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.CALM, MOODS.STRESSED],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "until i found you": {
      artist: "Stephen Sanchez",
      styles: [STYLES.POP, STYLES.INDIE_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.NOSTALGIC, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.CALM],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    ordinary: {
      artist: "Alex Warren",
      styles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.CALM, MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT, PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    lovely: {
      artist: "Billie Eilish & Khalid",
      styles: [STYLES.INDIE_ALT, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.MELANCHOLIC, EMOTIONAL_CHARACTERS.REFLECTIVE],
      moods: [MOODS.LOW, MOODS.STRESSED],
      phases: [PHASES.SHIFT],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    yellow: {
      artist: "Coldplay",
      styles: [STYLES.ROCK_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.NOSTALGIC],
      moods: [MOODS.STRESSED, MOODS.TIRED],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "the scientist": {
      artist: "Coldplay",
      styles: [STYLES.ROCK_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.MELANCHOLIC, EMOTIONAL_CHARACTERS.REFLECTIVE],
      moods: [MOODS.STRESSED, MOODS.LOW, MOODS.FRUSTRATED, MOODS.TIRED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "fix you": {
      artist: "Coldplay",
      styles: [STYLES.ROCK_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.MELANCHOLIC, EMOTIONAL_CHARACTERS.HOPEFUL],
      moods: [MOODS.LOW],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "viva la vida": {
      artist: "Coldplay",
      styles: [STYLES.ROCK_ALT, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING, EMOTIONAL_CHARACTERS.HOPEFUL],
      moods: [MOODS.FRUSTRATED, MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "a sky full of stars": {
      artist: "Coldplay",
      styles: [STYLES.POP, STYLES.ELECTRONIC_DANCE],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING, EMOTIONAL_CHARACTERS.HOPEFUL],
      moods: [MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT, PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "something just like this": {
      artist: "The Chainsmokers & Coldplay",
      styles: [STYLES.POP, STYLES.ELECTRONIC_DANCE],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.HOPEFUL, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.TIRED],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "i want it that way": {
      artist: "Backstreet Boys",
      styles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.NOSTALGIC, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.STRESSED, MOODS.LOW, MOODS.BORED],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "larger than life": {
      artist: "Backstreet Boys",
      styles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "sweet creature": {
      artist: "Harry Styles",
      styles: [STYLES.ACOUSTIC_FOLK, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.SOOTHING, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.STRESSED, MOODS.TIRED],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.VERY_LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "that s so true": {
      artist: "Gracie Abrams",
      styles: [STYLES.POP, STYLES.INDIE_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE],
      moods: [MOODS.STRESSED, MOODS.FRUSTRATED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "back to friends": {
      artist: "sombr",
      styles: [STYLES.INDIE_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.MELANCHOLIC, EMOTIONAL_CHARACTERS.REFLECTIVE],
      moods: [MOODS.LOW, MOODS.FRUSTRATED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "medium",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "beautiful things": {
      artist: "Benson Boone",
      styles: [STYLES.POP, STYLES.ROCK_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE, EMOTIONAL_CHARACTERS.HOPEFUL],
      moods: [MOODS.LOW, MOODS.FRUSTRATED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "count on me": {
      artist: "Bruno Mars",
      styles: [STYLES.POP, STYLES.ACOUSTIC_FOLK],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.HOPEFUL],
      moods: [MOODS.LOW, MOODS.TIRED],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "24k magic": {
      artist: "Bruno Mars",
      styles: [STYLES.FUNK_DISCO, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "leave the door open": {
      artist: "Silk Sonic",
      styles: [STYLES.RNB_SOUL],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.CALM, MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    skate: {
      artist: "Silk Sonic",
      styles: [STYLES.RNB_SOUL, STYLES.FUNK_DISCO],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "shape of my heart": {
      artist: "Sting",
      styles: [STYLES.ROCK_ALT, STYLES.ACOUSTIC_FOLK],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE, EMOTIONAL_CHARACTERS.MELANCHOLIC],
      moods: [MOODS.FRUSTRATED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.PARTIAL,
    },
    "lose control": {
      artist: "Teddy Swims",
      styles: [STYLES.RNB_SOUL, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE],
      moods: [MOODS.FRUSTRATED],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "love me not": {
      artist: "Ravyn Lenae",
      styles: [STYLES.RNB_SOUL, STYLES.INDIE_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE],
      moods: [MOODS.FRUSTRATED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "medium",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "too sweet": {
      artist: "Hozier",
      styles: [STYLES.INDIE_ALT, STYLES.RNB_SOUL],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.REFLECTIVE],
      moods: [MOODS.FRUSTRATED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "a million dreams": {
      artist: "Ziv Zaifman, Hugh Jackman, Michelle Williams",
      styles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.HOPEFUL, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.TIRED],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "the greatest show": {
      artist: "Hugh Jackman & The Greatest Showman Ensemble",
      styles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING, EMOTIONAL_CHARACTERS.INTENSE],
      moods: [MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    apt: {
      artist: "ROSÉ & Bruno Mars",
      styles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING, EMOTIONAL_CHARACTERS.GROOVY],
      moods: [MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT, PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    espresso: {
      artist: "Sabrina Carpenter",
      styles: [STYLES.POP, STYLES.FUNK_DISCO],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT, PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    levitating: {
      artist: "Dua Lipa",
      styles: [STYLES.POP, STYLES.FUNK_DISCO],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING, EMOTIONAL_CHARACTERS.GROOVY],
      moods: [MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "don t start now lipa": {
      artist: "Dua Lipa",
      styles: [STYLES.POP, STYLES.FUNK_DISCO],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "pink pony club": {
      artist: "Chappell Roan",
      styles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING, EMOTIONAL_CHARACTERS.GROOVY],
      moods: [MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.SHIFT, PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "shake it off": {
      artist: "Taylor Swift",
      styles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.BORED],
      phases: [PHASES.PRIMARY, PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "cuff it": {
      artist: "Beyoncé",
      styles: [STYLES.RNB_SOUL, STYLES.FUNK_DISCO],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "about damn time": {
      artist: "Lizzo",
      styles: [STYLES.POP, STYLES.FUNK_DISCO],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "three little birds": {
      artist: "Bob Marley & The Wailers",
      styles: [STYLES.ACOUSTIC_FOLK],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.HOPEFUL, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.LOW, MOODS.TIRED, MOODS.CALM],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "here comes the sun": {
      artist: "The Beatles",
      styles: [STYLES.ACOUSTIC_FOLK, STYLES.ROCK_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.HOPEFUL, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.LOW, MOODS.TIRED, MOODS.CALM],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "lovely day": {
      artist: "Bill Withers",
      styles: [STYLES.RNB_SOUL],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.HOPEFUL, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.CALM, MOODS.LOW, MOODS.TIRED],
      phases: [PHASES.SHIFT, PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "die with a smile": {
      artist: "Lady Gaga & Bruno Mars",
      styles: [STYLES.POP, STYLES.RNB_SOUL],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.NOSTALGIC],
      moods: [MOODS.CALM, MOODS.LOW],
      phases: [PHASES.SHIFT],
      energy: ENERGY_LEVELS.LOW,
      familiarity: "high",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    // Phonk / energetic tracks (return/energetic)
    "close eyes": {
      artist: "DVRST",
      styles: [STYLES.PHONK_DRIFT, STYLES.ELECTRONIC_DANCE],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.INTENSE],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.VERY_HIGH,
      familiarity: "medium",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "murder in my mind": {
      artist: "Kordhell",
      styles: [STYLES.PHONK_DRIFT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.INTENSE],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.VERY_HIGH,
      familiarity: "medium",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    metamorphosis: {
      artist: "INTERWORLD",
      styles: [STYLES.PHONK_DRIFT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.INTENSE],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.VERY_HIGH,
      familiarity: "medium",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    rave: {
      artist: "Dxrk ダーク",
      styles: [STYLES.PHONK_DRIFT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.INTENSE],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.VERY_HIGH,
      familiarity: "medium",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    "neon blade": {
      artist: "MoonDeity",
      styles: [STYLES.PHONK_DRIFT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.INTENSE],
      moods: [MOODS.BORED],
      phases: [PHASES.RETURN],
      energy: ENERGY_LEVELS.VERY_HIGH,
      familiarity: "medium",
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
    },
    // Unverified / partial tracks — do not fabricate artists
    "give a little love": {
      artist: "unknown",
      styles: [STYLES.UNKNOWN],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UNKNOWN],
      moods: [],
      phases: [PHASES.PRIMARY],
      energy: ENERGY_LEVELS.UNKNOWN,
      familiarity: "unknown",
      verificationStatus: VERIFICATION_STATUS.UNVERIFIED,
    },
    manchild: {
      artist: "unknown",
      styles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY],
      moods: [MOODS.BORED],
      phases: [PHASES.SHIFT, PHASES.RETURN],
      energy: ENERGY_LEVELS.MEDIUM,
      familiarity: "unknown",
      verificationStatus: VERIFICATION_STATUS.PARTIAL,
    },
    "desce vai": {
      artist: "unknown",
      styles: [STYLES.ELECTRONIC_DANCE],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY],
      moods: [MOODS.BORED],
      phases: [PHASES.SHIFT],
      energy: ENERGY_LEVELS.HIGH,
      familiarity: "unknown",
      verificationStatus: VERIFICATION_STATUS.PARTIAL,
    },
  });

  // Known problematic local assets from audio-audit-report.json / filesystem check.
  // Lovely.mp3, MONTAGEM DELÍRIO.mp3, and MTG DIABÓLICA.mp3 were repaired in app.js;
  // only the 0-byte Die With A Smile.mp3 remains excluded as empty_file.
  const ASSET_ISSUES_BY_SRC = Object.freeze({
    "assets/audio/shift/gentle/Die With A Smile.mp3": AVAILABILITY_STATUS.EMPTY_FILE,
  });

  // ── Proposed Requested-Song Registry (Phase 4 / Stage 2.1) ──────────────────
  // Strictly excluded from playable catalog until assets & licensing are verified.
  const PROPOSED_SONG_REGISTRY = Object.freeze([
    {
      id: "proposed:bootyman_craig_david",
      recordingId: null,
      title: "Bootyman",
      artist: "Craig David",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.RNB_SOUL, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.BORED],
      energy: ENERGY_LEVELS.MEDIUM,
      evidence: "Confirmed Craig David R&B/pop track; upbeat groove.",
      suggestedPhases: [PHASES.SHIFT, PHASES.RETURN],
      licensingRoute: "Commercial streaming SDK (Spotify/Apple Music) or direct label license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:another_love_tom_odell",
      recordingId: null,
      title: "Another Love",
      artist: "Tom Odell",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.INDIE_ALT, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.MELANCHOLIC, EMOTIONAL_CHARACTERS.REFLECTIVE],
      moods: [MOODS.LOW, MOODS.STRESSED, MOODS.FRUSTRATED],
      energy: ENERGY_LEVELS.MEDIUM,
      evidence: "Piano-led indie ballad building in emotional intensity (2012, Columbia/ITNO).",
      suggestedPhases: [PHASES.PRIMARY, PHASES.SHIFT],
      licensingRoute: "Commercial streaming SDK (Spotify/Apple Music) or Sony Music sync/master license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:ordinary_alex_warren",
      recordingId: null,
      title: "Ordinary",
      artist: "Alex Warren",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.CALM, MOODS.LOW, MOODS.BORED],
      energy: ENERGY_LEVELS.MEDIUM,
      evidence: "Confirmed Alex Warren recording; melodic pop. Local dev asset exists without license.",
      suggestedPhases: [PHASES.PRIMARY, PHASES.SHIFT, PHASES.RETURN],
      licensingRoute: "Commercial streaming SDK or Atlantic Records / Warner Music license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:eternity_alex_warren",
      recordingId: null,
      title: "Eternity",
      artist: "Alex Warren",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.POP, STYLES.ACOUSTIC_FOLK],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.REFLECTIVE, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.CALM, MOODS.LOW],
      energy: ENERGY_LEVELS.LOW,
      evidence: "Confirmed Alex Warren recording; reflective pop ballad.",
      suggestedPhases: [PHASES.PRIMARY, PHASES.SHIFT],
      licensingRoute: "Commercial streaming SDK or Atlantic Records / Warner Music license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:carry_you_home_alex_warren",
      recordingId: null,
      title: "Carry You Home",
      artist: "Alex Warren",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.POP, STYLES.ACOUSTIC_FOLK],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.HOPEFUL, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.LOW, MOODS.TIRED, MOODS.CALM],
      energy: ENERGY_LEVELS.MEDIUM,
      evidence: "Confirmed Alex Warren (2024); warm, uplifting pop.",
      suggestedPhases: [PHASES.SHIFT, PHASES.RETURN],
      licensingRoute: "Commercial streaming SDK or Atlantic Records / Warner Music license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:photograph_ed_sheeran",
      recordingId: null,
      title: "Photograph",
      artist: "Ed Sheeran",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.ACOUSTIC_FOLK, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.NOSTALGIC, EMOTIONAL_CHARACTERS.WARM],
      moods: [MOODS.CALM, MOODS.LOW, MOODS.TIRED],
      energy: ENERGY_LEVELS.LOW,
      evidence: "Confirmed Ed Sheeran (2014, x); acoustic ballad suited to calm settling or gentle shift.",
      suggestedPhases: [PHASES.PRIMARY, PHASES.SHIFT],
      licensingRoute: "Commercial streaming SDK or Warner Music Group sync/master license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:something_just_like_this",
      recordingId: null,
      title: "Something Just Like This",
      artist: "The Chainsmokers & Coldplay",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.POP, STYLES.ELECTRONIC_DANCE],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.HOPEFUL, EMOTIONAL_CHARACTERS.UPLIFTING],
      evidence: "2017 collaboration; mid-tempo uplifting electronic pop. Local dev asset exists without license.",
      suggestedPhases: [PHASES.SHIFT, PHASES.RETURN],
      licensingRoute: "Commercial streaming SDK or Sony Music / Disruptor license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:billie_jean_michael_jackson",
      recordingId: null,
      title: "Billie Jean",
      artist: "Michael Jackson",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.POP, STYLES.FUNK_DISCO, STYLES.RNB_SOUL],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY],
      evidence: "1982 Thriller; iconic steady mid-tempo groove.",
      suggestedPhases: [PHASES.SHIFT, PHASES.RETURN],
      licensingRoute: "Commercial streaming SDK or Sony Music / MJJ Productions license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:smooth_criminal_michael_jackson",
      recordingId: null,
      title: "Smooth Criminal",
      artist: "Michael Jackson",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.POP, STYLES.FUNK_DISCO],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.GROOVY, EMOTIONAL_CHARACTERS.INTENSE],
      evidence: "1987 Bad; high-drive rhythmic pop.",
      suggestedPhases: [PHASES.RETURN],
      licensingRoute: "Commercial streaming SDK or Sony Music / MJJ Productions license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:her_jvke",
      recordingId: null,
      title: "Her",
      artist: "JVKE",
      ambiguous: false,
      ambiguityNotes: "Other artists have songs titled 'Her'; this entry specifically targets JVKE.",
      likelyStyles: [STYLES.POP, STYLES.INDIE_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.NOSTALGIC],
      evidence: "JVKE's melodic pop style; consistent with Golden Hour.",
      suggestedPhases: [PHASES.PRIMARY, PHASES.SHIFT],
      licensingRoute: "Commercial streaming SDK or AWAL / JVKE distribution license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:i_want_it_that_way_bsb",
      recordingId: null,
      title: "I Want It That Way",
      artist: "Backstreet Boys",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.NOSTALGIC, EMOTIONAL_CHARACTERS.WARM],
      evidence: "1999 Millennium; mid-tempo nostalgic pop. Local dev asset exists without license.",
      suggestedPhases: [PHASES.PRIMARY, PHASES.SHIFT],
      licensingRoute: "Commercial streaming SDK or Sony Music / Jive license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:just_the_way_you_are",
      recordingId: null,
      title: "Just the Way You Are",
      artist: "unknown",
      ambiguous: true,
      ambiguityNotes: "Major ambiguity between Bruno Mars (2010 pop) and Billy Joel (1977 soft rock/jazz ballad).",
      likelyStyles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.HOPEFUL],
      evidence: "Both recordings are warm/affirming; artist confirmation needed for exact style/phase.",
      suggestedPhases: [PHASES.PRIMARY, PHASES.RETURN],
      licensingRoute: "Confirm artist, then commercial streaming SDK or label license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.AMBIGUOUS,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:payphone_maroon5",
      recordingId: null,
      title: "Payphone",
      artist: "Maroon 5 ft. Wiz Khalifa",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.NOSTALGIC, EMOTIONAL_CHARACTERS.REFLECTIVE],
      evidence: "2012 Overexposed; mid-to-upbeat pop.",
      suggestedPhases: [PHASES.SHIFT, PHASES.RETURN],
      licensingRoute: "Commercial streaming SDK or Universal Music Group license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:theres_nothing_holdin_me_back",
      recordingId: null,
      title: "There's Nothing Holdin' Me Back",
      artist: "Shawn Mendes",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.POP, STYLES.ROCK_ALT],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.UPLIFTING, EMOTIONAL_CHARACTERS.GROOVY],
      evidence: "2017 Illuminate; upbeat, energetic return-phase pop.",
      suggestedPhases: [PHASES.RETURN],
      licensingRoute: "Commercial streaming SDK or Universal Music Group / Island license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:la_da_dee_cody_simpson",
      recordingId: null,
      title: "La Da Dee",
      artist: "Cody Simpson",
      ambiguous: false,
      ambiguityNotes: "Confirmed artist Cody Simpson (2013); exact version (studio vs acoustic) to confirm at licensing.",
      likelyStyles: [STYLES.POP, STYLES.ACOUSTIC_FOLK],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.WARM, EMOTIONAL_CHARACTERS.UPLIFTING],
      moods: [MOODS.CALM, MOODS.BORED],
      energy: ENERGY_LEVELS.MEDIUM,
      evidence: "2013 Surfers Paradise; light acoustic-pop.",
      suggestedPhases: [PHASES.SHIFT, PHASES.RETURN],
      licensingRoute: "Commercial streaming SDK or Warner Music Group license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
    {
      id: "proposed:somebody_that_i_used_to_know",
      recordingId: null,
      title: "Somebody That I Used to Know",
      artist: "Gotye ft. Kimbra",
      ambiguous: false,
      ambiguityNotes: null,
      likelyStyles: [STYLES.INDIE_ALT, STYLES.POP],
      emotionalCharacter: [EMOTIONAL_CHARACTERS.MELANCHOLIC, EMOTIONAL_CHARACTERS.REFLECTIVE],
      evidence: "2011 Making Mirrors; reflective indie-pop.",
      suggestedPhases: [PHASES.PRIMARY, PHASES.SHIFT],
      licensingRoute: "Commercial streaming SDK or Universal Music Group license.",
      permittedAudioAvailable: false,
      licenseStatus: LICENSE_STATUS.COMMERCIAL_RESTRICTED,
      verificationStatus: VERIFICATION_STATUS.VERIFIED,
      availabilityStatus: AVAILABILITY_STATUS.PROPOSED_ONLY,
      playable: false,
    },
  ]);

  // ── Helper / Validation / Asset Verification Functions (Phase 2 & 5) ────────

  function enrichTrackMetadata(track) {
    if (!track || typeof track !== "object") return track;
    const identity = track.identity || "";
    const meta = TRACK_METADATA_BY_IDENTITY[identity] || null;
    const assetIssue = ASSET_ISSUES_BY_SRC[track.src] || null;

    const availabilityStatus =
      track.availabilityStatus ||
      assetIssue ||
      (track.playable === false ? AVAILABILITY_STATUS.UNAVAILABLE : AVAILABILITY_STATUS.AVAILABLE);

    return {
      ...track,
      id: track.id || `${track.layer}/${track.folder}/${identity}`,
      recordingId: track.recordingId || null,
      artist: track.artist || (meta ? meta.artist : "unknown"),
      version: track.version || "unknown",
      durationSeconds: typeof track.durationSeconds === "number" ? track.durationSeconds : null,
      styles: Array.isArray(track.styles)
        ? track.styles
        : meta
          ? meta.styles.slice()
          : [STYLES.UNKNOWN],
      moods: Array.isArray(track.moods) ? track.moods : meta ? meta.moods.slice() : [],
      emotionalCharacter: Array.isArray(track.emotionalCharacter)
        ? track.emotionalCharacter
        : meta
          ? meta.emotionalCharacter.slice()
          : [EMOTIONAL_CHARACTERS.UNKNOWN],
      phases: Array.isArray(track.phases) ? track.phases : meta ? meta.phases.slice() : [],
      energy: track.energy || (meta ? meta.energy : ENERGY_LEVELS.UNKNOWN),
      familiarity: track.familiarity || (meta ? meta.familiarity : "unknown"),
      sourceAttribution: track.sourceAttribution || "local_dev_asset",
      licenseStatus: track.licenseStatus || LICENSE_STATUS.UNVERIFIED_LOCAL_ASSET,
      verificationStatus:
        track.verificationStatus ||
        (meta ? meta.verificationStatus : VERIFICATION_STATUS.UNVERIFIED),
      availabilityStatus,
    };
  }

  /**
   * Phase 5: Distinguishes metadata, audio file availability, technical
   * compatibility, permission to use, and permission for Still's experience.
   */
  function assessTrackAsset(track) {
    if (!track || typeof track !== "object") {
      return {
        hasMetadata: false,
        hasAudioFile: false,
        isTechnicallyCompatible: false,
        hasPlaybackPermission: false,
        hasExperiencePermission: false,
        devPlayable: false,
        productionPlayable: false,
      };
    }

    const hasMetadata = Boolean(
      track.title &&
      track.artist &&
      track.artist !== "unknown" &&
      track.verificationStatus !== VERIFICATION_STATUS.UNVERIFIED,
    );
    const hasAudioFile = Boolean(
      track.src &&
      track.availabilityStatus !== AVAILABILITY_STATUS.MISSING_FILE &&
      track.availabilityStatus !== AVAILABILITY_STATUS.EMPTY_FILE &&
      track.availabilityStatus !== AVAILABILITY_STATUS.PROPOSED_ONLY &&
      track.availabilityStatus !== AVAILABILITY_STATUS.UNAVAILABLE,
    );
    const isTechnicallyCompatible = hasAudioFile && track.playable !== false;
    const hasPlaybackPermission = track.licenseStatus === LICENSE_STATUS.VERIFIED_LICENSED;
    const hasExperiencePermission = hasPlaybackPermission && track.experiencePermitted !== false;

    return {
      hasMetadata,
      hasAudioFile,
      isTechnicallyCompatible,
      hasPlaybackPermission,
      hasExperiencePermission,
      devPlayable: isTechnicallyCompatible,
      productionPlayable: isTechnicallyCompatible && hasPlaybackPermission && hasExperiencePermission,
    };
  }

  /**
   * Runtime playability check for the app's current dev/local environment.
   * Excludes proposed-only songs, missing/empty assets, and unplayable tracks.
   */
  function isTrackPlayable(track) {
    if (!track || track.playable === false || !track.src) return false;
    if (
      track.availabilityStatus === AVAILABILITY_STATUS.PROPOSED_ONLY ||
      track.availabilityStatus === AVAILABILITY_STATUS.MISSING_FILE ||
      track.availabilityStatus === AVAILABILITY_STATUS.EMPTY_FILE ||
      track.availabilityStatus === AVAILABILITY_STATUS.UNAVAILABLE
    ) {
      return false;
    }
    return true;
  }

  function validateCatalogRecord(record) {
    const errors = [];
    if (!record || typeof record !== "object") {
      return { valid: false, errors: ["Record must be an object"] };
    }
    if (!record.id || typeof record.id !== "string") errors.push("Missing id");
    if (!record.title || typeof record.title !== "string") errors.push("Missing title");
    if (!Array.isArray(record.styles) || record.styles.some((s) => !VALID_STYLE_SET.has(s))) {
      errors.push("Invalid styles");
    }
    if (record.phases && (!Array.isArray(record.phases) || record.phases.some((p) => !VALID_PHASE_SET.has(p)))) {
      errors.push("Invalid phases");
    }
    if (record.moods && (!Array.isArray(record.moods) || record.moods.some((m) => !VALID_MOOD_SET.has(m)))) {
      errors.push("Invalid moods");
    }
    if (record.energy && !VALID_ENERGY_SET.has(record.energy)) errors.push("Invalid energy");
    if (
      record.emotionalCharacter &&
      (!Array.isArray(record.emotionalCharacter) ||
        record.emotionalCharacter.some((e) => !VALID_EMOTION_SET.has(e)))
    ) {
      errors.push("Invalid emotionalCharacter");
    }
    if (record.licenseStatus && !VALID_LICENSE_SET.has(record.licenseStatus)) {
      errors.push("Invalid licenseStatus");
    }
    if (record.verificationStatus && !VALID_VERIFICATION_SET.has(record.verificationStatus)) {
      errors.push("Invalid verificationStatus");
    }
    if (record.availabilityStatus && !VALID_AVAILABILITY_SET.has(record.availabilityStatus)) {
      errors.push("Invalid availabilityStatus");
    }
    return { valid: errors.length === 0, errors };
  }

  const CONDITION_CODES = Object.freeze({
    OK: "ok",
    NO_SUITABLE_TRACK: "no_suitable_track",
    METADATA_MISSING: "metadata_missing",
    ASSET_MISSING: "asset_missing",
    PLAYBACK_FAILED: "playback_failed",
    PERMISSION_UNAVAILABLE: "permission_unavailable",
  });

  function diagnoseTrackCondition(track, options = {}) {
    if (!track || typeof track !== "object") {
      return CONDITION_CODES.NO_SUITABLE_TRACK;
    }
    if (options.playbackFailed) {
      return CONDITION_CODES.PLAYBACK_FAILED;
    }
    if (
      track.availabilityStatus === AVAILABILITY_STATUS.MISSING_FILE ||
      track.availabilityStatus === AVAILABILITY_STATUS.EMPTY_FILE ||
      track.availabilityStatus === AVAILABILITY_STATUS.UNAVAILABLE ||
      !track.src
    ) {
      return CONDITION_CODES.ASSET_MISSING;
    }
    if (
      track.availabilityStatus === AVAILABILITY_STATUS.PROPOSED_ONLY ||
      (options.requireProductionPermission &&
        track.licenseStatus !== LICENSE_STATUS.VERIFIED_LICENSED)
    ) {
      return CONDITION_CODES.PERMISSION_UNAVAILABLE;
    }
    if (
      !track.artist ||
      track.artist === "unknown" ||
      track.verificationStatus === VERIFICATION_STATUS.UNVERIFIED
    ) {
      return CONDITION_CODES.METADATA_MISSING;
    }
    return CONDITION_CODES.OK;
  }

  return {
    STYLES,
    PHASES,
    MOODS,
    ENERGY_LEVELS,
    EMOTIONAL_CHARACTERS,
    LICENSE_STATUS,
    VERIFICATION_STATUS,
    AVAILABILITY_STATUS,
    CONDITION_CODES,
    TRACK_METADATA_BY_IDENTITY,
    PROPOSED_SONG_REGISTRY,
    enrichTrackMetadata,
    assessTrackAsset,
    isTrackPlayable,
    validateCatalogRecord,
    diagnoseTrackCondition,
  };
});
