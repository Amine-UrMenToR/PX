import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COURSES, SEMESTERS, courseById, courseList } from '../src/js/courses.js';
import { buildPrompt, buildCheck } from '../src/js/prompt.js';
import { toSpeakable, isGrammarTopic, spokenParts, tableReader } from '../src/js/speechmath.js';

test('14 courses, 7 in each semester, each with its own name, icon and rules', () => {
  assert.equal(COURSES.length, 14);
  for (const s of SEMESTERS) assert.equal(COURSES.filter((c) => c.semester === s).length, 7, s);
  // the ids are kept in the settings of installed apps: they never change
  assert.deepEqual(COURSES.map((c) => c.id), ['architecture', 'c', 'web', 'proba', 'systeme', 'uml', 'langue',
    'compilation', 'excel', 'java', 'anglais', 'ro', 'reseau', 'gl']);
  assert.equal(new Set(COURSES.map((c) => c.icon)).size, 14);
  for (const uiLang of ['fr', 'en']) {
    const list = courseList(uiLang);
    assert.equal(new Set(list.map((c) => c.name)).size, 14, 'two courses with one name');
    for (const c of list) assert.ok(c.id && c.semester && c.icon && c.name, JSON.stringify(c));
  }
  for (const c of COURSES) {
    assert.ok(c.rules.length, c.id);
    const maths = c.rules.join('').replace(/`[^`]*`/g, '').replace('Put $ where', '');
    assert.equal((maths.match(/\$/g) || []).length % 2, 0, `${c.id}: a $ without its pair`);
  }
  assert.equal(courseById(''), null);
  assert.equal(courseById('unknown'), null);
});

test('a chosen course sends its own rules, and only the general rules it needs', () => {
  const of = (course, mode = 'auto') => buildPrompt({ mode, lang: 'fr', uiLang: 'fr', course });
  const general = of('');
  for (const c of COURSES) {
    const { system } = of(c.id);
    assert.ok(system.includes(`The photo comes from the course "${c.fr}"`), c.id);
    for (const r of c.rules) assert.ok(system.includes(r), c.id);
    assert.ok(system.length < general.system.length, `${c.id}: longer than the rules for every subject`);
    assert.match(system, /Write only what makes the answer correct and complete/);
  }
  assert.match(of('proba').system, /Variance with/);
  assert.doesNotMatch(of('proba').system, /Java: one public class|DOCTYPE|chmod/);
  assert.match(of('java').system, /Java: one public class/);
  assert.doesNotMatch(of('java').system, /- C: every #include|Karnaugh/);
  assert.match(of('gl').system, /A UML diagram to draw is written in PlantUML[\s\S]*Java: one public class/);
  assert.equal(of('unknown').system, general.system, 'a course that no longer exists means any subject');
  // transcribing or describing: the sheet as it is, whatever the course
  for (const mode of ['read', 'describe']) assert.equal(of('proba', mode).system, of('', mode).system);
});

test('a course decides the language, the words and whether calculations are run', () => {
  const of = (course, extra = {}) => buildPrompt({ lang: 'fr', uiLang: 'fr', course, ...extra });
  assert.equal(of('anglais').lang, 'en');
  assert.match(of('anglais').system, /Write your answer in English\./);
  assert.equal(of('langue', { lang: 'en' }).lang, 'fr');
  assert.equal(of('web').lang, 'fr');
  assert.equal(of('web', { lang: 'auto' }).lang, 'auto');
  assert.equal(of('anglais', { mode: 'read' }).lang, 'auto');
  // a French answer keeps the subject's technical terms in English, in every course but French
  for (const c of COURSES.filter((x) => x.id !== 'langue' && x.id !== 'anglais')) {
    assert.match(of(c.id).system, /keep in English the technical and scientific terms/, c.id);
  }
  assert.match(of('langue').system, /Use the technical words of the sheet as they are/);
  assert.doesNotMatch(of('langue').system, /keep in English the technical/);
  const computing = COURSES.filter((c) => of(c.id).compute).map((c) => c.id);
  assert.deepEqual(computing, ['architecture', 'proba', 'compilation', 'excel', 'ro', 'reseau']);
  for (const c of COURSES) assert.equal(/Python tool/.test(of(c.id).system), computing.includes(c.id), c.id);
  assert.equal(of('').compute, true, 'any subject: there may be calculations');
  assert.equal(of('proba', { mode: 'read' }).compute, false);
});

test('direct by default, explanations only when they are asked for', () => {
  for (const mode of ['auto', 'solve']) {
    const { system, user } = buildPrompt({ mode, lang: 'fr', course: 'proba' });
    assert.match(system, /Never write what you are going to do or how to do it/);
    assert.match(system, /directly the steps\. A result is written once/);
    assert.match(user, /no sentence that says what to do or explains the method\.$/, 'and again at the very end');
    assert.doesNotMatch(system, /patient teacher/);
  }
  const explain = buildPrompt({ mode: 'explain', lang: 'fr', course: 'proba' });
  assert.match(explain.system, /Explain as a patient teacher/);
  assert.doesNotMatch(explain.system + explain.user, /Never write what you are going to do|no sentence that says what to do/);
  for (const mode of ['auto', 'solve', 'explain']) assert.match(buildPrompt({ mode }).system, /check each result another way/);
  for (const mode of ['read', 'describe']) assert.doesNotMatch(buildPrompt({ mode }).system, /check each result another way/);
});

test('grammars of a compilers course: letters one by one, the arrow gives, the end marker', () => {
  const md = 'La grammaire :\n$S \\to aSb \\mid \\varepsilon$';
  assert.ok(isGrammarTopic(md));
  assert.equal(toSpeakable(md, 'fr'), 'La grammaire: grand S donne A grand S B ou epsilon.');
  assert.equal(toSpeakable(md, 'en'), 'La grammaire: capital S gives A capital S B or epsilon.');
  assert.equal(toSpeakable('$S \\Rightarrow aSb$', 'fr', { grammar: true }), 'S se dérive en A S B.');
  assert.ok(!isGrammarTopic('$x \\to 0$ et $f(x) \\to 1$'));
});

test('a compilers answer: items, closures, cells, attributes, stacks and tables are said as they are meant', () => {
  const say = (s, o) => toSpeakable(s, 'fr', { grammar: true, ...o });
  assert.equal(say("$I_0 = \\{S' \\to \\bullet S,\\ S \\to \\bullet a S b\\}$"), "I indice 0 égale l'ensemble S prime donne point S; S donne point A S B.");
  assert.equal(say('$A = \\varepsilon\\text{-f}(\\{0\\}) = \\{0, 1\\}$'), "A égale epsilon-fermeture de l'ensemble 0, égale l'ensemble 0, 1.");
  assert.equal(say('$\\varepsilon\\text{-f}(\\text{trans}(E, c))$'), 'epsilon-fermeture de trans de E et C.');
  assert.equal(say('$M[S, a]$'), 'M de S et A.');
  assert.equal(say('$M[S, a]$', { dictation: true }), 'grand M crochet ouvrant grand S, A crochet fermant.');
  assert.equal(say('$E.\\text{val} = E_1.\\text{val} + T.\\text{val}$'), 'E point val égale E indice 1 point val plus T point val.');
  assert.equal(say("`$ E' T' id`"), 'dollar E prime T prime id.');
  assert.equal(say("`S' → a•S b`"), 'S prime donne A point S B.');
  assert.equal(say('`acc`'), 'accepter.');
  assert.doesNotMatch(say('`$ gcc lex.yy.c`'), /dollar/, 'a command keeps its silent prompt');
  assert.equal(say('$E \\to (E) \\mid a$', { dictation: true, shapes: true }),
    'grand E donne (une flèche vers la droite) parenthèse ouvrante grand E parenthèse fermante ou (une barre verticale) A.');
  const row = tableReader();
  row('| AFN | AFD | a |', 'fr', { grammar: true }); row('|---|---|---|', 'fr', { grammar: true });
  assert.match(row('| → {0, 1} | A | B |', 'fr', { grammar: true }), /état initial/);
  assert.match(row('| {2} | B* | B |', 'fr', { grammar: true }), /B, état final|état final B/);
});

test('languages and regular expressions: words one after the other, not products', () => {
  const fr = (s, o) => toSpeakable(`$${s}$`, 'fr', { grammar: true, ...o });
  assert.equal(fr("T' \\to * F T' \\mid \\varepsilon"), 'T prime donne étoile F T prime ou epsilon.');
  assert.equal(fr("(5) E \\to T E'"), 'règle 5: E donne T E prime.');
  assert.equal(fr('E \\to a \\| b'), 'E donne A ou B.', 'the bar escaped in a table');
  assert.equal(fr('(a \\mid b)^* abb'), 'parenthèse ouvrante A ou B parenthèse fermante étoile A B B.');
  assert.equal(fr('(a|b)^*abb'), fr('(a \\mid b)^* abb'));
  assert.equal(fr('(a|b|c)^*'), 'parenthèse ouvrante A ou B ou C parenthèse fermante étoile.');
  assert.equal(fr('a^+b^*'), 'A exposant plus, B étoile.');
  assert.equal(fr('L = \\{a^n b^n \\mid n \\geq 0\\}'),
    "L égale l'ensemble des A puissance N, B puissance N tels que N est supérieur ou égal à 0.");
  assert.equal(fr('|w|_a = 2'), 'le nombre de A dans W égale 2.');
  assert.equal(fr('|w|', { dictation: true }), 'barre verticale W barre verticale.');
  assert.equal(fr('\\text{Premier}(E) = \\{ (, \\mathrm{id} \\}'), "Premier de E égale l'ensemble parenthèse ouvrante, id.");
  assert.equal(toSpeakable('Suivant(E) = { ), $ }', 'fr'), 'Suivant de E égale l\'ensemble parenthèse fermante, dollar.');
  assert.equal(fr('0^n 1^n'), '0 puissance N, 1 puissance N.');
  // elsewhere a product stays a product, and ℝ^* is not a language
  assert.equal(toSpeakable('$a^n b^n$', 'fr'), 'A puissance N, fois B puissance N.');
  assert.equal(fr('\\mathbb{R}^*'), 'R étoile.');
  assert.equal(fr('2^n 3^n'), '2 puissance N, fois 3 puissance N.');
});

test('ordinary words do not turn an answer into one about grammars', () => {
  for (const s of ['On additionne', 'une méthode adaptée', 'add the two numbers', "l'ADN", 'parser un fichier XML', 'automatiquement',
    'le premier (jour)', 'a follow-up', 'expression adaptative']) assert.ok(!isGrammarTopic(s), s);
  for (const s of ['un AFD', "l'AFN.", 'a DFA', 'LL(1)', 'SLR(1)', 'Premier(E)', 'la grammaire', 'deux automates', 'analyseur lexical',
    'parse table', 'un langage régulier']) assert.ok(isGrammarTopic(s), s);
  // numbers, products and pipes are the same with or without such a word, even in a compilers answer
  const values = 'Réponse : 0,01 ; 1,01 ; $n = 1000$ ; $p = 0{,}011$ ; $p^k q^{n-k}$ ; `1000` ; `ls|wc` ; 01/10';
  const said = toSpeakable(`Calcul. ${values}`, 'fr').replace('Calcul', '');
  for (const word of ['Méthode adaptée', 'On additionne', 'Grammaire']) assert.equal(toSpeakable(`${word}. ${values}`, 'fr').replace(word, ''), said, word);
});

test('words of a language are spelled: abb, 0110, (a|b)*abb', () => {
  const fr = (s, o) => toSpeakable(s, 'fr', { grammar: true, ...o });
  assert.equal(fr('Le mot `abb` et le mot $\\text{aab}$.'), 'Le mot A B B et le mot A A B.');
  assert.equal(fr('`(a|b)*abb`'), 'parenthèse ouvrante A ou B parenthèse fermante étoile A B B.');
  assert.equal(fr('`(a|b)*abb`', { dictation: true }), 'parenthèse ouvrante A ou B parenthèse fermante étoile A B B.');
  assert.equal(fr('Le mot 0110, puis $0110$.'), 'Le mot 0 1 1 0, puis 0 1 1 0.');
  assert.equal(fr('Après le bac, 1000 mots.'), 'Après le bac, 1000 mots.');
  assert.equal(fr('`cat f | wc`'), toSpeakable('`cat f | wc`', 'fr'), 'a pipe between commands stays a pipe');
  assert.equal(toSpeakable('`abb`', 'fr'), 'abb.', 'elsewhere it is a name');
});

test('Excel formulas: the functions are said as words', () => {
  const fr = (s, o) => toSpeakable(s, 'fr', o);
  assert.match(fr('`=SI(B2>=10;"Admis";"Refusé")`'), /^égal si parenthèse ouvrante B 2 supérieur ou égal à 10 point-virgule/);
  assert.match(fr('`=RECHERCHEV(A2;$F$2:$G$10;2;FAUX)`'), /^égal recherche V parenthèse ouvrante A 2 point-virgule dollar F dollar 2/);
  assert.match(fr('`=RECHERCHEV(A2;F2:G10;2;FAUX)`', { dictation: true }), /recherche V, en un seul mot, parenthèse ouvrante/);
  assert.match(toSpeakable('`=IF(B2>=10,"Pass","Fail")`', 'en'), /^equals if open paren B 2/);
  assert.equal(fr('`=SOMME(A1:A3)`', { dictation: true }), fr('`=SOMME(A1:A3)`'), 'no capitals to type in Excel');
  assert.equal(fr('`=A1&" "&B1`'), 'égal A 1 et commercial entre guillemets un espace, et commercial B 1.');
});

test('tables: a row with an empty cell says which column each value is in', () => {
  const read = (md, lang = 'fr', grammar = isGrammarTopic(md)) => {
    const row = tableReader();
    return md.split('\n').flatMap((l) => spokenParts(row(l, lang, { grammar }), lang, { grammar })).map((p) => p.text);
  };
  const table = read("| | `id` | `*` | `$` |\n|---|---|---|---|\n| $E$ | 1 | | |\n| $E'$ | | 5 | 3 |\n| $T$ | – | — | - |", 'fr', true);
  assert.deepEqual(table, ['Tableau de 4 colonnes: vide; id; étoile; dollar.', 'E: colonne id: 1.', 'E prime: colonne étoile: 5; colonne dollar: 3.', 'T: 3 tirets.']);
  // two values in one cell: the column names say where the next cell starts
  assert.deepEqual(read('| N | Premier | Suivant |\n|---|---|---|\n| $E$ | `(`, `id` | `)`, `$` |').slice(1),
    ['E: Premier: parenthèse ouvrante, I D; Suivant: parenthèse fermante, dollar.']);
  // full rows, decimal commas, a bar inside a formula or code: read in order, as before
  assert.deepEqual(read('| $x_i$ | 0 | 1 |\n|---|---|---|\n| $P(X = x_i)$ | $0{,}4$ | 0,6 |').slice(1),
    ['P de grand X égale X indice I: 0,4; 0,6.']);
  assert.deepEqual(read('| A | B | C |\n|---|---|---|\n| $|x|$ | | `a|b` |').slice(1), ['la valeur absolue de X: colonne C: A barre verticale B.']);
  // only the end of the row is empty: said, the row is written whole; and the minus of a sign table is not an empty cell
  assert.deepEqual(read('| Base | $x_1$ | $x_2$ | Rapport |\n|---|---|---|---|\n| $z$ | 3 | 4 | |').slice(1), ['Z: 3; 4; vide.']);
  assert.equal(read("| $x$ | a | b |\n|---|---|---|\n| $f'(x)$ | + | - |").at(-1), 'F prime de X: plus; moins.');
  // text between two tables: the second one has its own columns
  assert.equal(read('| A | B |\n|---|---|\n| 1 | |\n\nSuite.\n\n| C | D | E |\n|---|---|---|\n| 1 | | 2 |').at(-1), '1: colonne E: 2.');
});

test('automata: the arrow and the star of a state are said as what they mean', () => {
  const state = (s, lang = 'fr') => {
    const row = tableReader();
    return ['| État | a | b |', '|---|---|---|', `| ${s} | 1 | 2 |`].map((l) => toSpeakable(row(l, lang, { grammar: true }), lang)).at(-1);
  };
  for (const s of ['→ $q_0$', '$\\to q_0$', '$\\to$ $q_0$']) assert.equal(state(s), 'état initial Q indice 0: 1; 2.', s);
  for (const s of ['$q_2$ \\*', '$q_2^*$', '* $q_2$', '$q_2$ $*$']) assert.equal(state(s), 'état final Q indice 2: 1; 2.', s);
  assert.equal(state('→ *$q_0$'), 'état initial et final Q indice 0: 1; 2.');
  assert.equal(state('→ $q_0$', 'en'), 'start state Q sub 0: 1; 2.');
  assert.equal(state('$q_1$'), 'Q indice 1: 1; 2.');
});

test('statistics, optimisation and UML: what is written differently is said differently', () => {
  const fr = (s, o) => toSpeakable(s, 'fr', o), en = (s) => toSpeakable(s, 'en');
  assert.equal(fr('$V(X) = E(X^2) - E(X)^2$'), 'V de X égale E de X au carré, moins E de X, le tout au carré.');
  assert.equal(en('$E(X)^2$'), 'E of X, all squared.');
  assert.notEqual(fr('$\\sigma(X)^2$'), fr('$\\sigma(X^2)$'));
  assert.equal(fr('$V(X) = \\sigma(X)^2$'), 'V de X égale sigma de X, le tout au carré.');
  assert.equal(fr('$P(A)^n$'), 'entre parenthèses P de A, le tout puissance N.');
  assert.equal(fr('$n(n+1)^2$'), fr('$n (n+1)^2$'), 'a product stays a product');
  assert.equal(fr('$f(x)^{-1}$'), 'F de X, le tout puissance moins 1.');
  assert.equal(fr('$Z_{\\max} = 250$'), 'Z indice max, égale 250.');
  assert.equal(fr('$x_{min}$'), 'X indice min.');
  assert.equal(fr('$\\max Z$').includes('maximum'), true);
  assert.equal(fr('$a_{ij}$'), 'A indice I J.');
  assert.equal(fr('$C_3^{3-k}$'), 'C, 3 en bas, 3 moins K en haut.');
  assert.equal(fr('$C_{n-1}^{k-1}$'), 'C, N moins 1 en bas, K moins 1 en haut.');
  assert.equal(fr('$C_1^2$'), 'C indice 1 au carré.');
  assert.equal(fr('$A_{10}^{3}$'), 'A, 10 en bas, 3 en haut.');
  assert.equal(fr('Adherent 1 — effectue — 0..* Pret, de 1..20'), 'Adherent 1 — effectue — 0 à plusieurs Pret, de 1 à 20.');
  assert.equal(fr('Multiplicité `1..*`'), 'Multiplicité 1 à plusieurs.');
  assert.equal(en('0..* and 1..n'), '0 to many and 1 to N.');
  // to write it down: the signs themselves
  assert.equal(fr('0..*', { dictation: true }), '0 point point étoile.');
  assert.match(fr('`echo {1..5}`'), /point point/, 'a range of the shell is code');
});

test('a table is heard row by row, its header first', () => {
  const md = '| $x_i$ | $n_i$ |\n|---|---|\n| 2 | 5 |\n| 4 | 8 |';
  assert.equal(spokenParts(md, 'fr', {}).map((p) => p.text).join(' '), 'X indice I, N indice I. 2, 5. 4, 8.');
});

test('probability laws: each one is said by its name, however the course writes it', () => {
  const fr = (s) => toSpeakable(`$${s}$`, 'fr');
  const same = (forms, said) => { for (const f of forms) assert.equal(fr(f), said, f); };
  same([String.raw`X \sim \mathcal{B}(5 ; 0{,}2)`, String.raw`X \leadsto \text{Bin}(5 ; 0{,}2)`, String.raw`X ⇝ \mathrm{Bin}(5 ; 0{,}2)`],
    'X suit la loi binomiale de paramètres 5 et 0,2.');
  same([String.raw`X \sim \text{Bern}(0{,}3)`, String.raw`X \leadsto \text{Ber}(0{,}3)`, String.raw`X \sim \mathcal{B}(0{,}3)`],
    'X suit la loi de Bernoulli de paramètre 0,3.');
  same([String.raw`X \sim \mathcal{P}(3)`, String.raw`X \leadsto \text{Poiss}(3)`], 'X suit la loi de Poisson de paramètre 3.');
  same([String.raw`X \sim \mathcal{G}(0{,}25)`, String.raw`X \leadsto \text{Geom}(0{,}25)`], 'X suit la loi géométrique de paramètre 0,25.');
  assert.equal(fr(String.raw`X \sim \mathcal{H}(30 ; 6 ; 4)`), 'X suit la loi hypergéométrique de paramètres 30, 6 et 4.');
  assert.equal(fr(String.raw`X \sim \text{Pascal}(2 ; 0{,}5)`), 'X suit la loi de Pascal de paramètres 2 et 0,5.');
  same([String.raw`X \sim \mathcal{U}([2 ; 6])`, String.raw`X \sim \mathcal{U}_{[2 ; 6]}`, String.raw`X \sim \mathcal{U}[2 ; 6]`],
    "X suit la loi uniforme sur l'intervalle fermé de 2 à 6.");
  assert.equal(fr(String.raw`X \sim \mathcal{U}\{1, \ldots, 9\}`), "X suit la loi uniforme sur l'ensemble 1, et ainsi de suite, 9.");
  assert.equal(toSpeakable(String.raw`$X \sim \mathcal{H}(30 ; 6 ; 4)$`, 'en'), 'X follows the hypergeometric distribution with parameters 30, 6 and 4.');
});

test('canonical forms by their numbers: minterms and maxterms', () => {
  assert.equal(toSpeakable(String.raw`$F = \sum m(1, 4, 5)$`, 'fr'), 'F égale la somme des mintermes 1, 4, 5.');
  assert.equal(toSpeakable(String.raw`$F = \sum (0, 4, 5)$`, 'fr'), 'F égale la somme de 0, 4, 5.');
  assert.equal(toSpeakable(String.raw`$F = \prod M(0, 2)$`, 'en'), 'F equals the product of the maxterms 0, 2.');
  assert.match(toSpeakable(String.raw`$F = \sum m(1, 4)$`, 'fr', { dictation: true }), /somme de m ouvrez la parenthèse 1, 4 fermez la parenthèse/);
  assert.match(toSpeakable(String.raw`$\sum (x_i - 2)$`, 'fr'), /entre parenthèses X indice I moins 2/, 'an ordinary sum');
});

test('S3 courses: what their sheets need, and nothing proved without being asked', () => {
  const of = (course, mode = 'auto') => buildPrompt({ mode, lang: 'fr', uiLang: 'fr', course }).system;
  assert.match(of('proba'), /mathcal\{H\}\(N ; K ; n\)/);
  assert.match(of('proba'), /never demonstrated, unless the question says "montrer"/);
  assert.match(of('architecture'), /C = 2\^n \\times m[\s\S]*Von Neumann and Harvard compared/);
  assert.doesNotMatch(of('architecture'), /not \\sum m/);
  assert.match(of('c'), /one heading for the exercise and one complete program/);
  assert.match(of('web'), /name="viewport"/);
  for (const c of COURSES) assert.match(of(c.id), /As short as a correct answer can be/, c.id);
});

test('probability: the sheet’s own notation, the words turned into the right sign, and a check before writing', () => {
  const rules = buildPrompt({ mode: 'auto', lang: 'fr', uiLang: 'fr', course: 'proba' }).system;
  assert.match(rules, /From the words to the signs: "au moins 2" \$X \\geq 2\$, "plus de 2" \$X > 2\$, "au plus 2" \$X \\leq 2\$, "moins de 2" \$X < 2\$/);
  assert.match(rules, /"au moins un" is \$1 - P\(X = 0\)\$/);
  assert.match(rules, /P\(D \\mid M_1\) = 0\{,\}05/);
  assert.match(rules, /Before writing, check: every probability is between 0 and 1/);
  assert.match(rules, /write it as the sheet does, everywhere/);
  assert.doesNotMatch(rules, /never \$P_B\(A\)\$/);
  assert.match(rules, /P\(\\text\{succès\}\)/);
  // the model that checks an answer reads the same rules
  const check = buildCheck({ draft: '$P(A) = 0{,}5$', course: 'proba' });
  assert.match(JSON.stringify(check), /From the words to the signs/);
});

test('Java: the collections, one by one, with what they refuse and what they cost', () => {
  const { system } = buildPrompt({ mode: 'solve', lang: 'fr', course: 'java' });
  for (const word of ['LinkedList', 'HashSet', 'LinkedHashSet', 'TreeSet', 'HashMap', 'equals', 'hashCode', 'Comparable', 'Comparator', 'Iterator', 'ConcurrentModificationException', 'NoSuchElementException', 'retainAll']) assert.ok(system.includes(word), word);
});

test('Excel: the order of the arguments, a search, statistics, the path of the menus, a macro', () => {
  const { system } = buildPrompt({ mode: 'solve', lang: 'fr', course: 'excel' });
  for (const word of ['SOMME.SI.ENS(plage à additionner;', 'SOMME.SI(plage du critère;', 'RECHERCHEV(', 'INDEX(', 'RECHERCHEX(', 'LOI.STUDENT.INVERSE.BILATERALE(', 'TEST.STUDENT(', 'Données › Validation des données', '.xlsm']) assert.ok(system.includes(word), word);
});

test('a value read on a table or a graph of the sheet says so, in every course; one that is made does not', () => {
  for (const course of ['', 'proba', 'ro', 'excel', 'reseau']) {
    const { system } = buildPrompt({ mode: 'solve', lang: 'fr', course });
    assert.match(system, /Lecture du tableau : …[^\n]*Lecture graphique : …[^\n]*Once per question, and never for a table or a graph that you make/, course);
  }
});

test('from a class diagram to tables: keys, associations, the three ways for an inheritance', () => {
  const { system } = buildPrompt({ mode: 'solve', lang: 'fr', course: 'gl' });
  for (const word of ['id_salle(pk)', 'one table per class', 'one single table', 'an attribute type', 'each (pk, fk)']) assert.ok(system.includes(word), word);
});
