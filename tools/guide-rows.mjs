// What the writing guide shows (tools/build-guide.mjs). Only the things to write are listed here:
// what you hear is always asked from the app's own speech code, so the two can't disagree.
//
// A maths row is LaTeX, a code row { code, lang } or { inline }; either can be [row, note].
const c = (code, lang = 'c') => ({ code, lang });

/** The summary on the first page. */
export const ESSENTIALS = [
  'a \\times b', '\\frac{a}{b}', 'a \\pm b', 'a \\neq b', 'a \\approx b', 'a \\leq b', 'a \\geq b',
  'x^2', 'x^n', 'x_n', '\\sqrt{x}', '|x|', '\\infty', 'f(x)', "f'(x)",
  'x \\in A', 'x \\notin A', 'A \\subset B', 'A \\cup B', 'A \\cap B', '\\emptyset',
  '\\forall x', '\\exists x', 'p \\Rightarrow q', 'p \\Leftrightarrow q', '\\neg p', '\\vec{u}',
  '\\sum_{i=1}^{n} i', '\\int_0^1 f(x)\\,dx', '\\lim_{x \\to 0} f(x)',
];

/** Written differently, so never said the same way (test/write-it-down.test.js). */
export const LOOK_ALIKES = [
  ['\\sqrt{x+1}', '\\sqrt{x} + 1'], ['x^{n+1}', 'x^n + 1'], ['x_{n+1}', 'x_n + 1'], ['x^2', 'x_2'], ['\\frac{a+b}{c}', 'a + \\frac{b}{c}'],
  ['\\frac{a}{b+c}', '\\frac{a}{b} + c'], ['\\frac{\\sqrt{a}}{b}', '\\sqrt{\\frac{a}{b}}'], ['|x+1|', '|x| + 1'], ['f(x+1)', 'f(x) + 1'], ['(-x)^2', '-x^2'],
  ['(a, b)', '\\{a, b\\}'], [']a, b[', '[a, b]'], ['x^{(n)}', 'x^n'], ['\\Delta', '\\delta'], ['\\exists x', '\\exists! x'],
  ['A \\subset B', 'A \\subseteq B'], ['A \\subset B', 'A \\not\\subset B'],
];

/** Small letter, capital (when it isn't a Latin one). */
export const GREEK = [
  ['\\alpha'], ['\\beta'], ['\\gamma', '\\Gamma'], ['\\delta', '\\Delta'], ['\\varepsilon'], ['\\zeta'], ['\\eta'], ['\\theta', '\\Theta'], ['\\iota'], ['\\kappa'],
  ['\\lambda', '\\Lambda'], ['\\mu'], ['\\nu'], ['\\xi', '\\Xi'], ['\\pi', '\\Pi'], ['\\rho'], ['\\sigma', '\\Sigma'], ['\\tau'], ['\\varphi', '\\Phi'], ['\\chi'],
  ['\\psi', '\\Psi'], ['\\omega', '\\Omega'],
];

/** Words of Dictation that aren't signs: checked against what the app says for `sample`. */
const lines = { code: 'def f(x):\n    return x\n\nf(2)', lang: 'python' };
export const TYPING = [
  { fr: 'retour à la ligne', en: 'new line', sample: lines, type: 'Press Enter' },
  { fr: 'ligne vide', en: 'blank line', sample: lines, type: 'Leave a whole line empty' },
  { fr: 'indentation de 4 espaces', en: 'indent 4 spaces', sample: lines, type: 'Start the line with 4 spaces' },
  { fr: 'majuscule Main', en: 'capital Main', sample: c('class Main {', 'java'), type: '<code>Main</code>: capital first letter' },
  { fr: 'en majuscules max', en: 'all caps max', sample: c('#define MAX 10'), type: '<code>MAX</code>: the whole word in capitals' },
  { fr: 'print F, en un seul mot', en: 'print F, one word', sample: c('printf("a");'), type: '<code>printf</code>: no space, no capital' },
  { fr: 'get Element By I D, en un seul mot, avec E, B et I en majuscules', en: 'get Element By I D, one word, with capitals E, B and I',
    sample: c('document.getElementById("a")', 'javascript'), type: '<code>getElementById</code>' },
  { fr: 'C P espace A point T X T', en: 'C P space A dot T X T', sample: c('cp a.txt b.txt', 'bash'), type: '<code>cp a.txt</code>: one space' },
  { fr: 'ouvrez les guillemets … fermez les guillemets', en: 'open quote … close quote', sample: c('x = "a b";'), type: '<code>"…"</code>' },
];

