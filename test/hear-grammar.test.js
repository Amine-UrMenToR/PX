// Compilers and formal languages heard without seeing them. The same thing typed as plain text, in a
// piece of code or as a formula is said with the same words, and no sign is lost.
import { cellsOnly } from './frames.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';

const said = (md, { lang = 'fr', course = 'compilation', dictation = false } = {}) =>
  cellsOnly(SnapSpeech.speakPieces(md, lang, dictation, 'mixed', false, undefined, course).map((p) => p.text.replace(/\s+/g, ' ').trim()));
const one = (md, o) => said(md, o).join(' ').replace(/^Lettres en majuscules\. |^Letters in capitals\. /, '');
const written = (md, o = {}) => one(md, { ...o, dictation: true });
/** Each case: what is written (one way, or several ways of writing the same thing), what is said. */
const check = (cases, o) => {
  for (const [md, want] of cases) for (const way of [].concat(md)) assert.equal(one(way, o), want, way);
};

test('rules: typed, in code or as a formula', () => {
  check([
    [['E → E + T | T', '`E → E + T | T`', '$E \\to E + T \\mid T$', '$E \\rightarrow E + T | T$'], 'E donne E plus T ou T.'],
    [["E' → + T E' | ε", "`E' → + T E' | ε`", "$E' \\to + T E' \\mid \\varepsilon$"], 'E prime donne plus T E prime ou epsilon.'],
    [['F → ( E ) | id', '`F → ( E ) | id`', '$F \\to ( E ) \\mid id$'], 'F donne parenthèse ouvrante E parenthèse fermante ou id.'],
  ]);
  assert.equal(one('S → aSb |ab| c'), 'grand S donne A grand S B ou A B ou C.');
  assert.match(written('S → a S b'), /grand S donne A grand S B/);
  assert.equal(one('E → E + T | T', { lang: 'en' }), 'E gives E plus T or T.');
});

test('a derivation: each step is heard, an implication stays one', () => {
  check([
    [['S ⇒ aSb ⇒ aabb', '`S ⇒ aSb ⇒ aabb`', '$S \\Rightarrow aSb \\Rightarrow aabb$'], 'grand S se dérive en A grand S B se dérive en A A B B.'],
    [['S ⇒* aabb', '`S ⇒* aabb`', '$S \\Rightarrow^* aabb$', '$S \\overset{*}{\\Rightarrow} aabb$'], 'S se dérive étoile en A A B B.'],
    ['`S ⇒+ ε`', 'S se dérive plus en epsilon.'],
    ['$S \\Rightarrow_{lm} w$', 'grand S se dérive, indice L M, en W.'],
    ['$S \\Rightarrow_{lm}^{*} aabb$', 'S se dérive étoile, indice L M, en A A B B.'],
    ['- E => T => F => id', 'E se dérive en T se dérive en F se dérive en id.'],
    ['S ⇒ aSb ⇒ aabb, donc le mot est reconnu.', 'grand S se dérive en A grand S B se dérive en A A B B, donc le mot est reconnu.'],
    ['Dérivation gauche : E ⇒ E + T ⇒ T + T ⇒ id + T ⇒ id + id', 'Dérivation gauche: E se dérive en E plus T se dérive en T plus T se dérive en id plus T se dérive en id plus id.'],
    ["E ⇒ TE' ⇒ FT'E' ⇒ id T'E'", 'E se dérive en T E prime se dérive en F T prime E prime se dérive en id T prime E prime.'],
    ["S' ⇒ S ⇒ L = R", 'S prime se dérive en S se dérive en L signe égal R.'],
    ['S ⇒ (L) ⇒ (L, S) ⇒ (a, a)', 'grand S se dérive en parenthèse ouvrante grand L parenthèse fermante se dérive en parenthèse ouvrante grand L virgule grand S parenthèse fermante se dérive en parenthèse ouvrante A virgule A parenthèse fermante.'],
    ['S ⇒ +SS ⇒ +a*SS', 'grand S se dérive en plus grand S grand S se dérive en plus A étoile grand S grand S.'],
    ['`S ⇒ if E then S else S`', 'S se dérive en if E then S else S.'],
    ['$S \\Rightarrow aSb, S \\Rightarrow \\varepsilon$', 'grand S se dérive en A grand S B, grand S se dérive en epsilon.'],
    ['(on a S ⇒ aSb ⇒ aabb), donc oui', '(on a grand S se dérive en A grand S B se dérive en A A B B), donc oui.'],
    ['On a S ⇒ aSb qui donne aabb.', 'On a grand S se dérive en A grand S B qui donne A A B B.'],
    ['{w | S ⇒* w}', "l'ensemble des W tels que grand S se dérive étoile en W."],
    // implications
    ['Si x ∈ A ⇒ x ∈ B', 'Si x appartient à A implique x appartient à B.'],
    ['A = 3 ⇒ B = 2', 'A égale 3 implique B égale 2.'],
    ['Premier(A) ∩ Suivant(A) ≠ ∅ ⇒ conflit', "Premier de A inter Suivant de A est différent de l'ensemble vide implique conflit."],
    ['$a = b \\Rightarrow b = a$', 'A égale B implique B égale A.'],
    ['$w \\in L(G) \\Leftrightarrow S \\Rightarrow^* w$', 'W appartient à grand L de grand G si et seulement si grand S se dérive étoile en W.'],
  ]);
  assert.equal(one('S ⇒ aSb ⇒ aabb', { lang: 'en' }), 'capital S derives A capital S B derives A A B B.');
  assert.equal(one('S ⇒ aSb ⇒ aabb', { course: 'ro' }), 'S implique aSb implique aabb.');
  assert.match(written('S ⇒ aSb ⇒ aabb'), /grand S se dérive en A grand S B se dérive en A A B B/);
});

