import { test } from 'node:test';
import assert from 'node:assert/strict';
import { latexToSpeech, toSpeakable, frenchIntervals, contractFrench, spokenParts, dictationGroups, writingPause } from '../src/js/speechmath.js';

const EN = [
  ['x^2 - 5x + 6 = 0', 'X squared minus 5 X plus 6 equals 0'],
  ['(x-2)(x-3) = 0', 'the quantity X minus 2, times the quantity X minus 3, equals 0'],
  ['x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}', 'X equals negative B plus or minus the square root of B squared minus 4 A C, all over 2 A'],
  ['\\frac{1}{2}', 'one half'],
  ['\\frac{3}{7}', '3 over 7'],
  ['\\int_0^1 x^2 \\, dx = \\frac{1}{3}', 'the integral from 0 to 1 of X squared D X equals one third'],
  ['\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}', 'the sum from I equals 1 to N of I equals N times the quantity N plus 1, all over 2'],
  ['\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1', 'the limit as X approaches 0 of sine of X, all over X, equals 1'],
  ["f'(x) = 9x^2 - 2", 'F prime of X equals 9 X squared minus 2'],
  ['\\frac{dy}{dx}', 'the derivative of Y with respect to X'],
  ['\\frac{d^2 y}{dx^2}', 'the second derivative of Y with respect to X'],
  ['\\frac{\\partial f}{\\partial x}', 'the partial derivative of F with respect to X'],
  ['\\sqrt[3]{8} = 2', 'the cube root of 8 equals 2'],
  ['|x - 1| < 3', 'the absolute value of X minus 1, is less than 3'],
  ['x \\in [0, 1]', 'X is in the closed interval from 0 to 1'],
  ['\\binom{5}{2} = 10', '5 choose 2 equals 10'],
  ['x_1 + x_2', 'X sub 1 plus X sub 2'],
  ['\\log_2 8 = 3', 'log base 2 of 8 equals 3'],
  ['\\sin^2 x + \\cos^2 x = 1', 'sine squared of X, plus cosine squared of X equals 1'],
  ['A^{-1}', 'A inverse'],
  ['45^\\circ', '45 degrees'],
  ['50\\%', '50 percent'],
  ['\\{x \\in \\mathbb{R} \\mid x > 0\\}', 'the set of X in R such that X is greater than 0'],
  ['A(1, 2)', 'A, with coordinates 1, 2'],
  ['(x+1)^2', 'the quantity X plus 1, all squared'],
  ['\\overline{AB}', 'segment A B'],
  ['\\bar{z}', 'Z bar'],
  ['e^{-x^2}', 'E to the power of negative X squared'],
  ['3 \\times 4 = 12', '3 times 4 equals 12'],
  ['\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}', 'the 2 by 2 matrix. row 1: 1, 2. row 2: 3, 4.'],
  ['P(A \\mid B)', 'P of A given B'],
  ['\\R', 'R'],
  ['x \\in \\R', 'X is in R'],
  ['x \\in ℝ', 'X is in R'],
  ["F'(x) = f(x)", 'capital F prime of X equals F of X'],
  ['X \\sim \\mathcal{N}(\\mu, \\sigma^2)', 'X follows the normal distribution with parameters mu and sigma squared'],
  ['\\vec{u} \\times \\vec{v}', 'vector U cross vector V'],
  ['a = 9.81\\,\\mathrm{m/s^2}', 'A equals 9.81 meters per second squared'],
  ['A = 1\\,\\mathrm{m^2}', 'A equals 1 square meter'],
];

