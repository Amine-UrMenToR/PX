// Code, shell commands, file paths and URLs read aloud, in French or English, so that someone
// listening could type them back: symbols by their usual names ("tiret", "slash", "accolade
// ouvrante"), command-line flags letter by letter (-la → "tiret L A"), names split into words
// (getUserName → "get User Name", snake_case → "snake tiret bas case"), short consonant-only
// names spelled (ls → "L S", npm → "N P M"), one sentence per line.
//
// Voices: with `voices: 'mixed'` the code's English words (getElementById, border, display) are
// marked for an English voice while the signs, "retour à la ligne" and the indentation stay in the
// answer's language; with 'english' the whole code is said in English. Either way the prose found
// in code (comments, messages, the text of a web page) is said in its own language. The marks
// (VOICE.en, VOICE.fr: "from here on, this voice") are turned into voice segments by spokenParts.

export const VOICE = { en: '\uE00E', fr: '\uE00F' };
const VOICE_ANY = /[\uE00E\uE00F]/g;
/** Where a long dictated line may be cut to give the time to write (only asked for by spokenParts). */
export const BREAK = '\uE0D5';
export const stripVoices = (s) => String(s || '').replace(VOICE_ANY, '');

const WORDS = {
  fr: {
    open: { '(': 'parenthèse ouvrante', '[': 'crochet ouvrant', '{': 'accolade ouvrante' },
    close: { ')': 'parenthèse fermante', ']': 'crochet fermant', '}': 'accolade fermante' },
    pair: { '()': 'parenthèses', '[]': 'crochets', '{}': 'accolades' },
    pairLit: { '()': 'parenthèse ouvrante parenthèse fermante', '[]': 'crochet ouvrant crochet fermant', '{}': 'accolade ouvrante accolade fermante' },
    ops: {
      '===': 'triple égal', '!==': 'strictement différent de', '**=': 'puissance égal', '...': 'trois points',
      '==': 'double égal', '!=': 'différent de', '<=': 'inférieur ou égal à', '>=': 'supérieur ou égal à', '=>': 'flèche',
      '->': 'flèche', '::': 'double deux-points', '&&': 'double et commercial', '||': 'double barre verticale', '++': 'plus plus',
      '--': 'moins moins', '+=': 'plus égal', '-=': 'moins égal', '*=': 'fois égal', '/=': 'divisé égal', '%=': 'modulo égal',
      '**': 'double étoile', '<<': 'double inférieur', '>>': 'double supérieur', '..': 'point point', ':=': 'deux-points égal',
      '|>': 'pipe supérieur', '??': "double point d'interrogation", '?.': "point d'interrogation point",
    },
    // dictation: the signs as they are typed
    lit: { '!==': "point d'exclamation double égal", '!=': "point d'exclamation égal", '=>': 'égal supérieur', '->': 'tiret supérieur',
      '??': "point d'interrogation point d'interrogation" },
    // a comparison in a program: i < 10
    cmp: { '<': 'inférieur à', '>': 'supérieur à' },
    sym: {
      '=': 'égal', '+': 'plus', '<': 'inférieur', '>': 'supérieur', '|': 'barre verticale', '&': 'et commercial', '!': "point d'exclamation",
      '?': "point d'interrogation", ':': 'deux-points', ';': 'point-virgule', ',': 'virgule', '.': 'point', '@': 'arobase',
      '$': 'dollar', '#': 'dièse', '~': 'tilde', '^': 'accent circonflexe', '\\': 'antislash', '`': 'accent grave', '/': 'slash',
      '"': 'guillemet', "'": 'apostrophe', '-': 'tiret', '*': 'étoile', '%': 'pourcent', '_': 'tiret bas', '€': 'euros', '£': 'livres',
      '×': 'signe multiplié', '÷': 'signe divisé', '→': 'flèche', '←': 'flèche vers la gauche', '↑': 'flèche vers le haut',
      '↓': 'flèche vers le bas', '…': 'points de suspension', '«': 'guillemet ouvrant', '»': 'guillemet fermant', '°': 'degré',
      '©': 'copyright', '®': 'marque déposée', '™': 'trademark', '•': 'puce', '–': 'tiret', '—': 'tiret', '’': 'apostrophe',
      '‘': 'apostrophe', '“': 'guillemet', '”': 'guillemet', '·': 'point médian', '✓': 'coche', '✔': 'coche', '✗': 'croix',
      '✘': 'croix', '§': 'paragraphe', '²': 'exposant 2', '³': 'exposant 3', '±': 'plus ou moins', '≠': 'différent de',
      '≤': 'inférieur ou égal à', '≥': 'supérieur ou égal à', '¿': "point d'interrogation inversé", '¡': "point d'exclamation inversé",
      // signs of mathematics: the words they have in a formula
      '∪': 'union', '∩': 'inter', '∈': 'appartient à', '∉': "n'appartient pas à", '∋': 'contient', '⊂': 'est inclus dans', '⊆': 'est inclus ou égal à', '⊄': "n'est pas inclus dans",
      '⊃': 'contient', '⊇': 'contient ou égale', '∅': 'ensemble vide', '∀': 'pour tout', '∃': 'il existe', '∄': "il n'existe pas", '≈': 'environ égal à', '≃': 'environ égal à', '≡': 'est équivalent à',
      '√': 'racine carrée de', '∞': 'infini', '∑': 'somme', '∏': 'produit', '∫': 'intégrale', '∖': 'privé de', '⇒': 'implique', '⟹': 'implique', '⇐': 'est impliqué par',
      '⇔': 'si et seulement si', '⟺': 'si et seulement si', '↔': 'correspond à', '↦': 'a pour image', '⟶': 'flèche', '−': 'moins', '⋅': 'point médian', '∘': 'rond', '⊕': 'ou exclusif',
      '∧': 'et', '∨': 'ou', '¬': 'non', '⟨': 'chevron ouvrant', '⟩': 'chevron fermant', '≔': 'deux-points égal', '∣': 'barre verticale', '′': 'prime', '∗': 'étoile', '⋆': 'étoile', '½': 'un demi', '¼': 'un quart',
    },
    raised: 'exposant', lowered: 'indice',
    shellPipe: 'pipe',
    // a unit stuck to a number in code: 10px, 0.3s, 90deg (units1: one of them, 1px)
    units: { px: 'pixels', pt: 'points', s: 'secondes', ms: 'millisecondes', deg: 'degrés', rad: 'radians', turn: 'tours',
      fr: 'F R', '%': 'pour cent', em: 'E M', rem: 'rem', vh: 'V H', vw: 'V W', vmin: 'V min', vmax: 'V max', ch: 'C H',
      hz: 'hertz', khz: 'kilohertz', cm: 'centimètres', mm: 'millimètres', dpi: 'D P I', dppx: 'D P P X' },
    units1: { px: 'pixel', pt: 'point', s: 'seconde', ms: 'milliseconde', deg: 'degré', rad: 'radian', turn: 'tour',
      cm: 'centimètre', mm: 'millimètre' },
    singular: (v) => Math.abs(v) < 2,
    minus: 'moins', dash: 'tiret', star: 'étoile', times: 'fois', div: 'divisé par', percent: 'pourcent', modulo: 'modulo',
    under: 'tiret bas', dunder: 'double tiret bas', point: 'point', slash2: 'double slash', unaryMinus: 'moins',
    quoted: 'entre guillemets', single: 'entre apostrophes', backtick: 'entre accents graves', empty: 'chaîne vide',
    comment: 'commentaire', doc: 'docstring', shebang: 'shebang', more: 'et {n} lignes de plus',
    newLine: 'retour à la ligne', blank: 'ligne vide',
    indent: 'indentation de', indentElided: "indentation d'", spaces: '{n} espaces', spaces1: 'un espace', gap: 'espace',
    tabs: '{n} tabulations', tabs1: 'une tabulation', tabGap: 'tabulation', noGap: 'sans espace', nothing: 'rien',
    small: 'minuscule', allSmall: 'en minuscules', noAccent: 'sans accent', noApostrophe: 'sans apostrophe', fn: 'fonction',
    then: 'puis', zeros: '{n} zéros',
    // dictation: a sign, not the word it stands for
    typedSym: { '€': 'symbole euro', '£': 'symbole livre', '°': 'signe degré' },
    accents: { '\u0300': 'accent grave', '\u0301': 'accent aigu', '\u0302': 'accent circonflexe', '\u0308': 'tréma', '\u0327': 'cédille', '\u0303': 'tilde', '\u030A': 'rond' },
    ligatures: { 'ø': 'O barré', 'æ': 'A E liés', 'œ': 'O E liés', 'ß': 'eszett' },
    tree: { of: 'Arbre {i} sur {n}', folder: 'Le dossier {x} contient {n} éléments: {y}', folder1: 'Le dossier {x} contient 1 élément: {y}', top: '{n} éléments à la racine: {y}',
      node: '{x} a {n} fils: {y}', number: '{x} numéro {n}', index: 'indice', note: "Les numéros aident à suivre l'arbre, ils ne s'écrivent pas" },
    // dictation: everything a beginner needs to type the code exactly
    capital: 'majuscule', allCaps: 'en majuscules', oneWord: 'en un seul mot', finalS: 'avec S à la fin', and: 'et', or: 'ou',
    keys: { ctrl: 'Contrôle', alt: 'Alt', shift: 'Maj', cmd: 'Commande', esc: 'Échap', enter: 'Entrée', tab: 'Tab',
      space: 'Espace', backspace: 'Retour arrière', del: 'Suppr' },
    capsOne: 'avec {x} en majuscule', capsMany: 'avec {x} en majuscules',
    // (the second one when the block shows text with its accents: a page, what a program prints)
    codeIntro: 'Code en minuscules et sans accent, sauf si je le dis.', codeAccents: 'Code en minuscules et sans accent, sauf si je le dis.',
    textIntro: 'Code en minuscules, sauf si je dis majuscule, et texte avec ses accents normaux.', accented: 'avec accent', accentedAll: 'avec les accents',
    arrowRight: 'flèche vers la droite', endCommand: 'fin de la commande',
    quoteOpen: { '"': 'ouvrez les guillemets', "'": 'apostrophe', '`': 'accent grave' },
    quoteClose: { '"': 'fermez les guillemets', "'": 'apostrophe', '`': 'accent grave' },
    chevronOpen: 'chevron ouvrant', chevronClose: 'chevron fermant', triple: 'trois guillemets',
    lt: 'chevron ouvrant', gt: 'chevron fermant',
    marks: { '/*': 'slash étoile', '*/': 'étoile slash', '//': 'double slash', '#': 'dièse', '--': 'tiret tiret',
      ';': 'point-virgule', '@': 'arobase', "'": 'apostrophe', '<!--': "chevron ouvrant point d'exclamation tiret tiret",
      '-->': 'tiret tiret chevron fermant', '#!': "dièse point d'exclamation" },
    tag: 'balise', endTag: 'fin de balise', tagSelf: 'fin de balise', link: 'le lien',
    entities: { nbsp: 'espace insécable', lt: 'signe inférieur', gt: 'signe supérieur', amp: 'et commercial', quot: 'guillemet',
      apos: 'apostrophe', copy: 'copyright', reg: 'marque déposée', euro: 'euros', times: 'signe multiplié', hellip: 'points de suspension',
      laquo: 'guillemet ouvrant', raquo: 'guillemet fermant', eacute: 'é', egrave: 'è', ecirc: 'ê', agrave: 'à', ccedil: 'ç', deg: 'degré' },
  },
  en: {
    open: { '(': 'open paren', '[': 'open bracket', '{': 'open brace' },
    close: { ')': 'close paren', ']': 'close bracket', '}': 'close brace' },
    pair: { '()': 'parens', '[]': 'brackets', '{}': 'braces' },
    pairLit: { '()': 'open paren close paren', '[]': 'open bracket close bracket', '{}': 'open brace close brace' },
    ops: {
      '===': 'triple equals', '!==': 'strictly not equal to', '**=': 'power equals', '...': 'dot dot dot',
      '==': 'double equals', '!=': 'not equals', '<=': 'less than or equal to', '>=': 'greater than or equal to', '=>': 'arrow',
      '->': 'arrow', '::': 'double colon', '&&': 'double ampersand', '||': 'double pipe', '++': 'plus plus',
      '--': 'minus minus', '+=': 'plus equals', '-=': 'minus equals', '*=': 'times equals', '/=': 'divide equals', '%=': 'mod equals',
      '**': 'double star', '<<': 'double less than', '>>': 'double greater than', '..': 'dot dot', ':=': 'colon equals',
      '|>': 'pipe greater than', '??': 'double question mark', '?.': 'question mark dot',
    },
    lit: { '!==': 'exclamation mark double equals', '!=': 'exclamation mark equals', '=>': 'equals greater than', '->': 'dash greater than',
      '??': 'question mark question mark' },
    cmp: { '<': 'less than', '>': 'greater than' },
    sym: {
      '=': 'equals', '+': 'plus', '<': 'less than', '>': 'greater than', '|': 'pipe', '&': 'ampersand', '!': 'exclamation mark',
      '?': 'question mark', ':': 'colon', ';': 'semicolon', ',': 'comma', '.': 'dot', '@': 'at',
      '$': 'dollar', '#': 'hash', '~': 'tilde', '^': 'caret', '\\': 'backslash', '`': 'backtick', '/': 'slash',
      '"': 'quote', "'": 'apostrophe', '-': 'dash', '*': 'star', '%': 'percent', '_': 'underscore', '€': 'euros', '£': 'pounds',
      '×': 'multiplication sign', '÷': 'division sign', '→': 'arrow', '←': 'left arrow', '↑': 'up arrow', '↓': 'down arrow',
      '…': 'ellipsis', '«': 'open guillemet', '»': 'close guillemet', '°': 'degree', '©': 'copyright', '®': 'registered',
      '™': 'trademark', '•': 'bullet', '–': 'dash', '—': 'dash', '’': 'apostrophe', '‘': 'apostrophe', '“': 'quote', '”': 'quote',
      '·': 'middle dot', '✓': 'check mark', '✔': 'check mark', '✗': 'cross', '✘': 'cross', '§': 'section sign',
      '²': 'superscript 2', '³': 'superscript 3', '±': 'plus or minus', '≠': 'not equal to', '≤': 'less than or equal to',
      '≥': 'greater than or equal to', '¿': 'inverted question mark', '¡': 'inverted exclamation mark',
      '∪': 'union', '∩': 'intersection', '∈': 'is in', '∉': 'is not in', '∋': 'contains', '⊂': 'is a subset of', '⊆': 'is a subset of or equal to', '⊄': 'is not a subset of',
      '⊃': 'contains', '⊇': 'contains or equals', '∅': 'empty set', '∀': 'for all', '∃': 'there exists', '∄': 'there does not exist', '≈': 'approximately equal to', '≃': 'approximately equal to', '≡': 'is equivalent to',
      '√': 'square root of', '∞': 'infinity', '∑': 'sum', '∏': 'product', '∫': 'integral', '∖': 'minus', '⇒': 'implies', '⟹': 'implies', '⇐': 'is implied by',
      '⇔': 'if and only if', '⟺': 'if and only if', '↔': 'corresponds to', '↦': 'maps to', '⟶': 'arrow', '−': 'minus', '⋅': 'middle dot', '∘': 'composed with', '⊕': 'exclusive or',
      '∧': 'and', '∨': 'or', '¬': 'not', '⟨': 'open angle bracket', '⟩': 'close angle bracket', '≔': 'colon equals', '∣': 'vertical bar', '′': 'prime', '∗': 'star', '⋆': 'star', '½': 'one half', '¼': 'one quarter',
    },
    raised: 'superscript', lowered: 'subscript',
    shellPipe: 'pipe',
    units: { px: 'pixels', pt: 'points', s: 'seconds', ms: 'milliseconds', deg: 'degrees', rad: 'radians', turn: 'turns',
      fr: 'F R', '%': 'percent', em: 'E M', rem: 'rem', vh: 'V H', vw: 'V W', vmin: 'V min', vmax: 'V max', ch: 'C H',
      hz: 'hertz', khz: 'kilohertz', cm: 'centimeters', mm: 'millimeters', dpi: 'D P I', dppx: 'D P P X' },
    units1: { px: 'pixel', pt: 'point', s: 'second', ms: 'millisecond', deg: 'degree', rad: 'radian', turn: 'turn',
      cm: 'centimeter', mm: 'millimeter' },
    singular: (v) => v === 1,
    minus: 'minus', dash: 'dash', star: 'star', times: 'times', div: 'divided by', percent: 'percent', modulo: 'mod',
    under: 'underscore', dunder: 'double underscore', point: 'point', slash2: 'double slash', unaryMinus: 'minus',
    quoted: 'in quotes', single: 'in single quotes', backtick: 'in backticks', empty: 'empty string',
    comment: 'comment', doc: 'docstring', shebang: 'shebang', more: 'and {n} more lines',
    newLine: 'new line', blank: 'blank line',
    indent: 'indent', indentElided: '', spaces: '{n} spaces', spaces1: '1 space', gap: 'space', tabs: '{n} tabs', tabs1: '1 tab',
    blank1: 'one space', tabGap: 'tab', noGap: 'no space', nothing: 'nothing',
    small: 'lower-case', allSmall: 'in lower case', noAccent: 'no accent', noApostrophe: 'no apostrophe', fn: 'function',
    then: 'then', zeros: '{n} zeros',
    typedSym: { '€': 'euro sign', '£': 'pound sign', '°': 'degree sign' },
    accents: { '\u0300': 'grave accent', '\u0301': 'acute accent', '\u0302': 'circumflex', '\u0308': 'diaeresis', '\u0327': 'cedilla', '\u0303': 'tilde', '\u030A': 'ring' },
    ligatures: { 'ø': 'O slash', 'æ': 'A E ligature', 'œ': 'O E ligature', 'ß': 'sharp S' },
    tree: { of: 'Tree {i} of {n}', folder: 'The folder {x} contains {n} items: {y}', folder1: 'The folder {x} contains 1 item: {y}', top: '{n} items at the top: {y}',
      node: '{x} has {n} children: {y}', node1: '{x} has 1 child: {y}', number: '{x} number {n}', index: 'index', note: 'The numbers only help to follow the tree, they are not written' },
    capital: 'capital', allCaps: 'all caps', oneWord: 'one word', and: 'and', or: 'or',
    keys: { ctrl: 'Control', alt: 'Alt', shift: 'Shift', cmd: 'Command', esc: 'Escape', enter: 'Enter', tab: 'Tab',
      space: 'Space', backspace: 'Backspace', del: 'Delete' },
    capsOne: 'with a capital {x}', capsMany: 'with capitals {x}',
    codeIntro: 'Code in lower case unless I say capital.', codeAccents: 'Code in lower case and without accents, unless I say so.',
    textIntro: 'Code in lower case unless I say capital, and text with its usual accents.', accented: 'with its accent', accentedAll: 'with the accents',
    arrowRight: 'right arrow', endCommand: 'end of the command',
    quoteOpen: { '"': 'open quote', "'": 'single quote', '`': 'backtick' },
    quoteClose: { '"': 'close quote', "'": 'single quote', '`': 'backtick' },
    chevronOpen: 'less than', chevronClose: 'greater than', triple: 'triple quote',
    lt: 'open angle bracket', gt: 'close angle bracket',
    marks: { '/*': 'slash star', '*/': 'star slash', '//': 'double slash', '#': 'hash', '--': 'dash dash',
      ';': 'semicolon', '@': 'at', "'": 'apostrophe', '<!--': 'open angle bracket exclamation mark dash dash',
      '-->': 'dash dash close angle bracket', '#!': 'hash exclamation mark' },
    tag: 'tag', endTag: 'end tag', tagSelf: 'end of tag', link: 'the link',
    entities: { nbsp: 'non-breaking space', lt: 'less-than sign', gt: 'greater-than sign', amp: 'ampersand', quot: 'quote',
      apos: 'apostrophe', copy: 'copyright', reg: 'registered', euro: 'euros', times: 'multiplication sign', hellip: 'ellipsis',
      laquo: 'open guillemet', raquo: 'close guillemet', eacute: 'é', egrave: 'è', ecirc: 'ê', agrave: 'à', ccedil: 'ç', deg: 'degree' },
  },
};

