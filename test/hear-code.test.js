// Code heard without seeing it: what is written differently must be heard differently.
import test from 'node:test';
import assert from 'node:assert/strict';
import { codeToSpeech } from '../src/js/codespeech.js';
import { toSpeakable, spokenParts, tableReader } from '../src/js/speechmath.js';

const dict = (code, language = '', lang = 'fr') => codeToSpeech(code, lang, { language, dictation: true }).replace(/^Code [^.]*\. /, '');
const read = (code, language = '', lang = 'fr') => codeToSpeech(code, lang, { language });
const inline = (code, lang = 'fr', dictation = true) => codeToSpeech(code, lang, { inline: true, dictation });

test('look-alikes in code are never heard the same in dictation', () => {
  const pairs = [
    ['c', 'printf(" = ");', 'printf("=");'], ['c', 'printf("Total : ");', 'printf("Total :");'], ['c', 'printf("a: %d");', 'printf("a:%d");'],
    ['java', 's = " [" + e + "] : ";', 's = "[" + e + "]:";'], ['c', 'puts("a  b");', 'puts("a b");'], ['c', 'puts("a\\tb");', 'puts("a\tb");'],
    ['c', 'puts("\\"");', 'puts("");'], ['c', '#define NL 3', '#define NL3'],
    ['bash', './calc.sh 17 / 5', './calc.sh 17/5'], ['bash', './calc.sh 6 x -7', './calc.sh 6 x-7'], ['bash', 'x=1', 'x = 1'],
    ['bash', '[ $# -ne 1 ]', '[$# -ne 1]'], ['bash', 'chmod o= a.sh', 'chmod o=a.sh'], ['bash', 'cut -d : -f1', 'cut -d: -f1'], ['bash', 'echo a > f', 'echo a >> f'],
    ['css', '.a .b { }', '.a.b { }'], ['css', '#menu ul { }', '#menu, ul { }'], ['css', 'margin: 4px 12px;', 'margin: 412px;'],
    ['html', '<td>8h30 - 10h00</td>', '<td>8h30-10h00</td>'], ['html', '<p>25 €</p>', '<p>25 euros</p>'],
    ['', 'Rate:   4%', 'Rate: 4%'], ['', 's = 16\ti = 31', 's = 16 i = 31'], ['', 'E [eE]', 'E [EE]'], ['', '[a-z]', '[a - z]'], ['', '[ \\t]+', '[\\t]+'],
    ['javascript', 'x = /^[A-Z]$/;', 'x = /^[a-z]$/;'], ['', 'ip route 10.0.0.0 255.0.0.0 10.0.0.1', 'ip route 10.0.0.0.255.0.0.0 10.0.0.1'],
  ];
  for (const lang of ['fr', 'en']) for (const [language, a, b] of pairs) assert.notEqual(dict(a, language, lang), dict(b, language, lang), `${lang}: ${a} / ${b}`);
});

test('strings: spaces at the edges and beside a sign, escaped quotes, formats without a unit', () => {
  assert.equal(dict('" [" + e + "] : "', 'java'), 'ouvrez les guillemets espace crochet ouvrant fermez les guillemets, plus E plus ouvrez les guillemets crochet fermant espace deux-points espace fermez les guillemets.');
  assert.equal(dict('" = "', 'c', 'en'), 'open quote space equals space close quote.');
  assert.equal(read('printf("\\"");', 'c'), 'print F parenthèse ouvrante entre guillemets antislash guillemet, parenthèse fermante point-virgule.');
  assert.match(dict('printf("%s: \\"%s\\"\\n", a);', 'c'), /antislash guillemet pourcent S antislash guillemet antislash N fermez les guillemets/);
  for (const said of [dict('scanf("%19s", nom);', 'c'), read('scanf("%19s", nom);', 'c')]) assert.match(said, /pourcent 19 S\b/);
  assert.match(read('printf("%-10s|%05d", a, b);', 'c'), /pourcent tiret 10 S barre verticale pourcent 0 5 D/);
  assert.match(read("if (c == ' ')", 'c', 'en'), /in single quotes one space/);
  // nothing to add in an ordinary sentence
  assert.doesNotMatch(dict('puts("Entrez une phrase, puis validez");', 'c'), /phrase espace|puis espace/);
  // the spaces of a program do not matter
  assert.doesNotMatch(dict('int a = b + c;', 'c'), /espace/);
});

