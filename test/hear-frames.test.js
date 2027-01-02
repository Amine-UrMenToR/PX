// A table and a drawing say when they start, how big they are, and when they are finished: someone who writes by ear
// draws the right number of columns and lines before the first value, and knows when the sentence goes on.
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';

const said = (md, { lang = 'fr', course = '', dictation = true } = {}) =>
  SnapSpeech.speakPieces(md, lang, dictation, 'mixed', false, undefined, course).map((p) => p.text.replace(/\s+/g, ' ').trim());
const streamed = (md, size, { lang = 'fr', dictation = true } = {}) => {
  const s = SnapSpeech.createStream(lang, lang, dictation, 'mixed', false, undefined, '');
  const out = [];
  for (let k = 0; k < md.length; k += size) out.push(...s.push(md.slice(k, k + size)));
  return out.concat(s.finish()).map((p) => p.text.replace(/\s+/g, ' ').trim());
};
const TABLE = 'On obtient :\n\n| Étape | $x$ | $y$ |\n|---|---|---|\n| 0 | 4 | 7 |\n| 1 | 5 | ✗ |\n\nOn conclut.';

test('a table to write: its size first, its titles, its lines, and its end', () => {
  assert.deepEqual(said(TABLE), ['On obtient:', 'Tableau à écrire: 3 colonnes, les titres et 2 lignes.', 'Titres: Étape; X; Y.',
    'Étape 0: 4; 7.', 'Étape 1: 5; croix.', 'Fin du tableau.', 'On conclut.']);
  assert.deepEqual(said(TABLE, { dictation: false }), ['On obtient:', 'Tableau de 3 colonnes et 2 lignes: Étape; X; Y.',
    'Étape 0: 4; 7.', 'Étape 1: 5; croix.', 'Fin du tableau.', 'On conclut.']);
  const one = '| Name | Mark |\n|---|---|\n| Total | ✓ |';
  assert.deepEqual(said(one, { lang: 'en' }), ['Table to write: 2 columns, the headings and one row.', 'Headings: Name; Mark.', 'Total, check mark.', 'End of the table.']);
  assert.match(said(one, { lang: 'en', dictation: false })[0], /^Table with 2 columns and one row: Name; Mark/);
});

test('two tables are two tables, the last one ends with the answer, and bars are no table', () => {
  const two = said('| A | B |\n|---|---|\n| 1 | 2 |\n\n| C | D |\n|---|---|\n| 3 | 4 |\n| 5 | 6 |');
  assert.equal(two.filter((t) => t === 'Fin du tableau.').length, 2);
  assert.deepEqual(two.filter((t) => /^Tableau/.test(t)).map((t) => t.match(/\S+ lignes?\.$/)[0]), ['une ligne.', '2 lignes.']);
  assert.equal(two.at(-1), 'Fin du tableau.');
  for (const md of ['|x| + |y| = 3', 'Le signe | sépare.']) assert.doesNotMatch(said(md).join(' '), /tableau/i, md);
});

test('an answer that arrives piece by piece says the same: the table waits for its last line', () => {
  for (const dictation of [true, false]) for (const size of [1, 7, 40]) assert.deepEqual(streamed(TABLE, size, { dictation }), said(TABLE, { dictation }), `${size}`);
  const end = TABLE.slice(0, TABLE.indexOf('\n\nOn conclut'));
  assert.equal(streamed(end, 5).at(-1), 'Fin du tableau.');
  // every piece can still be found in the answer, to show which passage is read
  for (const p of SnapSpeech.speakPieces(TABLE, 'fr', true, 'mixed')) assert.ok(TABLE.includes(p.md), p.text);
});

test('a drawing says that it starts and that it is finished', () => {
  const graph = '```graph\ntype: bars\nx: k\ny: P(X = k)\n0: 1/4\n1: 3/4\n```', uml = '```plantuml\n@startuml\nclass Moteur {\n  -puissance : int\n}\n@enduml\n```';
  for (const dictation of [true, false]) for (const md of [graph, uml]) {
    const list = said(md, { dictation });
    assert.match(list[0], /^Dessin à faire: Diagramme (?:en bâtons|de classes)\. \d étapes\.$/);
    assert.match(list.at(-1), / Fin du dessin\.$/);
    assert.equal(list.join(' ').match(/Fin du dessin/g).length, 1);
    // (one piece for the title and one for each step: the picture follows them)
    assert.equal(list.length, 1 + Number(list[0].match(/(\d) étapes/)[1]));
  }
  assert.match(said(graph, { lang: 'en' }).join(' '), /^Drawing to make: .* End of the drawing\.$/);
});