// How common names are said. Anything not here: split into words, consonant-only names spelled.
const PRON = {
  tulpn: 'T U L P N', tulnp: 'T U L N P', tuln: 'T U L N',
  chmod: 'C H mod', chown: 'C H own', chgrp: 'C H group', mkdir: 'make dir', rmdir: 'remove dir', mkfs: 'make F S',
  systemctl: 'system C T L', journalctl: 'journal C T L', kubectl: 'kube C T L', sysctl: 'sys C T L', hostnamectl: 'hostname C T L',
  ifconfig: 'if config', iwconfig: 'I W config', iptables: 'I P tables', nmap: 'N map', wget: 'W get', rsync: 'R sync',
  lsusb: 'L S U S B', lspci: 'L S P C I', lsof: 'L S O F', dmesg: 'D message', fdisk: 'F disk', umount: 'U mount',
  useradd: 'user add', userdel: 'user del', usermod: 'user mod', groupadd: 'group add', groupdel: 'group del', passwd: 'pass W D',
  uname: 'U name', whoami: 'who am I', htop: 'H top', xargs: 'X args', nohup: 'no hup', sudo: 'sudo', etc: 'E T C', usr: 'U S R',
  sbin: 'S bin', ubuntu: 'ubuntu', debian: 'debian', fedora: 'fedora', centos: 'cent O S', macos: 'mac O S', ios: 'I O S',
  json: 'J S O N', jsonl: 'J S O N L', yml: 'Y M L', toml: 'T O M L', csv: 'C S V', pdf: 'P D F', svg: 'S V G', exe: 'E X E',
  id: 'I D', ip: 'I P', os: 'O S', io: 'I O', ui: 'U I', ux: 'U X', api: 'A P I', url: 'U R L', uri: 'U R I', cli: 'C L I',
  gui: 'G U I', utf: 'U T F', ascii: 'ascii', sql: 'S Q L', sqlite: 'S Q lite', mysql: 'my S Q L', postgres: 'postgres',
  stdin: 'S T D in', stdout: 'S T D out', stderr: 'S T D err', stdio: 'S T D I O', stdlib: 'S T D lib',
  kwargs: 'K W args', argv: 'arg V', argc: 'arg C', println: 'print L N', printf: 'print F', sprintf: 'S print F',
  fprintf: 'F print F', scanf: 'scan F', malloc: 'M alloc', calloc: 'C alloc', realloc: 'R E alloc', sizeof: 'size of',
  typedef: 'type def', usize: 'U size', isize: 'I size', py: 'P Y', npx: 'N P X', pnpm: 'P N P M',
  localhost: 'localhost', github: 'github', gitlab: 'gitlab', ssl: 'S S L', tls: 'T L S', dns: 'D N S', vpn: 'V P N',
  cpu: 'C P U', gpu: 'G P U', ram: 'RAM', usb: 'U S B', hdmi: 'H D M I', wifi: 'wifi', regex: 'regex', enum: 'enum',
  aux: 'A U X', mov: 'move', movl: 'move L', movq: 'move Q', movb: 'move B', movw: 'move W', lea: 'L E A',
  syscall: 'sys call', nop: 'no op', addi: 'add I', addiu: 'add I U', andi: 'and I', ori: 'or I', xori: 'xor I',
  subi: 'sub I', addu: 'add U', subu: 'sub U', multu: 'mult U', divu: 'div U', mfhi: 'M F high', mflo: 'M F low',
  venv: 'V env', nginx: 'engine X', sshd: 'S S H D', crontab: 'cron tab', bashrc: 'bash R C', zshrc: 'Z S H R C',
  // the web: tags, attributes, CSS functions and DOM names a voice would otherwise mangle
  li: 'L I', ul: 'U L', ol: 'O L', img: 'I M G', href: 'H ref', em: 'E M', tbody: 'T body', thead: 'T head', tfoot: 'T foot',
  iframe: 'I frame', textarea: 'text area', fieldset: 'field set', optgroup: 'opt group', figcaption: 'fig caption',
  colspan: 'col span', rowspan: 'row span', charset: 'char set', viewport: 'view port', stylesheet: 'style sheet',
  maxlength: 'max length', minlength: 'min length', usemap: 'use map', enctype: 'enc type', datetime: 'date time',
  frameborder: 'frame border', tabindex: 'tab index', srcset: 'src set', noscript: 'no script', blockquote: 'block quote',
  rgba: 'R G B A', hsla: 'H S L A', nowrap: 'no wrap', webkit: 'webkit', minmax: 'min max', calc: 'calc',
  onclick: 'on click', ondblclick: 'on double click', onload: 'on load', onchange: 'on change', oninput: 'on input',
  onsubmit: 'on submit', onfocus: 'on focus', onblur: 'on blur', onmouseover: 'on mouse over', onmouseout: 'on mouse out',
  onmouseenter: 'on mouse enter', onmouseleave: 'on mouse leave', onkeyup: 'on key up', onkeydown: 'on key down',
  onkeypress: 'on key press', onreset: 'on reset', onselect: 'on select', onresize: 'on resize', onscroll: 'on scroll',
  nan: 'N a N', isnan: 'is N a N', typeof: 'type of', instanceof: 'instance of', elif: 'el if', fi: 'F I', esac: 'E S A C',
  du: 'D U', env: 'E N V', umask: 'U mask', tty: 'T T Y', pid: 'P I D', ppid: 'P P I D', uid: 'U I D',
  gid: 'G I D', apt: 'apt', dnf: 'D N F', ssh: 'S S H', scp: 'S C P', cron: 'cron', chroot: 'C H root', lsblk: 'L S B L K',
};

// Said like other words than the ones typed: in dictation, letter by letter.
const TYPED_SPELL = new Set('mkdir rmdir mkfs chgrp dmesg mov movl movq movb movw nop mfhi mflo nginx'.split(' '));

const TYPED_PRON = { udp: 'U D P', icmp: 'I C M P', eth: 'E T H', jpeg: 'J P E G', inet: 'I N E T', vb: 'V B', ouvres: 'O U V R E S' };
// yylineno, noyywrap, dgram, qte, ctime, strcmp: spelled the first time
const ODD_NAME = /yy|^([^aeiou])\1|q(?!u)|^(?:c[bcdfgkmnpqstvz]|d[bcdfgklmnpqstvz]|f[bcdfgkmnpqstvz]|g[bcdfgkmpqstvz]|[jkv][bcdfgkmnpqstvz]|t[bcdfgklmnpqtvz]|p[bcdfgkmqtvz]|b[bcdfghkmnpqstvwz]|r[bcdfgklmnpqstvz]|l[bcdfgkmnpqstvz]|m[bcdfgklpqrstvz]|n[bcdfgklmpqrstvz])|^[^aeiouyàâäéèêëîïôöùûüœ\d]{6,}$/;
const isOdd = (part) => { const low = part.toLowerCase(); return low.length > 2 && ODD_NAME.test(low) && !has(PRON, low) && !has(TYPED_PRON, low) && !isSpelled(part) && !EN_WORDS.has(low); };

// French words that lose their accent in a program (perimetre): in dictation, said once for each.
const NO_ACCENT = new RegExp('^(?:(?:peri|para|kilo|centi|milli|dia)metre|parametre|caractere|numero|resultat|generateur|operateur|operande|etudiant|eleve|employe' +
  '|departement|prenom|annee|duree|entree|donnee|equipe|ecole|etat|etape|etiquette|derniere|premiere|deuxieme|troisieme|matiere|societe|quantite|qualite|capacite' +
  '|priorite|securite|unite|reponse|requete|evenement|frere|pere|mere|systeme|probleme|modele|methode|periode|categorie|chaine|boite|depot|deposer|decoder|demarrer' +
  '|arreter|creer|crediter|debiter|verifier|vehicule|medecin|medicament|ecrire|ecriture|lumiere|bibliotheque|etage|egalite|verite|salarie|cle|reseau|numerique' +
  '|transposee|inversee|triee|repertoire|energie|intensite|frequence|probabilite|esperance|ecart|mediane|melange|reserver|fenetre|foret' +
  '|geometrie|integrale|derivee|fonctionnalite|activite|identite|proprietaire|propriete|createur|ete|deja|apres|tres' +
  '|meme|etre|coordonnee|arrivee|depart|cree|regle|element|cout|debut|ecran|abonne|deverrouiller|velo|universite|degre|zero|refusee|operation|mystere|hote' +
  '|reservation|telephone|temperature|editeur|metier|reduction|adherent|representant|interet|depense|benefice|deplacement|deplacer|electrique' +
  '|specialite|eleveur|enonce|reel|carre|hopital|chomage|impot|pret|bareme|critere|litterature)s?$');

