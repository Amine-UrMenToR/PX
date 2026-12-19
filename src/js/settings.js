// Settings and the Gemini key live in this browser only. Storage can be missing (private
// browsing) or throw, so every access is guarded and the app keeps working in memory.

const SETTINGS_KEY = 'snapaloud.settings.v2';
const GEMINI_KEY = 'snapaloud.geminiKey.v1';

// On a phone, answers must not blast out of the loudspeaker. A web page can't tell whether
// headphones are connected, so on phones reading starts only when the person taps ▶.
export const IS_PHONE = typeof navigator !== 'undefined' &&
  (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '') ||
   (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent || '')));

export const DEFAULTS = Object.freeze({
  lang: 'auto',        // auto | fr | en
  tier: 'fast',        // fast | smart
  mode: 'auto',        // auto | read | solve | explain | describe | ask
  course: '',          // the id of a course in courses.js, '' for any subject
  rate: 1,
  autoRead: !IS_PHONE,
  dictation: false,    // code read slowly, line by line, with indents: for typing it while listening
  codeVoice: 'mixed',  // mixed | answer | english: the voice of code words (an English voice for 'getElementById')
  repeat: 'once',      // off | once | loop: read the whole answer again when it ends
  voiceFr: '',
  voiceEn: '',
  claudeVoice: true,
  view: 'answer',      // answer | spoken
});

let memoryKey = '';

export function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return { ...DEFAULTS, ...(raw && typeof raw === 'object' ? raw : {}) };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(settings) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* memory only */ }
}

export function loadKey() {
  try { return localStorage.getItem(GEMINI_KEY) || memoryKey; } catch { return memoryKey; }
}

export function saveKey(key) {
  memoryKey = key || '';
  try {
    if (key) localStorage.setItem(GEMINI_KEY, key); else localStorage.removeItem(GEMINI_KEY);
  } catch { /* memory only */ }
}
