// Long numbers, said so that they can be written. A voice says 0,201326592 in one breath, and "Pause between
// words" sees one word. Here 1048576 is "1 million, 48 mille, 576" and 0,201326592 is "0 virgule 2 0 1, 3 2 6, 5 9 2":
// real words, with their pauses. 8664 is "8 mille 664" (the same sound in French; in English a year stays a year).
// Numbers of up to three digits and up to three decimals stay as they are.
import { VOICE } from './codespeech.js';
import { SURE_BITS, sayBits } from './netspeech.js';

const WORDS = {
  fr: { scale: [null, ['mille', 'mille'], ['million', 'millions'], ['milliard', 'milliards'], ['mille milliards', 'mille milliards']], one: 'mille', ',': 'virgule', '.': 'point', zeros: 'zéros', then: 'puis', followed: 'suivi de' },
  en: { scale: [null, ['thousand', 'thousand'], ['million', 'million'], ['billion', 'billion'], ['trillion', 'trillion']], ',': 'comma', '.': 'point', zeros: 'zeros', then: 'then', followed: 'followed by' },
};
const MANY_ZEROS = 7;                                                // from here on they are counted

/** Where a number said in several parts starts and ends: a comma after it separates two numbers. */
const START = '\uE0D7', END = '\uE0D6';

/** 12500 → "12 mille 500", 1048576 → "1 million, 48 mille, 576". */
function quantity(digits, w) {
  const groups = [];
  for (let end = digits.length; end > 0; end -= 3) groups.unshift(digits.slice(Math.max(0, end - 3), end));
  // 1 300 000 000 000: "mille 300 milliards"
  const thousands = w.one && groups.length === 5 && Number(groups[1]) ? groups.shift() : '';
  const said = groups.map((g, i) => {
    const n = Number(g), k = groups.length - 1 - i;
    if (!n) return '';
    if (thousands && !i) return `${Number(thousands) > 1 ? `${Number(thousands)} ` : ''}${w.one} ${n} ${w.scale[k][1]}`;
    if (k === 4 && n === 1 && w.one) return w.scale[k][0];
    if (!k) return String(n);
    return k === 1 && n === 1 && w.one ? w.one : `${n} ${w.scale[k][n > 1 ? 1 : 0]}`;
  }).filter(Boolean);
  return said.join(groups.length > 2 ? ', ' : ' ');
}

/** "201326592" → "2 0 1, 3 2 6, 5 9 2"; a last digit alone stays with the ones before it (2013 → "2 0 1 3"). */
function oneByOne(digits, first = 3) {
  const groups = [digits.slice(0, first), ...(digits.slice(first).match(/\d{1,3}/g) || [])].filter(Boolean);
  if (groups.length > 1 && groups[groups.length - 1].length === 1) { const last = groups.pop(); groups[groups.length - 1] += last; }
  return groups.map((g) => g.split('').join(' ')).join(', ');
}

/** Digits said one by one, a long run of zeros counted: "3, puis 15 zéros, puis 4". */
function digitsOf(digits, w, first) {
  const runs = digits.match(new RegExp(`0{${MANY_ZEROS},}|(?:(?!0{${MANY_ZEROS}})\\d)+`, 'g')) || [];
  if (runs.length < 2 && !/^0+$/.test(digits)) return oneByOne(digits, first);
  return runs.map((r, i) => {
    const zeros = r.length >= MANY_ZEROS && /^0+$/.test(r);
    const said = zeros ? `${r.length} ${w.zeros}` : oneByOne(r, i ? 3 : first);
    return i ? `${w.then} ${said}` : zeros ? `${w.followed} ${said}` : said;
  }).join(', ');
}

/** A whole number of four digits or more. */
function whole(digits, w, alone) {
  if (digits.length === 4) {
    // 1011 may be bits, 0110 is; 1999 and 2026 are years in English
    if (digits[0] === '0') return oneByOne(digits, 4);
    return /^[01]+$/.test(digits) || (!w.one && alone && /^(?:19|20)/.test(digits)) ? digits : quantity(digits, w);
  }
  // 0110 1101 is bits, 11000 is eleven thousand; 0612345678 is a code
  if (SURE_BITS.test(digits) && (digits[0] === '0' || digits.length > 7 || !digits.endsWith('00'))) return sayBits(digits);
  if (digits[0] === '0') return digitsOf(digits, w);
  if (digits.length > 15) return digitsOf(digits, w, digits.length % 3 || 3);
  return quantity(digits, w);
}

/**
 * A long number stuck to something else is set apart, or the voice says it in one breath: 1250000DH, 12345678L,
 * 1.250.000, B1000000, AB123456, 1.234567e-12, 0x7FFF12AB. An IP address (four numbers up to 255) stays whole.
 */
