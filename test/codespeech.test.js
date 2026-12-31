import { test } from 'node:test';
import assert from 'node:assert/strict';
import { codeToSpeech } from '../src/js/codespeech.js';
import { toSpeakable, spokenParts } from '../src/js/speechmath.js';

const fr = (md) => toSpeakable(md, 'fr');
const en = (md) => toSpeakable(md, 'en');

test('Linux commands: flags letter by letter, paths with slashes, short names spelled', () => {
  assert.equal(fr('Tapez `ls -la`.'), 'Tapez L S tiret L A.');
  assert.equal(en('Run `ls -la`.'), 'Run L S dash L A.');
  assert.equal(fr('```bash\nsudo apt install -y nginx\nsudo systemctl status nginx\n```'),
    'sudo apt install tiret Y engine X, retour à la ligne. sudo system C T L status engine X.');
  assert.equal(fr('```bash\n$ chmod +x ./run.sh\n$ ./run.sh --dry-run | tee log.txt\n```'),
    'C H mod plus X point slash run point S H, retour à la ligne. point slash run point S H tiret tiret dry tiret run pipe tee log point T X T.');
  assert.equal(codeToSpeech('find . -name "*.py" -type f', 'fr', { inline: true }),
    'find point tiret name entre guillemets étoile point P Y, tiret type F');
  assert.equal(codeToSpeech('tar -xzvf archive.tar.gz -C /tmp', 'en', { inline: true }),
    'tar dash X Z V F archive dot tar dot G Z dash capital C slash T M P');
});

test('prompts are not read, comments are announced', () => {
  assert.equal(codeToSpeech('root@kali:~# nmap -sV 192.168.1.1', 'en'), 'N map dash S capital V 192 point 168 point 1 point 1.');
  assert.equal(codeToSpeech('>>> print(2 ** 10)  # 1024', 'en', { language: 'python' }),
    'print open paren 2 double star 10 close paren comment: 1024.');
});

test('programs: symbols by name, names split into words, strings and docstrings', () => {
  assert.equal(fr('```python\ndef add(a, b):\n    """Additionne deux nombres."""\n    return a + b\n```'),
    'def add parenthèse ouvrante A virgule B parenthèse fermante deux-points, retour à la ligne. docstring: Additionne deux nombres, retour à la ligne. return A plus B.');
  assert.equal(en('```python\nif i % 2 == 0:\n    print(f"{i} is even")\n```'),
    'if I mod 2 double equals 0 colon, new line. print open paren F in quotes open brace I close brace is even, close paren.');
  assert.equal(codeToSpeech('const getUserName = (user) => user.name;', 'fr', { language: 'js' }),
    'const get User Name égal parenthèse ouvrante user parenthèse fermante flèche user point name point-virgule.');
  assert.equal(codeToSpeech('printf("Hello, world!\\n");', 'en', { language: 'c' }),
    'print F open paren in quotes Hello, world! backslash N, close paren semicolon.');
  assert.equal(codeToSpeech('SELECT nom FROM users ORDER BY nom;', 'fr', { language: 'sql' }),
    'select nom from users order by nom point-virgule.');
  assert.equal(fr('La méthode `self.get_value()` et `__init__`.'),
    'La méthode self point get tiret bas value parenthèses et double tiret bas init double tiret bas.');
});

test('HTML tags, headers and generics', () => {
  assert.equal(codeToSpeech('<img src="photo.jpg" alt="Photo" />', 'fr', { language: 'html' }),
    'balise I M G, S R C égal entre guillemets photo point J P G, alt égal entre guillemets Photo, fin de balise.');
  assert.equal(codeToSpeech('#include <stdio.h>', 'en', { language: 'c' }), 'hash include less than S T D I O dot H greater than.');
  assert.equal(codeToSpeech('#include <math.h>', 'fr', { language: 'c' }), 'dièse include chevron ouvrant math point H chevron fermant.');
  assert.equal(codeToSpeech('List<String> names;', 'en', { language: 'java' }), 'List less than String greater than names semicolon.');
});

