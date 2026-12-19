import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STRINGS, translate, uiLanguage } from '../src/js/i18n.js';
import { buildPrompt, languageRule } from '../src/js/prompt.js';

function keys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]));
}

test('every English interface string has a French translation and vice versa', () => {
  const en = keys(STRINGS.en).sort();
  const fr = keys(STRINGS.fr).sort();
  assert.deepEqual(fr, en);
  for (const k of en) {
    const vars = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join();
    assert.equal(vars(translate('fr', k)), vars(translate('en', k)), `placeholders differ for ${k}`);
  }
});

test('interface language follows the setting, then the device', () => {
  assert.equal(uiLanguage('fr', 'en-US'), 'fr');
  assert.equal(uiLanguage('en', 'fr-FR'), 'en');
  assert.equal(uiLanguage('auto', 'fr-CA'), 'fr');
  assert.equal(uiLanguage('auto', 'de-DE'), 'en');
});

test('prompts ask for spoken-friendly answers with LaTeX maths', () => {
  const { system, user } = buildPrompt({ mode: 'solve', lang: 'fr', uiLang: 'fr', question: '' });
  assert.match(system, /LaTeX/);
  assert.match(system, /in French/);
  assert.match(user, /Solve/);
  const q = buildPrompt({ mode: 'auto', lang: 'auto', uiLang: 'en', question: 'What is "x"?' });
  assert.match(q.user, /The person asks: "What is ”x”\?"/);
  assert.match(q.system, /French or English/);
  assert.match(languageRule('read', 'fr', 'fr'), /original language/);
});

test('proofs and solutions: one step per line, the reason only where it is needed, course notation', () => {
  const solve = buildPrompt({ mode: 'solve', lang: 'fr', uiLang: 'fr' }).system;
  assert.match(solve, /One step per line, in order/);
  assert.match(solve, /only if the step needs one, its justification in a few words in brackets/);
  assert.match(solve, /starts with what is assumed and ends with what was to be shown/);
  assert.match(solve, /\\neg \(also for a negation written ~\)/);
  assert.match(solve, /\\mathcal\{C\} for a script capital/);
  assert.match(buildPrompt({ mode: 'auto' }).user, /solution, a proof or lecture notes, read them step by step/);
  // transcribing keeps the text as it is, with the same notation, and adds no explanations
  const read = buildPrompt({ mode: 'read' }).system;
  assert.match(read, /goes in LaTeX exactly as written/);
  assert.doesNotMatch(read, /add one short sentence/);
  assert.doesNotMatch(buildPrompt({ mode: 'describe' }).system, /One step per line, in order/);
});

test('each question of a sheet is answered on its own, under its own heading', () => {
  for (const mode of ['auto', 'solve', 'explain']) {
    const { system, user } = buildPrompt({ mode, lang: 'fr', uiLang: 'fr', photos: 2 });
    assert.match(system, /never answer them in one block/);
    assert.match(system, /"### Exercice 2, question 1 a\)"/);
    assert.match(system, /never merge two, never skip one/);
    assert.match(system, /starting\s+with "Réponse :"/);
    assert.match(user, /answer them one by one[^\n]*Leave none out\./, 'and again at the very end');
    assert.doesNotMatch(system, /no headings/);
  }
  for (const mode of ['read', 'describe']) {
    const { system, user } = buildPrompt({ mode });
    assert.doesNotMatch(system + user, /one by one|never answer them in one block/);
  }
  assert.match(buildPrompt({ mode: 'auto', question: 'Exercice 2 ?' }).user, /The person asks: "Exercice 2 \?"[\s\S]*one by one/);
  assert.match(buildPrompt({ mode: 'solve' }).system, /never put maths in backticks/);
});

test('several photos sent together are answered as one document, in order', () => {
  const one = buildPrompt({ mode: 'solve', lang: 'fr', uiLang: 'fr' });
  assert.doesNotMatch(one.user, /photos/);
  assert.match(one.system, /the attached photo /);
  const three = buildPrompt({ mode: 'solve', lang: 'fr', uiLang: 'fr', photos: 3 });
  assert.match(three.system, /the 3 attached photos/);
  assert.match(three.user, /There are 3 photos, in the order they were taken/);
  assert.match(three.user, /answer them together, in the order of the page and exercise numbers/);
  assert.match(buildPrompt({ mode: 'auto', question: 'Exercice 2 ?', photos: 2 }).user, /The person asks: "Exercice 2 \?"[\s\S]*There are 2 photos/);
  assert.equal(buildPrompt({ photos: 'x' }).user, buildPrompt({}).user, 'a bad count means one photo');
});

test('programming exercises get complete beginner programs; transcribing does not solve', () => {
  const solve = buildPrompt({ mode: 'solve', lang: 'fr', uiLang: 'fr' }).system;
  assert.match(solve, /complete beginner/);
  assert.match(solve, /compile and run exactly as written/);
  assert.match(solve, /never write "\.\.\."/);
  assert.match(solve, /no conio\.h/);
  assert.match(buildPrompt({ mode: 'explain', lang: 'fr' }).system, /example run/);
  assert.doesNotMatch(solve, /example run/, 'a direct answer is the program, not a lesson about it');
  // labs: the solution, not a report; web pages and Linux as a course expects them
  assert.match(solve, /Not a lab report/);
  assert.match(solve, /<!DOCTYPE html>/);
  assert.match(solve, /addEventListener/);
  assert.match(solve, /#!\/bin\/bash/);
  assert.match(solve, /without the \$ prompt/);
  assert.match(buildPrompt({ mode: 'auto' }).user, /If it shows code or a terminal, give the code exactly as shown/);
  assert.match(buildPrompt({ mode: 'auto', lang: 'auto', uiLang: 'fr' }).system, /complete beginner/);
  assert.doesNotMatch(buildPrompt({ mode: 'read', lang: 'auto', uiLang: 'fr' }).system, /complete beginner/);
  assert.match(buildPrompt({ mode: 'read', lang: 'auto', uiLang: 'fr' }).user, /fenced code block/);
});