function setApart(text, w) {
  const minus = w === WORDS.fr ? 'moins' : 'minus';
  return text
    .replace(/(^|[^\p{L}\p{N}])0x([0-9a-f]{3,})(?![\p{L}\p{N}])/giu, (_, pre, h) => `${pre}0 x ${(h.length % 2 ? [h[0]] : []).concat(h.slice(h.length % 2).match(/../g)).map((b) => b.toUpperCase().split('').join(' ')).join(', ')}`)
    .replace(/(^|[^\p{L}\p{N}.,])(\d+(?:[.,]\d+)?)e([+\-−]?)(\d{1,3})(?![\p{L}\p{N}]|[.,]\d)/giu, (_, pre, n, sign, k) => `${pre}${n} E ${sign && sign !== '+' ? `${minus} ` : sign ? 'plus ' : ''}${k}`)
    .replace(/(^|[^\p{L}\p{N}.,])([1-9]\d{0,2}(?:\.\d{3}){2,})(?![\p{L}\p{N}]|[.,]\d)/gu, (all, pre, n) => {
      const g = n.split('.');
      return g.length === 4 && g.every((x) => Number(x) < 256 && String(Number(x)) === x) ? all : pre + g.join('');
    })
    .replace(/(^|[^\p{L}\p{N}.,])(\d{5,}|\d+[.,]\d{4,})(?=\p{L})/gu, '$1$2 ')
    .replace(/(^|[^\p{L}\p{N}])(\p{L}{1,3})(\d{6,})(?![\p{L}\p{N}]|[.,]\d)/gu, (_, pre, l, n) => `${pre}${l} ${/000$/.test(n) ? n : `${START}${oneByOne(n)}${END}`}`);
}

/**
 * `text` as it is said by the voice of `lang` (the VOICE marks change it), its long numbers in parts.
 * `glue` joins the words of a number that is written in one go (dictation).
 */
export function sayLongNumbers(text, lang, glue = ' ') {
  let w = WORDS[lang === 'fr' ? 'fr' : 'en'];
  // six digits said one by one are enough to remember: a longer number can be written in two goes
  const join = (said) => START + (glue === ' ' ? said : (said.match(/(?:^| )\d(?=[ ,]|$)/g) || []).length > 7 ? said.replace(/([^,]) /g, `$1${glue}`) : said.replace(/ /g, glue)) + END;
  return String(text || '').split(new RegExp(`([${VOICE.en}${VOICE.fr}])`)).map((part) => {
    if (part === VOICE.en || part === VOICE.fr) { w = WORDS[part === VOICE.fr ? 'fr' : 'en']; return part; }
    if (!/\d{4}|\d[,\s\u00a0\u202f]\d{3}|0x[\da-f]{3}|\d\.\d{3}\.\d|\de[+\-−]?\d/i.test(part)) return part;
    part = setApart(part, w);
    // 1,048,576 (English; in French two groups are needed, 12,500 is a decimal)
    const commas = new RegExp(`(^|[^\\p{L}\\p{N}.,])([1-9]\\d{0,2}(?:,\\d{3}){${w === WORDS.fr ? 2 : 1},})(?![\\p{L}\\p{N}]|,\\d)`, 'gu');
    return part.replace(commas, (_, pre, n) => pre + n.replace(/,/g, ''))
      .replace(/(^|[^\p{L}\p{N}.,])([1-9]\d{0,2}(?:[ \u00a0\u202f]\d{3})+)(?![\p{L}\p{N}]|[ \u00a0\u202f]\d)/gu, (_, pre, n) => pre + n.replace(/\D/g, ''))
      .replace(/(^|[^\p{L}\p{N}.,])(\d+)(?:([.,])(\d+))?(?![\p{L}\p{N}]|[.,]\d)/gu, (all, pre, int, sep, frac = '', at, whole_) => {
        if (int.length < 4 && frac.length < 4) return all;
        // 2026-12-30, 14/03/2026, 2023/2024
        if (int.length === 4 && !sep && (/^[/-]\d/.test(whole_.slice(at + all.length)) || /\d[/-]$/.test(whole_.slice(0, at + pre.length)))) return all;
        const n = int.length < 4 ? int : whole(int, w, !sep);
        return n === int && !sep ? all : pre + join(sep ? `${n} ${w[sep]} ${frac.length < 4 ? frac : digitsOf(frac, w)}` : n);
      });
  }).join('').split(/((?:[.!?:](?=\s|$)|\n)+)/).map((sentence) => (!PAUSED.test(sentence) ? sentence
    // {1048576, 2097152, 250}: where each one ends, once a number of the sentence has a pause inside
    : sentence.replace(new RegExp(`${START}[^${END}]*${END}|,(?=[ ${glue}](?:${START}|-?${START}?\\d|(?:moins|minus)[ ${glue}]))`, 'g'),
      (all, at) => (all === ',' && /[\d\uE0D6]/.test(sentence[at - 1] || '') ? ';' : all))))
    .join('').split(START).join('').split(END).join('');
}
const PAUSED = new RegExp(`${START}[^${END}]*,[^${END}]*${END}`);
