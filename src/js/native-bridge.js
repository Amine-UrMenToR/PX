// The speech and prompt logic, packaged for the native iPhone app. The app loads the bundled
// file into JavaScriptCore and calls SnapSpeech.* from Swift, so spoken maths is identical in
// the web app and the iPhone app. No DOM, no network: pure functions only.

import { toSpeakable, latexToSpeech, answerReader, topicsOf } from './speechmath.js';
import { codeToSpeech } from './codespeech.js';
import { SpeechChunker } from './chunker.js';
import { detectLang, detectLangSure } from './lang-detect.js';
import { courseList } from './courses.js';
import { buildPrompt, buildCheck, readCheck, buildDecision } from './prompt.js';

/** The words a piece is read with, plus the voices of its code words (see spokenParts). */
const VOICES = new Set(['answer', 'mixed', 'english']);
/** Who says the English terms of a French answer: 'answer' (its voice), 'english', or unset (as code). */
const termVoiceOf = (v) => (v === 'answer' || v === 'english' ? v : undefined);
function piece(md, { text, slow, pause, segments, asides }) {
  const said = { md, text, slow, pause };
  if (segments) said.segments = segments;
  if (asides) said.asides = asides;
  return said;
}

/**
 * Splits a complete answer into spoken pieces: [{md, text, slow, pause, segments?, asides?}] (pause: seconds
 * to write, in dictation; segments: [{text, lang}] when code words are said by another voice; asides: the
 * words of the text that nobody writes, like what a sign looks like).
 */
function speakPieces(markdown, lang, dictation = false, codeVoice = 'answer', shapes = false, termVoice, course = '') {
  const voices = VOICES.has(codeVoice) ? codeVoice : 'answer';
  const terms = termVoiceOf(termVoice);
  const topics = topicsOf(markdown, course);
  const chunker = new SpeechChunker({ tables: true, prose: topics.prose });
  const pieces = chunker.push(String(markdown || '')).concat(chunker.flush());
  const out = [];
  for (const { md, parts } of answerReader()(pieces, lang, { ...topics, dictation: !!dictation, codeVoice: voices, shapes: !!shapes, termVoice: terms })) {
    for (const p of parts) out.push(piece(md, p));
  }
  return out;
}

/**
 * A streaming splitter usable from Swift: push(delta) → pieces as in speakPieces, once the language is known.
 * `course`: the chosen course (see topicsOf).
 * It waits until the answer's own words make the language clear (up to 600 characters) rather
 * than guessing from the phone's language, and switches once if an early guess proves wrong.
 */
function createStream(fixedLang, fallbackLang, dictation = false, codeVoice = 'answer', shapes = false, termVoice, course = '') {
  const chunker = new SpeechChunker({ tables: true, prose: topicsOf('', course).prose });
  const voices = VOICES.has(codeVoice) ? codeVoice : 'answer';
  const terms = termVoiceOf(termVoice);
  let lang = fixedLang === 'fr' || fixedLang === 'en' ? fixedLang : null;
  let sure = !!lang;
  let switched = false;
  let held = [];
  let seen = '';
  const read = answerReader();
  const fallback = fallbackLang === 'fr' ? 'fr' : 'en';
  const convert = (pieces, final) => {
    const out = [];
    const topics = topicsOf(seen, course);
    for (const { md, parts } of read(pieces, lang, { ...topics, dictation: !!dictation, codeVoice: voices, shapes: !!shapes, termVoice: terms }, final)) {
      for (const p of parts) out.push(piece(md, p));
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
    return convert(pieces, final);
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
  buildCheck,
  readCheck,
  buildDecision,
  courses: courseList,
  speakPieces,
  createStream,
};