test('regular expressions: every bracket, star and choice', () => {
  check([
    [['(a|b)*abb', '`(a|b)*abb`', '$(a|b)^*abb$', '$(a \\mid b)^{*}abb$'], 'parenthèse ouvrante A ou B parenthèse fermante étoile A B B.'],
    [['a*b*', '`a*b*`', '$a^*b^*$'], 'A étoile B étoile.'],
    ['`[a-z][a-z0-9]*`', 'crochet ouvrant A tiret Z crochet fermant crochet ouvrant A tiret Z, 0 tiret 9 crochet fermant étoile.'],
    ['`[0-9]+(\\.[0-9]+)?`', "crochet ouvrant 0 tiret 9 crochet fermant plus parenthèse ouvrante antislash point crochet ouvrant 0 tiret 9 crochet fermant plus parenthèse fermante point d'interrogation."],
    ['id → lettre (lettre | chiffre)*', 'id donne lettre parenthèse ouvrante lettre ou chiffre parenthèse fermante étoile.'],
    ['r = (a|b)*', 'R égale parenthèse ouvrante A ou B parenthèse fermante étoile.'],
    [['Σ*', '$\\Sigma^*$'], 'sigma étoile.'],
    ['Le langage a*b est reconnu.', 'Le langage A étoile B est reconnu.'],
    ["L'expression (a|b)*abb est régulière.", "L'expression parenthèse ouvrante A ou B parenthèse fermante étoile A B B est régulière."],
    ['(+|-)?chiffre+', "parenthèse ouvrante plus ou moins parenthèse fermante point d'interrogation chiffre plus."],
    ['`L(r|s) = L(r) ∪ L(s)`', 'L parenthèse ouvrante R ou S parenthèse fermante égale L de R union L de S.'],
    ['L((a|b)*) = {ε, a, b, aa, ab, …}', "L parenthèse ouvrante parenthèse ouvrante A ou B parenthèse fermante étoile parenthèse fermante égale l'ensemble epsilon, A, B, A A, A B, et ainsi de suite."],
    // a pipe of the shell is not a choice
    ['`ls|wc`', 'L S pipe W C.'],
  ]);
  const table = 'Voici la table :\n| Motif | Mots |\n|---|---|\n| `(a|b)*` | mots sur a, b |\n| $(a|b)^*$ | tous |\n| `a\\|b` | a ou b |\n| $a \\mid b$ | un seul |';
  assert.deepEqual(said(table).slice(-4), [
    'parenthèse ouvrante A ou B parenthèse fermante étoile, mots sur a, b.',
    'parenthèse ouvrante A ou B parenthèse fermante étoile: tous.', 'A ou B, a ou b.', 'A ou B: un seul.',
  ]);
});