test('paths, URLs and file names in plain sentences', () => {
  assert.equal(fr('Le fichier est /etc/nginx/sites-available/default.'),
    'Le fichier est slash E T C slash engine X slash sites tiret available slash default.');
  assert.equal(fr('Ouvrez https://docs.python.org/3/tutorial/ puis main.py.'),
    'Ouvrez docs point python point org slash 3 slash tutorial puis main point P Y.');
  assert.equal(en('The path is C:\\Users\\Ana.'), 'The path is C colon backslash Users backslash Ana.');
  // dates, fractions and units are not paths
  assert.equal(fr('Le 12/03/2025, il roule à 72 km/h.'), 'Le 12/03/2025, il roule à 72 kilomètres par heure.');
});

test('a long code block is cut short with a count', () => {
  // (a lab solution of a few hundred lines is read whole)
  const code = Array.from({ length: 450 }, (_, i) => `echo ${i}`).join('\n');
  assert.match(codeToSpeech(code, 'fr', { language: 'bash' }), /echo 399, retour à la ligne\. et 50 lignes de plus\.$/);
});

test('a new line is announced between the lines of a block', () => {
  assert.equal(codeToSpeech('ls\ncd /tmp', 'fr', { language: 'bash' }), 'L S, retour à la ligne. C D slash T M P.');
  assert.equal(codeToSpeech('ls\ncd /tmp', 'en', { language: 'bash' }), 'L S, new line. C D slash T M P.');
});

test('dictation: indentation and blank lines are said, code is read slowly line by line', () => {
  const py = 'def f(x):\n    if x > 0:\n        return x\n\n    return -x';
  assert.equal(codeToSpeech(py, 'fr', { language: 'python', dictation: true }),
    'Code en minuscules et sans accent, sauf si je le dis. ' +
    'def F parenthèse ouvrante X parenthèse fermante deux-points, retour à la ligne. ' +
    'indentation de 4 espaces, if X supérieur à 0 deux-points, retour à la ligne. ' +
    'indentation de 8 espaces, return X, retour à la ligne. ligne vide. indentation de 4 espaces, return moins X.');
  assert.equal(codeToSpeech('\tx = 1', 'en', { language: 'python', dictation: true }), 'Code in lower case unless I say capital. indent 1 tab, X equals 1.');
  const parts = spokenParts('```bash\nls\ncd /tmp\n```', 'fr', { dictation: true });
  assert.deepEqual(parts, [
    { text: 'Code en minuscules et sans accent, sauf si je le dis.', slow: true, pause: 5.5 },
    { text: 'L S, retour à la ligne.', slow: true, pause: 3 },
    { text: 'C D espace slash T M P.', slow: true, pause: 3.5 },
  ]);
  // in dictation the prose is read slowly too, with time to write it
  assert.deepEqual(spokenParts('Bonjour.', 'fr', { dictation: true }), [{ text: 'Bonjour.', slow: true, pause: 2 }]);
  assert.deepEqual(spokenParts('Bonjour.', 'fr'), [{ text: 'Bonjour.', slow: false, pause: 0 }]);
});

test('dictation: a beginner can type a C program exactly as heard', () => {
  const c = (code) => codeToSpeech(code, 'fr', { language: 'c', dictation: true }).replace(/^Code en minuscules et sans accent, sauf si je le dis\. /, '');
  // %d is lower case, DH is in capitals, printf is one word, the string's limits are said
  assert.equal(c('printf("Prix TTC : %.2f DH\\n", ttc);'),
    'print F, en un seul mot, parenthèse ouvrante ouvrez les guillemets majuscule Prix espace en majuscules T T C espace deux-points espace ' +
    'pourcent point 2 F espace en majuscules D H antislash N fermez les guillemets, virgule T T C parenthèse fermante point-virgule.');
  // the apostrophe in a message is typed too
  assert.equal(c('printf("%d n\'est pas premier", n);'),
    'print F, en un seul mot, parenthèse ouvrante ouvrez les guillemets pourcent D espace N apostrophe est pas premier fermez les guillemets, ' +
    'virgule N parenthèse fermante point-virgule.');
  // comments are said with their signs, not as the word "commentaire" (and their capitals, like a dictée)
  assert.equal(c('/* Lire le prix */'), 'slash étoile, majuscule Lire le prix, étoile slash.');
  assert.equal(c('x = 1; // un'), 'X égal 1 point-virgule double slash, un.');
  // capitals and names in several pieces: the name is said whole, then how to write it
  assert.equal(c('int getMax(int N);'), 'int get Max, en un seul mot, avec M en majuscule, parenthèse ouvrante int majuscule N parenthèse fermante point-virgule.');
  assert.equal(c('#define MAX 100'), 'dièse define en majuscules max 100.');
  // outside dictation the same line stays short
  assert.equal(codeToSpeech('printf("%d\\n", n);', 'fr', { language: 'c' }),
    'print F parenthèse ouvrante entre guillemets pourcent D antislash N, virgule N parenthèse fermante point-virgule.');
});

