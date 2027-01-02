// Maths heard without seeing it: what is written differently must be heard differently.
import { cellsOnly } from './frames.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';
import { toSpeakable, topicsOf, tableReader, dictationGroups } from '../src/js/speechmath.js';

const say = (md, { lang = 'fr', course = '', dictation = true } = {}) => toSpeakable(md, lang, { ...topicsOf(md, course), dictation });
const row = (table, { lang = 'fr', dictation = true, course = '' } = {}) => {
  const topics = { ...topicsOf(table, course), dictation }, read = tableReader();
  return table.split('\n').map((l) => read(l, lang, topics).replace(/^[\uE0D1\uE0D2]/, '')).filter((l) => !/^\s*\|[\s|:-]+$/.test(l)).map((l) => toSpeakable(l, lang, { ...topics, dictation }));
};

test('look-alike formulas are never heard the same, to write them or only to hear them', () => {
  const pairs = [
    ['$\\frac{4}{3t^2}$', '$\\frac{4}{3}t^2$'], ['$x_i$ et $X$', '$X_i$ et $x$'], ['$C_3^3$', '$C_3^2$'],
    ['$\\overline{A \\cap B}$', '$A \\cap \\overline{B}$'], ['$M[2][5]$', '$M[25]$'], ['$x := 2$', '$x = 2$'],
    ['$0{,}08$', '$0, 08$'], ['$\\frac{a+b}{c}$', '$a + \\frac{b}{c}$'],
  ];
  const written = [
    ['$E(X^2)$', '$E(X)^2$'], ['$(3/4)^2$', '$3/4^2$'], ['$\\left(\\frac{3}{4}\\right)^2$', '$\\frac{3}{4^2}$'], ['$x + (-5)$', '$x + -5$'],
    ['$Q_0^+$', '$Q_0 +$'], ['$[x^2]_1^4$', '$x^2$'],
  ];
  const logic = [['$\\overline{\\overline{A} \\cdot B}$', '$\\overline{\\overline{A \\cdot B}}$'], ['$\\overline{A + B}$', '$\\overline{A} + B$'],
    ['$\\overline{\\overline{A + B}} + C$', '$\\overline{\\overline{A + B + C}}$'], ['$\\overline{A + \\overline{B}} + C$', '$\\overline{A + \\overline{B} + C}$']];
  for (const lang of ['fr', 'en']) {
    for (const dictation of [true, false]) {
      for (const [a, b] of pairs) assert.notEqual(say(a, { lang, dictation }), say(b, { lang, dictation }), `${lang} ${dictation}: ${a} / ${b}`);
      for (const [a, b] of logic) assert.notEqual(say(a, { lang, dictation, course: 'architecture' }), say(b, { lang, dictation, course: 'architecture' }), `${lang} ${dictation}: ${a} / ${b}`);
    }
    for (const [a, b] of written) assert.notEqual(say(a, { lang }), say(b, { lang }), `${lang}: ${a} / ${b}`);
  }
});

test('a decimal number stays in one piece, in a sentence, in a cell and between two pauses', () => {
  assert.equal(say('$0{,}4 + 0{,}3 = 0{,}7$'), '0,4 plus 0,3 égale 0,7.');
  assert.match(say('$p = 0{,}029$', { lang: 'en' }), /0[.,]029/);
  assert.deepEqual(dictationGroups('0,8, 0,08, 8, 0,08, 12,5, 3,25, 1,125, 6,5, 7,5, 8,5, 9,5.', 'fr').join(' ').match(/\d+,\d+/g).length, 10);
  assert.ok(dictationGroups('1,5 '.repeat(40), 'fr').every((g) => !/,$/.test(g)));
});

