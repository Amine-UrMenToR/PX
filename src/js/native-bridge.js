// The speech and prompt logic, packaged for the native iPhone app. The app loads the bundled
// file into JavaScriptCore and calls SnapSpeech.* from Swift, so spoken maths is identical in
// the web app and the iPhone app. No DOM, no network: pure functions only.

import { toSpeakable, latexToSpeech, spokenParts, isLogicTopic } from './speechmath.js';
import { codeToSpeech } from './codespeech.js';
import { SpeechChunker } from './chunker.js';
import { detectLang, detectLangSure } from './lang-detect.js';
import { buildPrompt } from './prompt.js';

/** Splits a complete answer into spoken pieces: [{md, text, slow, pause}] (pause: seconds to write, in dictation) */
function speakPieces(markdown, lang, dictation = false) {
  const chunker = new SpeechChunker();
  const pieces = chunker.push(String(markdown || '')).concat(chunker.flush());
  const out = [];
  for (const md of pieces) {
    for (const { text, slow, pause } of spokenParts(md, lang, { dictation: !!dictation, logic: isLogicTopic(markdown) })) out.push({ md, text, slow, pause });
  }
  return out;
}

/**
 * A streaming splitter usable from Swift: push(delta) → [{md, text}] once the language is known.
 * It waits until the answer's own words make the language clear (up to 600 characters) rather
 * than guessing from the phone's language, and switches once if an early guess proves wrong.
 */
function createStream(fixedLang, fallbackLang, dictation = false) {
  const chunker = new SpeechChunker();
  let lang = fixedLang === 'fr' || fixedLang === 'en' ? fixedLang : null;
  let sure = !!lang;
  let switched = false;
  let held = [];
  let seen = '';
  const fallback = fallbackLang === 'fr' ? 'fr' : 'en';
  const convert = (pieces) => {
    const out = [];
    for (const md of pieces) {
      for (const { text, slow, pause } of spokenParts(md, lang, { dictation: !!dictation, logic: isLogicTopic(seen) })) out.push({ md, text, slow, pause });
    }
    return out;
  };
  const settle = (pieces, final) => {
    if (!lang) {
      held = held.concat(pieces);
      const clear = detectLangSure(seen);
      if (!clear && seen.length < 600 && !final) return [];
      lang = clear || detectLang(seen, fallback);
      sure = !!clear;
      pieces = held;
      held = [];
    } else if (!sure && !switched) {
      const clear = detectLangSure(seen);
      if (clear) { sure = true; if (clear !== lang) { lang = clear; switched = true; } }
    }
    return convert(pieces);
  };
  return {
    push(delta) { seen += String(delta || ''); return settle(chunker.push(String(delta || '')), false); },
    finish() { return settle(chunker.flush(), true); },
    language() { return lang || detectLang(seen, fallbackLang === 'fr' ? 'fr' : 'en'); },
  };
}

globalThis.SnapSpeech = {
  version: 1,
  toSpeakable,
  latexToSpeech,
  codeToSpeech,
  detectLang,
  buildPrompt,
  speakPieces,
  createStream,
};
