// Operations research and automata heard without seeing them: arrows, edges, tableaux, names.
import { cellsOnly } from './frames.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';
import { COURSES } from '../src/js/courses.js';

const said = (md, { lang = 'fr', course = 'ro', dictation = false } = {}) =>
  cellsOnly(SnapSpeech.speakPieces(md, lang, dictation, 'mixed', false, undefined, course).map((p) => p.text.replace(/\s+/g, ' ').trim()));
const one = (md, o) => said(md, o).join(' ').replace(/^Lettres en majuscules\. /, '');
const written = (md, o = {}) => one(md, { ...o, dictation: true });

test('a path is read from one vertex to the next, not as a limit nor as a function', () => {
  assert.equal(one('$A \\to C \\to B$ : 3'), 'A vers C vers B: 3.');
  assert.equal(one('Chemin : A → C → B'), 'Chemin: A vers C vers B.');
  assert.equal(one('Le chemin A->B->C est critique.'), 'Le chemin A vers B vers C est critique.');
  assert.equal(one('$A \\to C$', { lang: 'en' }), 'A to C.');
  assert.match(written('Chemin : A → C → B'), /grand A flèche vers grand C flèche vers grand B/);
  // what is a limit or a function stays one
  assert.equal(one('$\\lim_{x \\to 0} f(x) = 1$'), 'la limite quand X tend vers 0 de F de X égale 1.');
  assert.equal(one('$f : \\mathbb{R} \\to \\mathbb{R}$'), 'F, de R dans R.');
  // a pointer is not a path
  assert.match(one('On écrit p->next = NULL;', { course: 'c' }), /p flèche next égale NULL/);
});

test('an edge is two letters, in a sentence, a formula or a table', () => {
  assert.equal(one('Arête $AB$ (2) : gardée.'), 'Arête A B (2): gardée.');
  assert.equal(one('arête AB gardée'), 'arête A B gardée.');
  assert.match(written('arête AB gardée'), /grand A grand B/);
  assert.match(written("L'arête A–B est gardée."), /grand A tiret grand B/);
  const table = '| Arête | Poids | Décision |\n|---|---|---|\n| AB | 2 | gardée |\n| CD | 4 | rejetée |';
  assert.deepEqual(said(table).slice(1), ['Arête A B: 2; gardée.', 'Arête C D: 4; rejetée.']);
  assert.match(written(table), /grand A grand B: 2; gardée/);
  // the names of the course are not edges
  assert.match(one('Le PL a une solution.'), /Le PL a/);
});

test('a number range is "à", or its dash when it is to be written', () => {
  assert.equal(one('Tâche A : 0–3'), 'Tâche A: 0 à 3.');
  assert.match(written('Tâche A : 0–3'), /0 tiret 3/);
  assert.equal(one('pages 10-12'), 'pages 10 à 12.');
  assert.equal(one('Le 15-01-2024'), 'Le 15-01-2024.');
  assert.equal(one('$3-7$'), '3 moins 7.');
});

