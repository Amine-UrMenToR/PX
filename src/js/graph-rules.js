// How the AI gives a drawing that is not UML: as its data, in a ```graph block. The app draws it and
// says how to draw it by hand (graph.js, graph-draw.js).
//
// One entry per kind of drawing: when it is used, and complete examples. The tests parse every
// example, so what the AI is asked to write is always something the app reads. A course names the
// entries it needs (`graphs` in courses.js); with no course, all of them are sent.

const COMMON = [
  'A drawing to make that is not UML (a graph, a curve, a statistical diagram, a tree, an automaton, a circuit…) is given as ' +
    'its data, in a ```graph block of its own under the heading of its question. The app draws it and says, step by step, how ' +
    'to draw it by hand: never describe the drawing in words, never make it with characters, in a code block, as a picture or ' +
    'with Python, and write no "Réponse :" line for it.',
  '- Only when the question asks for a drawing ("tracer", "représenter", "construire", "dessiner", "arbre", "graphe", ' +
    '"diagramme", "résoudre graphiquement") or the rules of the course do. One block per drawing. The calculations and the ' +
    'table it comes from are written before it. A question about a drawing that is given is answered in words and numbers.',
  '- The first line is `type: …`, then one line per value, in the order of the sheet, in exactly the notation below: no ' +
    'comment, no dollar sign, no ≈, no unit after a number. A number is written as in the answer (`0,25` or `0.25`) or as an ' +
    'exact fraction (`3/8`), without a space for the thousands. Maths has no dollars here (`x_1`, `\\overline{A}`, ' +
    '`A \\cap B`). `x:` and `y:` name the axes, with the unit (`x: Durée (min)`); `title:` only to tell the drawings of one ' +
    'question apart.',
  '- Every value, branch, arrow and constraint is there, with the same numbers and names as in the calculations and the ' +
    'tables of the answer. Check it line by line.',
].join('\n');

