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
    lit: { '!==': "point d'exclamation double égal", '!=': "point d'exclamation égal", '=>': 'égal supérieur', '->': 'tiret supérieur' },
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
    },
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
    tabs: '{n} tabulations', tabs1: 'une tabulation',
    // dictation: everything a beginner needs to type the code exactly
    capital: 'majuscule', allCaps: 'en majuscules', oneWord: 'en un seul mot', and: 'et', or: 'ou',
    keys: { ctrl: 'Contrôle', alt: 'Alt', shift: 'Maj', cmd: 'Commande', esc: 'Échap', enter: 'Entrée', tab: 'Tab',
      space: 'Espace', backspace: 'Retour arrière', del: 'Suppr' },
    capsOne: 'avec {x} en majuscule', capsMany: 'avec {x} en majuscules',
    codeIntro: 'Code en minuscules, sauf si je dis majuscule.',
    quoteOpen: { '"': 'ouvrez les guillemets', "'": 'apostrophe', '`': 'accent grave' },
    quoteClose: { '"': 'fermez les guillemets', "'": 'apostrophe', '`': 'accent grave' },
    chevronOpen: 'chevron ouvrant', chevronClose: 'chevron fermant', triple: 'trois guillemets',
    lt: 'chevron ouvrant', gt: 'chevron fermant',
    marks: { '/*': 'slash étoile', '*/': 'étoile slash', '//': 'double slash', '#': 'dièse', '--': 'tiret tiret',
      ';': 'point-virgule', '@': 'arobase', '<!--': "chevron ouvrant point d'exclamation tiret tiret",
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
    lit: { '!==': 'exclamation mark double equals', '!=': 'exclamation mark equals', '=>': 'equals greater than', '->': 'dash greater than' },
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
    },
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
    capital: 'capital', allCaps: 'all caps', oneWord: 'one word', and: 'and', or: 'or',
    keys: { ctrl: 'Control', alt: 'Alt', shift: 'Shift', cmd: 'Command', esc: 'Escape', enter: 'Enter', tab: 'Tab',
      space: 'Space', backspace: 'Backspace', del: 'Delete' },
    capsOne: 'with a capital {x}', capsMany: 'with capitals {x}',
    codeIntro: 'Code in lower case unless I say capital.',
    quoteOpen: { '"': 'open quote', "'": 'single quote', '`': 'backtick' },
    quoteClose: { '"': 'close quote', "'": 'single quote', '`': 'backtick' },
    chevronOpen: 'less than', chevronClose: 'greater than', triple: 'triple quote',
    lt: 'open angle bracket', gt: 'close angle bracket',
    marks: { '/*': 'slash star', '*/': 'star slash', '//': 'double slash', '#': 'hash', '--': 'dash dash',
      ';': 'semicolon', '@': 'at', '<!--': 'open angle bracket exclamation mark dash dash',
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
  du: 'D U', env: 'E N V', umask: 'U mask', mkdirp: 'make dir P', tty: 'T T Y', pid: 'P I D', ppid: 'P P I D', uid: 'U I D',
  gid: 'G I D', apt: 'apt', dnf: 'D N F', ssh: 'S S H', scp: 'S C P', cron: 'cron', chroot: 'C H root', lsblk: 'L S B L K',
};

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
  'kotlin', 'kt', 'scala', 'dart', 'r', 'lua', 'perl', 'pl', 'matlab', 'octave', 'julia', 'haskell', 'hs', 'elixir', 'ocaml', 'vb']);
const MARKUP_LANGS = new Set(['html', 'htm', 'xml', 'svg', 'vue', 'svelte', 'xhtml']);
const HASH_COMMENTS = new Set([...SHELL_LANGS, 'python', 'py', 'python3', 'ruby', 'rb', 'perl', 'pl', 'r', 'yaml', 'yml',
  'toml', 'elixir', 'julia', 'text', 'txt', 'gitignore', 'properties']);
