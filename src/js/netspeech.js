// How the notation of a networks answer is said: addresses, bit strings, bytes in hexadecimal, the
// fields of a frame or a segment. Only for text about networks (isNetworkTopic): elsewhere 1011 can be
// a number and an arrow a limit.

export const NETWORK_WORDS = new RegExp('(?:^|[^\\p{L}\\p{N}])(?:adresses? (?:ip|mac)|(?:ip|mac) address(?:es)?|ipv[46]|sous-r[ée]seaux?|subnet(?:s|ting)?' +
  '|masques? (?:de )?(?:sous-)?r[ée]seaux?|datagram(?:me)?s?|trames?|ethernet|hdlc|lapb|csma|icmp|udp|tcp|crc|hamming|routeurs?|routers?|routage' +
  '|routing (?:tables?|algorithms?)|parit[ée]s? crois[ée]es?|codage manchester|manchester (?:code|coding|encoding)|nrz|bellman[- ]ford' +
  '|vecteurs? de distances?|distance[- ]vector|[ée]tats? (?:de|des) liens?|link[- ]state|r[ée]seaux? (?:informatiques?|locaux|local)|bit stuffing)(?![\\p{L}\\p{N}])', 'iu');
export const NETWORK_NAMES = /(?:^|[^\p{L}\p{N}])(?:ARP|OSI|RIP|OSPF|BGP|VLSM|CIDR|MTU|LRC|VRC)(?![\p{L}\p{N}])/u;

/** True when an answer is about computer networks. */
export function isNetworkTopic(text) {
  const s = String(text || '');
  return NETWORK_WORDS.test(s) || NETWORK_NAMES.test(s);
}

