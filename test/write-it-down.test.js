// Someone writes down what they hear: two formulas that are written differently must never sound
// the same, and every sign must be said.
import test from 'node:test';
import assert from 'node:assert/strict';
import { toSpeakable } from '../src/js/speechmath.js';
import { LOCALES } from '../src/js/speech-locales.js';

const fr = (tex, options) => toSpeakable(`$${tex}$`, 'fr', options);
const en = (tex, options) => toSpeakable(`$${tex}$`, 'en', options);

// [this, not that]
const LOOK_ALIKES = [
  ['\\sqrt{x+1}', '\\sqrt{x}+1'], ['\\frac{\\sqrt{a}}{b}', '\\sqrt{\\frac{a}{b}}'], ['\\sqrt{x}\\,y', '\\sqrt{xy}'],
  ['x^{n+1}', 'x^n+1'], ['e^{x+1}', 'e^x+1'], ['2^{n-1}', '2^n-1'], ['x^n y', 'x^{ny}'], ['x^2', 'x_2'], ['x^{y^2}', '(x^y)^2'],
  ['u_{n+1}', 'u_n+1'], ['u_{n+1}=u_n+2', 'u_{n+1}=u_{n+2}'], ['u_n v_n', 'u_{n v_n}'], ['x^{(n)}', 'x^n'], ['f^{(n)}(x)', 'f^n(x)'],
  ['\\frac{a+b}{c}', 'a+\\frac{b}{c}'], ['\\frac{a}{b+c}', '\\frac{a}{b}+c'], ['\\frac{a}{b}c', '\\frac{a}{bc}'], ['x+\\frac{a+b}{c}', '\\frac{x+a+b}{c}'],
  ['|x+1|', '|x|+1'], ['\\|\\vec{u}+\\vec{v}\\|', '\\|\\vec{u}\\|+\\vec{v}'], ['f(x+1)', 'f(x)+1'], ['\\ln(x+1)', '\\ln(x)+1'], ['\\sin(x+1)', '\\sin x+1'],
  ['2(x+1)', '2x+1'], ['(\\frac{a}{b})^2', '\\frac{a}{b^2}'], ['u_{n^2}', 'u_n^2'], ['(\\sqrt{x})^2', '\\sqrt{x^2}'], ['(-x)^2', '-x^2'], ['a/(b+c)', 'a/b+c'], ['C_n^k', 'C_{nk}'], ['A \\subset B', 'A \\not\\subset B'], ['\\exists x', '\\exists! x'],
  ['\\langle u, v \\rangle', '(u, v)'], ['(a, b)', '\\{a, b\\}'], [']a, b[', '[a, b]'],
];

test('formulas written differently never sound the same', () => {
  for (const [name, options] of [['normal', {}], ['dictation', { dictation: true }], ['simple symbols', { shapes: true }], ['both', { dictation: true, shapes: true }]]) {
    for (const [a, b] of LOOK_ALIKES) {
      assert.notEqual(fr(a, options), fr(b, options), `fr, ${name}: ${a} / ${b}`);
      if (a === 'u_{n^2}' && name === 'normal') continue;              // (English says both "N squared")
      assert.notEqual(en(a, options), en(b, options), `en, ${name}: ${a} / ${b}`);
    }
  }
});

test('to someone who writes, the end of a root, an exponent, an index or a fraction is said', () => {
  for (const options of [{ dictation: true }, { shapes: true }]) {
    assert.equal(fr('\\sqrt{x+1}', options), 'la racine carrée de X plus 1, fin de la racine.');
    assert.equal(fr('x^{n+1}', options), "X puissance N plus 1, fin de l'exposant.");
    assert.equal(fr('u_{n+1} = u_n + 2', options), "U indice N plus 1, fin de l'indice, égale U indice N, plus 2.");
    assert.equal(fr('\\frac{a+b}{c}', options), 'la fraction A plus B, sur C, fin de la fraction.');
    assert.equal(en('\\sqrt{x+1}', options), 'the square root of X plus 1, end of root.');
    assert.equal(en('x^{n+1}', options), 'X to the power of N plus 1, end of exponent.');
  }
  // nothing to close: one term
  assert.equal(fr('\\sqrt{x}', { dictation: true }), 'la racine carrée de X.');
  assert.equal(fr('x^{2n}', { dictation: true }), 'X puissance 2 N.');
  // in the normal reading, a short pause is enough
  assert.equal(fr('\\sqrt{x+1} + 2'), 'la racine carrée de X plus 1, plus 2.');
  assert.equal(fr('\\sqrt{x} + 1'), 'la racine carrée de X, plus 1.');
  assert.equal(fr('u_{n+1} = u_n + 2'), 'U indice N plus 1, égale U indice N, plus 2.');
});