const FR = [
  ['x^2 - 5x + 6 = 0', 'X au carré moins 5 X plus 6 égale 0'],
  ['(x-2)(x-3) = 0', 'entre parenthèses X moins 2, fois entre parenthèses X moins 3, égale 0'],
  ['x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}', 'X égale moins B plus ou moins la racine carrée de B au carré moins 4 A C, le tout sur 2 A'],
  ['\\frac{1}{2}', 'un demi'],
  ['\\frac{3}{4}', 'trois quarts'],
  ['\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1', 'la limite quand X tend vers 0 de sinus de X, le tout sur X, égale 1'],
  ['\\frac{d^2 y}{dx^2}', 'la dérivée seconde de Y par rapport à X'],
  ['x \\in ]0 ; 1[', "X appartient à l'intervalle ouvert de 0 à 1"],
  ['x \\in ]-\\infty ; 2]', "X appartient à l'intervalle de moins l'infini, exclu, à 2, inclus"],
  ['[5 ; +\\infty[', "l'intervalle de 5, inclus, à plus l'infini, exclu"],
  ['\\binom{5}{2}', '2 parmi 5'],
  ['\\{x \\in \\mathbb{R} \\mid x > 0\\}', "l'ensemble des X appartenant à R tels que X est supérieur à 0"],
  ['0.5 + 1.25', '0,5 plus 1,25'],
  ['3{,}14', '3,14'],
  ['P(A \\mid B)', 'P de A sachant B'],
  ['u_{n+1} = 2u_n + 1', 'U indice N plus 1, égale 2 U indice N, plus 1'],
  ['\\overline{AB}', 'le segment A B'],
  ['f(x+1)', 'F de X plus 1'],
  // capitals and their lower-case twins, limits, bounds
  ["F'(x) = f(x)", 'grand F prime de X égale F de X'],
  ['n = \\frac{m}{M}', 'N égale M sur grand M'],
  ['\\lim_{x \\to +\\infty} f(x) = 0', "la limite quand X tend vers plus l'infini de F de X égale 0"],
  ['\\lim\\limits_{x\\to+\\infty} f(x)', "la limite quand X tend vers plus l'infini de F de X"],
  ['\\int_0^1 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^1', "l'intégrale de 0 à 1 de X au carré D X égale X au cube sur 3, évalué de 0 à 1"],
  ['x \\in ]0{,}5 ; 2[', "X appartient à l'intervalle ouvert de 0,5 à 2"],
  ['10^-3', '10 puissance moins 3'],
  // lycée notation
  ['X \\sim \\mathcal{B}(n, p)', 'X suit la loi binomiale de paramètres N et P'],
  ['k \\in \\llbracket 1 ; n \\rrbracket', "K appartient à l'ensemble des entiers de 1 à N"],
  ['\\widehat{ABC} = 60^\\circ', "l'angle A B C égale 60 degrés"],
  ['\\forall x \\in \\mathbb{R}, f(x) > 0', 'pour tout X appartenant à R, F de X est supérieur à 0'],
  ['2^4 \\equiv 1 [5]', '2 puissance 4 est congru à 1 modulo 5'],
  ['a \\equiv b \\pmod{n}', 'A est congru à B modulo N'],
  ['\\vec{u} \\cdot \\vec{v} = 0', 'vecteur U scalaire vecteur V égale 0'],
  ['f : \\mathbb{R} \\to \\mathbb{R}', 'F, de R dans R'],
  ['|z| = \\sqrt{a^2+b^2}', 'le module de Z égale la racine carrée de A au carré plus B au carré'],
  ["\\begin{array}{c|ccc} x & -\\infty & 1 & +\\infty \\\\ f'(x) & + & 0 & - \\end{array}",
    "le tableau. X: moins l'infini, 1, plus l'infini. F prime de X: plus, 0, moins."],
  // physics and chemistry
  ['v = 72\\,\\mathrm{km/h}', 'V égale 72 kilomètres par heure'],
  ['c = 0{,}1\\,\\mathrm{mol\\cdot L^{-1}}', 'C égale 0,1 mole par litre'],
  ['a = 9{,}81\\,\\mathrm{m/s^2}', 'A égale 9,81 mètres par seconde carrée'],
  ['A \\rightleftharpoons B', 'A est en équilibre avec B'],
  ['\\mathrm{Cu^{2+}} + 2e^- \\rightarrow \\mathrm{Cu}', 'C U 2 plus, plus 2 E moins, donne C U'],
];

test('English: formulas are read the way a teacher says them', () => {
  for (const [tex, said] of EN) assert.equal(latexToSpeech(tex, 'en'), said, tex);
});

test('French: formulas are read the way a teacher says them', () => {
  for (const [tex, said] of FR) assert.equal(latexToSpeech(tex, 'fr'), said, tex);
});

test('French interval notation is recognised', () => {
  assert.equal(frenchIntervals(']0 ; 1['), '\\intervalOO{0}{1}');
  assert.equal(frenchIntervals('[a, b['), '\\intervalCO{a}{b}');
  assert.equal(frenchIntervals('\\left]-1;1\\right]'), '\\intervalOC{-1}{1}');
  assert.equal(frenchIntervals('[0, 1]'), '[0, 1]');
});