const WORDS = {
  fr: { apart: ' espace ', bar: 'barre verticale', colon: 'deux-points', until: 'à', minus: 'moins', not: 'complément de', point: 'point', slash: 'slash', to: 'vers', arrow: 'flèche vers', equals: 'égale', of: 'de', dash: 'tiret', open: 'parenthèse ouvrante', close: 'parenthèse fermante', plus: 'plus', rule: 'un trait', xor: 'ou exclusif' },
  en: { apart: ' space ', bar: 'vertical bar', colon: 'colon', until: 'to', minus: 'minus', not: 'complement of', point: 'dot', slash: 'slash', to: 'to', arrow: 'arrow to', equals: 'equals', of: 'of', dash: 'dash', open: 'open parenthesis', close: 'close parenthesis', plus: 'plus', rule: 'a line', xor: 'xor' },
};
const wordsOf = (lang) => WORDS[String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'];

const spell = (s) => s.toUpperCase().split('').join(' ');

/** "11010110110" → "1 1 0 1, 0 1 1 0, 1 1 0": four by four, so that it can be followed (or written) by ear. */
export function sayBits(digits) {
  if (digits.length <= 5) return spell(digits);
  const groups = digits.match(/.{1,4}/g);
  if (groups[groups.length - 1].length === 1) { const last = groups.pop(); groups[groups.length - 1] += last; }
  return groups.map(spell).join(', ');
}

// 0110, 10011 are bits; 1000 and 111 can be numbers
export const SURE_BITS = /^(?:0[01]{2,}|(?!10+$)[01]{4,})$/;
const HEX_PAIRS = /^[0-9A-Fa-f]{2}(?: [0-9A-Fa-f]{2})+$/;
const COUNTED = /^\s*(?:bits?|octets?|bytes?|bauds?|[kMG]?(?:bit|bps|o|B|Hz)(?:\/s)?|[mµn]?s|m|km|stations?|h[ôo]tes?|hosts?|paquets?|packets?|trames?|frames?|segments?)(?![\p{L}\p{N}])|^\s*[%€×÷]/u;

// `SYN+ACK`, `Seq=1500`, `I, N(S)=0, N(R)=3, P=1`, `cwnd = 8 MSS`, `A → B → D`: names of the course, not a program
const FIELD = 'SYN(?:[-_ ]SENT|[-_ ]RCVD|[-_ ]RECEIVED)?|ACK|FIN(?:[-_]WAIT[-_ ]?[12])?|RST|PSH|URG|Seq|Ack|seq|ack|SEQ|win|Win|WIN|len|Len|LEN|cwnd|ssthresh|rwnd|MSS|RTT|RTO|TTL|MF|DF|OFFSET|Offset|offset|HLEN|MTU'
  + '|ISN|LISTEN|ESTABLISHED|CLOSED|CLOSE[-_]WAIT|LAST[-_]ACK|TIME[-_]WAIT|SREJ|REJ|RNR|RR|UA|DISC|DM|FRMR|SABME?|FCS|CRC|BCC|LRC|VRC|SOH|STX|ETX|ETB|EOT|ENQ|NAK|DLE|Fanion|P\\/F|N\\([SR]\\)|V\\([SRA]\\)|[A-Z]\\d?\\d?';
const FIELDS = new RegExp(`^(?:(?:${FIELD}|\\d+)(?![\\p{L}\\p{N}_])|[\\s,;:=+→()/-])+$`, 'u');

function sayFields(s, w, dictation) {
  if (/\d\s*-\s*\d/.test(s.replace(/[-_ ]WAIT[-_ ]?\d/g, ''))&& !/[A-Z]\d-\d/.test(s)) return null;
  let out = s.replace(/_/g, ' ')
    // N-1, N(S) - 1; the path A-B-C; SYN-ACK is one name
    .replace(/(^|[^\p{L}\p{N}-])([A-Z]\d?|[NV]\([SRA]\))-(?=\d)/gu, `$1$2 ${w.minus} `).replace(/ +- +/g, ` ${w.minus} `)
    .replace(/(^|[^\p{L}\p{N}-])([A-Z]\d?(?:-[A-Z]\d?)+)(?![\p{L}\p{N}-])/gu, (_, pre, path) => pre + path.split('-').join(dictation ? ` ${w.dash} ` : ', '))
    .replace(/\s*\/\s*/g, ` ${w.slash} `).replace(/\s*:\s*/g, ` ${w.colon} `);
  if (dictation) out = out.replace(/\(/g, ` ${w.open} `).replace(/\)/g, ` ${w.close} `);
  // I(1,0) → "I 1, 0"; RR(3) → "RR 3"; N(S) → "N de S"
  else out = out.replace(/([NV])\(([SRA])\)/g, `$1 ${w.of} $2`).replace(/\(/g, ' ').replace(/\)/g, ' ');
  return out.replace(/\s*=\s*/g, ` ${w.equals} `).replace(/\s*\+\s*/g, ` ${w.plus} `)
    .replace(/\s*→\s*/g, ` ${dictation ? w.arrow : w.to} `)
    .replace(/,(?=\S)/g, ', ').replace(/\s+/g, ' ').replace(/ ,/g, ',').trim();
}

/** Inline code that is a bit string, bytes or fields, said as such. Null for any other code. `after`: the text that follows it. */
export function networkCode(code, lang, { dictation = false, after = '' } = {}) {
  const w = wordsOf(lang), s = String(code).trim();
  if (/^[01]+$/.test(s)) return s.length > 2 && (s[0] === '0' || !COUNTED.test(after)) ? sayBits(s) : null;
  // the fields of a frame: written apart
  if (/^[01]+(?: [01]+)+$/.test(s)) return s.split(' ').map(sayBits).join(dictation ? w.apart : ', ');
  if (/^[01]{4,8}(?:\.[01]{4,8}){1,3}(?:\/\d{1,2})?$/.test(s)) return sayBinaryAddress(s, w);
  if (/^[0-9A-Fa-f]{4}(?: [0-9A-Fa-f]{4})+$/.test(s)) return s.split(' ').map(spell).join(', ');
  if (HEX_PAIRS.test(s)) return s.split(' ').map(spell).join(', ');
  if (/^(?=.*\d)(?=.*[A-F])[0-9A-F]{4,}$/.test(s)) return s.match(/.{1,2}/g).map(spell).join(', ');
  if (/[A-Za-z]/.test(s) && FIELDS.test(s)) return sayFields(s, w, dictation);
  return null;
}

/**
 * A block without a language that lays out a division by XOR or the bytes of a frame: line by line,
 * the digits one by one. Null when it holds anything else.
 */
export function networkBlock(body, lang, newLine) {
  const w = wordsOf(lang), said = [];
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (/^[-─—=_\s|+]{2,}$/.test(line)) { said.push(w.rule); continue; }
    // 11010110 | 10011: the divisor or the quotient on the other side of the bar
    const parts = /[01]/.test(line) && /^(?:[01]+|⊕|XOR|[|=]|\s+)+$/i.test(line) ? line.match(/[01]+|⊕|XOR|[|=]/gi) : null;
    if (parts) said.push(parts.map((p) => (/^[01]/.test(p) ? sayBits(p) : p === '|' ? w.bar : p === '=' ? w.equals : w.xor)).join(', ').replace(new RegExp(`${w.xor}, `, 'g'), `${w.xor} `));
    else if (HEX_PAIRS.test(line.replace(/\s+/g, ' '))) said.push(line.split(/\s+/).map(spell).join(', '));
    else return null;
  }
  return said.length ? `${said.join(`, ${newLine}. `)}.` : null;
}