// English words a code name is made of. A name made only of these (getElementById, border,
// display) is said by an English voice when the code's words are English; other names
// (isPremier, nbEnfants) are said in the answer's language.
const EN_WORDS = new Set((
  // HTML
  'html head body title meta link script style div span header footer nav main section article aside figure caption form ' +
  'input button label select option textarea fieldset legend table row col colgroup image video audio source track picture ' +
  'canvas embed object area map strong small mark code pre quote cite abbr address time sub sup details summary dialog ' +
  'template slot base center font frame doctype ' +
  'href src alt class name type value placeholder required disabled checked selected readonly autofocus autocomplete action ' +
  'method target rel charset content lang dir width height span border cols rows max min step pattern multiple accept for ' +
  'poster controls autoplay loop muted preload use shape coords date datetime hidden draggable download media sizes set ' +
  'async defer role aria tab index view port sheet length enc ' +
  // CSS
  'color colour background size position repeat attachment clip origin radius collapse spacing margin padding top right ' +
  'bottom left family weight variant line letter word text align decoration indent shadow overflow wrap white space ' +
  'vertical display flex direction grow shrink basis justify items self order gap grid template columns areas auto column ' +
  'start end fit sizing opacity visibility cursor outline list z float clear transition transform animation duration ' +
  'delay timing function iteration count fill mode keyframes filter blur quotes counter increment reset layout empty cells ' +
  'none block inline relative absolute fixed sticky static middle baseline stretch between around evenly reverse bold ' +
  'bolder lighter normal italic oblique underline overline through solid dashed dotted double groove ridge inset outset ' +
  'visible scroll inherit initial unset transparent black white red green blue yellow orange purple pink gray grey brown ' +
  'cyan magenta lime navy teal silver gold maroon olive aqua fuchsia light dark sky steel coral salmon tomato violet indigo ' +
  'crimson khaki beige ivory lavender linear radial gradient to ease in out infinite alternate forwards backwards both ' +
  'pointer default uppercase lowercase capitalize disc circle square decimal sans serif monospace cursive fantasy arial ' +
  'helvetica verdana georgia times roman courier segoe hover focus active visited first last child nth odd even not of ' +
  'before after marker selection root important screen print all and only orientation landscape portrait import url ' +
  'var rgb hsl cover contain no box scale rotate translate skew deg webkit moz ' +
  // JavaScript and the DOM
  'let const return if else while do switch case break continue new this true false null undefined try catch finally ' +
  'throw extends super export from await yield delete void get document window console log error warn info alert prompt ' +
  'confirm parse int float number string boolean array math random floor ceil round sqrt pow abs fixed push pop shift ' +
  'unshift slice splice join split filter reduce each find includes sort concat keys values entries trim upper lower ' +
  'replace starts ends with char at substring substr element elements by tag query selector add event listener remove ' +
  'append child children create inner outer attribute toggle contains parent node next previous sibling click dbl change ' +
  'submit load key up down press mouse over enter leave move resize prevent stop propagation local session storage item ' +
  'json stringify interval request fetch then response promise resolve reject is finite location reload navigator user ' +
  'agent history back forward target current class name list prototype call apply bind args arguments callback handler ' +
  'is has can should will did on off ' +
  // everyday names in programs
  'my your our new old main app data info items user users names full age email mail password pass login logout sign ' +
  'register counter total sum average result results message msg errors success status btn field fields output update ' +
  'edit save submit cancel ok yes show hide open close render print read write file files path folder lists cell cells ' +
  'menu links page pages home about contact container wrapper card subtitle description price quantity amount product ' +
  'products cart customer client hello world test check valid invalid tmp temp foo bar baz icon logo photo picture ' +
  'enabled prev score level player game timer clock day month year hour minute second week today now name first second ' +
  'third one two three four five six seven eight nine ten zero hundred thousand table header footer content ' +
  'sidebar side device alpha dashboard front leading offset property pseudo theme mini multi semi sections classes params ' +
  'param props mode modes gold golden antique slate medium pale deep dim hot mint misty old rosy royal saddle sandy sea ' +
  'spring forest ghost lawn lemon chiffon honey dew indian floral corn flower silk cadet chartreuse chocolate azure bisque ' +
  'blanched almond burly wood fire brick gainsboro lace olive drab orchid papaya whip peach puff peru plum powder rebecca ' +
  'sienna snow tan thistle turquoise wheat smoke aquamarine moccasin navajo linen cream rose ' +
  // CSS colour names written as one word
  'aliceblue antiquewhite blanchedalmond blueviolet burlywood cadetblue cornflowerblue cornsilk darkblue darkcyan ' +
  'darkgoldenrod darkgray darkgrey darkgreen darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon ' +
  'darkseagreen darkslateblue darkslategray darkturquoise darkviolet deeppink deepskyblue dimgray dodgerblue firebrick ' +
  'floralwhite forestgreen ghostwhite goldenrod greenyellow honeydew hotpink indianred lavenderblush lawngreen lemonchiffon ' +
  'lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgrey lightgreen lightpink lightsalmon lightseagreen ' +
  'lightskyblue lightslategray lightsteelblue lightyellow limegreen mediumaquamarine mediumblue mediumorchid mediumpurple ' +
  'mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose ' +
  'navajowhite oldlace olivedrab orangered palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff ' +
  'powderblue rebeccapurple rosybrown royalblue saddlebrown sandybrown seagreen seashell skyblue slateblue slategray ' +
  'springgreen steelblue whitesmoke yellowgreen currentcolor ' +
  // Linux
  'install upgrade purge cache search grep echo cat touch tail less more uniq cut paste diff stat kill free tar zip unzip ' +
  'gzip curl ping traceroute service journal group groups help alias source which whereis hostname sleep watch exit ' +
  'reboot shutdown halt nano vim emacs bash shell boot dev lib mnt opt proc run srv sys tmp usr null zero home bin ' +
  'mount sort head find make dir own mod done jobs job man python node java awk sed syslog hosts host conf config read ' +
  'archive exists exist backup script logs'
).split(/\s+/).filter(Boolean));

// Words that tell French prose from English prose (comments, messages, page text).
const FR_HINTS = new Set(('le la les des du de un une est et pour dans avec sur par que qui ne pas au aux ce cette ces son ' +
  'ses nous vous il elle ils elles sont entre si sinon alors mais ou donc car tout tous toute toutes plus très bien aussi ' +
  'comme quand chaque votre vos notre nos leur leurs mon ma mes ton ta tes ici voici bonjour merci oui non nom prénom').split(' '));
const EN_HINTS = new Set(('the is are and of to with for this that your you it be from by an not or as at all can will has ' +
  'have was were does my our their its hello world please').split(' '));

/** The language of a bit of prose in code, or `fallback` when it cannot tell. */
function proseLang(text, fallback) {
  const s = String(text || '');
  if (/[àâçéèêëîïôûùüÿœæ]/i.test(s)) return 'fr';
  const words = s.toLowerCase().match(/\p{L}+/gu) || [];
  let fr = 0, en = 0;
  for (const w of words) { if (FR_HINTS.has(w)) fr++; if (EN_HINTS.has(w)) en++; }
  if (fr !== en) return fr > en ? 'fr' : 'en';
  if (words.length && words.every((w) => EN_WORDS.has(w))) return 'en';
  return fallback;
}

// Commands that make inline code read as a shell line ("tiret" for flags, "slash" for /).
const SHELL_COMMANDS = new Set(('ls cd pwd mkdir rmdir rm cp mv touch cat less more head tail grep egrep find locate sed awk ' +
  'sort uniq wc chmod chown chgrp sudo su apt apt-get apt-cache dpkg dnf yum pacman zypper snap flatpak brew pip pip3 pipx npm npx ' +
  'yarn pnpm git ssh scp sftp rsync curl wget tar zip unzip gzip gunzip ps top htop kill killall pkill df du free mount umount ' +
  'systemctl service journalctl ip ifconfig ping traceroute netstat ss nano vim vi nvim emacs echo printf export source alias ' +
  'history man which whereis whoami uname hostname date crontab useradd usermod userdel passwd groups ln docker podman kubectl ' +
  'make cmake gcc g++ clang python python3 node deno bun java javac go cargo rustc nc nmap tee xargs env exit clear reboot ' +
  'shutdown lsblk lsusb lspci fdisk mkfs dd bash sh zsh fish chsh tmux screen code open start dir cls type copy del ' +
  'diff patch file stat watch time sleep nohup jobs bg fg sysctl iptables ufw firewall-cmd openssl gpg base64 md5sum sha256sum ' +
  'cut tr umask groupadd chroot').split(' '));

const SHELL_LANGS = new Set(['bash', 'sh', 'shell', 'zsh', 'fish', 'console', 'terminal', 'shellsession', 'shell-session',
  'powershell', 'ps', 'ps1', 'pwsh', 'cmd', 'bat', 'batch', 'dockerfile', 'makefile', 'make', 'nginx', 'apache', 'ini', 'conf']);
const PROGRAM_LANGS = new Set(['python', 'py', 'python3', 'javascript', 'js', 'mjs', 'typescript', 'ts', 'jsx', 'tsx', 'java',
  'c', 'h', 'cpp', 'c++', 'cc', 'hpp', 'cs', 'csharp', 'c#', 'go', 'golang', 'rust', 'rs', 'php', 'ruby', 'rb', 'swift',
  'kotlin', 'kt', 'scala', 'dart', 'r', 'lua', 'perl', 'pl', 'matlab', 'octave', 'julia', 'haskell', 'hs', 'elixir', 'ocaml', 'vb', 'vba', 'lex', 'flex', 'yacc', 'bison']);
const MARKUP_LANGS = new Set(['html', 'htm', 'xml', 'svg', 'vue', 'svelte', 'xhtml']);
const HASH_COMMENTS = new Set([...SHELL_LANGS, 'python', 'py', 'python3', 'ruby', 'rb', 'perl', 'pl', 'r', 'yaml', 'yml',
  'toml', 'elixir', 'julia', 'text', 'txt', 'gitignore', 'properties']);
const SLASH_COMMENTS = new Set(['javascript', 'js', 'mjs', 'typescript', 'ts', 'jsx', 'tsx', 'java', 'c', 'h', 'cpp', 'c++',
  'cc', 'hpp', 'cs', 'csharp', 'c#', 'go', 'golang', 'rust', 'rs', 'php', 'swift', 'kotlin', 'kt', 'scala', 'dart', 'json5',
  'lex', 'flex', 'yacc', 'bison', 'jsonc', 'scss', 'less', 'sass', 'groovy', 'proto']);
const DASH_COMMENTS = new Set(['sql', 'mysql', 'postgresql', 'psql', 'sqlite', 'plsql', 'lua', 'haskell', 'hs', 'elm']);
// Assembly: which characters start a comment in each dialect.
const ASM_COMMENTS = {
  asm: ';', nasm: ';', masm: ';', x86: ';', x86asm: ';', assembly: ';', avr: ';', z80: ';', 6502: ';',
  mips: '#', riscv: '#', 'risc-v': '#', gas: '#', s: '#', att: '#',
  arm: '@', armasm: '@', aarch64: '//', arm64: '//',
};
// In assembly, register names and short mnemonics are spelled: eax → "E A X", jne → "J N E".
const REGISTER = /^(?:[re]?[abcd]x|[abcd][lh]|[re]?(?:si|di|sp|bp|ip)|[re]flags|r(?:[0-9]|1[0-5])[dwb]?|[xyz]mm\d{1,2}|cr[0-8]|[c-gs]s|[wx]\d{1,2}|sp|lr|pc|fp|xzr|wzr)$/i;
const ASM_SPELL = new Set(('je jne jz jnz jg jge jl jle ja jae jb jbe jc jnc jo js jmp jal jalr jr beq bne blt bgt ble bge bltz ' +
  'bgtz blez bgez beqz bnez slt slti sltu sll srl sra lui lb lbu lh lhu lw sb sh sw li la bl bx blx ldr str ldm stm cbz cbnz ' +
  'adr adrp lsl lsr asr ror cmp cmn tst teq mvn bic orr eor svc shl shr sar rcl rcr cwd cdq cbw imul idiv neg sete setne').split(' '));

const VOWEL = /[aeiouyàâäéèêëîïôöùûüœ]/i;
// Short capitals that are words, not acronyms (SQL keywords mostly): ORDER BY, IS NOT NULL.
const SHORT_WORDS = new Set(('by and or not as on in is set asc top all add end for if key max min sum avg row use new ' +
  'get put let var try out off due day may can has but own one two six ten yes no ok go do to of at up who why how').split(' '));
const OP_LIST = Object.keys(WORDS.en.ops).sort((a, b) => b.length - a.length);
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