test('tokens, BNF, attributes and actions', () => {
  check([
    ['<id, 1>', 'chevron ouvrant id virgule 1 chevron fermant.'],
    ['<expr> ::= <expr> + <terme> | <terme>', 'chevron ouvrant expr chevron fermant deux-points deux-points égal chevron ouvrant expr chevron fermant plus chevron ouvrant terme chevron fermant ou chevron ouvrant terme chevron fermant.'],
    ["R → + T { print('+') } R | ε", 'R donne plus T accolade ouvrante print parenthèse ouvrante entre apostrophes plus, parenthèse fermante accolade fermante R ou epsilon.'],
    ['E.val := E1.val + T.val', 'E point val deux-points égal E 1 point val plus T point val.'],
    ['{ E.val := E1.val + T.val }', 'accolade ouvrante E point val deux-points égal E 1 point val plus T point val accolade fermante.'],
    ['E.place := newtemp()', 'E point place deux-points égal newtemp parenthèses.'],
    ['x := 5 ; y := x + 1', 'x deux-points égal 5; y deux-points égal x plus 1.'],
    ['$\\{ x := 5 \\}$', 'accolade ouvrante X deux-points égal 5 accolade fermante.'],
    ['Les opérateurs <=, >= et <> sont lus en premier.', 'Les opérateurs inférieur égal, supérieur égal et inférieur supérieur sont lus en premier.'],
  ]);
  assert.equal(said('Voici la table :\n| Lexème | Unité |\n|---|---|\n| := | <AFF> |').pop(), 'deux-points égal: chevron ouvrant A F F chevron fermant.');
});

test('sets: what they hold, where they end, what they are told by', () => {
  check([
    [['Premier(E) = {(, id}', '$Premier(E) = \\{ (, id \\}$'], "Premier de E égale l'ensemble parenthèse ouvrante, id."],
    ['Suivant(T) = {+, $, )}', "Suivant de T égale l'ensemble plus, dollar, parenthèse fermante."],
    ['Premier(A) = {:=, ;, <=}', "Premier de A égale l'ensemble deux-points égal, point-virgule, inférieur égal."],
    ['`Σ = {a, b}`', "sigma égale l'ensemble A, B."],
    ['ε-fermeture({0, 3}) = {0, 1, 3}', "epsilon-fermeture de l'ensemble 0, 3, égale l'ensemble 0, 1, 3."],
    ['δ({0, 1}, a) = {2}', "delta de l'ensemble 0, 1, fin de l'ensemble, A, égale l'ensemble 2."],
    [['L = {a^n b^n | n ≥ 1}', 'L = {aⁿbⁿ | n ≥ 1}', '$L = \\{ a^n b^n \\mid n \\geq 1 \\}$'], "L égale l'ensemble des A puissance N, B puissance N tels que N est supérieur ou égal à 1."],
    ['{w | w contient aa}', "l'ensemble des W tels que W contient A A."],
    ['{wcw^R | w ∈ {a,b}*}', "l'ensemble des W C W puissance R tels que W appartient à l'ensemble A, B, fin de l'ensemble, étoile."],
    ['$\\{ x \\mid x = 2k \\}$', "l'ensemble des X tels que X égale 2 K."],
    ['$S = \\{ (1, 2), (3, 4) \\}$', "S égale l'ensemble le couple 1, 2, le couple 3, 4."],
    ['Premier(A) ∩ Suivant(A) = ∅, donc pas de conflit', "Premier de A inter Suivant de A égale l'ensemble vide, donc pas de conflit."],
  ]);
});

test('automata: the moves, typed or as a formula', () => {
  check([
    ['q0 -a-> q1 -b-> q2', 'Q 0, par A, vers Q 1, par B, vers Q 2.'],
    ["(q0, w) ⊢ (q1, w')", '(q0, w) passe à (q1, W prime).'],
    ["$(q_0, w) \\vdash (q_1, w')$", 'le couple Q indice 0, W, passe au couple Q indice 1, W prime.'],
  ]);
});