function sayBinaryAddress(s, w) {
  const [bits, prefix] = s.split('/');
  return `${bits.split('.').map(sayBits).join(`, ${w.point}, `)}${prefix ? `, ${w.slash} ${prefix}` : ''}`;
}

const BEFORE = '(^|[^\\p{L}\\p{N}_./:%=&?@-])';
const BINARY_ADDRESS = new RegExp(`${BEFORE}([01]{8}(?:\\.[01]{4,8}){1,3}(?:\\/\\d{1,2})?)(?![\\p{L}\\p{N}_/:-]|\\.\\d)`, 'gu');
// 192.168.1.0/24, 10.0.0.1:80; aa:bb:cc:dd:ee:ff; 2001:db8::1/64; 0x0800; a prefix on its own (/27)
const ADDRESS = new RegExp(`${BEFORE}(\\d{1,3}(?:\\.\\d{1,3}){3}(?::\\d{1,5})?(?:\\/\\d{1,2})?|[0-9A-Fa-f]{2}(?:[:-][0-9A-Fa-f]{2}){5}` +
  '|(?=[0-9A-Fa-f:]*::|(?:[0-9A-Fa-f]{1,4}:){7})(?:[0-9A-Fa-f]{0,4}:){2,7}[0-9A-Fa-f]{0,4}(?:\\/\\d{1,3})?|0x[0-9A-Fa-f]+)(?![\\p{L}\\p{N}_/:-]|\\.\\d)', 'gu');
const PAIRS_IN_PROSE = new RegExp(`${BEFORE}([0-9A-F]{2}(?: [0-9A-F]{2}){3,})(?![\\p{L}\\p{N}_/:-]|[.,]\\d)`, 'gu');
const THOUSANDS_OR_BITS = new RegExp(`${BEFORE}([1-9]\\d{0,2}(?:[ \\u00A0\\u202F]\\d{3})+(?!\\d)|[01]{3,})(?![\\p{L}\\p{N}_/:-]|[.,]\\d)`, 'gu');

/**
 * The notation written in a sentence or a cell, without backticks. `say(code)` reads an address the way
 * code is read, `keep(text)` protects what is already in words.
 */