test('C, HTML, CSS and JavaScript', () => {
  assert.equal(codeToSpeech('int *p = &x;', 'fr', { language: 'c' }), 'int étoile P égal et commercial X point-virgule.');
  assert.equal(codeToSpeech('n = head->next;', 'en', { language: 'c' }), 'N equals head arrow next semicolon.');
  assert.equal(codeToSpeech('<!DOCTYPE html>', 'fr', { language: 'html' }), 'doctype H T M L.');
  assert.equal(codeToSpeech('<meta charset="UTF-8">', 'fr', { language: 'html' }), 'balise meta, char set égal entre guillemets U T F tiret 8.');
  assert.equal(codeToSpeech('color: #ff0000; padding: 10px 1.5rem;', 'fr', { language: 'css' }),
    'color deux-points dièse F F 0 0 0 0 point-virgule padding deux-points 10 pixels 1 point 5 rem point-virgule.');
  assert.equal(codeToSpeech('transition: opacity 0.3s;', 'en', { language: 'css' }), 'transition colon opacity 0 point 3 seconds semicolon.');
  assert.equal(codeToSpeech('const total = a ?? 0;', 'fr', { language: 'js' }), "const total égal A double point d'interrogation 0 point-virgule.");
});

test('Linux and assembly', () => {
  assert.equal(codeToSpeech('kill -9 1234', 'fr', { language: 'bash' }), 'kill tiret 9 1234.');
  assert.equal(codeToSpeech('ps aux | grep nginx', 'fr', { language: 'bash' }), 'P S A U X pipe grep engine X.');
  assert.equal(codeToSpeech("mov eax, [esp+4]   ; premier argument", 'fr', { language: 'nasm' }),
    'move E A X virgule crochet ouvrant E S P plus 4 crochet fermant commentaire: premier argument.');
  assert.equal(codeToSpeech('lw $t0, 0($sp)   # charge', 'fr', { language: 'mips' }),
    'L W dollar T 0 virgule 0 parenthèse ouvrante dollar S P parenthèse fermante commentaire: charge.');
  assert.equal(codeToSpeech('0x7FFF 0b1011', 'en', { inline: true }), '0 X 7 F F F 0 B 1 0 1 1');
});

test('computer architecture: bases, units, Boolean algebra', () => {
  assert.equal(toSpeakable('$(1011)_2 = 11$ et $(1F)_{16} = 31$', 'fr'), '1 0 1 1 en base 2 égale 11 et 1 F en base 16 égale 31.');
  assert.equal(toSpeakable('16 Go de mémoire, 3,2 GHz, 100 Mbit/s, 10 ns, 1 Ko = 1024 o.', 'fr'),
    '16 gigaoctets de mémoire, 3,2 gigahertz, 100 mégabits par seconde, 10 nanosecondes, 1 kilooctet égale 1024 octets.');
  assert.equal(toSpeakable('The cache holds 32 KB at 4 GHz.', 'en'), 'The cache holds 32 kilobytes at 4 gigahertz.');
  // in an answer about logic gates, +, · and ⊕ are OR, AND and XOR, a bar is NOT
  assert.equal(toSpeakable('Pour la porte logique, $S = A \\oplus B$ et $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$.', 'fr'),
    'Pour la porte logique, S égale A ou exclusif B et non entre parenthèses A et B, égale non A ou non B.');
  assert.equal(toSpeakable('$\\overline{A \\cdot B}$', 'en', { logic: true }), 'not the quantity A and B.');
  // elsewhere, the same signs keep their usual meaning
  assert.equal(toSpeakable('$2 \\cdot 3 + 1 = 7$', 'fr'), '2 fois 3 plus 1 égale 7.');
});

