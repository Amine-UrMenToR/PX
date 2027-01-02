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
  assert.equal(h.at(-1), 'De 20 à 40, un rectangle de hauteur $\\frac{10}{20}$, soit 0,5.');
  // the same width everywhere: the count itself
  assert.equal(steps('type: histogram\nx: Note\ny: n_i\n[0 ; 5[ : 3\n[5 ; 10[ : 7').at(-1), 'De 5 à 10, un rectangle de hauteur 7.');
  assert.match(steps('type: cumulative\nx: Durée (min)\ny: N_i\nmedian: yes\n[0 ; 10[ : 8\n[10 ; 20[ : 14\n[20 ; 40[ : 10').join('\n'), /En 20, un point à la hauteur 22\.[\s\S]*La médiane : à la hauteur 16/);
});

test('what is added up carries the name of the sum on its axis', () => {
  const axes = (kind, x, y, data) => { const m = parseGraph(`type: ${kind}\n${x ? `x: ${x}\n` : ''}${y ? `y: ${y}\n` : ''}${data}`, 'fr'); return `${m.x.label} | ${m.y.label}`.replace(/\$/g, ''); };
  const law = '0 : 1/8\n1 : 3/8\n2 : 3/8\n3 : 1/8', classes = '[0 ; 10[ : 8\n[10 ; 20[ : 14\n[20 ; 30[ : 10';
  // a staircase is F, never the probability of one value
  for (const y of ['P(X = k)', 'P(X=x)', '$P(X = x_i)$', '\\mathbb{P}(X = k)']) assert.equal(axes('cdf', 'k', y, law), 'x | F_X(x)', y);
  for (const y of ['', 'p_i', 'p(x)', 'Probabilité']) assert.equal(axes('cdf', 'x_i', y, law), 'x | F(x)', y);
  assert.equal(axes('cdf', 'k', 'F_X(x)', law), 'x | F_X(x)');
  assert.equal(axes('cdf', '', 'P(Y = y)', law), 'x | F_Y(x)');
  // right as it is given
  assert.equal(axes('cdf', 'x', 'F_X(x)', law), 'x | F_X(x)');
  assert.equal(axes('cdf', 't', 'F(t)', law), 't | F(t)');
  assert.match(axes('cdf', 'k', 'P(X ≤ k)', law), /^k \| P\(X (?:≤|\\leq?) ?k\)$/);
  assert.equal(axes('cdf', 'Nombre de piles', 'P(X = k)', law), 'Nombre de piles | F_X(x)');
  // the law itself keeps its own name
  assert.equal(axes('bars', 'k', 'P(X = k)', law), 'k | P(X = k)');
  // cumulative counts
  assert.equal(axes('cumulative', 't', 'n_i', classes), 't | N_i');
  assert.equal(axes('cumulative', 't', 'f_i', classes), 't | F_i');
  assert.equal(axes('cumulative', 't', 'N_i', classes), 't | N_i');
  assert.equal(axes('cumulative', 't', 'Effectifs', classes), 't | Effectifs cumulés');
  assert.equal(axes('cumulative', 't', 'Fréquence (%)', classes), 't | Fréquence cumulée (`%`)');
  assert.equal(axes('cumulative', 't', 'Effectifs cumulés', classes), 't | Effectifs cumulés');
  assert.equal(axes('histogram', 't', 'n_i', classes), 't | n_i');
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
  assert.ok(list.includes('L\'optimum est le sommet $R$ : $x_1 = 2$, $x_2 = 6$, $Z = 36$.'), list.join('\n'));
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

const REGION = 'type: lp\nmax: Z = 40x_1 + 30x_2\n2x_1 + x_2 <= 100\nx_1 + x_2 <= 80\nx_1 <= 40\nx_1 >= 0\nx_2 >= 0\n';
test('the corners of a region keep the names of the answer, and a wrong one is reported', () => {
  const named = REGION + 'corners: O(0 ; 0), A(40 ; 0), B(40 ; 20), C(20 ; 60), E(0 ; 80)';
  assert.match(steps(named).join('\n'), /Ses sommets : \$O\$, de coordonnées 0 et 0 ; \$A\$, 40 et 0 ; \$B\$, 40 et 20 ; \$C\$, 20 et 60 ; \$E\$, 0 et 80\./);
  assert.match(steps(named).at(-1), /^L'optimum est le sommet \$C\$/);
  assert.doesNotMatch(graphIntro(draw(named), 'fr'), /Attention/);
  // one name per line, and rounded values
  assert.match(steps(REGION + 'P : (20 ; 60)\nsommet $Q$ (40, 20)').join('\n'), /\$Q\$, 40 et 20 ; \$P\$, 20 et 60/);
  assert.match(steps('type: lp\n3x + y <= 10\nx + 3y <= 12\nx, y >= 0\ncorners: R(2,25 ; 3,25)').join('\n'), /\$R\$, \$\\frac\{9\}\{4\}\$|\$R\$, 2,25 et 3,25/);
  // 40, 25 is not a corner, and 40, 20 is not in the list
  const wrong = graphIntro(draw(REGION + 'corners: O(0 ; 0), A(40 ; 0), B(40 ; 25), C(20 ; 60), D(0 ; 80)'), 'fr');
  assert.match(wrong, /le point \$B\$, de coordonnées 40 et 25, n'est pas un sommet de la région/);
  assert.match(wrong, /il manque le sommet \$P\$, de coordonnées 40 et 20/);
  assert.match(graphIntro(draw(REGION + 'corners: B(40 ; 25)', 'en'), 'en'), /is not a vertex of the region/);
});

const METHOD = 'type: lp\nmax: z = 2x + 3y\n(D_1) : x + y <= 7\nx + 2y <= 10 (bois)\n(D_3) : x <= 6\nx, y >= 0\n' +
  'points: A(0 ; 7), B(7 ; 0), C(0 ; 5), D(10 ; 0), E(6 ; 0)\ncorners: O(0 ; 0), P(6 ; 0), Q(6 ; 1), R(4 ; 3), S(0 ; 5)\nlevel: 6\npath: O, P, Q, R';
test('the graphical method as it is written in class: named lines, their points, a level line, the path of the simplex', () => {
  sound(METHOD);
  const list = steps(METHOD), all = list.join('\n');
  assert.match(all, /^\$\(D_1\)\$ : \$x \+ y \\leq 7\$, placez \$A\$, de coordonnées 0 et 7, et \$B\$, 7 et 0, puis tracez la droite ; gardez le côté de l'origine\.$/m);
  assert.match(all, /^bois : \$x \+ 2y \\leq 10\$, placez \$C\$, de coordonnées 0 et 5/m);
  assert.match(all, /^\$\(D_3\)\$ : \$x \\leq 6\$, placez \$E\$, de coordonnées 6 et 0, puis une droite verticale en 6 ; gardez la gauche\.$/m);
  assert.match(all, /la droite de niveau \$z = 6\$, .*une flèche vers la droite et vers le haut : \$z\$ augmente de ce côté/);
  assert.match(all, /de \$O\$ à \$P\$, puis de \$P\$ à \$Q\$, puis de \$Q\$ à \$R\$\. \$z\$ vaut 0, puis 12, puis 15, puis 17\./);
  assert.match(list.at(-1), /^L'optimum est le sommet \$R\$ : \$x = 4\$, \$y = 3\$, \$z = 17\$/);
  assert.match(steps(METHOD, 'en').join('\n'), /from \$O\$ to \$P\$, then from \$P\$ to \$Q\$/);
  // the picture shows them: names and coordinates, dots, an arrow
  const { svg } = drawChart(draw(METHOD), { lang: 'fr' });
  for (const word of ['bois', '6 ; 1', '4 ; 3']) assert.ok(svg.includes(word), word);
  // a point on no line, and a path that leaves the sides: said, not drawn as if it were right
  assert.match(graphIntro(draw(METHOD.replace('E(6 ; 0)', 'E(8 ; 8)')), 'fr'), /le point \$E\$, de coordonnées 8 et 8, n'est sur aucune droite/);
  assert.match(graphIntro(draw(METHOD.replace('path: O, P, Q, R', 'path: O, R')), 'fr'), /1 ligne n'a pas pu être lue/);
});

test('the DAG of an expression: operators, shared circles, the left operand on the left', () => {
  const dag = 'type: network\nx (-) -> t3 (*)\nx (-) -> c\nt3 (*) -> t1 (+)\nt3 (*) -> t1 (+)\nt1 (+) -> a\nt1 (+) -> b';
  const told = steps(dag);
  assert.equal(told[0], '6 ronds, de haut en bas, le signe dans le rond et le nom à côté : $x$ (opérateur $-$) ; puis t3 (opérateur `*`) et $c$, côte à côte ; puis t1 (opérateur `+`) ; puis $a$ et $b$, côte à côte.');
  assert.deepEqual(told.slice(3, 5), ['Flèche de t3 vers t1.', 'Une deuxième flèche de t3 vers t1.']);
  assert.equal(steps(dag, 'en')[4], 'A second arrow from t3 to t1.');
  assert.match(said(dag, { course: 'compilation' }).join(' '), /opérateur moins[\s\S]*opérateur étoile[\s\S]*opérateur plus/);
  // a circle with two names is one circle
  const two = steps('type: network\nt2 (*) -> b\nt2 (*) -> t1, t3 (uminus)\nt1, t3 (uminus) -> c');
  assert.match(two[0], /le rond t1, t3 \(opérateur uminus\)/);
  assert.deepEqual(two.slice(2), ['Flèche de t2 vers le rond t1, t3.', 'Flèche du rond t1, t3 vers $c$.']);
  // other lines and arrows between the same circles
  const many = steps('type: network\nA -> B : 3\nA -> B : 5\nA -> B : 6\nB - C\nC - B').join('\n');
  assert.match(many, /Une deuxième flèche de \$A\$ vers \$B\$ : 5\.\nEncore une flèche de \$A\$ vers \$B\$ : 6\.[\s\S]*Un deuxième trait entre \$C\$ et \$B\$/);
});

test('the nodes of a tree of bounds are called by their short names', () => {
  const tree = steps('type: tree\nS0: x_1 = 3, Z = 39/2\n  [x_2 <= 2] S1: Z = 56/3\n    [x_1 <= 3] S3: Z = 18\n    [x_1 >= 4] S4: vide\n  [x_2 >= 3] S2: Z = 18');
  assert.match(tree[1], /^Ligne 2, sous \$S0\$,/);
  assert.match(tree[2], /^Ligne 3, sous \$S1\$,/);
  const numbered = 'type: tree\n1 : Z = 21\n  [x <= 1] 2 : Z = 19\n  [x >= 2] 3 : Z = 20';
  assert.match(steps(numbered)[1], /^Ligne 2, sous le nœud 1,/);
  assert.match(steps(numbered, 'en')[1], /under node 1/);
});

test('a rounded value is told as rounded', () => {
  const h = 'type: histogram\nx: t\ny: n_i\n[0 ; 10[ : 8\n[10 ; 40[ : 40';
  assert.match(steps(h).at(-1), /\\frac\{40\}\{30\}\$, soit environ 1,3333\.$/);
  assert.match(steps(h, 'en').at(-1), /so about 1\.3333/);
  const cumul = (last) => `type: cumulative\nx: t\ny: N_i\nmedian: yes\n[0 ; 10[ : 10\n[10 ; 40[ : ${last}`;
  assert.match(steps(cumul(30)).at(-1), /\$Me = 20\$/);
  assert.match(steps(cumul(37)).at(-1), /\$Me \\approx 20\{,\}9459\$/);
});

test('the DAG of a block: a name alone is its circle, a value from before the block is a leaf', () => {
  const list = (body) => steps(`type: network\n${body}`);
  // t1 and t2 are the two names of one circle
  assert.deepEqual(list('t3 (*) -> t1\nt3 (*) -> t2\nt1, t2 (+) -> a\nt1, t2 (+) -> b'), [
    '4 ronds, de haut en bas, le signe dans le rond et le nom à côté : t3 (opérateur `*`) ; puis le rond t1, t2 (opérateur `+`) ; puis $a$ et $b$, côte à côte.',
    'Flèche de t3 vers le rond t1, t2.', 'Une deuxième flèche de t3 vers le rond t1, t2.', 'Flèche du rond t1, t2 vers $a$.', 'Flèche du rond t1, t2 vers $b$.']);
  // a = b + c ; b = a - d ; c = b + c ; d = a - d, in any order of its lines: the first values are b_0, c_0, d_0
  const down = 'c (+) -> b, d (-)\nc (+) -> c\nb, d (-) -> a (+)\nb, d (-) -> d\na (+) -> b\na (+) -> c';
  const first = '6 ronds, de haut en bas, le signe dans le rond et le nom à côté : $c$ (opérateur `+`) ; puis le rond b, d (opérateur $-$) ; puis $a$ (opérateur `+`) et $d_0$, côte à côte ; puis $b_0$ et $c_0$, côte à côte.';
  const up = 'a (+) -> b\na (+) -> c\nb, d (-) -> a\nb, d (-) -> d\nc (+) -> b\nc (+) -> c';
  for (const body of [down, up, down.replace(/-> ([bcd])$/gm, '-> $1_0')]) assert.equal(list(body)[0], first, body);
  // the counter of a loop
  assert.match(list('t3 (*) -> t1 (*)\nt1 (*) -> 4\nt1 (*) -> i\nt6, i (+) -> i\nt6, i (+) -> 1').join('\n'), /Flèche de t1 vers \$i_0\$\.\nFlèche du rond t6, i vers \$i_0\$\./);
});

test('classes of different widths: the marks of the axis; a point as the sign of an arrow; a rounded point', () => {
  const h = steps('type: histogram\n[18000 ; 24000[ : 20\n[24000 ; 30000[ : 8\n[30000 ; 60000[ : 6');
  assert.equal(h[0], "L'axe horizontal : de 18000 à 60000, gradué de 6000 en 6000 ; marquez 18000, 24000, 30000 et 60000.");
  assert.match(h[1], /^L'axe vertical, la densité \$d_i = /);
  assert.ok(steps('type: automaton\ninitial: 0\nfinal: 2\n0 -> 1 : [0-9]\n1 -> 2 : .\n2 -> 2 : [0-9]').includes('Flèche de 1 vers 2 : le caractère point.'));
  assert.match(steps('type: lp\nmax: 40x + 30y\nx + y <= 12\n2x + y <= 16\nx >= 0\ny >= 0').join('\n'), /En pointillés, la droite \$Z = 40x \+ 30y = 400\$, par le point \$x = 0\$, \$y = \\frac\{40\}\{3\}\$, environ 13,33 et le point \$x = 10\$, \$y = 0\$\./);
});

test('named lines of a linear program, the sign ; on an arrow, a curve beside an axis it never touches', () => {
  const lp = steps('type: lp\nmax: x + 2y\n(D_1): -x + y <= 2\n(D_2): x + y <= 8').join('\n');
  assert.match(lp, /D_1.*-x \+ y/);
  assert.match(lp, /D_2.*x \+ y/);
  assert.match(lp, /3 et 5/);
  assert.match(steps('type: automaton\ninitial: q0\nfinal: q1\nq0 -> q1 : ;').join('\n'), /Flèche de .*q0.* vers .*q1.* : .*;/);
  const ln = steps('type: curve\nf(x) = \\ln(x) : 0 < x < 4').join('\n');
  assert.match(ln, /Contre l'axe vertical, elle descend sans fin, sans toucher/);
  assert.doesNotMatch(ln, /^En \$?0\$?, /m);
  assert.match(steps('type: curve\nf(x) = 1/x : x > 0').join('\n'), /elle monte sans fin, sans toucher/);
  const root = steps('type: curve\nf(x) = \\sqrt{x} : 0 < x < 4').join('\n');
  assert.match(root, /^En \$?0\$?, un point à la hauteur \$?0\$?\.$/m);
  assert.doesNotMatch(root, /sans fin/);
  // a limit that exists, a function that isn't there: nothing without end
  for (const f of ['sqrt(x)*ln(x) : 0 ; 3', '(1-cos(x))/x^2 : 0 ; 6', '(x-sin(x))/x^3 : 0 ; 1', 'sqrt(4-x^2) : -2 ; 3', 'sin(1/x) : 0 ; 1']) assert.doesNotMatch(steps(`type: curve\nf(x) = ${f}`).join('\n'), /sans fin/, f);
});
