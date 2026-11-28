// Code, shell commands, file paths and URLs read aloud, in French or English, so that someone
// listening could type them back: symbols by their usual names ("tiret", "slash", "accolade
// ouvrante"), command-line flags letter by letter (-la → "tiret L A"), names split into words
// (getUserName → "get User Name", snake_case → "snake tiret bas case"), short consonant-only
// names spelled (ls → "L S", npm → "N P M"), one sentence per line.

const WORDS = {
  fr: {
    open: { '(': 'parenthèse ouvrante', '[': 'crochet ouvrant', '{': 'accolade ouvrante' },
    close: { ')': 'parenthèse fermante', ']': 'crochet fermant', '}': 'accolade fermante' },
    pair: { '()': 'parenthèses', '[]': 'crochets', '{}': 'accolades' },
    ops: {
      '===': 'triple égal', '!==': 'strictement différent', '**=': 'puissance égal', '...': 'trois points',
      '==': 'double égal', '!=': 'différent', '<=': 'inférieur ou égal', '>=': 'supérieur ou égal', '=>': 'grosse flèche',
      '->': 'flèche', '::': 'double deux-points', '&&': 'double et commercial', '||': 'double pipe', '++': 'plus plus',
      '+=': 'plus égal', '-=': 'moins égal', '*=': 'fois égal', '/=': 'divisé égal', '%=': 'modulo égal', '**': 'double étoile',
      '<<': 'double inférieur', '>>': 'double supérieur', '..': 'point point', ':=': 'deux-points égal', '|>': 'pipe supérieur',
      '??': "double point d'interrogation", '?.': "point d'interrogation point",
    },
    sym: {
      '=': 'égal', '+': 'plus', '<': 'inférieur', '>': 'supérieur', '|': 'pipe', '&': 'et commercial', '!': "point d'exclamation",
      '?': "point d'interrogation", ':': 'deux-points', ';': 'point-virgule', ',': 'virgule', '.': 'point', '@': 'arobase',
      '$': 'dollar', '#': 'dièse', '~': 'tilde', '^': 'accent circonflexe', '\\': 'antislash', '`': 'accent grave', '/': 'slash',
      '"': 'guillemet', "'": 'apostrophe', '€': 'euros', '£': 'livres',
    },
    // a unit stuck to a number in code: 10px, 0.3s, 90deg
    units: { px: 'pixels', pt: 'points', s: 'secondes', ms: 'millisecondes', deg: 'degrés', rad: 'radians',
      fr: 'fractions', '%': 'pour cent', em: 'E M', rem: 'rem', vh: 'V H', vw: 'V W', hz: 'hertz', khz: 'kilohertz' },
    minus: 'moins', dash: 'tiret', star: 'étoile', times: 'fois', div: 'divisé par', percent: 'pourcent', modulo: 'modulo',
    under: 'tiret bas', dunder: 'double tiret bas', point: 'point', slash2: 'double slash', unaryMinus: 'moins',
    quoted: 'entre guillemets', single: 'entre apostrophes', backtick: 'entre accents graves', empty: 'chaîne vide',
    comment: 'commentaire', doc: 'docstring', shebang: 'shebang', more: 'et {n} lignes de plus',
    newLine: 'à la ligne', blank: 'ligne vide', spaces: '{n} espaces', spaces1: '1 espace', tabs: '{n} tabulations', tabs1: '1 tabulation',
    // dictation: everything a beginner needs to type the code exactly
    capital: 'majuscule', allCaps: 'en majuscules', oneWord: 'en un seul mot',
    codeIntro: 'Code en minuscules, sauf si je dis majuscule.',
    quoteOpen: { '"': 'ouvrez les guillemets', "'": 'apostrophe', '`': 'accent grave' },
    quoteClose: { '"': 'fermez les guillemets', "'": 'apostrophe', '`': 'accent grave' },
    chevronOpen: 'chevron ouvrant', chevronClose: 'chevron fermant', triple: 'trois guillemets',
    marks: { '/*': 'slash étoile', '*/': 'étoile slash', '//': 'double slash', '#': 'dièse', '--': 'tiret tiret',
      ';': 'point-virgule', '@': 'arobase', '<!--': "inférieur point d'exclamation tiret tiret", '-->': 'tiret tiret supérieur' },
    tagOpen: 'balise {x}', tagClose: 'fin de balise {x}', tagSelf: 'fin de balise', link: 'le lien',
  },
  en: {
    open: { '(': 'open paren', '[': 'open bracket', '{': 'open brace' },
    close: { ')': 'close paren', ']': 'close bracket', '}': 'close brace' },
    pair: { '()': 'parens', '[]': 'brackets', '{}': 'braces' },
    ops: {
      '===': 'triple equals', '!==': 'not double equals', '**=': 'power equals', '...': 'dot dot dot',
      '==': 'double equals', '!=': 'not equals', '<=': 'less than or equal', '>=': 'greater than or equal', '=>': 'fat arrow',
      '->': 'arrow', '::': 'double colon', '&&': 'double ampersand', '||': 'double pipe', '++': 'plus plus',
      '+=': 'plus equals', '-=': 'minus equals', '*=': 'times equals', '/=': 'divide equals', '%=': 'mod equals', '**': 'double star',
      '<<': 'double less than', '>>': 'double greater than', '..': 'dot dot', ':=': 'colon equals', '|>': 'pipe greater than',
      '??': 'double question mark', '?.': 'question mark dot',
    },
    sym: {
      '=': 'equals', '+': 'plus', '<': 'less than', '>': 'greater than', '|': 'pipe', '&': 'ampersand', '!': 'exclamation mark',
      '?': 'question mark', ':': 'colon', ';': 'semicolon', ',': 'comma', '.': 'dot', '@': 'at',
      '$': 'dollar', '#': 'hash', '~': 'tilde', '^': 'caret', '\\': 'backslash', '`': 'backtick', '/': 'slash',
      '"': 'quote', "'": 'apostrophe', '€': 'euros', '£': 'pounds',
    },
    units: { px: 'pixels', pt: 'points', s: 'seconds', ms: 'milliseconds', deg: 'degrees', rad: 'radians',
      fr: 'fractions', '%': 'percent', em: 'E M', rem: 'rem', vh: 'V H', vw: 'V W', hz: 'hertz', khz: 'kilohertz' },
    minus: 'minus', dash: 'dash', star: 'star', times: 'times', div: 'divided by', percent: 'percent', modulo: 'mod',
    under: 'underscore', dunder: 'double underscore', point: 'point', slash2: 'double slash', unaryMinus: 'minus',
    quoted: 'in quotes', single: 'in single quotes', backtick: 'in backticks', empty: 'empty string',
    comment: 'comment', doc: 'docstring', shebang: 'shebang', more: 'and {n} more lines',
    newLine: 'new line', blank: 'blank line', spaces: '{n} spaces', spaces1: '1 space', tabs: '{n} tabs', tabs1: '1 tab',
    capital: 'capital', allCaps: 'all caps', oneWord: 'one word',
    codeIntro: 'Code in lower case unless I say capital.',
    quoteOpen: { '"': 'open quote', "'": 'single quote', '`': 'backtick' },
    quoteClose: { '"': 'close quote', "'": 'single quote', '`': 'backtick' },
    chevronOpen: 'less than', chevronClose: 'greater than', triple: 'triple quote',
    marks: { '/*': 'slash star', '*/': 'star slash', '//': 'double slash', '#': 'hash', '--': 'dash dash',
      ';': 'semicolon', '@': 'at', '<!--': 'less than exclamation mark dash dash', '-->': 'dash dash greater than' },
    tagOpen: 'tag {x}', tagClose: 'end tag {x}', tagSelf: 'end of tag', link: 'the link',
  },
};