test('broken or unknown LaTeX never throws and never leaks backslashes', () => {
  for (const tex of ['\\frac{1}{', '\\unknowncmd{x}', '}{', '\\left( x', '^_^', '\\begin{matrix} 1 & 2', '$$', '\\sqrt']) {
    const said = latexToSpeech(tex, 'en');
    assert.equal(typeof said, 'string');
    assert.ok(!said.includes('\\'), `${tex} → ${said}`);
  }
});

test('Markdown answers become clean speech', () => {
  const md = '## Solution\n\nThe equation is $x^2 - 5x + 6 = 0$. **Factor** it:\n\n$$(x-2)(x-3)=0$$\n\n- So $x = 2$\n- or $x = 3$.\n\nDone 🎉';
  const said = toSpeakable(md, 'en');
  assert.equal(said, 'Solution. The equation is X squared minus 5 X plus 6 equals 0. Factor it: the quantity X minus 2, times the quantity X minus 3, equals 0. So X equals 2. or X equals 3. Done.');
  assert.ok(!/[\\$*#_`]/.test(said));
});

test('French Markdown with \\( \\) and \\[ \\] delimiters', () => {
  const said = toSpeakable("Le discriminant vaut \\(\\Delta = b^2 - 4ac\\).\n\n\\[x = \\frac{1}{2}\\]", 'fr');
  assert.equal(said, 'Le discriminant vaut delta égale B au carré moins 4 A C. X égale un demi.');
});

test('plain text without maths passes through', () => {
  assert.equal(toSpeakable('Bonjour, voici la réponse.', 'fr'), 'Bonjour, voici la réponse.');
  assert.equal(toSpeakable('It costs $5 and $10 today.', 'en'), 'It costs $5 and $10 today.');
});

test('Unicode maths in plain text is spoken', () => {
  assert.equal(toSpeakable('x² + y² = r²', 'en'), 'X squared plus Y squared equals R squared.');
  assert.equal(toSpeakable('√2 ≈ 1.414', 'en'), 'the square root of 2 is approximately 1.414.');
  assert.equal(toSpeakable('π ≈ 3,14', 'fr'), 'pi est environ égal à 3,14.');
});

test('LaTeX written without $ delimiters is still spoken', () => {
  assert.equal(toSpeakable('so \\frac{1}{2} + x^2 is the result', 'en'), 'so one half plus X squared is the result.');
  assert.equal(toSpeakable('La suite (u_n) est croissante.', 'fr'), 'La suite U indice N est croissante.');
  assert.equal(toSpeakable('Use snake_case, then x_1 and file_name.', 'en'), 'Use snake case, then X sub 1 and file name.');
});

test('the sentence around a formula is taken into account', () => {
  assert.equal(toSpeakable('Pour tout $x \\in \\mathbb{R}$, on a $f(x) > 0$.', 'fr'), 'Pour tout X appartenant à R, on a F de X est supérieur à 0.');
  assert.equal(toSpeakable('Let $x \\in \\mathbb{R}$.', 'en'), 'Let X be in R.');
  assert.equal(toSpeakable('Soit $F$ une primitive de $f$ sur $\\mathbb{R}$.', 'fr'), 'Soit grand F une primitive de F sur R.');
  assert.equal(toSpeakable('Les vecteurs $\\vec{u}$ et $\\vec{v}$ sont orthogonaux.', 'fr'), 'Les vecteurs U et V sont orthogonaux.');
  assert.equal(toSpeakable('Le vecteur $\\vec{AB}$ est nul.', 'fr'), 'Le vecteur A B est nul.');
});

test('French: details a teacher would correct', () => {
  const fr = (md) => toSpeakable(md, 'fr');
  // grammar: contractions, repeated nouns, participles after "avec" / "pour"
  assert.equal(fr('La norme est $\\|\\vec{u}\\| = 5$.'), 'La norme est la norme du vecteur U égale 5.');
  assert.equal(fr('Les coordonnées de $\\vec{u}$ sont $(1 ; 2)$.'), 'Les coordonnées du vecteur U sont le couple 1; 2.');
  assert.equal(fr("L'angle $\\widehat{BAC}$ mesure $90^\\circ$."), "L'angle B A C mesure 90 degrés.");
  assert.equal(fr('On a $y(x) = Ce^{2x}$, avec $C \\in \\mathbb{R}$.'), 'On a Y de X égale C E puissance 2 X, avec C appartenant à R.');
  // probability and statistics
  assert.equal(fr('$P_A(B) = 0{,}5$'), 'P de B sachant A, égale 0,5.');
  assert.equal(fr('$X$ suit la loi binomiale $\\mathcal{B}(10 ; 0{,}2)$.'), 'X suit la loi binomiale de paramètres 10 et 0,2.');
  assert.equal(fr('$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i$'), 'X barre égale 1 sur N fois la somme pour I allant de 1 à N de X indice I.');
  // analysis: what "sur" and "carré" attach to
  assert.equal(fr('$g(x) = \\frac{\\ln x}{x}$'), 'G de X égale logarithme népérien de X, le tout sur X.');
  assert.equal(fr('$F(x) = e^{x^2}$'), 'F de X égale E puissance X carré.');
  assert.equal(fr('$v_n = -4 \\times \\left(\\frac{1}{2}\\right)^n$'), 'V indice N égale moins 4 fois un demi puissance N.');
  assert.equal(fr('$\\exp(a)\\exp(b)$'), 'exponentielle de A fois exponentielle de B.');
  assert.equal(fr('$\\int_0^1 f(x)\\,dx$'), "l'intégrale de 0 à 1 de F de X D X.");
  // geometry
  assert.equal(fr('Dans le repère $(O ; \\vec{i}, \\vec{j})$, le point $I$ est le milieu de $[AB]$.'),
    'Dans le repère O; vecteur I, vecteur J, le point I est le milieu du segment A B.');
  // physics and chemistry
  assert.equal(fr('Elle passe de $20\\ ^\\circ\\mathrm{C}$ à $100\\,^{\\circ}\\text{C}$.'), 'Elle passe de 20 degrés Celsius à 100 degrés Celsius.');
  assert.equal(fr('$\\mathrm{pH} = -\\log[\\mathrm{H_3O^+}]$'), 'pH égale moins log de la concentration en H 3 O plus.');
  assert.equal(fr('$v = \\frac{150\\text{ km}}{2\\text{ h}}$'), 'V égale 150 kilomètres sur 2 heures.');
  assert.equal(fr('$\\mathrm{PGCD}(84, 36) = 12$'), 'P G C D de 84 et 36, égale 12.');
  assert.equal(fr('$E = 10\\,000\\ \\mathrm{J}$'), 'E égale 10000 joules.');
  // sets, quantifiers, events: the relation qualifies, it is not a second verb
  assert.equal(fr('La suite $(u_n)_{n \\in \\mathbb{N}}$ converge.'), 'La suite U indice N, N appartenant à N converge.');
  assert.equal(fr('Pour $x \\in \\mathbb{R}_+^*$, on a $x > 0$.'), 'Pour X appartenant à R plus étoile, on a X est supérieur à 0.');
  assert.equal(fr('$\\forall \\varepsilon > 0, \\exists N \\in \\mathbb{N}$'), 'pour tout epsilon supérieur à 0, il existe N appartenant à N.');
  assert.equal(fr('On cherche $P(X \\leq 3)$ avec $X \\sim \\mathcal{B}(20 ; 0{,}1)$.'),
    'On cherche P de X inférieur ou égal à 3 avec X suivant la loi binomiale de paramètres 20 et 0,1.');
  assert.equal(fr('$\\frac{5!}{2!\\,3!} = 10$'), '5 factorielle sur 2 factorielle fois 3 factorielle égale 10.');
  assert.equal(fr('$\\mathrm{Re}(z) = 1$'), 'la partie réelle de Z égale 1.');
  assert.equal(fr('On note $f^{-1}$ sa réciproque.'), 'On note F réciproque sa réciproque.');
  // units after powers of ten, ohms, micro-
  assert.equal(fr('$n = 2{,}0 \\times 10^{-3}\\ \\mathrm{mol}$'), 'N égale 2,0 fois 10 puissance moins 3 moles.');
  assert.equal(fr('$R = 220\\ \\Omega$ et $\\ell = 5\\ \\mu\\mathrm{m}$'), 'R égale 220 ohms et l égale 5 micromètres.');
  // prose
  assert.equal(fr("L'aire vaut la moitié, c.-à-d. 6, p. ex. ici."), "L'aire vaut la moitié, c'est-à-dire 6, par exemple ici.");
  assert.equal(fr('Il y a 1 000 000 d’habitants.'), 'Il y a 1000000 d’habitants.');
  assert.equal(fr('Il dit : « Le chat dort. »'), 'Il dit: « Le chat dort. »');
});

test('French articles contract only where the reading created them', () => {
  assert.equal(contractFrench('la racine carrée de le module de Z'), 'la racine carrée du module de Z');
  assert.equal(contractFrench('X est supérieur à le PGCD'), 'X est supérieur au PGCD');
  assert.equal(contractFrench('la racine carrée de un demi'), "la racine carrée d'un demi");
  // prose is left alone: here "le" is a pronoun
  assert.equal(toSpeakable('Il suffit de le calculer.', 'fr'), 'Il suffit de le calculer.');
});

test('units are said in words, in the right number', () => {
  assert.equal(toSpeakable('Il roule à 72 km/h pendant 1 h, soit 1,5 km en 2 min.', 'fr'),
    'Il roule à 72 kilomètres par heure pendant 1 heure, soit 1,5 kilomètre en 2 minutes.');
  assert.equal(toSpeakable('The car travels 1 km in 2 min at 9.81 m/s^2.', 'en'),
    'The car travels 1 kilometer in 2 minutes at 9.81 meters per second squared.');
  assert.equal(toSpeakable('La concentration vaut 2 x 10^-3 mol/L.', 'fr'), 'La concentration vaut 2 fois 10 puissance moins 3 moles par litre.');
  assert.equal(toSpeakable('In the 1990s, 2g networks and point A.', 'en'), 'In the 1990s, 2g networks and point A.');
});

// Set theory and measure theory, as in a quiz solution and lecture notes (Quiz 1, Lectures 19-22).
const QUIZ = [
  [String.raw`A \setminus B \subseteq C \iff \forall x\,[x \in A \setminus B \Rightarrow x \in C]`,
    'A privé de B est inclus ou égal à C si et seulement si pour tout X, X appartient à A privé de B implique X appartient à C',
    'A minus B is a subset of or equal to C if and only if for all X, X is in A minus B implies X is in C'],
  [String.raw`\iff \forall x\,[\neg(x \in A \wedge x \notin B) \vee x \in C]`,
    "si et seulement si pour tout X, non entre parenthèses X appartient à A et X n'appartient pas à B, ou X appartient à C",
    'if and only if for all X, not the quantity X is in A and X is not in B, or X is in C'],
  [String.raw`\mathcal{L}^*(A) = \inf \mathcal{V}(A)`,
    'L rond étoile de A égale la borne inférieure de V rond de A',
    'script L star of A equals the infimum of script V of A'],
  [String.raw`\sum_{i \in \mathbb{N}} \frac{\varepsilon}{2^i} = \varepsilon`,
    'la somme sur I appartenant à N de epsilon sur 2 puissance I égale epsilon',
    'the sum over I in N of epsilon over 2 to the power of I equals epsilon'],
  [String.raw`A \subseteq \bigcup_{i \in \mathbb{N}} B_i`,
    "A est inclus ou égal à l'union sur I appartenant à N de B indice I",
    'A is a subset of or equal to the union over I in N of B sub I'],
  [String.raw`(a_1, b_1) \times \cdots \times (a_n, b_n)`,
    "l'intervalle ouvert de A indice 1 à B indice 1, croix et ainsi de suite croix l'intervalle ouvert de A indice N à B indice N",
    'the open interval from A sub 1 to B sub 1, cross and so on cross the open interval from A sub N to B sub N'],
  [String.raw`\sigma(\mathcal{C}) = \mathcal{B}(\overline{\mathbb{R}})`,
    'sigma de C rond égale B rond de R barre',
    'sigma of script C equals script B of R bar'],
  [String.raw`\mathcal{P}(\mathbb{R}^n)`, "l'ensemble des parties de R puissance N", 'the power set of R to the power of N'],
  [String.raw`f^+(x) = 0`, 'F plus de X égale 0', 'F plus of X equals 0'],
  [String.raw`A^c \cap B`, 'le complémentaire de A inter B', 'the complement of A intersection B'],
  [String.raw`\lambda = \mathcal{L}^*|_{\mathcal{M}}`, 'lambda égale L rond étoile, restreint à M rond', 'lambda equals script L star, restricted to script M'],
  [String.raw`[-\infty, b) = \bigcup_{k \in \mathbb{N}} [-\infty, b - 1/k]`,
    "l'intervalle de moins l'infini, inclus, à B, exclu, égale l'union sur K appartenant à N de l'intervalle fermé de moins l'infini à B moins 1 sur K",
    'the interval from negative infinity, included, to B, excluded, equals the union over K in N of the closed interval from negative infinity to B minus 1 over K'],
];

test('set theory and measure theory: quiz solutions and lecture notes', () => {
  for (const [tex, fr, en] of QUIZ) {
    assert.equal(latexToSpeech(tex, 'fr'), fr, tex);
    assert.equal(latexToSpeech(tex, 'en'), en, tex);
  }
  // a probability law still reads as one, a σ-algebra or the parts of a set do not
  assert.equal(latexToSpeech(String.raw`X \sim \mathcal{B}(n, p)`, 'fr'), 'X suit la loi binomiale de paramètres N et P');
  assert.equal(toSpeakable(String.raw`Si $\mathcal{C} = \emptyset$, il n'y a pas de tel ensemble.`, 'fr'),
    "Si C rond égale l'ensemble vide, il n'y a pas de tel ensemble.");
});

test('dictation: brackets in formulas are said where they open and close', () => {
  assert.equal(toSpeakable(String.raw`$\forall x\,[\neg(x \in A \wedge x \notin B) \vee x \in C]$`, 'fr', { dictation: true }),
    "pour tout X, ouvrez le crochet non ouvrez la parenthèse X appartient à grand A et X n'appartient pas à grand B fermez la parenthèse, ou X appartient à grand C fermez le crochet.");
  assert.equal(toSpeakable(String.raw`$\forall x\,[x \in A \Rightarrow x \in B \cup C]$`, 'en', { dictation: true }),
    'for all X, open bracket X is in capital A implies X is in capital B union capital C close bracket.');
  // outside dictation the reading stays short
  assert.equal(toSpeakable(String.raw`$\forall x\,[x \in A \Rightarrow x \in B]$`, 'fr'), 'pour tout X, X appartient à A implique X appartient à B.');
});

test('dictation: a proof is read in short groups, cut at its logical steps, each with time to write', () => {
  const parts = spokenParts(String.raw`$\iff \forall x\,[\neg(x \in A \wedge x \notin B) \vee x \in C]$ (loi conditionnelle)`, 'fr', { dictation: true });
  assert.deepEqual(parts.map((p) => p.text), [
    'si et seulement si pour tout X,',
    'ouvrez le crochet non',
    'ouvrez la parenthèse X appartient à grand A',
    "et X n'appartient pas à grand B fermez la parenthèse,",
    'ou X appartient à grand C fermez le crochet (loi conditionnelle).',
  ]);
  assert.ok(parts.every((p) => p.slow && p.pause >= 1.5 && p.pause <= 20));
  // never cut inside "fermez le crochet" or after "de"
  for (const g of dictationGroups('A privé de B est inclus dans C si et seulement si pour tout X, ouvrez le crochet X appartient à A privé de B implique X appartient à C fermez le crochet.', 'fr')) {
    assert.ok(g.split(' ').length <= 10, g);
    assert.doesNotMatch(g, /(?:^le crochet|\bfermez$|\bde$)/, g);
  }
  // a plain sentence takes longer to write than a formula of the same spoken length
  assert.ok(writingPause('there is no set to take the intersection') > writingPause('X appartient à A privé de B implique', { mathShare: 1 }));
  assert.equal(writingPause('un', { mathShare: 1 }), 1.5, 'a short pause still leaves time');
  assert.equal(writingPause(Array(40).fill('mot').join(' ')), 20, 'and never more than 20 s');
});

test('French intervals: a long, unclosed bracket costs no time', () => {
  const s = '[' + ' '.repeat(5000) + ';' + ' '.repeat(5000);
  const t0 = Date.now();
  latexToSpeech(s, 'fr');
  toSpeakable(`$${s}$`, 'fr');
  assert.ok(Date.now() - t0 < 500, `took ${Date.now() - t0} ms`);
});
