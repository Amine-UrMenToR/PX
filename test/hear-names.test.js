// Grammars whose symbols are words (Expr, Terme, ListeInstr), rules written one under the other, signs in
// quotes, arrows with something written on them. The same rule sounds the same however it is written.
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';

const tidy = (text) => text.replace(/[«»“”"]/g, ' ').replace(/\s+/g, ' ').replace(/ (?=[.,])/g, '').trim()
  .replace(/^Lettres en majuscules\. |^Letters in capitals\. /, '');
const one = (md, { lang = 'fr', course = 'compilation', dictation = false } = {}) =>
  tidy(SnapSpeech.speakPieces(md, lang, dictation, 'mixed', false, undefined, course).map((p) => p.text).join(' '));
/** Each case: what is written (one way, or several ways of writing the same thing), what is said. */
const check = (cases, o) => {
  const wrong = [];
  for (const [md, want] of cases) for (const way of [].concat(md)) if (one(way, o) !== want) wrong.push(`${way}\n    want: ${want}\n    said: ${one(way, o)}`);
  assert.ok(!wrong.length, `\n${wrong.join('\n')}`);
};
const display = (kind, rows, columns = '') => `$$\\begin{${kind}}${columns}\n${rows.join(' \\\\\n')}\n\\end{${kind}}$$`;

test('a grammar whose symbols are words is said with its words', () => {
  check([
    [['$\\text{Expr} \\to \\text{Expr} + \\text{Terme} \\mid \\text{Terme}$', '$Expr \\to Expr + Terme \\mid Terme$', '`Expr → Expr + Terme | Terme`', 'Expr → Expr + Terme | Terme', 'Expr -> Expr + Terme | Terme'],
      'Expr donne Expr plus Terme ou Terme.'],
    [["$\\text{Expr}' \\to + \\text{Terme}\\ \\text{Expr}' \\mid \\varepsilon$", "`Expr' → + Terme Expr' | ε`", "Expr' → + Terme Expr' | ε"], 'Expr prime donne plus Terme Expr prime ou epsilon.'],
    [['$\\text{Instr} \\to \\text{id} := \\text{Expr} ; \\mid \\text{while Cond do Instr}$', '`Instr → id := Expr ; | while Cond do Instr`', 'Instr → id := Expr ; | while Cond do Instr'],
      'Instr donne id deux-points égal Expr point-virgule ou while Cond do Instr.'],
    [['$\\text{Facteur} \\to ( \\text{Expr} ) \\mid \\text{id}$', '`Facteur → ( Expr ) | id`', 'Facteur → ( Expr ) | id'], 'Facteur donne parenthèse ouvrante Expr parenthèse fermante ou id.'],
    [['Prog → Decl Instr', '`Prog → Decl Instr`', '$\\text{Prog} \\to \\text{Decl}\\ \\text{Instr}$'], 'Prog donne Decl Instr.'],
    ['Prog → Decl Instr\nDecl → Type id ;\nInstr → id = Expr ;', 'Prog donne Decl Instr. Decl donne Type id point-virgule. Instr donne id signe égal Expr point-virgule.'],
    ['`début → début instr fin`', 'début donne début instr fin.'],
  ]);
});

test('a name made of two words says once that it is one word', () => {
  check([
    [['`ListeInstr → ListeInstr ; Instr | Instr`', 'ListeInstr → ListeInstr ; Instr | Instr', '$\\text{ListeInstr} \\to \\text{ListeInstr} ; \\text{Instr} \\mid \\text{Instr}$'],
      'Liste Instr, en un mot, donne Liste Instr point-virgule Instr ou Instr.'],
  ]);
  check([['`ListeInstr → ListeInstr Instr | Instr`', 'Liste Instr, one word, gives Liste Instr Instr or Instr.']], { lang: 'en' });
});

test('names in the table, the items, the stack and the derivations of a parser', () => {
  check([
    [["$M[\\text{Expr}, \\text{id}] = \\text{Expr} \\to \\text{Terme}\\ \\text{Expr}'$", "`M[Expr, id] = Expr → Terme Expr'`"], 'M de Expr et id, égale Expr donne Terme Expr prime.'],
    [['$\\text{Expr} \\to \\text{Expr} \\bullet + \\text{Terme}$', '`Expr → Expr • + Terme`'], 'Expr donne Expr point plus Terme.'],
    ["$I_0 = \\{ \\text{Expr}' \\to \\bullet \\text{Expr} ; \\text{Expr} \\to \\bullet \\text{Expr} + \\text{Terme} \\}$", "I indice 0 égale l'ensemble Expr prime donne point Expr; Expr donne point Expr plus Terme."],
    [["`$ Expr' Terme`", "$\\$\\ \\text{Expr}'\\ \\text{Terme}$"], 'dollar Expr prime Terme.'],
    ['$\\text{Expr} \\Rightarrow \\text{Expr} + \\text{Terme} \\Rightarrow \\text{id} + \\text{Terme}$', 'Expr se dérive en Expr plus Terme se dérive en id plus Terme.'],
    ['$\\text{Instr} \\Rightarrow \\text{id} = \\text{Expr} ;$', 'Instr se dérive en id signe égal Expr point-virgule.'],
    ['$S \\Rightarrow L = R \\Rightarrow \\text{id} = R$', 'S se dérive en L signe égal R se dérive en id signe égal R.'],
  ]);
});

test('letter by letter: which names take a capital, and once that a name is one word', () => {
  check([
    [['`Expr → Expr + Terme | Terme`', '$\\text{Expr} \\to \\text{Expr} + \\text{Terme} \\mid \\text{Terme}$'], 'majuscule Expr donne Expr plus majuscule Terme ou Terme.'],
    ['`ListeInstr → ListeInstr Instr | Instr`', 'Liste Instr, en un seul mot, avec L et I en majuscules, donne Liste Instr majuscule Instr ou Instr.'],
    ['Prog → Decl Instr', 'majuscule Prog donne majuscule Decl majuscule Instr.'],
  ], { dictation: true });
  check([['`Expr → Expr + Terme | Terme`', 'capital Expr gives Expr plus capital Terme or Terme.']], { lang: 'en', dictation: true });
});

test('rules written one under the other in one formula', () => {
  check([
    [[display('aligned', ['E &\\to E + T \\mid T', 'T &\\to F']), display('aligned', ['E &\\to E + T', '&\\mid T', 'T &\\to F']), display('array', ['E \\to E + T \\mid T', 'T \\to F'], '{l}'),
      display('array', ['E & \\to & E + T \\mid T', 'T & \\to & F'], '{rcl}'), display('gathered', ['E \\to E + T \\mid T', 'T \\to F'])], 'E donne E plus T ou T, T donne F.'],
    [display('cases', ["E \\to T E'", "E' \\to + T E' \\mid \\varepsilon"]), 'E donne T E prime, E prime donne plus T E prime ou epsilon.'],
    [display('aligned', ['\\text{Expr} &\\to \\text{Expr} + \\text{Terme}', '&\\mid \\text{Terme}', '\\text{Terme} &\\to \\text{id}']), 'Expr donne Expr plus Terme ou Terme, Terme donne id.'],
  ]);
  // not a grammar: a system stays a system
  assert.match(one(display('cases', ['x + y = 3', 'x - y = 1'])), /système/);
});

test('a sign in quotes, another arrow, a choice on its own line', () => {
  check([
    [["$E' \\to '+' T E' \\mid \\varepsilon$", "`E' → '+' T E' | ε`"], 'E prime donne entre apostrophes plus T E prime ou epsilon.'],
    [['`E ::= E + T | T`', 'E ::= E + T | T'], 'E deux-points deux-points égal E plus T ou T.'],
    [['`| T`', '$\\mid T$', '$| T$', '$|T$'], 'ou T.'],
    [['$|aSb|\\varepsilon$', '$| aSb | \\varepsilon$'], 'ou A S B ou epsilon.'],
    ['$|x| + |y|$', 'la longueur de X plus la longueur de Y.'],
    [['$|x - 2| \\le 1$', '$\\vert x - 2 \\vert \\le 1$'], 'la valeur absolue de X moins 2, est inférieur ou égal à 1.'],
    [['E --> E + T | T', '**E → E + T | T**', '**E** → **E** + **T** | **T**'], 'E donne E plus T ou T.'],
    [['S => aSb => aabb', '`S ⇒ aSb ⇒ aabb`', '$S \\Rightarrow aSb \\Rightarrow aabb$'], 'grand S se dérive en A grand S B se dérive en A A B B.'],
  ]);
});

test('an arrow between ordinary words stays an arrow', () => {
  check([
    ['Compilateur → code objet', 'Compilateur vers code objet.'],
    ['AFN → AFD', 'AFN vers AFD.'],
    ['Analyse lexicale → Analyse syntaxique → Analyse sémantique', 'Analyse lexicale vers Analyse syntaxique vers Analyse sémantique.'],
    ['Source → Lexer → Parser → AST', 'Source vers Lexer vers Parser vers AST.'],
    ['Grammaire → Ambiguë', 'Grammaire vers Ambiguë.'],
    ['`chiffre → [0-9]`', 'chiffre donne crochet ouvrant 0 tiret 9 crochet fermant.'],
  ]);
  check([['Client → Serveur Web', 'Client vers Serveur Web.']], { course: 'reseau' });
});

test('what is written on an arrow or over a sign is said', () => {
  check([
    [['$0 \\xrightarrow{a} 1$', '0 --a--> 1'], '0, par A, vers 1.'],
    ['$q_0 \\xrightarrow{\\varepsilon} q_1$', 'Q indice 0, par epsilon, vers Q indice 1.'],
  ]);
  check([[['$A \\xrightarrow{5} B$', 'A --5--> B'], 'A, par 5, vers B.']], { course: 'ro' });
  check([['$\\sqrt[3]{8} = 2$', 'la racine cubique de 8 égale 2.']], { course: 'proba' });
});

test('names that arrive a few letters at a time are read like the whole answer', () => {
  const text = "On élimine la récursivité à gauche :\n\nExpr → Terme Expr'\nExpr' → + Terme Expr' | ε\n\n"
    + '$\\text{ListeInstr} \\to \\text{ListeInstr} ; \\text{Instr} \\mid \\text{Instr}$\n\nPile : `$ Expr\' Terme`. Fin.';
  for (const step of [1, 7]) for (const dictation of [false, true]) {
    const stream = SnapSpeech.createStream('fr', 'fr', dictation, 'mixed', false, undefined, 'compilation');
    const pieces = [];
    for (let i = 0; i < text.length; i += step) pieces.push(...(stream.push(text.slice(i, i + step)) || []));
    pieces.push(...(stream.finish() || []));
    assert.equal(tidy(pieces.map((p) => p.text).join(' ')), one(text, { dictation }), `${step} ${dictation}`);
  }
});
