// Long numbers, said so that they can be written. A voice says 0,201326592 in one breath, and "Pause between
// words" sees one word. Here 1048576 is "1 million, 48 mille, 576" and 0,201326592 is "0 virgule 2 0 1, 3 2 6, 5 9 2":
// real words, with their pauses. Numbers of up to four digits and up to three decimals stay as they are.
import { VOICE } from './codespeech.js';
import { SURE_BITS, sayBits } from './netspeech.js';

const WORDS = {
  fr: { scale: [null, ['mille', 'mille'], ['million', 'millions'], ['milliard', 'milliards']], one: 'mille', ',': 'virgule', '.': 'point', zeros: 'zéros', then: 'puis', followed: 'suivi de' },
  en: { scale: [null, ['thousand', 'thousand'], ['million', 'million'], ['billion', 'billion']], ',': 'comma', '.': 'point', zeros: 'zeros', then: 'then', followed: 'followed by' },
};
const MANY_ZEROS = 7;                                                // from here on they are counted

/** The end of a number said in several parts: a comma after it separates two numbers. */
const END = '\uE0D6';

/** 12500 → "12 mille 500", 1048576 → "1 million, 48 mille, 576". */
function quantity(digits, w) {
  const groups = [];
  for (let end = digits.length; end > 0; end -= 3) groups.unshift(digits.slice(Math.max(0, end - 3), end));
  const said = groups.map((g, i) => {
    const n = Number(g), k = groups.length - 1 - i;
    if (!n) return '';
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

/** A whole number of five digits or more. */
function whole(digits, w) {
  // 0110 1101 is bits, 11000 is eleven thousand; 0612345678 is a code
  if (SURE_BITS.test(digits) && (digits[0] === '0' || digits.length > 7 || !digits.endsWith('00'))) return sayBits(digits);
  if (digits[0] === '0') return digitsOf(digits, w);
  if (digits.length > 12) return digitsOf(digits, w, digits.length % 3 || 3);
  return quantity(digits, w);
}

/**
 * `text` as it is said by the voice of `lang` (the VOICE marks change it), its long numbers in parts.
 * `glue` joins the words of a number that is written in one go (dictation).
 */
export function sayLongNumbers(text, lang, glue = ' ') {
  let w = WORDS[lang === 'fr' ? 'fr' : 'en'];
  // six digits said one by one are enough to remember: a longer number can be written in two goes
  const join = (said) => (glue === ' ' ? said : (said.match(/(?:^| )\d(?=[ ,]|$)/g) || []).length > 7 ? said.replace(/([^,]) /g, `$1${glue}`) : said.replace(/ /g, glue)) + END;
  return String(text || '').split(new RegExp(`([${VOICE.en}${VOICE.fr}])`)).map((part) => {
    if (part === VOICE.en || part === VOICE.fr) { w = WORDS[part === VOICE.fr ? 'fr' : 'en']; return part; }
    if (!/\d{4}|\d[,\s\u00a0\u202f]\d{3}/.test(part)) return part;
    // 1,048,576 (English; in French two groups are needed, 12,500 is a decimal)
    const commas = new RegExp(`(^|[^\\p{L}\\p{N}.,])([1-9]\\d{0,2}(?:,\\d{3}){${w === WORDS.fr ? 2 : 1},})(?![\\p{L}\\p{N}]|,\\d)`, 'gu');
    return part.replace(commas, (_, pre, n) => pre + n.replace(/,/g, ''))
      .replace(/(^|[^\p{L}\p{N}.,])([1-9]\d{0,2}(?:[ \u00a0\u202f]\d{3})+)(?![\p{L}\p{N}]|[ \u00a0\u202f]\d)/gu, (_, pre, n) => pre + n.replace(/\D/g, ''))
      .replace(/(^|[^\p{L}\p{N}.,])(\d+)(?:([.,])(\d+))?(?![\p{L}\p{N}]|[.,]\d)/gu, (all, pre, int, sep, frac = '') => {
        if (int.length < 5 && frac.length < 4) return all;
        const n = int.length < 5 ? int : whole(int, w);
        return pre + join(sep ? `${n} ${w[sep]} ${frac.length < 4 ? frac : digitsOf(frac, w)}` : n);
      });
  }).join('')
    // {1048576, 2097152}: where the first one ends
    .replace(new RegExp(`(,[^,;:.!?]*${END}),(?=[ ${glue}]?-?\\d)`, 'g'), '$1;').split(END).join('');
}