// Web programming and Linux, as a lab solution is dictated (snippets written for these tests).
const dict = (code, language, lang = 'fr') => codeToSpeech(code, lang, { language, dictation: true })
  .replace(/^(?:Code en minuscules et sans accent, sauf si je le dis|Code in lower case unless I say capital)\. /, '');

test('HTML in dictation: every chevron, the page text in its own words, a pause before the attributes', () => {
  assert.equal(dict('<!DOCTYPE html>', 'html'), "chevron ouvrant point d'exclamation en majuscules doctype en minuscules H T M L chevron fermant.");
  assert.equal(dict('<h1>Bienvenue - Accueil</h1>', 'html'),
    'chevron ouvrant H 1 chevron fermant, majuscule Bienvenue espace tiret espace majuscule Accueil, chevron ouvrant slash H 1 chevron fermant.');
  assert.equal(dict('<ul id="liste"></ul>', 'html'),
    'chevron ouvrant U L, I D égal ouvrez les guillemets liste fermez les guillemets, chevron fermant, chevron ouvrant slash U L chevron fermant.');
  assert.equal(dict('<input type="text" required />', 'html'),
    'chevron ouvrant input, type égal ouvrez les guillemets text fermez les guillemets, required slash chevron fermant.');
  assert.equal(dict('<a href="page2.html">Suite</a>', 'html'),
    'chevron ouvrant A, H ref, en un seul mot, égal ouvrez les guillemets page 2 point H T M L fermez les guillemets, ' +
    'chevron fermant, majuscule Suite, chevron ouvrant slash A chevron fermant.');
  // outside dictation: shorter, for listening
  assert.equal(codeToSpeech('<h2>Mes loisirs</h2>', 'fr', { language: 'html' }), 'balise H 2, Mes loisirs, fin de balise H 2.');
  assert.equal(codeToSpeech('<p>Prix&nbsp;: 5 &euro;</p>', 'fr', { language: 'html' }), 'balise P, Prix espace insécable: 5 euros, fin de balise P.');
});

test('HTML: comments over several lines, and the JavaScript or CSS inside <script> and <style>', () => {
  assert.equal(dict('<!-- menu\n     du site -->\n<nav></nav>', 'html'),
    "chevron ouvrant point d'exclamation tiret tiret, menu, retour à la ligne. indentation de 5 espaces, du site, tiret tiret chevron fermant, " +
    'retour à la ligne. chevron ouvrant nav chevron fermant, chevron ouvrant slash nav chevron fermant.');
  assert.equal(codeToSpeech('<script>\n  let n = 0;\n  n--;\n</script>', 'fr', { language: 'html' }),
    'balise script, retour à la ligne. let N égal 0 point-virgule, retour à la ligne. N moins moins point-virgule, retour à la ligne. fin de balise script.');
  assert.equal(codeToSpeech('<style>\n  p { color: red; }\n</style>', 'fr', { language: 'html' }),
    'balise style, retour à la ligne. P accolade ouvrante color deux-points red point-virgule accolade fermante, retour à la ligne. fin de balise style.');
  assert.equal(dict('/* Titre\n   principal */\nh1 { }', 'css'),
    'slash étoile, majuscule Titre, retour à la ligne. indentation de 3 espaces, principal, étoile slash, retour à la ligne. ' +
    'H 1 accolade ouvrante accolade fermante.');
});