function context(language, code) {
  const lang = String(language || '').toLowerCase().replace(/^\{?\.?/, '').replace(/[}\s].*$/, '');
  const firstLine = String(code || '').split('\n').map((l) => stripPrompt(l).text).find((l) => l.trim()) || '';
  const firstWord = (firstLine.trim().match(/^[\w.+-]+/) || [''])[0].toLowerCase();
  const prompted = /^[ \t]*(?:\$|PS [^>]*>|[\w.-]+@[\w.-]+:[^\s$#]*[$#]|>>>)\s/m.test(String(code || ''));
  const cron = /^(?:cron|crontab)$/.test(lang) || (!lang && /^\s*(?:[\d*][\d*,/-]*\s+){5}\S*[/a-z$]/.test(firstLine));
  const shell = cron || SHELL_LANGS.has(lang) || (!lang && (SHELL_COMMANDS.has(firstWord) || prompted));
  const program = PROGRAM_LANGS.has(lang);
  // Flex and Bison are often announced as C
  const yacc = /^(?:yacc|bison)$/.test(lang) || /^%(?:token|left|right|nonassoc|type|start|union)\b|\$\$ *=/m.test(String(code || ''));
  const lex = !yacc && (/^(?:lex|flex)$/.test(lang) || ((program || !lang) && /\byy(?:text|lex|lval)\b/.test(String(code || '')) && /^(?:%%\s*$|\S+[ \t]+\{)/m.test(String(code || ''))));
  return {
    shell,
    program,
    yacc, lex,
    ini: /^(?:nginx|apache|ini|conf|makefile|make|powershell|ps1?|pwsh)$/.test(lang),
    css: /^(?:css|scss|sass|less)$/.test(lang),
    vb: /^vba?$/.test(lang),
    script: /^(?:javascript|js|mjs|typescript|ts|jsx|tsx)$/.test(lang),
    // what a program prints: every space of it counts
    text: /^(?:|te?xt|plaintext|output|sortie)$/.test(lang) && !shell,
    // t1 = a + b, goto L2: instructions, not a print-out
    steps: !lang && /^[ \t]*(?:\w+[ \t]*:[ \t]*)?(?:if[ \t].{1,60}[ \t])?goto[ \t]+\w+[ \t]*$/m.test(String(code || '')),
    // =SI(B2>=10;"Admis";"Refusé"): a formula of Excel
    sheet: /^(?:excel|xlsx?|calc)$/.test(lang) || (!lang && /^\s*=\s*[-+(]*(?:[A-Z$\d"]|\[@)/.test(firstLine)),
    markup: MARKUP_LANGS.has(lang) || (!lang && /^\s*<\/?[a-z!][^>]*>/i.test(firstLine)),
    sql: DASH_COMMENTS.has(lang) && !['lua', 'haskell', 'hs', 'elm'].includes(lang),
    hash: HASH_COMMENTS.has(lang) || (!lang && shell),
    slash: SLASH_COMMENTS.has(lang) || (!lang && /^\s*\/\//.test(firstLine)),
    dash: DASH_COMMENTS.has(lang),
    asm: has(ASM_COMMENTS, lang) ? ASM_COMMENTS[lang] : null,
    vim: ['vim', 'vi', 'ex', 'viml'].includes(lang),
  };
}

/** Removes a terminal prompt ("$ ", "user@host:~$ ", ">>> ") from the start of a line. */
function stripPrompt(line) {
  const m = /^\s*(?:\$|PS [^>]*>|[\w.-]+@[\w.-]+:[^\s$#]*[$#]|>>>|\.\.\.)\s/.exec(line);
  return m ? { text: line.slice(m[0].length), prompt: true } : { text: line, prompt: false };
}

const spell = (w) => w.toUpperCase().split('').join(' ');

const isSpelled = (w) => (!VOWEL.test(w) && w.length <= 5) ||
  (w === w.toUpperCase() && /[A-Z]/.test(w) && w.length <= 3 && !SHORT_WORDS.has(w.toLowerCase()));

const GREEK = { α: 'alpha', β: 'bêta', γ: 'gamma', δ: 'delta', ε: 'epsilon', θ: 'thêta', λ: 'lambda', μ: 'mu', π: 'pi', ρ: 'rho', σ: 'sigma', φ: 'phi', ω: 'oméga', Σ: 'sigma', Δ: 'delta', Ω: 'oméga' };

/** One word-like part of a name: "get", "User", "ls", "API", "42". */
function wordPart(w, typed = false) {
  if (!w) return '';
  if (/^\d+$/.test(w)) return w;
  const low = w.toLowerCase();
  if (typed === true && TYPED_SPELL.has(low)) return spell(low);
  if (typed === true && has(TYPED_PRON, low)) return TYPED_PRON[low];
  if (has(PRON, low)) return PRON[low];
  if (w.length === 1) return GREEK[w] || w.toUpperCase();
  if (/^([a-z])\1+$/i.test(w) && w.length <= 4) return spell(w);       // vi's yy, gg, dd
  if (!VOWEL.test(w) && w.length <= 5) return spell(w);                 // ls, pwd, npm, src, tmp
  if (w === w.toUpperCase() && /[A-Z]/.test(w) && w.length <= 3 && !SHORT_WORDS.has(low)) return spell(w);   // API, URL, CPU
  if (w === w.toUpperCase()) return low;                                // SELECT, HOME: a word, not letters
  return w;
}

/** Letters one by one; with `mark` (dictation) capitals are announced: -C → "majuscule C". */
const spellCase = (w, L, mark) => w.split('').map((ch) => (mark && /[A-Z]/.test(ch) ? `${L.capital} ${ch}` : ch.toUpperCase())).join(' ');

/** The parts of a name: getElementById → get Element By Id; style4 → style 4 (underscores dropped). */
function rawParts(word) {
  return word.split(/_+/).filter(Boolean).flatMap((p) => p
    .replace(/([a-z\u00E0-\u00FF])([A-Z\u00C0-\u00DE])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/([A-Za-z])(\d)/g, '$1 $2')
    .replace(/(\d)([A-Za-z])/g, '$1 $2')
    .split(' ').filter(Boolean));
}

const pronIsWord = (said) => /(?:^|\s)[a-z]{2,}(?:\s|$)/.test(said);

/**
 * What a name is made of: 'en' (English words: getElementById, border), 'letters' (li, td, h1,
 * TTC: said letter by letter) or 'other' (isPremier, nombre: words of another language).
 */
export function nameKind(word) {
  const low = word.toLowerCase();
  if (has(PRON, low)) return pronIsWord(PRON[low]) ? 'en' : 'letters';
  let words = 0;
  for (const p of rawParts(word)) {
    const l = p.toLowerCase();
    if (/^\d+$/.test(p) || p.length === 1) continue;
    if (has(PRON, l)) { if (pronIsWord(PRON[l])) words++; continue; }
    if (isSpelled(p)) continue;                      // html, src, rgb: letters, said in the code's language
    if (EN_WORDS.has(l)) { words++; continue; }
    return 'other';
  }
  return words ? 'en' : 'letters';
}

// Names whose own mix of capitals is the usual one: NaN, isNaN.
const PRON_ANY_CASE = new Set(['nan', 'isnan']);

/** A name in code, as plain words: snake_case, camelCase, __dunder__, python3. */
function identifier(word, typed = false) {
  const low = word.toLowerCase();
  if (typed && TYPED_SPELL.has(low)) return spell(low);
  if (has(PRON, low) && (word === low || word === word.toUpperCase() || PRON_ANY_CASE.has(low))) return PRON[low];
  return word.split(/(_+)/).filter(Boolean).map((p) => {
    if (p[0] === '_') return p.length === 1 ? '\u0001' : p.length === 2 ? '\u0002' : Array(p.length).fill('\u0001').join(' ');
    return rawParts(p).map((w) => wordPart(w, typed)).join(' ');
  }).join(' ');
}

/** The same with the underscores said in L's words. */
const nameWords = (word, L, typed = false) => identifier(word, typed).replace(/\u0001/g, L.under).replace(/\u0002/g, L.dunder);

const list = (items, L) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${L.and} ${items[items.length - 1]}`);

// A French word written without its accents, from its spelling alone: an "e" that opens the word or a syllable (echanger,
// menage, crepes, depiler), or an ending that has one (quantite, annee, zoe). A few common words really are written so.
const BARE_ACCENT = /(?:^|[^aeiouyq])e(?:[bcdfgjklmnpqrstvz]|[bcdfgptv][lr]|[cpt]h|qu)[aeiouy]|(?:i[etr]|ti|ri|li|ni|ai)te$|(?:oe|ee|iere)$/;
const NO_BARE_ACCENT = /^(?:premier|recette|mesure|petite?|demand|semaine|menu|second|jeton|devis|devoir|devenir|devant|retour|retard|retir|recherch|recharg|remise|remarqu|remorqu|relation|relev|relat|regard|revenu|revenir|revoir|repos|redimension|mercredi|venir|tenir|cela|celui|cheval|chemin|chemise|besoin|genou|leçon|lecon|melon|niveau|autre|suite|limite|visite|site|traite|droite|ecrite|cette|vite|unite$|w?here|there|tee$|t?h?ree$|free|see$|employee)/;

const ACCENT = /[À-ÖØ-öø-ÿŒœ]/;

/** Said after a string, a comment or a line of text with accents, in a block whose rule is "sans accent". */
const accentsIn = (text, L, ctx) => (ctx.dictation && ctx.block && !ctx.told && !(ctx.accents && (ctx.page || ctx.text)) && ACCENT.test(text)
  ? (/\s/.test(text.trim()) ? L.accentedAll : L.accented) : '');

/** "sans accent", once for each name: perimetre is not typed "périmètre". In a block, where that is the rule, "avec accent" for the others. */
function accentNote(word, L, ctx) {
  if (!ctx.dictation) return '';
  if (ctx.block && !(ctx.accents && (ctx.page || ctx.text))) return ACCENT.test(word) && !ctx.told ? L.accented : '';
  if (!ctx.noted || L !== WORDS.fr || ACCENT.test(word)) return '';
  let note = '';
  if (langOfName(word, ctx) === 'en') return note;       // said with its English sounds
  for (const part of rawParts(word)) {
    const low = part.toLowerCase().replace(/s$/, '');
    if (!(NO_ACCENT.test(low) || (!ctx.prose && !ctx.text && !ctx.phrase && !/^\p{Lu}{2,}$/u.test(part) && BARE_ACCENT.test(low) && !NO_BARE_ACCENT.test(low))) || ctx.noted.has(low)) continue;
    ctx.noted.add(low);
    note = L.noAccent;
  }
  return note;
}

/**
 * A name as tokens to say. In dictation what a beginner could type wrong is said too: the
 * capitals ("majuscule Math", "en majuscules MAX", "get Element By I D, avec E, B et I en
 * majuscules") and, for a name said in several pieces, that it is one word ("print F, en un seul
 * mot"). The name itself is said whole, so a voice can say it naturally.
 */
function nameTokens(word, L, ctx) {
  // the terminal of a grammar is a word, the same one in a rule, a stack, an input
  if (ctx.letters && word === 'id') return [{ s: word, lang: null }];
  const spelled = ctx.dictation && TYPED_SPELL.has(word.toLowerCase());
  const lang = spelled ? null : ctx.prose && !isCodeLike(word) ? ctx.prose : langOfName(word, ctx);
  let name = nameWords(word, L, !!ctx.dictation), letters = '';
  if (ctx.dictation && rawParts(word).some(isOdd)) {
    // in a longer name only the odd part is spelled; alone, the letters follow the name, once
    if (rawParts(word).length > 1) name = word.split(/(_+)/).filter(Boolean).map((p) => (p[0] === '_' ? nameWords(p, L) : rawParts(p).map((x) => (isOdd(x) ? spell(x) : wordPart(x, true))).join(' '))).join(' ');
    else if (word.length <= 4) name = spell(word);
    else if (!ctx.noted || !ctx.noted.has(`abc ${word}`)) { if (ctx.noted) ctx.noted.add(`abc ${word}`); letters = spell(word); }
  }
  // (Excel reads =somme(a1:a3) like =SOMME(A1:A3): its capitals are not dictated)
  if (!ctx.dictation || (ctx.sheet && word === word.toUpperCase())) return [{ s: name, lang }];
  const tokens = [];
  const allCaps = word.length >= 2 && /\p{Lu}/u.test(word) && word === word.toUpperCase();
  let hint = '';
  if (allCaps) tokens.push({ s: L.allCaps, lang: null });
  else {
    const caps = [];
    let letters = 0;
    for (const p of word.split(/_+/).filter(Boolean).flatMap(rawParts)) {
      if (!/^\p{Lu}/u.test(p)) continue;
      if (p.length > 1 && p === p.toUpperCase()) { caps.push(wordPart(p)); letters += 2; } else { caps.push(p[0]); letters++; }
    }
    if (letters === 1 && /^\p{Lu}/u.test(word)) tokens.push({ s: L.capital, lang: null });            // majuscule Math
    else if (caps.length) hint = (letters === 1 ? L.capsOne : L.capsMany).replace('{x}', list(caps, L));
  }
  const pieces = name.split(' ').filter((p) => /\p{L}/u.test(p));
  const oneWord = !word.includes('_') && pieces.length > 1 && pieces.some((p) => p.length > 1);
  let after = [letters, oneWord ? L.oneWord : '', hint, accentNote(word, L, ctx)].filter(Boolean).join(', ');
  if (after && ctx.names && !ctx.names.twins.has(word.toLowerCase())) { if (ctx.names.said.has(word)) after = ''; else ctx.names.said.add(word); }
  // note and notes sound the same in French: said each time both are in the block; "Factures" alone in a string, once
  if (L.finalS && lang !== 'en' && ctx.names && /[^s]s$/i.test(word) && word.length > 2) {
    const key = `s ${word}`;
    if (ctx.names.plurals.has(word.toLowerCase()) || (ctx.loneString === word && word.length > 4 && nameKind(word) !== 'en' && !ctx.names.said.has(key))) {
      ctx.names.said.add(key);
      after = [after, L.finalS].filter(Boolean).join(', ');
    }
  }
  if (after) tokens.push({ s: `${name},`, lang }, { s: `${after},`, lang: null });
  else tokens.push({ s: name, lang });
  return tokens;
}

// Functions of a spreadsheet formula that are not read well letter by letter nor as one word
const SHEET_WORDS = {
  SI: 'si', ET: 'et', OU: 'ou', MAJUSCULE: 'majuscule', MINUSCULE: 'minuscule', NON: 'non', SIERREUR: 'si erreur', ENS: 'E N S', RECHERCHEV: 'recherche V', RECHERCHEH: 'recherche H',
  RECHERCHEX: 'recherche X', NBVAL: 'N B val', SOMMEPROD: 'somme prod', AUJOURDHUI: "aujourd'hui", STXT: 'S T X T', NBCAR: 'N B car',
  IF: 'if', AND: 'and', OR: 'or', NOT: 'not', IFERROR: 'if error', SUMIF: 'sum if', SUMIFS: 'sum ifs', COUNTIF: 'count if',
  COUNTIFS: 'count ifs', COUNTA: 'count A', AVERAGEIF: 'average if', AVERAGEIFS: 'average ifs', SUMPRODUCT: 'sum product',
  VLOOKUP: 'V lookup', HLOOKUP: 'H lookup', XLOOKUP: 'X lookup',
};

// A MAC address, or an IPv6 one (with "::", or its eight groups)
const HEX_ADDRESS = /^(?:[0-9A-Fa-f]{2}(?:[:-][0-9A-Fa-f]{2}){5}|(?=[0-9A-Fa-f:]*::|(?:[0-9A-Fa-f]{1,4}:){7})(?:[0-9A-Fa-f]{0,4}:){2,7}[0-9A-Fa-f]{0,4}(?:\/\d{1,3})?)(?![\p{L}\p{N}_:])/u;
function hexAddress(text, L) {
  const [address, prefix] = text.split('/');
  const said = address.split(/(::|:|-)/).filter(Boolean).map((p) => (p === '::' ? L.ops['::'] : p === ':' ? L.sym[':'] : p === '-' ? L.dash : spell(p))).join(' ');
  return prefix ? `${said} ${L.sym['/']} ${prefix}` : said;
}

/** abb, 0110: a word written with the letters of an exercise's alphabet, not a name nor a number. */
export const LANGUAGE_WORD = /^(?:[abc]{2,}|0[01]+|(?!10+(?!\d))[01]{4,})(?![\p{L}\p{N}_])/u;
// a|b, (a|b)*abb: the bar is a choice. In any other code (ls|wc) it keeps its name
const REGULAR = /^[\sa-d01()|*+?.ε]+$/;

/** A word that is code even inside prose: TP9, innerHTML, snake_case, API. */
const isCodeLike = (w) => /[\d_]/.test(w) || /\p{Ll}\p{Lu}/u.test(w) || (w.length >= 2 && /\p{Lu}/u.test(w) && w === w.toUpperCase());

function langOfName(word, ctx) {
  const kind = nameKind(word);
  if (kind === 'en') return 'en';
  if (kind === 'letters') return null;
  return ctx.textLang || null;
}

/** The digits after the point: 30000000000000004 → "3, puis 15 zéros, puis 4". */
function fraction(digits, L, typed) {
  const run = /0{4,}/.exec(digits);
  if (run) {
    const after = digits.slice(run.index + run[0].length);
    return [digits.slice(0, run.index), L.zeros.replace('{n}', String(run[0].length)), after && fraction(after, L, typed)].filter(Boolean).join(`, ${L.then} `);
  }
  return typed && digits.length > 6 ? digits.match(/.{1,3}/g).map(spell).join(', ') : digits;
}

/** The digits of 0x3F or #FF0000. Someone who writes hears which letters are capitals. */
function hexDigits(digits, L, typed) {
  const letters = digits.match(/[a-f]/gi) || [], capitals = letters.filter((c) => c < 'a').length;
  if (!typed || !capitals) return spell(digits);
  return capitals === letters.length && capitals > 1 ? `${spell(digits)} ${L.allCaps}` : spellCase(digits, L, true);
}

function number(text, L, typed = false) {
  if (/^0x[0-9a-f]+$/i.test(text)) return `0 ${text[1].toUpperCase()} ${/[A-F]/.test(text.slice(2)) && typed ? `${L.then} ` : ''}${hexDigits(text.slice(2), L, typed)}`;
  if (/^0[xbo][0-9a-f]+$/i.test(text)) return `0 ${spell(text.slice(1))}`;     // 0x1F → "0 X 1 F", 0b1011 → "0 B 1 0 1 1"
  if (typed && /^(?:0\d{3,}|\d{10,})$/.test(text)) return text.match(/.{1,3}/g).map(spell).join(', ');
  const parts = text.split('.');
  if (parts.length === 2) return `${parts[0]} ${L.point} ${fraction(parts[1], L, typed)}`;
  return parts.join(` ${L.point} `);                                  // 3.14, 1.2.3, 192.168.1.1
}

/** A URL without its https://: "example point com slash docs". Dictated, it is said whole. */
function url(text, L, ctx, out) {
  if (ctx.dictation) {
    const [, scheme, rest] = /^([^:]*):\/\/(.*)$/.exec(text);
    out.push({ s: `${scheme.length > 5 ? scheme : spell(scheme)} ${L.sym[':']} ${L.sym['/']} ${L.sym['/']}`, lang: null });
    return speakLine(rest, L, { ...ctx, shell: true, inUrl: true }, out);
  }
  const rest = text.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
  return speakLine(rest, L, { ...ctx, shell: true, inUrl: true }, out);
}

const isWordChar = (c) => !!c && /[\p{L}\p{N}_]/u.test(c);
// x₁, aⁿ, x²: small signs, which no voice says ("indice 1", "exposant N")
const SMALL = /[⁰¹²³⁴-⁹⁺⁻⁼ⁿⁱᵏᵐᵖᵗ₀-₉₊₋₌ₐ-ₜᵢⱼᵣᵤᵥ]/;
const RAISED = /^[⁰¹²³⁴-⁹⁺⁻⁼ⁿⁱᵏᵐᵖᵗ]+/, LOWERED = /^[₀-₉₊₋₌ₐ-ₜᵢⱼᵣᵤᵥ]+/;

// The context of prose found in code: comments, messages, the text of a page.
const proseCtx = (ctx, lang) => ({ ...ctx, program: false, shell: false, markup: false, hash: false, slash: false, dash: false,
  asm: null, inUrl: false, prose: lang, textLang: lang, state: { doc: null } });

/** Prose read naturally (not dictation): tags, entities and file names inside it said the code way. */
function proseNatural(text, L, ctx) {
  const plain = { ...ctx, voice: null, prose: null };
  return String(text)
    .replace(/&(#?\w+);/g, (_, e) => ` ${L.entities[e.toLowerCase()] || ''} `)
    .replace(/<(\/?)([a-z][a-z0-9]*)\s*\/?>/gi, (_, end, name) => ` ${end ? L.endTag : L.tag} ${nameWords(name, L)} `)
    .replace(CODE_IN_PROSE, (_, pre, code) => `${pre}${render(speakLine(code, L, { ...plain, program: false, markup: false }, []), plain)}`)
    .replace(/\s+/g, ' ')
    .trim();
}

/** `…${a + b}…`, $((n + 1)): the spaces of a calculation do not count. */
const openAt = (left, mark, close) => { const at = left.lastIndexOf(mark); return at >= 0 && left.indexOf(close, at) < 0; };

/** A word that nobody would join to the next one: letters only, said as a word ("fichiers", not "txt" nor "R 0"). */
const saidWhole = (w, ctx) => ((/^[aày]$/.test(w) && (ctx.text || ctx.prose)) || (ctx.str && w === 'du') ? true : w.length > 1 && !isSpelled(w) && !has(TYPED_PRON, w.toLowerCase()) && !(has(PRON, w.toLowerCase()) && !pronIsWord(PRON[w.toLowerCase()])));
/** Whether a space must be said: always, except between two plain words. Nothing said means no space. */
function spaceCounts(left, rest, ctx) {
  const a = /(?:^|[^\p{L}\p{N}_])(\p{L}+)$/u.exec(left.slice(-60)), b = /^(\p{L}+)(?![\p{N}_])/u.exec(rest.slice(0, 60));
  return !(a && b && saidWhole(a[1], ctx) && saidWhole(b[1], ctx));
}

/** Dictated spaces line[i..k): the words for them, or null when nothing needs to be said (or only between two letters). */
function saySpaces(line, i, k, L, ctx) {
  const run = line.slice(i, k), a = line[i - 1] || '', b = line[k] || '', rest = line.slice(k, k + 200), left = line.slice(Math.max(0, i - 400), i);
  const tabs = run.split('\t').length - 1;
  const counted = tabs === 1 && run.length === 1 ? L.tabGap : tabs === run.length ? L.tabs.replace('{n}', String(tabs)) : run.length === 1 ? L.gap
    : [tabs ? L[tabs === 1 ? 'tabs1' : 'tabs'].replace('{n}', String(tabs)) : '', L[run.length - tabs === 1 ? 'spaces1' : 'spaces'].replace('{n}', String(run.length - tabs))].filter(Boolean).join(` ${L.and} `);
  // a string: each space at an edge or beside a sign
  if (ctx.str) return openAt(left, '${', '}') ? null : run.length > 1 || tabs || ctx.classes || spaceCounts(left, rest, ctx) ? counted : null;
  if (!a || !b) return null;
  // the text of a page: beside a sign that is not a punctuation mark of a sentence, and before " :" or " !"
  if (ctx.page) return /[:;!?»]/.test(b) || a === '«' || [a, b].some((c) => has(L.sym, c) && !/[,.;:!?'’"«»]/.test(c)) ? L.gap : null;
  if (ctx.prose) return null;
  // between two tags, or between a tag and the text
  if (ctx.markup) return !ctx.state.inTag && (a === '>' || b === '<') ? L.gap : null;
  if (ctx.shell) return shellSpace(left, a, b, rest, L, ctx);
  // a selector: .a .b is not .a.b
  if (ctx.css) {
    const brace = line.indexOf('{');
    const selector = ctx.selector || (!/^\s*@/.test(line) && (brace >= 0 ? i < brace : /,\s*$/.test(line) && !line.includes(':')));
    return selector && !/[>+~,{(]/.test(a + b) ? L.gap : null;
  }
  if (ctx.text) {
    if (run.length > 1 || tabs) return counted;
    if (ctx.steps && !(isWordChar(a) && isWordChar(b))) return null;
    return spaceCounts(left, rest, ctx) ? L.gap : null;
  }
  // i++ + ++i is not i+++++i; "& _" goes on to the next line in VBA
  if ((ctx.program || (ctx.dictation && (/[-+]{2}$/.test(left) || /^[-+]{2}/.test(rest)))) && a === b && /[-+&]/.test(a)) return L.gap;
  if (ctx.vb && /^_\s*$/.test(rest)) return L.gap;
  return null;
}

/** A space in a command: always said, except between two plain words. Those of a calculation, $((a + b)), do not count. */
function shellSpace(left, a, b, rest, L, ctx) {
  if (ctx.ini || openAt(left, '((', '))')) return null;
  const token = /\S*$/.exec(left)[0];
  if (/[\w,]=$/.test(token)) return `${L.nothing}, ${L.gap},`;                  // o= file: an empty value
  return spaceCounts(left, rest, ctx) ? L.gap : null;
}

/** A character class ([a-zA-Z], [ \t]+, [eE]) at line[i], or null: t[i-1], [ -f x ] and [a, b] are not one. */
function classAt(line, i, ctx) {
  const m = /^\[(?:\\.|[^\]\\])+\]/.exec(line.slice(i, i + 200));
  if (!m) return null;
  if (ctx.regex) return m[0];
  if (ctx.prose && !ctx.str) return null;
  const body = m[0].slice(1, -1), before = line[i - 1] || '';
  if (/^\s.*\s$/.test(body) || /^\[|[^\\]\[/.test(body)) return null;
  if (ctx.program && (isWordChar(before) || before === ')')) return null;
  if (/(?:^|\D)0-9(?!\d)|(?:^|[^a-z])a-z(?![a-z])|(?:^|[^A-Z])A-Z(?![A-Z])/.test(body)) return m[0];
  if (ctx.program || ctx.sheet || isWordChar(before) || before === ')') return null;      // (=[@Masse]*2: a column)
  if (/(?:^|[^\p{L}\p{N}])(?:[a-z]-[a-z]|[A-Z]-[A-Z]|\d-\d)(?![\p{L}\p{N}])/u.test(body)) return m[0];
  if (/\\[tnrswd]/.test(body)) return m[0];
  for (const ch of body) if (/[a-z]/.test(ch) && body.includes(ch.toUpperCase()) && body.length <= 4) return m[0];
  if (/^\^./.test(body) && !/\s/.test(body)) return m[0];
  return /^[+*?{]/.test(line.slice(i + m[0].length)) && !/[\s,]|^\w+$/.test(body) ? m[0] : null;
}

/** One character by its name: "majuscule E accent aigu", "O barré", "espace", "tiret". */
function charName(ch, L, mixed) {
  if (/\p{L}/u.test(ch)) {
    const low = ch.toLowerCase(), split = low.normalize('NFD');
    const said = has(L.ligatures, low) ? L.ligatures[low] : [split[0].toUpperCase(), ...split.slice(1).split('').map((x) => L.accents[x] || '')].filter(Boolean).join(' ');
    return ch !== low ? `${L.capital} ${said}` : mixed ? `${L.small} ${said}` : said;
  }
  return ch === ' ' ? L.gap : ch === '\t' ? L.tabGap : L.sym[ch] || L.open[ch] || L.close[ch] || ch;
}

/** [A-Za-z_] → "crochet ouvrant majuscule A tiret majuscule Z, minuscule A tiret minuscule Z, tiret bas crochet fermant" */
function sayClass(text, L) {
  const body = text.slice(1, -1), mixed = /\p{Ll}/u.test(body.replace(/\\./g, '')) && /\p{Lu}/u.test(body.replace(/\\./g, ''));
  const items = (body.match(/\\.|[\s\S]/gu) || []).map((x) => (x.length > 1 && x[0] === '\\' ? `${L.sym['\\']} ${charName(x.slice(1), L, false)}` : charName(x, L, mixed)));
  let said = '';
  for (let k = 0; k < items.length; k++) {
    if (items[k + 1] === L.dash && k + 2 < items.length) {
      said += `${said && !said.endsWith(',') ? ',' : ''} ${items[k]} ${L.dash} ${items[k + 2]}${k + 3 < items.length ? ',' : ''}`;
      k += 2;
    } else said += ` ${items[k]}`;
  }
  return `${L.open['[']}${said} ${L.close[']']}`;
}

// a regular expression of JavaScript, or alone in backticks
const REGEX_LITERAL = /^\/(?![*/\s])((?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\[])+)\/([dgimsuvy]*)(?![\w/])/;

/** Where the pattern of a Flex rule ends: the first space outside "…" and […]. */
function patternEnd(line, from) {
  let shut = '';
  for (let k = from; k < line.length; k++) {
    const c = line[k];
    if (c === '\\') { k++; continue; }
    if (shut) { if (c === shut) shut = ''; } else if (c === '"') shut = '"'; else if (c === '[') shut = ']'; else if (/\s/.test(c)) return k;
  }
  return line.length;
}

/**
 * Speaks one line of code into `out` (tokens {s, lang}: lang 'en' / 'fr' for a word with its
 * own language, null for the signs and anything said in the code's language). ctx says which
 * conventions apply (comments, flags, "-" as a hyphen or a minus, "/" as a slash or a division).
 */
function speakLine(line, L, ctx, out = []) {
  const n = line.length;
  const st = ctx.state || (ctx.state = {});
  let i = 0;
  let spaced = true;           // whitespace (or the line start) before the current position
  let prev = '';               // kind of the previous token: word | num | close | op | ''
  let prevWord = '';
  // between two things that are written apart: a long line may pause here, and nowhere else
  const cut = () => { if (ctx.dictation && out.length) out[out.length - 1].cut = true; };
  const say = (s, kind = 'op', lang = null) => { if (s) out.push({ s, lang }); prev = kind; spaced = false; };
  // dictated code: where a space is, in `out` ("C P A point T X T" could be "cpa.txt")
  const typed = !!ctx.dictation && (!ctx.prose || !!ctx.str || !!ctx.page) && !ctx.inUrl;
  const first = out.length;
  const gaps = [];
  // a vi / ex command (:wq, :1,2d, :%s/a/b/g), not CSS (:root { font-size: 16px; })
  const exLine = !!ctx.vim || (/^\s*:/.test(line) && !ctx.markup && !/[{};]/.test(line));
  let capsAt = -1;             // where a name in capitals ends: MOV a, FROM t
  let capsOpen = false;        // after capitals said letter by letter (R 0), the next small letters are said to be small
  const sayName = (w) => {
    if (ctx.dictation) {
      const letters = /^(?:\p{L}|\d+)(?: (?:\p{L}|\d+))*$/u.test(nameWords(w, L, true));
      if (/^[a-z][a-z\d]*$/.test(w) && ((capsAt === out.length && w.length === 1) || (capsOpen && letters))) out.push({ s: w.replace(/\d/g, '').length === 1 ? L.small : L.allSmall, lang: null });
      capsOpen = letters && !ctx.sql && !ctx.sheet && /^[A-Z][A-Z\d]+$/.test(w);
    }
    for (const t of nameTokens(w, L, ctx)) out.push(t); prev = 'word'; spaced = false; prevWord = w.toLowerCase();
    if (/^[A-Z]{2,}$/.test(w)) capsAt = out.length;
  };
  const spaceAfter = (j) => j >= n || /\s/.test(line[j]);
  const proseOf = (text) => {
    const lang = proseLang(text, ctx.base);
    if (ctx.dictation) {
      const inner = { ...proseCtx(ctx, lang), page: !!ctx.markup && !st.block, noted: ctx.markup && !st.block ? ctx.noted : null };
      const note = accentsIn(text, L, inner);
      speakLine(text, L, note ? { ...inner, told: true } : inner, out);
      if (note) out.push({ s: `, ${note}`, lang: null });
    } else say(proseNatural(text, WORDS[lang], ctx), 'word', lang);
  };

  const small = SMALL.test(line);
  while (i < n) {
    const c = line[i];
    const rest = line.slice(i);

    // the rest of a /* … */ or <!-- … --> comment started on an earlier line
    if (st.block) {
      const end = rest.indexOf(st.block);
      const body = (end < 0 ? rest : rest.slice(0, end)).replace(ctx.dictation ? /^$/ : /^\s*\*+\s?/, '').trim();
      if (body) proseOf(body);
      if (end < 0) break;
      if (ctx.dictation) { say(','); say(L.marks[st.block]); }
      i += end + st.block.length;
      st.block = null;
      spaced = true;
      continue;
    }
    // inside <script> or <style>: JavaScript or CSS until the closing tag
    if (st.embedded && !new RegExp(`^<\\/${st.embedded}\\b`, 'i').test(rest)) {
      const close = rest.search(new RegExp(`<\\/${st.embedded}\\b`, 'i'));
      const code = close < 0 ? rest : rest.slice(0, close);
      if (code.trim()) {
        const inner = st.inner || (st.inner = { ...context(st.embedded === 'script' ? 'javascript' : 'css', ''), state: {} });
        speakLine(code, L, { ...ctx, ...inner, prose: null, state: inner.state }, out);
      }
      i += code.length;
      spaced = true;
      if (close < 0) break;
      continue;
    }
    // Flex: a name or a pattern, a space, then what it stands for or its action
    if (ctx.lex && i === 0 && !ctx.str && !ctx.prose && !st.inC) {
      if (/^%%\s*$/.test(line)) st.rules = (st.rules || 0) + 1;
      if (/^%\{/.test(line)) st.inC = true;
      const def = !st.rules && ctx.sections ? /^[A-Za-z_]\w*(?=[ \t]+\S)/.exec(line) : null;
      const end = def ? def[0].length : /^[^\s%]/.test(line) && (ctx.sections ? st.rules === 1 : /^\S.*\s\{/.test(line)) ? patternEnd(line, 0) : 0;
      if (end) {
        const regex = (t) => speakLine(t, L, { ...ctx, lex: false, regex: true, program: false, slash: false, state: {} }, out);
        if (def) sayName(def[0]); else regex(line.slice(0, end));
        i = end;
        while (i < n && /\s/.test(line[i])) i++;
        if (i < n && ctx.dictation) say(L.gap); else if (i < n) say(',');
        if (def) { regex(line.slice(i).trim()); i = n; }
        spaced = true;
        continue;
      }
    }
    if (ctx.lex && i === 0 && /^%\}/.test(line)) st.inC = false;
    if (/\s/.test(c)) {
      let k = i + 1;
      while (k < n && /\s/.test(line[k])) k++;
      if (typed && (i > 0 || ctx.str)) {
        const said = ctx.regex ? (k - i === 1 ? L.gap : L.spaces.replace('{n}', String(k - i))) : saySpaces(line, i, k, L, ctx);
        if (said) out.push({ s: said, lang: null });
        // ("%d n'est": the word is known)
        else if (out.length > first && !(ctx.str && line[i - 2] === '%' && /^[cdjlmnst]['’]\p{L}{2}/iu.test(line.slice(k, k + 4)))) gaps.push(out.length);
      }
      cut();
      spaced = true;
      i = k;
      continue;
    }

    // the text of a web page, between its tags: prose
    if (ctx.markup && !st.inTag && c !== '<') {
      const end = rest.indexOf('<');
      const text = (end < 0 ? rest : rest.slice(0, end)).trim();
      if (text) {
        say(',', 'op');
        proseOf(text);
        if (ctx.dictation && end >= 0 && /\s$/.test(rest.slice(0, end))) say(L.gap);
        say(',', 'op');
        prev = 'word';
      }
      i += end < 0 ? rest.length : end;
      continue;
    }

    let m = null;
    // [A-Za-z0-9], [ \t]+: each character by its name
    if (c === '[' && (m = classAt(line, i, ctx))) { say(sayClass(m, L), 'close'); if (!/^[+*?{]/.test(line.slice(i + m.length, i + m.length + 1))) cut(); i += m.length; continue; }
    if (c === '/' && (ctx.script || ctx.lone) && !ctx.str && !ctx.regex && prev !== 'num' && prev !== 'close' && (prev !== 'word' || prevWord === 'return') &&
        (m = REGEX_LITERAL.exec(rest)) && (ctx.script || (m[0].length === rest.length && /[[\\^$+*?(|]/.test(m[1])))) {
      say(L.sym['/']);
      speakLine(m[1], L, { ...ctx, regex: true, program: false, slash: false, script: false, state: {} }, out);
      say(L.sym['/'], 'word');
      if (m[2]) say(spell(m[2]), 'word');
      i += m[0].length;
      continue;
    }
    if (c === '\\' && i + 1 < n) {
      const e = line[i + 1];
      // \" does not open nor close a string
      if (/["'`]/.test(e)) { say(`${L.sym['\\']} ${L.sym[e]}`); i += 2; continue; }
      // \nTotal: the escape, then the word
      if ((ctx.str || ctx.regex) && /[A-Za-z]/.test(e) && !/^[A-Za-z]:\\/.test(line) && (ctx.escapes || ctx.regex || !/[a-z]/.test(line[i + 2] || ''))) {
        say(`${L.sym['\\']} ${charName(e, L, false)}`); i += 2; continue;
      }
    }
    // comments: the rest of the line, read as words
    if ((ctx.vb && c === "'") ||
        (ctx.asm && rest.startsWith(ctx.asm) && (spaced || i === 0)) ||
        (ctx.hash && c === '#' && spaced && line[i + 1] !== '!' && !ctx.inUrl) ||
        (ctx.slash && rest.startsWith('//') && (spaced || i === 0)) ||
        (ctx.dash && rest.startsWith('--') && spaced)) {
      const mark = (/^(?:\/\/|--|#|;|@|')/.exec(rest) || [''])[0];
      const text = rest.replace(/^(?:#+|\/\/+|--+|;+|@+|')\s*/, '').trim();
      // dictation: the comment's own signs, so a beginner types // or # rather than the word "commentaire"
      if (ctx.dictation) {
        say(`${L.marks[mark] || ''},`);
        const note = accentsIn(text, L, { ...ctx, text: false });
        if (text) speakLine(text, L, { ...proseCtx(ctx, proseLang(text, ctx.base)), told: !!note || ctx.told }, out);
        if (note) say(`, ${note}`);
      } else if (text) {
        const lang = proseLang(text, ctx.base);
        say(`${L.comment}:`);
        say(proseNatural(text, WORDS[lang], ctx), 'word', lang);
      }
      break;
    }
    // (not "$1"/* in a command, nor src/*.c)
    if (!ctx.str && !ctx.regex && ((rest.startsWith('/*') && !ctx.shell && (ctx.program || ctx.css || spaced)) || rest.startsWith('<!--'))) {
      const html = rest.startsWith('<!--');
      const end = html ? rest.indexOf('-->', 4) : rest.indexOf('*/', 2);
      const body = rest.slice(html ? 4 : 2, end < 0 ? undefined : end).replace(/^\s*\*+\s?/gm, '').trim();
      if (ctx.dictation) say(`${L.marks[html ? '<!--' : '/*']},`);
      else if (body) say(`${L.comment}:`);
      if (body) proseOf(body);
      if (ctx.dictation && end >= 0) say(`, ${L.marks[html ? '-->' : '*/']}`);
      if (end < 0) { st.block = html ? '-->' : '*/'; break; }
      i += end + (html ? 3 : 2);
      spaced = true;
      continue;
    }
    // #!/bin/bash
    if (i === 0 && rest.startsWith('#!')) { say(ctx.dictation ? L.marks['#!'] : L.shebang); i += 2; spaced = true; continue; }
    // """docstrings""" (Python): read as a sentence, possibly over several lines
    if (rest.startsWith('"""') || rest.startsWith("'''")) {
      const fence = rest.slice(0, 3);
      const end = rest.indexOf(fence, 3);
      const body = rest.slice(3, end < 0 ? undefined : end).trim();
      if (end < 0) st.doc = fence;
      if (ctx.dictation) say([L.triple, body, accentsIn(body, L, ctx), end < 0 ? '' : L.triple].filter(Boolean).join(', '), 'word', body ? proseLang(body, ctx.base) : null);
      else say(body ? `${L.doc}: ${body}` : L.doc, 'word', body ? proseLang(body, ctx.base) : null);
      i = end < 0 ? n : i + end + 3;
      continue;
    }
    if (small && (m = RAISED.exec(rest) || LOWERED.exec(rest))) {
      say(`${RAISED.test(c) ? L.raised : L.lowered} ${m[0].normalize('NFKD').match(/\d+|./gu).map((x) => L.sym[x] || x.toUpperCase()).join(' ')}`);
      i += m[0].length; continue;
    }
    // URLs
    if ((m = /^[a-z][a-z0-9+.-]*:\/\/[^\s'"<>()`]+/i.exec(rest))) { url(m[0], L, ctx, out); prev = 'word'; spaced = false; i += m[0].length; continue; }
    // ${VAR} → "dollar VAR" (in dictation its braces are said: they are typed)
    if (!ctx.dictation && (m = /^\$\{(\w+)\}/.exec(rest))) { say(L.sym.$); sayName(m[1]); i += m[0].length; continue; }
    // an apostrophe inside a word ("n'est", "don't") is not a string, but it is typed
    if (c === "'" && isWordChar(line[i - 1]) && (isWordChar(line[i + 1]) || ctx.prose)) { say(L.sym["'"]); i++; continue; }
    // strings
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < n && line[j] !== c) j += line[j] === '\\' ? 2 : 1;
      if (ctx.str && j >= n) { say(L.sym[c]); i++; continue; }              // '"': a quote alone
      if (c === "'" && isWordChar(line[i - 1]) && j >= n) { say(L.sym["'"]); i++; continue; }
      stringLiteral(line.slice(i + 1, Math.min(j, n)), c, L, ctx.markup && /\bclass\s*=\s*$/i.test(line.slice(Math.max(0, i - 20), i)) ? { ...ctx, classes: true } : ctx, out);
      cut();
      prev = 'word';
      spaced = false;
      i = Math.min(j + 1, n);
      continue;
    }
    // <!DOCTYPE html>
    if ((m = /^<!(doctype)\s+([\w-]+)\s*>/i.exec(rest))) {
      if (ctx.dictation) { say(`${L.lt} ${L.sym['!']}`); sayName(m[1]); if (/^[A-Z]+$/.test(m[1]) && /^[a-z]+$/.test(m[2])) say(L.allSmall); sayName(m[2]); say(L.gt); }
      else { say('doctype', 'word', 'en'); sayName(m[2]); }
      i += m[0].length;
      continue;
    }
    // #include <stdio.h> → "chevron ouvrant S T D I O point H chevron fermant"
    if (c === '<' && (m = /^<([\w./+-]+\.h(?:pp)?)>/.exec(rest))) {
      say(L.chevronOpen);
      speakLine(m[1], L, { ...ctx, program: false }, out);
      say(L.chevronClose, 'word');
      i += m[0].length;
      continue;
    }
    // HTML / XML tags (outside markup files only lower-case tag names: List<String> is not one)
    if (c === '<' && (m = /^<(\/?)([A-Za-z][\w:-]*)/.exec(rest)) &&
        (ctx.markup || (!ctx.program && /^<\/?[a-z][a-z0-9-]*(\s[^<>]*)?\/?>/.test(rest)))) {
      const closing = !!m[1];
      if (ctx.dictation) say(closing ? `${L.lt} ${L.sym['/']}` : L.lt);
      else say(closing ? L.endTag : L.tag);
      sayName(m[2]);
      i += m[0].length;
      // a pause between the tag's name and its attributes: "U L, I D égal…" is not "U L I D"
      if (!closing && /^\s+[^\s/>]/.test(line.slice(i))) say(',');
      if (closing) {
        const close = line.indexOf('>', i);
        if (ctx.dictation) say(`${L.gt},`);
        i = close < 0 ? n : close + 1;
        st.inTag = false;
        if (st.embedded && st.embedded === m[2].toLowerCase()) { st.embedded = null; st.inner = null; }
      } else {
        st.inTag = true;
        st.opening = m[2].toLowerCase();
      }
      continue;
    }
    if (st.inTag && rest.startsWith('/>')) { say(ctx.dictation ? `${L.sym['/']} ${L.gt},` : `${L.tagSelf},`); st.inTag = false; i += 2; spaced = true; continue; }
    if (st.inTag && c === '>') {
      if (ctx.dictation) { say(`${L.gt},`); cut(); }
      st.inTag = false;
      if (ctx.markup && (st.opening === 'script' || st.opening === 'style')) st.embedded = st.opening;
      i++;
      spaced = true;
      continue;
    }
    // HTML entities in page text: &nbsp; &lt;
    if (c === '&' && !ctx.dictation && (m = /^&(#?\w+);/.exec(rest)) && L.entities[m[1].toLowerCase()]) {
      say(L.entities[m[1].toLowerCase()], 'word');
      i += m[0].length;
      continue;
    }
    // CSS colours: #ff0000 → "dièse F F 0 0 0 0"
    if (c === '#' && (m = /^#([0-9a-f]{3,8})(?![\w-])/i.exec(rest)) && [3, 4, 6, 8].includes(m[1].length)) {
      say(`${L.sym['#']} ${hexDigits(m[1], L, !!ctx.dictation)}`, 'word');
      i += m[0].length;
      continue;
    }
    // 02:1A:2B:3C:4D:5E, 2001:db8::1/64: the digits of an address one by one, without "majuscule"
    if (/[0-9A-Fa-f:]/.test(c) && !isWordChar(line[i - 1]) && !/[[\]:.]/.test(line[i - 1] || '') && (m = HEX_ADDRESS.exec(rest)) && /\d|^[A-F:-]+$/i.test(m[0]) && !(m[0].startsWith('::') && line[i - 1])) {
      say(`${/\d\s$/.test(line.slice(0, i)) ? ', ' : ''}${hexAddress(m[0], L)}`, 'word');
      i += m[0].length;
      continue;
    }
    // (a|b)*abb, 0110: words of a language (a compilers course), letter by letter
    if (ctx.letters && !isWordChar(line[i - 1]) && !/\d[.,]$/.test(line.slice(0, i)) && (m = LANGUAGE_WORD.exec(rest) || (ctx.dictation && line.length < 80 && REGULAR.test(line) && /[*|()+]/.test(line) && /^[01]+/.exec(rest)))) { say(spell(m[0]), 'word'); i += m[0].length; continue; }
    if (ctx.letters && !ctx.dictation && c === '|' && REGULAR.test(line) && !/^\|+$/.test(line)) { say(L.or); i++; continue; }
    // %-10s, %6.2f, %05d: characters, not a measure
    if (c === '%' && !/\d/.test(line[i - 1] || '') && (m = /^%([-+#0]*)(\d*)(?:(\.)(\d*|\*))?((?:hh?|ll?|[Lzjt])?[A-Za-z])/.exec(rest)) && (m[1] || m[2] || (m[3] && (m[4] || !/[A-Za-z]/.test(rest[m[0].length] || ''))))) {
      say([L.sym['%'], ...m[1].split('').map((f) => L.sym[f] || f), m[2], m[3] ? L.point : '', m[4] === '*' ? L.star : m[4], spellCase(m[5], L, true)].filter(Boolean).join(' '), 'word');
      i += m[0].length;
      continue;
    }
    // 0,05 in a formula is one number, not two arguments: nothing may come between its halves
    if (ctx.sheet && !isWordChar(line[i - 1]) && (m = /^(\d+),(\d+)(?![\d,])/.exec(rest))) {
      say(`${m[1]} ${L.sym[',']} ${m[2]}`, 'num'); i += m[0].length; continue;
    }
    // numbers (not the digits inside a name like python3), with a unit stuck to them: 10px, 0.3s
    if ((m = /^(?:0x[0-9a-f]+|0b[01]+|0o[0-7]+|\d+(?:\.\d+)*)/i.exec(rest)) && !isWordChar(line[i - 1])) {
      // chmod 755, umask 022: digit by digit
      const modes = ctx.shell && /^[0-7]{3,4}$/.test(m[0]) && (prevWord === 'chmod' || prevWord === 'umask');
      // two addresses in a row: a pause between them
      if (!ctx.dictation && prev === 'num' && spaced && /\.\d+\./.test(m[0])) say(',');
      say(modes ? m[0].split('').join(' ') : number(m[0], L, !!ctx.dictation), 'num', ctx.prose || null);   // in a French comment, a French number
      i += m[0].length;
      // (not in a vi command: in :10,20s/a/b/ the s is "substitute", not seconds)
      // (to someone who types, 4px is "4 P X")
      const unit = !exLine && !ctx.dictation && /^[a-z%]+(?![\w-])/i.exec(line.slice(i));
      const key = unit && unit[0].toLowerCase();
      const word = key && has(L.units, key) && (L.singular(parseFloat(m[0])) && has(L.units1, key) ? L.units1[key] : L.units[key]);
      if (word) { say(word, 'word'); i += unit[0].length; }
      continue;
    }
    // permissions: -rwxr-xr--, drwxr-x---, rwxr-xr-x: letter by letter, "tiret" for each -, never "moins"
    if (spaced && (m = /^[-dlcbps]?[-r][-w][-xsStT][-r][-w][-xsStT][-r][-w][-xtT](?![\w-])/.exec(rest)) && /[rwx]/.test(m[0])) {
      say(m[0].split('').map((ch) => (ch === '-' ? L.dash : /[ST]/.test(ch) ? `${L.capital} ${ch}` : ch.toUpperCase())).join(' '), 'word');
      i += m[0].length;
      continue;
    }
    // date "+%Y%m%d", printf "%X": the letter's case is its meaning (%M minutes, %m month)
    if (c === '%' && (m = /^%([A-Za-z])(?![A-Za-z])/.exec(rest)) && /[A-Z]/.test(m[1])) {
      say(`${L.sym['%']} ${L.capital} ${m[1]}`, 'word');
      i += m[0].length;
      continue;
    }
    // command-line flags: -la, --force, --dry-run, -rwxr-xr-x
    if (c === '-' && spaced && (ctx.shell || prev === 'word') && !ctx.program && !ctx.asm && !ctx.prose &&
        (m = /^(--?)([A-Za-z][\w-]*|\d+(?![\w.]))/.exec(rest))) {                  // also kill -9
      const dashes = m[1].length === 2 ? `${L.dash} ${L.dash}` : L.dash;
      say(dashes);
      // --dry-run and find's -name are words; -la, -xzvf, -it are letters
      const parts = m[2].split('-');
      parts.forEach((p, k) => {
        if (k) say(L.dash);
        if (!p) return;
        if (m[1].length === 2 || (p.length >= 4 && VOWEL.test(p))) sayName(p);
        // flags are case-sensitive (grep -E is not grep -e): a capital is always announced
        else say(spellCase(p, L, true), 'word');                        // tar -C: "tiret majuscule C"
      });
      prev = 'word';
      i += m[0].length;
      continue;
    }
    // names (in assembly, registers and short mnemonics are spelled)
    if ((m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(small ? rest.split(SMALL, 1)[0] : rest))) {
      if (ctx.sheet && has(SHEET_WORDS, m[0])) {
        let said = SHEET_WORDS[m[0]];
        if (ctx.dictation && m[0] === 'AUJOURDHUI') { say(`aujourdhui, ${L.noApostrophe},`, 'word'); i += m[0].length; continue; }
        if (ctx.dictation ? /^(?:ET|OU|AND|OR|M[AI][JN]USCULE)$/.test(m[0]) : /USCULE$/.test(m[0])) { say(`${L.fn} ${said}`, 'word'); i += m[0].length; continue; }
        say(ctx.dictation && /\p{L}{2,}/u.test(said) && said.includes(' ') ? `${said}, ${L.oneWord},` : said, 'word');
        i += m[0].length;
        continue;
      }
      const asmSpell = ctx.asm && (REGISTER.test(m[0]) || ASM_SPELL.has(m[0].toLowerCase()));
      if (asmSpell) say(spell(m[0]), 'word');
      else if (ctx.prose && !isCodeLike(m[0])) {
        if (ctx.dictation && /^\p{Lu}/u.test(m[0])) say(L.capital);
        // "js", "css" in a sentence: letters, no voice can say them as a word
        const note = accentNote(m[0], L, ctx);
        const low = m[0].toLowerCase();
        say((!VOWEL.test(m[0]) && m[0].length <= 5) || (ctx.dictation && /^([a-z])\1{1,3}$/.test(low)) ? spell(m[0]) : ctx.dictation && has(TYPED_PRON, low) ? TYPED_PRON[low] : m[0], 'word', ctx.prose);
        if (note) say(`, ${note},`, 'word');
      } else sayName(m[0]);
      i += m[0].length;
      continue;
    }
    // empty pairs: (), [], {}
    if ((c === '(' || c === '[' || c === '{') && L.pair[c + line[i + 1]]) {
      say((ctx.dictation ? L.pairLit : L.pair)[c + line[i + 1]], 'close');
      i += 2;
      continue;
    }
    if (L.open[c]) { say(L.open[c]); i++; continue; }
    if (L.close[c]) { say(L.close[c], 'close'); if ((ctx.regex || ctx.sheet) && !/[+*?{]/.test(line[i + 1] || '')) cut(); i++; continue; }
    // a backslash at the end continues the line: nothing to say to someone who only listens
    if (c === '\\' && line.slice(i + 1).trim() === '' && !ctx.prose && !ctx.str && !ctx.regex && !ctx.dictation) break;

    const before = spaced;
    const operand = prev === 'word' || prev === 'num' || prev === 'close';
    // "--": i-- in a program, --main-color in CSS, the end of options in a shell
    if (rest.startsWith('--')) {
      say(ctx.program ? L.ops['--'] : `${L.dash} ${L.dash}`);
      i += 2;
      continue;
    }
    // "-": a hyphen inside names (sites-available, apt-get, utf-8) and in prose, else minus
    if (c === '-' && !rest.startsWith('->') && !rest.startsWith('-=')) {
      const hyphen = ctx.prose || ctx.regex || (ctx.sheet && ctx.str && ctx.dictation) || (ctx.shell && !ctx.program) || (!before && operand && isWordChar(line[i + 1]) && !ctx.program && !ctx.sheet);
      say(hyphen ? L.dash : operand ? L.minus : L.unaryMinus);
      i++;
      continue;
    }
    if (c === '/' && !rest.startsWith('//') && !rest.startsWith('/=')) {
      say(ctx.program && before && spaceAfter(i + 1) && operand ? L.div : L.sym['/']);
      i++;
      continue;
    }
    if (c === '*' && !rest.startsWith('**') && !rest.startsWith('*=')) {
      say(ctx.program && !ctx.yacc && !ctx.lex && before && spaceAfter(i + 1) && operand ? L.times : ctx.letters && ctx.dictation && /\w/.test(line[i - 1] || '') && /[\w(]/.test(line[i + 1] || '') && line.length < 80 && REGULAR.test(line) ? `${L.star},` : L.star);
      i++;
      continue;
    }
    if (c === '%' && !rest.startsWith('%=')) {
      say(ctx.program && before && spaceAfter(i + 1) && operand ? L.modulo : L.percent);
      i++;
      continue;
    }
    if (rest.startsWith('//')) { say(L.slash2); i += 2; continue; }
    const op = OP_LIST.find((o) => rest.startsWith(o));
    if (op) { say((ctx.dictation && ((ctx.str || ctx.text || ctx.sheet || ctx.regex) && /^[<>]=$/.test(op) ? `${L.sym[op[0]]} ${L.sym['=']}` : L.lit[op])) || L.ops[op]); i += op.length; continue; }
    // a comparison in a program: i < 10 → "I inférieur à 10"
    if ((c === '<' || c === '>') && ctx.program && before && spaceAfter(i + 1) && operand) { say(L.cmp[c]); i++; continue; }
    // the same in a sentence (`n < 1`, `i > n`), where no language says whether it is a program:
    // a one-letter variable and a number or another one, which is never a redirection
    if ((c === '<' || c === '>') && !ctx.shell && /(?:^|[^\w.$-])[A-Za-z]\s*$/.test(line.slice(0, i)) && /^\s*(?:-?\d+(?:[.,]\d+)?|[A-Za-z])(?![\w./])/.test(line.slice(i + 1))) {
      say(L.cmp[c]); i++; continue;
    }
    if (c === '|' && ctx.shell) { say(L.shellPipe); i++; continue; }
    // x=1 in a script: with spaces it would be another command
    if (c === '=' && typed && ctx.shell && !ctx.ini && ctx.noted && !ctx.noted.has('=') && /^\s*(?:export\s+|local\s+)?[A-Za-z_]\w*$/.test(line.slice(0, i)) && !spaceAfter(i + 1)) {
      ctx.noted.add('=');
      say(`${L.sym[c]}, ${L.noGap},`); i++; continue;
    }
    if (ctx.dictation && L.typedSym[c]) { say(L.typedSym[c]); i++; continue; }
    if (L.sym[c]) { say(ctx.dictation && ctx.str && c === '→' ? L.arrowRight : L.sym[c]); if (c === ',' || c === ';' || (c === '&' && ctx.sheet)) cut(); i++; continue; }
    if (ctx.onDrop && !/[\p{Extended_Pictographic}\u200d\ufe0f]/u.test(c)) ctx.onDrop(c);
    i++;                       // anything else (emoji, box-drawing) is not spoken
  }
  // "C P espace A point T X T": said only between two things read letter by letter, or digits
  for (const at of gaps.reverse()) {
    if (at >= out.length) continue;
    const next = out[at].s === L.allCaps && at + 1 < out.length ? out[at + 1].s : out[at].s;
    if (/(?:^|\s)(?:\p{Lu}|\d+)$/u.test(out[at - 1].s) && /^(?:\p{Lu}|\d+|(?:majuscule|capital|minuscule|lower-case) \p{Lu})(?:\s|$)/u.test(next)) {
      out.splice(at, 0, { s: L.gap, lang: null, cut: true });
      out[at - 1].cut = false;
    }
  }
  return out;
}

function stringLiteral(body, quote, L, ctx, out) {
  ctx = { ...ctx, str: true, page: false, escapes: ctx.program || ctx.shell || ctx.escapes || ctx.script };
  const inner = { ...ctx, css: false, script: false, program: false, hash: false, slash: false, dash: false, asm: null, markup: false, state: {} };
  // a sentence ("Hello, world!") is read as words; a file name, path, URL or code as code
  // (a single token is text only if it is a plain lower-case word: "UTF-8" or "photo.jpg" is read as code)
  const tail = ctx.dictation ? null : /(?:\\[ntr0])+$/.exec(body);
  const core = tail ? body.slice(0, -tail[0].length) : body;
  // (one word, "stylesheet" or "nom", is a name: said like one, by the voice of its language)
  const plain = /^[\p{L}\p{N}\s,.!?'’:;-]*$/u.test(core) && /\p{L}{2,}/u.test(core) && /\s/.test(core.trim());
  // a message with a value in it ("Nombre d'arguments : $#") is still a sentence: its words keep its language
  const sentence = plain || (/\p{L}{2,}\S*\s+\S*\p{L}{2,}/u.test(core) && !/[=<>{}()[\];]/.test(core));
  const lang = proseLang(core, ctx.base);
  // " ": a string of spaces only is said, not skipped
  const blank = /^ +$/.test(body) ? (body.length === 1 ? L.blank1 || L.spaces1 : L.spaces.replace('{n}', String(body.length))) : '';
  // dictation: where the string starts and ends, and every sign and capital inside it
  if (ctx.dictation) {
    out.push({ s: L.quoteOpen[quote], lang: null });
    if (blank) out.push({ s: blank, lang: null });
    const note = accentsIn(body, L, ctx);
    if (!blank && body) speakLine(body, L, { ...(sentence ? proseCtx(ctx, lang) : { ...inner, textLang: lang }), told: !!note || ctx.told, loneString: /^\p{L}+$/u.test(body) ? body : '' }, out);
    out.push({ s: `${L.quoteClose[quote]},${note ? ` ${note},` : ''}`, lang: null });
    return;
  }
  if (!body) { out.push({ s: L.empty, lang: null }); return; }
  out.push({ s: quote === '"' ? L.quoted : quote === "'" ? L.single : L.backtick, lang: null });
  if (blank) out.push({ s: blank, lang: null });
  else if (core) {
    // a space at an edge of the string is part of what is printed
    if (/^\s/.test(core)) out.push({ s: L.gap, lang: null });
    if (plain) out.push({ s: core.trim(), lang });
    else speakLine(core, L, sentence ? proseCtx(ctx, lang) : { ...inner, textLang: lang }, out);
    if (/\s$/.test(core)) out.push({ s: L.gap, lang: null });
  }
  // a closing \n (printf("Hello\n")) is said after the words
  if (tail) out.push({ s: tail[0].match(/\\./g).map((e) => `${L.sym['\\']} ${e[1].toUpperCase()}`).join(' '), lang: null });
  out.push({ s: ',', lang: null });
}

/**
 * Tokens as text. With voices, the words of another language than the one around them are
 * wrapped in VOICE marks (an opening mark before the word, the closing one before the line's
 * last punctuation), so that spokenParts can hand each stretch to the right voice.
 */
function render(tokens, ctx) {
  const v = ctx && ctx.voice;
  const marking = !!v && v.mode !== 'answer';
  let out = '';
  let cur = marking ? v.base : null;
  for (const { s, lang } of tokens) {
    if (!s) continue;
    if (marking && /[\p{L}\p{N}]/u.test(s)) {
      const want = lang || v.code;
      if (want !== cur) { out += ` ${VOICE[want]}${s}`; cur = want; continue; }
    }
    out += ` ${s}`;
  }
  out = out.replace(/\s+/g, ' ').replace(/\s+([,.;:])(?=\s|$)/g, '$1').replace(/,(?:\s*,)+/g, ',').trim();
  if (marking && cur !== v.base) out = out.replace(/([,.;:!?]*)$/, `${VOICE[v.base]}$1`);
  return out;
}

/** "indentation de 4 espaces", "indent 1 tab": the indentation at the start of a line, for typing it back. */
function indentation(ws, L) {
  const tabs = (ws.match(/\t/g) || []).length;
  const spaces = ws.length - tabs;
  const count = (k, n) => (n === 1 ? L[k + '1'] : L[k].replace('{n}', String(n)));
  const what = [tabs ? count('tabs', tabs) : '', spaces ? count('spaces', spaces) : ''].filter(Boolean).join(` ${L.and} `);
  if (!what) return '';
  return L.indentElided && /^une?\b/.test(what) ? `${L.indentElided}${what}` : `${L.indent} ${what}`;
}

// Keys that are pressed, not typed: `Ctrl+D`, `^C`, `<Esc>`, vim's `<C-r>`, `Échap`, said by their names.
const KEY_MODS = { ctrl: 'ctrl', control: 'ctrl', ctl: 'ctrl', 'contrôle': 'ctrl', controle: 'ctrl', alt: 'alt',
  shift: 'shift', maj: 'shift', cmd: 'cmd', command: 'cmd' };
const VIM_MODS = { c: 'ctrl', m: 'alt', a: 'alt', s: 'shift' };
const KEY_NAMES = { esc: 'esc', escape: 'esc', 'échap': 'esc', echap: 'esc', enter: 'enter', 'entrée': 'enter',
  entree: 'enter', return: 'enter', cr: 'enter', tab: 'tab', space: 'space', espace: 'space', backspace: 'backspace',
  bs: 'backspace', del: 'del', delete: 'del', suppr: 'del' };
// alone in backticks, only names that are never code (`tab`, `del` or `space` may be a variable)
const LONE_KEYS = new Set(['esc', 'escape', 'échap', 'echap', 'entrée', 'entree', 'enter']);

/** "Contrôle D" for `Ctrl+D`, `Ctrl-D`, `^D`, `<C-d>`; "Échap" for `<Esc>` or `Esc`; null when it is not a key. */
function keyName(code, L) {
  const s = String(code).trim();
  const caret = /^\^([A-Z])$/.exec(s);
  if (caret) return `${L.keys.ctrl} ${caret[1]}`;
  const angle = /^<([^<>\s]+)>$/.exec(s);
  const parts = (angle ? angle[1] : s).split(angle ? /-(?=.)/ : /\s*\+\s*|-(?=.)/);
  const last = parts.pop();
  const low = last.toLowerCase();
  const mods = parts.map((p) => (angle && VIM_MODS[p.toLowerCase()]) || KEY_MODS[p.toLowerCase()]);
  if (mods.some((x) => !x)) return null;
  let key;
  if (has(KEY_NAMES, low)) key = L.keys[KEY_NAMES[low]];
  else if (mods.length && /^(?:[A-Za-z0-9]|F\d{1,2})$/.test(last)) key = last.toUpperCase();
  else return null;
  if (!mods.length && (angle ? low === 'del' : !LONE_KEYS.has(low))) return null;    // <del> is an HTML tag
  return [...mods.map((k) => L.keys[k]), key].join(' ');
}

/** `G`, `4G`, `ZZ`: a capital key in vi (or a capital name) is not its small letter: "majuscule G". */
function capitalKey(code, L) {
  const m = /^(\d*)([A-Z])(\2?)$/.exec(String(code).trim());
  if (!m) return null;
  const said = m[3] ? `${m[2]} ${m[2]} ${L.allCaps}` : `${L.capital} ${m[2]}`;
  return m[1] ? `${m[1]} ${said}` : said;
}

// ciw, daw, yip: an operator of vi and what it works on
const VI_OBJECT = /^[cdyv][ia][wpbts]$/;

const MAX_LINES = 400;

/** The small letters said one by one in inline code (`u`, `-h`, `rwx`, `i + 1`): how many, 0 when every name is said as a word. */
function smallLetters(code, L) {
  let count = 0;
  for (const m of code.matchAll(/(^|[^\p{L}\p{N}_])([\p{L}\p{N}_]+)/gu)) {
    const w = m[2].replace(/^\d+(?=[a-z]$)/, '');
    if (!/^[a-z][a-z\d]*$/.test(w) || /[%\\]/.test(m[1]) || (m[1] === '.' && (w.length > 1 || /[\w)]/.test(code[m.index - 1] || '')))) continue;
    const letters = w.replace(/\d/g, '');
    if (/^[rwxst]{2,}$/.test(w) || VI_OBJECT.test(w) || /^(?:\p{L}|\d+)(?: (?:\p{L}|\d+))*$/u.test(nameWords(w, L, true)) || (m[1] === '-' && w.length < 4)) count += letters.length;
  }
  return count;
}

/**
 * Inline code in a sentence that is dictated: codeToSpeech, plus what a listener cannot guess.
 * Its letters are small ones unless "majuscule" is said (told once in `noted`, the paragraph), and
 * where a command ends when the sentence goes on. `after`: the text that follows it.
 */
export function dictatedCode(code, lang, { after = '', noted = new Set(), ...options } = {}) {
  let said = codeToSpeech(code, lang, { ...options, inline: true, dictation: true, breaks: true, noted }).replace(new RegExp(` *${BREAK} *`, 'g'), BREAK);
  const L = WORDS[String(lang).toLowerCase().startsWith('fr') ? 'fr' : 'en'], src = String(code).trim();
  const goesOn = /^\s*,?\s*[\p{L}\p{N}(]/u.test(after);
  const kind = context('', src);
  // (a formula has its own convention: names of cells and functions)
  // `u` minuscule says it for `u`, each short key by itself; "en minuscules," in front of a command says it for the paragraph
  const short = /^\S+$/.test(src) && src.length <= 12, key = short ? `*small ${src}` : '*small';
  const small = options.letters || kind.sheet || noted.has('*small') || noted.has(key) || new RegExp(`(?:^|[\\s${BREAK}])(?:${L.small}|${L.allSmall})(?:[\\s${BREAK},]|$)`).test(said) ? 0 : smallLetters(src, L);
  if (small && new RegExp(`(?:^|[\\s${BREAK}])\\p{Lu}(?=[\\s${BREAK},]|$)`, 'u').test(said)) {
    noted.add(key);
    const word = small === 1 ? L.small : L.allSmall;
    said = short ? `${said.replace(/,$/, '')} ${word}` : said.startsWith(L.allCaps) ? said : `${L.allSmall}, ${said}`;
  }
  if (!goesOn) return said;
  if (/\s/.test(src) && kind.shell && !/^\w+\s*\(/.test(src)) return `${said.replace(/,$/, '')}, ${L.endCommand}${/^\s*,/.test(after) ? '' : ','}`;
  // "Linked List, en un seul mot, avec L et L en majuscules," then the sentence
  return new RegExp(`, (?:${L.noAccent}|${L.oneWord}|(?:avec|with) [^,]+(?:, [^,]+)*|[A-Z](?: [A-Z])+)$`).test(said) && !/^\s*,/.test(after) ? `${said},` : said;
}

/** A long line with the places where it pauses: every ten words or so, never inside a name, a number, an option or a reference. */
function withBreaks(toks) {
  const words = toks.map((t) => t.s.split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length);
  let left = words.reduce((a, b) => a + b, 0), run = 0;
  if (left <= 16) return toks;
  const out = [];
  toks.forEach((t, k) => {
    out.push(t);
    run += words[k]; left -= words[k];
    if (t.cut && run >= 10 && left >= 5) { out.push({ s: BREAK, lang: null }); run = 0; }
  });
  return out;
}

/**
 * The trees drawn with ├── └── │ in a block, one after the other even when they are side by side:
 * [{ line }] for a line of text, [{ root }] for a tree. Null when there is none, or when it is not clear.
 */
function readTrees(text) {
  const lines = text.replace(/\t/g, '    ').split('\n').map((l) => l.replace(/\s+$/, '')).filter(Boolean);
  const branch = (l) => /[├└]/.test(l || ''), bar = (l) => /^[\s│|]*$/.test(l || '');
  if (!lines.some(branch)) return null;
  const items = [];
  for (let r = 0; r < lines.length;) {
    let end = r + 1;
    while (end < lines.length && (branch(lines[end]) || bar(lines[end]))) end++;
    if (end === r + 1 && !branch(lines[r])) { items.push({ line: lines[r] }); r = end; continue; }
    const head = branch(lines[r]) ? '' : lines[r], body = lines.slice(head ? r + 1 : r, end);
    // another tree starts where a name of the first line has its branches just under it
    const cols = [0];
    for (const m of head.matchAll(/\s{2,}(?=\S)/g)) {
      const at = m.index + m[0].length;
      if (m.index > 0 && body.some((l) => /[├└]/.test(l[at] || '')) && body.every((l) => !(l[at - 1] || '').trim())) cols.push(at);
    }
    for (let c = 0; c < cols.length; c++) {
      const root = { label: head.slice(cols[c], cols[c + 1]).trim(), kids: [], col: -1 }, stack = [root];
      for (const l of body) {
        const part = l.slice(cols[c], cols[c + 1]);
        if (bar(part)) continue;
        const m = /^([\s│|]*)[├└][─━—-]*\s*(.*)$/.exec(part);
        if (!m || !m[2].trim() || /[├└│]/.test(m[2])) return null;
        const node = { label: m[2].trim(), kids: [], col: m[1].length };
        while (stack[stack.length - 1].col >= node.col) stack.pop();
        stack[stack.length - 1].kids.push(node);
        stack.push(node);
      }
      items.push({ root });
    }
    r = end;
  }
  return items;
}

/** "Le dossier site slash contient 2 éléments: …", "E a 3 fils: …": who contains what, from the top down. */
function sayTrees(text, L, ctx) {
  const items = readTrees(text);
  if (!items) return null;
  const T = L.tree, total = items.filter((x) => x.root).length, said = [];
  const code = (label) => (label.length === 1 && has(L.sym, label) ? L.sym[label]
    : render(speakLine(label, L, { ...ctx, text: false, hash: true, state: { doc: null } }, []), ctx).replace(/[,.;]+$/, ''));
  const fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
  let count = 0;
  for (const it of items) {
    if (it.line) { said.push(code(it.line)); continue; }
    const all = [];
    (function walk(node) { all.push(node); node.kids.forEach(walk); })(it.root);
    const folder = /^(?:\.{1,2}$|~|\/)/.test(it.root.label) || all.some((x) => /^\S+(?:\/|\.(?:c|h|cpp|java|class|jar|py|js|html?|css|php|sql|sh|txt|md|json|xml|csv|png|jpe?g|svg|pdf|docx?|xlsx?|log|conf))(?:\s|$)/.test(x.label));
    for (const x of all) x.name = (folder ? /^.*?(?=\s+(?:#|\/\/|←|<-|\()|$)/ : /^[^\s(:]+/).exec(x.label)?.[0] || x.label;
    // two nodes with one name, and children to give to one of them: they are numbered
    const numbers = {};
    for (const x of all) if (x.name && all.some((y) => y.name === x.name && y.kids.length) && all.filter((y) => y.name === x.name).length > 1) x.number = numbers[x.name] = (numbers[x.name] || 0) + 1;
    // a node written L1 beside the L that is called "numéro 1"
    const index = (label) => { const m = ctx.dictation && /^([\p{L}]+)(\d+)(?=$|[\s(:])/u.exec(label); return m && numbers[m[1]] ? `${code(m[1])} ${T.index} ${m[2]} ${code(label.slice(m[0].length))}`.trim() : code(label); };
    const called = (x, label) => (x.number ? fill(T.number, { x: code(label), n: x.number }) : index(label));
    count++;
    if (total > 1) said.push(fill(T.of, { i: count, n: total }));
    if (Object.keys(numbers).length && !said.includes(T.note)) said.push(T.note);
    if (it.root.name !== it.root.label && it.root.label) said.push(code(it.root.label));
    for (const x of all) {
      if (!x.kids.length) continue;
      const y = x.kids.map((k) => called(k, k.label)).join('; '), n = x.kids.length;
      said.push(fill(!x.name ? T.top : folder ? (n === 1 ? T.folder1 : T.folder) : (n === 1 && T.node1) || T.node, { x: x.name && called(x, x.name), n, y }));
    }
  }
  return `${said.join('. ')}.`;
}

/**
 * Speaks code. `language` is the fence's info string ("bash", "python"…), `inline` a short
 * piece from a sentence (no full stops are added). Between the lines of a block the voice says
 * "retour à la ligne" / "new line"; `dictation` (for typing along) also says each line's
 * indentation and the blank lines. `voices`: 'answer' (all in `lang`, the default), 'mixed'
 * (the code's English words marked for an English voice) or 'english' (the code in English).
 */
export function codeToSpeech(code, lang = 'en', { language = '', inline = false, dictation = false, voices = 'answer', onDrop = null, letters = false, noted = new Set(), breaks = false } = {}) {
  const base = String(lang).toLowerCase().startsWith('fr') ? 'fr' : 'en';
  const mode = voices === 'mixed' || voices === 'english' ? voices : 'answer';
  const L = WORDS[mode === 'english' ? 'en' : base];
  const ctx = {
    ...context(language, code), state: { doc: null }, dictation: !!dictation, base, onDrop, letters,
    voice: { mode, base, code: mode === 'english' ? 'en' : base }, noted,
  };
  ctx.block = !inline;
  // a page, or what a program prints: with accents, its text is said to have them, and a word without one is told apart
  ctx.accents = ctx.block && ctx.dictation && (ctx.text ? ACCENT.test(code) : ctx.markup && ACCENT.test(String(code).replace(/<[^<>]*>/g, ' ')));
  if (ctx.block && ctx.dictation) {
    // (getTotal beside gettotal: said each time)
    const forms = new Map(), twins = new Set();
    for (const w of String(code).match(/[\p{L}_][\p{L}\p{N}_]*/gu) || []) { const low = w.toLowerCase(); if (!forms.has(low)) forms.set(low, w); else if (forms.get(low) !== w) twins.add(low); }
    ctx.names = { said: new Set(), twins, plurals: new Set([...forms.keys()].filter((w) => w.endsWith('s') && forms.has(w.slice(0, -1)))) };
  }
  const intro = ctx.accents ? L.textIntro : ACCENT.test(String(code)) ? L.codeAccents : L.codeIntro;
  ctx.sections = ctx.lex && /^%%\s*$/m.test(String(code));
  if (ctx.lex || ctx.yacc) ctx.program = ctx.slash = true;
  if (inline) {
    ctx.text = false;
    ctx.lone = !language;
    // (?<=\$)\d+ : a regular expression, whose spaces and signs are all written
    if (!language && /\(\?(?:[:=!]|<[=!])/.test(String(code))) ctx.regex = true;
    ctx.phrase = /^\p{L}+(?:[ ,]+\p{L}+)+[.!?]?$/u.test(String(code).trim());
    // one sign (`\`, `-`) or a space: its name
    const only = String(code || '').trim();
    if (!only && code) return render([{ s: code.length === 1 ? L.gap : L.spaces.replace('{n}', String(code.length)), lang: null }], ctx);
    if (/^[^\p{L}\p{N}\s]$/u.test(only) && (has(L.sym, only) || L.open[only] || L.close[only])) return render([{ s: charName(only, L, false), lang: null }], ctx);
    // #menu ul li.actif: a selector
    if (!language && /^[.#][A-Za-z][\w-]*[ .:>](?:[^=;(]|:[a-z-]+\()*$/.test(only)) ctx.css = ctx.selector = true;
    // yy, 2dd in vi: small letters (a capital is another command)
    if (dictation && !letters && !language && /^\d*([a-z])\1$/.test(only)) return render([{ s: `${/\d/.test(only) ? `${parseInt(only, 10)} ` : ''}${spell(only.replace(/\d/g, ''))} ${L.allSmall}`, lang: null }], ctx);
    if (dictation && !language && VI_OBJECT.test(only)) return render([{ s: spell(only), lang: null }], ctx);
    const key = keyName(code, L) || capitalKey(code, L);
    if (key) return render([{ s: key, lang: null }], ctx);
    // an option on its own (`-E`, `--force`) is a command-line flag, not "moins E"
    if (/^--?[A-Za-z][\w-]*$/.test(String(code).trim())) ctx.shell = true;
  }
  if (!inline) {
    const trees = sayTrees(String(code || '').replace(/\r\n?/g, '\n'), L, ctx);
    if (trees) return `${dictation ? `${intro} ` : ''}${trees}`;
  }
  const lines = String(code || '').replace(/\r\n?/g, '\n').split('\n');
  const said = [];             // one list of tokens per spoken line
  let count = 0;
  let blank = false;
  for (const raw of lines) {
    let { text } = stripPrompt(raw);
    if (!text.trim()) { blank = said.length > 0; continue; }
    count++;
    if (count > MAX_LINES) continue;
    if (blank && dictation && !inline) said.push([{ s: L.blank, lang: null }]);
    blank = false;
    const toks = [];
    const indent = dictation && !inline ? indentation(/^[ \t]*/.exec(text)[0], L) : '';
    if (indent) toks.push({ s: `${indent},`, lang: null });
    if (ctx.state.doc) {                     // inside a docstring that started on an earlier line
      const end = text.indexOf(ctx.state.doc);
      const prefix = (end < 0 ? text : text.slice(0, end)).trim();
      if (prefix) toks.push({ s: [prefix, accentsIn(prefix, L, ctx)].filter(Boolean).join(', '), lang: proseLang(prefix, base) });
      if (end < 0) { if (prefix) said.push(toks); continue; }
      ctx.state.doc = null;
      text = text.slice(end + 3);
      if (dictation) toks.push({ s: `, ${L.triple}`, lang: null });
    }
    speakLine(text, L, ctx, toks);
    if (toks.some((t) => /[\p{L}\p{N}]/u.test(t.s))) said.push(toks);
  }
  if (count > MAX_LINES) said.push([{ s: L.more.replace('{n}', String(count - MAX_LINES)), lang: null }]);
  if (inline) return render(said.flatMap((toks, k) => { const line = breaks ? withBreaks(toks) : toks; return k ? [{ s: ',', lang: null }, ...line] : line; }), ctx).replace(/,$/, '');
  // "sudo apt update, retour à la ligne. sudo apt upgrade." — each line its own sentence
  const body = said.map((toks, k) => {
    const isBlank = toks.length === 1 && toks[0].s === L.blank;
    // a line that ends in a sentence ("Additionne deux nombres.") or a string ("…UTF-8,") gets no ",." before the new line
    const last = [...toks].reverse().find((t) => /[\p{L}\p{N}]/u.test(t.s));
    toks = toks.slice(0, toks.lastIndexOf(last) + 1);
    if (last) toks[toks.length - 1] = { ...last, s: last.s.replace(/[\s,.;:!?]+$/, '') };
    const end = k < said.length - 1 && !isBlank ? [{ s: ',', lang: null }, { s: `${L.newLine}.`, lang: null }] : [{ s: '.', lang: null }];
    return render([...(breaks ? withBreaks(toks) : toks), ...end], ctx).replace(/[,;:]\s*\./g, '.').replace(/([.!?])\s*\./g, '$1');
  }).join(' ');
  // dictation: one sentence first on how to read the letters
  return dictation && body ? `${render([{ s: intro, lang: null }], ctx)} ${body}` : body;
}

/** True when a bit of prose is a path, file name or URL worth reading the code way. */
export const CODE_IN_PROSE = new RegExp(
  '(^|[\\s(«"\'])(' +
  '[a-z][a-z0-9+.-]*:\\/\\/[^\\s<>()"\'`]+[^\\s<>()"\'`.,;:!?]' +                          // https://example.com/docs
  '|(?:~|\\.{1,2})?\\/[\\w.@%+~-]*(?:\\/[\\w.@%+~-]*)*' +           // /etc/hosts, ~/.bashrc, ./run.sh (linear: each repeat needs a /)
  '|[A-Za-z]:\\\\[^\\s<>"]+' +                                                         // C:\Users\me
  '|[\\w-]+\\.(?:py|js|mjs|ts|tsx|jsx|sh|bash|txt|json|ya?ml|toml|conf|cfg|ini|md|html?|css|scss|c|cpp|h|hpp|java|kt|rs|go|rb|php|sql|log|csv|xml|zip|gz|tgz|tar|deb|rpm|exe|bat|ps1|env|lock|ipynb|png|jpe?g|gif|svg|webp|mp3|mp4|pdf)' +
  ')(?=$|[\\s),.;:!?»"\'])', 'giu');

/**
 * Spoken text with VOICE marks as segments [{text, lang}] for a list of parts read one after
 * the other: a stretch can run on from one part into the next. Stretches without letters or
 * digits join the one before. Returns, for each part, its text without marks and its segments
 * (null when the whole part is in `base`).
 */
export function voiceSegments(texts, base) {
  let cur = base;
  return texts.map((raw) => {
    const segs = [];
    let lang = cur;
    let buf = '';
    const push = () => {
      const t = buf.replace(/\s+/g, ' ');
      buf = '';
      if (!t.trim()) return;
      if (!/[\p{L}\p{N}]/u.test(t) && segs.length) { segs[segs.length - 1].text += t; return; }
      const last = segs[segs.length - 1];
      if (last && last.lang === lang) last.text += t; else segs.push({ text: t, lang });
    };
    for (const ch of String(raw || '')) {
      if (ch === VOICE.en || ch === VOICE.fr) { push(); lang = ch === VOICE.en ? 'en' : 'fr'; } else buf += ch;
    }
    push();
    cur = lang;
    for (const s of segs) s.text = s.text.trim();
    // punctuation that opens a stretch belongs to the one before (", retour à la ligne")
    for (let k = 1; k < segs.length; k++) {
      const lead = /^[,.;:!?]+\s*/.exec(segs[k].text);
      if (lead) { segs[k - 1].text += lead[0].trim(); segs[k].text = segs[k].text.slice(lead[0].length); }
    }
    const kept = segs.filter((s) => s.text);
    const text = stripVoices(raw).replace(/\s+/g, ' ').trim();
    return { text, segments: kept.some((s) => s.lang !== base) ? kept : null };
  });
}