test('bars and the backslash: a length, a number of elements, a difference of two sets', () => {
  check([
    ['|w| = 3', 'la longueur de W égale 3.'],
    ['On note |w| la longueur de w.', 'On note la longueur de W la longueur de w.'],
    ['|x - 2| ≤ 1', 'la valeur absolue de X moins 2 est inférieur ou égal à 1.'],
    ['card(A) = |A|', "card(A) égale le nombre d'éléments de A."],
    ['A \\ B = {1, 2}', "A privé de B égale l'ensemble 1, 2."],
    [['$A \\backslash B$', '$A \\setminus B$'], 'A privé de B.'],
    ['$E \\backslash \\{1, 2\\}$', "E privé de l'ensemble 1, 2."],
    ['$\\backslash$', 'antislash.'],
  ]);
  assert.equal(one('|w| = 3', { course: 'ro' }), 'le module de W égale 3.');
  assert.equal(written('|w| = 3', { lang: 'en' }), 'vertical bar W vertical bar equals 3.');
});

test('the end marker: stacks, inputs and sets, with every bracket and comma', () => {
  check([
    ["Pile : $E'T, entrée : id$", 'Pile: dollar E prime T, entrée: id dollar.'],
    ['Les symboles ( et ) sont empilés, puis le symbole $.', 'Les symboles parenthèse ouvrante et parenthèse fermante sont empilés, puis le symbole dollar.'],
    ['La pile contient $(E et il reste )$.', 'La pile contient dollar parenthèse ouvrante E et il reste parenthèse fermante dollar.'],
    ['Pile : $(, entrée : id)$', 'Pile: dollar parenthèse ouvrante, entrée: id parenthèse fermante dollar.'],
    ['Entrée : , a ) $', 'Entrée: virgule A parenthèse fermante dollar.'],
    ['Le mot (a, a)$ est lu.', 'Le mot parenthèse ouvrante A virgule A parenthèse fermante dollar est lu.'],
    ['On lit (id)$ puis on accepte.', 'On lit parenthèse ouvrante id parenthèse fermante dollar puis on accepte.'],
    ['Le marqueur (noté $) termine le mot.', 'Le marqueur (noté dollar) termine le mot.'],
    ['Suivant(E) : a, ), $', 'Suivant de E: a, parenthèse fermante, dollar.'],
  ]);
  const trace = '| Pile | Entrée | Action |\n|---|---|---|\n| $ ( E | ) $ | décaler |\n| $( | id)$ | décaler |\n| $ T * ( | id ) * id $ | décaler |\n| $ | $ | accepter |';
  assert.deepEqual(said(trace).slice(1), [
    'Pile: dollar parenthèse ouvrante E; Entrée: parenthèse fermante dollar; Action: décaler.', 'Pile: dollar parenthèse ouvrante; Entrée: id parenthèse fermante dollar; Action: décaler.',
    'Pile: dollar T étoile parenthèse ouvrante; Entrée: id parenthèse fermante étoile id dollar; Action: décaler.', 'Pile: dollar; Entrée: dollar; Action: accepter.',
  ]);
  const list = '| Pile | Entrée | Action |\n|---|---|---|\n| $(L | ,(a,a))$ | décaler |\n| $ ( L , S | ) $ | L → L , S |';
  assert.deepEqual(said(list).slice(1), [
    'Pile: dollar parenthèse ouvrante L; Entrée: virgule parenthèse ouvrante A virgule A parenthèse fermante parenthèse fermante dollar; Action: décaler.',
    'Pile: dollar parenthèse ouvrante L virgule S; Entrée: parenthèse fermante dollar; Action: L donne L virgule S.',
  ]);
});