export const SECTIONS = [
  {
    title: 'Numbers and operations', fr: 'Nombres et opérations',
    rows: [
      'a + b', 'a - b', 'a \\times b', 'a \\cdot b', 'a \\div b', '\\frac{a}{b}', '-3', 'a \\pm b', '3{,}14', '50\\,\\%',
      'n!', '|x|', '\\infty', '-\\infty', '\\ldots', '\\lfloor x \\rfloor', '\\lceil x \\rceil',
    ],
  },
  {
    title: 'Comparisons', fr: 'Comparaisons',
    rows: [
      'a = b', 'a \\neq b', 'a \\approx b', 'a < b', 'a > b', 'a \\leq b', 'a \\geq b', 'a \\ll b', 'a \\gg b',
      'a \\equiv b', 'a \\equiv b \\pmod{n}', 'a \\sim b', 'a \\propto b', '0 < x \\leq 1',
    ],
  },
  {
    title: 'Fractions, powers, indices, roots', fr: 'Fractions, puissances, indices, racines',
    rows: [
      '\\frac{1}{2}', '\\frac{1}{3}', '\\frac{3}{4}', '\\frac{3}{7}', '\\frac{a+b}{c}', '\\frac{x+1}{x-1}',
      'x^2', 'x^3', 'x^n', 'x^{n+1}', 'x^{-1}', '10^{-3}', 'e^x', 'e^{-x}', '(x+1)^2',
      'x_1', 'x_n', 'x_{n+1}', 'x_{i,j}', 'x_1^2', '\\sqrt{x}', '\\sqrt{x+1}', '\\sqrt[3]{x}', '\\sqrt[n]{x}',
    ],
  },
  {
    title: 'Brackets and intervals', fr: 'Parenthèses et intervalles',
    rows: [
      '2(x+1)', '(a+b)(a-b)', 'f(x)', 'f(x+1)', '(x, y)', '\\{a, b\\}', '[a, b]', [']a, b[', 'in English books: (a, b)'], '[a, b[', ']a, b]', '[0, +\\infty[',
    ],
  },
  {
    title: 'Letters and marks', fr: 'Lettres et signes au-dessus',
    rows: ['f(x) = F(x)', "f'(x)", "f''(x)", '\\bar{z}', '\\hat{x}', '\\tilde{x}', '\\vec{u}', 'x^*', 'x^{(i)}'],
  },
  {
    title: 'Sets', fr: 'Ensembles',
    rows: [
      'x \\in A', 'x \\notin A', 'A \\subset B', 'A \\subseteq B', 'A \\not\\subset B', 'A \\subsetneq B', 'A \\supset B', 'A \\cup B', 'A \\cap B', 'A \\setminus B',
      'A \\times B', '\\emptyset', '\\mathcal{P}(E)', '\\operatorname{card}(A)', '\\mathbb{N}', '\\mathbb{Z}', '\\mathbb{Q}', '\\mathbb{R}', '\\mathbb{C}',
      '\\mathbb{R}^*', '\\mathbb{R}_+', '\\mathbb{R}^n', '\\{x \\in \\mathbb{R} \\mid x > 0\\}',
    ],
  },
  {
    title: 'Logic', fr: 'Logique',
    rows: [
      '\\forall x', '\\exists x', '\\exists! x', '\\nexists x', 'p \\land q', 'p \\lor q', '\\neg p', 'p \\Rightarrow q', 'p \\not\\Rightarrow q', 'p \\Leftarrow q', 'p \\Leftrightarrow q',
      'a \\mid b', 'a \\nmid b', '\\therefore', '\\forall x \\in \\mathbb{R}, \\exists n \\in \\mathbb{N}',
    ],
  },
  {
    title: 'Functions, limits, derivatives, integrals', fr: 'Fonctions, limites, dérivées, intégrales',
    rows: [
      'f : E \\to F', 'x \\mapsto x^2', 'f \\circ g', 'f^{-1}(x)', 'f^{(n)}(x)', '\\frac{dy}{dx}', '\\frac{d^2y}{dx^2}', '\\frac{\\partial f}{\\partial x}', '\\nabla f',
      '\\lim_{x \\to 0} f(x)', '\\lim_{x \\to +\\infty} f(x)', '\\lim_{x \\to 0^+} f(x)', '\\lim_{x \\to a^-} f(x)',
      '\\sum_{i=1}^{n} i', '\\sum_{n=0}^{+\\infty} u_n', '\\prod_{i=1}^{n} i', '\\int_0^1 f(x)\\,dx', '\\int f(x)\\,dx', '\\iint_D f(x,y)\\,dx\\,dy',
      '\\left[F(x)\\right]_0^1', '\\sin x', '\\cos x', '\\tan x', '\\sin^2 x', '\\arcsin x', '\\ln x', '\\log_2 n', '\\exp(x)', 'O(n \\log n)',
      'u_{n+1} = u_n + 2', '(u_n)_{n \\in \\mathbb{N}}', '\\max(a, b)', '\\min(a, b)',
    ],
  },
  {
    title: 'Vectors, matrices, geometry', fr: 'Vecteurs, matrices, géométrie',
    rows: [
      '\\overrightarrow{AB}', '\\vec{u} \\cdot \\vec{v}', '\\vec{u} \\wedge \\vec{v}', '\\|\\vec{u}\\|', '\\langle u, v \\rangle',
      '\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}', '\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}', '\\det(A)', 'A^{-1}', 'A^T', 'I_n', '\\ker f', '\\dim E',
      '\\vec{u} \\perp \\vec{v}', '(AB) \\parallel (CD)', '[AB]', '[AB)', '\\widehat{ABC}', '90^\\circ',
      '\\begin{cases} x + y = 3 \\\\ x - y = 1 \\end{cases}',
    ],
  },
  {
    title: 'Probability, counting, complex numbers', fr: 'Probabilités, dénombrement, complexes',
    rows: [
      'P(A)', 'P(A \\cap B)', 'P(A \\mid B)', ['P_B(A)', 'the same as P(A | B): both are right'], 'E(X)', 'V(X)', '\\sigma(X)', '\\binom{n}{k}', 'C_n^k', 'A_n^k', 'X \\sim \\mathcal{N}(0, 1)', 'X \\sim \\mathcal{B}(n, p)',
      'z = a + ib', '|z|', 'e^{i\\pi}', '\\arg(z)',
    ],
  },
  {
    title: 'Boolean algebra and number bases', fr: 'Algèbre de Boole et bases', logic: true,
    rows: [
      'A \\cdot B', '\\overline{A}', '\\overline{A \\cdot B}', '\\overline{A + B}', '\\overline{A} + \\overline{B}', '\\overline{A} \\cdot B', 'A \\oplus B', '\\overline{A \\oplus B}',
      '(1011)_2', '(17)_8', '(2F)_{16}',
    ],
  },
  {
    title: 'Compilers: grammars and automata', fr: 'Compilation : grammaires et automates', course: 'compilation',
    rows: [
      'E \\to E + T \\mid T', "E' \\to + T E' \\mid \\varepsilon", 'F \\to ( E ) \\mid \\text{id}', 'S \\to a S b', 'S \\Rightarrow a S b \\Rightarrow a a b b', '\\text{Expr} \\to \\text{Expr} + \\text{Terme}',
      'A \\to \\alpha \\bullet \\beta', 'M[E, \\text{id}]', { inline: '$ E + T' }, { inline: 'id * id $' }, { inline: '(a|b)*abb' }, { inline: '[0-9]+' },
      'q_0 \\xrightarrow{a} q_1', '\\delta(q_0, a) = q_1', 'L = \\{ a^n b^n \\mid n \\geq 0 \\}', '|w|_a', '\\Sigma^*', 'E.\\text{val} = E_1.\\text{val} + T.\\text{val}',
    ],
  },
  {
    title: 'Operations research', fr: 'Recherche opérationnelle', course: 'ro',
    rows: [
      '\\max Z = 3x_1 + 2x_2', '2x_1 + x_2 \\leq 8', 'x_1, x_2 \\geq 0', 'x + s_1 = 4', 'x + y - s_2 + a_1 = 5', 'L_2 \\leftarrow \\frac{1}{2}L_2 = (0 ; 1 ; 6)', 'G = (S, A)', 'A \\xrightarrow{5} B', '\\lambda(B) = \\min(5, 3 + 1) = 4', '\\varphi(s, A) = 5',
    ],
  },
  {
    title: 'Code: the signs', fr: 'Code : les signes', code: true,
    rows: [
      c('f()'), c('f(x);'), c('t[0]'), c('{ x }'), c('a, b'), c('s.age'), c('a: b', 'python'), c('x = 5;'), c('a == b'), c('a != b'), c('a === b', 'javascript'), c('a !== b', 'javascript'),
      c('a < b'), c('a > b'), c('a <= b'), c('a >= b'), c('a && b'), c('a || b'), c('!a'), c('i++;'), c('i--;'), c('x += 2;'), c('x -= 2;'), c('a * b'), c('a / b'), c('a % b'), c('x ** 2', 'python'),
      c('a & b'), c('a | b'), c('a ^ b'), c('~a'), c('a << 2'), c('a >> 2'), c('a ? b : c'), c("'a'"), c('"mot"'), c('`mot`', 'javascript'), c('"\\n"'), c('mon_nom'), c('@Override', 'java'),
      c('// note'), c('/* note */'), c('# note', 'python'),
    ],
  },
  {
    title: 'Code: whole lines', fr: 'Code : lignes entières', code: true,
    rows: [
      c('#include <stdio.h>'), c('#define MAX 10'), c('int *p = &x;'), c('p->next'), c('printf("%d\\n", x);'), c('if (a == b) {'), c('for (int i = 0; i < n; i++) {'),
      c('public class Main {', 'java'), c('System.out.println(x);', 'java'), c('List<String> noms;', 'java'), c('x -> x + 1', 'java'),
      c('def f(x):', 'python'), c('const x = () => 5;', 'javascript'), c('`Bonjour ${nom}`', 'javascript'),
      c('SELECT * FROM clients;', 'sql'),
    ],
  },
  {
    title: 'HTML and CSS', fr: 'HTML et CSS', code: true,
    rows: [
      c('<!DOCTYPE html>', 'html'), c('<p>', 'html'), c('</p>', 'html'), c('<br/>', 'html'), c('<a href="page.html">', 'html'), c('<input type="text">', 'html'), c('<!-- note -->', 'html'), c('&nbsp;', 'html'),
      c('.menu {', 'css'), c('#titre {', 'css'), c('color: red;', 'css'), c('margin: 10px;', 'css'), c('width: 50%;', 'css'), c('a:hover {', 'css'),
    ],
  },
  {
    title: 'Linux terminal and keys', fr: 'Terminal Linux et touches', code: true,
    rows: [
      c('ls -l', 'bash'), c('cd ..', 'bash'), c('cd ~', 'bash'), c('cp a.txt b.txt', 'bash'), c('cd /home/ana/', 'bash'), c('ls *.txt', 'bash'), c('cat a.txt | grep mot', 'bash'), c('ls > f.txt', 'bash'), c('ls >> f.txt', 'bash'),
      c('./script.sh', 'bash'), c('#!/bin/bash', 'bash'), c('chmod 755 f.sh', 'bash'), c('echo $HOME', 'bash'), c('echo $1', 'bash'), c('vim f.txt &', 'bash'),
      { inline: ':wq' }, { inline: 'dd' }, { inline: 'Esc' }, { inline: 'Ctrl+C' }, { inline: 'user@site.com' }, { inline: '192.168.1.0/24' },
    ],
  },
];
