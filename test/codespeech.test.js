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
    'sudo apt install tiret Y engine X, à la ligne. sudo system C T L status engine X.');
  assert.equal(fr('```bash\n$ chmod +x ./run.sh\n$ ./run.sh --dry-run | tee log.txt\n```'),
    'C H mod plus X point slash run point S H, à la ligne. point slash run point S H tiret tiret dry tiret run pipe tee log point T X T.');
  assert.equal(codeToSpeech('find . -name "*.py" -type f', 'fr', { inline: true }),
    'find point tiret name entre guillemets étoile point P Y, tiret type F');
  assert.equal(codeToSpeech('tar -xzvf archive.tar.gz -C /tmp', 'en', { inline: true }),
    'tar dash X Z V F archive dot tar dot G Z dash C slash T M P');
});

test('prompts are not read, comments are announced', () => {
  assert.equal(codeToSpeech('root@kali:~# nmap -sV 192.168.1.1', 'en'), 'N map dash S V 192 point 168 point 1 point 1.');
  assert.equal(codeToSpeech('>>> print(2 ** 10)  # 1024', 'en', { language: 'python' }),
    'print open paren 2 double star 10 close paren comment: 1024.');
});

test('programs: symbols by name, names split into words, strings and docstrings', () => {
  assert.equal(fr('```python\ndef add(a, b):\n    """Additionne deux nombres."""\n    return a + b\n```'),
    'def add parenthèse ouvrante A virgule B parenthèse fermante deux-points, à la ligne. docstring: Additionne deux nombres, à la ligne. return A plus B.');
  assert.equal(en('```python\nif i % 2 == 0:\n    print(f"{i} is even")\n```'),
    'if I mod 2 double equals 0 colon, new line. print open paren F in quotes open brace I close brace is even, close paren.');
  assert.equal(codeToSpeech('const getUserName = (user) => user.name;', 'fr', { language: 'js' }),
    'const get User Name égal parenthèse ouvrante user parenthèse fermante grosse flèche user point name point-virgule.');
  assert.equal(codeToSpeech('printf("Hello, world!\\n");', 'en', { language: 'c' }),
    'print F open paren in quotes Hello, world! backslash N, close paren semicolon.');
  assert.equal(codeToSpeech('SELECT nom FROM users ORDER BY nom;', 'fr', { language: 'sql' }),
    'select nom from users order by nom point-virgule.');
  assert.equal(fr('La méthode `self.get_value()` et `__init__`.'),
    'La méthode self point get tiret bas value parenthèses et double tiret bas init double tiret bas.');
});

test('HTML tags, headers and generics', () => {
  assert.equal(codeToSpeech('<img src="photo.jpg" alt="Photo" />', 'fr', { language: 'html' }),
    'balise img S R C égal entre guillemets photo point J P G, alt égal entre guillemets Photo, fin de balise.');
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
  const code = Array.from({ length: 90 }, (_, i) => `echo ${i}`).join('\n');
  assert.match(codeToSpeech(code, 'fr', { language: 'bash' }), /et 10 lignes de plus\.$/);
});

test('a new line is announced between the lines of a block', () => {
  assert.equal(codeToSpeech('ls\ncd /tmp', 'fr', { language: 'bash' }), 'L S, à la ligne. C D slash T M P.');
  assert.equal(codeToSpeech('ls\ncd /tmp', 'en', { language: 'bash' }), 'L S, new line. C D slash T M P.');
});

test('dictation: indentation and blank lines are said, code is read slowly line by line', () => {
  const py = 'def f(x):\n    if x > 0:\n        return x\n\n    return -x';
  assert.equal(codeToSpeech(py, 'fr', { language: 'python', dictation: true }),
    'Code en minuscules, sauf si je dis majuscule. ' +
    'def F parenthèse ouvrante X parenthèse fermante deux-points, à la ligne. 4 espaces, if X supérieur 0 deux-points, à la ligne. ' +
    '8 espaces, return X, à la ligne. ligne vide. 4 espaces, return moins X.');
  assert.equal(codeToSpeech('\tx = 1', 'en', { language: 'python', dictation: true }), 'Code in lower case unless I say capital. 1 tab, X equals 1.');
  const parts = spokenParts('```bash\nls\ncd /tmp\n```', 'fr', { dictation: true });
  assert.deepEqual(parts, [
    { text: 'Code en minuscules, sauf si je dis majuscule.', slow: true, pause: 4 },
    { text: 'L S, à la ligne.', slow: true, pause: 2.5 },
    { text: 'C D slash T M P.', slow: true, pause: 3 },
  ]);
  // in dictation the prose is read slowly too, with time to write it
  assert.deepEqual(spokenParts('Bonjour.', 'fr', { dictation: true }), [{ text: 'Bonjour.', slow: true, pause: 2 }]);
  assert.deepEqual(spokenParts('Bonjour.', 'fr'), [{ text: 'Bonjour.', slow: false, pause: 0 }]);
});

test('dictation: a beginner can type a C program exactly as heard', () => {
  const c = (code) => codeToSpeech(code, 'fr', { language: 'c', dictation: true }).replace(/^Code en minuscules, sauf si je dis majuscule\. /, '');
  // %d is lower case, DH is in capitals, printf is one word, the string's limits are said
  assert.equal(c('printf("Prix TTC : %.2f DH\\n", ttc);'),
    'print F, en un seul mot, parenthèse ouvrante ouvrez les guillemets majuscule Prix en majuscules T T C deux-points ' +
    'pourcent point 2 F en majuscules D H antislash N fermez les guillemets, virgule T T C parenthèse fermante point-virgule.');
  // the apostrophe in a message is typed too
  assert.equal(c('printf("%d n\'est pas premier", n);'),
    'print F, en un seul mot, parenthèse ouvrante ouvrez les guillemets pourcent D N apostrophe est pas premier fermez les guillemets, ' +
    'virgule N parenthèse fermante point-virgule.');
  // comments are said with their signs, not as the word "commentaire"
  assert.equal(c('/* Lire le prix */'), 'slash étoile, Lire le prix, étoile slash.');
  assert.equal(c('x = 1; // un'), 'X égal 1 point-virgule double slash, un.');
  // capitals and names in several pieces
  assert.equal(c('int getMax(int N);'), 'int get majuscule Max, en un seul mot, parenthèse ouvrante int majuscule N parenthèse fermante point-virgule.');
  assert.equal(c('#define MAX 100'), 'dièse define en majuscules max 100.');
  // outside dictation the same line stays short
  assert.equal(codeToSpeech('printf("%d\\n", n);', 'fr', { language: 'c' }),
    'print F parenthèse ouvrante entre guillemets pourcent D antislash N, virgule N parenthèse fermante point-virgule.');
});

test('C, HTML, CSS and JavaScript', () => {
  assert.equal(codeToSpeech('int *p = &x;', 'fr', { language: 'c' }), 'int étoile P égal et commercial X point-virgule.');
  assert.equal(codeToSpeech('n = head->next;', 'en', { language: 'c' }), 'N equals head arrow next semicolon.');
  assert.equal(codeToSpeech('<!DOCTYPE html>', 'fr', { language: 'html' }), 'doctype H T M L.');
  assert.equal(codeToSpeech('<meta charset="UTF-8">', 'fr', { language: 'html' }), 'balise meta charset égal entre guillemets U T F tiret 8.');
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