export function networkProse(text, lang, { say, keep, xor, dictation = false }) {
  const w = wordsOf(lang);
  let s = text
    // 10**1**0010: the bit in bold is one of the word
    .replace(/([01]+)\*\*([01])\*\*([01]*)|\*\*([01])\*\*([01]{2,})/g, (_, a, b, c, d, e) => (d ? d + e : a + b + c))
    .replace(/(^|[^\p{L}\p{N}_])~(?=0?[01]{4,}(?!\d))/gu, `$1${w.not} `)
    // from one address to another, and N - 1
    .replace(/(\d{1,3}(?:\.\d{1,3}){3}) ?[-–] ?(?=\d{1,3}(?:\.\d{1,3}){3})/g, `$1 ${w.until} `)
    .replace(/(^|[^\p{L}\p{N}_.,^])([A-Za-z]|\d+)( ?)([-−–])\3(\d+)(?![\p{L}\p{N}]|\.\d|[–-]\d)/gu, (all, pre, a, space, dash, b, at, whole) => {
      const after = whole.slice(at + all.length), before = whole.slice(0, at + pre.length);
      // bits 0-15, | 16-31 |: from one to the other
      if (dash !== '−' && /^\d+$/.test(a) && Number(a) < Number(b) && (/(?:^|[^\p{L}])(?:bits?|octets?|bytes?|ports?|pages?)\s*$/iu.test(before) || (/\|\s*$/.test(before) && /^\s*\|/.test(after)))) return `${pre}${a} ${w.until} ${b}`;
      // 2^(32 - 24): the formula is read whole, later
      if ((dash !== '–' && !space) || /\^\s*\([^()]*$/.test(before)) return all;
      if (dash === '−' || /^\s*=/.test(after)) return `${pre}${a} ${w.minus} ${b}`;
      if (/^\s*(?:points?|pts|marks?)(?!\p{L})/iu.test(after) || /(?:exercices?|exo|questions?|parties?|exercises?|parts?|chapitres?|chapters?|td|tp|q)\s*(?:n°\s*)?$/iu.test(before)) return all;
      if (/[A-Za-z]/.test(a)) return `${pre}${a} ${w.minus} ${b}`;
      // 0 – 1023: from one to the other
      return Number(a) < Number(b) ? `${pre}${a} ${w.until} ${b}` : dash === '-' ? `${pre}${a} ${w.minus} ${b}` : all;
    })
    .replace(/([01]{3,})\*\*(?=[01]{3,})/g, '$1**, ').replace(/ ?⊕ ?/g, ` ${xor} `)
    .replace(BINARY_ADDRESS, (_, pre, a) => pre + keep(sayBinaryAddress(a, w)))
    .replace(ADDRESS, (_, pre, a) => pre + keep(say(a)))
    .replace(PAIRS_IN_PROSE, (_, pre, bytes) => pre + keep(bytes.split(' ').map(spell).join(', ')));
  s = s.split('\n').map((line) => {
    let sure = false;
    // 1,000 bytes, 0,001 s, 1100 octets, 8 × 1100: numbers, whatever their digits
    const isNumber = (all, pre, d, at) => !/^[01]+$/.test(d) || (/[.,]/.test(pre) && /\d$/.test(line.slice(0, at))) ||
      (d[0] !== '0' && (COUNTED.test(line.slice(at + all.length)) || /[×÷]\s*$/.test(line.slice(0, at + pre.length))));
    line.replace(THOUSANDS_OR_BITS, (all, pre, d, at) => { if (SURE_BITS.test(d) && !isNumber(all, pre, d, at)) sure = true; return ''; });
    const last = line.match(/(?:^|[\s(,;])\.\d{1,3}(?![\d.])/g) || [];
    return line.replace(THOUSANDS_OR_BITS, (all, pre, d, at) => (!isNumber(all, pre, d, at) && (sure || SURE_BITS.test(d)) ? pre + keep(sayBits(d)) : all))
      // .0, .64, .128: the last byte of the networks
      .replace(/(^|[\s(,;])\.(\d{1,3})(?![\d.])/g, (all, pre, d) => (last.length > 1 ? `${pre}${w.point} ${d}` : all))
      // N(S) = 0, RR(3), I(1,0)
      .replace(/(^|[^\p{L}\p{N}_$\\])(N\([SR]\)|V\([SRA]\)|(?:I|RR|RNR|REJ|SREJ)\(\d(?:\s*,\s*\d)?\))/gu, (_, pre, f) => pre + keep(sayFields(f, w, dictation)))
      // a path A–B–C
      .replace(/(^|[^\p{L}\p{N}_-])([A-Z]\d?(?:[–-][A-Z]\d?){2,})(?![\p{L}\p{N}_-])/gu, (_, pre, path) => pre + keep(path.split(/[–-]/).join(dictation ? ` ${w.dash} ` : ', ')))
      // "/24 → 3 bits" is a result, "Client → Serveur" a direction
      .replace(/ ?→ *(?=\d+ \p{Ll})/gu, dictation ? ` ${w.arrow} ` : ', ').replace(/ ?→ ?/g, ` ${dictation ? w.arrow : w.to} `);
  }).join('\n');
  return s;
}

/** The same in a formula: bit strings digit by digit, ⊕ as "ou exclusif" (`xor`), an arrow between two nodes as "vers". */
export function networkTex(tex, lang, { xor, say, dictation = false }) {
  const w = wordsOf(lang);
  return tex
    // an address or a prefix is not a calculation: 2001:db8::1, 10.0.0.1/24
    .replace(/(^|[^\w:.])((?=[0-9A-Fa-f:]*::|(?:[0-9A-Fa-f]{1,4}:){7})(?:[0-9A-Fa-f]{0,4}:){2,7}[0-9A-Fa-f]{0,4}(?:\s*\/\s*\d{1,3})?)(?![\w:])/g, (_, pre, a) => `${pre} \\text{ ${say(a.replace(/\s/g, ''))} } `)
    .replace(/(^|[^\d.,])(\d{1,3}(?:\.\d{1,3}){3}(?:\s*\/\s*\d{1,2})?)(?![\d.])/g, (_, pre, a) => `${pre} \\text{ ${say(a.replace(/\s/g, ''))} } `)
    .replace(/(^|[=,(;]\s*|\\(?:to|rightarrow)\s*)\/\s*(\d{1,2})(?![\d.])/g, (_, pre, n) => `${pre} \\text{ ${w.slash} ${n} } `)
    .replace(/\\(?:text|mathtt|texttt|mathrm)\s*\{\s*([01]{3,}(?: [01]+)*)\s*\}/g, (_, d) => ` \\text{ ${d.split(' ').map(sayBits).join(', ')} } `)
    .replace(/\\oplus(?![A-Za-z])|⊕/g, () => ` \\text{ ${xor} } `)
    // (not in a limit, x \to 0, x \to \infty, nor in f : A \to B)
    .replace(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→/g, (arrow, at, whole) => {
      const before = whole.slice(0, at), after = whole.slice(at + arrow.length);
      return /_\s*\{[^{}]*$/.test(before) || /^\s*[+-]?\s*\\infty/.test(after) || (/[A-Za-z)}]\s*$/.test(before) && /^\s*0(?![\d.,])/.test(after))
        || /(?:^|[^A-Za-z\\}])[a-z]\s*(?::|\\colon(?![A-Za-z]))[^:,]*$/.test(before) ? arrow : ` \\text{ ${dictation ? w.arrow : w.to} } `;
    });
}

/** False when a formula calculates with decimal numbers: in 1100 \times 8 = 8800, 1100 is a number of octets. */
export function hasBits(tex) {
  if (!/\\(?:times|cdot|div|d?frac|approx|l?ceil|lfloor|%)|[/×÷]/.test(tex)) return true;
  return !/[2-9]/.test(tex.replace(/\d+\s*[\^_]\s*(?:\{[^{}]*\}|\w)/g, ' ').replace(/[\^_]\s*(?:\{[^{}]*\}|\d)/g, ' '));
}