// How common names are said. Anything not here: split into words, consonant-only names spelled.
const PRON = {
  chmod: 'C H mod', chown: 'C H own', chgrp: 'C H group', mkdir: 'make dir', rmdir: 'remove dir', mkfs: 'make F S',
  systemctl: 'system C T L', journalctl: 'journal C T L', kubectl: 'kube C T L', sysctl: 'sys C T L', hostnamectl: 'hostname C T L',
  ifconfig: 'if config', iwconfig: 'I W config', iptables: 'I P tables', nmap: 'N map', wget: 'W get', rsync: 'R sync',
  lsusb: 'L S U S B', lspci: 'L S P C I', lsof: 'L S O F', dmesg: 'D message', fdisk: 'F disk', umount: 'U mount',
  useradd: 'user add', userdel: 'user del', usermod: 'user mod', groupadd: 'group add', passwd: 'pass W D', uname: 'U name',
  whoami: 'who am I', htop: 'H top', xargs: 'X args', nohup: 'no hup', sudo: 'sudo', etc: 'E T C', usr: 'U S R',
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
};

// Commands that make inline code read as a shell line ("tiret" for flags, "slash" for /).
const SHELL_COMMANDS = new Set(('ls cd pwd mkdir rmdir rm cp mv touch cat less more head tail grep egrep find locate sed awk ' +
  'sort uniq wc chmod chown chgrp sudo su apt apt-get apt-cache dpkg dnf yum pacman zypper snap flatpak brew pip pip3 pipx npm npx ' +
  'yarn pnpm git ssh scp sftp rsync curl wget tar zip unzip gzip gunzip ps top htop kill killall pkill df du free mount umount ' +
  'systemctl service journalctl ip ifconfig ping traceroute netstat ss nano vim vi nvim emacs echo printf export source alias ' +
  'history man which whereis whoami uname hostname date crontab useradd usermod userdel passwd groups ln docker podman kubectl ' +
  'make cmake gcc g++ clang python python3 node deno bun java javac go cargo rustc nc nmap tee xargs env exit clear reboot ' +
  'shutdown lsblk lsusb lspci fdisk mkfs dd bash sh zsh fish chsh tmux screen code open start dir cls type copy del ' +
  'diff patch file stat watch time sleep nohup jobs bg fg sysctl iptables ufw firewall-cmd openssl gpg base64 md5sum sha256sum').split(' '));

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
  'jsonc', 'css', 'scss', 'less', 'sass', 'groovy', 'proto']);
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
    markup: MARKUP_LANGS.has(lang) || (!lang && /^\s*<\/?[a-z!][^>]*>/i.test(firstLine)),
    sql: DASH_COMMENTS.has(lang) && !['lua', 'haskell', 'hs', 'elm'].includes(lang),
    hash: HASH_COMMENTS.has(lang) || (!lang && shell),
    slash: SLASH_COMMENTS.has(lang) || (!lang && /^\s*\/\//.test(firstLine)),
    dash: DASH_COMMENTS.has(lang),
    asm: Object.prototype.hasOwnProperty.call(ASM_COMMENTS, lang) ? ASM_COMMENTS[lang] : null,
  };
}