test('binary numbers: digit by digit, by the groups of the answer, a long run counted', () => {
  const bits = (tex, dictation = false) => say(tex, { course: 'architecture', dictation });
  assert.equal(bits('$M = 01110110100000000000000$'), 'M égale 0 1 1 1, 0 1 1 0, 1, puis 14 zéros.');
  assert.equal(bits('$1\\ 10000101\\ 01110110100000000000000$'), '1; 1 0 0 0, 0 1 0 1; 0 1 1 1, 0 1 1 0, 1, puis 14 zéros.');
  assert.equal(bits('$101\\ 111{,}101\\ 010$'), '1 0 1, 1 1 1, virgule, 1 0 1, 0 1 0.');
  assert.equal(bits('$1011_2 = 11$'), '1 0 1 1 en base 2 égale 11.');
  assert.equal(bits('$1000$ et $10\\ 000\\ 000$'), '1000 et 10000000.');
  assert.equal(bits('$1,M \\times 2$'), '1 virgule M fois 2.');
  assert.equal(bits('$1{,}2 \\to 1$'), '1,2 donne 1.');
  assert.equal(bits('$8 \\to 1000$, $101 \\to 5$'), '8 donne 1 0 0 0, 1 0 1 donne 5.');
  assert.equal(bits('$00 \\to 01 \\to 10$'), '0 0 vers 0 1 vers 1 0.');
  assert.equal(say('$(2F{,}A8)_{16}$'), '2 grand F virgule grand A 8 en base 16.');
});

test('logic: where a bar over several letters ends, the next state, the corner of a Karnaugh map', () => {
  const arch = (md, dictation = true) => say(md, { course: 'architecture', dictation });
  assert.equal(arch('$F = \\overline{\\overline{A} + B} \\cdot C$'), 'F égale barre sur non A ou B, fin de la barre, et C.');
  assert.equal(arch('$F = \\overline{\\overline{A} + B} \\cdot C$', false), 'F égale non entre parenthèses non A ou B, et C.');
  assert.equal(arch('$Q_1^+ = Q_1 \\oplus Q_0$'), 'grand Q indice 1 exposant plus, égale grand Q indice 1 ou exclusif grand Q indice 0.');
  assert.equal(arch('$AB \\backslash CD$'), 'lignes A B, colonnes C D.');
  assert.equal(arch('$2 \\cdot 3$'), '2 fois 3.');
  assert.equal(say('$10^9$ octets/s'), '10 puissance 9 octets par seconde.');
  assert.equal(say('$\\overline{A \\cap B}$'), 'barre sur grand A inter grand B, fin de la barre.');
  assert.equal(say('$\\overline{A \\cap B}$', { dictation: false }), 'A inter B, le tout barre.');
});

test('arrows between nodes, cells, arcs and cycles', () => {
  assert.equal(say('$S_1 \\to D$'), 'grand S indice 1 flèche vers grand D.');
  assert.equal(say('$A \\to C \\to E$', { lang: 'en' }), 'capital A arrow to capital C arrow to capital E.');
  assert.match(say('$\\lim_{x \\to 0} g(x)$'), /tend vers 0/);
  assert.match(say('$X_n \\to X$'), /tend vers/);
  assert.equal(say('la case $(O_3, D_2)$ entre'), 'la case grand O indice 3, grand D indice 2 entre.');
  assert.equal(say('arcs $(A, C)$ et $(B, D)$, saturés'), "arcs A, C et l'arc B, D, saturés.");
  assert.equal(say('$\\forall (i, j)$'), 'pour tout couple I, J.');
  assert.equal(say('(cycle $A - B - C - A$)'), '(cycle A tiret B tiret C tiret A).');
  assert.equal(say('(cycle $A - B - C - A$)', { dictation: false }), '(cycle A, B, C, A).');
  assert.equal(say('$A - B - C$'), 'grand A moins grand B moins grand C.');
  assert.equal(say('Nombre de moyennes $\\geq 10$'), 'Nombre de moyennes supérieur ou égal à 10.');
});

test('grammars: the comma and the star of the language', () => {
  const g = (md) => say(md, { course: 'compilation' });
  assert.equal(g('$L \\to L_1 , \\text{id}$'), 'grand L donne grand L indice 1 virgule id.');
  assert.equal(g('$E \\to T, T \\to F$'), 'E donne T, T donne F.');
  assert.match(g('$E \\Rightarrow E * E$'), /grand E étoile grand E/);
});