test('dictated commands: a space is said where two spelled things would run together', () => {
  const typed = (code, lang) => toSpeakable('```bash\n' + code + '\n```', lang, { dictation: true }).replace(/^Code [^.]*\. /, '');
  assert.equal(typed('cp a.txt b.txt', 'fr'), 'C P espace A point T X T espace B point T X T.');
  assert.equal(typed('cpa.txt', 'fr'), 'C P A point T X T.', 'one name, no space said');
  assert.equal(typed('mv f1 f2', 'en'), 'M V space F 1 space F 2.');
  assert.equal(typed('chmod 755 f.sh', 'fr'), 'C H mod, en un seul mot, espace 7 5 5 espace F point S H.');
  assert.equal(typed('ls -l', 'fr'), 'L S espace tiret L.', 'a flag is clear');
  assert.equal(typed('echo a', 'fr'), 'echo espace A.', 'only two plain words need no space');
  assert.equal(toSpeakable('```bash\ncp a.txt b.txt\n```', 'fr'), 'C P A point T X T B point T X T.', 'the normal reading stays short');
});

test('a crossed-out relation is said as a negation', () => {
  assert.equal(fr('A \\not\\subset B'), "A n'est pas inclus dans B.");
  assert.equal(fr('A \\nsubseteq B'), "A n'est pas inclus ou égal à B.");
  assert.equal(fr('A \\not\\supset B'), 'A ne contient pas B.');
  assert.equal(fr('p \\not\\Rightarrow q'), "P n'implique pas Q.");
  assert.equal(fr('a \\not\\equiv b \\pmod{n}'), "A n'est pas congru à B modulo N.");
  assert.equal(fr('A \\not\\subset B', { shapes: true }), "A n'est pas inclus dans (signe en forme de C barré) B.");
  assert.equal(en('A \\not\\subset B'), 'A is not a subset of B.');
  assert.equal(en('p \\not\\Rightarrow q'), 'P does not imply Q.');
  assert.equal(fr('x \\not= y'), 'X est différent de Y.');
  assert.equal(fr('x \\not\\in A'), "X n'appartient pas à A.");
});

test('there exists a unique, n-th derivatives, growth rates, inner products', () => {
  assert.equal(fr('\\exists! x \\in \\mathbb{R}'), 'il existe un unique X appartenant à R.');
  assert.equal(toSpeakable('∃! x', 'fr'), 'il existe un unique x.');
  assert.equal(en('\\exists! x \\in \\mathbb{R}'), 'there exists a unique X in R.');
  assert.equal(fr('f^{(n)}(x)'), "la dérivée d'ordre N de F de X.");
  assert.equal(en('y^{(4)}'), 'the derivative of order 4 of Y.');
  assert.equal(fr('x^{(i)}'), 'X, avec I en exposant, entre parenthèses.');
  assert.equal(fr('T(n) = O(n \\log n)'), 'T de N égale grand O de N log de N.');
  assert.equal(en('O(n^2)'), 'big O of N squared.');
  assert.equal(fr('\\Theta(n \\log n)'), 'thêta de N log de N.');
  assert.equal(fr('O(0, 0)'), 'O de coordonnées 0, 0.', 'a point, not a growth rate');
  assert.equal(fr('\\langle u, v \\rangle = 0'), 'le produit scalaire de U et V égale 0.');
  assert.equal(en('\\langle u \\mid v \\rangle'), 'the inner product of U and V.');
  assert.equal(fr('(AB) \\parallel (CD)'), 'la droite A B est parallèle à la droite C D.');
  assert.equal(fr('[AB]'), 'le segment A B.');
  assert.equal(fr('[AB)', { dictation: true }), 'ouvrez le crochet grand A grand B fermez la parenthèse.');
  assert.equal(fr('C_n^k', { dictation: true }), 'grand C, N en bas, K en haut.');
  assert.equal(fr('C_n^k'), 'C, N en bas, K en haut.');
});

test('a capital Greek letter is said when someone writes, or when the small one is there too', () => {
  assert.equal(fr('\\Delta = b^2 - 4ac'), 'delta égale B au carré moins 4 A C.');
  assert.equal(fr('\\Delta = b^2 - 4ac', { dictation: true }), 'delta majuscule égale B au carré moins 4 A C.');
  assert.equal(fr('\\Sigma', { shapes: true }), 'la lettre grecque sigma majuscule.');
  assert.equal(fr('\\Delta + \\delta'), 'delta majuscule plus delta.');
  assert.equal(toSpeakable('On pose $\\Phi = 2$ et $\\varphi = 1$.', 'fr'), 'On pose phi majuscule égale 2 et phi égale 1.');
  assert.equal(en('\\omega', { dictation: true }), 'omega.');
  assert.equal(en('220\\,\\Omega', { dictation: true }), '220 ohms.');
});