const SLASH_COMMENTS = new Set(['javascript', 'js', 'mjs', 'typescript', 'ts', 'jsx', 'tsx', 'java', 'c', 'h', 'cpp', 'c++',
  'cc', 'hpp', 'cs', 'csharp', 'c#', 'go', 'golang', 'rust', 'rs', 'php', 'swift', 'kotlin', 'kt', 'scala', 'dart', 'json5',
  'jsonc', 'scss', 'less', 'sass', 'groovy', 'proto']);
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
  const prompted = /^\s*(?:\$|PS [^>]*>|[\w.-]+@[\w.-]+:[^\s$#]*[$#]|>>>)\s/m.test(String(code || ''));
  const shell = SHELL_LANGS.has(lang) || (!lang && (SHELL_COMMANDS.has(firstWord) || prompted));
  const program = PROGRAM_LANGS.has(lang);
  return {
    shell,
    program,
    // =SI(B2>=10;"Admis";"Refusé"): a formula of Excel
    sheet: /^(?:excel|xlsx?|calc)$/.test(lang) || (!lang && /^\s*=\s*[-+(]*[A-Z$\d]/.test(firstLine)),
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

/** One word-like part of a name: "get", "User", "ls", "API", "42". */
function wordPart(w) {
  if (!w) return '';
  if (/^\d+$/.test(w)) return w;
  const low = w.toLowerCase();
  if (has(PRON, low)) return PRON[low];
  if (w.length === 1) return w.toUpperCase();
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
    .replace(/([a-z\u00E0-\u00FF])([A-Z])/g, '$1 $2')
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
function identifier(word) {
  const low = word.toLowerCase();
  if (has(PRON, low) && (word === low || word === word.toUpperCase() || PRON_ANY_CASE.has(low))) return PRON[low];
  return word.split(/(_+)/).filter(Boolean).map((p) => {
    if (p[0] === '_') return p.length === 1 ? '\u0001' : p.length === 2 ? '\u0002' : Array(p.length).fill('\u0001').join(' ');
    return rawParts(p).map(wordPart).join(' ');
  }).join(' ');
}

/** The same with the underscores said in L's words. */
const nameWords = (word, L) => identifier(word).replace(/\u0001/g, L.under).replace(/\u0002/g, L.dunder);

const list = (items, L) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${L.and} ${items[items.length - 1]}`);

/**
 * A name as tokens to say. In dictation what a beginner could type wrong is said too: the
 * capitals ("majuscule Math", "en majuscules MAX", "get Element By I D, avec E, B et I en
 * majuscules") and, for a name said in several pieces, that it is one word ("print F, en un seul
 * mot"). The name itself is said whole, so a voice can say it naturally.
 */
function nameTokens(word, L, ctx) {
  const lang = ctx.prose && !isCodeLike(word) ? ctx.prose : langOfName(word, ctx);
  const name = nameWords(word, L);
  // (Excel reads =somme(a1:a3) like =SOMME(A1:A3): its capitals are not dictated)
  if (!ctx.dictation || (ctx.sheet && word === word.toUpperCase())) return [{ s: name, lang }];
  const tokens = [];
  const allCaps = word.length >= 2 && /[A-Z]/.test(word) && word === word.toUpperCase();
  let hint = '';
  if (allCaps) tokens.push({ s: L.allCaps, lang: null });
  else {
    const caps = [];
    let letters = 0;
    for (const p of word.split(/_+/).filter(Boolean).flatMap(rawParts)) {
      if (!/^[A-Z]/.test(p)) continue;
      if (p.length > 1 && p === p.toUpperCase()) { caps.push(wordPart(p)); letters += 2; } else { caps.push(p[0]); letters++; }
    }
    if (letters === 1 && /^[A-Z]/.test(word)) tokens.push({ s: L.capital, lang: null });            // majuscule Math
    else if (caps.length) hint = (letters === 1 ? L.capsOne : L.capsMany).replace('{x}', list(caps, L));
  }
  const pieces = name.split(' ').filter((p) => /\p{L}/u.test(p));
  const oneWord = !word.includes('_') && pieces.length > 1 && pieces.some((p) => p.length > 1);
  const after = [oneWord ? L.oneWord : '', hint].filter(Boolean).join(', ');
  if (after) tokens.push({ s: `${name},`, lang }, { s: `${after},`, lang: null });
  else tokens.push({ s: name, lang });
  return tokens;
}

// Functions of a spreadsheet formula that are not read well letter by letter nor as one word
const SHEET_WORDS = {
  SI: 'si', ET: 'et', OU: 'ou', NON: 'non', SIERREUR: 'si erreur', ENS: 'E N S', RECHERCHEV: 'recherche V', RECHERCHEH: 'recherche H',
  RECHERCHEX: 'recherche X', NBVAL: 'N B val', SOMMEPROD: 'somme prod', AUJOURDHUI: "aujourd'hui", STXT: 'S texte', NBCAR: 'N B car',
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

function number(text, L) {
  if (/^0[xbo][0-9a-f]+$/i.test(text)) return `0 ${spell(text.slice(1))}`;     // 0x1F → "0 X 1 F", 0b1011 → "0 B 1 0 1 1"
  return text.split('.').join(` ${L.point} `);                         // 3.14, 1.2.3, 192.168.1.1
}

/** A URL without its https://: "example point com slash docs". */
function url(text, L, ctx, out) {
  const rest = text.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
  return speakLine(rest, L, { ...ctx, shell: true, inUrl: true }, out);
}

const isWordChar = (c) => !!c && /[\p{L}\p{N}_]/u.test(c);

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
  const say = (s, kind = 'op', lang = null) => { if (s) out.push({ s, lang }); prev = kind; spaced = false; };
  // dictated commands: where a space is, in `out` ("C P A point T X T" could be "cpa.txt")
  const typed = !!ctx.dictation && !!ctx.shell && !ctx.prose && !ctx.inUrl;
  const first = out.length;
  const gaps = [];
  // a vi / ex command (:wq, :1,2d, :%s/a/b/g), not CSS (:root { font-size: 16px; })
  const exLine = !!ctx.vim || (/^\s*:/.test(line) && !ctx.markup && !/[{};]/.test(line));
  const sayName = (w) => { for (const t of nameTokens(w, L, ctx)) out.push(t); prev = 'word'; spaced = false; prevWord = w.toLowerCase(); };
  const spaceAfter = (j) => j >= n || /\s/.test(line[j]);
  const proseOf = (text) => {
    const lang = proseLang(text, ctx.base);
    if (ctx.dictation) speakLine(text, L, proseCtx(ctx, lang), out);
    else say(proseNatural(text, WORDS[lang], ctx), 'word', lang);
  };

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
    if (/\s/.test(c)) {
      if (typed && out.length > first && gaps[gaps.length - 1] !== out.length) gaps.push(out.length);
      spaced = true;
      i++;
      continue;
    }

    // the text of a web page, between its tags: prose
    if (ctx.markup && !st.inTag && c !== '<') {
      const end = rest.indexOf('<');
      const text = (end < 0 ? rest : rest.slice(0, end)).trim();
      if (text) {
        say(',', 'op');
        proseOf(text);
        say(',', 'op');
        prev = 'word';
      }
      i += end < 0 ? rest.length : end;
      continue;
    }

    // comments: the rest of the line, read as words
    let m = null;
    if ((ctx.asm && rest.startsWith(ctx.asm) && (spaced || i === 0)) ||
        (ctx.hash && c === '#' && spaced && line[i + 1] !== '!' && !ctx.inUrl) ||
        (ctx.slash && rest.startsWith('//') && (spaced || i === 0)) ||
        (ctx.dash && rest.startsWith('--') && spaced)) {
      const mark = (/^(?:\/\/|--|#|;|@)/.exec(rest) || [''])[0];
      const text = rest.replace(/^(?:#+|\/\/+|--+|;+|@+)\s*/, '').trim();
      // dictation: the comment's own signs, so a beginner types // or # rather than the word "commentaire"
      if (ctx.dictation) {
        say(`${L.marks[mark] || ''},`);
        if (text) speakLine(text, L, proseCtx(ctx, proseLang(text, ctx.base)), out);
      } else if (text) {
        const lang = proseLang(text, ctx.base);
        say(`${L.comment}:`);
        say(proseNatural(text, WORDS[lang], ctx), 'word', lang);
      }
      break;
    }
    if (rest.startsWith('/*') || rest.startsWith('<!--')) {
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
      if (ctx.dictation) say([L.triple, body, end < 0 ? '' : L.triple].filter(Boolean).join(', '), 'word', body ? proseLang(body, ctx.base) : null);
      else say(body ? `${L.doc}: ${body}` : L.doc, 'word', body ? proseLang(body, ctx.base) : null);
      i = end < 0 ? n : i + end + 3;
      continue;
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
      if (c === "'" && isWordChar(line[i - 1]) && j >= n) { say(L.sym["'"]); i++; continue; }
      stringLiteral(line.slice(i + 1, Math.min(j, n)), c, L, ctx, out);
      prev = 'word';
      spaced = false;
      i = Math.min(j + 1, n);
      continue;
    }
    // <!DOCTYPE html>
    if ((m = /^<!(doctype)\s+([\w-]+)\s*>/i.exec(rest))) {
      if (ctx.dictation) { say(`${L.lt} ${L.sym['!']}`); sayName(m[1]); sayName(m[2]); say(L.gt); }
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
      if (ctx.dictation) say(`${L.gt},`);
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
      say(`${L.sym['#']} ${spell(m[1])}`, 'word');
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
    if (ctx.letters && !isWordChar(line[i - 1]) && !/\d[.,]$/.test(line.slice(0, i)) && (m = LANGUAGE_WORD.exec(rest))) { say(spell(m[0]), 'word'); i += m[0].length; continue; }
    if (ctx.letters && !ctx.dictation && c === '|' && REGULAR.test(line)) { say(L.or); i++; continue; }
    // numbers (not the digits inside a name like python3), with a unit stuck to them: 10px, 0.3s
    if ((m = /^(?:0x[0-9a-f]+|0b[01]+|0o[0-7]+|\d+(?:\.\d+)*)/i.exec(rest)) && !isWordChar(line[i - 1])) {
      // chmod 755, umask 022: digit by digit
      const modes = ctx.shell && /^[0-7]{3,4}$/.test(m[0]) && (prevWord === 'chmod' || prevWord === 'umask');
      say(modes ? m[0].split('').join(' ') : number(m[0], L), 'num', ctx.prose || null);   // in a French comment, a French number
      i += m[0].length;
      // (not in a vi command: in :10,20s/a/b/ the s is "substitute", not seconds)
      const unit = !exLine && /^[a-z%]+(?![\w-])/i.exec(line.slice(i));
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
    if ((m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(rest))) {
      if (ctx.sheet && has(SHEET_WORDS, m[0])) {
        const said = SHEET_WORDS[m[0]];
        say(ctx.dictation && said.includes(' ') ? `${said}, ${L.oneWord},` : said, 'word');
        i += m[0].length;
        continue;
      }
      const asmSpell = ctx.asm && (REGISTER.test(m[0]) || ASM_SPELL.has(m[0].toLowerCase()));
      if (asmSpell) say(spell(m[0]), 'word');
      else if (ctx.prose && !isCodeLike(m[0])) {
        if (ctx.dictation && /^\p{Lu}/u.test(m[0])) say(L.capital);
        // "js", "css" in a sentence: letters, no voice can say them as a word
        say(!VOWEL.test(m[0]) && m[0].length <= 5 ? spell(m[0]) : m[0], 'word', ctx.prose);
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
    if (L.close[c]) { say(L.close[c], 'close'); i++; continue; }
    // a backslash at the end continues the line: nothing to say
    if (c === '\\' && line.slice(i + 1).trim() === '' && !ctx.prose) break;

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
      const hyphen = ctx.prose || (ctx.shell && !ctx.program) || (!before && operand && isWordChar(line[i + 1]) && !ctx.program);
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
      say(ctx.program && before && spaceAfter(i + 1) && operand ? L.times : L.star);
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
    if (op) { say((ctx.dictation && L.lit[op]) || L.ops[op]); i += op.length; continue; }
    // a comparison in a program: i < 10 → "I inférieur à 10"
    if ((c === '<' || c === '>') && ctx.program && before && spaceAfter(i + 1) && operand) { say(L.cmp[c]); i++; continue; }
    // the same in a sentence (`n < 1`, `i > n`), where no language says whether it is a program:
    // a one-letter variable and a number or another one, which is never a redirection
    if ((c === '<' || c === '>') && !ctx.shell && /(?:^|[^\w.$-])[A-Za-z]\s*$/.test(line.slice(0, i)) && /^\s*(?:-?\d+(?:[.,]\d+)?|[A-Za-z])(?![\w./])/.test(line.slice(i + 1))) {
      say(L.cmp[c]); i++; continue;
    }
    if (c === '|' && ctx.shell) { say(L.shellPipe); i++; continue; }
    if (L.sym[c]) { say(L.sym[c]); i++; continue; }
    if (ctx.onDrop && !/[\p{Extended_Pictographic}\u200d\ufe0f]/u.test(c)) ctx.onDrop(c);
    i++;                       // anything else (emoji, box-drawing) is not spoken
  }
  // "C P espace A point T X T": said only between two things read letter by letter, or digits
  for (const at of gaps.reverse()) {
    if (at < out.length && /(?:^|\s)(?:\p{L}|\d+)$/u.test(out[at - 1].s) && /^(?:\p{L}|\d+)(?:\s|$)/u.test(out[at].s)) {
      out.splice(at, 0, { s: L.gap, lang: null });
    }
  }
  return out;
}

function stringLiteral(body, quote, L, ctx, out) {
  const inner = { ...ctx, program: false, hash: false, slash: false, dash: false, asm: null, markup: false, state: {} };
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
  const blank = /^ +$/.test(body) ? (body.length === 1 ? L.spaces1 : L.spaces.replace('{n}', String(body.length))) : '';
  // dictation: where the string starts and ends, and every sign and capital inside it
  if (ctx.dictation) {
    out.push({ s: L.quoteOpen[quote], lang: null });
    if (blank) out.push({ s: blank, lang: null });
    else if (body) speakLine(body, L, sentence ? proseCtx(ctx, lang) : { ...inner, textLang: lang }, out);
    out.push({ s: `${L.quoteClose[quote]},`, lang: null });
    return;
  }
  if (!body) { out.push({ s: L.empty, lang: null }); return; }
  out.push({ s: quote === '"' ? L.quoted : quote === "'" ? L.single : L.backtick, lang: null });
  if (blank) out.push({ s: blank, lang: null });
  else if (core) {
    if (plain) out.push({ s: core.trim(), lang });
    else speakLine(core, L, sentence ? proseCtx(ctx, lang) : { ...inner, textLang: lang }, out);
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

const MAX_LINES = 400;

/**
 * Speaks code. `language` is the fence's info string ("bash", "python"…), `inline` a short
 * piece from a sentence (no full stops are added). Between the lines of a block the voice says
 * "retour à la ligne" / "new line"; `dictation` (for typing along) also says each line's
 * indentation and the blank lines. `voices`: 'answer' (all in `lang`, the default), 'mixed'
 * (the code's English words marked for an English voice) or 'english' (the code in English).
 */
export function codeToSpeech(code, lang = 'en', { language = '', inline = false, dictation = false, voices = 'answer', onDrop = null, letters = false } = {}) {
  const base = String(lang).toLowerCase().startsWith('fr') ? 'fr' : 'en';
  const mode = voices === 'mixed' || voices === 'english' ? voices : 'answer';
  const L = WORDS[mode === 'english' ? 'en' : base];
  const ctx = {
    ...context(language, code), state: { doc: null }, dictation: !!dictation, base, onDrop, letters,
    voice: { mode, base, code: mode === 'english' ? 'en' : base },
  };
  if (inline) {
    const key = keyName(code, L) || capitalKey(code, L);
    if (key) return render([{ s: key, lang: null }], ctx);
    // an option on its own (`-E`, `--force`) is a command-line flag, not "moins E"
    if (/^--?[A-Za-z][\w-]*$/.test(String(code).trim())) ctx.shell = true;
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
      if (prefix) toks.push({ s: prefix, lang: proseLang(prefix, base) });
      if (end < 0) { if (prefix) said.push(toks); continue; }
      ctx.state.doc = null;
      text = text.slice(end + 3);
      if (dictation) toks.push({ s: `, ${L.triple}`, lang: null });
    }
    speakLine(text, L, ctx, toks);
    if (toks.some((t) => /[\p{L}\p{N}]/u.test(t.s))) said.push(toks);
  }
  if (count > MAX_LINES) said.push([{ s: L.more.replace('{n}', String(count - MAX_LINES)), lang: null }]);
  if (inline) return render(said.flatMap((toks, k) => (k ? [{ s: ',', lang: null }, ...toks] : toks)), ctx).replace(/,$/, '');
  // "sudo apt update, retour à la ligne. sudo apt upgrade." — each line its own sentence
  const body = said.map((toks, k) => {
    const isBlank = toks.length === 1 && toks[0].s === L.blank;
    // a line that ends in a sentence ("Additionne deux nombres.") or a string ("…UTF-8,") gets no ",." before the new line
    const last = [...toks].reverse().find((t) => /[\p{L}\p{N}]/u.test(t.s));
    toks = toks.slice(0, toks.lastIndexOf(last) + 1);
    if (last) toks[toks.length - 1] = { ...last, s: last.s.replace(/[\s,.;:!?]+$/, '') };
    const end = k < said.length - 1 && !isBlank ? [{ s: ',', lang: null }, { s: `${L.newLine}.`, lang: null }] : [{ s: '.', lang: null }];
    return render([...toks, ...end], ctx).replace(/[,;:]\s*\./g, '.').replace(/([.!?])\s*\./g, '$1');
  }).join(' ');
  // dictation: one sentence first on how to read the letters
  return dictation && body ? `${render([{ s: L.codeIntro, lang: null }], ctx)} ${body}` : body;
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