test('characters are not measures when they are typed; a pixel stays a pixel to someone who listens', () => {
  assert.equal(dict('margin: 0 4px 12px;', 'css'), 'margin deux-points 0 espace 4 P X espace 12 P X point-virgule.');
  assert.match(read('margin: 10px;', 'css'), /10 pixels/);
});

test('regular expressions: ranges, spaces, cases and accents by their names', () => {
  assert.equal(inline('[A-Za-z_]'), 'crochet ouvrant majuscule A tiret majuscule Z, minuscule A tiret minuscule Z, tiret bas crochet fermant');
  assert.equal(inline('[eE][+-]?'), "crochet ouvrant minuscule E majuscule E crochet fermant crochet ouvrant plus tiret crochet fermant point d'interrogation");
  assert.match(inline('[ \\t\\r]+'), /^crochet ouvrant espace antislash T antislash R crochet fermant plus/);
  assert.match(read('const m = /^[A-Za-zÀ-ÖØ-öø-ÿ].{2,19}$/;', 'javascript'), /majuscule A accent grave tiret majuscule O tréma, majuscule O barré tiret minuscule O tréma/);
  assert.equal(inline('[10-90]'), 'crochet ouvrant 10 tiret 90 crochet fermant');
  assert.match(dict('x = t[a-z];', 'c'), /A moins Z/);
  assert.match(dict('if [[ "$n" =~ ^-?[0-9]+$ ]]; then', 'bash'), /ouvrez les guillemets dollar N fermez les guillemets/);
  // an index, a list, a test of the shell are not classes
  assert.match(read('t[i-1] = M[n-i];', 'c'), /I moins 1/);
  assert.match(dict('if [ -f "$e" ]; then', 'bash'), /crochet ouvrant espace tiret F/);
});

