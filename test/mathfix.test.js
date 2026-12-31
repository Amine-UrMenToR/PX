import { test } from 'node:test';
import assert from 'node:assert/strict';
import { endMarkers, fixMath, openMathAt } from '../src/js/mathfix.js';
import { CASES } from './fixtures/end-markers.js';
import { toSpeakable, spokenParts } from '../src/js/speechmath.js';
import { rawPieces, SpeechChunker } from '../src/js/chunker.js';

test('a formula wrapped in code marks is a formula again', () => {
  assert.equal(fixMath('On a `$x^2$` ici.'), 'On a $x^2$ ici.');
  assert.equal(fixMath('On a `\\frac{1}{2}` ici.'), 'On a $\\frac{1}{2}$ ici.');
  assert.equal(fixMath("`f'(x) = \\frac{1}{x}`"), "$f'(x) = \\frac{1}{x}$");
  assert.equal(fixMath('`\\(a \\leq b\\)`'), '$a \\leq b$');
  assert.equal(fixMath('```latex\n\\frac{a}{b}\n```'), '$$\\frac{a}{b}$$');
  assert.equal(fixMath('```math\na = 1\nb = 2\n```'), '$$a = 1$$\n$$b = 2$$');
  assert.equal(fixMath('```latex\na &= 1 \\\\ b &= 2\n```'), '$$\\begin{aligned}a &= 1 \\\\ b &= 2\\end{aligned}$$');
  assert.equal(fixMath('```\n$$\\int_0^1 x$$\n```'), '$$\\int_0^1 x$$');
  assert.equal(fixMath('en $ x^2 $, en $ 0 $ et $x $'), 'en $x^2$, en $0$ et $x$');
});

test('code stays code', () => {
  for (const code of ['`printf("%d\\n", x);`', '`$HOME`', '`$HOME/$USER`', '`echo $1`', '`C:\\Users\\nu`', '`:%s/\\in/x/g`',
    '`grep \\(a\\|b\\)`', '`\\(abc\\)`', '`\\frac`', '`\\d+\\.\\d+`', '`a_b`', '`main.c`', '`s = "\\alpha";`',
    '```c\nprintf("\\n");\n```', '```bash\necho $x$y\n```', '```\n$ ls -l\n$ pwd\n```', '```js\nconst re = /\\alpha/;\n```',
    '```latex\n\\documentclass{article}\n\\begin{document}\n$x$\n\\end{document}\n```', '```latex\n\\section{Intro}\n```']) {
    assert.equal(fixMath(code), code);
  }
  for (const text of ['Il coûte 5 $ ou 6 $.', 'It costs $5 and $6.', 'Voici $x$ et $y$.', 'Rien.']) assert.equal(fixMath(text), text);
});

test('such a formula is read as maths, also in dictation', () => {
  assert.equal(toSpeakable('On obtient `\\frac{1}{2}`.', 'fr'), 'On obtient un demi.');
  assert.equal(toSpeakable('So `$x^2 = 4$`.', 'en'), 'So X squared equals 4.');
  assert.equal(toSpeakable('On a \\frac{1}{2} et il y a x^2 ici.', 'fr'), 'On a un demi et il y a X au carré ici.');
  assert.equal(toSpeakable('a \\times b = a^2', 'fr'), 'A fois B égale A au carré.', 'here a is a variable');
  const dictated = spokenParts('```latex\n\\sqrt{x}\n```', 'fr', { dictation: true });
  assert.deepEqual(dictated.map((p) => p.text), ['la racine carrée de X.']);
  assert.equal(toSpeakable('Il faut tester `n < 1` et `a > b`.', 'fr'), 'Il faut tester N inférieur à 1 et A supérieur à B.');
  assert.equal(toSpeakable('`ls > f` et `cat < a.txt`', 'fr'), 'L S supérieur F et cat inférieur A point T X T.', 'a redirection is no comparison');
});

test('a formula still being written waits', () => {
  const at = (s) => openMathAt(s);
  assert.equal(at('On a $x^'), 5);
  assert.equal(at('On a $x^2$ et $$\\frac{1}'), 14);
  assert.equal(at('On a \\(x'), 5);
  assert.equal(at('\\begin{cases} 1'), 0);
  assert.equal(at('On a `$x^'), 5);
  assert.equal(at('```latex\n\\frac'), 0);
  assert.equal(at('```c\nint x'), -1, 'a program is shown as it is written');
  for (const done of ['On a $x^2$.', 'Il coûte 5 $ environ', 'It costs $20 for both', '\\(x\\) et \\[y\\]', 'un `mot` ici', '']) assert.equal(at(done), -1, done);
});

