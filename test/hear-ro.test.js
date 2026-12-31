// Operations research and automata heard without seeing them: arrows, edges, tableaux, names.
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';
import { COURSES } from '../src/js/courses.js';

const said = (md, { lang = 'fr', course = 'ro', dictation = false } = {}) =>
  SnapSpeech.speakPieces(md, lang, dictation, 'mixed', false, undefined, course).map((p) => p.text.replace(/\s+/g, ' ').trim());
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
  assert.deepEqual(said(table).slice(1), ['A B: 2; gardée.', 'C D: 4; rejetée.']);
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
  assert.deepEqual(said(simplex).slice(-2), ['E indice 1: 1; 0; 1; 4.', 'delta majuscule indice J: 3; 5; 0.']);
  assert.match(written(simplex), /ligne E indice 1: 1; 0; 1; 4; tiret\. ligne delta majuscule indice J: 3; 5; 0; le reste vide\.$/);
  const dijkstra = '| Étape | Sommet fixé | B | C |\n|---|---|---|---|\n| 0 | A (0) | 4 (A) | $\\infty$ |';
  assert.match(one(dijkstra), /A entre parenthèses 0, 4 entre parenthèses A, l'infini/);
  assert.match(written(dijkstra), /grand A entre parenthèses 0; 4 entre parenthèses grand A;/);
});

test('the names of a linear programme: Δ and δ, the cut, the pivot, (P) and (D)', () => {
  assert.equal(one('$\\Delta_j = c_j - z_j$'), 'delta majuscule indice J égale C indice J, moins Z indice J.');
  assert.match(one('$\\delta_{13} = c_{13} - (u_1 + v_3)$'), /^delta indice 13 égale/);
  assert.match(one('$C(S, \\overline{S}) = 8$'), /C de S, S barre égale 8/);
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
