// "(signe C avec un trait dessous)" only shows what a sign looks like: nobody writes it. The app says it
// faster, never in two halves, and doesn't count it in the time left to write.
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';
import { getLocale } from '../src/js/speech-locales.js';

const say = (md, { lang = 'fr', shapes = true, dictation = true, course = '' } = {}) =>
  globalThis.SnapSpeech.speakPieces(md, lang, dictation, 'mixed', shapes, 'answer', course);
const written = (p) => (p.asides || []).reduce((s, a) => s.split(a).join(''), p.text);

test('what a sign looks like is named in the part, and is whole', () => {
  for (const [md, lang, aside, relation] of [
    ['On a $A \\subseteq B$ et $x \\in A$.', 'fr', '(signe C avec un trait dessous)', 'est inclus ou égal à'],
    ['Soit la famille de toutes les parties telles que $A \\subseteq B$ et $x \\in A$.', 'fr', '(signe C avec un trait dessous)', 'est inclus ou égal à'],
    ['We have $A \\subseteq B$ and $x \\in A$.', 'en', '(a C with a line under it)', 'is a subset of or equal to'],
  ]) {
    const part = say(md, { lang }).find((p) => p.text.includes(aside));
    assert.ok(part, `${md}: ${JSON.stringify(say(md, { lang }))}`);
    assert.ok(part.asides.includes(aside), md);
    assert.ok(part.text.includes(`${relation} ${aside}`), part.text);
  }
});

test('no description is cut in two, whatever comes before it', () => {
  const signs = ['\\subseteq', '\\supseteq', '\\notin', '\\leq', '\\Rightarrow', '\\Leftrightarrow', '\\cup', '\\cap', '\\forall x \\in', '\\approx', '\\equiv'];
  for (const lang of ['fr', 'en']) for (const sign of signs) for (let n = 0; n < 10; n++) {
    const md = `${Array(n).fill(lang === 'fr' ? 'mot' : 'word').join(' ')} $A ${sign} B ${sign} C$.`;
    for (const p of say(md, { lang })) {
      const open = (p.text.match(/\(/g) || []).length, close = (p.text.match(/\)/g) || []).length;
      assert.equal(open, close, `${md} → ${p.text}`);
      assert.ok(!/\((?:signe|a )/.test(written(p)), `${md} → ${p.text}`);
    }
  }
});

test('the time to write does not count what is not written', () => {
  const time = (shapes) => say('Donc $A \\cup B$.', { shapes }).reduce((s, p) => s + p.pause, 0);
  assert.equal(time(true), time(false));
});

test('helping words of a dictation are all aside, with a short pause', () => {
  const table = say('| x | y |\n|---|---|\n| 1 | 2 |\n| 3 | 4 |', { shapes: false });
  assert.deepEqual(table[0].asides, [table[0].text]);
  assert.ok(table[0].pause >= 4 && table[0].pause <= 12, String(table[0].pause));
  const end = table[table.length - 1];
  assert.deepEqual([end.text, end.asides, end.pause], ['Fin du tableau.', ['Fin du tableau.'], 0.5]);
  const note = say('Un.\n\nDeux.', { shapes: false, course: 'langue' }).find((p) => p.text === 'Nouveau paragraphe.');
  assert.deepEqual(note && note.asides, ['Nouveau paragraphe.']);
});

test('parentheses of the answer itself are never taken for a description', () => {
  for (const md of ['Le signe (voir la figure) est positif.', '$f(x) = (x + 1)(x - 2)$', 'On choisit un élève (ou deux).', 'The set (a group) is finite.'])
    for (const lang of ['fr', 'en']) for (const p of say(md, { lang })) assert.ok(!p.asides, `${md} → ${JSON.stringify(p)}`);
});

test('without simple symbols, nothing is marked in a formula', () => {
  for (const p of say('$A \\subseteq B$', { shapes: false })) assert.equal(p.asides, undefined);
  assert.ok(Object.values(getLocale('fr').shapes.ops).length);
});

test('a law typed without a formula keeps its sign, with or without a course', () => {
  for (const course of ['', 'proba']) for (const md of ['X ↪ P(3)', 'X ~ P(3)', '$X \\hookrightarrow \\mathcal{P}(3)$'])
    assert.equal(say(md, { shapes: false, course }).map((p) => p.text).join(' '), 'grand X suit la loi de Poisson de paramètre 3.');
});
