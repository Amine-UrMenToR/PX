// Probability, heard without seeing it: every letter, bar, index and bracket is said, two formulas
// written differently never sound the same, and no letter is ever described by its accent.
// Snippets written for these tests.
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';
import { probaMaths } from '../src/js/probamath.js';

const { SnapSpeech } = globalThis;
/** What the app says of an answer in the probability course. */
const heard = (md, { lang = 'fr', dictation = false } = {}) =>
  SnapSpeech.speakPieces(md, lang, dictation, 'mixed', false, undefined, 'proba').map((p) => p.text).join(' ');
const tex = (t, options) => heard(`$${t}$`, options);
/** The same answer, arriving by pieces of `size` characters. */
const streamed = (md, size, dictation = false) => {
  const s = SnapSpeech.createStream('fr', 'fr', dictation, 'mixed', false, undefined, 'proba');
  const pieces = [];
  for (let i = 0; i < md.length; i += size) pieces.push(...s.push(md.slice(i, i + size)));
  return [...pieces, ...s.finish()].map((p) => p.text).join(' ');
};

test('maths typed without dollars, or between code marks, becomes a formula', () => {
  assert.equal(probaMaths('On a P(A ∩ B) = 0,3.'), 'On a $P(A ∩ B) = 0,3$.');
  assert.equal(probaMaths('Donc `P(A|B)` vaut 0,5.'), 'Donc $P(A|B)$ vaut 0,5.');
  assert.equal(probaMaths('X suit la loi B(10 ; 0,2).'), 'X suit la loi $\\mathcal{B}(10 ; 0,2)$.');
  assert.equal(probaMaths("A' est le contraire de A."), "$A'$ est le contraire de A.");
  assert.equal(probaMaths('$P(pile) = 1/2$'), '$P(\\text{pile}) = 1/2$');
  // nothing to do: the text stays as it is
  for (const text of ['Les tirages sont indépendants.', 'On tire 3 boules (sans remise) : 2 rouges, 1 noire.', 'Voir la question 2) a).',
    '$P(A) = 0{,}3$', '`printf("%d", x);`', '`x == 1`', '```c\nint a = 1;\n```', 'Il coûte 5 $ ou 6 $.']) {
    assert.equal(probaMaths(text), text);
  }
});

