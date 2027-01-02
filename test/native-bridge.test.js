// The iPhone app runs ios/SnapAloud/Resources/snapspeech.js inside JavaScriptCore, which has
// no DOM and no network. Load it the same way here (a bare VM context) and check it works.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../ios/SnapAloud/Resources/snapspeech.js', import.meta.url), 'utf8');

function load() {
  const ctx = vm.createContext({});
  vm.runInContext(code, ctx);
  return ctx.SnapSpeech;
}

test('the bundle runs with no DOM and exposes SnapSpeech', () => {
  const S = load();
  assert.equal(S.version, 1);
  for (const fn of ['toSpeakable', 'latexToSpeech', 'detectLang', 'buildPrompt', 'speakPieces', 'createStream', 'courses']) {
    assert.equal(typeof S[fn], 'function', fn);
  }
});

test('the iPhone app gets the courses, and what the prompt decides', () => {
  const S = load();
  assert.equal(S.courses('fr').length, 14);
  assert.deepEqual({ ...S.courses('en').find((c) => c.id === 'ro') },
    { id: 'ro', semester: 'S5', icon: 'function', name: 'Operations research' });
  const p = S.buildPrompt({ mode: 'auto', lang: 'auto', uiLang: 'fr', question: '', photos: 1, course: 'anglais' });
  assert.equal(p.lang, 'en');
  assert.equal(p.compute, false);
});

test('maths is read the same as in the web app', () => {
  const S = load();
  assert.equal(S.latexToSpeech('\\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}', 'fr'),
    'moins B plus ou moins la racine carrée de B au carré moins 4 A C, le tout sur 2 A');
  assert.equal(S.toSpeakable('So $x^2 = 4$.', 'en'), 'So X squared equals 4.');
});

test('speakPieces splits a whole answer into spoken sentences', () => {
  const S = load();
  const pieces = S.speakPieces('On factorise : $(x-1)(x-3) = 0$. Donc $x = 1$ ou $x = 3$.', 'fr');
  assert.deepEqual(Array.from(pieces, (p) => p.text), [   // Array.from: the VM has its own Array
    'On factorise: entre parenthèses X moins 1, fois entre parenthèses X moins 3, égale 0.',
    'Donc X égale 1 ou X égale 3.',
  ]);
});

test('a table read while it arrives is read like the whole table', () => {
  const S = load();
  const md = "Grammaire LL(1) :\n\n| | `a` | `b` | `$` |\n|---|---|---|---|\n| $S$ | 1 | | 2 |\n| $S'$ | | 3 | |\n\nFin.\n";
  const whole = Array.from(S.speakPieces(md, 'fr'));
  assert.deepEqual(whole.map((p) => p.text), ['Grammaire LL(1):', 'Tableau de 4 colonnes et 2 lignes: vide; A; B; dollar.', 'S: colonne A: 1; colonne dollar: 2.', 'S prime: colonne B: 3.', 'Fin du tableau.', 'Fin.']);
  assert.equal(whole[2].md, '| $S$ | 1 | | 2 |', 'the piece still points at its row on the screen');
  const stream = S.createStream('fr', 'fr');
  const got = [];
  for (let i = 0; i < md.length; i += 7) got.push(...stream.push(md.slice(i, i + 7)));
  got.push(...stream.finish());
  assert.deepEqual(got.map((p) => p.text), whole.map((p) => p.text));
});

test('a row of a table is one piece, whatever its cells hold', () => {
  const S = load();
  const long = Array.from({ length: 12 }, (_, k) => `une valeur assez longue numéro ${k + 1}`).join(', ');
  const md = `| Critère | Java | C |\n|---|---|---|\n| Objet | Oui. Mais pas tout. | |\n| Types | ${long} | non |\n| Mémoire | | manuelle |\n`;
  const pieces = Array.from(S.speakPieces(md, 'fr'));
  assert.ok(pieces.some((p) => p.md === '| Objet | Oui. Mais pas tout. | |'));
  assert.deepEqual(pieces.slice(-2).map((p) => p.text), ['Mémoire: colonne C: manuelle.', 'Fin du tableau.']);
  for (const p of pieces) assert.ok(p.text.length <= 320, `${p.text.length} characters in one go`);
  assert.match(pieces.map((p) => p.text).join(' '), /Types: Java: une valeur assez longue numéro 1, .* numéro 12; colonne C: non\./);
});