// [when it is used and its options, example, example…]
export const GRAPH_KINDS = {
  bars: [
    'A discrete law, or counts by value or by category ("diagramme en bâtons", "diagramme en barres"). `type: line` joins the ' +
      'points instead (values over time):',
    `type: bars
x: k
y: P(X = k)
0 : 0,4096
1 : 0,4096
2 : 0,1536`,
  ],
  pie: [
    'The parts of a total ("diagramme circulaire", "camembert"): the counts, the app works out the angles:',
    `type: pie
Bus : 45
Tramway : 30
À pied : 25`,
  ],
  histogram: [
    'A variable given by classes ("histogramme"): each class with its count or its frequency, never its density (when the ' +
      'widths differ, the app divides by the width itself: the widths $a_i$ and the densities $d_i$ are in the table of the answer, ' +
      'before the block). `polygon: yes` adds the polygon ("polygone des effectifs"):',
    `type: histogram
x: Durée (min)
y: n_i
[0 ; 10[ : 8
[10 ; 20[ : 14
[20 ; 40[ : 10`,
  ],
  cumulative: [
    'The curve of the cumulative counts or frequencies ("courbe cumulative", "polygone des effectifs cumulés"): each class ' +
      'with its own count, not the cumulative one (the app adds them up). `median: yes` reads the median on it; ' +
      '`falling: yes` is the decreasing curve, `falling: both` the two:',
    `type: cumulative
x: Durée (min)
y: N_i
[0 ; 10[ : 8
[10 ; 20[ : 14
[20 ; 40[ : 10
median: yes`,
  ],
  cdf: [
    'The distribution function of a discrete variable, a staircase ("représenter la fonction de répartition"): each value ' +
      'with its own probability P(X = x) (the app adds them up):',
    `type: cdf
x: x
y: F_X(x)
1 : 1/6
2 : 1/3
3 : 1/2`,
  ],
  curve: [
    'A function, a density, the distribution function of a continuous variable: its formula on every interval, also where it ' +
      'is 0, with `*` between two factors (`x^2`, `\\frac{1}{4}`, `exp(-2*x)`, `sqrt(x)`, `ln(x)`). Two functions (`f(x)`, ' +
      '`g(x)`) go on the same axes. `shade: 2 ; 4 ; P(2 <= X <= 4)` is an area to hatch. A parameter without a value: ' +
      '`letters: \\lambda = 1`, the curve is drawn with this value and keeps its letters:',
    `type: curve
x: x
y: f_X(x)
f_X(x) = 0 : x < 0
f_X(x) = 0,5*exp(-0,5*x) : x >= 0
shade: 2 ; 4 ; P(2 <= X <= 4)`,
  ],
  scatter: [
    'Pairs of values ("nuage de points"): `line:` the regression line, `mean: yes` the mean point G:',
    `type: scatter
x: Âge x_i
y: Prix y_i
1 ; 2,1
2 ; 3,9
3 ; 5,8
line: y = 1,85x + 0,25
mean: yes`,
  ],
  box: [
    '"Boîte à moustaches": minimum, first quartile, median, third quartile, maximum, one line per series:',
    `type: box
x: Note
Groupe A : 4, 8, 11, 14, 19
Groupe B : 6, 9, 12, 13, 17`,
  ],
  tree: [
    'A probability tree ("arbre pondéré"): one branch per line with its probability, two spaces further in than the branch it ' +
      'follows. `products: yes` writes the probability of each path at its end:',
    `type: tree
A : 0,3
  B : 0,9
  \\overline{B} : 0,1
\\overline{A} : 0,7
  B : 0,2
  \\overline{B} : 0,8
products: yes`,
  ],
  venn: [
    'A Venn diagram: one line per region, with every set of the diagram in it, barred or not, so that no element is counted ' +
      'twice; `none:` what is outside. `shade: A \\cap \\overline{B}` instead of the numbers for a region to hatch:',
    `type: venn
sets: A ; B
A \\cap B : 5
A \\cap \\overline{B} : 12
\\overline{A} \\cap B : 8
none : 3`,
  ],
  lp: [
    'The graphical method for a linear programme with two variables: the objective (`max:` or `min:`), then every constraint, ' +
      'with its name in the answer, the signs too. The app finds the lines, the region, its vertices and the optimum. With the names ' +
      'of the answer: `points:` the points that give the lines, `corners:` the vertices of the region. Only when the answer has ' +
      'them: `level:` the value of a first level line, `path: O -> P -> Q` the vertices the simplex goes through:',
    `type: lp
max: z = 2x + 3y
(D_1) : x + y <= 7
(D_2) : x + 2y <= 10
(D_3) : x <= 6
x, y >= 0
points: A(0 ; 7), B(7 ; 0), C(0 ; 5), D(10 ; 0), E(6 ; 0)
corners: O(0 ; 0), P(6 ; 0), Q(6 ; 1), R(4 ; 3), S(0 ; 5)
level: 6`,
  ],
  network: [
    'A graph: `->` an arrow, `--` an edge, then its length, cost, capacity or flow over capacity (`A -> B : 3/5`). `path:` is ' +
      'drawn in bold: a path (`A - C - B`), one `path:` line per path, or the edges of a tree (`A - C, C - D`):',
    `type: network
A -> B : 4
A -> C : 2
C -> B : 1
path: A - C - B`,
  ],
  dag: [
    'The DAG of an expression or of a basic block: a circle is `names (operator)`, or a name alone for a leaf; all the ' +
      'variables that hold the value are its names (here `t1 = a * b`, `t2 = t1 - c`, `x = t2`), written the same in every line; ' +
      'the value a variable had before the block changes it is the leaf `x_0`; one arrow per operand, the left one first, two arrows ' +
      'when it is used twice:',
    `type: network
t2, x (-) -> t1 (*)
t2, x (-) -> c
t1 (*) -> a
t1 (*) -> b`,
  ],
  dates: [
    'A PERT or MPM network: `marks:` names the two dates written in each circle, then one line per circle, earliest | latest, ' +
      'then the arrows, then the critical path. PERT: the circles are the steps, an arrow is a task with its duration ' +
      '(`fictive` for a dummy one). MPM: the circles are the tasks, an arrow has the duration of the task it leaves:',
    `type: network
marks: au plus tôt, au plus tard
1 : 0 | 0
2 : 3 | 3
3 : 7 | 7
1 -> 2 : A(3)
2 -> 3 : B(4)
1 -> 3 : C(2)
path: 1 - 2 - 3`,
  ],
  gantt: [
    'A Gantt chart: each task with its start and its end. `one: row` puts them on one line (one machine, one processor):',
    `type: gantt
x: Temps (jours)
A : 0 -> 3
B : 3 -> 7
C : 0 -> 2
critical: A, B`,
  ],
  automaton: [
    'The graph of an automaton: one line per arrow with all its symbols, a loop too (`A -> A : b`), ε for an empty ' +
      'transition. No final state: `final: none`:',
    `type: automaton
initial: A
final: C, D
A -> B : a
A -> A : b
B -> C : a, b
B -> D : ε`,
  ],
  syntax: [
    'A syntax tree ("arbre syntaxique", "arbre de dérivation", AST): one label per line, two spaces further in than its ' +
      'parent, the children from left to right, ε as a leaf. A decorated tree has the attributes as labels:',
    `type: tree
E
  E
    id
  +
  T
    id`,
    `type: tree
E.val = 6
  E.val = 2
    2
  +
  T.val = 4
    4`,
  ],
  bounds: [
    'A branch and bound tree ("séparation et évaluation"): `[…]` the branch, the node with its solution, then | what ends it:',
    `type: tree
S0: Z = 23,5
  [x_1 <= 2] S1: Z = 21 | entière
  [x_1 >= 3] S2: Z = 22,6
    [x_2 <= 1] S3: Z = 20 | entière
    [x_2 >= 2] S4 | pas de solution`,
  ],
  timing: [
    'A timing diagram ("chronogramme"): one line per signal, its level 0 or 1 on each half period of the clock:',
    `type: timing
x: t
H : 0 1 0 1 0 1
D : 0 0 1 1 1 0
Q : 0 0 0 1 1 1`,
  ],
  signal: [
    'A line code ("codage en ligne": NRZ, Manchester, AMI…): the bits, then one line per code, its level `+`, `-` or `0` on ' +
      'each bit, or on each half bit (twice as many levels) for a code that changes in the middle of the bit:',
    `type: timing
bits: 0 1 1 0
NRZ : - + + -
Manchester : + - - + - + + -
AMI : 0 + - 0`,
  ],
  circuit: [
    'A logic circuit to draw ("logigramme"): one line per output, or per gate with a named output:',
    `type: circuit
X = A \\oplus B
S = \\overline{X} \\cdot C`,
  ],
};

/** The rules for these kinds of drawings; '' for a course that has none. */
export function graphRules(kinds = Object.keys(GRAPH_KINDS)) {
  if (!kinds.length) return '';
  return [
    COMMON,
    ...kinds.map((k) => {
      const [use, ...examples] = GRAPH_KINDS[k];
      return `- ${use}\n${examples.map((e) => `\`\`\`graph\n${e}\n\`\`\``).join('\n')}`;
    }),
  ].join('\n');
}