/** Removes a terminal prompt ("$ ", "user@host:~$ ", ">>> ") from the start of a line. */
function stripPrompt(line) {
  const m = /^\s*(?:\$|PS [^>]*>|[\w.-]+@[\w.-]+:[^\s$#]*[$#]|>>>|\.\.\.)\s/.exec(line);
  return m ? { text: line.slice(m[0].length), prompt: true } : { text: line, prompt: false };
}

const spell = (w) => w.toUpperCase().split('').join(' ');

/** One word-like part of a name: "get", "User", "ls", "API", "42". */
function wordPart(w) {
  if (!w) return '';
  if (/^\d+$/.test(w)) return w;
  const low = w.toLowerCase();
  if (Object.prototype.hasOwnProperty.call(PRON, low)) return PRON[low];
  if (w.length === 1) return w.toUpperCase();
  if (!VOWEL.test(w) && w.length <= 5) return spell(w);                 // ls, pwd, npm, src, tmp
  if (w === w.toUpperCase() && /[A-Z]/.test(w) && w.length <= 3 && !SHORT_WORDS.has(low)) return spell(w);   // API, URL, CPU
  if (w === w.toUpperCase()) return low;                                // SELECT, HOME: a word, not letters
  return w;
}

/** Letters one by one; with `mark` (dictation) capitals are announced: -C \u2192 "majuscule C". */
const spellCase = (w, L, mark) => w.split('').map((ch) => (mark && /[A-Z]/.test(ch) ? `${L.capital} ${ch}` : ch.toUpperCase())).join(' ');

/**
 * A name in code: snake_case, camelCase, __dunder__, python3. With `mark` (dictation), what a
 * beginner could type wrong is said too: capitals ("majuscule User", "en majuscules MAX") and,
 * for a name said in several pieces, that it is one word ("print F, en un seul mot").
 */
function identifier(word, L, mark = false) {
  const plain = identifierWords(word, L, false);
  if (!mark) return plain;
  const said = identifierWords(word, L, true);
  const pieces = plain.split(' ');
  const oneWord = !word.includes('_') && pieces.length > 1 && pieces.some((p) => p.length > 1);
  return oneWord ? `${said}, ${L.oneWord},` : said;
}

function identifierWords(word, L, mark) {
  const low = word.toLowerCase();
  const allCaps = mark && word.length >= 2 && /[A-Z]/.test(word) && word === word.toUpperCase();
  const caps = (s) => (allCaps ? `${L.allCaps} ${s}` : s);
  if (Object.prototype.hasOwnProperty.call(PRON, low) && (word === low || word === word.toUpperCase())) return caps(PRON[low]);
  return caps(word.split(/(_+)/).filter(Boolean).map((p) => {
    if (p[0] === '_') return p.length === 1 ? L.under : p.length === 2 ? L.dunder : Array(p.length).fill(L.under).join(' ');
    return p
      .replace(/([a-z\u00E0-\u00FF])([A-Z])/g, '$1 $2')
      .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
      .replace(/([A-Za-z])(\d)/g, '$1 $2')
      .replace(/(\d)([A-Za-z])/g, '$1 $2')
      .split(' ').map((part) => {
        const said = wordPart(part);
        if (!mark || allCaps || !/^[A-Z]/.test(part)) return said;
        return part.length > 1 && part === part.toUpperCase() ? `${L.allCaps} ${said}` : `${L.capital} ${said}`;
      }).join(' ');
  }).join(' '));
}

function number(text, L) {
  if (/^0[xbo][0-9a-f]+$/i.test(text)) return `0 ${spell(text.slice(1))}`;     // 0x1F → "0 X 1 F", 0b1011 → "0 B 1 0 1 1"
  return text.split('.').join(` ${L.point} `);                         // 3.14, 1.2.3, 192.168.1.1
}

/** A URL without its https://: "example point com slash docs". */
function url(text, L, ctx) {
  const rest = text.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
  return speakLine(rest, L, { ...ctx, shell: true, inUrl: true });
}

const isWordChar = (c) => !!c && /[\p{L}\p{N}_]/u.test(c);

/**
 * Speaks one line of code. ctx says which language conventions apply (comments, flags, "-" as
 * a hyphen or a minus, "/" as a slash or a division).
 */
function speakLine(line, L, ctx) {
  const out = [];
  const n = line.length;
  let i = 0;
  let spaced = true;           // whitespace (or the line start) before the current position
  let prev = '';               // kind of the previous token: word | num | close | op | ''
  let inTag = false;
  const say = (s, kind = 'op') => { if (s) out.push(s); prev = kind; spaced = false; };
  const spaceAfter = (j) => j >= n || /\s/.test(line[j]);

  while (i < n) {
    const c = line[i];
    const rest = line.slice(i);
    if (/\s/.test(c)) { spaced = true; i++; continue; }

    // comments: the rest of the line, read as words
    let m = null;
    if ((ctx.asm && rest.startsWith(ctx.asm) && (spaced || i === 0)) ||
        (ctx.hash && c === '#' && spaced && line[i + 1] !== '!' && !ctx.inUrl) ||
        (ctx.slash && rest.startsWith('//') && (spaced || i === 0)) ||
        (ctx.dash && rest.startsWith('--') && spaced)) {
      const mark = (/^(?:\/\/|--|#|;|@)/.exec(rest) || [''])[0];
      const text = rest.replace(/^(?:#+|\/\/+|--+|;+|@+)\s*/, '').trim();
      // dictation: the comment's own signs, so a beginner types // or # rather than the word "commentaire"
      if (ctx.dictation) say([L.marks[mark], text].filter(Boolean).join(', '));
      else if (text) say(`${L.comment}: ${text}`);
      break;
    }
    if (rest.startsWith('/*') || rest.startsWith('<!--')) {
      const html = rest.startsWith('<!--');
      const end = html ? rest.indexOf('-->', 4) : rest.indexOf('*/', 2);
      const body = rest.slice(html ? 4 : 2, end < 0 ? undefined : end).replace(/^\s*\*+\s?/gm, '').trim();
      if (ctx.dictation) say([L.marks[html ? '<!--' : '/*'], body, end < 0 ? '' : L.marks[html ? '-->' : '*/']].filter(Boolean).join(', '));
      else if (body) say(`${L.comment}: ${body}`);
      i = end < 0 ? n : i + end + (html ? 3 : 2);
      continue;
    }
    // #!/bin/bash
    if (i === 0 && rest.startsWith('#!')) { say(L.shebang); i += 2; spaced = true; continue; }
    // """docstrings""" (Python): read as a sentence, possibly over several lines
    if (rest.startsWith('"""') || rest.startsWith("'''")) {
      const fence = rest.slice(0, 3);
      const end = rest.indexOf(fence, 3);
      const body = rest.slice(3, end < 0 ? undefined : end).trim();
      if (end < 0) ctx.state.doc = fence;
      if (ctx.dictation) say([L.triple, body, end < 0 ? '' : L.triple].filter(Boolean).join(', '));
      else say(body ? `${L.doc}: ${body}` : L.doc);
      i = end < 0 ? n : i + end + 3;
      continue;
    }
    // URLs
    if ((m = /^[a-z][a-z0-9+.-]*:\/\/[^\s'"<>()`]+/i.exec(rest))) { say(url(m[0], L, ctx), 'word'); i += m[0].length; continue; }
    // ${VAR} → "dollar VAR"
    if ((m = /^\$\{(\w+)\}/.exec(rest))) { say(`${L.sym.$} ${identifier(m[1], L, ctx.dictation)}`, 'word'); i += m[0].length; continue; }
    // strings
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < n && line[j] !== c) j += line[j] === '\\' ? 2 : 1;
      const body = line.slice(i + 1, Math.min(j, n));
      // an apostrophe inside a word ("n'est", "don't") is not a string, but it is typed
      if (c === "'" && isWordChar(line[i - 1]) && j >= n) { say(L.sym["'"]); i++; continue; }
      say(stringLiteral(body, c, L, ctx), 'word');
      i = Math.min(j + 1, n);
      continue;
    }
    // <!DOCTYPE html>
    if ((m = /^<!doctype\s+([\w-]+)\s*>/i.exec(rest))) { say(`doctype ${identifier(m[1], L)}`, 'word'); i += m[0].length; continue; }
    // #include <stdio.h> → "chevron ouvrant S T D I O point H chevron fermant"
    if (c === '<' && (m = /^<([\w./+-]+\.h(?:pp)?)>/.exec(rest))) {
      say(`${L.chevronOpen} ${speakLine(m[1], L, { ...ctx, program: false })} ${L.chevronClose}`, 'word');
      i += m[0].length;
      continue;
    }
    // HTML / XML tags (outside markup files only lower-case tag names: List<String> is not one)
    if (c === '<' && (m = /^<(\/?)([A-Za-z][\w:-]*)/.exec(rest)) &&
        (ctx.markup || (!ctx.program && /^<\/?[a-z][a-z0-9-]*(\s[^<>]*)?\/?>/.test(rest)))) {
      say((m[1] ? L.tagClose : L.tagOpen).replace('{x}', identifier(m[2], L)));
      inTag = !m[1];
      i += m[0].length;
      if (m[1]) { const close = line.indexOf('>', i); i = close < 0 ? n : close + 1; inTag = false; }
      continue;
    }
    if (inTag && rest.startsWith('/>')) { say(L.tagSelf); inTag = false; i += 2; continue; }
    if (inTag && c === '>') { inTag = false; i++; spaced = true; continue; }
    // CSS colours: #ff0000 → "dièse F F 0 0 0 0"
    if (c === '#' && (m = /^#([0-9a-f]{3,8})(?![\w-])/i.exec(rest)) && [3, 4, 6, 8].includes(m[1].length)) {
      say(`${L.sym['#']} ${spell(m[1])}`, 'word');
      i += m[0].length;
      continue;
    }
    // numbers (not the digits inside a name like python3), with a unit stuck to them: 10px, 0.3s
    if ((m = /^(?:0x[0-9a-f]+|0b[01]+|0o[0-7]+|\d+(?:\.\d+)*)/i.exec(rest)) && !isWordChar(line[i - 1])) {
      say(number(m[0], L), 'num');
      i += m[0].length;
      const unit = /^[a-z%]+(?![\w-])/i.exec(line.slice(i));
      const word = unit && L.units[unit[0].toLowerCase()];
      if (word) { say(word, 'word'); i += unit[0].length; }
      continue;
    }
    // command-line flags: -la, --force, --dry-run
    if (c === '-' && spaced && (ctx.shell || prev === 'word') && !ctx.program && !ctx.asm &&
        (m = /^(--?)([A-Za-z][\w-]*|\d+(?![\w.]))/.exec(rest))) {                  // also kill -9
      const dashes = m[1].length === 2 ? `${L.dash} ${L.dash}` : L.dash;
      // --dry-run and find's -name are words; -la, -xzvf, -it are letters
      const name = m[1].length === 2 || (m[2].length >= 4 && VOWEL.test(m[2]))
        ? m[2].split('-').map((p) => identifier(p, L)).join(` ${L.dash} `)
        : spellCase(m[2].replace(/-/g, ''), L, ctx.dictation);                // tar -C: "tiret majuscule C"
      say(`${dashes} ${name}`, 'word');
      i += m[0].length;
      continue;
    }
    // names (in assembly, registers and short mnemonics are spelled)
    if ((m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(rest))) {
      const asmSpell = ctx.asm && (REGISTER.test(m[0]) || ASM_SPELL.has(m[0].toLowerCase()));
      say(asmSpell ? spell(m[0]) : identifier(m[0], L, ctx.dictation), 'word');
      i += m[0].length;
      continue;
    }
    // empty pairs: (), [], {}
    if ((c === '(' || c === '[' || c === '{') && L.pair[c + line[i + 1]]) { say(L.pair[c + line[i + 1]], 'close'); i += 2; continue; }
    if (L.open[c]) { say(L.open[c]); i++; continue; }
    if (L.close[c]) { say(L.close[c], 'close'); i++; continue; }
    // a backslash at the end continues the line: nothing to say
    if (c === '\\' && line.slice(i + 1).trim() === '') break;

    const before = spaced;
    const operand = prev === 'word' || prev === 'num' || prev === 'close';
    // "-": a hyphen inside names (sites-available, apt-get, utf-8), else minus
    if (c === '-' && !rest.startsWith('->') && !rest.startsWith('-=') && !rest.startsWith('--')) {
      const hyphen = !before && operand && isWordChar(line[i + 1]) && !ctx.program;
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
    if (op) { say(L.ops[op]); i += op.length; continue; }
    if (L.sym[c]) { say(L.sym[c]); i++; continue; }
    i++;                       // anything else (emoji, box-drawing) is not spoken
  }
  return out.join(' ').replace(/\s+/g, ' ').trim();
}

function stringLiteral(body, quote, L, ctx) {
  // dictation: where the string starts and ends, and every sign and capital inside it
  if (ctx.dictation) {
    const inside = body ? speakLine(body, L, { ...ctx, program: false, hash: false, slash: false, dash: false, asm: null, state: {} }) : '';
    return [L.quoteOpen[quote], inside, `${L.quoteClose[quote]},`].filter(Boolean).join(' ');
  }
  if (!body) return L.empty;
  const intro = quote === '"' ? L.quoted : quote === "'" ? L.single : L.backtick;
  // a closing \n (printf("Hello\n")) is said after the words
  const tail = /(?:\\[ntr0])+$/.exec(body);
  const core = tail ? body.slice(0, -tail[0].length) : body;
  const escapes = tail ? ' ' + tail[0].match(/\\./g).map((e) => `${L.sym['\\']} ${e[1].toUpperCase()}`).join(' ') : '';
  // a sentence ("Hello, world!") is read as words; a file name, path, URL or code as code
  // (a single token is text only if it is a plain lower-case word: "UTF-8" or "photo.jpg" is read as code)
  const plain = /^[\p{L}\p{N}\s,.!?'’-]*$/u.test(core) && /\p{L}{2,}/u.test(core) && (/\s/.test(core.trim()) || /^\p{Ll}+$/u.test(core));
  const said = !core ? '' : plain ? core.trim() : speakLine(core, L, { ...ctx, program: false, hash: false, slash: false, dash: false, state: {} });
  return `${intro} ${said}${escapes},`.replace(/\s+,/, ',');
}

const MAX_LINES = 80;

/**
 * Speaks code. `language` is the fence's info string ("bash", "python"…), `inline` a short
 * piece from a sentence (no full stops are added).
 */
/** "4 espaces", "1 tabulation": the indentation at the start of a line, for typing it back. */
function indentation(ws, L) {
  const tabs = (ws.match(/\t/g) || []).length;
  const spaces = ws.length - tabs;
  const say = (k, count) => (count === 1 ? L[k + '1'] : L[k].replace('{n}', String(count)));
  return [tabs ? say('tabs', tabs) : '', spaces ? say('spaces', spaces) : ''].filter(Boolean).join(' ');
}

/**
 * Speaks code. `language` is the fence's info string ("bash", "python"…), `inline` a short
 * piece from a sentence (no full stops are added). Between the lines of a block the voice says
 * "à la ligne" / "new line"; `dictation` (for typing along) also says each line's indentation
 * and the blank lines.
 */
export function codeToSpeech(code, lang = 'en', { language = '', inline = false, dictation = false } = {}) {
  const L = WORDS[String(lang).toLowerCase().startsWith('fr') ? 'fr' : 'en'];
  const ctx = { ...context(language, code), state: { doc: null }, dictation: !!dictation };
  const lines = String(code || '').replace(/\r\n?/g, '\n').split('\n');
  const said = [];
  let count = 0;
  let blank = false;
  for (const raw of lines) {
    let { text } = stripPrompt(raw);
    if (!text.trim()) { blank = said.length > 0; continue; }
    count++;
    if (count > MAX_LINES) continue;
    if (blank && dictation && !inline) said.push(L.blank);
    blank = false;
    const indent = dictation && !inline ? indentation(/^[ \t]*/.exec(text)[0], L) : '';
    let prefix = '';
    if (ctx.state.doc) {                     // inside a docstring that started on an earlier line
      const end = text.indexOf(ctx.state.doc);
      prefix = (end < 0 ? text : text.slice(0, end)).trim();
      if (end < 0) { if (prefix) said.push([indent && `${indent},`, prefix].filter(Boolean).join(' ')); continue; }
      ctx.state.doc = null;
      text = text.slice(end + 3);
      if (dictation) prefix = [prefix, L.triple].filter(Boolean).join(', ');
    }
    const s = [prefix, speakLine(text, L, ctx)].filter(Boolean).join(' ');
    if (s) said.push([indent && `${indent},`, s].filter(Boolean).join(' '));
  }
  if (count > MAX_LINES) said.push(L.more.replace('{n}', String(count - MAX_LINES)));
  if (inline) return said.join(', ').replace(/,$/, '');
  // "sudo apt update, à la ligne. sudo apt upgrade." — each line its own sentence
  const body = said.map((s, k) => {
    const line = s.replace(/,?\s*[.!?]?$/, '');            // a line ending in a string leaves "…UTF-8," : no ",."
    return k < said.length - 1 && s !== L.blank ? `${line}, ${L.newLine}.` : `${line}.`;
  }).join(' ');
  // dictation: one sentence first on how to read the letters
  return dictation && body ? `${L.codeIntro} ${body}` : body;
}

/** True when a bit of prose is a path, file name or URL worth reading the code way. */
export const CODE_IN_PROSE = new RegExp(
  '(^|[\\s(«"\'])(' +
  '[a-z][a-z0-9+.-]*:\\/\\/[^\\s<>()"\'`]+[^\\s<>()"\'`.,;:!?]' +                          // https://example.com/docs
  '|(?:~|\\.{1,2})?\\/[\\w.@%+~-]*(?:\\/[\\w.@%+~-]*)*' +           // /etc/hosts, ~/.bashrc, ./run.sh (linear: each repeat needs a /)
  '|[A-Za-z]:\\\\[^\\s<>"]+' +                                                         // C:\Users\me
  '|[\\w-]+\\.(?:py|js|mjs|ts|tsx|jsx|sh|bash|txt|json|ya?ml|toml|conf|cfg|ini|md|html?|css|scss|c|cpp|h|hpp|java|kt|rs|go|rb|php|sql|log|csv|xml|zip|gz|tgz|tar|deb|rpm|exe|bat|ps1|env|lock|ipynb)' +
  ')(?=$|[\\s),.;:!?»"\'])', 'giu');