test('tables: where a name ends, and the cells with only a dash', () => {
  const table = '| Tâche | Durée | Début au plus tôt | Marge |\n|---|---|---|---|\n| A | 3 | – | 0 |\n| B | – | – | – |';
  assert.deepEqual(row(table), ['Tableau de 4 colonnes: Tâche; Durée; Début au plus tôt; Marge.', 'Tâche grand A: 3; tiret; 0.', 'Tâche grand B: 3 tirets.']);
  assert.deepEqual(row(table, { dictation: false }).slice(1), ['Tâche A: 3; tiret; 0.', 'Tâche B: 3 tirets.']);
  assert.equal(row("| x | 0 | 2 |\n|---|---|---|\n| f'(x) | - | + |")[1], "F prime (x): moins; plus.");
  assert.match(row('| Étape | Sommets |\n|---|---|\n| 2 | {A, C} |')[1], /^Étape 2: l'ensemble grand A, grand C/);
});

test('text to copy: quotation marks and blanks', () => {
  assert.equal(say('« Il pleut »'), 'ouvrez les guillemets Il pleut fermez les guillemets.');
  assert.equal(say('It says "it rains".', { lang: 'en' }), 'It says open quote it rains close quote.');
  assert.equal(say('[Ville], le [date]'), 'Ville, à compléter, le date, à compléter.');
  assert.equal(say('« Il pleut »', { dictation: false }), '« Il pleut ».');
});

test('a name in capitals is said once as such, when a small letter could be meant', () => {
  assert.equal(say('$CS_{RAM}$ et $r + m$'), 'grand C grand S indice en majuscules R A M et R plus M.');
  assert.equal(say('$BI + i$'), 'grand B grand I plus I.');
  assert.match(say('$\\overline{X} = 3$'), /^grand X barre/);
});

/** What the app is given to say, piece by piece, without the private marks. */
const said = (md, { lang = 'fr', course = '', dictation = true } = {}) => cellsOnly(globalThis.SnapSpeech.speakPieces(md, lang, dictation, 'mixed', false, undefined, course).map((p) => p.text.replace(/[\uE000-\uF8FF]/g, '').replace(/\s+/g, ' ').trim()));
const pieces = (md, course = '', lang = 'fr') => cellsOnly(globalThis.SnapSpeech.speakPieces(md, lang, true, 'mixed', false, undefined, course).map((p) => (p.text ?? p).replace(/[\uE000-\uF8FF]/g, '')));

test('capitals: "grand" for each, or one notice when no small letter is a name', () => {
  assert.deepEqual(pieces('$A \\cdot B + C = D$.\n\nPuis $D = 1$.', 'architecture'), ['Lettres en majuscules.', 'A et B ou C égale D.', 'Puis D égale 1.']);
  assert.deepEqual(pieces('On a $A = 2$ et $m = 3$.', 'ro'), ['On a grand A égale 2 et M égale 3.']);
  assert.equal(say('$R + r$', { lang: 'en' }), 'capital R plus R.');
  assert.doesNotMatch(pieces('$A \\cdot B + C = D$', 'architecture', 'en').join(' '), /capital [A-D]/);
  // the notice was given before the first small letter came: that letter is then the one marked
  for (const course of ['architecture', 'ro']) {
    const s = globalThis.SnapSpeech.createStream('fr', 'fr', true, 'mixed', false, undefined, course);
    const said = [...s.push('On a $A + B + C = D$.\n\n'), ...s.push('Puis $a = 1$ et $A = 0$.\n\n'), ...s.finish()].map((p) => p.text.replace(/[\uE000-\uF8FF]/g, ''));
    assert.equal(said[0], 'Lettres en majuscules.');
    assert.equal(said.at(-1), 'Puis petit A égale 1 et A égale 0.');
  }
  // the corner of a Karnaugh map follows the same rule
  const map = '| AB\\CD | 00 | 01 |\n|---|---|---|\n| 10 | 1 | 0 |';
  assert.equal(pieces('$A \\cdot B + C = D$.\n\n' + map, 'architecture').slice(2, 4).join(' '), 'Tableau de 3 colonnes: lignes A B, colonnes C D; 0 0; 0 1.');
  assert.equal(row(map, { course: 'architecture' })[0], 'Tableau de 3 colonnes: lignes grand A grand B, colonnes grand C grand D; 0 0; 0 1.');
});

test('what is written in one stroke is said in one breath', () => {
  for (const md of ['le couple $(12, 35)$ puis encore le couple $(47, 58)$ puis enfin le couple $(61, 72)$', 'il faut alors lire $f(10, 20, 30)$ puis lire aussi $f(40, 50, 60)$ et encore $f(70, 80, 90)$']) {
    for (const p of pieces(md, 'ro')) assert.doesNotMatch(p, /(?:12|47|61|10|40|70|20|50|80), *$/, p);
  }
  assert.equal(say('$0101\\ 1100$', { course: 'architecture' }), '0 1 0 1, 1 1 0 0.');
  assert.equal(say('$0110 + 0011 = (1)\\ 1001$', { course: 'architecture' }), '0 1 1 0 plus 0 0 1 1 égale 1 entre parenthèses, 1 0 0 1.');
  assert.equal(say('$(FFFFF)_{16}$', { course: 'architecture' }), '5 fois le chiffre grand F en base 16.');
  assert.equal(say('$(00000)_{16}$', { course: 'architecture' }), '5 zéros en base 16.');
});

test('where a square, a bar, an index, a sum or a fraction ends is heard', () => {
  assert.match(say('$V = E(X^2) - E(X)^2$ et $x$'), /moins le carré de grand E de grand X/);
  assert.equal(say('$\\overline{\\overline{A} + B} = \\overline{\\overline{C}}$ et $a$', { course: 'architecture' }), 'barre sur non grand A ou grand B, fin de la barre, égale non non grand C et A.');
  assert.equal(say('$x_{(5)} = 3$'), 'X indice 5 entre parenthèses égale 3.');
  assert.equal(say('$\\sum_{i=1}^{4} x_i + 2$'), 'la somme pour I allant de 1 à 4 de X indice I, fin de la somme, plus 2.');
  assert.equal(say('$Q_{n+1} = \\overline{D}$', { course: 'architecture' }), "grand Q indice N plus 1, fin de l'indice, égale non grand D.");
  assert.equal(say('$\\min(\\min(a, b), c) + 1$'), 'le minimum entre le minimum entre A et B, et C, fin du minimum, plus 1.');
  assert.equal(say('$C \\to \\overline{D}$', { course: 'architecture' }), 'grand C flèche vers non grand D.');
  assert.match(say('$X \\sim N(0, 1)$'), /loi normale de paramètres 0 et 1/);
  assert.match(say('Une mémoire de 32K mots', { course: 'architecture' }), /32K mots/);
  assert.equal(say('98 ET 224 = 96', { course: 'reseau' }), '98 ET logique 224 égale 96.');
});

test('the signs of a language are read as signs, not as operations', () => {
  const g = (md) => say(md, { course: 'compilation' });
  assert.equal(g('$S \\to a * B \\mid c / B$ et $x$'), 'grand S donne A étoile grand B ou C slash grand B et X.');
  assert.equal(g('$E \\Rightarrow ( T , a )$'), 'grand E se dérive en parenthèse ouvrante grand T virgule A parenthèse fermante.');
  assert.equal(g('$I_3 = \\{ S \\to L \\cdot = R, = \\}$'), "I indice 3 égale l'ensemble S donne L point signe égal R virgule signe égal.");
  assert.equal(g('$[A \\to b \\cdot, c/d]$'), 'crochet ouvrant grand A donne B point, C slash D crochet fermant.');
  // an attribute is calculated
  assert.match(g('$A.val := B.val + 1$ et $S \\to a$'), /deux-points égal grand B point val plus 1/);
  assert.equal(g('$5 \\xrightarrow{b} P$, $6 \\xrightarrow{a, b} P$'), '5 par B vers grand P, 6 par A virgule B vers grand P.');
});

test('a table is dictated row by row, with nothing left to guess', () => {
  assert.deepEqual(row('| | X | Y | Z |\n|---|---|---|---|\n| A | 4 | | 5 |\n| B | 1 | | |\n| D | 1 | | 2 |\n| Total | 6 | 0 | 7 |'),
    ['Tableau de 4 colonnes: vide; X; Y; Z.', 'ligne A: 4; vide; 5.', 'ligne B: colonne X: 1.', 'ligne D: colonne X: 1; colonne Z: 2.', 'Total: colonne X: 6; colonne Y: 0; colonne Z: 7.']);
  assert.match(row('| AB\\CD | 00 | 01 | 11 |\n|---|---|---|---|\n| 01 | 1 | 0 | 1 |', { course: 'architecture' })[1], /^ligne 0 1: 1; 0; 1/);
  assert.match(row('| | a | b |\n|---|---|---|\n| S | $S \\to a$ / $S \\to b$ | |', { course: 'compilation' })[1], /et aussi/);
});

test('long inputs cost no time', () => {
  const N = 20000, inputs = ['1,'.repeat(N), '0'.repeat(N), '01\\ '.repeat(N / 4) + 'x', 'A - '.repeat(N / 4) + '1', 'A \\to '.repeat(N / 4) + '1', '=1{,}2'.repeat(N / 8), 'S \\to ' + ', a'.repeat(N / 4)];
  const text = ['« '.repeat(N), ' "a'.repeat(N), '| - '.repeat(N / 4) + '|', 'cases le couple '.repeat(N / 8), `| a | b |\n|---|---|\n|${' A |'.repeat(N / 4)}`, 'crochet ouvrant A '.repeat(N / 16), `$${'98 ET '.repeat(N / 8)}$`,
    `$I = \\{${'S \\to L = R, '.repeat(N / 16)}\\}$`];
  for (const s of [...inputs.map((t) => `$${t}$`), ...text]) {
    for (const course of ['architecture', 'compilation']) {
      const t0 = Date.now();
      say(s, { course });
      if (s.length <= N * 2) pieces(s, course);
      assert.ok(Date.now() - t0 < 8000, `${s.slice(0, 20)}: ${Date.now() - t0} ms`);
    }
  }
});

test('a sign that is a symbol of the language is said by its name', () => {
  const g = (md) => pieces(`La grammaire :\n${md}`, 'compilation').slice(1).join(' ');
  assert.equal(g('$I_2 = \\text{transition}(I_0, \\text{(}) = \\{S \\to ( \\bullet L ),\\ L \\to \\bullet L , S,\\ L \\to \\bullet S\\}$'),
    "Lettres en majuscules. I indice 2 égale transition de I indice 0, parenthèse ouvrante, égale l'ensemble S donne parenthèse ouvrante point L parenthèse fermante; L donne point L virgule S; L donne point S.");
  assert.match(g('$I_7 = \\text{transition}(I_4, \\text{,})$ et $A \\to a$'), /transition de grand I indice 4, virgule/);
  assert.match(g('$L \\to L \\bullet , S$ et $A \\to a$'), /grand L donne grand L point, puis virgule grand S/);
  assert.match(g('$F \\to {!} F \\mid \\& a$'), /^grand F donne point d'exclamation grand F ou et commercial A\.$/);
  assert.match(g('$S \\to \\{ a ; S \\} \\mid b ? S : S$'), /accolade ouvrante A point-virgule grand S accolade fermante ou B point d'interrogation grand S deux-points grand S/);
  assert.match(g("$S \\to a$\n\nPile : `$ E' F`"), /dollar grand E prime grand F/);
  assert.match(g('$X_1 = a^*(bX_0 + \\varepsilon)$'), /A étoile parenthèse ouvrante B grand X indice 0 plus epsilon parenthèse fermante/);
});

test('hexadecimal and Gray numbers, and the path of a menu', () => {
  assert.equal(say('donc en binaire $0{,}75 \\to (3F400000)_{16}$', { course: 'architecture' }), 'donc en binaire 0,75 donne 3 grand F 4, puis 5 zéros en base 16.');
  assert.match(say('en binaire $(1011010)_2 = (1110111)_{Gray}$', { course: 'architecture' }), /1 1 1 0, 1 1 1 en code Gray/);
  assert.match(say('Mantisse : $1000\\,0000\\ldots 0$', { course: 'architecture' }), /1 0 0 0, 0 0 0 0, et ainsi de suite jusqu'au dernier 0/);
  assert.equal(say('Insertion › Graphiques › Combiné', { course: 'excel' }), 'Insertion, puis Graphiques, puis Combiné.');
});

test('typed Greek letters keep their index and their power, in every course', () => {
  const cases = [['λ₁ = 2 et λ₂ = 3', 'lambda indice 1 égale 2 et lambda indice 2 égale 3.'], ['σ² = 4', 'sigma au carré égale 4.'], ['σ₁² = 4', 'sigma indice 1 au carré égale 4.']];
  for (const course of ['', 'proba', 'ro', 'reseau']) {
    for (const [md, want] of cases) assert.equal(say(md, { course, dictation: false }), want, `${course}: ${md}`);
  }
  // an index, then its value: a comma would make it the index "3, 2"
  for (const md of ['x₃ : 2', '$x_3 : 2$', '$x_3$ : 2']) assert.equal(say(md, { course: 'ro', dictation: false }), 'X indice 3: 2.', md);
  assert.equal(say('$f_1 : \\mathbb{R} \\to \\mathbb{R}$', { dictation: false }), 'F indice 1, de R dans R.');
});

test('a formula written as inline code is the formula, in every course', () => {
  const cases = [['`x₁ + x₂ ≤ 4`', 'X indice 1 plus X indice 2 est inférieur ou égal à 4'], ['`3 × 4`', '3 fois 4'], ['`x²`', 'X au carré'], ['`A ⊂ B`', 'A est inclus dans B']];
  for (const course of ['', 'proba', 'ro', 'compilation', 'reseau', 'architecture']) {
    for (const [md, want] of cases) assert.equal(say(md, { course, dictation: false }), `${want}.`, `${course}: ${md}`);
  }
});

test('a table read both ways: what its rows and its columns are, and each row says that it is one', () => {
  const two = (corner, o = {}) => said(`| ${corner} | 0 | 1 | 2 |\n|---|---|---|---|\n| 0 | 0 | 0 | 0 |\n| 1 | 0 | 5 | 5 |`, { course: 'ro', dictation: false, ...o });
  for (const c of ['$i$ \\ $c$', 'i \\ c', '$i \\backslash c$', '$i \\setminus c$', 'i\\c', '$i$ \\\\ $c$', 'i / c', '$i$ / $c$', '**$i$ \\ $c$**']) {
    assert.deepEqual(two(c), ['Tableau de 4 colonnes: lignes I, colonnes C; 0; 1; 2.', 'ligne 0: 0; 0; 0.', 'ligne 1: 0; 5; 5.'], c);
  }
  assert.deepEqual(two('i \\ c', { lang: 'en' }), ['Table with 4 columns: rows I, columns C; 0; 1; 2.', 'row 0: 0; 0; 0.', 'row 1: 0; 5; 5.']);
  // the word of the rows goes in front of their number
  assert.deepEqual(two('Objet \\ Capacité').slice(0, 2), ['Tableau de 4 colonnes: lignes Objet, colonnes Capacité; 0; 1; 2.', 'Objet 0: 0; 0; 0.']);
  // a joint law, with its totals
  const law = '| $X \\backslash Y$ | 0 | 1 | Total |\n|---|---|---|---|\n| 0 | 0,1 | 0,2 | 0,3 |\n| Total | 0,4 | 0,6 | 1 |';
  assert.deepEqual(said(law, { course: 'proba', dictation: false }), ['Tableau de 4 colonnes: lignes X, colonnes Y; 0; 1; Total.', 'ligne 0: 0,1; 0,2; 0,3.', 'Total: 0,4; 0,6; 1.']);
  // a Karnaugh map, typed or not, in the two modes: its variables and its bits one by one
  for (const c of ['AB\\CD', 'AB \\ CD', '$AB \\backslash CD$']) for (const course of ['architecture', undefined]) {
    const map = `| ${c} | 00 | 01 | 11 | 10 |\n|---|---|---|---|---|\n| 01 | 1 | 0 | 0 | 1 |`;
    assert.deepEqual(said(map, { course, dictation: false }), ['Tableau de 5 colonnes: lignes A B, colonnes C D; 0 0; 0 1; 1 1; 1 0.', 'ligne 0 1: 1; 0; 0; 1.'], c);
    assert.match(said(map, { course, dictation: true }).join(' '), /lignes (?:grand )?A (?:grand )?B, colonnes (?:grand )?C (?:grand )?D; 0 0; 0 1; 1 1; 1 0\. ligne 0 1: 1; 0; 0; 1\./);
  }
  // no corner: a difference of sets, a title, a ratio
  assert.match(said('| $A \\setminus B$ | $B \\setminus A$ |\n|---|---|\n| 1 | 2 |', { course: 'proba', dictation: false })[0], /A privé de B; B privé de A/);
  assert.match(said('| Entrée/Sortie | Nom |\n|---|---|\n| 1 | a |', { course: 'c', dictation: false })[0], /: Entrée\/Sortie; Nom/);
  assert.match(said('| $v/p$ | 2 | 3 |\n|---|---|---|\n| 1 | 4 | 5 |', { course: 'ro', dictation: false })[0], /: V sur P; 2; 3/);
});

test('tables: how many columns, the name of each row, the empty cells and the dashes', () => {
  const heard = (md, course, o = {}) => said(md, { course, dictation: false, ...o });
  assert.deepEqual(heard('| Objet | Poids | Valeur |\n|---|---|---|\n| 1 | 3 | 4 |', 'ro'), ['Tableau de 3 colonnes: Objet; Poids; Valeur.', 'Objet 1: 3; 4.']);
  assert.deepEqual(heard('| N° | Op | Arg1 | Arg2 | Résultat |\n|---|---|---|---|---|\n| 0 | * | b | c | t1 |\n| 1 | uminus | t1 | – | t2 |', 'compilation'),
    ['Tableau de 5 colonnes: numéro; Op; Arg1; Arg2; Résultat.', 'numéro 0: étoile; b; c; t1.', 'numéro 1: uminus; t1; tiret; t2.']);
  assert.deepEqual(heard('| Pile | Entrée | Action |\n|---|---|---|\n| $ 0 | id + id $ | décaler |', 'compilation'), ['Tableau de 3 colonnes: Pile; Entrée; Action.', 'Pile: dollar 0; Entrée: id plus id dollar; Action: décaler.']);
  assert.match(heard('| État | a | b | c | d |\n|---|---|---|---|---|\n| 1 | – | – | – | 2 |', 'compilation')[1], /3 tirets; 2/);
});

test('powers, roots and fractions say where they end', () => {
  const p = (tex, lang = 'fr', course = 'proba') => said(`$${tex}$`, { course, lang, dictation: false }).join(' ');
  assert.equal(p('\\frac{4}{3}M - 1'), '4 sur 3, fois grand M, moins 1.');
  assert.equal(p('(K - 1)^2'), 'entre parenthèses grand K moins 1, le tout au carré.');
  assert.equal(p('(x + 1)^3', 'en'), 'the quantity X plus 1, all cubed.');
  assert.equal(p('\\sqrt{\\frac{55}{64}} = \\frac{\\sqrt{55}}{8}'), 'la racine carrée de la fraction 55 sur 64, égale la racine carrée de 55, sur 8.');
  assert.equal(p('\\sqrt{\\frac{55}{64}}', 'en'), 'the square root of the fraction 55 over 64.');
  assert.match(p('Me = 24\\,000 + \\frac{625 - 250}{475} \\times 6\\,000'), /plus la fraction 625 moins 250, sur 475, fin de la fraction, fois 6 mille\.$/);
  assert.match(p('Me = 24\\,000 + \\frac{625 - 250}{475} \\times 6\\,000', 'en'), /plus the fraction 625 minus 250, over 475, end of fraction, times 6 thousand\.$/);
  // a word with an index is no chemical formula
  assert.equal(p('\\text{prod}_0 + \\text{somme}_2', 'fr', 'compilation'), 'prod indice 0 plus somme indice 2.');
  assert.equal(p('\\text{CO}_2', 'fr', 'reseau'), 'CO 2.');
  assert.equal(p('\\text{log}_2(8)', 'fr', 'architecture'), p('\\log_2(8)', 'fr', 'architecture'));
});
