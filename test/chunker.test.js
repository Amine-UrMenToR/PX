import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SpeechChunker, findCut, rawPieces } from '../src/js/chunker.js';

const all = (text, opts) => {
  const c = new SpeechChunker(opts);
  return c.push(text).concat(c.flush());
};

test('splits at sentence ends and line breaks', () => {
  assert.deepEqual(all('The first sentence is here. The second one follows!\nA new line.'), [
    'The first sentence is here.', 'The second one follows!', 'A new line.',
  ]);
});

test('never splits inside inline or display maths', () => {
  const pieces = all('We get $x = 3.5. y$ as the value here. Then\n$$\na. b\n\nc\n$$\nend.');
  assert.deepEqual(pieces, ['We get $x = 3.5. y$ as the value here.', 'Then', '$$\na. b\n\nc\n$$', 'end.']);
});

test('decimals, abbreviations and numbered lists do not end a sentence', () => {
  assert.deepEqual(all('The value is 3.14 here, e.g. when it rains a lot.\n1. First step done.'), [
    'The value is 3.14 here, e.g. when it rains a lot.', '1. First step done.',
  ]);
});

test('waits for more text when a sentence end is not confirmed yet', () => {
  const c = new SpeechChunker();
  assert.deepEqual(c.push('The answer is 3.'), []);
  assert.deepEqual(c.push('14 exactly. Next'), ['The answer is 3.14 exactly.']);
  assert.deepEqual(c.flush(), ['Next']);
});

test('streams the same pieces whatever the delta sizes', () => {
  const text = 'On factorise : $(x-1)(x-3) = 0$. Donc $x = 1$ ou $x = 3$.\n\n$$\\Delta = 4$$\nFin de la réponse.';
  const whole = all(text);
  for (const size of [1, 2, 3, 7, 13]) {
    const c = new SpeechChunker();
    const out = [];
    for (let i = 0; i < text.length; i += size) out.push(...c.push(text.slice(i, i + size)));
    out.push(...c.flush());
    assert.deepEqual(out, whole, `delta size ${size}`);
  }
});

test('a very long sentence is cut at a comma outside maths', () => {
  const long = 'word, '.repeat(80) + 'end.';
  const pieces = all(long, { maxLen: 120 });
  assert.ok(pieces.length > 2);
  for (const p of pieces.slice(0, -1)) assert.ok(p.length <= 140, p.length);
});

test('a lone dollar sign (a price) cannot block reading across paragraphs', () => {
  assert.equal(findCut('It costs $5 today\n\nNext paragraph.', false), 19);
});

test('code blocks stay whole', () => {
  assert.deepEqual(all('Run this:\n```\na. b\nc\n```\nDone now.'), ['Run this:', '```\na. b\nc\n```', 'Done now.']);
});

test('the end marker $ of a parser never keeps the next lines waiting', () => {
  const md = 'Trace de $id * id$ :\n\n| Pile | Entrée |\n|---|---|\n| $ | id * id $ |\n| $ F | * id $ |\n\n- Suivant(E) = {$, )}\n- Suivant(F) = {*, $}\n\nOn a $x = 1$ ici.';
  const pieces = all(md, { tables: true });
  assert.deepEqual(pieces.map((p) => p.trim()).filter(Boolean), rawPieces(md).map((p) => p.trim()).filter(Boolean));
  for (const line of ['| $ | id * id $ |', '| $ F | * id $ |', '- Suivant(E) = {$, )}', '- Suivant(F) = {*, $}']) assert.ok(pieces.some((p) => p.trim() === line), line);
  // letter by letter: the same pieces
  const c = new SpeechChunker({ tables: true }), slow = [];
  for (const letter of md) slow.push(...c.push(letter));
  assert.deepEqual(slow.concat(c.flush()).map((p) => p.trim()).filter(Boolean), pieces.map((p) => p.trim()).filter(Boolean));
});