test('CSS: properties, units (1 pixel, 2 pixels), variables, selectors and !important', () => {
  assert.equal(dict('  border: 1px solid #3f51b5;', 'css'),
    'indentation de 2 espaces, border deux-points 1 P X solid dièse 3 F 5 1 B 5 point-virgule.');
  assert.equal(codeToSpeech('grid-template-columns: repeat(2, 1fr);', 'fr', { language: 'css' }),
    'grid tiret template tiret columns deux-points repeat parenthèse ouvrante 2 virgule 1 F R parenthèse fermante point-virgule.');
  assert.equal(codeToSpeech('color: var(--fond); margin: -4px auto;', 'fr', { language: 'css' }),
    'color deux-points var parenthèse ouvrante tiret tiret fond parenthèse fermante point-virgule margin deux-points moins 4 pixels auto point-virgule.');
  assert.equal(codeToSpeech('li:nth-child(odd) > a::after { color: red !important; }', 'fr', { language: 'css' }),
    'L I deux-points N T H tiret child parenthèse ouvrante odd parenthèse fermante supérieur A double deux-points after accolade ouvrante ' +
    "color deux-points red point d'exclamation important point-virgule accolade fermante.");
  assert.equal(codeToSpeech('box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);', 'fr', { language: 'css' }),
    'box tiret shadow deux-points 0 4 pixels 8 pixels R G B A parenthèse ouvrante 0 virgule 0 virgule 0 virgule 0 point 2 parenthèse fermante point-virgule.');
  assert.equal(codeToSpeech('transition: all 0.5s;', 'fr', { language: 'css' }), 'transition deux-points all 0 point 5 seconde point-virgule.');
});

test('JavaScript in dictation: comparisons, i--, the signs of !== and =>, ${…}, NaN, capitals after the name', () => {
  assert.equal(dict('if (n < 2 && n !== 0) {', 'javascript'),
    "if parenthèse ouvrante N inférieur à 2 double et commercial N point d'exclamation double égal 0 parenthèse fermante accolade ouvrante.");
  assert.equal(dict('i--;', 'javascript'), 'I moins moins point-virgule.');
  assert.equal(dict('const f = () => x;', 'javascript'),
    'const F égal parenthèse ouvrante parenthèse fermante égal supérieur X point-virgule.');
  assert.equal(dict('let t = `Total : ${n}`;', 'javascript'),
    'let T égal accent grave majuscule Total espace deux-points espace dollar accolade ouvrante N accolade fermante accent grave, point-virgule.');
  assert.equal(dict('if (isNaN(x)) {}', 'javascript'),
    'if parenthèse ouvrante is N a N, en un seul mot, avec N et N en majuscules, parenthèse ouvrante X parenthèse fermante parenthèse fermante ' +
    'accolade ouvrante accolade fermante.');
  assert.equal(dict('document.getElementById("res").textContent = "×";', 'javascript'),
    'document point get Element By I D, en un seul mot, avec E, B et I en majuscules, parenthèse ouvrante ouvrez les guillemets res ' +
    'fermez les guillemets, parenthèse fermante point text Content, en un seul mot, avec C en majuscule, égal ouvrez les guillemets ' +
    'signe multiplié fermez les guillemets, point-virgule.');
  // outside dictation: what the code means, for listening
  assert.equal(codeToSpeech('if (a != b) x = (y) => y;', 'fr', { language: 'js' }),
    'if parenthèse ouvrante A différent de B parenthèse fermante X égal parenthèse ouvrante Y parenthèse fermante flèche Y point-virgule.');
});

test('Linux: permissions digit by digit, redirections, special variables, ls -l lines', () => {
  assert.equal(codeToSpeech('chmod 755 script.sh', 'fr', { language: 'bash' }), 'C H mod 7 5 5 script point S H.');
  assert.equal(codeToSpeech('umask 022', 'fr', { language: 'bash' }), 'U mask 0 2 2.');
  assert.equal(codeToSpeech('find / -name "*.log" 2>/dev/null', 'fr', { language: 'bash' }),
    'find slash tiret name entre guillemets étoile point log, 2 supérieur slash dev slash null.');
  assert.equal(codeToSpeech('cd -', 'fr', { language: 'bash' }), 'C D tiret.');
  assert.equal(codeToSpeech('echo $? $# $1', 'fr', { language: 'bash' }), "echo dollar point d'interrogation dollar dièse dollar 1.");
  assert.equal(codeToSpeech('-rw-r--r-- 1 root root 220 .bashrc', 'fr', { language: 'bash' }),
    'tiret R W tiret R tiret tiret R tiret tiret 1 root root 220 point bash R C.');
  assert.equal(dict('#!/bin/bash', 'bash'), "dièse point d'exclamation slash bin slash bash.");
  assert.equal(dict('echo "Nombre de fichiers : $n"', 'bash'),
    'echo espace ouvrez les guillemets majuscule Nombre de fichiers espace deux-points espace dollar N fermez les guillemets.');
});