test('the pieces shown are the pieces read, with nothing lost', () => {
  const md = '### Question 1\n\nOn a $x = 1$. Donc $y = 2$.\n\n```c\nint a;\n\nint b;\n```\n\n1. Un.\n2. Deux.\n';
  const raw = rawPieces(md);
  assert.equal(raw.join(''), md);
  const chunker = new SpeechChunker();
  const read = [];
  for (const letter of md) read.push(...chunker.push(letter));
  read.push(...chunker.flush());
  assert.deepEqual(raw.map((s) => s.trim()).filter(Boolean), read);
});

test('a letter carrying a bar, a hat or an accent is written the way the screen draws it', () => {
  const same = {
    '$P(succès) = 0{,}3$': '$P(\\text{succès}) = 0{,}3$',
    '$P(échec)$': '$P(\\text{échec})$',
    '$P(\\text{succ\\`es})$': '$P(\\text{succès})$',
    '$P(Ā)$': '$P(\\overline{A})$',
    '$P(A\\cap B\u0304)$': '$P(A\\cap \\overline{B})$',
    '$P_Ā(B)$': '$P_{\\overline{A}}(B)$',
    'P(Ā) = 0,7': '$P(\\overline{A})$ = 0,7',
    '$x̄ = 12{,}5$': '$\\overline{x} = 12{,}5$',
    '$p̂ = 0{,}3$': '$\\hat{p} = 0{,}3$',
    '$P(A`)$': "$P(A')$",
    '$X ~ B(n, p)$': '$X \\sim B(n, p)$',
    '$Var(X) + Cov(X, Y)$': '$\\operatorname{Var}(X) + \\operatorname{Cov}(X, Y)$',
    '$ln(2) + exp(-x)$': '$\\ln(2) + \\exp(-x)$',
    '$20 %$': '$20 \\%$',
  };
  for (const [from, to] of Object.entries(same)) {
    assert.equal(fixMath(from), to);
    assert.equal(fixMath(to), to, 'and once is enough');
  }
  for (const done of ['$P(\\overline{A})$', '$\\text{Me} = 3$', '$P(A | B)$', 'le code `a` et `P(Ā)`', 'déjà vu à Orléans']) assert.equal(fixMath(done), done);
});

test('the end marker $ of a parser is a sign, not the start of a formula', () => {
  for (const c of CASES) {
    const [from, to] = Array.isArray(c) ? c : [c, c];
    assert.equal(endMarkers(from), to, from);
    assert.equal(endMarkers(to), to, `twice: ${from}`);
    // as the voice gets it: line by line, what is known of a table being kept
    const table = {};
    if (!/\$\$|\$[^$\n]*\n[^$\n]*\$/.test(from)) assert.equal(from.split('\n').map((l) => endMarkers(l, table)).join('\n'), to, `line by line: ${from}`);
  }
});

test('a formula that is being written waits, an end marker is shown at once', () => {
  const waits = ['Continue en $ 0 ', 'On a $ \\frac{1}{2', 'On a $ P(X = 3) = 0,2', 'On a $ ', 'On a $', 'On ajoute $ à Suivant(S), puis $x', 'La formule $x^2$ et $y',
    'La pile est vide : $ et la formule $ x = 2'];
  const shown = ['Continue en $ 0 $', 'Continue en $ 0 $ et', 'On a $ \\frac{1}{2} $', 'On ajoute $ à Suivant', 'Suivant(E) = {$, )}', 'Suivant(E) = { $, ) }',
    'Suivant(E) = { $ , ) }', '| $ E | id', '| $ E | id + id $ |', 'Il coûte 5 $ ', 'Il coûte 5 $ et', 'La pile est vide : $ et la formule $ x = 2 $', 'w$ est lu'];
  for (const t of waits) assert.notEqual(openMathAt(t), -1, t);
  for (const t of shown) assert.equal(openMathAt(t), -1, t);
});