test('what only looks like a grammar stays as it is', () => {
  const same = ['La fermeture (voir plus bas) est calculée.', 'Les deux familles (LL, LR) sont vues.',
    'Le type List<String> reste.', 'Si a < b et c > d, on sort.', 'Le fichier scanner.lex est donné.', 'Le prix est de 5 $ par mois.'];
  for (const md of same) assert.doesNotMatch(one(md), /parenthèse|chevron|accolade|l'ensemble|dollar parenthèse|se dérive|étoile/, md);
  assert.equal(one('Lexèmes : x, y et z'), 'Lexèmes: x, y et z.');
  // braces around a list are written down: they are said
  assert.equal(one('Ranger les valeurs {0, 1, 2} dans la table.'), "Ranger les valeurs l'ensemble 0, 1, 2 dans la table.");
});

test('written as it is heard: a sign is never cut in two', () => {
  // "parenthèse / ouvrante", "se / dérive en", "point / d'interrogation"
  const CUT = /(?:parenthèse|crochet|accolade|chevron|deux-points|se|se dérive|point|barre|inférieur|supérieur|grand)$/;
  for (const md of ['S ⇒ (L) ⇒ (L, S) ⇒ (L, S, S) ⇒ (S, S, S) ⇒ (a, S, S) ⇒ (a, a, S) ⇒ (a, a, a)', '`[0-9]+(\\.[0-9]+)?((E|e)(\\+|-)?[0-9]+)?`',
    '<si> ::= if ( <cond> ) then <bloc> else <bloc>', '| Pile | Entrée |\n|---|---|\n| $ ( ( ( E | ) ) ) * ( id + id ) $ |']) {
    for (const piece of said(md, { dictation: true })) assert.doesNotMatch(piece.replace(/[.,;:]$/, ''), CUT, `${md} / ${piece}`);
  }
});

test('numbered rules, the rules of a set and the blocks of a partition are said one by one', () => {
  assert.equal(one("$(0)\\ S' \\to S$"), 'règle 0: S prime donne S.');
  assert.equal(one('$(1)\\ E \\to E + T,\\ (2)\\ E \\to T$', { lang: 'en' }), 'rule 1: E gives E plus T, rule 2: E gives T.');
  // a semicolon between two rules is a pause; one that a rule contains is a sign to write
  const items = "$I_0 = \\{S' \\to \\bullet S ; S \\to \\bullet c\\}$";
  assert.equal(one(items, { dictation: false }), "I indice 0 égale l'ensemble S prime donne point S; S donne point C.".replace(/\b([SI])\b/g, 'grand $1').replace('point C', 'point C'));
  assert.doesNotMatch(said(items, { dictation: true }).join(' '), /point-virgule/);
  assert.match(one('$L \\to L ; I \\mid I$'), /L donne L point-virgule I ou I\./);
  assert.equal(one('$\\Pi_0 = \\{A, B\\} \\mid \\{C\\}$').replace(/^.*?égale /, ''), "l'ensemble A, B, barre, l'ensemble C.");
  assert.equal(one('$\\Pi_0 = \\{A, B\\} \\mid \\{C\\}$', { lang: 'en' }).replace(/^.*?equals /, ''), 'the set A, B, bar, the set C.');
});

test('symbols set side by side between two powers are one word, never a product', () => {
  for (const md of ['$\\{1^n 0 1 0^m \\mid n, m \\geq 0\\}$', '$\\{a^n b c^m\\}$', '$\\{1^n\\,01\\,0^m\\}$']) assert.doesNotMatch(written(md), /fois|exposant/, md);
  assert.match(written('$\\{1^n 0 1 0^m \\mid n, m \\geq 0\\}$'), /1 puissance N, 0 1, 0 puissance M tels que/);
  // the dash of ε-f, alone in its \text{}
  assert.equal(written('$\\varepsilon\\text{-}f(\\{1, 2\\})$'), written('$\\varepsilon\\text{-}\\text{f}(\\{1, 2\\})$'));
  assert.match(written('$\\varepsilon\\text{-}f(\\{1, 2\\})$'), /^epsilon tiret F de/);
});

test('a regular expression that looks around: its two signs and its spaces are said', () => {
  const regex = (code, lang) => written(`\`${code}\``, { lang });
  assert.match(regex('(?<=\\$)\\d+'), /^parenthèse ouvrante point d'interrogation inférieur égal antislash dollar parenthèse fermante antislash D plus/);
  assert.match(regex('(?<!Non )Valide'), /point d'interrogation inférieur point d'exclamation majuscule Non espace parenthèse fermante majuscule Valide/);
  assert.match(regex('(?<!No )Entry', 'en'), /capital No space close/);
});