test('no letter is described by its accent, however the words are typed in a formula', () => {
  const typed = ['$P(succès) = 0{,}3$', "$P(\\text{succ\\`es}) = 0{,}3$", "$P(\\text{\\'echec}) = 0{,}7$", '$P(échec) = 0{,}7$', '$P(\\text{succès}) = 0{,}3$',
    '$P(\\mathrm{échec})$', '$P(défectueux \\mid M_1) = 0{,}05$', '$P(pièce\\ défectueuse)$', '$N_{préc} = 12$', '$n_{\\text{après}} = 4$', 'P(succès) = 0,3', '`P(échec)` = 0,7',
    "$P(\\text{\\^age} \\leq 20)$", '$\\hat{p} = 0{,}4$', '$p̂ = 0{,}4$', '$P(Ā) = 0{,}7$', '$P(A̅) = 0{,}7$', '$x̄ = 12$', 'P(Ā) = 0,7', '$P(A`) = 0{,}7$', '$P(A´) = 0{,}7$', '$P(A^c)$'];
  for (const md of typed) {
    for (const lang of ['fr', 'en']) {
      for (const dictation of [false, true]) {
        const said = heard(md, { lang, dictation });
        assert.doesNotMatch(said, /accent|circonflexe|macron|backtick/i, `${md} → ${said}`);
        assert.doesNotMatch(said, /(?:^|[\s,;:(])[B-DF-HJ-NP-TV-Zb-df-hj-np-tv-zé-ëÉ-Ëîïôùûüç](?=[\s,;:.)]).*(?:^|\s)[é-ëÉ-Ëîïôùûüç](?=[\s,;:.)]|$)/u, `spelled: ${md} → ${said}`);
        assert.doesNotMatch(said, /[\u0300-\u036f`´^¯\\{}$_]/, `${md} → ${said}`);
      }
    }
  }
  assert.equal(tex('P(succès) = 0{,}3'), 'P de succès, égale 0,3.');
  assert.equal(tex('P(Ā) = 0{,}7'), 'P de A barre égale 0,7.');
});

const USUAL = [
  // events
  ['P(\\overline{A} \\cap B)', 'P de A barre inter B.'], ['P(\\overline{A \\cap B})', 'P de A inter B, le tout barre.'],
  ['P(A \\cap \\overline{B})', 'P de A inter B barre.'], ['P(A \\mid B)', 'P de A sachant B.'], ['P_B(A)', 'P de A sachant B.'], ['P(A/B)', 'P de A sachant B.'],
  ['\\frac{P(A \\cap B)}{P(B)}', 'P de A inter B, le tout sur P de B.'],
  ['P(\\{X = 1\\} \\cap \\{Y = 2\\})', 'P de entre accolades X égale 1, inter entre accolades Y égale 2.'],
  // laws
  ['X \\sim \\mathcal{B}(10 ; 0{,}2)', 'X suit la loi binomiale de paramètres 10 et 0,2.'],
  ['\\binom{n}{k}', 'K parmi N.'], ['C_n^k', 'C, N en bas, K en haut.'],
  ['P(X = k) = (1-p)^{k-1} p', "grand P de X égale K, égale entre parenthèses 1 moins P, le tout puissance K moins 1, fin de l'exposant, fois P."],
  ['\\frac{\\lambda^k}{k!}e^{-\\lambda}', 'la fraction lambda puissance K, sur K factorielle, fin de la fraction, fois E puissance moins lambda.'],
  // mean and variance
  ['E(X^2)', 'E de X carré.'], ['E(X)^2', 'entre parenthèses E de X, le tout au carré.'], ['E^2(X)', 'E au carré de X.'],
  ['V(X) = E(X^2) - E(X)^2', 'V de X égale E de X carré, moins entre parenthèses E de X, le tout au carré.'],
  ['E(2X + 3) = 2E(X) + 3', 'E de entre parenthèses 2 X plus 3, égale 2 E de X, plus 3.'],
  ['\\sum_{i=1}^{4} p_i = 1', 'la somme pour I allant de 1 à 4 de P indice I égale 1.'],
  // continuous laws
  ['e^{-t/8}', "E puissance moins T sur 8, fin de l'exposant."], ['e^{-t}/8', 'E puissance moins T, divisé par 8.'],
  ['k\\left[3x - \\frac{x^2}{2}\\right]_0^3 = 1', 'K fois entre crochets 3 X moins X au carré sur 2, évalué de 0 à 3 égale 1.'],
  ['\\int_0^3 \\frac{2}{9}(3-x)\\,dx = 1', "l'intégrale de 0 à 3 de 2 sur 9, fois entre parenthèses 3 moins X, D X égale 1."],
  ['\\mathbb{1}_{[0 ; 1]}(x)', "l'indicatrice de l'intervalle fermé de 0 à 1, en X."],
  // sequences and samples
  ['p_{n+1} = 0{,}3 p_n + 0{,}2', "P indice N plus 1, fin de l'indice, égale 0,3 P indice N, plus 0,2."],
  ['\\sqrt{\\frac{f(1-f)}{n}}', 'la racine carrée de la fraction F fois entre parenthèses 1 moins F, sur N.'],
];

test('the usual formulas are said so that they can be written, dictation off', () => {
  for (const [t, said] of USUAL) assert.equal(tex(t), said, t);
  assert.equal(heard("A' est le contraire de A."), 'A prime est le contraire de A.');
});

// [this, not that]
const LOOK_ALIKES = [
  // bars and marks
  ['P(A)', 'P(\\overline{A})'], ['P(\\overline{A})', "P(A')"], ['P(\\overline{A \\cap B})', 'P(\\overline{A} \\cap \\overline{B})'], ['P(\\overline{A \\cap B})', 'P(\\overline{A} \\cap B)'],
  ['P(\\overline{A} \\cap B)', 'P(A \\cap \\overline{B})'], ['P(\\overline{A \\cap B})', 'P(A \\cap \\overline{B})'], ['P(\\overline{A \\cup B})', 'P(\\overline{A} \\cup \\overline{B})'],
  ['P(A \\mid \\overline{B})', 'P(\\overline{A} \\mid B)'], ['P(\\overline{A} \\mid B)', '\\overline{P(A \\mid B)}'],
  // events
  ['P(A \\mid B)', 'P(A \\cap B)'], ['P(A \\mid B)', 'P(B \\mid A)'], ['P(A \\cap B)', 'P(A \\cup B)'], ['P(A \\cap B)', 'P(AB)'], ['P(A \\setminus B)', 'P(A \\cap B)'],
  ['P(A)P(B \\mid A)', 'P(A)P(B)'], ['P(A \\cap B \\cap C)', 'P(A \\cap B)P(C)'], ['P((A \\cup B) \\cap C)', 'P(A \\cup (B \\cap C))'],
  // signs
  ['P(X < 2)', 'P(X \\leq 2)'], ['P(X > 2)', 'P(X \\geq 2)'], ['P(X = 2)', 'P(X \\neq 2)'], ['P(X \\leq 2)', 'P(X \\geq 2)'], ['p \\approx 0{,}3', 'p = 0{,}3'],
  ['P(1 \\leq X \\leq 3)', 'P(1 < X \\leq 3)'], ['P(1 \\leq X < 3)', 'P(1 \\leq X \\leq 3)'],
  // capitals
  ['p(X = x)', 'p(X = X)'], ['x_i', 'X_i'], ['F_X(x)', 'f_X(x)'], ['n_i', 'N_i'], ['P = p', 'p = P'], ['X_1 = x_1', 'x_1 = X_1'],
  // indices and exponents
  ['C_n^k', 'C_k^n'], ['C_n^k', 'A_n^k'], ['\\binom{n}{k}', '\\binom{k}{n}'], ['(1-p)^{k-1}', '(1-p)^k - 1'], ['2^{n-1}', '2^n - 1'], ['p_{n+1}', 'p_n + 1'], ['p^k (1-p)^{n-k}', 'p^k (1-p)^n - k'],
  ['e^{-t/8}', 'e^{-t}/8'], ['e^{-\\lambda t}', 'e^{-\\lambda} t'], ['e^{-2x} + 1', 'e^{-2x + 1}'], ['1 - e^{-\\lambda t}', '(1 - e^{-\\lambda})t'],
  // means
  ['E(X^2)', 'E(X)^2'], ['V(X) = E(X^2) - E(X)^2', 'V(X) = E(X)^2 - E(X^2)'], ['E(X + Y)', 'E(X) + Y'], ['E(2X)', 'E(2)X'], ['E(XY)', 'E(X)E(Y)'], ['V(aX + b)', 'V(aX) + b'], ['\\sigma(X)', '\\sigma^2(X)'],
  ['\\sum_{i=1}^n x_i^2 p_i - m^2', '\\sum_{i=1}^n (x_i^2 p_i - m^2)'], ['\\sum_{i=1}^n x_i p_i', '(\\sum_{i=1}^n x_i) p_i'],
  // roots and fractions
  ['\\sqrt{np}(1-p)', '\\sqrt{np(1-p)}'], ['\\sqrt{\\frac{p(1-p)}{n}}', '\\frac{\\sqrt{p(1-p)}}{n}'], ['\\sqrt{V(X)} + 1', '\\sqrt{V(X) + 1}'],
  ['\\frac{4}{3}x^2', '\\frac{4}{3x^2}'], ['\\frac{4}{3}\\ln 4', '\\frac{4}{3\\ln 4}'], ['\\frac{2}{5} \\times 3', '\\frac{2}{5 \\times 3}'], ['\\frac{1}{2}x', '\\frac{1}{2x}'],
  ['\\frac{1}{\\lambda} + 3', '\\frac{1}{\\lambda + 3}'], ['\\frac{1}{b-a} + 1', '\\frac{1}{b-a+1}'], ['\\frac{1}{b-a} \\times (x-a)', '\\frac{1}{(b-a)(x-a)}'],
  ['\\frac{n!}{k!}(n-k)!', '\\frac{n!}{k!(n-k)!}'], ['\\frac{P(A \\cap B)}{P(B)}', 'P(A) \\cap \\frac{B}{P(B)}'], ['\\frac{C_5^2}{C_8^3}', 'C_5^{2/C_8^3}'], ['1 - \\frac{1}{2n}', '1 - \\frac{1}{2}n'],
  ['\\left(\\frac{1}{2}\\right)^3', '\\frac{1}{2^3}'], ['\\left(\\frac{1}{6}\\right)^2 \\times \\frac{5}{6}', '\\frac{1}{6^2} \\times \\frac{5}{6}'],
  // intervals and sets
  ['[0 ; 1]', '[0 ; 1['], [']0 ; 1]', '[0 ; 1]'], ['(1, 2)', '\\{1, 2\\}'], ['X \\in \\{1, 2\\}', 'X = 1, 2'], ['\\text{Card}(A)', '|A|'],
];

test('a capital that would be written small is said, even alone in its answer', () => {
  for (const [t, said] of [['F(2) = 0{,}8', 'grand F de 2 égale 0,8.'], ['f(2) = 0{,}8', 'F de 2 égale 0,8.'], ['N = 50', 'grand N égale 50.'], ['n = 50', 'N égale 50.'],
    ['N_3 = 45', 'grand N indice 3 égale 45.'], ['X_1 + X_2', 'grand X indice 1 plus grand X indice 2.'], ['P_n = 1', 'grand P indice N égale 1.'],
    // the usual ones stay short
    ['P_B(A) = 0{,}3', 'P de A sachant B, égale 0,3.'], ['X \\sim \\mathcal{N}(0 ; 1)', 'X suit la loi normale de paramètres 0 et 1.'], ['E(X) = 2', 'E de X égale 2.']]) {
    assert.equal(tex(t), said, t);
  }
});

test('two formulas written differently never sound the same, dictation on or off', () => {
  for (const lang of ['fr', 'en']) {
    for (const dictation of [false, true]) {
      for (const [a, b] of LOOK_ALIKES) {
        assert.notEqual(tex(a, { lang, dictation }), tex(b, { lang, dictation }), `${lang}, dictation ${dictation}: ${a} / ${b}`);
      }
    }
  }
});

test('an answer that arrives by pieces is read like the whole one', () => {
  const md = 'On note A : « la pièce est défectueuse ».\n\nP(A) = 0,4 × 0,05 + 0,6 × 0,02 = 0,032\n\n`P(M₁|A)` = $\\frac{0{,}02}{0{,}032}$ = 0,625\n\n'
    + '$P(succès) = 0{,}3$ et $P(\\overline{A}) = 0{,}968$.\n';
  // (whether the letters are all capitals is known at the end only: "grand P" then, for "Lettres en majuscules. P")
  const words = (said) => said.replace(/Lettres en majuscules\. |grand /g, '');
  for (const dictation of [false, true]) {
    for (const size of [1, 7, 40]) assert.equal(words(streamed(md, size, dictation)), words(heard(md, { dictation })), `${size}, ${dictation}`);
  }
});

// "typed ;; the same in LaTeX"
const PAIRS = String.raw`
V(X) = E(X²) - E(X)² = 10 - 3² = 1 ;; $V(X) = E(X^2) - E(X)^2 = 10 - 3^2 = 1$
V(X) = E(X²) - [E(X)]² = 4,5 - 2² = 0,5 ;; $V(X) = E(X^2) - [E(X)]^2 = 4{,}5 - 2^2 = 0{,}5$
P(S = 0) = (1 - p)² ;; $P(S = 0) = (1 - p)^2$
P(X = k) = C(n,k) p^k (1-p)^(n-k) ;; $P(X = k) = C_{n}^{k} p^{k} (1-p)^{n-k}$
P(X = k) = C(5,k) × 0,2^k × 0,8^(5-k) ;; $P(X = k) = C_{5}^{k} \times 0{,}2^{k} \times 0{,}8^{5-k}$
P(X = 2) = C₅² × 0,2² × 0,8³ = 0,2048 ;; $P(X = 2) = C_{5}^{2} \times 0{,}2^{2} \times 0{,}8^{3} = 0{,}2048$
P(X = k) = (1 - p)ᵏ⁻¹ p ;; $P(X = k) = (1 - p)^{k-1} p$
P(X = k) = (1-p)^(k-1) × p ;; $P(X = k) = (1-p)^{k-1} \times p$
P(X = k) = e⁻³ × 3ᵏ / k! ;; $P(X = k) = e^{-3} \times 3^{k} / k!$
P(X = 0) = e^(-3) ≈ 0,0498 ;; $P(X = 0) = e^{-3} \approx 0{,}0498$
P(X = 2) = e^-3 * 3^2 / 2! ;; $P(X = 2) = e^{-3} \times 3^{2} / 2!$
P(X ≥ 1) = 1 - P(X = 0) = 1 - 0,8⁵ ;; $P(X \geq 1) = 1 - P(X = 0) = 1 - 0{,}8^{5}$
P(X >= 2) = 1 - P(X = 0) - P(X = 1) ;; $P(X \geq 2) = 1 - P(X = 0) - P(X = 1)$
P(Ā ∩ B̄) = 1 - P(A ∪ B) ;; $P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B)$
P(A|B) = P(A ∩ B) / P(B) = 0,2/0,4 = 0,5 ;; $P(A | B) = P(A \cap B) / P(B) = 0{,}2/0{,}4 = 0{,}5$
P_B(A) = 0,5 ;; $P_{B}(A) = 0{,}5$
E(X) = n × p = 10 × 0,2 = 2 ;; $E(X) = n \times p = 10 \times 0{,}2 = 2$
E(X) = n x p = 10 x 0,2 = 2 ;; $E(X) = n \times p = 10 \times 0{,}2 = 2$
E(X) = np = 10*0,2 = 2 ;; $E(X) = np = 10 \times 0{,}2 = 2$
V(X) = np(1-p) = 1,6 ;; $V(X) = np(1-p) = 1{,}6$
V(X) = n·p·(1-p) = 1,6 ;; $V(X) = n \cdot p \cdot (1-p) = 1{,}6$
σ(X) = √V(X) = √1,6 ≈ 1,26 ;; $\sigma(X) = \sqrt{V(X)} = \sqrt{1{,}6} \approx 1{,}26$
σ = √(npq) ≈ 1,26 ;; $\sigma = \sqrt{npq} \approx 1{,}26$
E(X) = Σ xᵢ P(X = xᵢ) = 2,5 ;; $E(X) = \sum x_{i} P(X = x_{i}) = 2{,}5$
E(X) = ∑ xᵢpᵢ = 2,5 ;; $E(X) = \sum x_{i} p_{i} = 2{,}5$
x̄ = (1/N) Σ nᵢxᵢ = 12,5 ;; $\overline{x} = (1/N) \sum n_{i} x_{i} = 12{,}5$
X̄ = (1/N) × Σ nᵢcᵢ = 1170/50 = 23,4 ;; $\overline{X} = (1/N) \times \sum n_{i} c_{i} = 1170/50 = 23{,}4$
f(x) = λe^(-λx) ;; $f(x) = λ e^{-λ x}$
f(x) = 0,5 e^(-0,5x) si x ≥ 0 ;; $f(x) = 0{,}5 e^{-0{,}5x}$ si $x \geq 0$
F(x) = 1 - e⁻⁰·⁵ˣ ;; $F(x) = 1 - e^{-0{,}5x}$
P(T > t) = e^(-λt) ;; $P(T > t) = e^{-λt}$
P(T > 3 + 5 | T > 3) = P(T > 5) ;; $P(T > 3 + 5 | T > 3) = P(T > 5)$
E(X) = 1/λ = 8 ;; $E(X) = 1/λ = 8$
V(X) = 1/λ² = 64 ;; $V(X) = 1/λ^{2} = 64$
E(X) = (a+b)/2 = 7,5 ;; $E(X) = (a+b)/2 = 7{,}5$
V(X) = (b-a)²/12 = 18,75 ;; $V(X) = (b-a)^{2}/12 = 18{,}75$
∫₀⁴ k(4x - x²) dx = 1 ;; $\int_{0}^{4} k(4x - x^{2}) dx = 1$
∫ f(x) dx = 1 ;; $\int f(x) dx = 1$
F(x) = ∫₀ˣ f(t) dt ;; $F(x) = \int_{0}^{x} f(t) dt$
f(x) = 3/32 x (4 - x) ;; $f(x) = 3/32 x (4 - x)$
uₙ₊₁ = 0,3 × uₙ ;; $u_{n+1} = 0{,}3 \times u_{n}$
pₙ₊₁ = 0,3 pₙ + 0,6 ;; $p_{n+1} = 0{,}3 p_{n} + 0{,}6$
uₙ = u₁ × qⁿ⁻¹ ;; $u_{n} = u_{1} \times q^{n-1}$
u_n = u_1 * q^(n-1) ;; $u_n = u_1 \times q^{n-1}$
lim pₙ = 6/7 ;; $\lim p_{n} = 6/7$
lim 0,3ⁿ⁻¹ = 0 ;; $\lim 0{,}3^{n-1} = 0$
lim(n→+∞) pₙ = 6/7 ;; $\lim_{n \to +\infty} p_{n} = 6/7$
lim_{n→∞} pₙ = 6/7 ;; $\lim_{n \to \infty} p_{n} = 6/7$
Z = (X - μ)/σ ;; $Z = (X - μ)/σ$
Card(Ω) = C(10,3) = 120 ;; $\text{Card}(Ω) = C_{10}^{3} = 120$
card(A ∩ B) = 12 ;; $\text{card}(A \cap B) = 12$
|Ω| = 6³ = 216 ;; $|Ω| = 6^{3} = 216$
A₁₀³ = 720 ;; $A_{10}^{3} = 720$
A(10,3) = 720 ;; $A_{10}^{3} = 720$
X(Ω) = {0, 1, 2, 3} ;; $X(Ω) = \{0, 1, 2, 3\}$
Ω = {P, F} ;; $Ω = \{P, F\}$
k ∈ {0, 1, …, n} ;; $k \in \{0, 1, \ldots, n\}$
X ∈ [0 ; 15] ;; $X \in [0 ; 15]$
Me ∈ [20 ; 30[ ;; $Me \in [20 ; 30[$
Me = 20 + (25 - 20)/18 × 10 ≈ 22,78 ;; $Me = 20 + (25 - 20)/18 \times 10 \approx 22{,}78$
Mo = 20 + 0,4/(0,4 + 1,2) × 10 = 22,5 ;; $Mo = 20 + 0{,}4/(0{,}4 + 1{,}2) \times 10 = 22{,}5$
Q₁ = 10 + [(12,5 - 6)/14] × 10 ≈ 14,64 ;; $Q_{1} = 10 + [(12{,}5 - 6)/14] \times 10 \approx 14{,}64$
Q1 = 12 et Q3 = 18 ;; $Q_1 = 12$ et $Q_3 = 18$
EI = Q₃ - Q₁ = 6 ;; $EI = Q_{3} - Q_{1} = 6$
Cv = σ/x̄ = 0,4824 ;; $Cv = σ/\overline{x} = 0{,}4824$
dᵢ = nᵢ/aᵢ ;; $d_{i} = n_{i}/a_{i}$
fᵢ = nᵢ/N ;; $f_{i} = n_{i}/N$
P(1 ≤ X ≤ 3) = F(3) - F(1) ;; $P(1 \leq X \leq 3) = F(3) - F(1)$
P(A) + P(B) + P(C) = 1 ;; $P(A) + P(B) + P(C) = 1$
P(D) = 0,5 x 0,02 + 0,5 x 0,04 = 0,03 ;; $P(D) = 0{,}5 \times 0{,}02 + 0{,}5 \times 0{,}04 = 0{,}03$
P(A) x P(B) = 0,2 ;; $P(A) \times P(B) = 0{,}2$
P(S = 2) = P(X₁ = 1) x P(X₂ = 1) = p² ;; $P(S = 2) = P(X_{1} = 1) \times P(X_{2} = 1) = p^{2}$
pₙ₊₁ = (0,9 - 0,6) x pₙ + 0,6 ;; $p_{n+1} = (0{,}9 - 0{,}6) \times p_{n} + 0{,}6$
P(X = 4) = (e⁻⁶ × 6⁴)/4! = 54e⁻⁶ ;; $P(X = 4) = (e^{-6} × 6^{4})/4! = 54e^{-6}$
n! = 120 ;; $n! = 120$
E(aX + b) = aE(X) + b ;; $E(aX + b) = aE(X) + b$
V(3X - 2) = 9V(X) ;; $V(3X - 2) = 9V(X)$
E(X + Y) = E(X) + E(Y) ;; $E(X + Y) = E(X) + E(Y)$
Cov(X, Y) = E(XY) - E(X)E(Y) = 0 ;; $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y) = 0$
A ∩ B = ∅ ;; $A \cap B = \emptyset$
P(A) = 1/2 = 0,5 = 50 % ;; $P(A) = 1/2 = 0{,}5 = 50 \%$
P(F₁ ∩ D) = P(F₁) × P(D|F₁) ;; $P(F_{1} \cap D) = P(F_{1}) \times P(D | F_{1})$
P(R₁ ∩ B₂) = 3/5 × 2/4 = 0,3 ;; $P(R_{1} \cap B_{2}) = 3/5 \times 2/4 = 0{,}3$
p̂ = 0,45 ;; $\hat{p} = 0{,}45$
0 ≤ p ≤ 1 ;; $0 \leq p \leq 1$
(1 - p)² ;; $(1 - p)^{2}$
2p(1 - p) ;; $2p(1 - p)$
[10 ; 20[ ;; $[10 ; 20[$
nᵢ ;; $n_{i}$
F(Me) = 1/2 ⇔ e^(-Me/8) = 1/2 ;; $F(Me) = 1/2 \Leftrightarrow e^{-Me/8} = 1/2$
ln(0,5) = -λt ;; $\ln(0{,}5) = -λt$
t = ln(2)/λ ≈ 5,55 ;; $t = \ln(2)/λ \approx 5{,}55$
2 × 3 = 6 ;; $2 \times 3 = 6$
10/29 ≈ 0,3448 ;; $10/29 \approx 0{,}3448$
P(X₁ + X₂ = 3) = 1/6 ;; $P(X_{1} + X_{2} = 3) = 1/6$
`.trim().split('\n').map((l) => l.split(';;').map((s) => s.trim()));

test('a formula typed the way a model types it, or between code marks, is read like its LaTeX', () => {
  const end = (s) => s.replace(/\s+/g, ' ').replace(/[.]$/, '');
  for (const [typed, latex] of PAIRS) {
    for (const dictation of [false, true]) {
      const want = end(heard(latex, { dictation }));
      assert.equal(end(heard(typed, { dictation })), want, typed);
      if (/ (?:si|et) /.test(typed) || typed === 'nᵢ') continue;                // (words between the code marks: not one formula)
      assert.equal(end(heard(`\`${typed}\``, { dictation })), want, `code: ${typed}`);
    }
  }
});

test('an ordinary sentence of an exercise never becomes a formula', () => {
  const prose = String.raw`
On tire 3 boules (sans remise) : 2 rouges, 1 noire.
Voir la question 2) a).
Exercice 2 - Partie A
Question 3 (2 points)
Le 12/05/2024, année 2024/2025.
5 boules : 2 rouges - 3 noires
Un jeu de 32 cartes, 4 as et 28 autres cartes.
Il y a 10 % de pièces défectueuses, soit 1 pièce sur 10.
a) A et B sont indépendants.
Les événements A, B et C forment une partition.
Le client choisit A/B et/ou C ; la vitesse est en km/h ou en m/s.
n°3 et (1) et (a) et [1] et [voir le cours]
La p-valeur, le n-ième jour, le k-ième tirage.
Au 1er tirage, 2e tirage, 3ème tirage, 1re boule, à 3 h 30.
v.a. X et v.a.r. Y, i.e. une variable.
De 30 min - 45 min environ, soit ~ 30 %.
Vrai/faux, oui/non, pile/face, succès/échec.
Il coûte 5 $ ou 6 $, ou 12 € - 5 €.
etc... Et voilà... fin.
S3 et S5, TP1, TD 2, Q1 et Q2 du sujet.
L'effectif total est 50 et la classe modale est la 3e.
Réponse : 3 personnes (dont 2 femmes), 4 hommes.
On obtient 4 cas, puis 3 cas et 2 cas.
La carte est un as (A) ou un roi (R).
La loi de X est donnée par le tableau.
C'est un tirage avec remise de k boules parmi n.
I. Loi de X ; II. Espérance ; III. Variance.
Soit A l'événement « la boule est rouge ».
Dans 2 cas sur 3, on gagne 5 euros.
- 3 boules noires
* 2 boules rouges
1. Calculer la moyenne.
2) Calculer la variance.
Machine M1 : 40 % de la production.
Groupe A - Groupe B
12 h - 14 h, page 3/4, 2 x par jour
Le dé a 6 faces : 1, 2, 3, 4, 5, 6.
On a (voir a) deux cas.
Il faut n > 30 personnes environ.
The die has 6 faces (1 to 6). I draw a card.
A card is drawn: it is a king - or a queen.
I think a player wins 2 - 1.
`.trim().split('\n');
  // (a letter alone may be set as maths: the words around it stay where they are)
  const bare = (s) => s.replace(/\$([^$\\]*)\$/g, '$1');
  for (const line of prose) assert.equal(bare(probaMaths(line)), bare(line));
});

test('what an exercise is about never changes how its formulas are read', () => {
  const body = 'On note A et B deux événements.\n\n$P(A \\cap B) = P(A) \\times P(B) = 0{,}3$\n\n$P(\\overline{A + B}) = 1 - P(A + B)$\n\n$P(\\overline{A}) = 0{,}7$ et $C_{10}^{3} = 120$';
  const themes = ['(loi de De Morgan)', "L'automate est en panne.", 'Un canal binaire transmet des bits.', 'Les paquets traversent le réseau.', 'Une porte logique est en panne.', 'On remplit la table de vérité.',
    'Un exercice de grammaire.', 'Un langage régulier.', 'Un code en hexadécimal.', 'La base de données SQL.', 'Le programme en C affiche le résultat.', 'De Morgan\'s law.', 'A binary channel sends bits.', 'Un code de Hamming.'];
  for (const course of ['proba', '']) {
    for (const dictation of [false, true]) {
      const read = (md) => SnapSpeech.speakPieces(md, 'fr', dictation, 'mixed', false, undefined, course).map((p) => p.text).join('\n');
      const alone = read(body);
      for (const theme of themes) assert.ok(read(`${theme}\n\n${body}`).endsWith(alone), `${course} ${dictation}: ${theme}\n${read(`${theme}\n\n${body}`)}\n--\n${alone}`);
    }
  }
});

test('rows of signs, products, remarks in brackets, units, crochets and integrals: said so that they can be written', () => {
  for (const [t, said] of [
    // only the first sign of a row is a verb
    ['P(A) = \\frac{2}{6} = \\frac{1}{3} \\approx 0{,}333 \\neq 0{,}5', 'P de A égale 2 sur 6 égale un tiers, environ égal à 0,333, différent de 0,5.'],
    ['0 \\le P(A) = 0{,}3 \\le 1', '0 est inférieur ou égal à P de A égale 0,3, inférieur ou égal à 1.'],
    ['P(X > 3) = 1 - P(X \\le 3) \\approx 0{,}25 < 0{,}5', 'P de X supérieur à 3, égale 1 moins P de X inférieur ou égal à 3, environ égal à 0,25, inférieur à 0,5.'],
    // products of a sum, products after a slash
    ['0{,}5 \\times 0{,}02 + 0{,}3 \\times 0{,}03', '0,5 fois 0,02, plus 0,3 fois 0,03.'],
    ['(37{,}5 - 20)/18 \\times 10', 'entre parenthèses 37,5 moins 20, sur 18, fois 10.'],
    ['\\frac{\\frac{5}{15}}{\\frac{9}{15}} = \\frac{5}{9}', 'la fraction, en haut 5 sur 15, en bas 9 sur 15, égale 5 sur 9.'],
    // words in a formula
    ['P(\\text{aucun appel}) = 0{,}1', "P d'aucun appel, égale 0,1."], ['P(\\text{échec}) = 1 - P(\\text{succès})', "P d'échec, égale 1 moins P de succès."],
    // big omega, sets, letters that are capitals
    ['P(\\Omega) = 1', 'P de grand oméga égale 1.'], ['k \\in \\mathbb{N}^*', 'K appartient à N étoile.'], ['EI = Q_3 - Q_1 = 4', 'grand E grand I égale grand Q indice 3 moins grand Q indice 1 égale 4.'],
    // units
    ['127{,}44\\ \\text{cm}^2', '127,44 centimètres carrés.'], ['18{,}75\\ \\text{min}^2', '18,75 minutes au carré.'],
    // integrals
    ['\\int_0^{+\\infty} e^{-x} dx = 1', "l'intégrale de 0 à plus l'infini de E puissance moins X, D X égale 1."],
    ['\\int_0^{+\\infty} (x+1) e^{-x} dx', "l'intégrale de 0 à plus l'infini, entre parenthèses X plus 1, fois E puissance moins X, D X."],
  ]) assert.equal(tex(t), said, t);
  for (const [md, said] of [
    ['$P(A \\cap B) = P(A)P(B)$ (événements indépendants)', 'P de A inter B, égale P de A fois P de B, (événements indépendants).'],
    ['$P(A) > 0{,}5$ → on conclut que l\'événement est probable.', "P de A est supérieur à 0,5, flèche, on conclut que l'événement est probable."],
    ['$1, 2, \\ldots, 8$', "1, 2, et ainsi de suite jusqu'à 8."], ['$(u_n)$ est géométrique.', 'la suite U indice N est géométrique.'],
    ['Une variance de 5 €² et 18,75 min².', 'Une variance de 5 euros au carré et 18,75 minutes au carré.'],
  ]) assert.equal(heard(md), said, md);
  // the end of nested brackets, dictated
  assert.match(tex('[(1 + 2) \\times 3]^2', { dictation: true }), /ouvrez le crochet .*fermez le crochet, au carré/);
});
