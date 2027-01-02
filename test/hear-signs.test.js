// Signs heard without seeing them. A bracket, a star, a dollar or a minus is said by its name whether it is
// typed, in a piece of code, in quotes, in bold or in a formula; a dash or a bracket that is only
// punctuation stays silent. Quote marks are kept in the text and make no sound: they are left out here.
import { cellsOnly } from './frames.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/js/native-bridge.js';

const tidy = (text) => text.replace(/[«»“”"]/g, ' ').replace(/\s+/g, ' ').replace(/ (?=[.,])/g, '').trim()
  .replace(/^Lettres en majuscules\. |^Letters in capitals\. /, '');
const one = (md, { lang = 'fr', course = 'compilation', dictation = false } = {}) =>
  tidy(cellsOnly(SnapSpeech.speakPieces(md, lang, dictation, 'mixed', false, undefined, course).map((p) => p.text.trim())).join(' '));
/** Each case: what is written (one way, or several ways of writing the same thing), what is said. */
const check = (cases, o) => {
  for (const [md, want] of cases) for (const way of [].concat(md)) assert.equal(one(way, o), want, way);
};

test('a sign that stands alone is said by its name, however it is written', () => {
  check([
    [['On décale `(`.', 'On décale « ( ».', 'On décale "(".', 'On décale **(**.', 'On décale $($.', 'On décale (.'], 'On décale parenthèse ouvrante.'],
    [['Le symbole `*` est prioritaire.', 'Le symbole « * » est prioritaire.', 'Le symbole $*$ est prioritaire.'], 'Le symbole étoile est prioritaire.'],
    ['On lit ( puis id.', 'On lit parenthèse ouvrante puis id.'],
    ['On lit id puis ).', 'On lit id puis parenthèse fermante.'],
    ['On empile | et on avance.', 'On empile barre verticale et on avance.'],
    ['On lit `.` puis `?`.', "On lit point puis point d'interrogation."],
    ['On réduit sur `$`.', 'On réduit sur dollar.'],
    ['Colonne * : r2', 'Colonne étoile: r2.'],
    ['Colonne ( : s4', 'Colonne parenthèse ouvrante: s4.'],
    ['Colonne $ : acc', 'Colonne dollar: accepter.'],
  ]);
});

test('a sign that stands alone, in English', () => {
  check([
    [['We shift `(`.', 'We shift $($.'], 'We shift open paren.'],
    ['We shift (.', 'We shift open parenthesis.'],
    ['We read ( then id.', 'We read open parenthesis then id.'],
    ['Column * : r2', 'Column star: r2.'],
    ['The symbol `;` ends the statement.', 'The symbol semicolon ends the statement.'],
    ['We push | and move on.', 'We push vertical bar and move on.'],
    ['On $ we accept.', 'On dollar we accept.'],
  ], { lang: 'en' });
});

test('a list of terminals or of operators keeps every sign', () => {
  check([
    [['Terminaux : + * ( ) id', 'Terminaux : $+$ $*$ $($ $)$ id'], 'Terminaux: plus étoile parenthèse ouvrante parenthèse fermante id.'],
    ['Terminaux : +, *, (, ), id', 'Terminaux: plus, étoile, parenthèse ouvrante, parenthèse fermante, id.'],
    ['Opérateurs : +, -, *, /', 'Opérateurs: plus, moins, étoile, slash.'],
    ['Les opérateurs + et * sont associatifs à gauche.', 'Les opérateurs plus et étoile sont associatifs à gauche.'],
    ['Priorité : * puis +', 'Priorité: étoile puis plus.'],
    ['- Terminaux : { ( , ) , a , ; }', "Terminaux: l'ensemble parenthèse ouvrante, parenthèse fermante, A, point-virgule."],
    ['Suivant(E) = {$, )} et Suivant(T) = {+, $, )}.', "Suivant de E égale l'ensemble dollar, parenthèse fermante et Suivant de T égale l'ensemble plus, dollar, parenthèse fermante."],
    ['SUIVANT(F) contient +, *, ) et $', 'SUIVANT de F contient plus, étoile, parenthèse fermante et dollar.'],
  ]);
});

test('the end marker is never lost and never opens a formula', () => {
  check([
    ['La pile contient $ au début.', 'La pile contient dollar au début.'],
    ['On empile $ puis S.', 'On empile dollar puis S.'],
    ['Au départ, la pile vaut $ S.', 'Au départ, la pile vaut dollar S.'],
    ['Le mot se termine par $.', 'Le mot se termine par dollar.'],
    ["l'entrée est id + id $", "l'entrée est id plus id dollar."],
    ['quand la pile est $ et l’entrée est $, on accepte', 'quand la pile est dollar et l’entrée est dollar, on accepte.'],
    ['ligne 3, case $ : acc', 'ligne 3, case dollar: accepter.'],
    ['begin id := num end $', 'begin id deux-points égal num end dollar.'],
  ]);
});

test('stacks and inputs: the same words as a formula or in code', () => {
  check([
    [['La pile est $\\$ ( L , S$.', 'La pile est `$ ( L , S`.'], 'La pile est dollar parenthèse ouvrante L virgule S.'],
    [["L'entrée est $, a ) \\$$.", "L'entrée est `, a ) $`."], "L'entrée est virgule A parenthèse fermante dollar."],
    [['Il reste $* id \\$$.', 'Il reste `* id $`.', 'Il reste $* id \\$ $.'], 'Il reste étoile id dollar.'],
    [['Pile : $\\$ E + T$', 'Pile : `$ E + T`'], 'Pile: dollar E plus T.'],
    ['$\\$ T *$', 'dollar T étoile.'],
    ['$; id \\$$', 'point-virgule id dollar.'],
    ['$] \\$$', 'crochet fermant dollar.'],
    ['$) * id \\$$', 'parenthèse fermante étoile id dollar.'],
    ['Suivant = $+, ), \\$$', 'Suivant égale plus, parenthèse fermante, dollar.'],
    ['$t_1 = a * b$', 'T indice 1 égale A étoile B.'],
  ]);
});

test('one name for the slash', () => {
  check([
    [['$F \\to F / P$', 'F → F / P', '`F → F / P`'], 'F donne F slash P.'],
    [['`/`', '$/$'], 'slash.'],
    ['On lit / puis id.', 'On lit slash puis id.'],
    ['$id / id \\$$', 'id slash id dollar.'],
  ]);
});

test('the brackets of a formula say what they hold', () => {
  check([
    ['$(a|b)^*abb$', 'parenthèse ouvrante A ou B parenthèse fermante étoile A B B.'],
    ['$F \\to ( E )$', 'F donne parenthèse ouvrante E parenthèse fermante.'],
    ['$\\delta(q_0, a) = q_1$', 'delta de Q indice 0 et A, égale Q indice 1.'],
    ['$S \\to ( S ) S \\mid \\varepsilon$', 'S donne parenthèse ouvrante S parenthèse fermante S ou epsilon.'],
    ['$\\{ a^n b^n \\mid n \\ge 1 \\}$', "l'ensemble des A puissance N, B puissance N tels que N est supérieur ou égal à 1."],
    ['$|w| = 2n$', 'la longueur de W égale 2 N.'],
    ['$(q_0, ab, Z)$', 'le triplet Q indice 0, A B, Z.'],
  ]);
});

test('an item keeps its dot, typed or not', () => {
  check([
    [['On ajoute T → . T * F et F → . ( E ).', 'On ajoute T → • T * F et F → • ( E ).', 'On ajoute `T → . T * F` et `F → . ( E )`.'], 'On ajoute T donne point T étoile F et F donne point parenthèse ouvrante E parenthèse fermante.'],
    ["L'item F → ( E ) . est complet.", "L'item F donne parenthèse ouvrante E parenthèse fermante point est complet."],
    ["On obtient S' → S . On accepte le mot.", 'On obtient S prime donne S point On accepte le mot.'],
    ['A → α . On réduit par A → α.', 'A donne alpha point On réduit par A donne alpha.'],
    ['S → a S b. La grammaire est ambiguë.', 'grand S donne A grand S B. La grammaire est ambiguë.'],
    ['T → id. Elle est réduite.', 'T donne id. Elle est réduite.'],
  ]);
});

test('ordinary brackets, stars and quotes stay ordinary', () => {
  check([
    ['(voir la case 3 )', '(voir la case 3).'],
    ['"a" ("b")', 'a ( b ).'],
    ['$x$ ($y$)', 'X (Y).'],
    ['**a** (**b**)', 'a (b).'],
    ["C'est l'*axiome* et l’**état** d'`entrée`.", "C'est l'axiome et l’état d'Entrée."],
    ["l'<b>analyse</b> d'$x$", "l' analyse d' X."],
    ['val = 3 * 4', 'val égale 3 fois 4.'],
    ['a ) La grammaire est ambiguë.', 'a) La grammaire est ambiguë.'],
    ['1 ) On calcule les premiers.', '1) On calcule les premiers.'],
    ["Le symbole initial (l'axiome) est S.", "Le symbole initial (l'axiome) est S."],
    ['3x₁ + 2x₂', '3 X indice 1 plus 2 X indice 2.'],
  ]);
});

test('words in italics or in bold lose their stars, an expression keeps its own', () => {
  check([
    ["Un *item LR complet* et l'*item LR complet*.", "Un item LR complet et l'item LR complet."],
    ["On fait l'*analyse syntaxique* du mot.", "On fait l'analyse syntaxique du mot."],
    ["T'*id et E'*", 'T prime étoile id et E prime étoile.'],
    ['**Expression régulière : (a|b)*abb**', 'Expression régulière: parenthèse ouvrante A ou B parenthèse fermante étoile A B B.'],
    ['Le *langage* L contient le mot vide.', 'Le langage L contient le mot vide.'],
    ["une <b>analyse</b> d'arbre", "une analyse d'arbre."],
  ]);
});

test('a set typed in a sentence keeps its braces and its star', () => {
  check([
    ['{a, b}* et {0, 1}*', "l'ensemble A, B, fin de l'ensemble, étoile et l'ensemble 0, 1, fin de l'ensemble, étoile."],
    ['**L ⊂ {a, b}***', "L est inclus dans l'ensemble A, B, fin de l'ensemble, étoile."],
    ['un *mot* de {a, b}*', "un mot de l'ensemble A, B, fin de l'ensemble, étoile."],
    ['Les états {q0, q1} et {q2} sont fusionnés.', "Les états l'ensemble Q 0, Q 1 et l'ensemble Q 2 sont fusionnés."],
    ['E → T { + T }', 'E donne T accolade ouvrante plus T accolade fermante.'],
    ['L → id { , id }', 'L donne id accolade ouvrante virgule id accolade fermante.'],
  ]);
});

test('the sets of a graph typed in a sentence', () => {
  check([
    ['La coupe {s, A, B} a pour capacité 7.', "La coupe l'ensemble S, A, B a pour capacité 7."],
    ['Les arcs {(s, A), (A, B)} sont saturés.', "Les arcs l'ensemble le couple S, A, le couple A, B sont saturés."],
    ['Les arêtes {AB, BC} sont retenues.', "Les arêtes l'ensemble A B, B C sont retenues."],
    ['La base est {x1, x3, e2}.', "La base est l'ensemble X 1, X 3, E 2."],
  ], { course: 'ro' });
});

test('the names of arcs and of paths are spelled, in a sentence and in a table', () => {
  check([
    ['Les arcs sA, AB et Bt sont saturés.', 'Les arcs S A, A B et B T sont saturés.'],
    ['Le chemin sABt transporte 4.', 'Le chemin S A B T transporte 4.'],
    ['Le chemin s-A-B-t transporte 4.', 'Le chemin s, A, B, t transporte 4.'],
    ['Les chemins sont ABD et ACD.', 'Les chemins sont A B D et A C D.'],
    ['Le chemin critique est ABDF, de durée 14.', 'Le chemin critique est A B D F, de durée 14.'],
    ['Le chemin critique du PERT est ABE.', 'Le chemin critique du PERT est A B E.'],
    ['CHEMIN LE PLUS COURT', 'CHEMIN LE PLUS COURT.'],
    ['Le chemin suit la chaîne A, B.', 'Le chemin suit la chaîne A, B.'],
    ['La coupe s-t est minimale.', 'La coupe s-t est minimale.'],
    ['| Chemin | Longueur |\n|---|---|\n| ABE | 7 |\n| ACDE | 9 |', 'Tableau de 2 colonnes: Chemin; Longueur. Chemin A B E: 7. Chemin A C D E: 9.'],
    ['| Arc | Capacité | Flot |\n|---|---|---|\n| sA | 5 | 5 |\n| AB | 3 | 2 |\n| Bt | 6 | 2 |', 'Tableau de 3 colonnes: Arc; Capacité; Flot. Arc S A: 5; 5. Arc A B: 3; 2. Arc B T: 6; 2.'],
    ['| Chemin | Critique |\n|---|---|\n| ABE | OUI |\n| ACE | NON |', 'Tableau de 2 colonnes: Chemin; Critique. Chemin A B E: OUI. Chemin A C E: NON.'],
  ], { course: 'ro' });
});

test('programs: a sign in a formula or in quotes is a sign, an operation stays one', () => {
  check([
    ['$p->next$', 'P flèche next.'],
    [['On écrit $*$.', 'On écrit `*`.'], 'On écrit étoile.'],
    [['Le caractère `;` finit la ligne.', 'Le caractère « ; » finit la ligne.'], 'Le caractère point-virgule finit la ligne.'],
    ['`p->next = NULL;`', 'P flèche next égal null point-virgule.'],
    ['a * b', 'a fois b.'],
    ['$a * b$', 'A fois B.'],
    ['gcc -o prog prog.c', 'gcc -o prog prog point C.'],
  ], { course: 'c' });
});

test('a typed minus is said, a dash that only separates is not (compilers)', () => {
  check([
    [['E → E - T', '$E \\to E - T$'], 'E donne E moins T.'],
    ['E → - E', 'E donne moins E.'],
    ['On lit - puis id.', 'On lit moins puis id.'],
    ['x - y', 'x moins y.'],
    ['1 - 2 = -1', '1 moins 2 égale moins 1.'],
    ['Partie 1 - Analyse lexicale', 'Partie 1 - Analyse lexicale.'],
    ['- Premier point', 'Premier point.'],
    ['Lundi - vendredi', 'Lundi - vendredi.'],
    ['sous-ensemble', 'sous-ensemble.'],
    ['[0-9]+', 'crochet ouvrant 0 tiret 9 crochet fermant plus.'],
    ['[a-z]+ = mot', 'crochet ouvrant A tiret Z crochet fermant plus égale mot.'],
  ]);
});

test('a typed minus is said, a dash that only separates is not (operations research)', () => {
  check([
    ['Z = 3x - 2y', 'Z égale 3 X moins 2 Y.'],
    [['-x + y ≤ 4', '−x + y ≤ 4'], 'moins x plus y est inférieur ou égal à 4.'],
    ['- -x1 + x2 ≤ 2', 'moins x1 plus x2 est inférieur ou égal à 2.'],
    ['Contrainte 1 : -x1 + x2 ≤ 2', 'Contrainte 1: moins x1 plus x2 est inférieur ou égal à 2.'],
    ['Min Z = -x + 3y', 'Min Z égale moins x plus 3y.'],
    ['x1 - x2 ≥ -3', 'x1 moins x2 est supérieur ou égal à moins 3.'],
    ['Étape 1 - Mise sous forme standard', 'Étape 1 - Mise sous forme standard.'],
    ['Étape 2 - x₁ = 4', 'Étape 2 — X indice 1 égale 4.'],
    ['Itération 1 - Z = 12', 'Itération 1 — Z égale 12.'],
    ['Tâche A - durée = 3', 'Tâche A - durée égale 3.'],
  ], { course: 'ro' });
});

test('a subtraction written with words', () => {
  check([
    ['Étendue = max - min = 12 - 3 = 9', 'Étendue égale max moins min égale 12 moins 3 égale 9.'],
    ['Marge totale = date au plus tard - date au plus tôt', 'Marge totale égale date au plus tard moins date au plus tôt.'],
    ['Bénéfice = recette - coût', 'Bénéfice égale recette moins coût.'],
    ['Capacité résiduelle = capacité - flot = 8 - 5 = 3', 'Capacité résiduelle égale capacité moins flot égale 8 moins 5 égale 3.'],
    ['Marge (LS - ES)', 'Marge (LS moins ES).'],
    ['marge = LS - ES = 3', 'marge égale LS moins ES égale 3.'],
    ['Total = somme des coûts - voir tableau', 'Total égale somme des coûts - voir tableau.'],
  ], { course: 'ro' });
});

test('paths, edges and arcs of a graph', () => {
  check([
    [['Chemin critique : A - C - F = 12 jours', 'Chemin critique : A-C-F = 12 jours'], 'Chemin critique: A, C, F égale 12 jours.'],
    ['Chemin critique : 1-2-4-6', 'Chemin critique: 1, 2, 4, 6.'],
    ['Chemin 1-3-5 = 4 + 3 = 7', 'Chemin 1, 3, 5 égale 4 plus 3 égale 7.'],
    ['Les chemins sont 1-2-4 et 1-3-4 : longueurs 5 et 7', 'Les chemins sont 1, 2, 4 et 1, 3, 4: longueurs 5 et 7.'],
    ['Arête A - B = 3', 'Arête A B égale 3.'],
    ["L'arc 1-2 a un coût de 5", "L'arc 1 tiret 2 a un coût de 5."],
    ['Les arcs 1-2, 2-3 et 3-4', 'Les arcs 1 tiret 2, 2 tiret 3 et 3 tiret 4.'],
    ["Coût de l'arc : 5 - 3 = 2", "Coût de l'arc: 5 moins 3 égale 2."],
    ['Exercice 1-2 du TD', 'Exercice 1 à 2 du TD.'],
    ['1 - 2 - 5 - 6 = 14', '1 moins 2 moins 5 moins 6 égale 14.'],
    ['| Arc | Coût |\n|---|---|\n| 1-2 | 5 |\n| 2-3 | 4 |', 'Tableau de 2 colonnes: Arc; Coût. 1 tiret 2, 5. 2 tiret 3, 4.'],
    ['| Arc | 1-2 | 2-3 |\n|---|---|---|\n| Flot | 5 | 4 |', 'Tableau de 3 colonnes: Arc; 1 tiret 2; 2 tiret 3. Flot, 5, 4.'],
  ], { course: 'ro' });
});

test('probability: a typed minus, the label of a question, a class', () => {
  check([
    [['P(A) = 1 - 0,6 = 0,4', 'P(A) = 1 – 0,6 = 0,4'], 'P de A égale 1 moins 0,6 égale 0,4.'],
    [['1 - P(A) = 0,4', '1 – P(A) = 0,4'], '1 moins P de A égale 0,4.'],
    ['Δ = b² - 4ac', 'delta égale B au carré moins 4ac.'],
    ['f(-x) = f(x)', 'F de moins X égale F de X.'],
    ['Écart interquartile = Q3 - Q1', 'Écart interquartile égale Q3 moins Q1.'],
    [['Question 1 - P(A) = 0,2', 'Question 1 — P(A) = 0,2', '**Question 1** - P(A) = 0,2'], 'Question 1 — P de A égale 0,2.'],
    ['Exercice 2 - 3 points', 'Exercice 2 — 3 points.'],
    [['[10 - 20[', '[10-20[', '[10 ; 20[', '$[10 - 20[$', '$[10 ; 20[$'], "l'intervalle de 10, inclus, à 20, exclu."],
    ['[0 - 5] minutes', "l'intervalle fermé de 0 à 5 minutes."],
    ['10-20 ans', '10 à 20 ans.'],
    ['La classe 10-20 a 5 élèves', 'La classe 10 à 20 a 5 élèves.'],
    ['| Classe | Effectif |\n|---|---|\n| 10 - 20 | 5 |\n| [20 - 30[ | 4 |', "Tableau de 2 colonnes: Classe; Effectif. 10 à 20, 5. l'intervalle de 20, inclus, à 30, exclu, 4."],
  ], { course: 'proba' });
});

test('a name with a mark typed without $ keeps its mark (compilers)', () => {
  check([
    [["Les règles de E'.", "Les règles de $E'$."], 'Les règles de E prime.'],
    ["E', T' et S' sont nouveaux.", 'E prime, T prime et S prime sont nouveaux.'],
    ['L’état A’ est final.', 'L’état A prime est final.'],
    ["Suivant(E') = {$, )}", "Suivant de E prime égale l'ensemble dollar, parenthèse fermante."],
    [["E = E' + T'", "$E = E' + T'$"], 'E égale E prime plus T prime.'],
    ["Le caractère 'a' puis 'E'.", "Le caractère 'a' puis 'E'."],
    ["Le jeton 'x' = a", "Le jeton 'x' égale a."],
    ["Aujourd'hui, l'arbre est vide.", "Aujourd'hui, l'arbre est vide."],
    ["d' autres états", "d' autres états."],
    ["Les non-terminaux : E - E' - T - T'", 'Les non-terminaux: E - E prime - T - T prime.'],
    ["| Non-terminal | Premier |\n|---|---|\n| E' | +, ε |\n| T' | *, ε |", 'Tableau de 2 colonnes: Non-terminal; Premier. E prime: Premier: plus, epsilon. T prime: Premier: étoile, epsilon.'],
  ]);
});

test('a name with a mark or a small sign typed without $ (operations research)', () => {
  check([
    [["x = x' - x''", "$x = x' - x''$"], 'X égale X prime moins X seconde.'],
    [["x₁ = x₁' - x₁''", "x1 = x1' - x1''", "$x_1 = x_1' - x_1''$"], 'X indice 1 égale X prime indice 1 moins X seconde indice 1.'],
    [['x₁ = x₁⁺ - x₁⁻', '$x_1 = x_1^+ - x_1^-$'], 'X indice 1 égale X indice 1 plus, moins X indice 1 moins.'],
    [["Max Z' = 2x₁ + 3x₂' - 3x₂''", "Max Z' = 2x1 + 3x2' - 3x2''"], 'Max Z prime égale 2 X indice 1 plus 3 X prime indice 2 moins 3 X seconde indice 2.'],
    ["Les variables x' et x'' sont positives.", 'Les variables X prime et X seconde sont positives.'],
    ['x⁺ et x⁻ sont positifs.', 'X plus et X moins sont positifs.'],
    [["c'₁ = c₁ - z₁", "$c'_1 = c_1 - z_1$"], 'C prime indice 1 égale C indice 1 moins Z indice 1.'],
    ["Le chemin A - B' - C", 'Le chemin A - B prime - C.'],
    ["x₁ = l'âge du client", "X indice 1 égale l'âge du client."],
    ["x_1 = l'amplitude", "X indice 1 égale l'amplitude."],
    ["Z' - Z = 3", 'Z prime moins Z égale 3.'],
  ], { course: 'ro' });
});

test('networks: ranges of bits, of ports and of addresses, and a real subtraction', () => {
  check([
    ['Les bits 0-15 : port source', 'Les bits 0 à 15: port source.'],
    ['Les ports 20-21 servent à FTP', 'Les ports 20 à 21 servent à FTP.'],
    ['| Bits | Champ |\n|---|---|\n| 0-15 | port source |', 'Tableau de 2 colonnes: Bits; Champ. 0 à 15, port source.'],
    ['10.0.0.1 - 10.0.0.254 = 254 hôtes', '10 point 0 point 0 point 1 à 10 point 0 point 0 point 254 égale 254 hôtes.'],
    ['2^(32-24) - 2 = 254', '2 puissance 32 moins 24, moins 2 égale 254.'],
    ['192.168.1.0/24', '192 point 168 point 1 point 0 slash 24.'],
  ], { course: 'reseau' });
});

test('the tables of an analyser: every column is named, however its sign is written', () => {
  const rows = '|---|---|---|---|---|---|---|---|---|---|\n| 0 | d5 |  |  | d4 |  |  | 1 | 2 | 3 |\n| 1 |  | d6 |  |  |  | acc |  |  |  |\n| 2 |  | r2 | d7 |  | r2 | r2 |  |  |  |';
  for (const head of [
    '| État | id | + | * | ( | ) | $ | E | T | F |',
    '| État | id | + | \\* | ( | ) | \\$ | E | T | F |',
    '| État | $id$ | $+$ | $*$ | $($ | $)$ | $\\$$ | $E$ | $T$ | $F$ |',
    '| État | $\\text{id}$ | $+$ | $\\ast$ | $\\text{(}$ | $\\text{)}$ | $\\text{\\$}$ | $E$ | $T$ | $F$ |',
    '| État | `id` | `+` | `*` | `(` | `)` | `$` | E | T | F |',
    '| **État** | **id** | **+** | ***** | **(** | **)** | **$** | **E** | **T** | **F** |',
  ]) assert.equal(one(`${head}\n${rows}`), 'Tableau de 10 colonnes: État; id; plus; étoile; parenthèse ouvrante; parenthèse fermante; dollar; E; T; F. État 0: colonne id: d5; colonne parenthèse ouvrante: d4; colonne E: 1; colonne T: 2; colonne F: 3. État 1: colonne plus: d6; colonne dollar: accepter. État 2: colonne plus: r2; colonne étoile: d7; colonne parenthèse fermante: r2; colonne dollar: r2.', head);
  assert.equal(one("|  | id | + | * | ( | ) | $ |\n|---|---|---|---|---|---|---|\n| E | E → T E' |  |  | E → T E' |  |  |\n| E' |  | E' → + T E' |  |  | E' → ε | E' → ε |"),
    'Tableau de 7 colonnes: vide; id; plus; étoile; parenthèse ouvrante; parenthèse fermante; dollar. E: colonne id: E donne T E prime; colonne parenthèse ouvrante: E donne T E prime. E prime: colonne plus: E prime donne plus T E prime; colonne parenthèse fermante: E prime donne epsilon; colonne dollar: E prime donne epsilon.');
});

test('an answer that arrives a few letters at a time is read like the whole one', () => {
  const texts = [
    ['compilation', "On lit `.` puis `?`. La pile est $\\$ ( L , S$ et l'entrée $, a ) \\$$. On réduit."],
    ['compilation', 'Suivant(E) = {$, )} et Suivant(T) = {+, $, )}. La grammaire est LL(1).'],
    ['compilation', 'On lit ( puis id. On empile | et on avance. Fin.'],
    ['compilation', 'Terminaux : + * ( ) id . Non-terminaux : E, T, F.'],
    ['c', 'On écrit `?` et `:` puis `.`. La valeur est 3. Le symbole `;` finit la ligne.'],
    ['ro', 'Z = 3x₁ + 2x₂. On a x₁ − 2x₂ ≤ 4. Le chemin 1-2-4 dure 5 - 3 = 2.'],
    ['proba', 'Question 1 - x = 0,5. La classe [10 - 20[ a 5 élèves. La classe 20-30 a 1 - 0,6 = 0,4.'],
  ];
  for (const [course, text] of texts) for (const step of [1, 6]) for (const dictation of [false, true]) {
    const stream = SnapSpeech.createStream('fr', 'fr', dictation, 'mixed', false, undefined, course);
    const pieces = [];
    for (let i = 0; i < text.length; i += step) pieces.push(...(stream.push(text.slice(i, i + step)) || []));
    pieces.push(...(stream.finish() || []));
    assert.equal(tidy(pieces.map((p) => p.text).join(' ')), one(text, { course, dictation }), `${step}: ${text}`);
  }
});

test('a rare sign is said, typed or in a formula, and never skipped', () => {
  check([
    [['$K ⊄ L$', '$K \\not\\subset L$'], "grand K n'est pas inclus dans grand L."],
    [['$K ⊆ L$', '$K \\subseteq L$'], 'grand K est inclus ou égal à grand L.'],
    [['$K ⊊ L$', '$K \\subsetneq L$'], 'grand K est strictement inclus dans grand L.'],
    [['$K ⊇ L$', '$K \\supseteq L$'], 'grand K contient ou égale grand L.'],
    [['$K ⇏ L$', '$K \\not\\Rightarrow L$'], "grand K n'implique pas grand L."],
    [['$K^\\complement$', '$∁K$', '$K^c$'], 'le complémentaire de grand K.'],
    [['$K ≺ L$', '$K \\prec L$'], 'grand K précède grand L.'],
    ['$7 ∤ 30$', '7 ne divise pas 30.'],
    ['$25\\,℃$', '25 degrés Celsius.'],
    ['$30\\,€$', '30 €.'],
    ['$K ⍟ L$', "grand K, un signe rare, regardez l'écran, grand L."],
  ], { course: 'proba', dictation: true });
  check([['On a K ⊄ L et 3 ≢ 4.', "On a K n'est pas inclus dans L et 3 n'est pas équivalent à 4."], ['⌈x⌉ = 3', 'la partie entière supérieure de x égale 3.']], { course: 'proba' });
  check([['$K \\subseteq L$', 'capital K is a subset of or equal to capital L.'], ['$K ⊄ L$', 'capital K is not a subset of capital L.'], ['$K ⊋ L$', 'capital K strictly contains capital L.']], { course: 'proba', lang: 'en', dictation: true });
});

test('points typed without dollars, a member of a set, powers of ten, bars inside bars', async () => {
  await import('../src/js/native-bridge.js');
  const said = (t, course = '') => globalThis.SnapSpeech.speakPieces(t, 'fr', true, 'mixed', false, '', course).map((p) => p.text).join(' ');
  assert.equal(said('A(4,3) est le point (4,3).', 'ro'), 'grand A de coordonnées 4, 3 est le point (4, 3).');
  assert.equal(said('Sommets : (0,0), (4,0) et (2,6)', 'ro'), 'Sommets: (0, 0), (4, 0) et (2, 6).');
  assert.equal(said('$(1,2) \\in \\Omega$', 'proba'), 'le couple 1, 2, appartient à oméga majuscule.');
  // decimals stay decimals, and C(5,2) counts something
  assert.equal(said('Une moyenne de (3,5)', 'proba'), 'Une moyenne de (3,5).');
  assert.equal(said('E(0,5) et F(1,96)', 'proba'), 'grand E de 0,5 et grand F de 1,96.');
  assert.equal(said('C(5,2) = 10'), 'C(5,2) égale 10.');
  assert.match(said('La solution vaut environ 0,35 (0,3517).'), /\(0 virgule 3 5 1 7\)/);
  assert.equal(said('Solution : le prix (12,50) est correct.'), 'Solution: le prix (12,50) est correct.');
  assert.equal(said('La solution (0,5) mol/L'), 'La solution (0,5) mol/L.');
  assert.equal(said('Sommets : A (0,5), B (4,3)', 'ro'), 'Sommets: grand A (0, 5), grand B (4, 3).');
  assert.equal(said('Solution : (x, y) = (4,3)', 'ro'), 'Solution: (x, y) égale (4, 3).');
  assert.equal(said('$T(0,5) = 20$'), 'grand T de 0,5 égale 20.');
  assert.equal(said('$(3, 2,5)$'), 'le couple 3, 2,5.');
  assert.match(said('$y = (-0,75)$'), /moins 0,75/);
  assert.equal(said('$0.10^2 = 0.01$'), '0,10 au carré égale 0,01.');
  assert.equal(said('$5 \\times 2.10^3$'), '5 fois 2 fois 10 au cube.');
  // a small letter under a capital, and where a long bar ends
  assert.equal(said('$M_e = X_i$', 'proba'), 'grand M indice petit E égale grand X indice I.');
  assert.equal(globalThis.SnapSpeech.speakPieces('$\\overline{A + B}$', 'fr', true, 'mixed', true, '', 'architecture')[0].text, 'barre sur grand A ou (signe plus) grand B, fin de la barre.');
  assert.equal(said('$1,5.10^{3}$'), '1,5 fois 10 au cube.');
  assert.equal(said('$| |x| - |y| |$'), 'la valeur absolue de la valeur absolue de X, moins la valeur absolue de Y, fin de la valeur absolue.');
  assert.match(said('$P(A | |X| > 2)$', 'proba'), /P de A sachant la valeur absolue de X supérieur à 2\.$/);
  assert.match(said('$\\#\\Omega = 36$', 'proba'), /cardinal .*oméga majuscule égale 36\.$/);
});

test('hexadecimal digits keep their capitals, money stays money, a block in a list loses the indentation of the list', async () => {
  await import('../src/js/native-bridge.js');
  const said = (t, course = '') => globalThis.SnapSpeech.speakPieces(t, 'fr', true, 'mixed', false, '', course).map((p) => p.text).join(' ');
  assert.equal(said('`0x3F`, `0xaB`, `0xff`', 'c'), '0 X puis 3 majuscule F, 0 X puis A majuscule B, 0 X F F.');
  assert.equal(said('On gagne 1500 $, atteint pour $x = 3$.', 'ro'), 'On gagne mille 500 $, atteint pour X égale 3.');
  assert.equal(said('Il coûte 5 $ ou 6 $.', 'ro'), 'Il coûte 5 $ ou 6 $.');
  assert.doesNotMatch(said('- a\n  ```c\n  int x = 1;\n  ```\n- b', 'c'), /indentation/);
  assert.match(said('- a\n  ```c\n  if (x) {\n    y = 1;\n  }\n  ```\n- b', 'c'), /indentation de 2 espaces/);
});
