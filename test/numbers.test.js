import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sayLongNumbers } from '../src/js/numbers.js';
import { VOICE } from '../src/js/codespeech.js';
import { spokenParts, dictationGroups } from '../src/js/speechmath.js';

const all = (list, lang) => { for (const [text, said] of list) assert.equal(sayLongNumbers(text, lang), said, text); };
const read = (md, lang, dictation, course) => spokenParts(md, lang, { dictation, codeVoice: 'mixed', course }).map((p) => p.text);

test('a long number is said in parts, in French', () => {
  all([
    ['12500', '12 mille 500'], ['1048576', '1 million, 48 mille, 576'], ['13983816', '13 millions, 983 mille, 816'],
    ['1000', '1000'], ['8664,34', '8 mille 664 virgule 34'], ['1500', 'mille 500'], ['2026', '2 mille 26'], ['4096 octets', '4 mille 96 octets'], ['0110', '0 1 1 0'],
    ['1300050000000', 'mille 300 milliards, 50 millions'], ['13000000000000', '13 mille milliards'], ['20922789888000', '20 mille 922 milliards, 789 millions, 888 mille'],
    ['10000', '10 mille'], ['1001000', '1 million, mille'], ['1000000', '1 million'], ['2000000000', '2 milliards'],
    ['1 048 576 habitants', '1 million, 48 mille, 576 habitants'], ['12 500,50 DH', '12 mille 500 virgule 50 DH'],
    ['0,201326592', '0 virgule 2 0 1, 3 2 6, 5 9 2'], ['0,1869', '0 virgule 1 8 6 9'], ['0,20133', '0 virgule 2 0 1, 3 3'],
    ['3.14159265', '3 point 1 4 1, 5 9 2, 6 5'], ['0,000000001', '0 virgule suivi de 8 zéros, puis 1'],
    ['0612345678', '0 6 1, 2 3 4, 5 6 7 8'], ['15511210043330985984000000', '1 5, 5 1 1, 2 1 0, 0 4 3, 3 3 0, 9 8 5, 9 8 4, 0 0 0, 0 0 0'],
    ['6227020800000000000000', '6, 2 2 7, 0 2 0 8, puis 14 zéros'],
  ], 'fr');
});

test('a long number is said in parts, in English', () => {
  all([
    ['12500', '12 thousand 500'], ['1,048,576', '1 million, 48 thousand, 576'], ['12,500 users', '12 thousand 500 users'],
    ['8664', '8 thousand 664'], ['1500', '1 thousand 500'], ['2026', '2026'], ['1999', '1999'], ['1300050000000', '1 trillion, 300 billion, 50 million'],
    ['1000000', '1 million'], ['3000000000', '3 billion'], ['0.201326592', '0 point 2 0 1, 3 2 6, 5 9 2'], ['0.0000000025', '0 point followed by 8 zeros, then 2 5'],
  ], 'en');
});

test('short numbers, years, addresses and names keep their digits', () => {
  for (const text of ['1000', '1011', '2023/2024', '0,05 et 12,75 et 0,135', '192.168.10.254', '10.0.0.0/8', '14/03/2026', '2026-12-30', 'v1.10.2', 'x86', 'A12345', 'RFC1918', '06 12 34 56 78', '1,2,3,4', '12:30:45']) {
    assert.equal(sayLongNumbers(text, 'fr'), text);
  }
});

test('the words of a number are those of the voice that says it', () => {
  assert.equal(sayLongNumbers(`${VOICE.en}int n = 65536${VOICE.fr} donne 65536`, 'fr'), `${VOICE.en}int n = 65 thousand 536${VOICE.fr} donne 65 mille 536`);
});

test('two long numbers side by side stay two numbers', () => {
  assert.equal(sayLongNumbers('1048576, 2097152 et 3', 'fr'), '1 million, 48 mille, 576; 2 millions, 97 mille, 152 et 3');
  all([
    ['18000, 24000, 30000', '18 mille, 24 mille, 30 mille'], ['(1048576, 2097152)', '(1 million, 48 mille, 576; 2 millions, 97 mille, 152)'],
    ['x = 21000, 250, 5250000. Puis 1, 2, 3.', 'x = 21 mille; 250; 5 millions, 250 mille. Puis 1, 2, 3.'], ['-5250000, -3', '-5 millions, 250 mille; -3'],
    ['0,201326592, 5', '0 virgule 2 0 1, 3 2 6, 5 9 2; 5'], ['0,0417, 0,2019', '0 virgule 0 4 1 7, 0 virgule 2 0 1 9'],
  ], 'fr');
});

test('a number is not cut anywhere in dictation', () => {
  assert.deepEqual(read('$P(X = 3) = 0{,}201326592$', 'fr', true, 'proba'), ['grand P de grand X égale 3,', 'égale 0 virgule 2 0 1, 3 2 6,', '5 9 2.']);
  assert.deepEqual(read('Il y a 1048576 combinaisons possibles.', 'fr', true), ['Il y a 1 million, 48 mille, 576 combinaisons possibles.']);
  assert.deepEqual(read('$2^{20} = 1048576$', 'fr', false), ['2 puissance 20 égale 1 million, 48 mille, 576.']);
});

test('a linking word is never dictated on its own', () => {
  const long = 'un deux trois quatre cinq six sept huit neuf dix';
  assert.deepEqual(dictationGroups(`égale ${long.split(' ').join('\uE0D0')}`, 'fr'), [`égale ${long}`]);
  for (const group of read('$e^{-2} \\approx 0{,}135335283$ et $\\frac{1048576}{13983816} \\approx 0{,}074985$', 'fr', true, 'proba')) assert.match(group, /\s/, group);
});

test('a long number stuck to a unit, a letter or other signs is said in parts too', () => {
  for (const [text, said] of [
    ['Total 1250000DH', 'Total 1 million, 250 mille DH'], ['12345678L', '12 millions, 345 mille, 678 L'], ['1.250.000 DH', '1 million, 250 mille DH'],
    ['CIN AB123456', 'CIN AB 1 2 3, 4 5 6'], ['1.234567e-12', '1 point 2 3 4, 5 6 7 E moins 12'], ['0x7FFF12AB', '0 x 7 F, F F, 1 2, A B'],
    ['B2:B1000000', 'B2:B 1 million'],
  ]) assert.equal(sayLongNumbers(text, 'fr'), said, text);
  for (const text of ['192.168.100.200', '10.0.0.1', 'A12345', 'x86', 'v1.10.2', '2e', '3e année', '1e']) assert.equal(sayLongNumbers(text, 'fr'), text, text);
});