test('nothing is skipped: every sign of a lab solution is said', () => {
  const dropped = [];
  const code = 'p::before { content: "« → … »"; }\n/* © 2026 – ½ ¤ */\nlet s = a ≤ b;';
  codeToSpeech(code, 'fr', { language: 'css', dictation: true, onDrop: (c) => dropped.push(c) });
  assert.deepEqual(dropped, ['¤']);
});

test('voices: the code words for an English voice, the signs and the French text for a French one', async () => {
  const { stripVoices, VOICE } = await import('../src/js/codespeech.js');
  const line = 'liste.appendChild(item); // ajoute un élément';
  const mixed = codeToSpeech(line, 'fr', { language: 'javascript', voices: 'mixed' });
  assert.equal(mixed, `liste point ${VOICE.en}append Child ${VOICE.fr}parenthèse ouvrante ${VOICE.en}item ${VOICE.fr}parenthèse fermante ` +
    'point-virgule commentaire: ajoute un élément.');
  // the marks only choose the voice: the words are those of the all-French reading
  assert.equal(stripVoices(mixed), codeToSpeech(line, 'fr', { language: 'javascript' }));
  const parts = spokenParts('```javascript\n' + line + '\n```', 'fr', { codeVoice: 'mixed' });
  assert.deepEqual(parts[0].segments, [
    { text: 'liste point', lang: 'fr' }, { text: 'append Child', lang: 'en' }, { text: 'parenthèse ouvrante', lang: 'fr' },
    { text: 'item', lang: 'en' }, { text: 'parenthèse fermante point-virgule commentaire: ajoute un élément.', lang: 'fr' },
  ]);
  assert.equal(parts[0].text, stripVoices(mixed));
  // all in English, except the French comment
  const english = spokenParts('```javascript\n' + line + '\n```', 'fr', { codeVoice: 'english' });
  assert.deepEqual(english[0].segments, [
    { text: 'liste dot append Child open paren item close paren semicolon comment:', lang: 'en' },
    { text: 'ajoute un élément.', lang: 'fr' },
  ]);
  // an English answer keeps a French message in a French voice
  const en = spokenParts('Run `alert("Bonjour à tous")`.', 'en', { codeVoice: 'mixed' });
  assert.deepEqual(en[0].segments, [{ text: 'Run alert open paren in quotes', lang: 'en' }, { text: 'Bonjour à tous,', lang: 'fr' },
    { text: 'close paren.', lang: 'en' }]);
  // with no other voice needed, no segments
  assert.equal(spokenParts('Bonjour.', 'fr', { codeVoice: 'mixed' })[0].segments, undefined);
});

test('voices: marks never change the words, the dictation groups or the writing pauses', () => {
  const answers = [
    'Voici la page :\n```html\n<!DOCTYPE html>\n<html lang="fr">\n<head>\n    <meta charset="UTF-8">\n    <title>Accueil</title>\n' +
      '    <link rel="stylesheet" href="style.css">\n</head>\n<body>\n    <h1 class="titre">Bonjour</h1>\n    <script src="script.js"></script>\n' +
      '</body>\n</html>\n```',
    '```css\n.carte {\n    display: flex;\n    justify-content: space-between;\n    border-radius: 8px;\n}\n```',
    '```javascript\nfor (let i = 0; i < 10; i++) {\n    console.log(`Valeur : ${i}`);\n}\n```',
    'La fonction `document.querySelector("#menu")` renvoie le premier élément, puis `element.classList.toggle("ouvert")` change sa classe.',
    '```bash\nsudo apt install -y apache2 && sudo systemctl start apache2\nls -la /var/www/html | grep index\n```',
  ];
  for (const md of answers) {
    for (const dictation of [false, true]) {
      const plain = spokenParts(md, 'fr', { dictation });
      const voiced = spokenParts(md, 'fr', { dictation, codeVoice: 'mixed' });
      assert.deepEqual(voiced.map(({ segments, ...p }) => p), plain, md.slice(0, 30));
      for (const p of voiced) if (p.segments) assert.equal(p.segments.map((s) => s.text).join(' ').replace(/\s+([,.;:])/g, '$1'), p.text);
    }
  }
});
