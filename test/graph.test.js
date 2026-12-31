// The drawings that are not UML (```graph blocks): what the AI is told to write is read whole, every part
// drawn is told in the steps, and the voice says the same steps as the screen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseGraph, graphSteps, graphIntro, graphTrouble, graphSource, named } from '../src/js/graph.js';
import { drawChart } from '../src/js/graph-draw.js';
import { GRAPH_KINDS, graphRules } from '../src/js/graph-rules.js';
import { COURSES } from '../src/js/courses.js';
import { spokenParts, topicsOf } from '../src/js/speechmath.js';
import { umlCard } from '../src/js/uml-view.js';
import { fixMath } from '../src/js/mathfix.js';

const block = (body) => '```graph\n' + body.trim() + '\n```';
const draw = (body, lang = 'fr') => parseGraph(body.trim(), lang);
const steps = (body, lang = 'fr') => graphSteps(draw(body, lang), lang).map((s) => s.text);
const said = (body, { lang = 'fr', course = 'proba', dictation = false } = {}) => {
  const md = block(body);
  return spokenParts(md, lang, { dictation, codeVoice: 'answer', ...topicsOf(md, course) }).map((p) => p.text);
};

/** Read whole, the same number of steps for the eyes and the ears, each part drawn is told, no broken words. */
function sound(body, note = body) {
  for (const lang of ['fr', 'en']) {
    const m = draw(body, lang);
    assert.ok(m, note);
    assert.deepEqual(m.skipped, [], note);
    const list = graphSteps(m, lang), { svg, width, height } = drawChart(m, { lang });
    assert.ok(width > 0 && height > 0 && width < 460, `${note}: ${width}`);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/, note);
    const drawn = new Set([...svg.matchAll(/data-k="([^"]*)"/g)].map((k) => k[1])), told = new Set(list.flatMap((s) => s.show));
    assert.deepEqual([...drawn].filter((k) => !told.has(k)), [], `drawn, not told: ${note}`);
    assert.deepEqual([...told].filter((k) => !drawn.has(k)), [], `told, not drawn: ${note}`);
    for (const s of [graphIntro(m, lang), ...list.map((x) => x.text)]) assert.doesNotMatch(s, /undefined|\bnull\b|\[object|NaN|\s,|,\s*,|\$\$/, s);
    for (const dictation of [false, true]) {
      const heard = said(body, { lang, dictation, course: 'ro' });
      assert.equal(heard.length, list.length + 1, note);
      for (const t of heard) assert.doesNotMatch(t, /[\\$_{}^]|undefined|\s,/, t);
    }
  }
}

test('every example the AI is given is read whole, drawn and told, without a warning', () => {
  for (const [kind, [use, ...examples]] of Object.entries(GRAPH_KINDS)) {
    assert.ok(use && examples.length, kind);
    for (const e of examples) {
      sound(e, `${kind}\n${e}`);
      for (const lang of ['fr', 'en']) assert.deepEqual(draw(e, lang).warnings, [], kind);
    }
  }
});

test('each course is told about its own drawings, and only them', () => {
  const kinds = Object.keys(GRAPH_KINDS), of = (id) => COURSES.find((c) => c.id === id).graphs || [];
  for (const c of COURSES) for (const k of c.graphs || []) assert.ok(kinds.includes(k), `${c.id}: ${k}`);
  for (const k of ['bars', 'histogram', 'cumulative', 'cdf', 'curve', 'tree', 'venn', 'box']) assert.ok(of('proba').includes(k), k);
  for (const k of ['automaton', 'syntax', 'network']) assert.ok(of('compilation').includes(k), k);
  for (const k of ['lp', 'network', 'dates', 'gantt', 'bounds']) assert.ok(of('ro').includes(k), k);
  assert.equal(graphRules([]), '');
  assert.match(graphRules(['venn']), /type: venn/);
  assert.doesNotMatch(graphRules(['venn']), /type: gantt/);
  for (const k of kinds) assert.ok(graphRules().includes(GRAPH_KINDS[k][1]), k);
});

test('a discrete law and its distribution function', () => {
  assert.deepEqual(steps('type: bars\nx: k\ny: P(X = k)\n0 : 0,4\n1 : 0,4\n2 : 0,2'), [
    "L'axe horizontal, $k$ : de 0 à 2, gradué de 1 en 1.", "L'axe vertical, $P(X = k)$ : de 0 à 0,4, gradué de 0,1 en 0,1.",
    'En 0, un bâton de hauteur 0,4.', 'En 1, un bâton de hauteur 0,4.', 'En 2, un bâton de hauteur 0,2.']);
  const F = steps('type: cdf\nx: x\ny: F_X(x)\n1 : 1/6\n2 : 1/3\n3 : 1/2');
  assert.equal(F[2], "Avant 1, un trait sur l'axe, à la hauteur 0 ; rond vide en 1.");
  assert.match(F[3], /^De 1 à 2, un trait horizontal à la hauteur \$\\frac\{1\}\{6\}\$ ; rond plein en 1, rond vide en 2\.$/);
  assert.match(F.at(-1), /^À partir de 3, un trait horizontal à la hauteur 1 ; rond plein en 3\.$/);
});

test('classes of different widths: the height is the density', () => {
  const h = steps('type: histogram\nx: Durée (min)\ny: n_i\n[0 ; 10[ : 8\n[10 ; 20[ : 14\n[20 ; 40[ : 10');
  assert.match(h[1], /\\frac\{n_i\}\{a_i\}/);
  assert.match(h.at(-1), /^De 20 à 40, un rectangle de hauteur \$\\frac\{10\}\{20\} = 0\{,\}5\$\.$/);
  // the same width everywhere: the count itself
  assert.equal(steps('type: histogram\nx: Note\ny: n_i\n[0 ; 5[ : 3\n[5 ; 10[ : 7').at(-1), 'De 5 à 10, un rectangle de hauteur 7.');
  assert.match(steps('type: cumulative\nx: Durée (min)\ny: N_i\nmedian: yes\n[0 ; 10[ : 8\n[10 ; 20[ : 14\n[20 ; 40[ : 10').join('\n'), /En 20, un point à la hauteur 22\.[\s\S]*La médiane : à la hauteur 16/);
});

test('a probability tree: the branches, then the product at the end of each path', () => {
  const t = 'type: tree\nA : 0,3\n  B : 0,9\n  \\overline{B} : 0,1\n\\overline{A} : 0,7\n  B : 0,2\n  \\overline{B} : 0,8\nproducts: yes';
  const list = steps(t);
  assert.equal(list[0], 'De la racine, 2 branches, de haut en bas : $A$, avec 0,3 ; $\\overline{A}$, avec 0,7.');
  assert.ok(list.some((s) => s.includes('$P(\\overline{A} \\cap B) = 0{,}14$')), list.join('\n'));
  const voice = said(t);
  assert.equal(voice.length, list.length + 1);
  assert.match(voice.join('\n'), /P de A barre inter B,? égale 0,14/);
  assert.doesNotMatch(voice.join('\n'), /accent|succès/);
});

test('an exponential law: the points to place and the area', () => {
  const list = steps('type: curve\nx: x\ny: f_X(x)\nx < 0 : 0\nx >= 0 : 0.5*exp(-0.5*x)\narea: 2 ; 4').join('\n');
  assert.match(list, /En 0, un point à la hauteur 0,5\./);
  assert.match(list, /Hachurez la surface sous la courbe, de 2 à 4/);
});

test('a density given by pieces: what holds elsewhere is drawn elsewhere only', () => {
  const uniform = (rest) => steps(`type: curve\nx: x\ny: f_X(x)\nf_X(x) = 1/8 : 0 <= x <= 8\n${rest}`).slice(2);
  const right = ["Avant 0, la courbe suit l'axe horizontal, à la hauteur 0.", 'De 0 à 8, un trait horizontal à la hauteur $\\frac{1}{8}$.', "À partir de 8, la courbe suit l'axe horizontal, à la hauteur 0.", "En 8, un trait vertical pointillé jusqu'à l'axe."];
  for (const rest of ['f_X(x) = 0 : sinon', 'f_X(x) = 0 : otherwise', 'f_X(x) = 0 : x < 0 ou x > 8', 'f_X(x) = 0 : x \\notin [0 ; 8]', 'f_X(x) = 0 : x < 0\nf_X(x) = 0 : x > 8']) assert.deepEqual(uniform(rest), right, rest);
  assert.equal(steps('type: curve\nx: x\ny: F_X(x)\nF_X(x) = 0 : x < 0\nF_X(x) = x/8 : 0 <= x < 8\nF_X(x) = 1 : sinon').at(-1), 'À partir de 8, un trait horizontal à la hauteur 1.');
});

test('the graphical method: the corners are worked out, the best one is told', () => {
  const lp = 'type: lp\nmax: 3x_1 + 5x_2\nx_1 <= 4\n2x_2 <= 12\n3x_1 + 2x_2 <= 18\nx_1, x_2 >= 0', list = steps(lp);
  assert.ok(list.includes('L\'optimum est le sommet $C$ : $x_1 = 2$, $x_2 = 6$, $Z = 36$.'), list.join('\n'));
  assert.match(list.join('\n'), /\$x_1 \\leq 4\$ : une droite verticale en 4 ; gardez la gauche\./);
  assert.match(said(lp, { course: 'ro' }).at(-1), /X indice 1 égale 2, X indice 2 égale 6, Z égale 36/);
  // no solution, or no greatest value: said, never made up
  assert.doesNotMatch(steps('type: lp\nmax: x + y\nx + y <= 2\nx + y >= 5').join('\n'), /L'optimum est le sommet/);
  assert.doesNotMatch(steps('type: lp\nmax: x + y\nx >= 1').join('\n'), /L'optimum est le sommet/);
});

test('graphs, projects and schedules', () => {
  const g = steps('type: network\nA -> B : 4\nA -> C : 2\nC -> B : 1\npath: A, C, B');
  assert.deepEqual(g.slice(1, 3), ['Flèche de $A$ vers $B$ : 4.', 'Flèche de $A$ vers $C$ : 2.']);
  assert.equal(g.at(-1), 'En gras, le chemin $A$, $C$, $B$.');
  assert.equal(steps('type: network\nA -- B : 4\nB -- C : 1')[1], 'Un trait entre $A$ et $B$ : 4.');
  const gantt = steps('type: gantt\nx: Temps (jours)\nA : 0 - 3\nB : 3 - 7\nC : 0 - 2\ncritical: A, B');
  assert.deepEqual(gantt.slice(1), ['Ligne $A$ : une barre de 0 à 3.', 'Ligne $B$ : une barre de 3 à 7.', 'Ligne $C$ : une barre de 0 à 2.', 'Hachurez les tâches critiques : $A$ et $B$.']);
});

test('an automaton: the arrows as an AI may write them, loops, start and end', () => {
  const list = (arrows) => steps(`type: automaton\ninitial: A\nfinal: B\n${arrows}`).filter((s) => /Flèche de|boucle/.test(s));
  const right = ['Flèche de $A$ vers $B$ : $a$.', 'Une boucle sur $B$ : $a$, $b$.'];
  for (const [one, loop] of [['A -> B : a', 'B -> B : a, b'], ['A --> B : a', 'B --> B : a,b'], ['A → B : a', 'B → B : a, b'], ['A -- a --> B', 'B -- a, b --> B'], ['A -->|a| B', 'B -->|a, b| B']]) {
    assert.deepEqual(list(`${one}\n${loop}`), right, one);
  }
  const uml = steps('type: automaton\n[*] -> A\nA -> B : 0\nB -> [*]').join('\n');
  assert.match(uml, /entre dans \$A\$ : l'état initial/);
  assert.match(uml, /Un deuxième cercle à l'intérieur de \$B\$ : l'état final/);
  // two states whose names differ by a capital, and the signs of a language
  assert.equal(draw('type: automaton\ninitial: a\nfinal: A\na -> A : 0').nodes.length, 2);
  assert.match(steps('type: automaton\ninitial: 1\nfinal: 3\n1 -> 2 : /\n2 -> 3 : *').join('\n'), /Flèche de 1 vers 2 : `\/`\.\nFlèche de 2 vers 3 : `\*`\./);
  // without a start or an end, it says so: the drawing is not complete
  assert.ok(graphTrouble(draw('type: automaton\nA -> B : a'), 'fr'));
  assert.ok(!graphTrouble(draw('type: automaton\ninitial: I_0\nI_0 -> I_1 : S\nI_0 -> I_2 : a'), 'fr'));
});

test('syntax trees, decorated trees and branch and bound', () => {
  const t = steps('type: tree\nE\n  E\n    id\n  +\n  T\n    id');
  assert.equal(t[1], 'Ligne 2, sous $E$, de gauche à droite : $E$, $+$, $T$.');
  assert.equal(named('E.val'), '$E.\\text{val}$');
  assert.equal(named('I_10'), '$I_{10}$');
  assert.match(steps('type: tree\nE.val = 6\n  E.val = 2\n  +\n  T.val = 4')[1], /\$E\.\\text\{val\} = 2\$, \$\+\$, \$T\.\\text\{val\} = 4\$/);
  assert.match(steps('type: tree\nS0: Z = 23,5\n  x_1 <= 2 -> S1: Z = 21\n  x_1 >= 3 -> S2: Z = 22,6')[1], /branche \$x_1 \\leq 2\$, vers \$S1/);
});

test('signals and circuits', () => {
  const code = steps('type: timing\nbits: 0110\nNRZ : - + + -\nManchester : +- -+ -+ +-');
  assert.match(code[0], /4 bits[\s\S]*0, 1, 1, 0/);
  assert.equal(code[1], 'NRZ : $-V$ pendant 1 bit, puis $+V$ pendant 2, puis $-V$ pendant 1.');
  assert.match(code[2], /descend, monte, monte, descend/);
  const c = steps('type: circuit\nS = (A xor B) and C');
  assert.match(c.join('\n'), /une porte OU exclusif : ses entrées sont \$A\$ et \$B\$/);
  assert.match(c.at(-1), /^La sortie \$S\$/);
});

test('sets: the numbers in each part of the circles', () => {
  const v = steps('type: venn\nA : 17\nB : 13\nA \\cap B : 5\n\\Omega : 28').join('\n');
  for (const s of ['dans les deux cercles : 5.', 'Dans $A$ seulement : 12.', 'Dans $B$ seulement : 8.', 'Hors des cercles : 3.']) assert.ok(v.includes(s), `${s}\n${v}`);
});

test('the card: the words first, all of them, then the drawing', () => {
  const body = 'type: bars\nx: k\ny: P(X = k)\n0 : 0,5\n1 : 0,5', card = umlCard(block(body), 'fr');
  assert.ok(card.indexOf('<ol') > 0 && card.indexOf('<ol') < card.indexOf('<svg'), card.slice(0, 200));
  assert.equal(card.match(/<li /g).length, steps(body).length);
  assert.match(umlCard('```graph\ntype: bars\n0 : 0,5', 'fr', true), /arrive/);
  assert.doesNotMatch(umlCard(block('type: network\n<img src=x onerror=alert(1)> -> B : <script>1</script>'), 'fr'), /<img|<script/);
  // what could not be read is shown, never lost
  assert.match(umlCard(block('type: bars\n0 : 0,5\n1 : 0,5\nsomething odd'), 'fr'), /<code>something odd<\/code>/);
});

test('a block that is not a drawing is said line by line', () => {
  assert.equal(draw('hello'), null);
  assert.equal(umlCard(block('hello'), 'fr'), '');
  const heard = said('type: bars\nPremière ligne\nDeuxième ligne').join(' ');
  assert.match(heard, /Première ligne[\s\S]*Deuxième ligne/);
  assert.doesNotMatch(heard, /`|graph/);
  // the data of a block is not mathematics to repair
  const md = block('type: lp\nmax: 3x_1 + 5x_2\nx_1 <= 4\nx_1 + x_2 <= 6');
  assert.equal(fixMath(md), md);
  assert.equal(graphSource('```plantuml\nclass A\n```'), null);
});

test('in the other modes the drawing is told with the names of the answer', () => {
  const t = 'type: automaton\ninitial: q_0\nfinal: q_1\nq_0 -> q_1 : a\nq_1 -> q_1 : ε';
  assert.match(said(t, { course: 'compilation' }).join('\n'), /Flèche de Q indice 0 vers Q indice 1: A\.\nUne boucle sur Q indice 1: epsilon\./i);
  assert.match(said(t, { course: 'compilation', lang: 'en' }).join('\n'), /Q sub 0 to Q sub 1/i);
});