test('names that sound like other words are spelled; Excel names are exact', () => {
  assert.match(dict('mkdir -p ~/sauve', 'bash'), /^M K D I R espace tiret P espace tilde/);
  assert.equal(inline('MOV a, R0'), 'en majuscules M O V minuscule A virgule en majuscules R 0');
  assert.match(inline('=STXT(A2;1;3)'), /^égal S T X T /);
  assert.match(inline('=AUJOURDHUI()'), /aujourdhui, sans apostrophe,/);
  assert.match(read('=AUJOURDHUI()', 'excel'), /aujourd'hui/);
  assert.match(inline('=B4*12-B1'), /12 moins B 1/);
  assert.match(inline('=SI(ET(A1>1;B1>1);1;0)'), /si parenthèse ouvrante fonction et parenthèse ouvrante/);
});

test('a sign alone in backticks is always named', () => {
  const names = { '\\': 'antislash', '-': 'tiret', '*': 'étoile', '|': 'barre verticale', ' ': 'espace' };
  for (const [sign, name] of Object.entries(names)) for (const d of [true, false]) assert.equal(inline(sign, 'fr', d), name);
  assert.equal(inline('.??*'), "point point d'interrogation point d'interrogation étoile");
  assert.match(toSpeakable('sans `\\`', 'fr', { dictation: true }), /sans antislash/);
});

test('folders and trees: who contains what, one tree after the other', () => {
  const site = 'site/\n├── index.html\n└── images/\n    └── plan.png';
  for (const said of [read(site), dict(site)]) {
    assert.match(said, /Le dossier site slash contient 2 éléments: index point H T M L; images slash\. Le dossier images slash contient 1 élément: plan point P N G\./);
  }
  const two = 'E                 E\n├── E             ├── nb\n│   └── nb        ├── *\n├── -             └── E\n└── nb                └── nb';
  const said = read(two);
  assert.match(said, /Arbre 1 sur 2\. .*E numéro 1 a 3 fils: E numéro 2; tiret; N B\. E numéro 2 a 1 fils: N B\. Arbre 2 sur 2\. E numéro 1 a 3 fils: N B; étoile; E numéro 2\. E numéro 2 a 1 fils: N B\./);
  assert.match(read('/home/ali\n├── bin\n└── doc'), /^Le dossier slash home slash ali contient 2 éléments: bin; doc\.$/);
  assert.match(read('T\n├── F\n└── id', '', 'en'), /T has 2 children: F; I D\./);
});

test('Flex and Bison: a star is a star, the name and its pattern are apart', () => {
  assert.match(dict('%token NB\n%%\ne : e \'*\' e { $$ = $1 * $3; }\n%%', 'c'), /dollar 1 étoile dollar 3/);
  const lex = dict('CHIFFRE  [0-9]\n%%\n[ \\t]+    { /* blancs */ }\n%%\nint yywrap() { return a * b; }\nyytext', 'c');
  assert.match(lex, /en majuscules chiffre espace crochet ouvrant 0 tiret 9 crochet fermant/);
  assert.match(lex, /crochet ouvrant espace antislash T crochet fermant plus espace accolade ouvrante/);
});

test('shell: the spaces that change a command, an empty value; "$1"/* does not open a comment', () => {
  assert.equal(dict('./calc.sh 17 / 5', 'bash'), 'point slash calc point S H espace 17 espace slash espace 5.');
  assert.match(dict('chmod u=rwx,o= calcul.sh', 'bash'), /O égal rien, espace, calcul/);
  assert.match(dict('fichiers=0', 'bash'), /^fichiers égal, sans espace, 0/);
  const script = dict('for e in "$1"/*; do\nif [ -f "$e" ]; then\nn=$((n + 1))\nfi\ndone', 'bash');
  assert.match(script, /slash étoile point-virgule espace do, .*tiret F espace ouvrez les guillemets dollar E/);
  assert.equal(dict('cd /tmp', 'bash'), 'C D espace slash T M P.');
  assert.equal(dict('ls -la | sort -u', 'bash'), 'L S espace tiret L A espace pipe espace sort espace tiret U.');
});

test('numbers and addresses: zeros are counted, addresses are apart', () => {
  assert.equal(inline('0.30000000000000004'), '0 point 3, puis 15 zéros, puis 4');
  assert.equal(inline('0.30000000000000004', 'en', false), '0 point 3, then 15 zeros, then 4');
  assert.equal(inline('0.05'), '0 point 05');
  assert.match(read('ip route 10.0.0.0 255.0.0.0 10.0.0.1'), /10 point 0 point 0 point 0, 255 point 0/);
  assert.match(dict('ip route 10.0.0.0 255.0.0.0 10.0.0.1'), /point 0 espace 255 point/);
});

test('code has no accents: said once at the start, and only an accented word is told', () => {
  const said = dict('double perimetre;\nperimetre = 2;', 'java');
  assert.equal(said.split('accent').length, 1);
  assert.doesNotMatch(read('double perimetre;', 'java'), /sans accent/);
  assert.doesNotMatch(dict('double perimeter;', 'java', 'en') + dict('int numero;', 'java', 'en'), /accent/);
});

test('long input is read without delay', () => {
  const start = Date.now();
  for (const c of ['[', '/', '"', '\\', ' ', '├', '%-', "'"]) for (const l of ['', 'bash', 'javascript', 'c']) codeToSpeech(c.repeat(20000), 'fr', { language: l, dictation: true });
  assert.ok(Date.now() - start < 20000, `${Date.now() - start} ms`);
});

/** The groups that someone who writes hears, for a paragraph, a block or the rows of a table. */
const heard = (md, options = {}) => {
  const row = tableReader();
  return (/^\|/.test(md) ? md.split('\n') : [md]).flatMap((p) => spokenParts(row(p, 'fr', { dictation: true }), 'fr', { dictation: true, ...options }).map((x) => x.text));
};

test('dictated code: an accented word is told, a page keeps its normal accents', () => {
  assert.match(toSpeakable('```c\n// durée\nint i;\n```', 'fr', { dictation: true }), /^Code en minuscules et sans accent, sauf si je le dis\. .*durée, avec accent/);
  assert.match(toSpeakable('```html\n<p>Été à la mer</p>\n```', 'fr', { dictation: true }), /^Code en minuscules, sauf si je dis majuscule, et texte avec ses accents normaux\. /);
});

test('dictated spaces: every one in a command, those that count in other code', () => {
  assert.equal(dict('sort < notes.txt > tri.txt', 'bash'), 'sort espace inférieur espace notes point T X T espace supérieur espace tri point T X T.');
  assert.equal(dict('x = i++ + ++i;', 'c'), 'X égal I plus plus espace plus espace plus plus I point-virgule.');
  assert.match(dict('.menu:not(.actif) a { color: red; }', 'css'), /point actif parenthèse fermante espace A/);
  // instructions of a compiler are a program, not a print-out
  assert.match(heard('```\nt1 = a + b\ngoto L2\n```').join(' '), /T 1 égal A plus B, retour/);
});

test('inline code of a sentence: small letters told once, the end of a command, one piece', () => {
  const said = heard('La touche `u` annule et `U` annule toute la ligne, puis `ciw` change un mot.').join(' ');
  assert.match(said, /touche U minuscule annule et majuscule U annule/);
  assert.match(said, /C I W en minuscules change/, 'each short key by itself');
  assert.equal(heard('Avec `u` on annule, encore `u` pour refaire.').join(' ').split('minuscule').length, 2, 'the same one once');
  assert.doesNotMatch(heard('La clause `WHERE nom = "x"` filtre.').join(' '), /en minuscules, en majuscules|sans accent/);
  assert.ok(heard('On tape `ls -l /tmp` puis on lit la liste.').includes('en minuscules, L S espace tiret L espace slash T M P, fin de la commande,'));
  assert.doesNotMatch(heard('Le fichier `main.c` est lu.').join(' '), /minuscule/);
  assert.doesNotMatch(heard('La formule `=SI(A2="x";1;0)` suffit.').join(' '), /minuscule|commande/);
  assert.doesNotMatch(toSpeakable('La touche `u` puis `ls -l` ici.', 'fr'), /minuscule|commande/, 'the normal reading stays as it was');
});

test('code between double backticks may hold a backtick', () => {
  assert.match(heard('On écrit `` echo `date` `` ici.').join(' '), /echo espace accent grave date accent grave, fin de la commande, ici/);
  assert.match(heard('| Forme | Effet |\n|---|---|\n| `` `a | b` `` | tube |').join(' '), /accent grave A espace barre verticale espace B accent grave, tube/);
});

test('a sign alone in a cell is said; the fields of a frame keep their groups', () => {
  assert.match(heard('| Touche | Effet |\n|---|---|\n| * | cherche |').join(' '), /étoile, cherche/);
  assert.match(toSpeakable(tableReader()('| * | fois |', 'fr'), 'fr'), /étoile/);
  assert.ok(heard('| Trame | Champs |\n|---|---|\n| P/F = 1 | `0 011 1 000` |', { network: true }).some((x) => /0 espace 0 1 1 espace 1 espace 0 0 0/.test(x)));
});

test('a long line pauses between its pieces, never inside one', () => {
  const parts = heard('```vb\nMsgBox "Total : " & Range("C7").Value & vbCrLf & "Moyenne : " & moy & vbCrLf & "Reste : " & reste\n```').slice(1);
  assert.ok(parts.length >= 3);
  for (const p of parts) assert.ok(p.split(' ').length <= 30, p);
  assert.ok(parts.some((p) => /C 7 fermez/.test(p)));
  assert.doesNotMatch(parts.join('') + toSpeakable('```c\nprintf("%d %d %d %d %d %d", a, b, c, d, e, f);\n```', 'fr', { dictation: true }), /[\uE000-\uF8FF]/);
  assert.equal(heard('```bash\ncd /tmp\n```').length, 2);
});

test('odd names are spelled once, a URL is said whole', () => {
  const said = dict('yylineno++;\nprintf("%d", yylineno);', 'c');
  assert.match(said, /^yylineno, Y Y L I N E N O, plus plus/);
  assert.equal(said.split('Y Y L I N E N O').length, 2);
  assert.match(inline('https://www.exemple.org/a'), /H T T P S deux-points slash slash W W W point exemple point/);
});

test('a node written L1 is not the first node L of the tree', () => {
  const said = dict('E\n├── L1\n│   └── L\n│       └── b\n└── L\n    └── a');
  assert.match(said, /majuscule E a 2 fils: majuscule L indice 1; majuscule L numéro 2\. majuscule L indice 1 a 1 fils: majuscule L numéro 1/);
});

test('a signed ++ keeps its space, a file ending is not a number format', () => {
  assert.match(inline('i++ + ++i'), /plus plus espace plus espace plus plus/);
  assert.match(dict('nom="${f%.jpeg}"', 'bash'), /point J P E G/);
});

test('a silent plural is said, a long word of the grammar is spelled', () => {
  const said = dict('for (double note : notes) somme += note;', 'java');
  assert.match(said, /deux-points notes, avec S à la fin/);
  assert.equal(said.split('avec S').length, 2);
  assert.match(dict('Worksheets("Factures")', 'vba'), /Factures, avec S à la fin/);
  assert.doesNotMatch(dict('int res = 0;', 'c'), /avec S/);
});

test('Excel: a decimal in one go, a column in brackets, MAJUSCULE, the menus of a path', () => {
  for (const dictation of [true, false]) {
    const f = (code) => inline(code, 'fr', dictation);
    assert.match(f('=LOI.STUDENT.INVERSE.BILATERALE(0,05;7)'), /parenthèse ouvrante 0 virgule 05 point-virgule 7 parenthèse fermante$/);
    assert.match(f('=[@Masse]*$E$2'), /^égal crochet ouvrant arobase (?:majuscule )?Masse crochet fermant étoile dollar E dollar 2$/);
    assert.match(f('=MAJUSCULE(A2)'), /^égal fonction majuscule parenthèse ouvrante A 2/);
  }
  // (between two arguments the voice still takes a breath, inside a decimal it never does)
  const pieces = heard('`=LOI.STUDENT.INVERSE.BILATERALE(0,05;7)`', { dictation: true });
  assert.ok([].concat(pieces).join('|').includes('0 virgule 05'));
  for (const way of ['Données > Trier > Ordre', 'Données › Trier › Ordre', '**Données** > **Trier** > **Ordre**']) assert.match([].concat(heard(way)).join(' '), /^Données, puis Trier, puis Ordre/);
  assert.match([].concat(heard('Données > 10')).join(' '), /supérieur à 10/);
});

test('Java collections: generics, iterators, lambdas and method references are written as they are', () => {
  assert.equal(dict('Deque<Livre> file = new LinkedList<>();', 'java'), 'majuscule Deque inférieur majuscule Livre supérieur file égal new Linked List, en un seul mot, avec L et L en majuscules, inférieur supérieur parenthèse ouvrante parenthèse fermante point-virgule.');
  assert.match(dict('for (Map.Entry<String, Integer> e : stock.entrySet()) {', 'java'), /majuscule Map point majuscule Entry inférieur majuscule String virgule majuscule Integer supérieur E deux-points stock point entry Set/);
  assert.match(dict('livres.removeIf(l -> l.getPrix() < 5);', 'java'), /parenthèse ouvrante L tiret supérieur L point get Prix/);
  assert.match(dict('livres.sort(Comparator.comparing(Livre::getTitre));', 'java'), /majuscule Livre double deux-points get Titre/);
});

test('a name with an underscore typed in a sentence keeps it for someone who writes', () => {
  const typed = [].concat(heard('Salle(id_salle(pk), nom, #id_zone) : id_zone est une clé, x_1 et u_max non, _ceci_ non plus.', { dictation: true })).join(' ');
  assert.match(typed, /I D tiret bas salle/);
  assert.match(typed, /dièse I D tiret bas zone/);
  assert.equal(typed.match(/tiret bas/g).length, 3);
  // in code, each bracket and each mark of a key
  assert.match(inline('Salle(id_salle(pk), nom)'), /majuscule Salle parenthèse ouvrante I D tiret bas salle parenthèse ouvrante P K parenthèse fermante virgule nom parenthèse fermante/);
});