test('a tableau: each row starts with its name, an empty cell and a label in brackets are heard', () => {
  const simplex = '| Base | $x_1$ | $x_2$ | $e_1$ | $b$ | Ratio |\n|---|---|---|---|---|---|\n| $e_1$ | 1 | 0 | 1 | 4 | – |\n| $\\Delta_j$ | 3 | 5 | 0 | | |';
  assert.deepEqual(said(simplex).slice(-2), ['E indice 1: 1; 0; 1; 4; tiret.', 'delta majuscule indice J: 3; 5; 0; le reste vide.']);
  assert.match(written(simplex), /ligne E indice 1: 1; 0; 1; 4; tiret\. ligne delta majuscule indice J: 3; 5; 0; le reste vide\.$/);
  const dijkstra = '| Étape | Sommet fixé | B | C |\n|---|---|---|---|\n| 0 | A (0) | 4 (A) | $\\infty$ |';
  assert.match(one(dijkstra), /^Tableau de 4 colonnes: Étape; Sommet fixé; B; C\. Étape 0: A entre parenthèses 0; 4 entre parenthèses A; l'infini/);
  assert.match(written(dijkstra), /grand A entre parenthèses 0; 4 entre parenthèses grand A;/);
});

test('the names of a linear programme: Δ and δ, the cut, the pivot, (P) and (D)', () => {
  assert.equal(one('$\\Delta_j = c_j - z_j$'), 'delta majuscule indice J égale C indice J, moins Z indice J.');
  assert.match(one('$\\delta_{13} = c_{13} - (u_1 + v_3)$'), /^delta indice 13 égale/);
  assert.match(one('$C(S, \\overline{S}) = 8$'), /C de S et S barre, égale 8/);
  assert.equal(one('$L_1 \\leftarrow L_1 - 2L_2$'), 'L indice 1 reçoit L indice 1 moins 2 L indice 2.');
  assert.match(written('$L_1 \\leftarrow L_1 - 2L_2$'), /flèche vers la gauche/);
  assert.match(one('$(P) \\; \\max Z = 3x_1$'), /^P, le maximum de grand Z égale 3 X indice 1/);
  assert.match(one('$(P) \\begin{cases} \\max Z = 3x_1 \\\\ x_1 \\leq 4 \\end{cases}$'), /^P, le système: le maximum/);
  assert.equal(one('$\\min_{x \\in X} f(x)$'), 'le minimum sur X appartenant à grand X de F de X.');
  assert.match(one('$\\min_{x \\in X} f(x)$', { lang: 'en' }), /the minimum over X in capital X of F of X/);
});

test('a transition table says which states are initial and final, whatever the course chosen', () => {
  const table = '| État | a | b |\n|---|---|---|\n| → $q_0$ | $q_1$ | $q_2$ |\n| $q_1$ | $q_1$ | $\\varnothing$ |\n| * $q_2$ | $\\varnothing$ | $q_0$ |';
  for (const course of ['', 'compilation']) {
    for (const dictation of [false, true]) {
      const text = one(table, { course, dictation });
      assert.match(text, /état initial Q indice 0/, `${course} ${dictation}`);
      assert.match(text, /état final Q indice 2/, `${course} ${dictation}`);
    }
  }
  assert.match(one(table.replace('État', 'State'), { course: '', lang: 'en' }), /start state Q sub 0[\s\S]*final state Q sub 2/);
});

test('operations research: the rules cover the whole usual programme', () => {
  const rules = COURSES.find((c) => c.id === 'ro').rules.join('\n');
  for (const word of [/type: lp/, /simplex/i, /big M|grand M/i, /dual/i, /branch and bound|séparation/i, /Gomory/, /transport/i, /Hungarian|hongroise/i, /Dijkstra/, /Bellman/, /Kruskal/, /Ford/, /critical|critique/i, /M\/M\/1/]) assert.match(rules, word);
});

test('points, arcs and routes: each couple keeps its noun', () => {
  assert.equal(one('les points $(0 ; 100)$ et $(50 ; 0)$'), 'les points 0; 100 et le point 50; 0.');
  assert.equal(one('les points $(0 ; 100)$, $(20 ; 60)$ et $(50 ; 0)$'), 'les points 0; 100, le point 20; 60 et le point 50; 0.');
  assert.equal(one('les arcs $(A, C)$ et $(B, D)$'), "les arcs A, C et l'arc B, D.");
  assert.equal(one('La droite passe par $(0 ; 3)$ et $(6 ; 0)$.'), 'La droite passe par le point 0; 3 et le point 6; 0.');
  assert.equal(one('Le sommet $E(0 ; 80)$'), 'Le sommet E de coordonnées 0; 80.');
  assert.equal(written('Le sommet $E(0 ; 80)$'), 'Le sommet grand E de coordonnées 0; 80.');
});

test('recurrences: cells and several arguments, with where each one ends', () => {
  assert.equal(one('$F(i, c) = F(i-1, c)$'), 'F de I et C, égale F de, entre parenthèses, I moins 1, C, fermez la parenthèse.');
  assert.equal(one('$F(0, c) = 0$'), 'F de 0 et C, égale 0.');
  assert.equal(one('$F(0, c) = 0$', { lang: 'en' }), 'F of 0 and C, equals 0.');
  assert.equal(written('$F(i, c) = F(i-1, c)$'), 'grand F de I, C égale grand F de ouvrez la parenthèse I moins 1, C fermez la parenthèse.');
  assert.match(one('$C[i][j] = C[i-1][j]$'), /^C ouvrez le crochet I fermez le crochet ouvrez le crochet J fermez le crochet, égale C ouvrez le crochet I moins 1 fermez le crochet/);
  assert.equal(one('$f(x+1) + 2 = 5$'), 'F de X plus 1, plus 2 égale 5.');
});

test('a ratio in a sentence is said "sur", a date and a mask are left alone', () => {
  assert.match(one('Le test vaut 10/2 et 18/3.'), /10 sur 2 et 18 sur 3/);
  assert.match(one('The ratio is 10/2 here.', { lang: 'en' }), /10 over 2/);
  assert.match(one('Le 14/03/2026'), /14\/03\/2026/);
  assert.match(one('ouvert 24/7'), /24\/7/);
});

test('"flèche vers" and the vertex after it are never apart', () => {
  for (const group of said('Chemin critique : A → C → B → D → E → F → G → H', { dictation: true })) assert.doesNotMatch(group, /flèche( vers)?$/, group);
});

test('formal languages: spaces, tokens and sets of states', () => {
  const g = (md, o) => one(md, { course: 'compilation', ...o });
  assert.equal(g("$E' \\to + \\, \\text{id} \\, E' \\mid \\varepsilon$"), 'E prime donne plus id E prime ou epsilon.');
  assert.equal(g('$S \\to a \\, S \\, b$'), 'grand S donne A grand S B.');
  const table = '| État | a | b |\n|---|---|---|\n| → AC | B | AC |\n| *B | B | AC |';
  for (const dictation of [false, true]) assert.match(g(table, { dictation }), /état initial grand A grand C: grand B; grand A grand C\. état final grand B: grand B; grand A grand C\.$/);
  // no small letter could be taken for a capital: nothing to announce
  assert.equal(g("$E \\to E + T \\mid \\text{id}$"), 'E donne E plus T ou id.');
  // a word stays a word
  assert.match(g('| État | a |\n|---|---|\n| 1 | ACC |'), /ACC/);
});

const check = (cases, o) => { for (const [md, want] of cases) for (const way of [].concat(md)) assert.equal(one(way, o), want, way); };

test('a couple before ∈ is a couple, never an open interval', () => {
  check([
    ['$(i, j) \\in A$', 'le couple I, J, appartient à A.'],
    ['$\\forall (i, j) \\in A, x_{ij} \\geq 0$', 'pour tout couple I, J, appartenant à A, X indice I J est supérieur ou égal à 0.'],
    ['$\\sum_{(i, j) \\in A} c_{ij} x_{ij}$', 'la somme sur les couples I, J, appartenant à A de C indice I J, fois X indice I J.'],
    ['$\\exists (a, b) \\in \\mathbb{Z}^2$', 'il existe un couple A, B, appartenant à Z au carré.'],
    ['$\\text{si } (x, y) \\in D$', 'si le couple X, Y, appartient à D.'],
    ['$\\{ (x, y) \\in \\mathbb{R}^2 \\mid x \\leq y \\}$', "l'ensemble des couples X, Y, appartenant à R au carré tels que X est inférieur ou égal à Y."],
  ]);
  // these are intervals
  for (const md of ['$x \\in (0, 1)$', '$(0, 1) \\cup (2, 3)$']) assert.doesNotMatch(one(md, { course: 'proba' }), /couple/, md);
  assert.match(one('$\\sum_{(i, j) \\in A} c_{ij}$', { lang: 'en' }), /^the sum over the pairs I, J, in A of C sub I J/);
});

test('a linear programme typed without formula marks is read as the formula', () => {
  check([
    [['Z = 3x₁ + 2x₂', '$Z = 3x_1 + 2x_2$', '`Z = 3x₁ + 2x₂`'], 'Z égale 3 X indice 1 plus 2 X indice 2.'],
    [['2x₁ + x₂ ≤ 100', '$2x_1 + x_2 \\leq 100$'], '2 X indice 1 plus X indice 2 est inférieur ou égal à 100.'],
    ['3x - 2y = 6', '3 X moins 2 Y égale 6.'],
    ['**x₁ = 20**, **x₂ = 60** et Z = 40.', 'X indice 1 égale 20, X indice 2 égale 60 et Z égale 40.'],
    ['3*x₁ + 2*x₂', '3 fois X indice 1 plus 2 fois X indice 2.'],
    ['On a x₁* = 3 et x₂* = 5.', 'On a X indice 1 étoile égale 3 et X indice 2 étoile égale 5.'],
    ['Z* = 26', 'Z étoile égale 26.'],
    ['*x₁* est la variable.', 'X indice 1 est la variable.'],
  ]);
  // the name of a row stands before a colon: with a comma, "X indice 3, 2" would be another index
  const table = (x) => `| Base | b | Contrainte | Valeur |\n|---|---|---|---|\n| ${x} | 2 | 3x₁ + 2x₂ ≤ 12 | 4 |`;
  for (const x of ['x₃', '$x_3$', '**x₃**']) assert.equal(said(table(x)).pop(), 'X indice 3: 2; 3 X indice 1 plus 2 X indice 2 est inférieur ou égal à 12; 4.', x);
  assert.match(written(table('x₃')), /ligne X indice 3: 2; 3 X indice 1/);
  // not formulas
  check([['Jeton - valeur', 'Jeton - valeur.'], ['TP 3 - TP 4', 'TP 3 — TP 4.'], ['H₂O et CO₂', 'H2O et CO2.']]);
});

test('the signs inside \\text{} are said', () => {
  check([
    ['$\\text{si x ≥ 0 et y ≤ 3}$', 'si x est supérieur ou égal à 0 et y est inférieur ou égal à 3.'],
    ['$\\text{coût} = \\text{3 × 5 = 15}$', 'coût égale 3 fois 5 égale 15.'],
    ['$\\text{A → B → C}$', 'A vers B vers C.'],
  ]);
});

test('the way the class writes the two methods: lines, points, row operations, the last column', () => {
  const o = { dictation: true };
  check([
    ['$(D_1)$ : $x + 2y = 14$, $A(0 ; 7)$ et $B(14 ; 0)$', 'grand D indice 1: X plus 2 Y égale 14, grand A de coordonnées 0; 7 et grand B de coordonnées 14; 0.'],
    ['$L_2 \\leftarrow L_2 - \\frac{1}{3}L_1$', 'grand L indice 2 flèche vers la gauche grand L indice 2 moins un tiers grand L indice 1.'],
    ['$z^* = 34$ en $x^* = 6$', 'Z étoile égale 34 en X étoile égale 6.'],
    ['$x + y - s_2 + a_1 = 5$', 'X plus Y moins S indice 2 plus A indice 1 égale 5.'],
  ], o);
  const rows = said('| Base | $x_1$ | $s_1$ | $b$ | $b/x_1$ |\n|---|---|---|---|---|\n| $s_1$ | 3 | 1 | 12 | 4 |\n| $s_2$ | 0 | 0 | 6 | ✗ |\n| $Z$ | 5 | 0 | $Z - 0$ | |', o);
  assert.deepEqual(rows, ['Tableau de 5 colonnes: Base; X indice 1; S indice 1; B;', 'B sur X indice 1.',
    'ligne S indice 1: 3; 1; 12; 4.', 'ligne S indice 2: 0; 0; 6; croix.', 'ligne grand Z: 5; 0; grand Z moins 0; vide.']);
});