test('createStream holds pieces until it knows the language, then speaks them in order', () => {
  const S = load();
  const stream = S.createStream('auto', 'en');
  const text = "L'équation est $x^2 = 9$. On en déduit que les solutions sont $x = 3$ et $x = -3$. C'est tout pour cette photo.";
  const out = [];
  for (let i = 0; i < text.length; i += 9) out.push(...stream.push(text.slice(i, i + 9)));
  out.push(...stream.finish());
  assert.equal(stream.language(), 'fr');
  assert.deepEqual(out.map((p) => p.text), [
    "L'équation est X au carré égale 9.",
    'On en déduit que les solutions sont X égale 3 et X égale moins 3.',
    "C'est tout pour cette photo.",
  ]);
});

test('the prompt builder is available to the app', () => {
  const S = load();
  const p = S.buildPrompt({ mode: 'solve', lang: 'fr', uiLang: 'fr', question: '' });
  assert.match(p.system, /LaTeX/);
  assert.match(p.user, /Solve/);
});

test('an answer that starts with code is still read with the French voice', () => {
  const S = load();
  const stream = S.createStream('auto', 'en');            // an iPhone set to English
  const text = '```bash\nls -la\n```\nCette commande affiche tous les fichiers du dossier, même les fichiers cachés.';
  const out = [];
  for (let i = 0; i < text.length; i += 7) out.push(...stream.push(text.slice(i, i + 7)));
  out.push(...stream.finish());
  assert.equal(stream.language(), 'fr');
  assert.deepEqual(out.map((p) => p.text), [
    'L S tiret L A.',
    'Cette commande affiche tous les fichiers du dossier, même les fichiers cachés.',
  ]);
});

test('the iPhone app gets the voices of code words: segments the Swift Speaker reads in turn', () => {
  const S = load();
  const code = '```javascript\nliste.appendChild(item); // ajoute un élément\n```';
  const [mixed] = S.speakPieces(code, 'fr', false, 'mixed');
  assert.deepEqual(JSON.parse(JSON.stringify(mixed.segments)), [   // the same strings as SpeechBridgeTests.swift
    { text: 'liste point', lang: 'fr' }, { text: 'append Child', lang: 'en' }, { text: 'parenthèse ouvrante', lang: 'fr' },
    { text: 'item', lang: 'en' }, { text: 'parenthèse fermante point-virgule commentaire: ajoute un élément.', lang: 'fr' },
  ]);
  const [one] = S.speakPieces(code, 'fr', false, 'answer');
  assert.equal(one.text, mixed.text);
  assert.equal(one.segments, undefined);
  assert.equal(S.speakPieces(code, 'fr', false, 'nonsense')[0].segments, undefined, 'an unknown setting reads with one voice');
  const stream = S.createStream('fr', 'fr', true, 'english');
  const out = [...stream.push(code), ...stream.finish()];
  assert.ok(out.every((p) => p.slow));
  assert.deepEqual(JSON.parse(JSON.stringify(out.map((p) => p.segments))), [
    [{ text: 'Code in lower case and without accents, unless I say so.', lang: 'en' }],
    [{ text: 'liste dot append Child, one word, with a capital C, open paren item close paren semicolon', lang: 'en' }],
    [{ text: 'double slash,', lang: 'en' }, { text: 'ajoute un élément,', lang: 'fr' }, { text: 'with the accents.', lang: 'en' }],
  ]);
});