test('what a bar, a hat, an arrow or a binomial covers is heard, with and without the simple symbols', async () => {
  await import('../src/js/native-bridge.js');
  const said = (t, lang, shapes, course) => globalThis.SnapSpeech.speakPieces(`$${t}$`, lang, true, 'mixed', shapes, '', course).map((p) => p.text).join(' ');
  const words = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const pairs = [['\\overline{A+B}', 'A+\\overline{B}'], ['\\overline{A\\cdot\\overline{C}}', 'A\\cdot\\overline{\\overline{C}}'], ['\\overline{A\\cap B}', 'A\\cap\\overline{B}'],
    ['P(\\overline{A\\cup B})', 'P(A\\cup\\overline{B})'], ['\\overline{xy}', 'x\\overline{y}'], ['\\overline{A\\oplus B}', 'A\\oplus\\overline{B}'], ['\\widehat{xy}', 'x\\hat{y}'],
    ['\\widetilde{xy}', 'x\\tilde{y}'], ['\\vec{u+v}', '\\vec{u}+v'], ['\\binom{n+1}{k}', '\\binom{n}{k}+1'], ['\\binom{n}{k+1}', '\\binom{n}{k}+1']];
  for (const lang of ['fr', 'en']) for (const shapes of [false, true]) for (const course of ['', 'proba', 'architecture', 'ro', 'compilation']) {
    for (const [a, b] of pairs) {
      const [x, y] = [a, b].map((t) => words(said(t, lang, shapes, course)));
      assert.notEqual(x, y, `${a} / ${b} (${lang}, ${course}): ${x}`);
    }
  }
  assert.match(said('S=\\overline{A\\cdot\\overline{C}}', 'fr', true, ''), /barre sur .*C barre, fin de la barre/);
});

test('what a sign looks like is one piece: no comma inside its brackets', () => {
  for (const L of Object.values(LOCALES)) {
    const all = Object.entries(L.shapes.w).flatMap(([, s]) => [s, L.negate(s)]);
    for (const s of all) assert.doesNotMatch(s, /\([^)]*,/, s);
  }
});

test('LaTeX written without $ is read like the same between $', async () => {
  await import('../src/js/native-bridge.js');
  const said = (t, lang, dictation, course) => globalThis.SnapSpeech.speakPieces(t, lang, dictation, 'mixed', false, '', course).map((p) => p.text).join(' ');
  const samples = ['\\overline{A}', '\\bar A', '\\hat{A}', '\\vec{A}', '\\sqrt{A}', '\\frac{A}{B}', 'A^{T}', 'A_{B}', '\\mathbb{R}', '\\mathcal{L}', 'A \\times B', 'A \\cup B', '\\{A, B\\}', 'x_{I}',
    '\\underline{A}', '\\boxed{A = 3}', '\\dot{A}', '\\binom{N}{K}', '\\log_{A} B', '\\Delta A', '2^{N}', 'A \\to B', 'A \\in \\mathbb{N}'];
  for (const lang of ['fr', 'en']) for (const dictation of [true, false]) for (const course of ['', 'ro', 'proba', 'java']) {
    for (const t of samples) {
      const [before, after] = lang === 'fr' ? ['Ainsi ', ' est donné.'] : ['So ', ' is given.'];
      assert.equal(said(`${before}${t}${after}`, lang, dictation, course), said(`${before}$${t}$${after}`, lang, dictation, course), `${t} (${lang}, ${course})`);
    }
    for (const t of ['\\sum_{I=1}^{N} X_I', '\\boxed{P(A) = 1}', '- \\frac{A}{B} = 2', '**\\bar A = 3** et **\\frac{A}{B}**', '| a | b |\n|---|---|\n| \\bar A | \\frac{A}{2} |']) {
      assert.doesNotMatch(said(t, lang, dictation, course), /G R A N D|C A P|grand grand|boxed|(?:^|[^e] )sum |frac/, `${t} (${lang}, ${course})`);
    }
  }
  // what isn't a formula stays text
  assert.match(said('Le fichier C:\\Users\\moi\\times\\bar.txt existe.', 'fr', false, ''), /antislash Users antislash moi antislash times antislash bar/);
  assert.match(said('Le caractère \\n finit la ligne.', 'fr', true, 'c'), /caractère antislash.*finit la ligne/i);
  assert.match(said('On a : \\bar A', 'fr', true, ''), /On a: grand A barre/);
});

test('a dollar that nothing closes, or the price of something, spoils no formula', async () => {
  await import('../src/js/native-bridge.js');
  const said = (t, course) => globalThis.SnapSpeech.speakPieces(t, 'fr', true, 'mixed', false, '', course).map((p) => p.text).join(' ');
  for (const course of ['', 'proba', 'ro']) {
    assert.equal(said('Donc $$\\frac{A}{2} = 1', course), 'Donc grand A sur 2 égale 1.');
    assert.equal(said('Donc $\\frac{A}{2} = 1', course), 'Donc grand A sur 2 égale 1.');
    assert.equal(said('Il paie 5 $ pour \\frac{A}{2} litres', course), 'Il paie 5 $ pour grand A sur 2 litres.');
  }
  assert.match(said('$[(1 + 2) \\times 3]^2$', 'compilation'), /1 plus 2 .* fois 3 /);
});
