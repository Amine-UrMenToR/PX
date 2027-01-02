// Turns LaTeX (and Markdown that contains LaTeX) into words a person would say.
//
//   latexToSpeech('\\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}', 'en')
//   toSpeakable('The answer is $x^2$.', 'fr')
//
// The vision model is asked to write a spoken version itself; this module is the
// deterministic safety net for whatever LaTeX, Markdown or symbols still reach
// the text-to-speech engine. Pure functions, no DOM.

import { getLocale, ENGLISH } from './speech-locales.js';
import { looksFrench } from './lang-detect.js';
import { endMarkers, fixMath, fixTex } from './mathfix.js';
import { probaMaths, UNCLOSED } from './probamath.js';
import { stripTags } from './html-tags.js';
import { isNetworkTopic, NETWORK_WORDS, NETWORK_NAMES, networkBlock, networkCode, networkProse, networkTex, sayBits, SURE_BITS, hasBits } from './netspeech.js';
import { isInitial, isShortened } from './chunker.js';
import { umlSource, parseUml, umlSteps, umlIntro } from './uml.js';
import { graphSource, parseGraph, graphSteps, graphIntro, graphLines } from './graph.js';
import { sayLongNumbers } from './numbers.js';
import { builtSetAt, derivationOf, formulaOf, regexOf, tokensOf, typedGrammar } from './grammartext.js';
import { derives, lendCode, lendTex, namesBack, ruleRows } from './grammarnames.js';
import { boldRules, boldSigns, joinedRules, signCell, wrappedSigns } from './signs.js';
import { codeToSpeech, dictatedCode, BREAK, CODE_IN_PROSE, stripVoices, voiceSegments, VOICE } from './codespeech.js';

/* ───────────────────────────── vocabulary tables ───────────────────────────── */

const GREEK = new Set(['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'eta', 'theta', 'iota', 'kappa',
  'lambda', 'mu', 'nu', 'xi', 'omicron', 'pi', 'rho', 'sigma', 'tau', 'upsilon', 'phi', 'chi', 'psi', 'omega']);
const GREEK_VARIANTS = { varepsilon: 'epsilon', vartheta: 'theta', varphi: 'phi', varrho: 'rho', varsigma: 'sigma', varpi: 'pi', varkappa: 'kappa' };
const UNICODE_GREEK = {
  'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'epsilon', 'ϵ': 'epsilon', 'ζ': 'zeta', 'η': 'eta',
  'θ': 'theta', 'ϑ': 'theta', 'ι': 'iota', 'κ': 'kappa', 'λ': 'lambda', 'μ': 'mu', 'µ': 'mu', 'ν': 'nu', 'ξ': 'xi',
  'ο': 'omicron', 'π': 'pi', 'ρ': 'rho', 'σ': 'sigma', 'ς': 'sigma', 'τ': 'tau', 'υ': 'upsilon', 'φ': 'phi',
  'ϕ': 'phi', 'χ': 'chi', 'ψ': 'psi', 'ω': 'omega',
  'Γ': 'gamma', 'Δ': 'delta', 'Θ': 'theta', 'Λ': 'lambda', 'Ξ': 'xi', 'Π': 'pi', 'Σ': 'sigma', 'Υ': 'upsilon',
  'Φ': 'phi', 'Ψ': 'psi', 'Ω': 'omega',
};

// \command → symbol key (looked up in the locale's word table)
const SYM_CS = {
  pm: 'pm', mp: 'mp', times: 'times', div: 'div', cdot: 'cdot', ast: 'times', star: 'star', circ: 'circ', bullet: 'cdot',
  le: 'le', leq: 'le', leqslant: 'le', ge: 'ge', geq: 'ge', geqslant: 'ge', ne: 'ne', neq: 'ne', lt: 'lt', gt: 'gt',
  approx: 'approx', approxeq: 'approx', simeq: 'approx', equiv: 'equiv', sim: 'sim', cong: 'cong', propto: 'propto',
  ll: 'll', gg: 'gg', doteq: 'equals', coloneqq: 'assign', nodeTo: 'towards', givesBit: 'givesBit', endSet: 'endSet', triangleq: 'equals',
  to: 'to', rightarrow: 'to', longrightarrow: 'to', leftarrow: 'gets', gets: 'gets', longleftarrow: 'gets',
  leftrightarrow: 'leftrightarrow', longleftrightarrow: 'leftrightarrow',
  rightleftharpoons: 'equilibrium', leftrightharpoons: 'equilibrium', rightleftarrows: 'equilibrium', hookrightarrow: 'hook',
  leadsto: 'leadsto', rightsquigarrow: 'leadsto',
  Rightarrow: 'implies', implies: 'implies', Longrightarrow: 'implies',
  Leftarrow: 'impliedby', impliedby: 'impliedby', Longleftarrow: 'impliedby',
  Leftrightarrow: 'iff', iff: 'iff', Longleftrightarrow: 'iff', mapsto: 'mapsto', longmapsto: 'mapsto',
  uparrow: 'arrowUp', nearrow: 'up', downarrow: 'arrowDown', searrow: 'down',
  in: 'in', notin: 'notin', ni: 'ni', subset: 'subset', subseteq: 'subseteq', subsetneq: 'subsetneq', varsubsetneq: 'subsetneq',
  supset: 'supset', supseteq: 'supseteq', supsetneq: 'supsetneq', varsupsetneq: 'supsetneq', cup: 'cup', cap: 'cap',
  setminus: 'setminus', smallsetminus: 'setminus', emptyset: 'emptyset', varnothing: 'emptyset',
  forall: 'forall', exists: 'exists', nexists: 'nexists', neg: 'not', lnot: 'not',
  land: 'wedge', wedge: 'wedge', lor: 'vee', vee: 'vee', oplus: 'oplus', otimes: 'otimes',
  infty: 'infty', partial: 'partial', nabla: 'nabla',
  cdots: 'dots', ldots: 'dots', dots: 'dots', dotsc: 'dots', dotsb: 'dots', dotsm: 'dots', dotsi: 'dots', vdots: 'dots', ddots: 'dots',
  therefore: 'therefore', because: 'because', angle: 'angle', measuredangle: 'angle', triangle: 'triangle', symdiff: 'symdiff',
  parallel: 'parallel', perp: 'perp', vdash: 'vdash', backslash: 'backslash', mid: 'mid', nmid: 'ndivides', degree: 'degrees', prime: 'prime',
  hbar: 'hbar', ell: 'ell', Re: 're', Im: 'im', top: 'transposeMark', intercal: 'transposeMark',
  nsubseteq: 'n.subseteq', nsupseteq: 'n.supseteq', nless: 'n.lt', ngtr: 'n.gt', nleq: 'n.le', ngeq: 'n.ge', nsim: 'n.sim', ncong: 'n.cong',
  nparallel: 'n.parallel', nRightarrow: 'n.implies', nLeftarrow: 'n.impliedby', nLeftrightarrow: 'n.iff',
  dagger: 'dagger', colon: 'colon', bmod: 'mod', mod: 'mod',
  prec: 'prec', succ: 'succ', preceq: 'preceq', succeq: 'succeq', preccurlyeq: 'preceq', succcurlyeq: 'succeq',
  complement: 'complement', odot: 'odot', ominus: 'ominus', uplus: 'uplus', veebar: 'xor', barwedge: 'nand', models: 'models', vDash: 'models', bowtie: 'bowtie',
  square: 'square', Box: 'square', blacksquare: 'square', checkmark: 'check',
};

// single characters → symbol key
const SYM_CH = {
  '+': 'plus', '-': 'minus', '−': 'minus', '–': 'minus', '=': 'equals', '<': 'lt', '>': 'gt', '/': 'over', '*': 'times',
  '!': 'factorial', '%': 'percent', '°': 'degrees', ':': 'colon',
  '×': 'times', '÷': 'div', '·': 'cdot', '⋅': 'cdot', '∙': 'cdot', '±': 'pm', '∓': 'mp',
  '≤': 'le', '≥': 'ge', '⩽': 'le', '⩾': 'ge', '≠': 'ne', '≈': 'approx', '≃': 'approx', '≡': 'equiv', '∼': 'sim', '≅': 'cong',
  '∝': 'propto', '≪': 'll', '≫': 'gg',
  '→': 'to', '⟶': 'to', '⇝': 'leadsto', '↝': 'leadsto', '←': 'gets', '⟵': 'gets', '↔': 'leftrightarrow', '⇒': 'implies', '⟹': 'implies', '⇌': 'equilibrium',
  '⇐': 'impliedby', '⇔': 'iff', '⟺': 'iff', '↦': 'mapsto', '↑': 'arrowUp', '↓': 'arrowDown',
  '∈': 'in', '∉': 'notin', '∋': 'ni', '⊂': 'subset', '⊆': 'subseteq', '⊃': 'supset', '⊇': 'supseteq',
  '∪': 'cup', '∩': 'cap', '∖': 'setminus', '∅': 'emptyset', '∀': 'forall', '∃': 'exists', '∄': 'nexists',
  '¬': 'not', '∧': 'wedge', '∨': 'vee', '⊕': 'oplus', '⊗': 'otimes',
  '∞': 'infty', '∂': 'partial', '∇': 'nabla', '…': 'dots', '⋯': 'dots', '∴': 'therefore', '∵': 'because',
  '∠': 'angle', '△': 'triangle', '∥': 'parallel', '⊥': 'perp', '⊢': 'vdash', '∣': 'mid', '∤': 'ndivides', 'ℏ': 'hbar', 'ℓ': 'ell',
  '∘': 'circ', '†': 'dagger', '⊤': 'transposeMark',
  // the same signs under other characters, and those seldom written: none may be left out
  '⟷': 'leftrightarrow', '⟸': 'impliedby', '⟼': 'mapsto', '➔': 'to', '➜': 'to', '➝': 'to', '➞': 'to', '⇄': 'equilibrium', '⇆': 'equilibrium',
  '⇋': 'equilibrium', '↪': 'hook', '∕': 'over', '⁄': 'over', '—': 'minus', '‑': 'minus', '‐': 'minus', '∗': 'times', '⁎': 'times', '⋆': 'star',
  '•': 'cdot', '∊': 'in', '∍': 'ni', '∌': 'n.ni', '⊄': 'n.subset', '⊅': 'n.supset', '⊈': 'n.subseteq', '⊉': 'n.supseteq', '⊊': 'subsetneq',
  '⊋': 'supsetneq', '≢': 'n.equiv', '≉': 'n.approx', '≄': 'n.approx', '≁': 'n.sim', '≇': 'n.cong', '≮': 'n.lt', '≯': 'n.gt', '≰': 'n.le',
  '≱': 'n.ge', '≦': 'le', '≧': 'ge', '∦': 'n.parallel', '⇏': 'n.implies', '⇍': 'n.impliedby', '⇎': 'n.iff', '↛': 'n.to', '≔': 'assign',
  '≜': 'equals', '≝': 'equals', '≐': 'equals', '∽': 'sim', '∶': 'colon', '⋮': 'dots', '⋱': 'dots', '⋰': 'dots', '‥': 'dots', '‰': 'permille',
  '≺': 'prec', '≻': 'succ', '≼': 'preceq', '≽': 'succeq', '⊙': 'odot', '⊖': 'ominus', '⊎': 'uplus', '⊻': 'xor', '⊼': 'nand', '⊽': 'nor',
  '⊨': 'models', '⋈': 'bowtie', '□': 'square', '■': 'square', '∎': 'square', '✕': 'times', '✖': 'times', '✓': 'check', '✔': 'check', '✗': 'cross', '✘': 'cross',
};
// … in a sentence: not the marks of a list, a dash, a hyphen (an arrow up is not "augmente" there)
const PLAIN_SIGNS = new RegExp(`[${Object.keys(SYM_CH).filter((c) => c > '\u00BE' && !/[–—‑‐·⋅∙…⋮⋱⋰‥•□■∎†⊤∗⁎⋆↑↓✓✔✗✘∶]/.test(c)).join('')}°]`, 'g');
// a sign without words: said so, a formula with a hole would be written wrong
const UNKNOWN_SIGN = /[\u2190-\u22FF\u27F0-\u27FF\u2A00-\u2AFF]/;
// 𝔼, ℙ, 𝒫, ℱ: a letter in another style
const STYLED = /[\u2102-\u2131\u{1D400}-\u{1D7FF}]/u;
const styledLetter = (c) => {
  const plain = STYLED.test(c) ? c.normalize('NFKC') : c, at = c.codePointAt(0);
  if (plain === c || !/^[A-Za-z]$/.test(plain)) return null;
  const script = /[ℬℰℱℋℐℒℳℛ]/.test(c) || (at >= 0x1D49C && at <= 0x1D503), double = /[ℂℍℕℙℚℝℤ]/.test(c) || (at >= 0x1D538 && at <= 0x1D56B);
  const letter = { t: 'id', v: plain };
  return script || double ? { t: 'font', k: script ? 'mathcal' : 'mathbb', body: [letter] } : letter;
};

const BIGOP_CS = {
  sum: 'sum', prod: 'prod', coprod: 'coprod', int: 'int', iint: 'iint', iiint: 'iiint', oint: 'oint',
  bigcup: 'bigcup', bigcap: 'bigcap', bigoplus: 'bigoplus', bigotimes: 'bigotimes', bigvee: 'bigvee', bigwedge: 'bigwedge',
  intop: 'int', smallint: 'int',
};
const BIGOP_CH = { '⋁': 'bigvee', '⋀': 'bigwedge', '∐': 'coprod', '∑': 'sum', '∏': 'prod', '∫': 'int', '∬': 'iint', '∭': 'iiint', '∮': 'oint', '⋃': 'bigcup', '⋂': 'bigcap' };

const FN_CS = new Set(['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'arcsin', 'arccos', 'arctan', 'arccot', 'sinh', 'cosh',
  'tanh', 'coth', 'log', 'ln', 'lg', 'exp', 'det', 'gcd', 'lcm', 'max', 'min', 'sup', 'inf', 'lim', 'limsup', 'liminf',
  'arg', 'deg', 'dim', 'ker', 'Pr', 'sgn', 'tr', 'rank', 'argmax', 'argmin']);
const FN_ALIASES = { tg: 'tan', ctg: 'cot', cosec: 'csc', arctg: 'arctan', sen: 'sin', sign: 'sgn', trace: 'tr', varlimsup: 'limsup', varliminf: 'liminf' };
const LIMOPS = new Set(['lim', 'limsup', 'liminf', 'max', 'min', 'sup', 'inf', 'argmax', 'argmin']);

const TEXT_CS = new Set(['text', 'textrm', 'textbf', 'textit', 'textsf', 'texttt', 'textnormal', 'textup', 'textsc', 'mbox', 'hbox', 'emph', 'intertext', 'shortintertext']);
const FONT_CS = new Set(['mathrm', 'mathit', 'mathbf', 'mathsf', 'mathtt', 'boldsymbol', 'bm', 'mathbb', 'mathcal', 'mathfrak',
  'mathscr', 'mathnormal', 'symbf', 'symit', 'symrm', 'pmb', 'Bbb', 'bold', 'mathbfit', 'mathds']);
const ACCENT_CS = { hat: 'hat', widehat: 'widehat', bar: 'bar', overline: 'bar', vec: 'vec', overrightarrow: 'vec', dot: 'dot', ddot: 'ddot', tilde: 'tilde', widetilde: 'tilde' };
// one argument, spoken as if the command were not there
const TRANSPARENT_CS = new Set(['boxed', 'fbox', 'cancel', 'bcancel', 'xcancel', 'smash', 'overbrace', 'underbrace', 'underline', 'substack',
  'check', 'breve', 'acute', 'grave', 'mathring', 'overleftarrow', 'overleftrightarrow', 'underrightarrow', 'mathop', 'mathrel',
  'mathbin', 'mathord', 'mathopen', 'mathclose', 'mathpunct', 'mathinner', 'ensuremath', 'lowercase', 'uppercase']);
// one argument, not spoken at all
const DROP_ARG_CS = new Set(['phantom', 'hphantom', 'vphantom', 'label', 'tag', 'hspace', 'vspace', 'color', 'ref', 'eqref', 'cite']);
// no arguments, not spoken
const SKIP_CS = new Set([',', ';', ':', '!', ' ', '>', 'enspace', 'thinspace', 'medspace', 'thickspace', 'negthinspace',
  'negmedspace', 'negthickspace', 'displaystyle', 'textstyle', 'scriptstyle', 'scriptscriptstyle', 'limits', 'nolimits',
  'nonumber', 'notag', 'big', 'Big', 'bigg', 'Bigg', 'bigl', 'bigr', 'bigm', 'Bigl', 'Bigr', 'Bigm', 'biggl', 'biggr', 'biggm',
  'Biggl', 'Biggr', 'Biggm', 'hline', 'toprule', 'midrule', 'bottomrule', 'centering', 'noindent', 'par', 'allowbreak',
  'strut', 'mathstrut', 'relax', 'protect', 'rm', 'bf', 'it', 'cal', 'sf', 'tt', 'normalsize', 'small', 'large', 'Large',
  'tiny', 'hfill', 'nobreak', 'break', '#', '_', '-', '/', 'null', 'unicode']);
const PAUSE_CS = new Set(['quad', 'qquad', '\\', 'newline', 'cr']);

// \lbrace … \rbrace style pairs: opener → [closers, open glyph, close glyph]
const CS_DELIMS = {
  '{': [['}', 'rbrace'], '{', '}'], lbrace: [['}', 'rbrace'], '{', '}'],
  langle: [['rangle'], '⟨', '⟩'], lfloor: [['rfloor'], '⌊', '⌋'], lceil: [['rceil'], '⌈', '⌉'],
  llbracket: [['rrbracket'], '⟦', '⟧'],
  lvert: [['rvert'], '|', '|'], lVert: [['rVert'], '‖', '‖'],
};
const CH_DELIMS = { '⟨': ['⟩', '⟨', '⟩'], '⌊': ['⌋', '⌊', '⌋'], '⌈': ['⌉', '⌈', '⌉'], '⟦': ['⟧', '⟦', '⟧'] };

const NUMBER_SETS = { 'ℝ': 'R', 'ℕ': 'N', 'ℤ': 'Z', 'ℚ': 'Q', 'ℂ': 'C' };
const SUP_DIGITS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', 'ⁿ': 'n' };
// A₁, xᵢ, pᵏ, qⁿ⁻ᵏ, Aᶜ: small signs, for _{…} and ^{…}
const small = (signs, letters) => Object.fromEntries([...signs].map((c, i) => [c, letters[i]]));
const SMALL_DOWN = small('₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ', '0123456789+-=()aehijklmnoprstuvx');
const SMALL_UP = small('⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ', '0123456789+-=()niabcdefghjklmoprstuvwxyz');
const DOWN = Object.keys(SMALL_DOWN).join(''), UP = Object.keys(SMALL_UP).join('');
const smallScripts = (tex) => tex.split(/(\\(?:text[a-z]*|mbox)\s*\{[^{}]*\})/).map((part, k) => (k % 2 ? part
  : part.replace(new RegExp(`[${DOWN}]+`, 'g'), (run) => `_{${[...run].map((c) => SMALL_DOWN[c]).join('')}}`)
    .replace(new RegExp(`[${UP}]+`, 'g'), (run) => `^{${[...run].map((c) => SMALL_UP[c]).join('')}}`))).join('');
// A₁, Aᶜ, pᵏ in a sentence (not H₂O; x², 10⁻³, 2ⁿ are read by replacePlainSymbols)
const SMALL_AFTER_NAME = new RegExp(`(^|[^\\p{L}\\p{N}\\\\])([A-Za-z\u00B5\u0391-\u03A9\u03B1-\u03C9])([${DOWN}${UP}]+)(?![\\p{L}\\p{N}])`, 'gu');
const VULGAR = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4' };

const NEGATED = { equals: 'ne', in: 'notin', exists: 'nexists', mid: 'ndivides', divides: 'ndivides' };
// ⊄, ⊉, ≢, ⇏ …: 'n.subset' is said as the negation of 'subset' ("n'est pas inclus dans")
for (const k of ['subset', 'subseteq', 'supset', 'supseteq', 'subsetneq', 'supsetneq', 'prec', 'succ', 'models', 'ni', 'lt', 'gt', 'le', 'ge', 'approx', 'equiv', 'sim', 'cong', 'propto',
  'to', 'implies', 'impliedby', 'iff', 'parallel', 'perp']) NEGATED[k] = 'n.' + k;
// symbols that behave like a noun or a postfix mark: a minus sign after one of these is a subtraction
// the names of laws as a course shortens them: X ⇝ \text{Bin}(n ; p)
const LAW_NAMES = [[/^Bern?(?:oulli)?$/i, 'Bern'], [/^(?:Bin(?:om(?:iale?|ial)?)?)$/i, 'B'], [/^Pois(?:s(?:on)?)?$/i, 'P'],
  [/^G[eé]om?(?:[eé]tri(?:que|c))?$/i, 'G'], [/^Exp(?:onentiel(?:le)?|onential)?$/i, 'E'], [/^Unif(?:orme?)?$/i, 'U'],
  [/^Hyp(?:er)?(?:g[eé]o(?:m[eé]trique|metric)?)?$/i, 'H'], [/^Norm(?:ale?)?$/i, 'N'], [/^Pascal$/i, 'Pascal']];
const NOUN_SYMS = new Set(['infty', 'emptyset', 'dots', 'degrees', 'percent', 'factorial', 'prime', 'hbar', 'ell', 'star', 'dagger']);
const ADDITIVE = new Set(['plus', 'minus', 'pm', 'mp']);
const RELATIONS = new Set(['equals', 'lt', 'gt', 'le', 'ge', 'ne', 'approx', 'equiv', 'sim', 'cong', 'propto', 'll', 'gg',
  'to', 'gets', 'leftrightarrow', 'implies', 'impliedby', 'iff', 'mapsto', 'vdash', 'assign', 'towards', 'givesBit', 'in', 'notin', 'ni', 'subset', 'subseteq', 'supset', 'supseteq',
  'subsetneq', 'supsetneq', 'prec', 'succ', 'preceq', 'succeq', 'models', 'bowtie']);
for (const k of [...RELATIONS]) if (NEGATED[k]) RELATIONS.add(NEGATED[k]);
const QUANTIFIERS = new Set(['forall', 'exists', 'nexists', 'existsOne']);
// \text{si } (x, y) \in D, \text{l'arc } (i, j): a word of the sentence, not the name of a function
// signs typed in the words of a formula: \text{si x ≥ 0}, \text{coût = 3 × 5}
const TYPED_SIGNS = /[×÷±∓≤≥⩽⩾≠≈≃≡→⟶←↔⇒⟹⇐⇔⟺∈∉⊂⊆∪∩∖∅∀∃√∞·²³ⁿ₀-₉½¼¾ℝℕℤℚℂ\u0391-\u03A9\u03B1-\u03C9]|[<>!:]=|=>|->|[\p{L}\p{N})\]]\s*[+=<>]\s*[\p{L}\p{N}(]|\d\s+-\s+\d/u;
// Z = 3x₁ + 2x₂, x₁ - x₂ ≤ 4, 3x - 2y = 6 typed without $: one formula, not names between signs
const COEFFICIENT = '(?:\\d+(?:[.,]\\d+)?)?', ALONE = '(?![\\p{L}\\p{N}_])';
const TYPED_OPERAND = `(?:(?:\\d+(?:[.,]\\d+)?[ \\u00a0]?)?[A-Za-z][${DOWN}]+['’′]{0,3}[${UP}]*\uE0F5?${ALONE}|${COEFFICIENT}(?!m[²³])[A-Za-z][${UP}]+${ALONE}|${COEFFICIENT}[A-Za-z]['’′]?\uE0F5?${ALONE}|\\d+(?:[.,]\\d+)?${ALONE})`;
const TYPED_SUM = new RegExp(`(^|[^\\p{L}\\p{N}_$\\\\.,/${DOWN}${UP}])([-−]?${TYPED_OPERAND}(?:(?:[ \\u00a0]*(?:(?:<(?!/?[a-z]{1,6}>)|>)=?|[+*×·/=≤≥⩽⩾≠−])[ \\u00a0]*[-−]?|[ \\u00a0]+[-–][ \\u00a0]+)${TYPED_OPERAND})+)(?![\\p{L}\\p{N}_]|['’]\\p{L}|[ \\u00a0]*[({])`, 'gu');
// x = x' - x'', Z' = 2x1 + 3x2' and y'' - 3y' + 2y = 0 typed without $: with a mark on a name, one formula too
const PRIMED_OPERAND = `(?:(?:\\d+(?:[.,]\\d+)?[ \\u00a0]?)?[A-Za-z](?:(?:[${DOWN}]+|\\d{1,2})['’′]{1,3}|['’′]{1,3}[${DOWN}]*)[${UP}]*${ALONE}|${COEFFICIENT}(?!m[²³])[A-Za-z](?:[${DOWN}]+|\\d{1,2})?[${UP}]*\uE0F5?${ALONE}|\\d+(?:[.,]\\d+)?${ALONE})`;
const PRIMED_SUM = new RegExp(TYPED_SUM.source.split(TYPED_OPERAND).join(PRIMED_OPERAND).replace("['’]\\p{L}", "['’′]"), 'gu');
const PRIME_MARK = /(?:^|[^\p{L}\p{N}_])(?:\d+(?:[.,]\d+)?)?[A-Za-z][\d₀-₉]{0,2}['’′]{1,3}(?!\p{L})/u;
const OPENS_QUOTE = /(?:^|[\s([{,;:=+])['‘](?=[^\s'’])/g;
/** Is what follows this start of a line inside 'quotes'? */
function inQuote(before) {
  let open = 0;
  for (const m of `${before}x`.matchAll(OPENS_QUOTE)) open = m.index + m[0].length;
  return !!open && !/[^\s([{,;:=+]['’](?![\p{L}\p{N}])/u.test(before.slice(open));
}
const nearBefore = (whole, end) => whole.slice(Math.max(0, end - 120), end).split('\n').pop();
/** A sum typed inside quotes, without the mark that closes them; null when they close inside it ('B' + 1). */
function unquoted(sum, before) {
  if (!/['’]/.test(sum) || !inQuote(before)) return [sum, ''];
  return /^[^'’]*['’]$/.test(sum) ? [sum.slice(0, -1), sum.slice(-1)] : null;
}
// l'*interface*, d'**une**, l'`int`, l'«état», l'$x$: a word glued to its apostrophe, whatever its style
const STYLED_WORD = /^(?:\*{2,3}\p{L}|\*\p{L}[^*\n]*\*|_{1,3}\p{L}|~~\p{L}|["«“][ \u00a0]?\p{L}|<\p{L}|[`\uE000-\uF8FF])/u;
const elided = (written, next, formula) => /(?:^|[^\p{L}\p{N}])[cdjlmnst]['’]$/iu.test(written) && (next ? STYLED_WORD.test(next) : formula && !/[ST]['’]$/.test(written));
const sumTex = (sum) => smallScripts(sum).replace(/[–−]/g, '-').replace(/\*/g, '\\times ').replace(/\uE0F5/g, '^*').replace(/[’′]/g, "'");
const SMALL_SIGN = new RegExp(`[${DOWN}${UP}]`), WRITTEN_MATHS = /(\\\$|\$\$[\s\S]*?\$\$|\$(?:\\[\s\S]|[^$\\])*\$)/;
// Z* = 2600, x₁* and x₂*: the best value (not the end of *some words*)
const TYPED_STAR = new RegExp(`(^|[\\s(=,;:*])([A-Za-z][${DOWN}]*)\\*(?=[ \\u00a0]*[=≤≥]|[\\s).,;:]|$)`, 'gm');
const TYPED_STARRED = new RegExp(`([A-Za-z][${DOWN}]*)\\uE0F5(?![^$\\n]*\\^\\*\\$)`, 'g');
/** The same text with these sums between $ signs. */
function typedSums(text, vertices) {
  if (PRIME_MARK.test(text)) {
    text = text.split(WRITTEN_MATHS).map((part, k, parts) => (k % 2 ? part : part.replace(PRIMED_SUM, (all, pre, typed, at, whole) => {
      if (elided(typed, whole.slice(at + all.length, at + all.length + 80), k + 1 < parts.length)) return all;
      const [sum, end] = unquoted(typed, nearBefore(whole, at + pre.length)) || ['', ''];
      if (!PRIME_MARK.test(sum)) return all;
      // E - E' - T: a list or a path, unless it is compared with something
      if (/[-–−]/.test(sum) && !(/[=≤≥⩽⩾<>≠]/.test(sum) && (!vertices || /[a-zZ]/.test(sum)))) return all;
      return `${pre}$${sumTex(sum.replace(/([A-Za-z])(\d{1,2})(?!\d)/g, '$1_{$2}'))}$${end}`;
    }))).join('');
  }
  if (/[\p{L}₀-₉]\*(?!\*)/u.test(text)) {
    text = text.split('\n').map((line) => {
      let taken = 0;
      return line.split(WRITTEN_MATHS).map((part, k) => (k % 2 ? part : part.replace(TYPED_STAR, (all, pre, name, at, whole) => {
        const before = whole.slice(0, at + pre.length).replace(/^[ \t]*\*[ \t]/, '');
        if (((before.match(/\*/g) || []).length - taken) % 2) return all;
        taken++;
        return `${pre}${name}\uE0F5`;
      }))).join('');
    }).join('\n');
  }
  if (!SMALL_SIGN.test(text) && !text.includes('\uE0F5') && !/[a-z][ \u00a0]+[-–−][ \u00a0]+[\da-z]|\d[ \u00a0]+[-–−][ \u00a0]+\d*[a-z]/.test(text)) return text;
  return text.split(WRITTEN_MATHS).map((part, k, parts) => (k % 2 ? part : part.replace(TYPED_SUM, (all, pre, typed, at, whole) => {
    if (elided(typed, whole.slice(at + all.length, at + all.length + 80), k + 1 < parts.length)) return all;
    const [sum, end] = unquoted(typed, nearBefore(whole, at + pre.length)) || ['', ''];
    const minus = /[a-z\d][ \u00a0]+[-–−][ \u00a0]+(?:\d|[a-z])/.test(sum) && /[=≤≥⩽⩾<>≠]/.test(sum) && /[a-z]/.test(sum);
    return SMALL_SIGN.test(sum) || sum.includes('\uE0F5') || minus ? `${pre}$${sumTex(sum)}$${end}` : all;
  }).replace(TYPED_STARRED, (_, name) => `$${smallScripts(name)}^*$`))).join('');
}
// E', T'' or x₁' typed without $: a voice says nothing of the mark, so the name becomes a formula ("E prime").
// Left alone: 'E' between quotes, l' arbre, the students' answers.
const PRIMED = /(^|[^\p{L}\p{N}_$\\'’′‘"“«])(\p{L}(?:[₀-₉]{1,2}|\d{1,2})?)(['’′]{1,3})([₀-₉ᵢⱼₖₙₘ]{0,3})(?![\p{L}\p{N}_'’′])/gu;
function typedPrimes(text) {
  if (!/\p{L}[\d₀-₉]{0,2}['’′]/u.test(text)) return text;
  return text.split(WRITTEN_MATHS).map((part, k, parts) => (k % 2 ? part : part.replace(PRIMED, (all, pre, name, marks, low, at, whole) => {
    if (elided(name + marks + low, whole.slice(at + all.length, at + all.length + 80), k + 1 < parts.length)) return all;
    if ((low && name.length > 1) || inQuote(nearBefore(whole, at + pre.length))) return all;
    const next = whole.slice(at + all.length, at + all.length + 12);
    if (!low && /^[cdjlmnst]$/.test(name) && /^[ \u00a0]+(?!(?:et|ou|puis|sont|vaut|and|or|then|is|are)(?!\p{L}))\p{L}{2}/u.test(next)) return all;
    return `${pre}$${smallScripts(name).replace(/^(\p{L})(\d+)$/u, '$1_{$2}')}${"'".repeat(marks.length)}${smallScripts(low)}$`;
  }))).join('');
}
const MATHS_OR_CODE = /(`+[^`\n]*`+|\\\$|\$\$[\s\S]*?\$\$|\$(?:\\[\s\S]|[^$\\])*\$)/;
const TYPED_BARS = new RegExp(`(^|[\\s(=+\\-−*/≤≥<>,;:[{])\\|((?=[^\\s|])[^|\\n]{0,40}[^\\s|])\\|(?![\\p{L}\\p{N}(|])`, 'gu');
/** |w| = 3, |x - 2| ≤ 1, A \ B typed without $. The bars of a table or of a rule are left alone. */
function typedBars(text, letters) {
  if (/[A-ZΩ)] \\ [A-ZΩ({]/.test(text)) text = text.split(MATHS_OR_CODE).map((part, k) => (k % 2 ? part : part.replace(/((?:^|[\s(=∪∩])[A-ZΩ]|\)) \\ (?=[A-ZΩ({])/g, '$1 ∖ '))).join('');
  if (!/\|[^\s|][^|\n]*\|/.test(text)) return text;
  return text.split('\n').map((line) => {
    if ((/^\s*\|.*\|\s*$/.test(line) && (/^\s*\|\s/.test(line) || line.match(/\|/g).length % 2)) || (letters && /→|->|::=/.test(line))) return line;
    return line.split(MATHS_OR_CODE).map((part, k) => (k % 2 ? part : part.replace(TYPED_BARS, (all, pre, inside) => (
      /\p{LC}{4}|["`$\\;:?!%&#~]/u.test(inside) || !/[\p{L}\d]/u.test(inside) ? all : `${pre}$|${inside}|$`)))).join('');
  }).join('\n');
}
/** {w | w contient aa}, D = {(x, y) ∈ ℝ² | x ≤ y} typed without $: one formula. */
const VERTEX = String.raw`(?:[A-Za-z](?:_?\d{1,2}|[₀-₉]{1,2})?['’]?|\d{1,3})`;
// (sA and Bt: the arcs of a source and of a sink)
const LISTED_ONE = String.raw`(?:${VERTEX}|[A-Zs][A-Z]|[A-Z]t|\(\s*${VERTEX}\s*,\s*${VERTEX}\s*\))`;
const LISTED = new RegExp(String.raw`\{\s*(${LISTED_ONE}(?:\s*,\s*${LISTED_ONE})*)\s*\}(?![\p{L}\p{N}_({[^])`, 'uy');
/** {s, A, B}, {(s, A), (A, B)}: the vertices of a cut, the arcs of a tree. */
function listedSet(s, i) {
  LISTED.lastIndex = i;
  const m = /[_^}\]]/.test(s[i - 1] || ' ') ? null : LISTED.exec(s);
  return m && { tex: `\\{${m[1]}\\}`, end: LISTED.lastIndex };
}
function typedSets(text, lists) {
  if (!(lists ? /\{[^\n]*\}/ : /\{[^\n]*[|∣][^\n]*\}/).test(text)) return text;
  return text.split(WRITTEN_MATHS).map((part, k) => {
    if (k % 2) return part;
    let done = '', from = 0;
    for (let i = part.indexOf('{'); i >= 0; i = part.indexOf('{', i + 1)) {
      const set = /[\\$\p{L}\p{N}]/u.test(part[i - 1] || ' ') ? null : builtSetAt(part, i) || (lists && listedSet(part, i));
      if (!set) continue;
      const name = (/(?:^|[\s(,;:])([A-ZΣΓ][\w₀-₉]{0,2}(?:\([A-Za-z]\))?\s*=\s*)$/.exec(part.slice(from, i)) || ['', ''])[1];
      done += `${part.slice(from, i - name.length)}$${name}${set.tex}$`;
      from = set.end;
      i = from - 1;
    }
    return done + part.slice(from);
  }).join('');
}
// x₁ + x₂ ≤ 4, A ∪ B, a^n b^n between backticks: a formula all the same (code has names of several letters, quotes, ;)
const CODE_MATHS = new RegExp(`[∪∩∈∉∋⊂⊆⊄⊃⊇∅∀∃∄≈≃≡≅∞∑∏∫√∖⇒⟹⇐⇔⟺≤≥≠×÷−∧∨¬ₐ-ₜᵢⱼℕℤℝℚℂ${UP}${DOWN}]`);
const CODE_SIGNS = /["`;#@&%$\\~?!]|->|:=|==|\w\[|[A-Za-z]\.[A-Za-z]/;
const CODE_FUNCTIONS = /^(?:max|min|log|ln|exp|sin|cos|tan|card|mod|pgcd|ppcm|gcd|lcm|sup|inf|lim|det|dim)$/i;
const CODE_POWERS = /^(?=.*\^)(?:[a-d01](?:\^(?:[a-z\d]|\{[^{}]{1,8}\}|\([^()]{1,8}\)))?\s*){2,8}$/;
function mathsOfCode(code, letters) {
  const s = code.trim(), [, name = '', braces = ''] = /^((?:[A-ZΣΓ][\w₀-₉]{0,3}['’]?\s*=\s*)?)(\{.*\})$/.exec(s) || [];
  const set = braces && builtSetAt(braces, 0);
  if (set && set.end === braces.length) return name + set.tex;
  if (CODE_SIGNS.test(s) || !(CODE_MATHS.test(s) || (letters && CODE_POWERS.test(s)))) return null;
  if ((s.match(/\p{LC}{2,}/gu) || []).some((w) => !CODE_FUNCTIONS.test(w))) return null;
  return s.replace(/[{}]/g, '\\$&').replace(/\^\\\{(.*?)\\\}|\^\(([^()]*)\)/g, (_, a, b) => `^{${a || b}}`)
    .replace(/[⁰¹²³⁴-⁹⁺⁻ⁿⁱᵏᵐ]+/g, (x) => `^{${x.normalize('NFKD').replace(/\u2212/g, '-')}}`)
    .replace(/\*(?=\s*(?:[=≤≥≠),]|$))/g, '^{*}').replace(/\p{LC}{2,}/gu, (w) => `\\text{${w}}`);
}
const LINK_TEXT = /^(?:si|sinon|et|ou|où|pour|avec|sans|sur|dans|donc|car|alors|puis|quand|lorsque|comme|par|est|sont|soit|soient|entre|sauf|tout|tous|toute|toutes|chaque|if|else|otherwise|and|or|where|for|with|without|on|in|so|since|then|when|as|by|is|are|let|between|except|all|each|every|le|la|les|un|une|des|du|de|au|aux|the|an|of|at|to|from|arcs?|arêtes?|couples?|paires?|points?|sommets?|coins?|cases?|cellules?|edges?|pairs?|vertex|vertices|corners?|cells?)$/i;
const INTERVAL_NEIGHBOURS = new Set(['in', 'notin', 'cup', 'cap', 'subset', 'subseteq', 'subsetneq', 'n.subset', 'n.subseteq', 'setminus']);
const FUNC_LETTERS = new Set(['f', 'g', 'h', 'F', 'G', 'H', 'P', 'E', '\\phi', '\\psi']);
// indices typed as letters that are words: x_{max}, P_{tot}
const INDEX_WORDS = new Set(['max', 'min', 'tot', 'moy', 'obs', 'sup', 'inf', 'ref', 'init', 'abs', 'rel']);
const ADJ_RELATIONS = new Set(['lt', 'gt', 'le', 'ge', 'ne']);
const STATED = new Set([...ADJ_RELATIONS, 'approx']);                    // said with a verb: "est environ égal à"
// words a "de" is shortened before ("P d'aucun appel"); a letter keeps it ("P de A")
const ELIDED = /^(?!(?:onze|oui|ouvrez|entre|et|ou|en|à)(?!\p{L}))[aeiouàâéèêëîïôùûœ]\p{Ll}/u;
const LENGTH_UNIT = /^(?:da|[khdcmµn])?m$/;
// f⁽ⁿ⁾, y⁽⁴⁾: an order of derivation (x⁽ⁱ⁾, θ⁽ᵗ⁾ only carry a number)
const DERIVED_LETTERS = new Set([...FUNC_LETTERS, 'u', 'v', 'w', 'y', 'z']);

// Words said here only (speech-locales.js holds the others)
const SAID = {
  fr: { bothWays: 'flèche dans les deux sens', chevrons: 'entre chevrons', when: 'quand', withIt: 'avec', over: 'au-dessus', under: 'en dessous', edge: 'arête', allOf: 'le tout', leSign: 'inférieur ou égal', geSign: 'supérieur ou égal', neSign: 'différent', endSet: "fin de l'ensemble", openAngle: 'chevron ouvrant', closeAngle: 'chevron fermant', emptyCall: 'parenthèses vides', cardinal: 'le cardinal', size: "le nombre d'éléments de", topBottom: 'la fraction, en haut {n}, en bas {d}', upTo: "jusqu'à", sequence: 'la suite', setOf: "l'ensemble", arrow: 'flèche', arrowTo: 'flèche vers', arrowTyped: 'tiret supérieur', rangeTo: 'à', cutOut: 'points de suspension entre crochets', paragraph: 'Nouveau paragraphe.', newLine: 'À la ligne.', allCapsNote: 'Lettres en majuscules.', row: 'ligne {x}', none: 'vide', restNone: 'le reste vide', columns: 'Tableau de {n} colonnes', table: 'Tableau de {n} colonnes et {r}', tableToWrite: 'Tableau à écrire : {n} colonnes, les titres et {r}. Titres', rows: ['une ligne', '{n} lignes'], endTable: 'Fin du tableau.', toDraw: 'Dessin à faire', endDrawing: 'Fin du dessin.', cross: 'croix', tick: 'coche', column: 'colonne {x}', dashes: '{n} tirets', empties: '{n} cases vides', charDot: 'le caractère point', endMin: 'fin du {f}', inBrackets: 'entre parenthèses', ofParen: ', entre parenthèses,', leftArrow: 'flèche vers la gauche', sameCell: 'et aussi', logical: '{x} logique', runOf: '{n} fois le chiffre {x}', barTwice: 'double barre sur {x}, fin de la barre,', squareOf: 'le carré de {x}', cubeOf: 'le cube de {x}', inParens: '{x} entre parenthèses', overUnder: 'la fraction, numérateur {n}, dénominateur {d}, fin de la fraction,', endSum: 'fin de la somme', endProd: 'fin du produit', allCaps: 'en majuscules', small: 'petit', comma2: 'virgule', dash: 'tiret', bar: 'barre sur {x}, fin de la barre,', barAll: '{x}, le tout barre,', hatAll: 'chapeau sur {x}, fin du chapeau,', tildeAll: 'tilde sur {x}, fin du tilde,', vecAll: 'grande flèche sur {x}, fin de la flèche,', chooseAll: 'le binôme, {n} en haut, {k} en bas, fin du binôme,', rowsCols: 'lignes {a}, colonnes {b}', perSecond: 'par seconde', fill: 'à compléter', openQuote: 'ouvrez les guillemets', closeQuote: 'fermez les guillemets', supPlus: 'exposant plus', supMinus: 'exposant moins', zeros: '{n} zéros', ones: '{n} fois 1', then: 'puis', comma: 'virgule', assign: 'deux-points égal', approxFollows: 'suit à peu près', approxIs: 'est à peu près', tendsTo: 'tend vers' },
  en: { bothWays: 'an arrow both ways', chevrons: 'between angle brackets', when: 'as', withIt: 'with', over: 'above', under: 'below', edge: 'edge', allOf: 'all', leSign: 'less than or equal', geSign: 'greater than or equal', neSign: 'not equal', endSet: 'end of set', openAngle: 'open angle bracket', closeAngle: 'close angle bracket', emptyCall: 'empty parentheses', cardinal: 'the number of elements', size: 'the number of elements in', topBottom: 'the fraction, on top {n}, below {d}', upTo: 'up to', sequence: 'the sequence', setOf: 'the set', arrow: 'arrow', arrowTo: 'arrow to', arrowTyped: 'dash greater than', rangeTo: 'to', cutOut: 'an ellipsis in square brackets', paragraph: 'New paragraph.', newLine: 'New line.', allCapsNote: 'Letters in capitals.', row: 'row {x}', none: 'empty', restNone: 'the rest empty', columns: 'Table with {n} columns', table: 'Table with {n} columns and {r}', tableToWrite: 'Table to write: {n} columns, the headings and {r}. Headings', rows: ['one row', '{n} rows'], endTable: 'End of the table.', toDraw: 'Drawing to make', endDrawing: 'End of the drawing.', cross: 'cross', tick: 'check mark', column: 'column {x}', dashes: '{n} dashes', empties: '{n} empty cells', charDot: 'the character dot', endMin: 'end of the {f}', inBrackets: 'in parentheses', ofParen: ', in parentheses,', leftArrow: 'an arrow to the left', sameCell: 'and also', logical: 'logical {x}', runOf: '{n} times the digit {x}', barTwice: 'double bar over {x}, end of bar,', squareOf: 'the square of {x}', cubeOf: 'the cube of {x}', inParens: '{x} in parentheses', overUnder: 'the fraction, numerator {n}, denominator {d}, end of fraction,', endSum: 'end of the sum', endProd: 'end of the product', allCaps: 'in capitals', small: 'small', comma2: 'comma', dash: 'dash', bar: 'bar over {x}, end of bar,', barAll: '{x}, all under a bar,', hatAll: 'hat over {x}, end of hat,', tildeAll: 'tilde over {x}, end of tilde,', vecAll: 'long arrow over {x}, end of arrow,', chooseAll: 'the binomial, {n} on top, {k} below, end of the binomial,', rowsCols: 'rows {a}, columns {b}', perSecond: 'per second', fill: 'to fill in', openQuote: 'open quote', closeQuote: 'close quote', supPlus: 'superscript plus', supMinus: 'superscript minus', zeros: '{n} zeros', ones: '{n} ones', then: 'then', comma: 'point', assign: 'colon equals', approxFollows: 'approximately follows', approxIs: 'is approximately', tendsTo: 'tends to' },
};

/** 6 or 10⁻³: what a unit can follow ("10⁻³ mol" is still moles). */
function endsNumber(x) {
  return !!x && (x.t === 'num' || (x.t === 'script' && !!x.base && x.base.t === 'num' && !(x.sub && x.sub.length)));
}

/* ─────────────────────────────── tokenizer ─────────────────────────────── */

const isLetter = (c) => (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
const isDigit = (c) => c >= '0' && c <= '9';

/** An English answer that writes 0{,}029 or 1{,}5: its {,} is a decimal comma everywhere (14{,}375 too). */
const commaDecimals = (text) => /(?:^|[^\d,}])0\{,\}\d/.test(text) || /\d\{,\}(?:\d{1,2}|\d{4,})(?!\d)/.test(text);

/** decimalComma: true in French; 'braces' in an English answer with decimal commas. */
function readNumber(rest, decimalComma) {
  let m;
  if (decimalComma !== true) {
    m = decimalComma === 'braces' ? /^\d+\{,\}\d+(?!\d|\{,\}\d|\.\d)/.exec(rest) : /^0,0\d+(?![\d,])/.exec(rest);   // 14{,}375; 0,05
    if (m) return [m[0].length, m[0].replace(/,|\{,\}/, '.')];
    m = /^(?!0)\d{1,3}(?:(?:,|\{,\})\d{3})+(?!\d)(?:\.\d+)?/.exec(rest);       // 1,234,567.89
    if (m) return [m[0].length, m[0].replace(/,|\{,\}/g, '')];
    m = /^\d+\{,\}\d+/.exec(rest);                                              // 3{,}14
    if (m) return [m[0].length, m[0].replace('{,}', '.')];
  } else {
    m = /^\d+(?:\{,\}\d+|,\d+(?![\d,]|\{,\}|\.(?!10\s*\^)\d))/.exec(rest);                            // 3{,}14 or 3,14
    if (m) return [m[0].length, m[0].replace('{,}', ',')];
  }
  m = /^\d*\.\d+|^\d+/.exec(rest);
  return [m[0].length, m[0][0] === '.' ? '0' + m[0] : m[0]];
}

function tokenize(src, decimalComma) {
  const toks = [];
  const n = src.length;
  let i = 0;
  while (i < n) {
    const c = src[i];
    if (c === '\\') {
      const d = src[i + 1];
      if (d === undefined) { i++; continue; }
      if (isLetter(d)) {
        let j = i + 1;
        while (j < n && isLetter(src[j])) j++;
        const name = src.slice(i + 1, j);
        if (src[j] === '*' && (name === 'operatorname' || name === 'tag')) j++;
        toks.push({ t: 'cs', v: name, s: i, e: j });
        i = j;
      } else {
        toks.push({ t: 'cs', v: d, s: i, e: i + 2 });
        i += 2;
      }
      continue;
    }
    if (c === ' ' || c === '\n' || c === '\t' || c === '\r' || c === '\u00a0' || c === '\u202f' || c === '\u2009') {
      let j = i + 1;
      while (j < n && /\s/.test(src[j])) j++;
      toks.push({ t: 'ws', s: i, e: j });
      i = j;
      continue;
    }
    const last = toks[toks.length - 1];
    const dotStartsNumber = c === '.' && isDigit(src[i + 1] || '') &&
      !(last && (last.t === 'num' || (last.t === 'ch' && (isLetter(last.v) || last.v === ')' || last.v === '}'))));
    if (isDigit(c) || dotStartsNumber) {
      const [len, value] = readNumber(src.slice(i), decimalComma);
      toks.push({ t: 'num', v: value, s: i, e: i + len });
      i += len;
      continue;
    }
    const ch = String.fromCodePoint(src.codePointAt(i));
    toks.push({ t: 'ch', v: ch, s: i, e: i + ch.length });
    i += ch.length;
  }
  return toks;
}

/* ───────────────────────────────── parser ───────────────────────────────── */

const sym = (k) => ({ t: 'sym', k });
const isCh = (tok, v) => !!tok && tok.t === 'ch' && tok.v === v;
const isCs = (tok, v) => !!tok && tok.t === 'cs' && tok.v === v;
const LONG_ARROWS = { xrightarrow: 'to', xleftarrow: 'gets', xRightarrow: 'implies', xLeftarrow: 'impliedby', xleftrightarrow: 'leftrightarrow', xLeftrightarrow: 'iff', xmapsto: 'mapsto', xhookrightarrow: 'to' };
/** What stands over or under a sign is kept with it: \xrightarrow{5}, \overset{\text{iid}}{\sim}, \underset{n \to \infty}{\longrightarrow}. */
function labelled(main, over, under) {
  const one = main.length === 1 ? main[0] : null;
  if (!over.length && !under.length) return one || { t: 'brace', body: main };
  // \overset{\rightarrow}{AB}, \overset{-}{X}: an accent
  const accent = over.length === 1 && over[0].t === 'sym' && !(one && one.t === 'sym') && { to: 'vec', minus: 'bar', neg: 'bar', sim: 'tilde' }[over[0].k];
  if (accent) return { t: 'accent', k: accent, body: main };
  if (one && (one.t === 'sym' || one.t === 'labelled')) return { ...one, over: over.length ? over : one.over || [], under: under.length ? under : one.under || [] };
  return { t: 'labelled', body: main, over, under };
}

function pairBars(nodes, type, glyph) {
  const isBar = (x) => x.t === type || (x.t === 'script' && x.base && x.base.t === type);
  const out = [];
  let i = 0;
  while (i < nodes.length) {
    const cur = nodes[i];
    if (cur.t === type) {
      let j = -1;
      for (let k = i + 1; k < nodes.length; k++) if (isBar(nodes[k])) { j = k; break; }
      if (j > i + 1) {
        const group = { t: 'group', open: glyph, close: glyph, body: nodes.slice(i + 1, j) };
        const closer = nodes[j];
        out.push(closer.t === 'script' ? { ...closer, base: group } : group);
        i = j + 1;
        continue;
      }
      out.push(sym(type === 'bar' ? 'mid' : 'parallel'));
      i++;
      continue;
    }
    out.push(cur);
    i++;
  }
  return out;
}

class Parser {
  constructor(src, decimalComma, lang) {
    this.src = src;
    this.lang = lang;
    this.toks = tokenize(src, decimalComma);
    this.i = 0;
  }

  eof() { return this.i >= this.toks.length; }

  peek() {
    while (this.i < this.toks.length && this.toks[this.i].t === 'ws') this.i++;
    return this.toks[this.i];
  }

  isStop(tok, o) {
    if (tok.t === 'ch') {
      if (tok.v === '}') return true;
      if (o.closers && (tok.v === ')' || tok.v === ']')) return true;
      if (o.bracket && tok.v === ']') return true;
      if (o.closeCh && tok.v === o.closeCh) return true;
      if (o.cell && tok.v === '&') return true;
    } else if (tok.t === 'cs') {
      if (tok.v === 'right' || tok.v === 'end') return true;
      if (o.closeCs && o.closeCs.includes(tok.v)) return true;
      if (o.cell && (tok.v === '\\' || tok.v === 'cr')) return true;
    }
    return false;
  }

  parseAll() {
    const out = [];
    while (!this.eof()) {
      out.push(...this.parseSeq({}));
      if (this.eof()) break;
      // parseSeq stopped on a closer nobody was waiting for: drop it and keep going
      const tok = this.toks[this.i++];
      if (isCs(tok, 'right')) this.readDelim();
      else if (isCs(tok, 'end')) this.readRawGroup();
    }
    return out;
  }

  parseSeq(o) {
    const out = [];
    while (this.i < this.toks.length) {
      const tok = this.toks[this.i];
      if (tok.t === 'ws') { this.i++; continue; }
      if (this.isStop(tok, o)) break;
      const start = this.i;
      const r = this.parseItem(o);
      if (this.i === start) this.i++;                 // always make progress
      if (r == null) continue;
      if (Array.isArray(r)) out.push(...r); else out.push(r);
    }
    return pairBars(pairBars(out, 'bar', '|'), 'dbar', '‖');
  }

  parseItem(o) {
    const tok = this.toks[this.i];
    let base = null;
    if (!(tok.t === 'ch' && (tok.v === '^' || tok.v === '_'))) {
      base = this.parseAtom(o);
      if (base == null) return null;
      if (Array.isArray(base)) {
        if (!base.length) return null;
        const last = base.pop();
        return [...base, this.parseScripts(last)];
      }
    }
    return this.parseScripts(base);
  }

  parseScripts(base) {
    let sub = null, sup = null, primes = 0, any = false;
    for (;;) {
      const save = this.i;
      const tok = this.peek();
      // \lim\limits_{x\to 0}, \sum\nolimits^n: the limits switch sits between the operator and its scripts
      if (tok && base && tok.t === 'cs' && (tok.v === 'limits' || tok.v === 'nolimits')) { this.i++; continue; }
      if (!tok || tok.t !== 'ch') { this.i = save; break; }
      if (tok.v === '^') {
        this.i++;
        // 10^-3 written without braces: the sign and the number are both the exponent
        const s = this.toks[this.i], nx = this.toks[this.i + 1];
        if (s && s.t === 'ch' && (s.v === '-' || s.v === '−' || s.v === '+') && nx && nx.t === 'num' && nx.s === s.e) {
          this.i += 2;
          sup = (sup || []).concat([sym(s.v === '+' ? 'plus' : 'minus'), { t: 'num', v: nx.v }]);
          any = true;
          continue;
        }
        const a = this.parseArg();
        sup = sup ? sup.concat(a) : a;
        any = true;
      }
      else if (tok.v === '_') { this.i++; sub = this.parseArg(); any = true; }
      else if (tok.v === "'" || tok.v === '′' || tok.v === '’') { this.i++; primes++; any = true; }
      else if (tok.v === '″') { this.i++; primes += 2; any = true; }
      else if (SUP_DIGITS[tok.v] !== undefined && base) {
        let digits = '';
        while (isCh(this.toks[this.i], this.toks[this.i] && this.toks[this.i].v) && SUP_DIGITS[this.toks[this.i].v] !== undefined) {
          digits += SUP_DIGITS[this.toks[this.i].v];
          this.i++;
        }
        const neg = digits[0] === '-';
        const body = digits.replace(/-/g, '');
        const nodes = /^\d+$/.test(body) ? [{ t: 'num', v: body }] : [...body].map((ch) => ({ t: 'id', v: ch }));
        sup = (sup || []).concat(neg ? [sym('minus'), ...nodes] : nodes);
        any = true;
      } else { this.i = save; break; }
    }
    if (!any) return base;
    // x^{\prime\prime} is the same as x''
    if (sup && sup.length && sup.every((x) => x.t === 'sym' && x.k === 'prime')) { primes += sup.length; sup = null; }
    return { t: 'script', base, sub, sup, primes };
  }

  /** (a star over an arrow is no product) */
  parseLabel() {
    const from = this.i, label = this.parseArg();
    const written = this.toks.slice(from, this.i).filter((x) => x.t !== 'ws' && !isCh(x, '{') && !isCh(x, '}'));
    return written.length === 1 && (isCh(written[0], '*') || isCs(written[0], 'ast') || isCs(written[0], 'star')) ? [{ t: 'text', v: getLocale(this.lang).grammar.star }] : label;
  }

  parseArg() {
    const tok = this.peek();
    if (!tok) return [];
    if (isCh(tok, '{')) {
      this.i++;
      const body = this.parseSeq({});
      if (isCh(this.toks[this.i], '}')) this.i++;
      return body;
    }
    if (tok.t === 'num' && tok.v.length > 1) {          // \frac12 means 1 over 2
      const first = tok.v[0];
      tok.v = tok.v.slice(1);
      return [{ t: 'num', v: first }];
    }
    if (this.isStop(tok, {})) return [];
    const start = this.i;
    const a = this.parseAtom({});
    if (this.i === start) this.i++;
    if (a == null) return [];
    return Array.isArray(a) ? a : [a];
  }

  readRawGroup() {
    const tok = this.peek();
    if (!tok) return '';
    if (!isCh(tok, '{')) { this.i++; return this.src.slice(tok.s, tok.e); }
    let depth = 0, j = this.i;
    for (; j < this.toks.length; j++) {
      const t = this.toks[j];
      if (isCh(t, '{')) depth++;
      else if (isCh(t, '}')) { depth--; if (depth === 0) break; }
    }
    const endPos = j < this.toks.length ? this.toks[j].s : this.src.length;
    const raw = this.src.slice(tok.e, endPos);
    this.i = Math.min(j + 1, this.toks.length);
    return raw;
  }

  // the delimiter that follows \left, \right or \middle
  readDelim() {
    const tok = this.peek();
    if (!tok) return '';
    this.i++;
    if (tok.t === 'ch') return tok.v === '<' ? '⟨' : tok.v === '>' ? '⟩' : tok.v;
    if (tok.t === 'cs') {
      const map = { '{': '{', lbrace: '{', '}': '}', rbrace: '}', '|': '‖', Vert: '‖', lVert: '‖', rVert: '‖',
        vert: '|', lvert: '|', rvert: '|', langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉',
        lbrack: '[', rbrack: ']', lparen: '(', rparen: ')' };
      return map[tok.v] || '';
    }
    return '';
  }

  parseDelimited(open, o) {
    this.i++;
    const body = this.parseSeq({ closers: true, cell: o.cell });
    const tok = this.toks[this.i];
    if (tok && tok.t === 'ch' && (tok.v === ')' || tok.v === ']')) {
      this.i++;
      return { t: 'group', open, close: tok.v, body };
    }
    return body;                                        // unbalanced: speak the contents, forget the bracket
  }

  parseCsDelimited(spec, o) {
    this.i++;
    const [closers, open, close] = spec;
    const body = this.parseSeq({ closeCs: closers, cell: o.cell });
    const tok = this.toks[this.i];
    if (tok && tok.t === 'cs' && closers.includes(tok.v)) {
      this.i++;
      return { t: 'group', open, close, body };
    }
    return body;
  }

  parseLeftRight() {
    this.i++;
    const open = this.readDelim();
    const body = this.parseSeq({});
    let close = '';
    if (isCs(this.toks[this.i], 'right')) { this.i++; close = this.readDelim(); }
    if (open === '(' || open === '[') {
      return { t: 'group', open, close: close === ']' ? ']' : close === ')' ? ')' : open === '(' ? ')' : ']', body };
    }
    return { t: 'group', open, close, body };
  }

  parseEnv() {
    this.i++;
    const name = this.readRawGroup().trim().replace(/\*$/, '');
    if (/^(array|tabular|alignedat|alignat|subarray)$/.test(name)) {
      let tok = this.peek();
      if (isCh(tok, '[')) { while (!this.eof() && !isCh(this.toks[this.i], ']')) this.i++; this.i++; tok = this.peek(); }
      if (isCh(tok, '{')) this.readRawGroup();
    }
    const rows = [[]];
    for (;;) {
      rows[rows.length - 1].push(this.parseSeq({ cell: true }));
      const tok = this.toks[this.i];
      if (!tok) break;
      if (isCh(tok, '&')) { this.i++; continue; }
      if (tok.t === 'cs' && (tok.v === '\\' || tok.v === 'cr')) {
        this.i++;
        const spacing = /^\s*\[\s*-?[\d.]+\s*(?:pt|em|ex|mm|cm|in|mu|px)\s*\]/.exec(this.src.slice(tok.e));
        if (spacing) {
          const until = tok.e + spacing[0].length;
          while (!this.eof() && this.toks[this.i].s < until) this.i++;
        }
        rows.push([]);
        continue;
      }
      if (isCs(tok, 'end')) { this.i++; this.readRawGroup(); }
      break;
    }
    return { t: 'env', name, rows: rows.filter((r) => r.some((c) => c.length)) };
  }

  parseAtom(o) {
    const tok = this.toks[this.i];
    if (tok.t === 'num') { this.i++; return { t: 'num', v: tok.v }; }
    if (tok.t === 'ch') return this.parseChar(tok, o);
    return this.parseCommand(tok, o);
  }

  parseChar(tok, o) {
    const c = tok.v;
    if (isLetter(c)) { this.i++; return { t: 'id', v: c }; }
    switch (c) {
      case '{': {
        this.i++;
        const body = this.parseSeq({});
        if (isCh(this.toks[this.i], '}')) this.i++;
        return { t: 'brace', body };
      }
      case '(': case '[': return this.parseDelimited(c, o);
      case '|': this.i++; return { t: 'bar' };
      case '‖': this.i++; return { t: 'dbar' };
      case ',': case ';': case '.': case '?': this.i++; return { t: 'punct', v: c };
      case '√': this.i++; return { t: 'sqrt', idx: null, body: this.parseArg() };
      case "'": case '′': this.i++; return sym('prime');
      default: break;
    }
    this.i++;
    if (CH_DELIMS[c]) {
      this.i--;
      const [close, open, closeGlyph] = CH_DELIMS[c];
      this.i++;
      const body = this.parseSeq({ closeCh: close, cell: o.cell });
      if (isCh(this.toks[this.i], close)) { this.i++; return { t: 'group', open, close: closeGlyph, body }; }
      return body;
    }
    if (c === '∃' && isCh(this.peek(), '!')) { this.i++; return sym('existsOne'); }
    if (SYM_CH[c]) return sym(SYM_CH[c]);
    if (NUMBER_SETS[c]) return { t: 'id', v: NUMBER_SETS[c] };
    if (BIGOP_CH[c]) return { t: 'bigop', k: BIGOP_CH[c] };
    if (UNICODE_GREEK[c]) return { t: 'greek', k: UNICODE_GREEK[c], up: c !== c.toLowerCase() };
    if (VULGAR[c]) { const [a, b] = VULGAR[c].split('/'); return { t: 'frac', n: [{ t: 'num', v: a }], d: [{ t: 'num', v: b }] }; }
    if (c === '∛' || c === '∜') return { t: 'sqrt', idx: [{ t: 'num', v: c === '∛' ? '3' : '4' }], body: this.parseArg() };
    if (c === '∆') return { t: 'greek', k: 'delta', up: true };
    if (c === '℘') return { t: 'font', k: 'mathcal', body: [{ t: 'id', v: 'P' }] };
    if (c === '∁') return sym('complement');
    if (/\p{Sc}/u.test(c)) return c === '$' ? null : { t: 'text', v: c };                 // 120 €
    if (/\p{L}/u.test(c)) return styledLetter(c) || { t: 'id', v: c };
    if (UNKNOWN_SIGN.test(c) || (c > '\u00BF' && /[\p{Sm}\p{So}]/u.test(c))) return sym('unknownSign');
    return null;                                        // ~ & $ " and anything else: silent
  }

  parseCommand(tok, o) {
    const name = tok.v;
    if (name === 'left') return this.parseLeftRight();
    if (name === 'begin') return this.parseEnv();
    if (name === 'middle') { this.i++; const d = this.readDelim(); return d === '|' ? { t: 'bar' } : null; }
    if (CS_DELIMS[name]) return this.parseCsDelimited(CS_DELIMS[name], o);
    this.i++;

    if (name === 'intervalOO' || name === 'intervalOC' || name === 'intervalCO') {   // produced by frenchIntervals()
      const a = this.parseArg(), b = this.parseArg();
      return { t: 'interval', kind: name.slice(8), a, b };
    }
    if (name === 'frac' || name === 'dfrac' || name === 'tfrac' || name === 'cfrac') {
      const n = this.parseArg(), d = this.parseArg();
      return { t: 'frac', n, d };
    }
    if (name === 'binom' || name === 'dbinom' || name === 'tbinom') {
      const n = this.parseArg(), k = this.parseArg();
      return { t: 'binom', n, k };
    }
    if (name === 'sqrt') {
      let idx = null;
      if (isCh(this.peek(), '[')) {
        this.i++;
        idx = this.parseSeq({ bracket: true });
        if (isCh(this.toks[this.i], ']')) this.i++;
      }
      return { t: 'sqrt', idx, body: this.parseArg() };
    }
    if (TEXT_CS.has(name)) return { t: 'text', v: cleanTextArg(this.readRawGroup(), this.lang) };
    if (name === 'operatorname') {
      const word = this.readRawGroup().replace(/\\[,;:! ]/g, ' ').replace(/[\\{}]/g, '').trim();
      const key = FN_ALIASES[word] || word;
      return FN_CS.has(key) ? { t: 'fn', k: key } : { t: 'fn', k: null, word };
    }
    if (FONT_CS.has(name)) return { t: 'font', k: name, body: this.parseArg() };
    if (ACCENT_CS[name]) return { t: 'accent', k: ACCENT_CS[name], body: this.parseArg() };
    if (name === 'underbrace' || name === 'overbrace') {             // \underbrace{0,3 \times 0,2}_{\text{un succès}}: its label, after it
      const body = this.parseArg();
      if (!isCh(this.peek(), name === 'underbrace' ? '_' : '^')) return { t: 'brace', body };
      this.i++;
      return [{ t: 'brace', body }, { t: 'punct', v: ',' }, { t: 'brace', body: this.parseArg() }, { t: 'punct', v: ',' }];
    }
    if (TRANSPARENT_CS.has(name)) return { t: 'brace', body: this.parseArg() };
    if (DROP_ARG_CS.has(name)) { this.readRawGroup(); return null; }
    if (name === 'textcolor' || name === 'colorbox' || name === 'href') {
      this.readRawGroup();
      return { t: 'brace', body: this.parseArg() };
    }
    if (name === 'stackrel' || name === 'overset') {
      const over = this.parseLabel();
      return labelled(this.parseArg(), over, []);
    }
    if (name === 'underset') {                           // \underset{x \to 0}{\lim}
      const under = this.parseArg(), main = this.parseArg();
      if (main.length === 1 && (main[0].t === 'fn' || main[0].t === 'bigop')) return { t: 'script', base: main[0], sub: under, sup: null, primes: 0 };
      return labelled(main, [], under);
    }
    if (LONG_ARROWS[name]) {
      let under = [];
      if (isCh(this.peek(), '[')) {
        this.i++;
        under = this.parseSeq({ bracket: true });
        if (isCh(this.toks[this.i], ']')) this.i++;
      }
      return labelled([sym(LONG_ARROWS[name])], this.parseLabel(), under);
    }
    if (name === 'pmod') return { t: 'brace', body: [sym('mod'), ...this.parseArg()] };
    if (name === 'not') {
      const start = this.i;
      const tokNext = this.peek();
      if (!tokNext || this.isStop(tokNext, o)) return sym('not');
      const next = this.parseAtom(o);
      if (this.i === start) this.i++;
      if (next && !Array.isArray(next) && next.t === 'sym' && NEGATED[next.k]) return sym(NEGATED[next.k]);
      return [sym('not'), ...(Array.isArray(next) ? next : next ? [next] : [])];
    }
    if (name === '|' || name === 'Vert') return { t: 'dbar' };
    if (name === 'vert') return { t: 'bar' };
    if (name === '%') return sym('percent');
    if (name === '$') return { t: 'text', v: '$' };
    if (name === '&') return sym('and');
    if (PAUSE_CS.has(name)) return { t: 'punct', v: ',' };
    if (SKIP_CS.has(name)) return null;
    if (name === '}' || name === 'rbrace' || name === 'rangle' || name === 'rfloor' || name === 'rceil' || name === 'rvert' || name === 'rVert') return null;
    if (name === 'exists' && isCh(this.peek(), '!')) { this.i++; return sym('existsOne'); }        // ∃!
    if (SYM_CS[name]) return sym(SYM_CS[name]);
    if (BIGOP_CS[name]) return { t: 'bigop', k: BIGOP_CS[name] };
    const fnKey = FN_ALIASES[name] || name;
    if (FN_CS.has(fnKey)) return { t: 'fn', k: fnKey };
    const lower = name[0].toLowerCase() + name.slice(1);
    if (GREEK.has(lower)) return { t: 'greek', k: lower, up: lower !== name };     // up: \Omega, not \omega
    if (GREEK_VARIANTS[name]) return { t: 'greek', k: GREEK_VARIANTS[name] };
    if (/^[RNZQC]$/.test(name)) return { t: 'id', v: name };   // \R, \N … shortcuts for ℝ, ℕ …
    if (name.length === 1) return null;                 // unknown escaped punctuation
    return { t: 'word', v: name };                      // unknown command: say its name
  }
}

function cleanTextArg(raw, lang) {
  let s = raw.replace(/\$([^$]*)\$/g, (_, m) => ' ' + latexToSpeech(m, lang) + ' ')
    .replace(/\\(?:overline|bar)\s*(?:\{\s*([A-Za-z])\s*\}|([A-Za-z])(?![A-Za-z]))/g, (_, a, b) => `${a || b}\u0305`);
  for (let k = 0; k < 4; k++) s = s.replace(/\\[a-zA-Z]+\s*\{([^{}]*)\}/g, '$1');
  return sayMarks(s.replace(/\\([%&#_$ {}])/g, '$1').replace(/~/g, ' ').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}]/g, ''), lang);
}

/** No mark is left for the voice to name: A̅ is "A barre", e with its accent apart is é, a lone ` ´ ¯ is nothing. */
function sayMarks(s, lang) {
  if (!/[\u0100-\u024f\u0300-\u036f\u1e00-\u1eff`´¯‾]/.test(s)) return s;
  const bar = getLocale(lang).t.bar;
  return s.replace(/(^|[^\p{L}\p{M}])(\p{L}\p{M}*)(?![\p{L}\p{M}])/gu, (all, pre, one) => {
    const parts = one.normalize('NFD');
    return /[\u0304\u0305]/.test(parts) ? `${pre}${bar.replace('{x}', () => parts[0].toUpperCase())}` : all;
  }).normalize('NFC').replace(/\p{M}+/gu, '').replace(/(\p{L})´(?=\p{L})/gu, "$1'").replace(/[`´¯‾]/g, ' ');
}

/* ───────────────────────────── helpers on nodes ───────────────────────────── */

const isNumOnly = (nodes) => nodes.length === 1 && nodes[0].t === 'num' && /^\d+$/.test(nodes[0].v);
// Boolean algebra: how +, · and ⊕ are said between letters
const LOGIC_SYMS = { plus: 'or', cdot: 'and', oplus: 'xor', times: 'and' };
// (1011,101)₂, (243)₅, (2F,A)₁₆: every digit below the base, at most one comma or point
function digitsFitBase(digits, radix) {
  const r = Number(radix);
  if (!Number.isInteger(r) || r < 2 || r > 16) return false;
  const parts = String(digits).split(/[.,]/);
  if (parts.length > 2 || parts.some((p) => !p)) return false;
  return parts.every((p) => [...p.toUpperCase()].every((ch) => { const v = '0123456789ABCDEF'.indexOf(ch); return v >= 0 && v < r; }));
}

// (not XOR alone: a CRC is a XOR too)
const STRONG_LOGIC = /bool[ée]?[ae]n|boole|\bN(?:AND|OR)\b|portes? (?:XOR|ou exclusif)|XOR gates?|additionneurs?|(?:full|half)[- ]adders?|portes? logiques?|logic (?:gate|circuit)|circuits? logiques?|tables? de v[ée]rit[ée]|truth tables?|karnaugh|m[ia][nx]terms?|bascules?|flip-flops?|multiplexe|de morgan/i;
/**
 * True when an answer is about logic circuits / Boolean algebra, so its formulas with a bar,
 * a dot or ⊕ are read as logic ("A et B", "non A", "ou exclusif") rather than arithmetic.
 */
export function isLogicTopic(text) {
  // the XOR of a CRC is not Boolean algebra: x^4 + x + 1 keeps its "plus"
  if (!STRONG_LOGIC.test(String(text || '')) && isNetworkTopic(text)) return false;
  // (not \b: in "table de vérité" the é is not a word character for \b, so the end never matched)
  return /(?:^|[^\p{L}\p{N}])(?:bool[ée]?(?:en|enne|ens|ennes|ean|eans)|portes? logiques?|logic gates?|tables? de v[ée]rit[ée]|truth tables?|alg[èe]bre de boole|xor|nand|nor gates?|ou exclusif|exclusive or|flip-flops?|bascules?|multiplexeurs?|multiplexers?|circuits? logiques?|logic circuits?|karnaugh|minterms?|maxterms?|de morgan)(?![\p{L}\p{N}])/iu.test(String(text || ''))
    || /(?:^|[^\p{L}\p{N}])NOR(?![\p{L}\p{N}])/u.test(String(text || ''));           // (not "neither… nor")
}
/**
 * True when an answer is about grammars, parsing or automata, so an arrow in a rule is "donne",
 * a bar "ou", and the end marker "dollar" (see readGrammar).
 */
export function isGrammarTopic(text) {
  const s = String(text || '');
  // Whole words only, and the abbreviations in capitals: "méthode adaptée", "additionner" and "parser un
  // fichier" are not about grammars, and 0,01 or p^k q^(n-k) would then be read as words of a language.
  return GRAMMAR_WORDS.test(s) || GRAMMAR_NAMES.test(s) || TRANSITIONS.test(s);
}
// The transition table of an automaton: a row per state, → at the initial one, * at the final ones
const TRANSITIONS = /^\s*\|\s*\**(?:[ÉEée]tats?|states?)\**\s*\|.*(?:\n\s*\|.*)*?\n\s*\|\s*\$?(?:→|->|\\to(?![A-Za-z])|\*)/im;

// what typedGrammar() leaves as it is when nothing is said: only the letters are looked at
const AS_TYPED = { signs: Object.fromEntries([...'()[]*+/'].map((c) => [c, c])), to: '→', dollar: ' ' };

/**
 * The capitals an answer about grammars says "grand", in its rules, stacks and tables: all of them once a small letter
 * could be taken for one, in S → a S b or next to the same letter (the states A, B, C read a and b). None in E → E + T | id.
 */
function twins(text) {
  const seen = new Set();
  let mixed = false;
  const marked = typedGrammar(typedRules(text.replace(/```[\s\S]*?(?:```|$)/g, ' ')), replaceMath, AS_TYPED);
  for (const [part] of marked.matchAll(/\$(?:\\.|[^$\\\n])+\$|`[^`\n]+`|^\s*\|.*$/gm)) {
    const bare = part.replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}|\\[A-Za-z]+/g, ' ');
    if (/→|->|⇒|=>|\\(?:to|(?:long|x)?rightarrow|(?:Long|xR|R)ightarrow|Longrightarrow)(?![A-Za-z])/.test(part)) mixed = mixed || (/(?:^|[^A-Za-z])[A-Z](?![A-Za-z0-9.])/.test(bare) && /(?:^|[^A-Za-z])[a-z](?![A-Za-z0-9._^])/.test(bare)) || /(?:^|[^A-Za-z])(?:[a-z]+[A-Z]|[A-Z]+[a-z](?![a-z]))/.test(bare);
    for (const [w] of bare.matchAll(/[A-Za-zÀ-ÿ]+(?![A-Za-zÀ-ÿ0-9.])/g)) {
      // (the state AC of a table)
      if (w.length === 1 || (part[0] !== '$' && part[0] !== '`' && isStateSet(w)) || (w.length < 5 && /^[A-Za-z]+$/.test(w) && /[a-z]/.test(w) && /[A-Z]/.test(w.slice(1)))) for (const c of w) seen.add(c);
    }
  }
  const capitals = [...seen].filter((c) => c >= 'A' && c <= 'Z'), both = capitals.filter((c) => seen.has(c.toLowerCase()));
  // "grand A, grand B, C": once some are said so, the one that is not would be written small
  return new Set(mixed || both.length ? capitals : []);
}

/** The formulas of an answer, those of its tables too; not its code. */
function mathsOf(text, proba = false) {
  const all = [];
  replaceMath((proba ? probaMaths : fixMath)(String(text || '')).replace(/```[\s\S]*?(?:```|$)|`[^`\n]+`/g, (m) => {
    // (the steps to draw a graph are said too)
    const data = m.endsWith('```') ? graphSource(m) : null, model = data != null && parseGraph(data, 'en');
    return model ? graphSteps(model, 'en').map((s) => s.text).join(' ') : ' ';
  }), (tex) => { all.push(tex); return ''; });
  return all;
}

/**
 * The capitals said "grand" in the whole answer: X when x is used too, in any formula.
 * e^x and dx are not the small letters of E and D.
 */
function answerCaps(formulas, pairs, logic) {
  const caps = caseLetters(formulas.map((t) => t.replace(/(^|[^A-Za-z\\])e\s*\^/g, '$1 ^').replace(/(\\[,;:! ]|\\frac\s*\{|[\s{})])d(?=\s*[a-z](?![a-z]))/g, '$1 ')));
  if (pairs) for (const c of pairs) caps.add(c);
  // the mean \overline{X}, the objective \max Z: x and z would be as usual
  for (const t of logic ? [] : formulas) {
    for (const m of t.matchAll(/\\(?:overline|bar)\s*\{?\s*([X-Z])\s*\}?(?![\w']*\s*[A-Z])|\\(?:max|min)\s*(?:\{\s*\})?\s*(Z)(?![A-Za-z])/g)) caps.add(m[1] || m[2]);
  }
  return caps;
}

/**
 * Probability: the capitals that would be written small when they are the only ones of their letter in the
 * answer: the total N and the cumulative N_i, the function F, K good ones out of N, X_1, P_n, the quartile Q_1.
 */
function probaCaps(formulas) {
  const caps = new Set(), named = new Set(), seen = new Set();
  for (const tex of formulas) {
    // the events and the variables: what P, E, V are said of (always capitals)
    const calls = tex.replace(/\\(?:math[a-z]+|text[a-z]*|operatorname)\s*\{\s*(P|E|V|Var|Cov)\s*\}/g, ' $1 ');
    for (const m of calls.matchAll(/(?:^|[^A-Za-z\\])(?:P|E|V|Var|Cov)\s*(?:_\s*([A-Za-z0-9]|\{(?:[^{}]|\{[^{}]*\})*\})\s*)?(?:\\left\s*)?[([]((?:[^()[\]]|\((?:[^()]|\([^()]*\))*\))*)/g)) {
      for (const [c] of `${m[1] || ''} ${m[2]}`.replace(/\\(?:text[a-z]*|mbox)\s*\{[^{}]*\}|\\[A-Za-z]+/g, ' ').matchAll(/[A-Z]/g)) named.add(c);
    }
    const t = tex.replace(/\\(?:text[a-z]*|math[a-z]+|operatorname|mbox|begin|end)\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, ' ');
    for (const m of t.matchAll(/(?:^|[^A-Za-z\\])(?:([NFK])(?![A-Za-z])|(X)\s*_|(P)\s*_(?:[A-Za-z0-9]|\{[^{}]*\})(?!\s*(?:\\left\s*)?[(\[]))/g)) caps.add(m[1] || m[2] || m[3]);
    for (const m of t.matchAll(/(?:^|[^A-Za-z\\])([A-Z])(?![A-Za-z])/g)) seen.add(m[1]);
  }
  // Q_1, L_1, S, G: names that nothing else shows to be capitals (A to E are events, X, Y, Z variables)
  for (const c of seen) if (!/[A-EPVX-Z]/.test(c) && !named.has(c)) caps.add(c);
  return caps;
}

/**
 * In dictation every capital is said "grand X" and a small letter as it is. An answer whose names are
 * all capitals (a Boolean function, sets, the rules E → T with id) is said without "grand", once it has
 * been announced (see tableReader); there the rare small letter of a logic answer is the one marked.
 */
function allCapitals(text, formulas, grammar, logic) {
  const small = new Set(), big = new Set();
  let capitals = 0;
  const cells = [...text.replace(/```[\s\S]*?(?:```|$)/g, ' ').matchAll(/\|\s*([A-Za-z])\s*(?=\|)/g)].map((m) => m[1]);
  const rules = grammar ? [...text.matchAll(/`([^`\n]+)`|^.*(?:→|->).*$/gm)].map((m) => m[1] || m[0].replace(/\$[^$]*\$/g, ' ')) : [];
  for (const tex of [...formulas, ...cells, ...rules]) {
    const bare = tex.replace(/\\begin\{(?:array|tabular)\}\s*\{[^{}]*\}/g, ' ')
      .replace(/\\(?:text[a-z]*|mathrm|operatorname|mbox|mathbb|begin|end)\s*\{[^{}]*\}|\\[A-Za-z]+/g, ' ');
    for (const [w] of bare.matchAll(/[A-Za-zÀ-ÿ]+/g)) {
      if (/^[A-Z]+$/.test(w) && w.length < 5) { capitals += w.length; for (const c of w) big.add(c); }
      else if (w.length === 1 || !(grammar || /^[a-z]{3,}$/.test(w))) for (const c of w) if (c >= 'a' && c <= 'z') small.add(c);
    }
  }
  return capitals > 3 && small.size <= (logic ? Math.floor(big.size / 2) : 0);
}

/**
 * How the notation of an answer is said: as logic, as grammars, as networks. The chosen course settles
 * it from the first word (an exercise alone may never name its subject), unless the text is clearly
 * about the other one. Without a course, the subject named most often wins.
 */
export function topicsOf(text, course = '') {
  const formulas = mathsOf(text, course === 'proba');
  // An answer about chances is about nothing else, whatever its story: it quotes De Morgan, counts the breakdowns of an
  // "automate" or of a "porte logique", the errors of a binary channel; its + stays "plus" and its × "fois".
  const chances = course === 'proba' || (!course && formulas.some((tex) => PROBA_SIGNS.test(tex)));
  let grammar = !chances && isGrammarTopic(text), network = course !== 'proba' && isNetworkTopic(text);
  if (course === 'compilation') {
    // ("adresse IP" once does not make it a network exercise)
    grammar = grammar || !network || (String(text).match(new RegExp(NETWORK_WORDS.source, `${NETWORK_WORDS.flags}g`)) || []).length < 3;
    network = false;
  } else if (course === 'reseau') {
    network = network || !grammar;
    grammar = false;
  } else if (grammar && network) {
    const many = (re) => (String(text).match(new RegExp(re.source, `${re.flags}g`)) || []).length;
    network = many(NETWORK_WORDS) + many(NETWORK_NAMES) > many(GRAMMAR_WORDS) + many(GRAMMAR_NAMES);
    grammar = !network;
  }
  const proba = chances || (!course && (PROBA_WORDS.test(String(text || '')) || TYPED_LAW.test(String(text || ''))));
  const vertices = course === 'ro' || (!course && !proba && !grammar && !network && VERTEX_WORDS.test(String(text || '')));
  const logic = course === 'architecture' ? true : chances ? false : network || course === 'reseau' ? STRONG_LOGIC.test(String(text || ''))
    : isLogicTopic(proba ? String(text).replace(/de morgan/gi, ' ') : text);
  const caps = new Set([...answerCaps(formulas, grammar ? twins(String(text)) : null, course === 'architecture'), ...(proba ? probaCaps(formulas) : [])]);
  // "grand A, grand B, C": once most are said so, the one that is not would be written small (P(…), E(…), V(…) never are)
  if (caps.size > 2) {
    const calls = /(^|[^A-Za-z\\])(?:P|E|V|Var|Cov)\s*(?:_\s*(?:[A-Za-z0-9]|\{[^{}]*\})\s*)?(?=(?:\\left\s*)?[([])/g;
    for (const c of lettersOf(proba ? formulas.map((t) => t.replace(calls, '$1 ')) : formulas)) if (/[A-Z]/.test(c)) caps.add(c);
  }
  // (the Δ of a simplex tableau and the δ of a transport table: which one it is, always said)
  if (vertices) caps.add('\\delta');
  return { grammar, network, caps,
    plain: allCapitals(String(text || ''), formulas, grammar, logic), decimals: formulas.some(commaDecimals),
    bits: !network && !grammar && !chances && (course === 'architecture' || BINARY_WORDS.test(String(text || ''))), logic,
    prose: course === 'langue' || course === 'anglais', program: /^(?:c|java|web|systeme)$/.test(course), proba, vertices };
}
// An answer about graphs and tasks: s → a → t is a path, not a limit
const VERTEX_WORDS = /(?:^|[^\p{L}])(?:plus (?:courts?|longs?) chemins?|(?:shortest|longest) paths?|dijkstra|bellman|ford[- ]fulkerson|kruskal|arbres? couvrants?|spanning trees?|flots? max(?:imum|imal|imaux)?|max(?:imum|imal)? flow|simplexe|simplex (?:method|algorithm|tableaux?)|(?:m[ée]thode|algorithme|tableaux?) (?:du )?simplex|chemins? critiques?|critical path)(?!\p{L})/iu;
// P(A), P(A ∩ B), P(X = 2), but not the parity P(A, B, C) of a circuit
const PROBA_SIGNS = /(?:^|[^A-Za-z\\])P\s*(?:\\left\s*)?\(\s*(?:\\(?:overline|bar)\s*(?:\{[^{}]*\}|[A-Z])|[A-Z](?:_(?:\{[^{}]*\}|\w))?)\s*(?:\\right\s*)?(?:\)|\\(?:cap|cup|mid|leq?|geq?)(?![A-Za-z])|[|=<>∩∪≤≥])/;
/** "X ↪ B(10 ; 0,2)", "X ~ P(3)" typed without a formula: a variable and its law. */
const TYPED_LAW = /(?:^|[^\p{L}\p{N}])[A-Z]\d? ?[~∼↪] ?(?:[BPGEUHN]|[ℬℰℋ𝒫𝒢𝒰𝒩𝓑𝓟𝓖𝓔𝓤𝓗𝓝]) ?\(/u;
const PROBA_WORDS = /(?:^|[^\p{L}])(?:probabilit[ée]s?|probability|variables? al[ée]atoires?|random variables?|lois? (?:binomiale|de poisson|g[ée]om[ée]trique|exponentielle|uniforme|de bernoulli)|(?:binomial|poisson|geometric|exponential) distribution|tirages? (?:avec|sans) remise)(?!\p{L})/iu;
const GRAMMAR_WORDS = new RegExp('(?:^|[^\\p{L}\\p{N}])(?:grammaires?|grammars?|non[- ]?termina(?:l|ux|ls)|automat(?:es?|on|a)' +
  '|analyses? (?:lexicales?|syntaxiques?|descendantes?|ascendantes?)|analyseurs? (?:lexica(?:l|ux)|syntaxiques?)|(?:lexical|syntax) analy[sz](?:is|ers?)' +
  '|pars(?:e|ing) (?:tables?|trees?)|langages? (?:réguliers?|rationnels?|reconnus?|engendrés?)|regular languages?' +
  '|détermini[sz](?:ation|er)|determini[sz]ation)(?![\\p{L}\\p{N}])', 'iu');
const GRAMMAR_NAMES = /(?:^|[^\p{L}\p{N}])(?:(?:AFDC?|AFN|DFA|NFA|LALR|SLR)(?![\p{L}\p{N}])|LL\(\d\)|S?LR\(\d\)|(?:Premier|Suivant|First|Follow|FIRST|FOLLOW|PREMIER|SUIVANT)\()/u;

// a pause in code said inside a formula: its comma isn't one to write
const CODE_PAUSE = '\uE0D9';
/** A grammar typed without formula marks: its rules, sets, traces and stacks become formulas and code (grammartext.js). */
function grammarProse(text, L) {
  const g = L.grammar, names = TERMINAL[L.code === 'fr' ? 'fr' : 'en'];
  return typedGrammar(text, replaceMath, { signs: { ...names, '(': g.open, ')': g.close, '[': g.openSquare, ']': g.closeSquare }, to: g.to, dollar: g.dollar });
}

const GRAMMAR_RULE = /^\s*(?:\(?\d+\s*[:.)]\s*)?[A-Z][A-Za-z]*(?:'|_\{?\w+\}?)*\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/;
// (a|b)^*, a^+, \{a, b\}^*: the star and the plus of a language (not ℝ^*, nor a derivation ⇒^*)
const KLEENE = /(?:(?:^|[^A-Za-z\\])(?:[A-Za-z0-9]|\\(?:Sigma|varepsilon|epsilon)|[A-Z]_\{?\w\}?)|[)\]]|\\\})\s*\^\s*(?:[*+]|\\(?:ast|star)(?![A-Za-z])|\{\s*(?:[*+]|\\(?:ast|star))\s*\})/;
// a sign alone in a set of terminals: Suivant(E) = {+, *, $}
// (the </b> of a tag followed by a letter compares nothing: see where it is used)
const COMPARED = /(^|[^\p{L}\p{N}_<>$])(-?(?:\d+(?:[.,]\d+)?|[A-Za-z]\d?)(?:\([A-Za-z]\))?(?:\s*[<>]=?\s*-?(?:\d+(?:[.,]\d+)?|[A-Za-z]\d?)(?:\([A-Za-z]\))?)+)(?![\p{L}\p{N}_<>(])/gu;
const SET_SIGN = {
  fr: { '+': 'plus', '-': 'moins', '*': 'étoile', '/': 'slash' },
  en: { '+': 'plus', '-': 'minus', '*': 'star', '/': 'slash' },
};
// for someone who writes, and wherever "égale" or "sur" would be heard as a calculation
const TERMINAL = {
  fr: { __proto__: null, ...SET_SIGN.fr, '=': 'signe égal', '<': 'signe inférieur', '>': 'signe supérieur',
    '!': "point d'exclamation", '&': 'et commercial', '?': "point d'interrogation", ';': 'point-virgule', ':': 'deux-points', ',': 'virgule', '{': 'accolade ouvrante', '}': 'accolade fermante',
    '|': 'barre verticale', '.': 'point', ':=': 'deux-points égal', '::=': 'deux-points deux-points égal', '<=': 'inférieur égal', '>=': 'supérieur égal',
    '<>': 'inférieur supérieur', '==': 'double égal', '!=': "point d'exclamation égal", '->': 'tiret supérieur', '=>': 'égal supérieur',
    '&&': 'double et commercial', '||': 'double barre verticale', '++': 'plus plus', '--': 'tiret tiret', '..': 'point point', '**': 'double étoile' },
  en: { __proto__: null, ...SET_SIGN.en, '=': 'equals sign', '<': 'less-than sign', '>': 'greater-than sign',
    '!': 'exclamation mark', '&': 'ampersand', '?': 'question mark', ';': 'semicolon', ':': 'colon', ',': 'comma', '{': 'open brace', '}': 'close brace',
    '|': 'vertical bar', '.': 'dot', ':=': 'colon equals', '::=': 'colon colon equals', '<=': 'less-than equals', '>=': 'greater-than equals',
    '<>': 'less-than greater-than', '==': 'double equals', '!=': 'exclamation mark equals', '->': 'dash greater-than', '=>': 'equals greater-than',
    '&&': 'double ampersand', '||': 'double vertical bar', '++': 'plus plus', '--': 'dash dash', '..': 'dot dot', '**': 'double star' },
};
// a^n b^n, 0^n 1^n, a^{2n} b^m: words written with powers (p^k q^{n-k} is a product)
const POWER_WORDS = /(?:^|[^A-Za-z\\\d.,])[a-d01]\s*\^\s*(?:[a-z]|\{\s*\d*[a-z][^{}]*\})(?:\s|\\[,;: ]|[a-d01](?!\s*\^))*[a-d01]\s*\^\s*(?:[a-z]|\{\s*\d*[a-z][^{}]*\})/;

// `$ E' T' id`, `a b $`: the stack or the input of a parser (`$ gcc x.c` is a command)
const STACK = /^(?=.*[$']|\d+ .*[A-Za-z])(?:\$|[A-ZÀ-Ý][\wà-ÿ]*'*|[a-z]|id|num|nb|nombre|\d+|[^\w\s$'"]{1,2})(?:\s+(?:\$|[A-ZÀ-Ý][\wà-ÿ]*'*|[a-z]|id|num|nb|nombre|\d+|[^\w\s$'"]{1,2}))*$/;
const RULE_CODE = /^(?:\(?\d+[).:]?\s+|M\[[^\]]+\]\]?\s*=\s*)?[A-Z]\w*'*\s*(?:→|->|::=)/;
// | ( E ) | id: the rest of a rule, on a line or in a cell of its own
const MORE_CODE = /^\|(?:\s+(?:[A-Z]\w*'*|[a-z]|id|num|nb|nombre|ε|\d+|[^\w\s'"≤≥≠]{1,2}|'[^'\s]{1,12}'|"[^"\s]{1,12}"))+$/;

/** What the readers of a grammar put in a formula: a word (with the look of its sign), a piece of code. */
const grammarWords = (L, shapes, writing) => ({
  signs: TERMINAL[L.code === 'fr' ? 'fr' : 'en'],
  word: (w, shape) => ` \\text{ ${shapes && shape ? `${w} (${shape})` : w} } `,
  code: (c) => codeToSpeech(c, L.code, { inline: true, dictation: writing, letters: true }).replace(/,/g, CODE_PAUSE),
});

/** (a|b)^*abb: every sign is said ("parenthèse ouvrante A ou B parenthèse fermante étoile A B B"), so that it can only be written one way. */
function regexTex(list, L, shapes, writing) {
  const g = L.grammar, { signs, word, code } = grammarWords(L, shapes, writing);
  return list.map(({ k, v }, i) => {
    if (k === 'open' || k === 'close') return word(g[k]);
    if (k === 'or') return word(g.or, g.bar);
    if (k === 'set' || k === 'code') return word((k === 'code' && signs[v]) || code(v));
    if (k === 'plus') return word(signs['+']);
    if (k === 'dot') return word(g.dot);
    // a^+ b: "exposant plus, B"
    if (k === 'post') return word(v === '^+' ? g.plus + (/^(?:open|set|sym|code)$/.test((list[i + 1] || {}).k) ? CODE_PAUSE : '') : v === '*' ? g.star : signs[v]);
    return k === 'power' ? v : ` ${v} `;
  }).join('');
}

// what stands between two regular expressions in a formula: a relation, a comma, a brace, a sentence
const BETWEEN = /(\\text\s*\{[^{}]*\S\s+\S[^{}]*\}|\\(?:neq?|equiv|in|notin|ni|(?:sub|sup)set(?:eq)?|to|(?:Long|long|Right|right|Left|left)\w*arrow|iff|implies|leq?|geq?|lt|gt|setminus|approx|sim|forall|exists|q?quad)(?![A-Za-z])|\\\\|\\[{}]|[=<>,;:&])/;
// the arrow with a star over it: S derives w in some steps
const DERIVES = /\\(?:overset|stackrel)\s*\{\s*(\*|\+|\\ast|\\star)\s*\}\s*(?:\{\s*\\(?:Long)?[Rr]ightarrow\s*\}|\\(?:Long)?[Rr]ightarrow(?![A-Za-z]))|\\xRightarrow\s*\{\s*(\*|\+|\\ast|\\star)\s*\}/g;
const RANGE_CLASS = /\[\^?[^\][\\{}]*(?:[a-z]\s*-\s*[a-z]|[A-Z]\s*-\s*[A-Z]|\d\s*-\s*\d)[^\][\\{}]*\]/g;

/** The regular expressions of a formula, in words. A rule keeps its own reading, but for a class of characters. */
function readRegexes(tex, L, shapes, writing) {
  tex = tex.replace(DERIVES, (_, a, b) => `\\Rightarrow^{${(a || b) === '+' ? '+' : '*'}} `)
    // \stackrel{a}{\to}, like \xrightarrow{a}
    .replace(/\\(?:overset|stackrel)\s*(\{[^{}]*\})\s*(?:\{\s*\\(?:to|(?:long)?rightarrow)\s*\}|\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))/g, (_, by) => `\\xrightarrow${by} `);
  if (!/[|*?[⁺∗⋆]|\^\s*\{?\s*\+|\\(?:mid|vert|ast|star)(?![A-Za-z])/.test(tex)) return tex;
  const { signs, word, code } = grammarWords(L, shapes, writing);
  if (BNF.test(tex) || isRule(tex)) {
    return tex.replace(RANGE_CLASS, (c) => word(code(c.replace(/\s+/g, ''))))
      .replace(/\\(?:backslash\s*|textbackslash\s*)?\.(?!\w)/g, () => word(code('\\.')))
      .replace(/([)\]]|\}\s*|\^\s*[*+])\s*\?/g, (_, before) => before + word(signs['?']));
  }
  const say = (part) => { const list = regexOf(part, true); return list ? regexTex(list, L, shapes, writing) : part; };
  let inside = 0;
  return tex.split(BETWEEN).map((part, k) => {
    if (k % 2) { inside += part === '\\{' ? 1 : part === '\\}' ? -1 : 0; return part; }
    if (inside <= 0) return say(part);
    // \{ w \in (a|b)^* \mid |w| = 2 \}: the bar of the set stands outside the brackets
    let depth = 0, from = 0, out = '';
    for (const m of part.matchAll(/[()]|\\(?:mid|vert)(?![A-Za-z])|\|/g)) {
      if (m[0] === '(') depth++;
      else if (m[0] === ')') depth--;
      else if (!depth) { out += say(part.slice(from, m.index)) + m[0]; from = m.index + m[0].length; }
    }
    return out + say(part.slice(from));
  }).join('');
}

const LENGTH = /\|\s*(\\\{[^{}|]{0,60}\\\}|(?:[A-Za-z']|\\(?:varepsilon|epsilon|alpha|beta|gamma|delta|omega|lambda|Sigma|Gamma|Delta)(?![A-Za-z])|\\text\s*\{\s*\w+\s*\}|_\s*(?:\{\w{1,3}\}|\w)|\^\s*(?:\{[\w+-]{1,6}\}|\w)|\s){1,30}?)\s*\|(\s*_\s*(?:\{[^{}]{1,6}\}|\w))?/g;
const BEFORE_LENGTH = /(?:^|[=<>+\-*/(,;:|&[{]|\\(?:mid|leq?|geq?|neq?|times|cdot|q?quad|max|min|in|text\s*\{[^{}]*\})|\\[,;{ ])\s*$/;

/** |w|, |xy|, |Q|: a length, or the size of a set. (a | b | c: its bars stand after a name.) */
function sayLengths(s, L, word, writing) {
  if (!s.includes('|')) return s;
  const g = L.grammar, fr = L.code === 'fr', SAY = SAID[fr ? 'fr' : 'en'], bar = TERMINAL[fr ? 'fr' : 'en']['|'];
  return s.replace(LENGTH, (all, inside, under, at, whole) => {
    if (!inside.trim() || !BEFORE_LENGTH.test(whole.slice(0, at))) return all;
    if (writing) return `${word(bar)}${inside}${word(bar)}${under || ''}`;
    if (under) return `${word(g.count)}${under.replace(/^\s*_/, '')}${word(g.inWord)}${inside}`;
    return word(/^(?:[A-Z](?:_.*)?'*|\\(?:Sigma|Gamma)|\\\{.*)$/.test(inside.trim()) ? SAY.size : g.length) + inside;
  });
}

/** <id, 1> <:=> <num, 60>, <expr> ::= <expr> + <terme>: the brackets and the signs as they are written. */
function sayTokens(list, lang, how) {
  const L = getLocale(lang), g = L.grammar, fr = L.code === 'fr', SAY = SAID[fr ? 'fr' : 'en'], bnf = list.some((t) => t.to || t.sign === '::=');
  const signs = { ...TERMINAL[fr ? 'fr' : 'en'], '(': g.open, ')': g.close, '[': g.openSquare, ']': g.closeSquare };
  const code = (x) => (/^[A-Za-z]$/.test(x) ? latexToSpeech(x, lang, how) : codeToSpeech(x, lang, { inline: true, dictation: how.literal, letters: true }));
  return list.map((t, i) => {
    if (t.pause) return ',';
    if (t.to) return g.to;
    if (t.sign) return t.sign === '|' ? g.or : signs[t.sign];
    if (t.tex) return latexToSpeech(t.tex, lang, how);
    if (t.code) return code(t.code);
    const { name, value } = t, next = list[i + 1];
    const inside = value === undefined ? signs[name] || code(name)
      : signs[name] || signs[value] ? `${signs[name] || code(name)} ${signs[',']} ${signs[value] || code(value)}` : code(`${name}, ${value}`);
    // (a pause before the next one, but not a comma that would be written)
    return `${t.round ? g.open : SAY.openAngle} ${inside} ${t.round ? g.close : SAY.closeAngle}${!how.literal && !bnf && next && !next.pause ? ',' : ''}`;
  }).join(' ').replace(/ ,/g, ',');
}

/** Inline code that is a rule, an item, a stack or "acc" in a grammar answer, said as such. Null for other code. */
function grammarCode(code, lang, { dictation, shapes, caps, told }) {
  const L = getLocale(lang), g = L.grammar, s = code.trim().replace(/∣/g, '|'), how = { grammar: true, literal: dictation, shapes, caps };
  if (s === 'acc' && !dictation) return g.accept;
  // <= alone is an operator of the language; <id, 1> <:=>, (num, 60)
  const alone = s.length > 1 && TERMINAL[L.code === 'fr' ? 'fr' : 'en'][s], tokens = alone ? null : tokensOf(s);
  if (alone || tokens) return alone || sayTokens(tokens, lang, how);
  // Expr → Expr + Terme | Terme: read as X → X + Y | Y, then the names come back
  const named = (lent) => {
    const said = lent && grammarCode(lent.text, lang, { dictation, shapes, caps, told });
    return said ? namesBack(said, lent, lang, dictation, told) : null;
  };
  const words = named(lendCode(s));
  if (words) return words;
  // Premier(E) = {(, id}, Action[0, id] = s5, q0 --a--> q1, E.val = E1.val + T.val
  const typed = formulaOf(s) || derivationOf(s);
  if (typed) return latexToSpeech(typed, lang, how);
  // (a|b)*abb, r = (a|b)*, chiffre → [0-9]
  const [, name = '', link = '', right = s] = /^([a-z][a-z_]*\d*|[A-Z]\d*)(\s*(?:→|->|=)\s*)(\S.*)$/.exec(s) || [], regex = regexOf(right);
  if (regex) {
    const left = !name ? '' : `${/^[a-z]{2}/i.test(name) ? `\\text{${name.replace(/_/g, '\\_')}}` : name} ${/=/.test(link) ? '=' : `\\text{ ${g.to} }`} `;
    return latexToSpeech(left + regexTex(regex, L, shapes, dictation || !!shapes), lang, { ...how, words: true });
  }
  // (r|s)* = (r*s*)*, L(r|s) = L(r) ∪ L(s)
  const sides = /[=<>:!]=|=>/.test(s) ? [] : s.split(/\s*([=≠≡∪∩⊂⊆∈∉])\s*/);
  if (sides.length > 2 && sides.length < 12) {
    let found = false;
    const tex = sides.map((side, k) => {
      if (k % 2) return ` ${side} `;
      const list = regexOf(side);
      if (list) { found = true; return regexTex(list, L, shapes, dictation || !!shapes); }
      return /^[A-Za-zε∅ΣΓλ₀-₉_'’()\s\d{},…]{1,60}$/.test(side) && !/[a-z]{5}/.test(side) ? side.replace(/[{}]/g, '\\$&') : null;
    });
    if (found && !tex.includes(null)) return latexToSpeech(tex.join(''), lang, { ...how, words: true });
  }
  const small = named(lendCode(s, true));
  if (small) return small;
  if (RULE_CODE.test(s) || MORE_CODE.test(s)) {
    const at = Math.max(0, s.search(/→|->|::=/));
    // the point of an item, S → a.Sb (not 0..9, nor what is inside an action {…})
    // (print('+'): its quotes are said, they are not primes)
    const actions = [], inCode = (c) => `\uE0F2${actions.push(codeToSpeech(c, lang, { inline: true, dictation, letters: true }).replace(/,/g, CODE_PAUSE)) - 1}\uE0F2`;
    const items = s.slice(0, at) + s.slice(at).replace(/(^|[\s|=])(['"‘“])([^\s'"’”]{1,12})['"’”](?=[\s|.,;]|$)/g, (_, pre, q, x) => pre + inCode(quoted(q, x))).replace(/\{[^{}]*\}/g, (a) => (/['"]|\p{L}{2}\s*\(/u.test(a)
      ? inCode(a) : a))
      .replace(/\{[^{}]*\}|\.{2,}|\d\.\d|[.·]/g, (m) => (/^[.·]$/.test(m) ? ' • ' : m));
    const tex = items.replace(/[{}$%&#_]/g, '\\$&').replace(/→|->/g, ' \\to ').replace(/[ελ]/g, (c) => (c === 'λ' ? ' \\lambda ' : ' \\varepsilon '))
      .replace(/(^|[^\\A-Za-zÀ-ÿ])((?!to(?![a-z])|[abc]{2,}(?![a-z]))[a-zà-ÿ]{2,})(?![A-Za-zÀ-ÿ])/g, (_, pre, w) => `${pre}\\text{ ${w} }`)
      .replace(/\uE0F2(\d+)\uE0F2/g, (_, k) => ` \\text{ ${actions[k]} } `);
    return latexToSpeech(tex, lang, { grammar: true, literal: dictation, shapes, caps });
  }
  if (/^M\[[A-Z]\w?'*,\s*(?:[^\]]{1,8}|\])\]$/.test(s)) return latexToSpeech(s.replace(/[$%&#_]/g, '\\$&'), lang, { grammar: true, literal: dictation, shapes, caps });
  // ibtibtaea: a word over the terminals i, b, t, a, e, which no voice can say
  if (dictation && /^[a-z]{5,}$/.test(s) && new Set(s).size <= s.length * 0.6) return `${s.toUpperCase().split('').join(' ')},`;
  if (/^(?:id|num)$/.test(s)) return s;
  if (!STACK.test(s)) return null;
  return s.split(/\s+/).map((t) => (t === '$' ? g.dollar : /^[A-Za-z]$/.test(t) ? `${caps && caps.has(t) ? `${L.w.capital} ` : ''}${t.toUpperCase()}` : /^[A-ZÀ-Ý][\wà-ÿ]*'+$/.test(t) ? (/^.[\wà-ÿ]*[a-zà-ÿ]{2}/.test(t) && namesBack(latexToSpeech(t.replace(/^[^']+/, 'X'), lang, how), { given: new Map([['X', t.replace(/'+$/, '')]]), count: 1 }, lang, dictation, told)) || latexToSpeech(t, lang, how)
    : codeToSpeech(t, lang, { inline: true, dictation, letters: true }))).join(' ');
}

/**
 * True when a formula writes words of a language (a rule, a regular expression, a^n b^n): letters
 * side by side are then one after the other, not multiplied.
 */
function writesWords(tex) {
  return isRule(tex) || BNF.test(tex) || KLEENE.test(tex) || POWER_WORDS.test(tex);
}

// \text{expr} \to \text{expr} + \text{terme}: the nonterminal is a word (\text{S1} \to \text{S2} are two nodes)
const NAMED_RULE = /^\s*(?:\(?\d+\s*[:.)]\s*)?\\text\s*\{\s*[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ_-]+\s*\}\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/;
// <expr> ::= <expr> + <terme>
const BNF = /^\s*(?:(?:(?:\\left\s*)?\\langle(?![A-Za-z])(?:(?!\\rangle).)*\\rangle|<[^<>]{1,30}>|\\text\s*\{[^{}]*\}|[A-Za-z]\w*'*)\s*(?:\\(?:text|mathrm|texttt|mathtt)\s*\{\s*)?::=|(?:(?:\\left\s*)?\\langle(?![A-Za-z])[^,]{1,60}?\\rangle|<[^<>,]{1,30}>)\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))/;

/** A rule of a grammar. \text{source} \to \text{lexèmes} \to \text{arbre} is a chain of steps. */
function isRule(tex) {
  return GRAMMAR_RULE.test(tex) || (NAMED_RULE.test(tex) && (/\\mid(?![A-Za-z])|\|/.test(tex) || tex.match(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g).length === 1));
}

/** "a \mid b" outside of a set \{…\} is a choice between words: "ou". |w| keeps its bars. */
function readChoices(tex, or) {
  let depth = 0;
  return tex.replace(/\\\{|\\\}|\|\s*[uvw]\s*\||\\(?:mid|vert)(?![A-Za-z])|\\?\|/g, (m) => {
    if (m === '\\{') depth++;
    else if (m === '\\}') depth = Math.max(0, depth - 1);
    else if (!depth && !/[uvw]\s*\|$/.test(m)) return or();
    return m;
  });
}

// E.\text{val}, E_1.val, \text{id.val}: an attribute of a symbol
const ATTRIBUTE = /(^|[^A-Za-z\\])([A-Z]\d*(?:'|_\{?\w+\}?)*|\\(?:text|mathrm)\s*\{(?:\w+|N B)\}(?:_\{?\w+\}?)?)\s*\.\s*(?:\\(?:text|mathrm|mathit|textit|texttt|operatorname)\s*\{\s*([A-Za-zÀ-ÿ_]+)\s*\}|([a-z]{2,}))/g;
// \text{id.val}: written in one piece
const WHOLE_ATTRIBUTE = /\\(?:text|mathrm|mathit|textit|texttt|mathtt|operatorname)\s*\{\s*([A-Za-z]\w*)('*)\s*\.\s*([A-Za-zÀ-ÿ_]{2,})\s*\}/g;
// \text{id}, or id alone: a terminal whose name is a word
const TERMINAL_NAME = /\\(?:text\w*|math\w+|operatorname|mbox)\s*\{([^{}]*)\}|(^|[^A-Za-z\\])(id|num|nb)(?![A-Za-z{])/g;

/** \text{id} + \text{id} * \text{id}: terminals with signs between them are a word of the language, `say` says its signs. */
function wordsOfTerminals(tex, say) {
  const at = [...tex.matchAll(/\\text\{(?:id|num|N B)\}/g)].map((m) => [m.index, m.index + m[0].length]);
  let out = '', from = 0;
  for (let i = 0; i < at.length; i++) {
    let j = i;
    // (nothing between two of them is a list, a set, an index, a command)
    while (j + 1 < at.length && /^[^,_^{}&\\|]*[-+*/=<>()[\]][^,_^{}&\\|]*$/.test(tex.slice(at[j][1], at[j + 1][0]))) j++;
    if (j === i) continue;
    let a = at[i][0], b = at[j][1];
    const open = /(^|[^A-Za-z'}])((?:[([]\s*)+)$/.exec(tex.slice(from, a));
    if (open) a -= open[2].length;
    for (let depth = (tex.slice(a, b).match(/[([]/g) || []).length - (tex.slice(a, b).match(/[)\]]/g) || []).length, m; depth > 0 && (m = /^\s*[)\]]/.exec(tex.slice(b))); depth--) b += m[0].length;
    out += tex.slice(from, a) + say(tex.slice(a, b));
    from = b;
    i = j;
  }
  return out + tex.slice(from);
}
// \varepsilon\text{-fermeture}(T), \varepsilon-f(T), \text{ε-closure}(T), e\text{-fermeture}(T)
const CLOSURE = (() => {
  const any = '(f|F|[Ff]erm(?:etures?)?|FERM(?:ETURES?)?|[Cc]losure|CLOSURE|[Cc]l[ôo]ture)', long = '([Ff]ermetures?|FERMETURES?|[Cc]losure|CLOSURE|[Cc]l[ôo]ture)';
  const text = String.raw`\\(?:text|mathrm|operatorname|textit|mathit)\s*\{\s*`, dash = String.raw`(?:\{?-\}?|\\text\s*\{\s*-\s*\})\s*`;
  const after = (word) => String.raw`\s*(?:${dash}${word}(?![A-Za-z])|(?:${dash})?${text}-?\s*${word}\s*\})`;
  return new RegExp(String.raw`(?:\\(?:var)?epsilon(?![A-Za-z])|[εϵ])${after(any)}|${text}(?:[εϵ]|epsilon)\s*-\s*${any}\s*\}|(^|[^A-Za-z\\}])(?:e${after(long)}|${text}e\s*-\s*${long}\s*\})`, 'g');
})();

/** ε-f(T): "epsilon-fermeture de T", a call like any other. For someone who writes, the word as it is typed. */
function readClosures(tex, L, writing) {
  const fr = L.code === 'fr', full = fr ? 'fermeture' : 'closure', dash = fr ? 'tiret' : 'dash';
  return tex.replace(CLOSURE, (all, bare, a, b, pre, ...rest) => {
    const [c, d, e, at, whole] = rest, word = bare || a || b || c || d || e, called = /^\s*(?:\\left\s*)?\(/.test(whole.slice(at + all.length));
    // (\varepsilon - f, or no dash at all: the name of a call only when its brackets follow)
    if (!called && ((bare && bare.length === 1) || !all.includes('-'))) return all;
    const said = word.length > 4 ? word.toLowerCase() : null, small = pre !== undefined;
    if (!writing && !small) return ` \\text{epsilon-${said || full}}`;
    const spelled = said ? `${/^[A-ZÔ]+$/.test(word) ? `${fr ? 'en majuscules' : 'all caps'} ` : ''}${said}` : word === 'f' ? 'F' : word === 'F' ? `${L.w.capital} F`
      : `${word === 'FERM' ? `${fr ? 'en majuscules' : 'all caps'} ` : ''}F E R M`;
    return `${pre || ''} \\text{${small ? 'E' : 'epsilon'} ${dash} ${spelled}}`;
  });
}

// the brackets of a rule, one by one; [0-9] and [a-z] stay whole
const SIGNS_OF_RULE = /(\\text\{[^{}]*\}|\[[^\][]*[A-Za-z0-9]\s*-\s*[A-Za-z0-9][^\][]*\])|[()[\]]/g;
// the right side of each rule in a set of items: \{F \to (\bullet E), E \to \bullet E + T\}
const ITEMS = /(\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))((?:(?!\\\}|,(?:\s|\\[ ,;:!]|\\q?quad(?![A-Za-z]))*[A-Z](?:'|_\{?\w+\}?)*\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])).)*)/g;

// \text{(}, \mathtt{,}: one sign written as text
const LONE_SIGN = /\\(?:text|mathrm|texttt|mathtt|mathbf|textbf)\s*\{\s*(::=|[:<>!=]=|<>|->|=>|(?:\\&|&){2}|\|\||\+\+|--|\.\.|\*\*|[()[\]!;:?,*+=/<>|.-]|\\[&{}$])\s*\}/g;
const PARSER_NAME = /(\\[A-Za-z]+\s*\{[^{}]*\})|(^|[^\\A-Za-z])((?:[Dd]?[Tt]ran(?:s|sition|siter)?|DTRAN|[Gg]oto|GOTO|[Aa]ctions?|ACTION|[Tt]able|TABLE|[Ss]uccesseur|[Mm]ove|[Ff]ermeture|[Cc]losure|CLOSURE|[Pp]rem(?:iers?)?|PREMIER|[Ss]uiv(?:ants?)?|SUIVANT|[Ff]irst|[Ff]ollow|FIRST|FOLLOW))(?=\s*(?:\\left\s*)?[([])/g;
// Action[0, \text{id}], Dtran[\{0, 1\}, a], T[A, b]: a cell of a table
const CELL = /(\\(?:text\w*|math\w+|operatorname)\s*\{\s*(?:D?[Tt]ran\w*|DTRAN|[Aa]ctions?|ACTION|[Gg]oto|GOTO|[Tt]able|TABLE|[Ss]uccesseur|[Mm]ove|[MTD])\s*\}|(?:^|[^A-Za-z\\])[TD])\s*(?:\\left\s*)?\[((?:\\\{(?:(?!\\\}).)*\\\}|(?!\\(?:to|rightarrow)(?![A-Za-z]))[^\][,])+),((?:[^\][]|[\][](?=\s*\]))+)\]/g;
// Premier((E)), First(*FT')
const SET_CALL = /\\text\s*\{\s*(?:[Pp]rem(?:iers?)?|PREMIER|[Ss]uiv(?:ants?)?|SUIVANT|[Ff]irst|FIRST|[Ff]ollow|FOLLOW)\s*\}\s*(?:_\s*(?:\{[^{}]*\}|\w)\s*)?(?:\\left\s*)?\(/g;

/** The signs in the argument of Premier, Suivant… are symbols of the language: `say` says them. */
function signsOfCalls(tex, say) {
  let out = '', from = 0;
  for (const m of tex.matchAll(SET_CALL)) {
    const start = m.index + m[0].length;
    if (start < from) continue;
    let end = start;
    for (let depth = 1; end < tex.length; end++) {
      depth += tex[end] === '(' ? 1 : tex[end] === ')' ? -1 : 0;
      if (!depth) break;
    }
    const inside = tex.slice(start, end).replace(/\\right\s*$/, '');
    if (end === tex.length || !/[()[\]+*/=;:]|\\ast(?![A-Za-z])/.test(inside.replace(/\\text\s*\{[^{}]*\}/g, ''))) continue;
    out += tex.slice(from, start) + say(inside);
    from = start + inside.length;
  }
  return out + tex.slice(from);
}

// \text{print}('+'), gen(E.place \text{':='} F.place): a call with something in quotes
const QUOTING_CALL = /(^|[^\\A-Za-z])(?:\\(?:text\w*|math\w+|operatorname)\s*\{\s*([A-Za-z_]\w*)\s*\}|([a-z]{3,}\w*))\s*\(((?:\\text\w*\s*\{[^{}]*\}|'[^']{0,12}'|"[^"]{0,30}"|[^()'"{}])*)\)/g;
// E.val = E_1.val + T.val inside braces, with no comma: what an action does
const ACTS = /^[^,]*[A-Z](?:_\{?\w+\}?|\d|')*\s*\.\s*(?:\\(?:text\w*|math\w+)\s*\{\s*)?[a-z]{2,}[^,]*=[^,]*$/;

/** The number written before a rule: "0 :", "(1)", "1." and then a rule, at the start or after a space between two rules. */
const NUMBERED_RULE = /(^|\\q?quad(?![A-Za-z])|\\\\|[,;](?=(?:\s|~|\\[ ,;:!])*\())(?:\s|~|\\[ ,;:!])*(?:\((?:r_?)?\{?(\d{1,3})\}?\)\s*:?|(\d{1,3})\s*[:.)]|(\d{1,3})\s*\\q?quad(?![A-Za-z]))(?:\s|~|\\[ ,;:!]|\\q?quad(?![A-Za-z]))*(?=[A-Z](?:'|\^\{?\\prime\}?|_\{?\w+\}?)*\s*(?:\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→))/g;

/** S \to A ; A \to b: a semicolon between two rules, not a sign of the first one. */
const RULE_AFTER = /(^|[^\\])(?:;|\\text\s*\{\s*;\s*\})(?=(?:\s|~|\\[ ,;:!]|\\q?quad(?![A-Za-z]))*[A-Z](?:'|\^\{?\\prime\}?|_\{?\w+\}?)*\s*(?:\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→))/g;

// what a stack or an input is made of: symbols, states, signs and the end marker
const HELD_SYMBOL = /\\\$|\\(?:text|mathrm|mathbf|mathtt|texttt)\s*\{\s*[^\s{}\\]{1,10}\s*\}|[A-Z](?:'|_\d|_\{\d+\})*|[a-z]+|\d+|\\ast(?![A-Za-z])|\\[{}]|:=|[()[\]+*/=<>,;:!?-]/g;

// '+', "begin", \text{ '(' }: a terminal between quotes (the prime of E' stands right after a symbol)
const QUOTED_TERMINAL = /(^|[\s,|]|\\[,;:! ]|\\(?:mid|to|(?:long)?rightarrow|q?quad)(?![A-Za-z]))(?:(['‘"“])((?:\\[{}$%&#_]|[^\s'’"”\\{}]){1,12})['’"”](?![\w'])|\\(?:text\w*|math\w+)\s*\{\s*(['‘"“])(\\[{}$%&#_]|[^\s'’"”\\{}]{1,12})['’"”]\s*\})/g;
const quoted = (q, x) => (/['‘]/.test(q) ? `'${x}'` : `"${x}"`);
// (|x - 2| ≤ 1, |x| + |y|: two bars around something are its length or its absolute value)
const CLOSED = String.raw`\s*(?:$|[=_^<>≤≥≠]|\\(?:leq?|geq?|neq?|lt|gt|equiv|approx)(?![A-Za-z]))`;
const MORE_CHOICES = new RegExp(String.raw`^\s*(?:\\(mid|vert)(?![A-Za-z])(?!(?:[^\\]|\\(?!\1))*\\\1(?![A-Za-z])${CLOSED})|\|\s+(?![^|]*\|${CLOSED})`
  + String.raw`|\|(?![^|]*\|\s*(?:$|[^\sA-Za-z(\\]|\\(?!varepsilon|epsilon|text))))\s*[^\s=]`);

/** \$ ( L , S and * id \$ and T *: the stack or the input of a parser. Its comma and its star are symbols to write. */
function isHeld(tex) {
  const t = tex.replace(/\\[ ,;:!]/g, ' ').trim();
  if (!(/^\\\$\s*\S|\S\s*\\\$$|^(?:[*/]|\\ast(?![A-Za-z]))|(?:[*/]|\\ast)$/.test(t)) || t.replace(HELD_SYMBOL, '').trim()) return false;
  const names = t.replace(/\\[A-Za-z]+/g, ' ');
  // (+, ), \$ is a list of symbols: its commas separate them; a word of the language has no other name in it)
  return /[A-Za-z]|\\\$/.test(names) && !(names.match(/[a-z]{4,}/g) || []).some((w) => !/^[a-d]+$/.test(w) && !/\\/.test(t))
    && !(t.includes(',') && t.split(',').every((x) => (x.match(HELD_SYMBOL) || []).length === 1));
}

/**
 * The brackets of a stack or of a word that nothing else reads: $\$ ( E$, $E )$, $( E )$, $((a))$. They are
 * symbols to write. Those of L(G), of (E, +), of a label (1) or (G) keep their own reading.
 */
function looseBrackets(s, sign) {
  if (!/[()[\]]/.test(s)) return s;
  const bare = s.replace(/\\(?:text|mathrm|mathit|mathbf|mathtt)\s*\{[^{}]*\}|\\[A-Za-z]+/g, (m) => 'x'.repeat(m.length));
  const open = [], pairs = [], alone = [];
  for (let k = 0; k < bare.length; k++) {
    const c = bare[k];
    if (c === '(' || c === '[') open.push(k);
    else if (c === ')' || c === ']') {
      const from = open[open.length - 1];
      if (from !== undefined && bare[from] === (c === ')' ? '(' : '[')) { open.pop(); pairs.push([from, k]); } else alone.push(k);
    }
  }
  alone.push(...open);
  const inside = (/^\s*\((.+)\)\s*$/.exec(bare) || [])[1];
  const whole = inside && pairs.some(([a, b]) => !bare.slice(0, a).trim() && !bare.slice(b + 1).trim()) && !inside.includes(',')
    && (/^\s.*\s$|\(/.test(inside) || (/^[A-FH-Z]'*$/.test(inside) && !/^[IVX]$/.test(inside)));
  // \$ 0 ( 4 E 8 ) 11: what a stack holds; (E) + T, (S)S: a symbol alone in brackets, they are written
  const symbols = pairs.length && !/[=<>]|\\(?:in|notin|ni|subset\w*|cup|cap|neq?|leq?|geq?|equiv|sim|mid|xrightarrow|delta|vdash)(?![A-Za-z])/.test(s);
  const stack = symbols && /^\s*(?:\\\$|\\text\s*\{\s*dollar\s*\})/.test(s);
  const touches = stack ? /[\p{L}}'_]$/u : /[\p{L}\p{N}}'_]$/u;
  const single = ([a, b]) => symbols && /^\s*(?:[A-Z](?:'|_\d|_\{\d\})*|id|num|nb)\s*$/.test(s.slice(a + 1, b).replace(/\\(?:text|mathrm|mathbf)\s*\{([^{}]*)\}/g, '$1'))
    && !/^\s*\^/.test(s.slice(b + 1)) && Boolean(bare.slice(0, a).trim() || bare.slice(b + 1).trim());
  const apart = pairs.filter(([a]) => !touches.test(bare.slice(0, a)));
  if (!alone.length && !whole && !stack && !apart.some(single)) return s;
  // (a bracket that touches a name is the one of a call)
  const said = new Set(alone);
  for (const [a, b] of apart) if ((alone.length || whole || stack || single([a, b])) && !bare.slice(a, b).includes(',')) { said.add(a); said.add(b); }
  return s.split('').map((c, k) => (said.has(k) ? sign(c) : c)).join('');
}

/** $S \to a S b \mid \varepsilon$ → "S donne a S b ou epsilon"; $q_0 \xrightarrow{a} q_1$ → "par a, vers". */
function readGrammar(tex, L, shapes, writing) {
  const g = L.grammar, { code, word, signs } = grammarWords(L, shapes, writing), SAY = SAID[L.code === 'fr' ? 'fr' : 'en'];
  const sign = (c) => word({ '(': g.open, ')': g.close, '[': g.openSquare, ']': g.closeSquare }[c]);
  // E \to E '+' T, \text{ "begin" }: the quotes of a terminal are written too, they are not primes
  tex = tex.replace(QUOTED_TERMINAL, (_, pre, q, a, r, b) => pre + word(code(quoted(q || r, (a || b).replace(/\\/g, '')))));
  // \mid ( E ) \mid \text{id}: the rest of a rule, on a line or in a cell of its own
  const more = MORE_CHOICES.test(tex);
  const bnf = BNF.test(tex), arrow = !tex.includes('::=');
  // 0 : S' \to S, (1)\ S \to a S b: the number of the rule, not something to write in it
  tex = tex.replace(NUMBERED_RULE, (_, pre, a, b, c) => `${pre} \\text{${g.rule} ${a || b || c}: } `);
  const nextRule = (s) => s.replace(RULE_AFTER, (_, pre) => `${pre},`);
  tex = writing ? tex.replace(/\\\{(?:(?!\\\}).)*\\\}/g, nextRule) : nextRule(tex);
  tex = readClosures(tex.replace(/\\(?:text|mathrm|mathit)\s*\{\s*([A-Z])\s*\}(?=\s*_)/g, '$1'), L, writing)
    // \{ E.val := E_1.val + T.val \}, \{ \text{print}('+') \}: an action, its braces are said
    .replace(/\\\{((?:(?!\\[{}]).)*)\\\}/g, (all, inside) => (/[\p{L}\p{N}_'’}\])]\s*(?:\\(?:text\w*|math\w+)\s*\{\s*)?(?::\s*=|\\coloneqq)/u.test(inside) || (inside.search(QUOTING_CALL) >= 0 && /['"]/.test(inside)) || ACTS.test(inside)
      ? word(signs['{']) + inside + word(signs['}']) : all))
    // \text{Premier(E)} is \text{Premier}(E); \text{print('+')} is code
    .replace(/\\(?:text\w*|math\w+|operatorname)\s*\{\s*([\p{L}_][\p{L}\p{N}_]*)\(([^{}]*)\)\s*(;?)\s*\}/gu, (all, name, args, end) => (/^(?:prem|suiv|first|follow|premiers?|suivants?|transiter|transition|goto|action|fermeture|closure)$/i.test(name) && !end
      ? `\\text{${name}}(${args})` : word(code(`${name}(${args.replace(/\\([$%&#_])/g, '$1')})${end}`))))
    .replace(/\\(?:text\w*|math\w+)\s*\{([^{}]*\w\s*:=[^{}]*)\}/g, (_, x) => word(code(x.trim().replace(/\\([$%&#_])/g, '$1'))))
    .replace(QUOTING_CALL, (all, pre, name, bare, args) => (/(?:^|[,\s{])['"]/.test(args)
      ? pre + word(code(`${name || bare}(${args.replace(/\\text\w*\s*\{([^{}]*)\}/g, '$1').replace(/\\[ ,;:!]/g, ' ').replace(/([A-Za-z])_\{?(\w{1,3})\}?/g, '$1$2').replace(/\\([$%&#_])/g, '$1')})`)) : all));
  tex = tex.replace(/\\\{(?:(?!\\\}).)*=(?:(?!\\\}).)*\\\}|^(?:(?!\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→).)*=(?:(?!\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→).)*$/g, (part) => part
    .replace(/(^|[^A-Za-z\\.])([A-Z](?:_\{?\w+\}?|\d|')*)\s*\.\s*([a-z])(?![A-Za-z(.])/g, (_, pre, of, a) => `${pre}${of} ${word(g.dot)} ${a}`));
  // \text{(}, \text{,}, \&: a sign written as a word is a terminal; Transition(, Goto(: the name of a function
  tex = tex.replace(WHOLE_ATTRIBUTE, (_, of, primes, a) => `${/^[A-Z](?:_?\d)*$/.test(of) ? of + primes : `\\text{${of}}`}.\\text{${a}}`)
    .replace(/\\(?:text|mathrm|mathit|textit|texttt|mathtt)\s*\{\s*\.\s*([A-Za-zÀ-ÿ_]{2,})\s*\}/g, '.\\text{$1}')
    .replace(TERMINAL_NAME, (all, inside, pre, name) => {
      const t = name || (/^\s*(?:id|num|nb)\s*$/.test(inside) ? inside.trim() : '');
      return t ? `${pre || ''}\\text{${t === 'nb' ? 'N B' : t}}` : all;
    })
    // newtemp(), ajouterType(id, T) typed as they are: the name of an action
    .replace(/(\\(?:text\w*|math\w+|operatorname|mbox)\s*\{[^{}]*\}|\\[A-Za-z]+)|(^|[^A-Za-z])([a-z]{4,}(?:[A-Z][a-z]{2,})*)(?=\s*\()/g, (all, kept, pre, name) => (
      kept || !/[aeiouy]/.test(name) || /^[a-d]+$/.test(name) ? all : `${pre}\\text{${name}}`));
  tex = tex.replace(LONE_SIGN, (all, c, at, whole) => (/^[()[\]]$/.test(c) ? sign(c) : c === '\\$' ? word(g.dollar, g.dollarShape)
    // (E\text{.}val: the point of an attribute)
    : c === '.' && /[A-Za-z0-9'}]\s*$/.test(whole.slice(0, at)) && /^\s*(?:\\text\s*\{\s*)?[a-z]{2}/.test(whole.slice(at + all.length)) ? '.' : word(signs[c.replace(/\\/g, '')])))
    .replace(/(\\text\s*\{[^{}]*\})|\\&(?:\s*\\&)?/g, (m, text) => text || word(signs[m.length > 2 ? '&&' : '&']))
    // (a thin space \, between two symbols is a space: its comma isn't one)
    .replace(/(\\text\s*\{[^{}]*\}|\\\\)|\\[,;:!]/g, (_, kept) => kept || ' ')
    .replace(PARSER_NAME, (all, text, pre, name) => (text ? all : `${pre}\\text{${name}}`));
  // the comma of L \to L , S, after the point of an item too ("point-virgule" is another sign)
  const comma = (before) => (before.trimEnd().endsWith(word(g.dot, g.dotShape).trim()) ? ` \\text{ ${L.code === 'fr' ? ', puis virgule' : ', then comma'} } ` : word(signs[',']));
  const commas = (right, dot = right.indexOf(word(g.dot, g.dotShape))) => right.replace(/,(?=(?:\s|\\[ ,;:!])*[^\s,\\]|\s*\\text)(?![^,]*\\(?:to|(?:long)?rightarrow|l?dots|cdots)(?![A-Za-z]))/g, (all, at, whole) => (
    // (what may follow an item, after its point: only a pause for someone who listens)
    !writing && dot >= 0 && dot < at && !/^,[^,]*[A-Z]/.test(whole.slice(at, at + 80).replace(/\\text\s*\{[^{}]*\}/g, '')) ? all : comma(whole.slice(Math.max(0, at - 80), at))));
  // a terminal on its own: ( is a bracket to say, * is "étoile"
  const terminal = (y) => { const t = y.trim(); return /^[()[\]]$/.test(t) ? sign(t) : signs[t] ? word(signs[t]) : /^(?:\\ast|\\times)$/.test(t) ? word(signs['*'])
    // the look-ahead c/d of an item: one or the other
    : writing ? y.replace(/\//g, () => word(signs['/'])) : y.replace(/\//g, () => word(g.or)); };
  // \langle \text{id}, 1 \rangle, <\text{AFF}>: a token, its angle brackets said (with a pause before the next one)
  const token = (inside, rest) => {
    const parts = inside.split(/,(?!\})/).map((p) => {
      // AFF, INF_EGAL: the name of a token, its letters said as in code
      const name = /^\s*(?:\\(?:text\w*|math\w+)\s*\{\s*)?([A-Z][A-Z\d]+(?:\\?_[A-Z\d]+)*)\s*\}?\s*$/.exec(p);
      return name ? word(code(name[1].replace(/\\/g, ''))) : /^\s*[A-Za-z]{3,}\s*$/.test(p) && !/^\s*[a-d]+\s*$/.test(p) ? ` \\text{${p.trim()}} ` : terminal(p);
    });
    return word(SAY.openAngle) + parts.join(parts.length === 2 ? word(signs[',']) : ', ') + word(SAY.closeAngle)
      + (!writing && !bnf && /^(?:\s|\\q?quad(?![A-Za-z]))*(?:(?:\\left\s*)?\\langle|<)/.test(rest) ? ' \\text{,} ' : '');
  };
  tex = tex.replace(/(?:\\left\s*)?\\langle(?![A-Za-z])((?:(?!\\rangle).)*)\\rangle(?![A-Za-z])/g, (all, inside, at, whole) => token(inside.replace(/\\right\s*$/, ''), whole.slice(at + all.length)))
    // (a < b, c > d compares: an operand stands before the sign)
    .replace(/<\s*((?:\\text\s*\{[^{}]*\}|[A-Za-z][\w']*|[^\s<>\\,A-Za-z0-9]{1,2})(\s*,\s*[^<>,]{1,40})?)\s*>/g, (all, inside, value, at, whole) => (
      !bnf && (value ? /[A-Za-z0-9)\]']\s*$/ : /[A-Za-z0-9)\]'}]\s*$/).test(whole.slice(0, at)) ? all : token(inside, whole.slice(at + all.length))));
  // <expr> ::= …: a rule, its sign said as it is written
  if (bnf) tex = tex.replace(/(?:\\(?:text|mathrm|texttt|mathtt)\s*\{\s*)?::=(?:\s*\})?|\\text\{ (?:deux-points deux-points égal|colon colon equals) \}/, () => '\\to ');
  // S \to L = R, T' \to / F T': symbols of the language, not a calculation (but not in E.val = E_1.val + T.val)
  const calculates = /[A-Za-z0-9'}]\s*\.\s*(?:\\(?:text|math\w+|operatorname)|[a-z]{2,})/.test(tex);
  const symbols = (right) => right.replace(/\\text\s*\{[^{}]*\}|\\\{(?:(?!\\\}).)*\\\}|::=|[:<>!=]\s?=|<>|=\s?>|->|&&|\|\||\+\+|--|\*\*|\\(?:leq?|geq?|leqslant|geqslant|neq?)(?![A-Za-z])|(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))|\\[,;:!]|[=/<>!?:;]/g, (all, up) => {
    const c = all.replace(/\s/g, '');
    // E \to E \leq E: the sign ≤ as it is drawn, not "est inférieur ou égal à"
    if (/^\\[lgn]e/.test(all) && !calculates) return word(SAY[{ l: 'leSign', g: 'geSign', n: 'neSign' }[all[1]]]);
    if (up || /^\\(?!ast)/.test(all)) return all;
    if (/^[!?:;]$/.test(c)) return word(signs[c]);
    if (c === '*' || c === '\\ast') return word(g.star);
    return calculates ? all : word(signs[c]);
  });
  // the point of an item written "." or \cdot (a full stop stuck to the end of the formula is not one)
  const point = (right) => right.replace(/\\text\s*\{[^{}]*\}|\.{2,}|\d\.\d|\\cdot(?![A-Za-z])|·|\S\.\s*$|\./g, (m) => (/^(?:\\cdot|[.·])$/.test(m) ? word(g.dot, g.dotShape) : m));
  const ruleSigns = (right) => symbols(commas(point(right))).replace(SIGNS_OF_RULE, (c, text) => text || sign(c));
  // acc in a table of actions, or alone: "accepter" (its letters for someone who writes)
  if (!writing && (/^\s*(?:\\(?:text\w*|math\w+)\s*\{\s*)?acc\s*\}?\s*$/.test(tex) || /\\text\s*\{\s*(?:[Aa]ctions?|ACTION|[Tt]able|TABLE)\s*\}\s*(?:\\left\s*)?\[/.test(tex))) {
    tex = tex.replace(/\\(?:text\w*|math\w+)\s*\{\s*acc\s*\}|(^\s*|=\s*)acc(?![A-Za-z])/g, (_, pre) => (pre || '') + word(g.accept));
  }
  let s = tex.replace(/\\\$/g, () => word(g.dollar, g.dollarShape))
    .replace(/\\(?:text|mathrm|texttt|mathtt|textit|mathit)\s*\{([abc]{2,})\}/g, (_, w) => ` ${w.split('').join(' ')} `)
    .replace(/(^|[^\w.,{}\\])(0[01]{2,})(?![\w.,{])/g, (_, pre, w) => `${pre} ${w.split('').join(' ')} `)
    // the point of an item (S \to a \bullet S), E.val, M[S, a], ε-f({0}): none of them is a calculation
    .replace(/\\bullet(?![A-Za-z])|•/g, () => word(g.dot, g.dotShape))
    .replace(ATTRIBUTE, (_, pre, of, a, b) => `${pre}${of} \\text{ ${g.dot} ${a || b} } `)
    .replace(/(^|[^A-Za-z\\])M\s*\[([^\][,]+),((?:[^\][]|[\][](?=\s*\]))+)\]/g, (all, pre, x, y, at, whole) => (writing
      ? `${pre}M ${word(g.openSquare)} ${x}, ${terminal(y)} ${word(g.closeSquare)}` : `${pre}M ${word(g.of)} ${x} ${word(g.and)} ${terminal(y)}${/^\s*(?:=|\\(?:neq?|to|in)(?![A-Za-z]))/.test(whole.slice(at + all.length)) ? ' \\text{,} ' : ''}`))
    .replace(CELL, (_, name, x, y) => `${name} ${word(g.openSquare)} ${x}${/\\\}\s*$/.test(x) ? ' \\endSet' : ''}, ${terminal(y.replace(/\\right\s*$/, ''))} ${word(g.closeSquare)}`)
    // [A \to \alpha \bullet B\beta, a]: an item and what may follow it, not an interval
    .replace(/(?:\\left\s*)?\[([^\][]*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])[^\][]*),([^\][,]+?)(?:\\right\s*)?\]/g, (_, rule, next) => {
      const inside = rule.replace(ITEMS, (__, to, right) => to + ruleSigns(right));
      return writing ? `${word(g.openSquare)} ${inside}, ${terminal(next)} ${word(g.closeSquare)}` : `${word(g.item)} ${inside} \\text{, ${g.itemWith} } ${terminal(next)}`;
    });
  s = signsOfCalls(s, ruleSigns);
  if (bnf || more || isRule(s)) {
    const dotted = /\\bullet|•|\\cdot|\./.test(tex);
    // S \to \{ L \}: the braces are written like any other sign of the rule
    s = s.replace(/(=\s*\\\{(?:(?!\\\}).)*\\\})|\\([{}])/g, (_, set, c) => set || word(signs[c]))
      .replace(more ? /^()([\s\S]*)$/ : /(\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))([\s\S]*)$/, (_, to, right) => to + symbols(point(right))).replace(/^\s*\((\d+)\)/, (_, n) => `\\text{ (${n}) } `)
      // * is a symbol of the language too ("étoile", not "fois"), but a^* stays a power
      .replace(/(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))/g, (all, up) => (up ? all : word(g.star)))
      // the brackets of a rule are symbols of the language, said one by one
      .replace(/\\(?:left|right)(?![A-Za-z])/g, '').replace(SIGNS_OF_RULE, (c, text) => text || sign(c))
      // L \to L , id: the comma is a symbol of the language (but not in "E \to T, T \to F", nor before what may follow an item)
      .replace(/,(?=\s*[^\s,])([^,]*)/g, (all, after, at, whole) => (/\\(?:to|(?:long)?rightarrow|l?dots|cdots)(?![A-Za-z])/.test(after) || (!writing && dotted) ? all : comma(whole.slice(Math.max(0, at - 80), at)) + after))
      // (after the brackets: "symboles simples" writes its own, "donne (une flèche vers la droite)")
      .replace(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g, () => (bnf && !arrow ? word(signs['::=']) : word(g.to, g.arrow)))
      .replace(/\\(?:mid|vert)(?![A-Za-z])|\\?\|/g, () => word(g.or, g.bar));
  } else {
    s = sayLengths(s, L, word, writing);
    if (isHeld(tex)) s = ruleSigns(s).replace(/,\s*$/, () => word(signs[','])).replace(/\\([{}])/g, (_, c) => word(signs[c]));
    else if (!calculates) s = wordsOfTerminals(s, ruleSigns);
    if (writesWords(s)) {
      s = readChoices(s, () => word(g.or, g.bar))
        .replace(/\[([^\][]*)\]/g, (_, set) => `[${set.replace(/([A-Za-z0-9])\s*-\s*([A-Za-z0-9])/g, `$1 \\text{ ${g.range} } $2`)}]`);
    }
    // Premier(E) = \{ (, id \}: a bracket alone between commas is a symbol
    s = s.replace(/\\\{((?:(?!\\\}).)*)\\\}/g, (all, set) => (/(?:^|,)\s*(?:[()*+=/<>!?:;-]|\\ast)\s*(?=,|$)/.test(set)
      ? `\\{${set.replace(/(^|,)(\s*)([()*+=/<>!?:;-]|\\ast)(\s*)(?=,|$)/g, (_, before, x, c, y) => `${before}${x}${terminal(c)}${y}`)}\\}` : all));
    // the partition \{B, C\} \mid \{A\}: neither a choice nor a division
    s = s.replace(/\\\}\s*(?:\\(?:mid|vert)(?![A-Za-z])|\\?\|)\s*\\\{/g, () => `\\} ${word(writing ? g.bar : `, ${g.between},`)} \\{`)
      // transition(I_4, (): the last argument is a bracket
      .replace(/,\s*([()*+=/<>!?:;,-]|\\ast)\s*(?=\))/g, (_, c) => `, ${terminal(c)}`)
      .replace(/\\\{(?:(?!\\\}).)*\\\}/g, (set) => set.replace(ITEMS, (_, to, right) => to + ruleSigns(right)));
    // M[T', *] = T' \to * F T': the rule of a cell, its signs said as in any rule
    s = s.replace(/(^\s*M\s[^=]*=\s*[A-Z](?:'|_\{?\w+\}?)*\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))(.*)$/, (_, left, right) => left
      + ruleSigns(right).replace(/(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))/g, (all, up) => (up ? all : word(g.star))));
    // I_0 = \{S' \to \bullet S, …\}: rules inside a set
    s = s.replace(/((?:^|[^A-Za-z\\])[A-Z](?:'|_\{?\w+\}?)*\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g, (_, left) => left + word(g.to, g.arrow));
    // |w| and |w|_a: what they mean for someone who listens, the bars for someone who writes
  }
  // S \Rightarrow_{lm}^* w: "se dérive étoile, indice L M, en W"
  s = s.replace(/\\(?:Right|Longright)arrow(?![A-Za-z])((?:\s*(?:\^\s*(?:\{\s*(?:\*|\\ast|\+)\s*\}|\*|\\ast|\+)|_\s*(?:\{[^{}]{1,12}\}|\{?\s*\\(?:text|mathrm)\s*\{[^{}]{1,12}\}\s*\}?|\w)))+)/g, (all, marks) => {
    const [, a, b, c] = /_\s*(?:\{([^{}\\]*)\}|\{?\s*\\(?:text|mathrm)\s*\{([^{}]*)\}\s*\}?|(\w))/.exec(marks) || [], under = (a || b || c || '').trim();
    if (!under) return all;
    const up = /\^\s*\{?\s*(\*|\\ast|\+)/.exec(marks), said = up ? (up[1] === '+' ? g.derivesPlus : g.derivesStar) : g.derives, fr = L.code === 'fr';
    return `${word(said.replace(/ en$/, ''), g.doubleArrow)}${CODE_PAUSE} \\text{ ${fr ? 'indice' : 'sub'} } ${under.length < 4 ? under.split('').join(' ') : `\\text{ ${under} }`} ${CODE_PAUSE}${fr ? ' \\text{ en } ' : ' '}`;
  });
  s = s.replace(/\\(?:Right|Longright)arrow(?![A-Za-z])\s*\^\s*\{?\s*(\*|\\ast|\+)\s*\}?/g, (_, m) => word(m === '+' ? g.derivesPlus : g.derivesStar, g.doubleArrow));
  // S \Rightarrow L = R \Rightarrow \text{id} = R ;: these signs are symbols of the language (";" may stand between two derivations)
  if (/[=;]/.test(s) && derives(tex)) s = s.replace(/(\\text\s*\{[^{}]*\}|\\;)|=|;(?!\s*[A-Z](?:'|_?\d)*\s*\\(?:Right|Longright)arrow)/g, (c, kept) => kept || word(signs[c]));
  if (!/=|\\(?:forall|exists|in|neq?|leq?|geq?|land|lor|wedge|vee)(?![A-Za-z])/.test(s)) {
    // \Rightarrow ( x , L B ): the brackets and the comma are symbols of the word derived
    if (/\\(?:Right|Longright)arrow(?![A-Za-z])/.test(s) && !/\\(?:text|mathrm)\s*\{[^{}]*\p{L}{4}[^{}]*\}/u.test(tex)) {
      let depth = 0;
      s = s.replace(/[A-Z]{2,}\([^()]\)|(\\text\{[^{}]*\})|[()[\]]|,(?=\s*[^\s,])/g, (c, text, at, whole) => {
        if (text || c.length > 1) return c;
        if (c === ',') return depth < 1 && /^[^,]*(?:\\(?:Right|Longright)arrow|dots)/.test(whole.slice(at + 1)) ? c : word(SAID[L.code === 'fr' ? 'fr' : 'en'].comma2);
        depth += /[([]/.test(c) ? 1 : -1;
        return sign(c);
      });
    }
    // E \Rightarrow E * E: a symbol here too
    if (/\\(?:Right|Longright)arrow(?![A-Za-z])/.test(s)) s = s.replace(/(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))/g, (all, up) => (up ? all : word(g.star)));
    s = s.replace(/\\(?:Right|Longright)arrow(?![A-Za-z])/g, () => word(g.derives, g.doubleArrow));
  }
  s = looseBrackets(s, sign);
  return s.replace(/\\xrightarrow\s*\{([^{}]*)\}/g, (_, by) => (writing
    // 5 \xrightarrow{a, b} P, 6 \xrightarrow{b} P: the only commas heard are between two arrows
    ? ` \\text{ ${g.by} } ${by.replace(/,/g, () => word(SAID[L.code === 'fr' ? 'fr' : 'en'].comma2))} \\text{ ${g.towards} } ` : ` \\text{, ${g.by} } ${by} \\text{, ${g.towards} } `)).replace(/\uE0D9/g, ',');
}

const isNum = (nodes, v) => !!nodes && nodes.length === 1 && nodes[0].t === 'num' && nodes[0].v === v;
const isNegOne = (nodes) => !!nodes && nodes.length === 2 && nodes[0].t === 'sym' && (nodes[0].k === 'minus' || nodes[0].k === 'neg') && nodes[1].t === 'num' && nodes[1].v === '1';
const isBracket = (x) => !!x && x.t === 'group' && x.open === '[' && x.close === ']' && x.body.length > 0;
const isSet = (x) => !!x && x.t === 'group' && x.open === '{' && x.close === '}';
const isEmptyCall = (x) => !!x && x.t === 'group' && x.open === '(' && x.body.length === 0;
const isBraceComma = (x) => !!x && x.t === 'brace' && x.body.length === 1 && x.body[0].t === 'punct' && x.body[0].v === ',';
const isSign = (x) => x.t === 'sym' && (x.k === 'minus' || x.k === 'neg' || x.k === 'pm' || x.k === 'plus');

function splitTop(nodes, chars) {
  const parts = [[]];
  for (const x of nodes) {
    if (x.t === 'punct' && chars.includes(x.v)) parts.push([]);
    else parts[parts.length - 1].push(x);
  }
  return parts;
}

// Two words that no pause to write may separate (never in what toSpeakable returns)
const GLUE = '\uE0D0';
// In front of a piece of an answer whose names are all capitals: the first one, where it is announced, and the others
const ALL_CAPS = '\uE0D1', ALL_CAPS_FIRST = '\uE0D2';
const CASE_WORD = /^(?:grand|petit|capital|small)$/i;
/** How many words, for the length of a group: "grand X" is one. */
/** Keeps the words that only show what a sign looks like ("(signe C avec un trait dessous)") in one: nobody writes them, so they don't count. */
const ASIDE_GLUE = '\uE0D3';
const ASIDES = {};
/** Finds those words in a language: what the simple-symbols mode adds in parentheses after a sign's name. */
function asidesIn(base) {
  if (!ASIDES[base]) {
    const { shapes } = getLocale(base);
    const all = [...Object.values(shapes.w), ...Object.values(shapes.ops), shapes.barOne].flatMap((s) => s.match(/\([^()]*\)/g) || []);
    const source = [...new Set(all)].sort((a, b) => b.length - a.length)
      .map((s) => s.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace('{x}', '[^()]{1,120}'));
    ASIDES[base] = new RegExp(source.join('|'), 'g');
  }
  return ASIDES[base];
}

const wordsIn = (s) => String(s).split(/[\s\uE0D0]+/).filter((w) => w && !CASE_WORD.test(w)).length;

export function tidy(s) {
  return s
    .replace(/\s+/g, ' ')
    .replace(/\s+([,;.:!?،؛)])/g, '$1').replace(/\(\s+/g, '(')
    .replace(/([,;،؛])(?:\s*[,;،؛])+/g, '$1')
    .replace(/[,;،؛]\s*([.:!?])/g, '$1')
    .replace(/([.:])\s*[,;،؛]/g, '$1')
    .replace(/\.(?:\s*\.)+/g, '.')
    .replace(/^[\s,;،؛]+/, '')
    .replace(/[\s,;،؛]+$/, '')
    .trim();
}

/* ───────────────────────────────── speaker ───────────────────────────────── */

class Speaker {
  /**
   * caseSet: capitals whose lower-case twin also appears (F and f), said "grand F".
   * quantified: the formula follows "pour tout" / "for all" in the prose, so its first "∈"
   * reads "appartenant à" / "in" rather than a full clause.
   */
  constructor(L, { caseSet = new Set(), quantified = false, logic = false, literal = false, shapes = false, words = false, network = false, bits = false, plain = false, glue = false, memory = false, vertices = false, proba = false, law = '', grammar = false } = {}) {
    this.grammar = grammar;                                        // δ(q, a) is a call, never a product
    this.proba = proba;                                            // |A| is a number of elements, C_n^2 a number of combinations
    this.law = law;                                                // how the sentence leads to this formula: see lawLead()
    this.memory = memory;                                          // 32K is a size, not a temperature
    this.vertices = vertices;                                      // operations research: d[v], T[i-1] are places in a table
    this.plain = plain;                                            // all names are capitals: the small letter is the one marked
    this.glue = glue;                                              // see unit()
    this.bits = bits;                                              // 0110 is said digit by digit ('all': 100 too)
    this.network = network;                                        // L(C,D) is the length of a link, not a point
    this.L = L;
    this.caseSet = caseSet;
    this.pendingQuant = quantified;
    // Boolean algebra (logic gates, truth tables): A·B is "A et B", A + B "A ou B", Ā "non A"
    this.logic = logic;
    // Words of a language: a^n b^n is one after the other ("A puissance N, B puissance N"), no "fois"
    this.words = words;
    // Dictation: someone writes while listening, so brackets are said where they open and close
    this.literal = literal;
    // "Symboles simples": each symbol also said by what it looks like ("signe E arrondi"), so
    // someone who has never seen it can still write it down
    this.shapes = !!shapes && !!L.shapes;
    // Both are for someone who writes while listening: where a bracket, a root or an exponent
    // ends is said, so √(x + 1) and √x + 1 don't sound the same
    this.writing = this.literal || this.shapes;
    this.inside = 0;                                        // how many arguments deep we are
  }

  /** \text{si x ≥ 0}: said as in a sentence, the voices of a phone are silent on these signs. */
  typedSigns(v) {
    const L = this.L, SAY = SAID[L.code === 'fr' ? 'fr' : 'en'];
    let s = this.proba ? v : replaceMath(typedSums(v), (tex) => ` ${latexToSpeech(tex, L.code, { caseSet: this.caseSet, literal: this.literal, logic: this.logic, shapes: this.shapes, plain: this.plain, glue: this.glue, bits: this.bits, vertices: this.vertices })} `);
    if (this.grammar) s = s.replace(/^(\s*[A-Z]\w*'*\s*)(?:→|->)/, (_, left) => `${left} ${L.grammar.to} `);
    if (this.proba) s = s.replace(/[ \t]*(?:[→⟶]|->)[ \t]*/g, () => `, ${SAY.arrow}, `);
    else if (!this.shapes) s = this.network ? gluedArrows(s, L, this.literal) : plainArrows(s, L, { vertices: this.vertices, dictation: this.literal });
    s = s.replace(/\s*:=\s*/g, () => ` ${SAY.assign} `)
      .replace(SMALL_AFTER_NAME, (all, pre, name, signs) => (/[^⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]|^⁻$/.test(signs) ? `${pre}${name}${smallScripts(signs)}` : all))
      .replace(COMPARED, (whole, pre, all, at, line) => (pre === '/' && line[at - 1] === '<' ? whole : pre + all.replace(/\s*([<>])(=?)\s*/g, (__, c, eq) => ` ${this.w(eq ? (c === '<' ? 'le' : 'ge') : c === '<' ? 'lt' : 'gt')} `)));
    s = convertBareLatex(s, L.code, { caseSet: this.caseSet, literal: this.literal, logic: this.logic, shapes: this.shapes, plain: this.plain, glue: this.glue, proba: this.proba, bits: this.bits });
    return replacePlainSymbols(s, this, L.code).replace(/\s+/g, ' ').replace(/^\s*,\s*|\s+(?=,)/g, '').trim();
  }

  /** What an argument (a root, an exponent, an index, between bars) says: see `opensRight`. */
  arg(nodes, ctx) {
    this.inside++;
    try { return this.seq(nodes, ctx); } finally { this.inside--; }
  }

  /** After an argument of more than a term: in a writing mode, where it ends; else a short pause. */
  closing(nodes, word) {
    const raised = nodes.some((x) => x.t === 'script' && x.sup && x.sup.length);                      // x^{y²}
    if (this.isSimple(nodes) && !(this.writing && raised)) return '';
    // (1 − p)^{k−1}, p_{n+1}: not (1 − p)^k − 1. In probability said even when nobody writes
    const loose = this.proba && nodes.some((x, i) => i > 0 && x.t === 'sym' && (ADDITIVE.has(x.k) || x.k === 'times' || x.k === 'cdot'));
    return this.writing || loose ? `, ${this.w(word)},` : ',';
  }

  /** Said with its last term open: "X puissance N", "la racine carrée de X", "F de X". A "plus"
   *  right after would sound like part of it. */
  opensRight(n) {
    if (!n) return false;
    if (n.t === 'sqrt' || n.t === 'apply') return true;
    if (n.t === 'fnapply') return !!n.arg;
    if (n.t === 'group') return n.close === '|' || n.open === '‖' || n.open === '⟨';
    if (n.t !== 'script' || !n.base || n.base.t === 'fn' || n.base.t === 'bigop' || n.base.t === 'text' || n.base.t === 'word') return false;
    if (n.base.t === 'font' && n.base.k === 'mathrm') return false;                  // a unit, a chemical species
    if (n.sup && n.sup.length) {
      const one = n.sup.length === 1 ? n.sup[0] : null;
      const letter = this.funcBase(n.base);                                            // "A inverse", "F réciproque", but "E puissance moins 1"
      const closed = isNum(n.sup, '2') || isNum(n.sup, '3') || (isNegOne(n.sup) && !!letter && (/^[A-Z]$/.test(letter.letter) || FUNC_LETTERS.has(letter.letter))) ||
        (one && (one.t === 'sym' || one.t === 'group' || this.bareLetter(one) === 'T' || (one.t === 'id' && one.v === 'c')));
      return !closed;
    }
    return !!n.sub && n.sub.length > 0 && !isNumOnly(n.sub) && n.base.t !== 'group';
  }

  /** f⁽ⁿ⁾: the order between the brackets of an exponent, or null. */
  orderInBrackets(sup) {
    const g = sup && sup.length === 1 ? sup[0] : null;
    return g && g.t === 'group' && g.open === '(' && g.close === ')' && g.body.length ? g.body : null;
  }

  /** O(n log n), o(x), Θ(n), Ω(n): a growth rate, said as a call, never as a product. */
  isGrowth(n, group) {
    if (splitTop(group.body, ',;').length !== 1 || !group.body.length) return false;
    return (n.t === 'id' && (n.v === 'O' || n.v === 'o')) || (n.t === 'greek' && n.up && (n.k === 'theta' || n.k === 'omega'));
  }

  /** (AB), [AB]: two points, so a line or a segment. */
  isTwoPoints(body) {
    return body.length === 2 && body.every((x) => x.t === 'id' && /^[A-Z]$/.test(x.v));
  }

  /** Brackets around a sub-expression: "the quantity x + 1," — or, in dictation, both ends said. */
  wrapGroup(open, x, tplKey = 'paren') {
    if (!this.writing) {
      if (!this.proba || open !== '[' || tplKey !== 'paren') return this.tpl(tplKey, { x });
      // [(1 + 2) × 3]²: with brackets inside, where the outer ones end
      return /entre (?:parenthèses|crochets|accolades)|the quantity|in (?:square brackets|braces)/.test(x) ? `${this.w('openBracket')} ${x} ${this.w('closeBracket')},` : `${this.tpl('inBrackets', { x })},`;
    }
    const [o, c] = open === '[' ? ['openBracket', 'closeBracket'] : open === '{' ? ['openBrace', 'closeBrace'] : ['openParen', 'closeParen'];
    return this.unit(`${this.w(o)} ${x} ${this.w(c)},`);
  }

  /** \mathcal{C}, \mathscr{C}: a script capital. */
  isScriptLetter(x) {
    const core = x && x.t === 'script' ? x.base : x;
    return !!core && core.t === 'font' && (core.k === 'mathcal' || core.k === 'mathscr');
  }

  /** Something that is a set rather than a number: ℝ, 𝒞, an interval, (a, b) next to a ×. */
  isSetLike(x) {
    if (!x) return false;
    if (x.t === 'interval') return true;
    if (x.t === 'script') return this.isSetLike(x.base);
    if (x.t === 'font') return ['mathbb', 'Bbb', 'mathds', 'mathcal', 'mathscr'].includes(x.k);
    return x.t === 'group' && (x.open === '(' || x.open === '[' || x.open === ']') && splitTop(x.body, ',;').length === 2;
  }

  say(k) { return SAID[this.L.code === 'fr' ? 'fr' : 'en'][k]; }
  w(k) { return this.L.w[k] ?? ENGLISH.w[k] ?? k; }
  /** The word for a symbol: with "Symboles simples", also what it looks like ("appartient à (signe E arrondi)"). */
  sw(k) {
    if (k.startsWith('n.')) return this.L.negate(this.sw(k.slice(2)));
    if (k === 'gets' && this.literal && !this.shapes) return this.say('leftArrow');
    return (this.shapes && this.L.shapes.w[k]) || this.w(k);
  }

  tpl(k, vars = {}) {
    let s = this.L.t[k] ?? ENGLISH.t[k] ?? '';
    if (this.proba && this.L.code === 'fr') s = s.replace(/(^|[^\p{L}])de \{(\w+)\}/gu, (all, pre, name) => (ELIDED.test(vars[name] ?? '') ? `${pre}d'{${name}}` : all));
    return s.replace(/\{(\w+)\}/g, (_, name) => (vars[name] ?? ''));
  }

  // Δ and δ: the capital is said ("delta majuscule") to someone who writes, or when both appear
  greek(k, up = false) {
    const name = this.L.greek[k] ?? k;
    if (up && this.proba && k === 'omega' && !this.writing && !this.shapes) return `${this.w('capital')} ${name}`;
    const g = up && (this.writing || this.caseSet.has('\\' + k)) ? this.tpl('greekCapital', { g: name }) : name;
    return this.shapes ? this.L.shapes.greek.replace('{g}', g) : g;
  }
  fnName(k) { return this.L.fn[k] ?? ENGLISH.fn[k] ?? k; }
  op(k) { return (this.shapes && this.L.shapes.ops[k]) || (this.L.ops[k] ?? ENGLISH.ops[k] ?? k); }

  // A lone lower-case "a" or "y" is read as a word by most voices; the capital is read as the letter.
  // When both F and f appear, the capital is said "grand F" / "capital F" so F' = f stays clear.
  letter(v) {
    if (v.length !== 1 || !isLetter(v)) return v;
    const up = v.toUpperCase();
    if (v === up && this.caseSet.has(v)) return `${this.w('capital')} ${up}`;
    return this.plain && v !== up ? `${this.say('small')} ${up}` : up;
  }

  /** What is written in one go (a pair, the arguments of a call, a short fraction): no pause to write inside it. */
  unit(s) {
    if (!this.glue || !s) return s;
    const said = tidy(s), end = /[,;]\s*$/.test(s) ? ',' : '';
    return wordsIn(said) <= 12 ? said.replace(/ /g, GLUE) + end : s;
  }

  isAtom(x) {
    if (!x) return false;
    if (x.t === 'num' || x.t === 'id' || x.t === 'greek' || x.t === 'word' || x.t === 'accent') return true;
    if (x.t === 'sym') return NOUN_SYMS.has(x.k);
    if (x.t === 'font' || x.t === 'brace') return x.body.length <= 3 && x.body.every((y) => this.isAtom(y));
    if (x.t === 'script') {
      return (!x.base || this.isAtom(x.base)) && (!x.sub || this.isSimple(x.sub)) && (!x.sup || this.isSimple(x.sup));
    }
    return false;
  }

  // an optional sign followed by one to three atoms: "x", "-1", "2 pi r"
  isSimple(nodes) {
    if (!nodes || !nodes.length) return true;
    const rest = isSign(nodes[0]) ? nodes.slice(1) : nodes;
    return rest.length >= 1 && rest.length <= 3 && rest.every((x) => this.isAtom(x));
  }

  // "x", "x, y", "-1, 2": needs no spoken parentheses
  isSimpleContent(body) {
    if (!body.length) return true;
    const parts = splitTop(body, ',;');
    return parts.every((p) => p.length && this.isSimple(p));
  }

  /** (i-1, c - p_i): several arguments, some of them calculations. */
  severalArgs(group) {
    const parts = group.t === 'group' ? splitTop(group.body, ',;') : [];
    return parts.length > 1 && parts.every((p) => p.length) && parts.some((p) => this.hasLooseOperator(p));
  }

  hasLooseOperator(body) {
    return body.some((x, i) => x.t === 'sym' && ((ADDITIVE.has(x.k) && i > 0) || RELATIONS.has(x.k)));
  }

  funcBase(n) {
    if (!n) return null;
    if (n.t === 'id') return { letter: n.v, primes: 0, inverse: false };
    if (n.t === 'greek') return { letter: '\\' + n.k, primes: 0, inverse: false };
    // \hat{\delta}(q, w): the extended transition function
    if (this.grammar && n.t === 'accent' && n.body.length === 1 && n.body[0].t === 'greek' && n.body[0].k === 'delta') return { letter: '\\delta', primes: 0, inverse: false, marked: true };
    if (n.t === 'font' && n.body.length === 1 && n.body[0].t === 'id') return { letter: n.body[0].v, primes: 0, inverse: false };
    if (n.t === 'script' && n.base) {
      const b = this.funcBase(n.base);
      if (!b || n.base.t === 'script') return null;
      // ℒ*(A), f⁺(x), f⁻(x): a decorated name is still a function
      const marked = !!n.sup && n.sup.length === 1 && n.sup[0].t === 'sym' && ['star', 'times', 'ast', 'plus', 'minus'].includes(n.sup[0].k);
      if (this.orderInBrackets(n.sup) && DERIVED_LETTERS.has(b.letter)) return { letter: b.letter, primes: 1, inverse: false };   // f⁽ⁿ⁾(x)
      if (n.sup && !isNegOne(n.sup) && !marked) return null;      // x^2(x+1) is a product, not a call
      return { letter: b.letter, primes: n.primes, inverse: !!n.sup && !marked, marked };
    }
    return null;
  }

  /** V(2X + 1), σ(X + Y): the variance or the deviation of a random variable (V(1 + r) stays a product). */
  isMoment(n, group) {
    if (this.bareLetter(n) !== 'V' && !(n.t === 'greek' && n.k === 'sigma' && !n.up)) return false;
    const random = (x) => !!x && ((x.t === 'id' && /^[A-Z]$/.test(x.v)) || (x.t === 'script' && random(x.base)) || (x.t === 'accent' && x.body.some(random)));
    return group.body.some(random);
  }

  /** (f ∘ g)(x), (f ∘ g)'(x): a function between brackets, never a factor. */
  isComposed(n) {
    const g = n.t === 'script' && !(n.sub && n.sub.length) && !(n.sup && n.sup.length && !isNegOne(n.sup)) ? n.base : n;
    return !!g && g.t === 'group' && g.open === '(' && g.body.length > 2 && g.body.slice(1, -1).some((x) => x.t === 'sym' && x.k === 'circ');
  }

  isCall(n, group) {
    if (this.isGrowth(n, group) || this.isMoment(n, group) || this.isComposed(n)) return true;
    if (this.proba && n.t === 'script' && !(n.sub && n.sub.length) && isNum(n.sup || [], '2') && (/^[EV]$/.test(this.bareLetter(n.base) || '') || (n.base && n.base.t === 'greek' && n.base.k === 'sigma'))) return true;   // E²(X), σ²(X)
    // p(1 − p), f(1 − f): a product
    if (this.proba && n.t === 'id' && /^[a-z]$/.test(n.v) && group.body.length === 3 && isNum([group.body[0]], '1') && group.body[1].t === 'sym' && group.body[1].k === 'minus' && group.body[2].t === 'id' && group.body[2].v === n.v) return false;
    const info = this.funcBase(n);
    if (!info) return false;
    if (this.grammar && /^\\delta$/i.test(info.letter)) return true;
    if (splitTop(group.body, ',;').some((p) => p.length === 1 && isSet(p[0]))) return true;   // C({2, 3}, 4): a set is never a factor
    if (info.primes || info.inverse || info.marked || FUNC_LETTERS.has(info.letter)) return true;
    if (this.isScriptLetter(n)) return true;                            // 𝒱(A), 𝒫(ℝⁿ), ℒ(⋃ Aᵢ)
    if (this.severalArgs(group)) return true;                           // V(i-1, c): a letter never multiplies a list
    return this.isSimpleContent(group.body) && group.body.length > 0;   // y(x), u(t), v(0)
  }

  /** A word-like name used as a function: \text{Var}, \mathrm{pgcd}, or capitals typed as PGCD. */
  isNamedFunction(n) {
    if (!n) return false;
    if (n.t === 'text') return (/^[A-Za-zÀ-ÿ]{2,}$/.test(n.v.trim()) && !LINK_TEXT.test(n.v.trim())) || (this.grammar && /^(?:epsilon|E)(?:-| (?:tiret|dash) )/.test(n.v.trim()));
    if (n.t === 'word') return /^[A-Z]{2,}$/.test(n.v);
    if (n.t === 'font' && ['mathrm', 'mathit', 'mathsf', 'operatorname'].includes(n.k)) return n.body.length >= 2 && n.body.every((x) => x.t === 'id');
    return false;
  }

  /** X ∼ B(n, p), X ↪ N(μ, σ²): the probability-distribution notation. */
  lawLetter(n) {
    const base = n && n.t === 'font' && n.body.length === 1 && n.body[0].t === 'id' ? n.body[0] : n;
    return base && base.t === 'id' && 'BNUEPGH'.includes(base.v) && base.v.length === 1 ? base.v : null;
  }

  /** The law after ∼ or ⇝: a letter, or its name in short (\text{Bin}, \text{Poiss}, \mathrm{Bern}). */
  lawName(n) {
    if (!n) return null;
    const name = n.t === 'text' || n.t === 'word' ? n.v.trim()
      : n.t === 'font' && n.body.length > 1 && n.body.every((x) => x.t === 'id') ? n.body.map((x) => x.v).join('') : '';
    const known = name && LAW_NAMES.find(([re]) => re.test(name));
    return known ? known[1] : this.lawLetter(n);
  }

  /** 1, 4, 5: only whole numbers (the minterms of a Boolean function). */
  isNumberList(g) {
    return !!g && g.t === 'group' && g.open === '(' && g.close === ')' && g.body.length > 0 &&
      splitTop(g.body, ',;').every((p) => p.length === 1 && p[0].t === 'num' && /^\d+$/.test(p[0].v));
  }

  /** An event or a random variable: A, A_1, \overline{A}, \text{pile}. */
  isEvent(x) {
    return !!x && (x.t === 'text' || (x.t === 'id' && /^[A-Z]$/.test(x.v)) || (x.t === 'script' && this.isEvent(x.base))
      || (['accent', 'group', 'brace'].includes(x.t) && x.body.some((y) => this.isEvent(y))));
  }

  /** 𝔼[X], V[X], P[X = 1]: the square brackets of a call. */
  callBrackets(f, nx) {
    const box = nx && nx.t === 'script' ? nx.base : nx;
    if (!box || box.t !== 'group' || box.open !== '[' || box.close !== ']') return nx;
    if (!/^[EVP]$/.test(this.bareLetter(f) || '') && !this.isNamedFunction(f)) return nx;
    if (splitTop(box.body, ',;').length > 1 || !box.body.some((x) => this.isEvent(x))) return nx;
    const round = { ...box, open: '(', close: ')' };
    return nx === box ? round : { ...nx, base: round };
  }

  /** P(A/B): "A sachant B"; P(X = 1/2) stays a number. */
  slashGiven(g) {
    const over = g.t === 'group' ? g.body.map((x, i) => (x.t === 'sym' && x.k === 'over' ? i : -1)).filter((i) => i >= 0) : [];
    if (over.length !== 1 || !this.isEvent(g.body[0]) || !this.isEvent(g.body[over[0] + 1])) return g;
    return { ...g, body: g.body.map((x, i) => (i === over[0] ? { t: 'bar' } : x)) };
  }

  /** |Ω|, and in probability |A|, |A ∩ B|: how many elements. */
  isCardinal(body) {
    const set = (x) => !!x && ((x.t === 'greek' && x.k === 'omega' && !!x.up) || (this.proba && ((x.t === 'id' && /^[A-K]$/.test(x.v))
      || (x.t === 'script' && !(x.sup && x.sup.length) && set(x.base)) || (x.t === 'accent' && x.k === 'bar' && x.body.length === 1 && set(x.body[0])))));
    return body.length % 2 === 1 && body.every((x, i) => (i % 2 ? x.t === 'sym' && (x.k === 'cap' || x.k === 'cup') : set(x)));
  }

  /** a ≤ X ≤ b, 0 < p < 1: the signs of a chain, said without "est". */
  chains(list) {
    const chain = new Set();
    let last = -1;
    list.forEach((x, i) => {
      if (x.t === 'sym' && /^(?:lt|gt|le|ge)$/.test(x.k)) { if (last >= 0) chain.add(last).add(i); last = i; }
      else if (x.t === 'punct' || x.t === 'text' || x.t === 'bar' || (x.t === 'sym' && (RELATIONS.has(x.k) || /^(?:and|or|land|lor|cap|cup|mid)$/.test(x.k)))) last = -1;
    });
    return chain;
  }

  /** = 7/9 ≈ 0,78 ≠ 1: only the first sign of a row is a verb — "égale 7 sur 9, environ égal à 0,78, différent de 1". */
  laterSigns(list, chained) {
    const later = new Set();
    let first = false;
    list.forEach((x, i) => {
      const stated = x.t === 'sym' && STATED.has(x.k);
      if (stated && first && !chained.has(i)) later.add(i);
      if (stated || (x.t === 'sym' && x.k === 'equals')) first = true;
      else if (x.t === 'punct' || x.t === 'bar' || (x.t === 'text' && !(endsNumber(list[i - 1]) && this.unitWords(x.v)))
        || (x.t === 'sym' && (RELATIONS.has(x.k) || /^(?:and|or|land|lor|mid)$/.test(x.k)))) first = false;
    });
    return later;
  }

  /** The term before list[i] is a product (0,5 × 0,02 + …); before a sign, the end of a sum of products. */
  endsProduct(list, i) {
    const sign = ADDITIVE.has(list[i].k);
    let times = false, sum = false;
    for (let j = i - 1; j >= 0; j--) {
      const x = list[j];
      if (x.t === 'punct') break;
      if (x.t !== 'sym') continue;
      if (RELATIONS.has(x.k)) break;
      if (ADDITIVE.has(x.k)) { if (sign) break; sum = true; } else if (x.k === 'times' || x.k === 'cdot') times = true;
    }
    return times && (sign || sum);
  }

  /** C_n^k, A_5^2, C_{n-1}^{k-1}: combinations or arrangements — not A_1^2, nor the complement A_1^c. */
  isCombination(n) {
    const base = n && n.t === 'script' ? n.base : null, below = n && n.sub, above = n && n.sup;
    if (!base || base.t !== 'id' || !/^[AC]$/.test(base.v) || n.primes || !below || !below.length || !above || !above.length) return false;
    if (isNumOnly(below) && isNumOnly(above)) return Number(above[0].v) <= Number(below[0].v);
    if (below.length === 1 && above.length === 1) {
      return (below[0].t === 'id' || below[0].t === 'num') && ((above[0].t === 'id' && !/^[cT]$/.test(above[0].v)) || (this.proba && below[0].t === 'id' && above[0].t === 'num'));
    }
    return this.isCount(below) && this.isCount(above) && !(isNumOnly(below) && Number(below[0].v) < 2);
  }

  restructure(nodes) {
    // Capitals typed as a name before a bracket (PGCD(a, b)) form one word.
    const merged = [];
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n.t === 'id' && /[A-Z]/.test(n.v)) {
        let j = i;
        while (j < nodes.length && nodes[j].t === 'id' && /^[A-Z]$/.test(nodes[j].v)) j++;
        const after = nodes[j];
        if (j - i >= 2 && after && after.t === 'group' && after.open === '(') {
          merged.push({ t: 'word', v: nodes.slice(i, j).map((x) => x.v).join('') });
          i = j - 1;
          continue;
        }
      }
      // A := B
      if (n.t === 'sym' && n.k === 'colon' && nodes[i + 1] && nodes[i + 1].t === 'sym' && nodes[i + 1].k === 'equals') { merged.push(sym('assign')); i++; continue; }
      merged.push(n);
    }
    nodes = merged;

    // a ≡ b [n] (French) and a ≡ b \pmod n: a congruence, "modulo n".
    const equivAt = nodes.findIndex((x) => x.t === 'sym' && (x.k === 'equiv' || x.k === 'n.equiv'));
    if (equivAt >= 0) {
      const congruent = sym(nodes[equivAt].k === 'equiv' ? 'congruent' : 'n.congruent');
      const last = nodes[nodes.length - 1];
      const hasMod = nodes.some((x) => (x.t === 'sym' && x.k === 'mod') || (x.t === 'brace' && x.body.some((y) => y.t === 'sym' && y.k === 'mod')));
      if (last && last.t === 'group' && last.open === '[' && nodes.length - 1 > equivAt + 1 && this.isSimpleContent(last.body)) {
        nodes = [...nodes.slice(0, -1), sym('mod'), ...last.body];
        nodes[equivAt] = congruent;
      } else if (hasMod) {
        nodes = nodes.slice();
        nodes[equivAt] = congruent;
      }
    }

    const upright = (x) => x && (x.t === 'font' && x.k === 'mathrm');
    const chemistry = nodes.filter(upright).length >= 2;
    const out = [];
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const prev = out[out.length - 1];
      const startsOperand = !prev || prev.t === 'punct' || prev.t === 'text' || (prev.t === 'sym' && !NOUN_SYMS.has(prev.k));
      if (n.t === 'sym' && n.k === 'minus' && startsOperand && nodes[i + 1]) { out.push(sym('neg')); continue; }

      // \mathcal{B}(10 ; 0,2) on its own, after "la loi binomiale" in the prose: "B de paramètres 10 et 0,2"
      if (n.t === 'font' && (n.k === 'mathcal' || n.k === 'mathscr')) {
        const law = this.lawLetter(n);
        const g = nodes[i + 1];
        if (law && g && g.t === 'group' && (g.open === '(' || g.open === '[') && this.isLawArgs(g.body, law === 'H' ? 3 : 2)) {
          out.push({ t: 'law', letter: law, args: g, bare: true });
          i += 1;
          continue;
        }
      }
      // X ∼ B(n, p) → "X suit la loi binomiale de paramètres n et p"
      if (n.t === 'sym' && (n.k === 'sim' || n.k === 'hook' || n.k === 'leadsto')) {
        const next = nodes[i + 1];
        // 𝒰_{[a ; b]}: the interval as an index
        const under = next && next.t === 'script' && next.sub && next.sub.length === 1 && !next.sup && this.lawName(next.base) === 'U' ? next.sub[0] : null;
        const law = under ? 'U' : this.lawName(next);
        const g = under || nodes[i + 2];
        if (law && g && g.t === 'group' && (g.open === '(' || g.open === '[' || (law === 'U' && (g.open === '{' || g.open === '⟦' || g.open === ']')))) {
          out.push({ t: 'law', letter: law, args: g, mark: n.over && n });
          i += under ? 1 : 2;
          continue;
        }
      }
      // ≈ 𝒫(λ), Xₙ → 𝒩(0, 1): the name of the law too (P(A) ≈ P(B) compares two numbers)
      if (n.t === 'sym' && (n.k === 'approx' || n.k === 'to')) {
        const next = nodes[i + 1], g = nodes[i + 2];
        const law = next && next.t !== 'id' && !(next.t === 'font' && !this.isScriptLetter(next) && next.body.length < 2) ? this.lawName(next) : null;
        if (law && g && g.t === 'group' && g.open === '(' && this.isLawArgs(g.body, law === 'H' ? 3 : 2)) {
          out.push({ t: 'law', letter: law, args: g, mark: n.over && n, by: n.k === 'to' ? 'tendsTo' : prev && prev.t === 'law' ? 'approxIs' : 'approxFollows' });
          i += 2;
          continue;
        }
      }
      // Σ m(1, 4, 5): the sum of the minterms; Π M(0, 2): the product of the maxterms; Σ (0, 4, 5)
      const total = n.t === 'bigop' ? n.k : n.t === 'greek' && n.k === 'sigma' && n.up ? 'sum' : n.t === 'greek' && n.k === 'pi' && n.up ? 'prod' : '';
      if (total === 'sum' || total === 'prod') {
        const letter = nodes[i + 1] && nodes[i + 1].t === 'id' ? nodes[i + 1].v : '';
        if (letter === (total === 'sum' ? 'm' : 'M') && this.isNumberList(nodes[i + 2])) {
          out.push({ t: 'terms', k: total, letter, args: nodes[i + 2] });
          i += 2;
          continue;
        }
        if (n.t === 'bigop' && this.isNumberList(nodes[i + 1]) && splitTop(nodes[i + 1].body, ',;').length > 1) {
          out.push({ t: 'terms', k: total, letter: '', args: nodes[i + 1] });
          i += 1;
          continue;
        }
      }
      // f : ℝ → ℝ → "f, de R dans R"
      if (n.t === 'sym' && n.k === 'colon' && prev && /^(?:id|greek)$/.test((prev.t === 'script' && prev.base ? prev.base : prev).t)) {
        const to = nodes.findIndex((x, k) => k > i && x.t === 'sym' && x.k === 'to' && !x.over);
        if (to > i + 1 && to < nodes.length - 1) {
          out.push({ t: 'signature', from: nodes.slice(i + 1, to), to: nodes.slice(to + 1) });
          i = nodes.length;
          continue;
        }
      }
      // u⃗ · v⃗ is a dot product, u⃗ ∧ v⃗ a cross product
      if (n.t === 'sym' && ['cdot', 'times', 'and', 'wedge'].includes(n.k) && this.isVector(prev) && this.isVector(nodes[i + 1])) {
        out.push(sym(n.k === 'cdot' ? 'dotProduct' : 'crossProduct'));
        continue;
      }
      // Cu²⁺ + 2e⁻ → Cu: in a chemical equation the arrow "gives"
      if (chemistry && n.t === 'sym' && n.k === 'to') { out.push(n.over ? { ...n, k: 'yields' } : sym('yields')); continue; }

      const isFn = n.t === 'fn' || (n.t === 'script' && n.base && n.base.t === 'fn');
      if (isFn) {
        let j = i + 1, arg = null;
        const nx = nodes[j];
        if (nx && (nx.t === 'group' || (nx.t === 'script' && nx.base && nx.base.t === 'group'))) { arg = [nx]; j++; }
        else {
          const run = [];
          while (j < nodes.length && this.isArgOperand(nodes[j])) {
            // \lim f(x): the call f(x) is the argument, not "f times x"
            const cand = nodes[j], g = nodes[j + 1];
            if (g && g.t === 'group' && g.open === '(' && g.close === ')' && this.isCall(cand, g)) {
              run.push({ t: 'apply', f: cand, arg: g });
              j += 2;
              continue;
            }
            run.push(nodes[j++]);
          }
          if (run.length) arg = run;
        }
        out.push({ t: 'fnapply', fn: n, arg });
        i = j - 1;
        continue;
      }

      const nx = this.callBrackets(n, nodes[i + 1]);
      if (nx && nx.t === 'group' && nx.open === '(' && nx.close === ')' && (this.isCall(n, nx) || this.isNamedFunction(n))) {
        out.push({ t: 'apply', f: n, arg: nx });
        i++;
        continue;
      }
      // E(X)², f(x)²: the power is on the whole call — E(X²) must not sound the same
      if (nx && nx.t === 'script' && nx.sup && nx.sup.length && !nx.sub && !nx.primes && this.isPowerOfCall(n, nx)) {
        out.push({ t: 'apply', f: n, arg: nx.base, sup: nx.sup });
        i++;
        continue;
      }

      if (n.t === 'frac' && prev && prev.t === 'num' && isNumOnly(n.n) && isNumOnly(n.d)) out.push(sym('mixedAnd'));
      out.push(n);
    }
    return out;
  }

  /** E(X)², P(A)ⁿ, \\mathrm{Var}(X)²: a function that was called, then raised to a power (not a(b)², a product). */
  isPowerOfCall(f, powered) {
    const g = powered.base, up = powered.sup[0];
    if (!g || g.t !== 'group' || g.open !== '(' || g.close !== ')') return false;
    if (up.t === 'sym' && !isSign(up)) return false;                                  // a star, a degree sign
    if (powered.sup.length === 1 && up.t === 'id' && (up.v === 'T' || up.v === 'c')) return false;
    if (this.isNamedFunction(f)) return true;
    if (this.isMoment(f, g)) return true;
    const info = this.funcBase(f);
    if (info && info.letter.startsWith('\\') && g.body.length === 1 && g.body[0].t === 'id' && /^[A-Z]$/.test(g.body[0].v)) return true;   // σ(X)²
    return !!info && (FUNC_LETTERS.has(info.letter) || /^[A-Z]$/.test(info.letter) || this.isScriptLetter(f)) && this.isCall(f, g);
  }

  /** (n ; p), (μ ; σ²), (λ): parameters of a distribution — not a set like 𝒫(E), the parts of E. */
  isLawArgs(body, most = 2) {
    const parts = splitTop(body, ',;');
    if (!parts.length || parts.length > most || parts.some((p) => !p.length)) return false;
    // parameters are numbers and small letters (n, p, μ, σ²): a capital, ℝ, 𝒞 or ℝ̄ makes it a set,
    // as in 𝒫(E), 𝒫(ℝⁿ) or ℬ(ℝ̄)
    const setLike = (x) => !!x && ((x.t === 'id' && /^[A-Z]$/.test(x.v)) || x.t === 'accent' ||
      (x.t === 'font' && ['mathbb', 'Bbb', 'mathds', 'mathcal', 'mathscr'].includes(x.k)) ||
      (x.t === 'script' && setLike(x.base)));
    return !parts.some((p) => p.some(setLike));
  }

  /** 20 °C: a degree sign (alone or as an exponent) right before the C. */
  isDegreeMark(x) {
    if (!x) return false;
    if (x.t === 'sym' && x.k === 'degrees') return true;
    return x.t === 'script' && !!x.sup && x.sup.length === 1 && x.sup[0].t === 'sym' && (x.sup[0].k === 'circ' || x.sup[0].k === 'degrees');
  }

  /** The single letter written by a node (C, \mathrm{C}, \text{C}), or null. */
  bareLetter(x) {
    if (!x) return null;
    if (x.t === 'id' && x.v.length === 1) return x.v;
    if (x.t === 'text' && /^\s*[A-Za-z]\s*$/.test(x.v)) return x.v.trim();
    if (x.t === 'font' && x.body.length === 1 && x.body[0].t === 'id') return x.body[0].v;
    return null;
  }

  /** [H₃O⁺]: square brackets around a chemical species mean its concentration. */
  isSpecies(x) {
    if (!x) return false;
    if (x.t === 'font' && x.k === 'mathrm') return true;
    return x.t === 'script' && !!x.base && x.base.t === 'font' && x.base.k === 'mathrm';
  }

  /** Its spoken form ends inside an argument or an exponent ("ln de x", "e puissance x"), so a
   *  following "sur …" would sound like part of it: ln x / x, e^x / x, f(x) / 2. */
  opensToTheRight(nodes) {
    if (!nodes || !nodes.length) return false;
    if (nodes.some((x) => x.t === 'fn' || (x.t === 'script' && x.base && x.base.t === 'fn'))) return true;
    const last = nodes[nodes.length - 1];
    if (last.t === 'group' && last.open === '(' && nodes.length >= 2 && this.isCall(nodes[nodes.length - 2], last)) return true;
    return last.t === 'script' && !!last.sup && last.sup.length > 0 && !isNum(last.sup, '2') && !isNum(last.sup, '3') &&
      !(last.sup.length === 1 && last.sup[0].t === 'sym');
  }

  /** Cu²⁺, \mathrm{Na^+}: ends with an ionic charge written as a superscript sign. */
  endsWithCharge(x) {
    if (!x) return false;
    if (x.t === 'font' || x.t === 'brace') return this.endsWithCharge(x.body[x.body.length - 1]);
    if (x.t !== 'script' || !x.sup || !x.sup.length) return false;
    const last = x.sup[x.sup.length - 1];
    return last.t === 'sym' && (last.k === 'plus' || last.k === 'minus');
  }

  isVector(x) {
    if (!x) return false;
    if (x.t === 'accent' && x.k === 'vec') return true;
    return x.t === 'script' && !!x.base && x.base.t === 'accent' && x.base.k === 'vec';
  }

  isArgOperand(x) {
    if (['num', 'id', 'greek', 'frac', 'sqrt', 'accent', 'font', 'brace', 'binom', 'word'].includes(x.t)) return true;
    if (x.t === 'sym') return x.k === 'infty';
    if (x.t === 'script') return !!x.base && x.base.t !== 'fn' && x.base.t !== 'bigop' && this.isArgOperand(x.base);
    return false;
  }

  isOperand(x) {
    if (['num', 'id', 'greek', 'frac', 'sqrt', 'group', 'brace', 'accent', 'font', 'binom', 'apply', 'word'].includes(x.t)) return true;
    if (x.t === 'script') return !!x.base && x.base.t !== 'bigop' && x.base.t !== 'fn' && x.base.t !== 'bar';
    return false;
  }

  spokenParens(x) {
    if (x.t === 'script' && x.base) return this.spokenParens(x.base);
    return x.t === 'group' && (x.open === '(' || x.open === '[') && !this.isSimpleContent(x.body);
  }

  /** Where a power or a root ends, before "fois": said to someone who writes, else a pause. */
  endOf(x) {
    if (!this.writing || this.isCombination(x)) return ',';
    if (x.t === 'sqrt') return this.isSimple(x.body) ? `, ${this.w('endRoot')},` : ',';
    return x.sup && x.sup.length && this.isSimple(x.sup) ? `, ${this.w('endExponent')},` : ',';
  }

  /** In probability, 2/5 × 3 and 1/λ + 3: a pause says where the fraction ends ("un demi" ends by itself). */
  endsFraction(x) {
    return !!this.proba && ((x.t === 'frac' && !this.namedFraction(x)) || (x.t === 'script' && this.isCombination(x)));
  }

  /** (5/3)M: a fraction followed by its factor. */
  fractionTimes(list, i) {
    const f = list[i], n = list[i + 1];
    return !!f && f.t === 'frac' && !!n && n.t !== 'sym' && this.product(f, n) === `, ${this.w('times')}`;
  }

  /** (4/3)M − 1: the term before the sign is a fraction and its factor, not 4/3 times (M − 1). */
  endsFractionTimes(list, i) {
    for (let k = i - 2; k >= 0 && list[k + 1].t !== 'sym'; k--) if (this.fractionTimes(list, k)) return true;
    return false;
  }

  // the word (if any) to say between two adjacent factors
  joiner(prev, n, integral = false) {
    const said = this.product(prev, n, integral);
    if (!this.words) return said;
    return said || (prev.t === 'script' && prev.sup && prev.sup.length && this.isOperand(n)) ? ',' : '';
  }

  product(prev, n, integral = false) {
    // f(x)g(x), exp(a)exp(b): without "fois" the second factor sounds like part of the first argument
    const endsWithCall = prev.t === 'apply' || (prev.t === 'fnapply' && !!prev.arg);
    const differential = (n.t === 'id' && n.v === 'd') || (n.t === 'font' && n.body.length === 1 && n.body[0].t === 'id' && n.body[0].v === 'd');
    if (differential && prev.t === 'frac' && (this.writing || this.proba)) return ',';   // 1/x dx, not 1/(x dx)
    // ∫ e⁻ˣ dx: dx isn't in the exponent
    if (differential && integral && (this.writing || this.proba)) return this.writing && this.opensRight(prev) ? this.endOf(prev) : ',';
    if (differential && integral && this.spokenParens(prev)) return ',';                 // ∫ (3 − x) dx: dx is no factor
    // 2(3), (3)(4): "2 3" would be 23
    const bracketed = (x) => x.t === 'group' && x.open === '(' && x.body.length === 1 && x.body[0].t === 'num';
    if ((bracketed(n) && (bracketed(prev) || prev.t === 'num')) || (bracketed(prev) && n.t === 'num')) return this.w('times');
    if (endsWithCall && !differential && (this.isOperand(n) || n.t === 'fnapply')) return this.w('times');
    // 1/n Σ, 2 ∫: "fois la somme", "fois l'intégrale"
    const big = n.t === 'bigop' || (n.t === 'script' && n.base && n.base.t === 'bigop');
    if (big && (this.isOperand(prev) || endsWithCall)) return this.w('times');
    // uₙvₙ, eˣ cos x: "U indice N, fois V indice N", not as if the second factor were in the index
    if (prev.t === 'script' && this.opensRight(prev) && !differential && (this.isOperand(n) || n.t === 'fnapply') && !(n.t === 'font' && n.k === 'mathrm')) {
      return (this.inside && !this.writing ? '' : this.writing && prev.sup && prev.sup.length ? `${this.endOf(prev)} ` : ', ') + this.w('times');
    }
    // 2! 3!: "2 factorielle fois 3 factorielle"
    if (prev.t === 'sym' && prev.k === 'factorial' && this.isOperand(n)) return this.w('times');
    // k P(X = k), x f(x), xᵢ² pᵢ — but nothing between Σ and its first factor
    const factor = (x) => (x.t === 'id' ? x.v !== 'd' : x.t === 'script' && !!x.base && ['id', 'greek', 'num', 'group', 'font'].includes(x.base.t));
    if (this.proba && factor(prev) && (n.t === 'apply' || (n.t === 'script' && prev.t === 'script' && n.sub && n.sub.length && factor(n)))) return this.w('times');
    const plainFraction = prev.t === 'frac' && !this.derivative(prev) && !this.namedFraction(prev);
    if (plainFraction && n.t === 'fnapply') return ', ' + this.w('times');               // (4/3) ln 4, not 4/(3 ln 4)
    if (!this.isOperand(prev) || !this.isOperand(n)) return '';
    if (this.isCombination(prev)) return ', ' + this.w('times');                         // C_5^2 p^2
    if (plainFraction && this.spokenParens(n)) return ', ' + this.w('times');            // (n!/k!) (n − k)!
    if (prev.t === 'sqrt' && this.spokenParens(n)) return `, ${this.proba && !this.writing ? `${this.w('endRoot')}, ` : ''}${this.w('times')}`;   // √(np) (1 − p), not √(np(1 − p))
    if (this.spokenParens(n) || this.spokenParens(prev)) return this.w('times');      // 2(x+1), (x+1)(x-1), (x+1)y
    // C(5,2)(0,3)²(0,7)³: a power of a number right after a factor is multiplied ("2 parmi 5 fois 0,3
    // au carré"). Not a bare number: 0100 1101, bits written in groups, is one number.
    const numeric = (x) => x.t === 'num' || (x.t === 'group' && x.body.length === 1 && x.body[0].t === 'num');
    if (n.t === 'script' && n.base && numeric(n.base) && n.sup && n.sup.length && !(n.sub && n.sub.length)) return this.w('times');
    if (n.t === 'frac') return this.w('times');                                        // x · a/b
    if (prev.t === 'frac' && n.t === 'frac') return this.w('times');
    if (prev.t === 'binom') return ', ' + this.w('times');                             // "K parmi N, fois P puissance K"
    if (n.t === 'sqrt') return this.w('times');                                        // 2√3
    if (prev.t === 'sqrt') return ', ' + this.w('times');                              // √2 · x
    // (a/b)c, not a/(bc). A named fraction is clear: "un demi M V au carré"
    if (prev.t === 'frac' && !differential && !(n.t === 'font' && n.k === 'mathrm') && !this.derivative(prev) && !this.namedFraction(prev)) return ', ' + this.w('times');
    return '';
  }

  /** The [5] of M[2][5], the [i] of T[i]; not [H₃O⁺] nor an interval. */
  isIndexed(list, i) {
    const n = list[i];
    if (!isBracket(n) || this.isSpecies(n.body[0])) return false;
    // C[i-1][j]: a place in the table, not a product
    const counted = !this.isSimpleContent(n.body);
    if (counted && !(n.body.some((x) => x.t === 'id') && splitTop(n.body, ',').every((p) => p.length && p.every((x) => x.t === 'num' || (x.t === 'id' && /^[a-z]$/.test(x.v))
      || (x.t === 'script' && x.base && x.base.t === 'id' && /^[a-z]$/.test(x.base.v) && !(x.sup && x.sup.length)) || (x.t === 'sym' && ADDITIVE.has(x.k)))))) return false;
    let at = i - 1;
    while (at >= 0 && isBracket(list[at])) at--;
    const name = list[at];
    if (!name || !(name.t === 'id' || name.t === 'word' || (name.t === 'text' && /[A-Za-z]$/.test(name.v)) || (name.t === 'font' && !this.isSpecies(name)) || (name.t === 'script' && name.base && name.base.t === 'id'))) return false;
    if (counted && at === i - 1 && !isBracket(list[i + 1]) && !(this.vertices || name.t === 'word' || name.t === 'text' || (name.t === 'id' && /^[A-Z]$/.test(name.v) && n.body.every((x) => x.t !== 'id' || /[h-n]/.test(x.v))))) return false;
    return this.writing || this.vertices || counted || at < i - 1 || isBracket(list[i + 1]) || (name.t === 'id' && !/[UCL]/.test(name.v)
      && (splitTop(n.body, ',').length > 1 || (n.body.length === 1 && (n.body[0].t === 'num' || (n.body[0].t === 'id' && /^[a-z]$/.test(n.body[0].v))))));
  }

  seq(nodes, ctx = {}) {
    const list = this.restructure(nodes || []);
    const parts = [];
    let run = 0;                             // the end of a run of capitals (BI)
    const capital = (x) => { const y = x && x.t === 'script' ? x.base : x; return y && y.t === 'id' && /^[A-Z]$/.test(y.v) ? y.v : ''; };
    let sum = null;                          // a sum whose terms are being said
    let integral = false;                    // after ∫
    let quant = false;                       // after ∀ / ∃, until the next comma
    const isQuant = (x) => !!x && x.t === 'sym' && QUANTIFIERS.has(x.k);
    const chained = this.chains(list), later = this.laterSigns(list, chained);
    for (let i = 0; i < list.length; i++) {
      const n = list[i], prev = list[i - 1];
      // ∀x [ … ], ∃x ( … ): the brackets hold the statement — "pour tout x, …", not "x fois …"
      if (n.t === 'group' && (n.open === '[' || n.open === '(') && prev && isQuant(list[i - 2]) &&
          (prev.t === 'id' || prev.t === 'greek' || prev.t === 'script')) {
        const body = this.seq(n.body);
        parts.push(',', this.writing ? this.wrapGroup(n.open, body) : body);
        quant = false;
        continue;
      }
      // 1{,}M, 2F{,}A8: a comma inside a number
      if (isBraceComma(n) && prev && list[i + 1] && [prev, list[i + 1]].every((x) => x.t === 'num' || x.t === 'id')) { parts.push(this.say('comma')); continue; }
      // M[2][5], T[i]: a cell of an array, its brackets said
      if (this.isIndexed(list, i)) { parts.push(`${this.w('openBracket')} ${this.arg(n.body)} ${this.w('closeBracket')}${isBracket(list[i + 1]) ? '' : ','}`); continue; }
      if (prev && ['int', 'iint', 'iiint'].includes((prev.t === 'script' && prev.base ? prev.base : prev).k)) integral = true;
      if (prev) {
        const j = this.joiner(prev, n, integral);
        if (j) parts.push(i > 2 && list[i - 2].t === 'sym' && ADDITIVE.has(list[i - 2].k) && this.fractionTimes(list, i - 1) ? j.replace(/^, /, '') : j);
      }
      if (this.proba && prev) {
        const after = list[i + 1];
        // 1, 2, …, 8: "et ainsi de suite jusqu'à 8"; 1 + 2 + ⋯ + n: a pause on each side
        if (n.t === 'sym' && n.k === 'dots' && after) {
          if (prev.t === 'punct' && after.t === 'punct' && i + 2 < list.length && !list.slice(i + 2).some((x) => x.t === 'punct')) {
            parts.push(`${this.sw('dots')} ${this.say('upTo')}`);
            i++;
            continue;
          }
          if (prev.t === 'sym' && after.t === 'sym') { parts.push(',', this.sw('dots'), ','); continue; }
        }
        // ∫ (x + 1) dx: "l'intégrale de 0 à 1, entre parenthèses X plus 1", not "de entre parenthèses"
        if (this.L.code === 'fr' && this.spokenParens(n) && parts.length && (prev.t === 'bigop' || (prev.t === 'script' && prev.base && prev.base.t === 'bigop'))) {
          parts.push(parts.pop().replace(/ de$/, ','));
        }
        // X(Ω) = ℕ*: a set, not the number N
        const set = n.t === 'script' ? n.base : n;
        if (prev.t === 'sym' && prev.k === 'equals' && set && set.t === 'font' && /^(?:mathbb|Bbb|mathds)$/.test(set.k) && !this.shapes) parts.push(this.say('setOf'));
      }
      if (later.has(i)) parts.push(',');
      if (isQuant(n)) quant = true;
      else if (n.t === 'punct') quant = false;
      let local = { ...ctx, prev, next: list[i + 1], chained: chained.has(i), later: later.has(i) };
      // ∀ε > 0, "pour tout $x > 0$": the relation qualifies the variable ("epsilon supérieur à 0")
      const qualifies = (n.t === 'sym' && (n.k === 'in' || n.k === 'notin' || ADJ_RELATIONS.has(n.k))) || (n.t === 'law' && !n.bare);
      if (qualifies && (quant || this.pendingQuant)) {
        local = { ...local, inSetHead: !quant && this.pendingQuant === 'let' ? 'let' : true };
        quant = false;
        this.pendingQuant = false;
      }
      // Na⁺ + Cl⁻: a pause after the charge, so "plus" the charge and "plus" the sum stay apart
      if (prev && n.t === 'sym' && this.endsWithCharge(prev)) parts.push(',');
      // 0,5 × 0,02 + 0,3 × 0,03: each product by itself; (a − b)/18 × 10: where the "sur" ends
      if (prev && this.proba && n.t === 'sym' && (!this.inside || this.writing)) {
        const slashed = i > 2 && list[i - 2].t === 'sym' && list[i - 2].k === 'over' && (ADDITIVE.has(n.k) || n.k === 'times' || n.k === 'cdot');
        if (slashed || ((ADDITIVE.has(n.k) || n.k === 'equals' || STATED.has(n.k)) && this.endsProduct(list, i))) parts.push(',');
      }
      // xⁿ + 1, √x + 1, uₙ + 1: a pause before the sign, which xⁿ⁺¹, √(x + 1), uₙ₊₁ don't have
      if (prev && n.t === 'sym' && ADDITIVE.has(n.k) && (this.opensRight(prev) || this.endsFraction(prev) || this.endsFractionTimes(list, i)) && (!this.inside || this.writing)) parts.push(',');
      // 2ⁿ × m, √2 × 3: not 2ⁿˣᵐ nor √(2 × 3)
      if (prev && n.t === 'sym' && (n.k === 'times' || n.k === 'cdot' || n.k === 'div' || (n.k === 'over' && this.literal && prev.t === 'sqrt')) && (((prev.t === 'sqrt' || prev.t === 'script') && this.opensRight(prev)) || this.endsFraction(prev)) && (!this.inside || this.writing)) parts.push(this.endOf(prev));
      // Σ nᵢxᵢ² − m²: the last term is not in the sum
      if (!this.logic) {
        const big = n.t === 'script' && n.base && n.base.t === 'bigop' ? n.base.k : n.t === 'bigop' ? n.k : '';
        if (big) sum = big === 'sum' || big === 'prod' ? { at: i, k: big } : null;
        else if (n.t === 'sym' && RELATIONS.has(n.k)) sum = null;
        else if (sum && n.t === 'sym' && ADDITIVE.has(n.k) && i > sum.at + 1) { parts.push(this.literal || this.proba ? `, ${this.say(sum.k === 'sum' ? 'endSum' : 'endProd')},` : ','); sum = null; }
      }
      // −1/3 − (5/3)M: the pause is before the sign, so M goes with 5/3 only
      if (i > 0 && n.t === 'sym' && ADDITIVE.has(n.k) && this.fractionTimes(list, i + 1)) parts.push(',');
      // 20 °C, 68 °F: the C after a degree sign is Celsius, not a letter
      const scale = this.isDegreeMark(prev) ? this.bareLetter(n) : null;
      if (scale === 'C' || scale === 'F') { parts.push(scale === 'C' ? 'Celsius' : 'Fahrenheit'); continue; }
      // 5 \mu\mathrm{m}: the µ prefix and its unit are one word
      if (n.t === 'greek' && n.k === 'mu' && !n.up && endsNumber(prev)) {
        const unit = this.bareLetter(list[i + 1]);
        const said = unit && this.unitWords('µ' + unit, { count: prev.t === 'num' ? prev.v : null });
        if (said) { parts.push(said); i++; continue; }
      }
      let s = this.node(n, local);
      // f(A, B, C): among names all in capitals, the small one is the exception
      if (this.logic && this.writing && !this.plain && !this.shapes && n.t === 'apply' && n.f.t === 'id' && /^[a-z]$/.test(n.f.v)) s = `${this.say('small')} ${s}`;
      // BI, with an i elsewhere: "grand B grand I", not "B grand I" (written b I); EPROM: "en majuscules E P R O M"
      if (capital(n)) {
        let to = i + 1;
        while (list[to - 1].t === 'id' && capital(list[to])) to++;
        const letters = list.slice(i, to).map(capital);
        // EI = 4, CV = 0,4 (probability): an abbreviation, named by nothing else in the formula
        const short = this.proba && !this.inside && i === 0 && list[to] && list[to].t === 'sym' && RELATIONS.has(list[to].k);
        if (to - i > 1 && (short || letters.some((c) => this.caseSet.has(c)))) {
          if (letters.length > 2 && list[to - 1].t === 'id') {
            parts.push(`${this.say('allCaps')} ${letters.join(' ')}${list[to] && ['id', 'script', 'apply'].includes(list[to].t) ? ',' : ''}`);
            i = to - 1;
            continue;
          }
          run = Math.max(run, to);
        }
      }
      if (i < run && capital(n) && !this.caseSet.has(capital(n))) s = `${this.w('capital')} ${s}`;
      if (s) parts.push(s);
    }
    return tidy(parts.join(' '));
  }

  node(n, ctx = {}) {
    switch (n.t) {
      case 'num': return this.bits && (SURE_BITS.test(n.v) || (this.bits === 'all' && /^[01]{3,}$/.test(n.v))) ? sayBits(n.v) : this.L.decimalComma ? n.v.replace('.', ',') : n.v;
      case 'id': return this.letter(n.v);
      case 'greek':                                                                    // 220 Ω is ohms
        if (n.k === 'omega' && n.up && endsNumber(ctx.prev)) return this.unitWords('Ω', { count: ctx.prev.t === 'num' ? ctx.prev.v : null }) || this.greek(n.k, true);
        return this.greek(n.k, n.up);
      case 'word': return n.v;
      case 'text': {
        const unit = endsNumber(ctx.prev) ? this.unitWords(n.v, { count: ctx.prev.t === 'num' ? ctx.prev.v : null }) : null;   // 5\text{ cm}
        return unit || (TYPED_SIGNS.test(n.v) ? this.typedSigns(n.v) : n.v.trim());
      }
      case 'law': {
        const parts = splitTop(n.args.body, ',;').map((p) => this.seq(p)).filter(Boolean);
        let args = parts.length > 2 ? `${parts.slice(0, -1).join(', ')} ${this.w('and')} ${parts[parts.length - 1]}` : parts.join(` ${this.w('and')} `);
        let law = n.letter === 'B' && parts.length === 1 ? 'Bern' : n.letter;            // ℬ(p): one parameter, Bernoulli
        // 𝒰([a ; b]), 𝒰{1, …, n}: uniform on an interval or on a set
        const inner = n.args.body.length === 1 && n.args.body[0].t === 'group' ? n.args.body[0] : n.args;
        if (law === 'U' && inner.open !== '(') { law = 'Uon'; args = this.group(inner).replace(/,\s*$/, ''); }
        if (n.bare) {
          // "la loi $\mathcal{B}(10 ; 0,2)$", "$X$ suit $\mathcal{B}(10 ; 0,2)$": its name, once
          const lead = !ctx.prev ? this.law : ctx.prev.t === 'text' ? lawLead(ctx.prev.v) : '', named = this.tpl('law' + law, { args });
          const params = this.tpl(parts.length > 1 ? 'lawParams' : 'lawParam', { args });
          if (lead === 'verb' || lead === 'is') return `${named},`;
          if (lead === 'loi' && /^la loi /.test(named)) return `${named.slice(7)},`;
          if (lead === 'name' && !this.writing) return `${law === 'Uon' ? named.replace(/^.*?(?= (?:sur|on|over) )/, '').trim() : params},`;
          return `${n.letter} ${params},`;
        }
        if (n.mark && n.by) return `${this.labelled(n.mark, {})} ${this.tpl('law' + law, { args })},`;
        if (n.by) return `${this.say(n.by)} ${this.tpl('law' + law, { args })},`;
        // "avec $X \sim \mathcal{B}(n, p)$": "avec X suivant la loi…"; "Let X follow…"
        const verb = !ctx.inSetHead ? 'follows' : ctx.inSetHead === 'let' && this.L.code === 'en' ? 'letFollow' : 'following';
        return `${this.w(verb)}${n.mark ? this.labelled({ ...n.mark, t: 'labelled', body: [] }, {}) : ''} ${this.tpl('law' + law, { args })},`;
      }
      case 'terms': {
        const args = splitTop(n.args.body, ',;').map((p) => this.seq(p)).join(', ');
        const op = this.tpl('opOf', { op: this.op(n.k) });
        if (!n.letter) return `${op} ${args},`;
        return this.writing ? `${op} ${n.letter === 'M' ? `${this.w('capital')} M` : 'm'} ${this.w('openParen')} ${args} ${this.w('closeParen')},`
          : `${this.tpl(n.k === 'sum' ? 'minterms' : 'maxterms', { args })},`;
      }
      case 'signature':
        return `, ${this.tpl('mapsFromTo', { a: this.seq(n.from), b: this.seq(n.to) })}`;
      case 'punct': return n.v;
      case 'sym': return this.sym(n, ctx);
      case 'bar': return this.w(ctx.inSet ? 'mid' : ctx.inProb || this.proba ? 'given' : 'divides');
      case 'dbar': return this.w('parallel');
      case 'brace': return this.seq(n.body, ctx.upright ? { upright: true } : {});
      case 'frac': return this.frac(n, ctx);
      case 'binom': {
        const [up, low] = [n.n, n.k].map((x) => this.seq(x)), last = this.L.code === 'fr' ? n.n : n.k;
        // "K parmi N plus 1": is the 1 above, or after?
        if ((this.writing || this.shapes) && last.length > 1) return this.say('chooseAll').replace('{n}', () => up).replace('{k}', () => low);
        return this.tpl('binom', { n: up, k: low });
      }
      case 'sqrt': return this.sqrt(n);
      case 'script': return this.script(n, ctx);
      case 'group': return this.group(n, ctx);
      case 'accent': {
        // in Boolean algebra a bar is a negation: Ā → "non A", (A·B)‾ → "non, entre parenthèses A et B"
        if (this.logic && n.k === 'bar') {
          const inner = this.seq(n.body);
          if (this.literal || this.shapes) {
            const one = n.body.length === 1 ? n.body[0] : null, twice = !!one && one.t === 'accent' && one.k === 'bar' && one.body.length > 1;
            if (twice) return this.unit(this.say('barTwice').replace('{x}', () => this.seq(one.body)));
            if (!one) return this.unit(this.say('bar').replace('{x}', () => inner));
          }
          if (this.shapes) return this.L.shapes.barOne.replace(/\{x\}/g, () => inner);
          // (nested bars: where each one ends)
          const nested = (x) => !!x && ((x.t === 'accent' && x.k === 'bar' && x.body.length > 1) || (Array.isArray(x.body) && x.body.some(nested)));
          if (n.body.length > 1 && (this.writing || n.body.some(nested))) return `${this.w('not')} ${this.w('openParen')} ${inner} ${this.w('closeParen')},`;
          return n.body.length > 1 ? `${this.w('not')} ${this.tpl('paren', { x: inner })}` : `${this.w('not')} ${inner}${nested(n.body[0]) ? ',' : ''}`;
        }
        const letters = n.body.length >= 2 && n.body.every((x) => x.t === 'id' && x.v >= 'A' && x.v <= 'Z');
        // \overline{AB} is a segment; \bar{z} is "z bar"
        if (n.k === 'bar' && letters) return this.tpl('segment', { x: this.seq(n.body) });
        const wide = n.body.length > 1, sign = n.body.some((x) => x.t === 'sym'), exact = this.writing || this.shapes;
        // \widehat{ABC} is an angle; \widehat{p} is "p hat"
        if (n.k === 'widehat' && letters) return this.tpl('angleOf', { x: this.seq(n.body) });
        // (over more than one thing: where it ends)
        const all = exact && { hat: wide && 'hatAll', widehat: wide && 'hatAll', tilde: wide && 'tildeAll', vec: sign && 'vecAll' }[n.k];
        if (all) return this.say(all).replace('{x}', () => this.seq(n.body));
        if (n.k === 'widehat') return this.tpl('hat', { x: this.seq(n.body) });
        // \overline{A \cap B}, not A \cap \overline{B}
        if (n.k === 'bar' && wide) return this.say(exact ? 'bar' : 'barAll').replace('{x}', () => this.seq(n.body));
        return this.tpl(n.k, { x: this.seq(n.body) });
      }
      case 'font': return this.font(n, ctx);
      case 'env': return this.env(n);
      case 'interval': {
        const key = { OO: 'intervalOpen', OC: 'intervalLeftOpen', CO: 'intervalRightOpen' }[n.kind];
        return this.tpl(key, { a: this.seq(n.a), b: this.seq(n.b) }) + ',';
      }
      case 'apply': return this.apply(n);
      case 'fnapply': return this.fnapply(n, ctx);
      case 'fn': return this.fnapply({ fn: n, arg: null });
      case 'bigop': return this.bigop(n.k, null, null);
      case 'labelled': return this.labelled(n, ctx);
      default: return '';
    }
  }

  /** "par 5, vers"; "quand n tend vers plus l'infini, tend vers"; "égale, avec déf au-dessus,". */
  labelled(n, ctx) {
    const { over, under, ...bare } = n, cut = this.writing ? '' : ',';
    const limit = under.some((x) => x.t === 'sym' && (x.k === 'to' || x.k === 'towards'));
    const [above, below] = [over, under].map((x) => this.seq(x)).map((x) => (/[\p{L}\p{N}]/u.test(x) ? x : '')), arrow = !this.shapes && /^(?:to|towards|gets)$/.test(n.k);
    const said = (limit && below ? `${cut} ${this.say('when')} ${below}` : '') + (arrow && above ? `${cut} ${this.L.grammar.by} ${above}` : '');
    const main = n.t === 'labelled' ? this.seq(n.body) : arrow && above ? (n.k === 'gets' ? this.say('leftArrow') : this.L.grammar.towards) : this.sym(bare, ctx);
    const rest = [above && !arrow && `${above} ${this.say('over')}`, below && !limit && `${below} ${this.say('under')}`].filter(Boolean);
    return (said && `${said}${cut} `) + main + (rest.length ? `${cut} ${this.say('withIt')} ${rest.join(` ${this.w('and')} `)}${cut}` : '');
  }

  sym(n, ctx) {
    const k = n.k;
    if (n.over) return this.labelled(n, ctx || {});
    if (k === 'assign') return this.say(k);
    if (k === 'towards') return this.writing ? this.say('arrowTo') : this.L.grammar.towards;
    if (k === 'endSet') return `, ${this.say(k)},`;
    if (k === 'givesBit') return this.L.grammar.to;
    if (k === 'up' || k === 'down' || k === 'arrowUp' || k === 'arrowDown') {
      // A ↑ B, A ↓ B: NAND and NOR; to write, the arrow itself
      if (this.writing || this.shapes) return this.w(k === 'up' ? 'rising' : k === 'down' ? 'falling' : k);
      return this.logic && k.startsWith('arrow') ? this.w(k === 'arrowUp' ? 'nand' : 'nor') : this.w(k === 'arrowUp' ? 'up' : k === 'arrowDown' ? 'down' : k);
    }
    if (this.logic && LOGIC_SYMS[k] && !this.below) return (this.shapes && this.L.shapes.w[`logic_${k}`]) || this.sw(LOGIC_SYMS[k]);
    if (k === 'in' && ctx.inSetHead) return this.sw(ctx.inSetHead === 'let' ? 'letIn' : 'inSetHead');
    if (k === 'notin' && ctx.inSetHead) return this.sw('notInSetHead');
    // P(X ≤ 3) is "P de X inférieur ou égal à 3", not "… X est inférieur …"
    if (ctx.later || (ADJ_RELATIONS.has(k) && (ctx.inSetHead || ctx.inProb || ctx.chained))) {
      const adj = this.sw(k).replace(/^(?:est|is) /, '');
      return ctx.inSetHead === 'let' && this.L.code === 'en' ? `be ${adj}` : adj;
    }
    if (k === 'mid') return this.sw(ctx.inSet ? 'mid' : ctx.inProb || this.proba ? 'given' : 'divides');
    // (x₃ : 2 — with a comma only, "X indice 3, 2" would be another index)
    if (k === 'colon') return ctx.inSet ? this.sw('mid') : ctx.prev && /^(?:script|num)$/.test(ctx.prev.t) && ctx.next && ctx.next.t === 'num' ? ':' : ',';
    if (k === 'transposeMark') return this.sw('transpose');
    // (a₁, b₁) × ⋯ × (aₙ, bₙ), ℝ × ℝ: a Cartesian product of sets — "croix", not "fois"
    if (k === 'times' && (this.isSetLike(ctx.prev) || this.isSetLike(ctx.next))) return this.sw('cartesian');
    return this.sw(k);
  }

  font(n, ctx = {}) {
    const b = n.body;
    const wordFont = n.k === 'mathrm' || n.k === 'mathit' || n.k === 'mathsf' || n.k === 'mathtt';
    // ℝ, ℕ … are not "grand R" even when a lower-case r appears elsewhere
    if (['mathbb', 'Bbb', 'mathds'].includes(n.k) && b.length === 1 && b[0].t === 'id') {
      return this.shapes ? this.L.shapes.bb.replace('{l}', b[0].v) : b[0].v;
    }
    // 𝒞 is "C rond" / "script C": "pour tout C appartenant à C" would be meaningless
    if ((n.k === 'mathcal' || n.k === 'mathscr') && b.length === 1 && b[0].t === 'id') return this.tpl('script', { x: b[0].v.toUpperCase() });
    if (n.k === 'mathrm') {
      const afterNumber = endsNumber(ctx.prev);
      const unit = this.unitWords(this.uprightText(b), { force: afterNumber, count: afterNumber && ctx.prev.t === 'num' ? ctx.prev.v : null });
      if (unit) return unit;                                                  // 72 \mathrm{km/h}
    }
    if (wordFont && b.length >= 2 && b.every((x) => x.t === 'id')) {
      const word = b.map((x) => x.v).join('');
      // chemical symbols (Cu, NaCl) are spelled the way chemists read them, as in Cu²⁺ → "C U 2 plus"
      if (n.k === 'mathrm' && /^(?:[A-Z][a-z]?){1,4}$/.test(word) && !/^(?:Re|Im)$/.test(word)) {
        return [...word].map((c) => c.toUpperCase()).join(' ');
      }
      return word;                                                            // \mathrm{pgcd}
    }
    return this.seq(b, wordFont ? { upright: true } : {});
  }

  /** The plain text of upright content (km/h, mol·L^-1), or null if it holds more than a unit could. */
  uprightText(body) {
    let s = '';
    for (const x of body) {
      if (x.t === 'id') s += x.v;
      else if (x.t === 'greek' && ((x.k === 'omega' && x.up) || x.k === 'mu')) s += x.k === 'mu' ? 'µ' : 'Ω';   // kΩ, µm
      else if (x.t === 'sym' && x.k === 'over') s += '/';
      else if (x.t === 'sym' && (x.k === 'cdot' || x.k === 'times')) s += '.';
      else if (x.t === 'script' && x.base && x.base.t === 'id' && !x.sub && x.sup) {
        const e = x.sup.map((y) => (y.t === 'num' ? y.v : y.t === 'sym' && (y.k === 'minus' || y.k === 'neg') ? '-' : '?')).join('');
        if (!/^-?\d+$/.test(e)) return null;
        s += x.base.v + '^' + e;
      } else return null;
    }
    return s;
  }

  /**
   * Spoken form of a unit such as km/h, g/mol, mol.L^-1, m^2, m/s^2 — or null when the text is not
   * a unit. Short ambiguous letters (m, s, g, h, L…) count only after a number (`force`) or
   * inside a compound unit.
   */
  unitWords(text, { force = true, count = null } = {}) {
    if (text == null) return null;
    if (this.memory && String(text).trim() === 'K') return 'K';
    const units = this.L.units || ENGLISH.units;
    const fr = this.L.code === 'fr';
    // "1 kilometer", "1,5 kilomètre" (French keeps the singular below 2), "2 kilometers"
    const digits = fr ? String(count).replace(',', '.') : String(count).replace(/,/g, '');   // 1,000 m in English
    const value = count == null ? NaN : Math.abs(parseFloat(digits));
    const singular = fr ? value < 2 : value === 1;
    // m² after a number: "square meters" / "mètres carrés"; after "per": "second squared" / "seconde carrée"
    const squared = (word, plural, fem, inverse) => (fr
      ? `${word} ${plural ? (fem ? 'carrées' : 'carrés') : (fem ? 'carrée' : 'carré')}`
      : (inverse ? `${word} squared` : `square ${word}`));
    const cubed = (word, plural, inverse) => (fr ? `${word} ${plural ? 'cubes' : 'cube'}` : (inverse ? `${word} cubed` : `cubic ${word}`));
    const s = String(text).trim().replace(/²/g, '^2').replace(/³/g, '^3');
    if (!s || !/^[A-Za-zµ°Ω]+(?:\^-?\d+)?(?:[./][A-Za-zµ°Ω]+(?:\^-?\d+)?)*$/.test(s)) return null;
    const compound = /[./^]/.test(s);
    if (!compound && !force) return null;
    const parts = [];
    let per = false;
    for (const raw of s.split(/(?=[./])/)) {
      let piece = raw;
      if (piece[0] === '/') { per = true; piece = piece.slice(1); }
      else if (piece[0] === '.') piece = piece.slice(1);
      const m = /^([A-Za-zµ°Ω]+)(?:\^(-?\d+))?$/.exec(piece);
      if (!m) return null;
      const name = units[m[1]];
      if (!name) return null;
      const power = m[2] ? Number(m[2]) : 1;
      const inverse = power < 0 || per;
      const one = inverse || singular;
      let word = one ? name[1] : name[0];
      const p = Math.abs(power);
      if (p === 2) word = fr && !inverse && !LENGTH_UNIT.test(m[1]) ? `${word} au carré` : squared(word, !one, !!name[2], inverse);
      else if (p === 3) word = cubed(word, !one, inverse);
      parts.push(inverse ? `${this.w('per')} ${word}` : word);
    }
    return parts.join(' ');
  }

  /** "un demi", "trois quarts", or undefined. */
  namedFraction(n) {
    return isNumOnly(n.n) && isNumOnly(n.d) ? this.L.fractions[n.n[0].v + '/' + n.d[0].v] : undefined;
  }

  frac(n, ctx = {}) {
    // (√707/12) over (53/12): which line is the long one
    const sides = (nodes) => nodes.some((x) => x.t === 'sym' && x.k === 'over');
    if (this.literal && (sides(n.n) || sides(n.d))) return this.say('overUnder').replace('{n}', () => this.seq(n.n)).replace('{d}', () => this.seq(n.d));
    // (5/15)/(9/15) in probability: what stands above the long line, then what stands below
    const tall = (nodes) => sides(nodes) || nodes.some((x) => x.t === 'frac' && (nodes.length > 1 || !this.namedFraction(x)));
    if (this.proba && (tall(n.n) || tall(n.d))) {
      const said = this.say(this.literal ? 'overUnder' : 'topBottom').replace('{n}', () => this.seq(n.n)).replace('{d}', () => this.seq(n.d));
      const next = ctx.next, goesOn = !!next && !(next.t === 'punct' || next.t === 'text' || next.t === 'bar' || (next.t === 'sym' && RELATIONS.has(next.k)));
      return this.literal ? said : goesOn ? `${said}, ${this.w('endFraction')},` : `${said},`;
    }
    return this.unit(this.fraction(n, ctx));
  }

  fraction(n, ctx) {
    const d = this.derivative(n);
    if (d) return d;
    const named = this.namedFraction(n);
    if (named) return named;
    // (F − 32)/(9/5): a fraction alone on one side is named, "sur 9 sur 5" would not say which line is longer
    const ns = this.seq(n.n, n.n.length === 1 ? { nested: true } : {}), ds = this.seq(n.d, n.d.length === 1 ? { nested: true } : {});
    const nSimple = this.isFracSimple(n.n) && !this.opensToTheRight(n.n), dSimple = this.isFracSimple(n.d);
    // 3 over 7; √a / b with a pause, which √(a / b) doesn't have
    const last = n.n[n.n.length - 1];
    // to write it, 4/(3t²) says where it ends: "4 sur 3 T" could be (4/3)t
    const parts = (nodes) => nodes.filter((x) => !isSign(x) && x.t !== 'text' && !(x.t === 'font' && x.k === 'mathrm') && !(this.proba && x.t === 'sym' && x.k === 'factorial'));
    const several = parts(this.proba ? this.restructure(n.d) : n.d).length > 1;          // P(B), k!: one thing
    const long = ctx.nested || ((this.writing || this.proba) && several);
    if (nSimple && dSimple && !long) {
      return this.tpl('frac', { n: this.writing && last.t === 'sqrt' && this.isSimple(last.body) ? `${ns}, ${this.w('endRoot')},` : this.opensRight(last) || (this.proba && this.isCombination(last)) ? ns + ',' : ns, d: ds });
    }
    if (ctx.nested && nSimple && dSimple) {
      const said = this.tpl('fracLong', { n: ns, d: ds }).replace(`${ns}, `, () => `${ns} `);
      return this.writing ? `${said} ${this.w('endFraction')},` : said;
    }
    if (this.writing) return `${this.tpl('fracLong', { n: ns, d: ds })} ${this.w('endFraction')},`;
    // "-b ± √…, all over 2a" — where nothing before could be taken as part of the numerator
    const next = ctx.next, goesOn = !!next && !(next.t === 'punct' || next.t === 'text' || next.t === 'bar' || (next.t === 'sym' && RELATIONS.has(next.k)));
    const multiplied = goesOn && (next.t !== 'sym' || /^(?:times|cdot|div)$/.test(next.k));               // ((a − b)/c) × d: d is not below the line
    const alone = !ctx.prev || ctx.prev.t === 'punct' || ctx.prev.t === 'text' || (ctx.prev.t === 'sym' && RELATIONS.has(ctx.prev.k));
    if (dSimple && alone && !ctx.nested && !ctx.underRoot && !multiplied && !(this.proba && several)) return this.tpl('fracAllOver', { n: ns, d: ds });
    // 1/(b − a) × (x − a), n!/(k!(n − k)!) pᵏ: what follows is not below the line
    if (goesOn && !ctx.nested) return `${this.tpl('fracLong', { n: ns, d: ds })}, ${this.w('endFraction')},`;
    return this.tpl('fracLong', { n: ns, d: ds });                              // the fraction x+1, over x-1
  }

  isFracSimple(nodes) {
    if (!nodes.length || nodes.length > 5) return false;
    for (let i = 0; i < nodes.length; i++) {
      const x = nodes[i];
      if (x.t === 'sym') {
        if (i === 0 && isSign(x)) continue;
        if (NOUN_SYMS.has(x.k)) continue;
        return false;
      }
      // 150 \text{ km} over 2 \text{ h}: a unit after a number keeps the fraction simple
      if (x.t === 'text' && i > 0 && nodes[i - 1].t === 'num' && this.unitWords(x.v)) continue;
      if (x.t === 'punct' || x.t === 'frac' || x.t === 'env' || x.t === 'text' || x.t === 'bigop' || x.t === 'bar') return false;
      if (x.t === 'script' && x.base && x.base.t === 'bigop') return false;
      if (x.t === 'group' && (x.open === '(' || x.open === '[') && !this.isSimpleContent(x.body)) {
        const before = nodes[i - 1];
        const called = before && (before.t === 'fn' || (before.t === 'script' && before.base && before.base.t === 'fn') || this.isCall(before, x));
        if (!called || this.hasLooseOperator(x.body)) return false;
      }
    }
    return true;
  }

  derivative(n) {
    const kind = (x) => {
      if (!x) return null;
      if (x.t === 'id' && x.v === 'd') return { partial: false, order: null };
      if (x.t === 'font' && x.body.length === 1 && x.body[0].t === 'id' && x.body[0].v === 'd') return { partial: false, order: null };
      if (x.t === 'sym' && x.k === 'partial') return { partial: true, order: null };
      if (x.t === 'script' && x.base && !x.sub && !x.primes && x.sup) {
        const b = kind(x.base);
        if (b && !b.order && x.base.t !== 'script') return { partial: b.partial, order: x.sup };
      }
      return null;
    };
    const num = n.n, den = n.d;
    if (!num.length || den.length < 2 || den.length % 2) return null;
    const head = kind(num[0]);
    if (!head) return null;
    const vars = [];
    for (let i = 0; i < den.length; i += 2) {
      const dk = kind(den[i]);
      let v = den[i + 1];
      if (!dk || dk.order || dk.partial !== head.partial || !v) return null;
      if (v.t === 'script' && v.base && v.sup && !v.primes) v = v.sub ? { ...v, sup: null } : v.base;   // dx^2 → x
      if (v.t !== 'id' && v.t !== 'greek' && v.t !== 'script') return null;
      vars.push(this.node(v));
    }
    const fNodes = num.slice(1);
    if (fNodes.length && fNodes[0].t === 'sym') return null;
    const x = vars.join(' ' + this.w('and') + ' ');
    const order = head.order ? this.seq(head.order) : vars.length > 1 ? String(vars.length) : null;
    const p = head.partial ? 'pderiv' : 'deriv';
    const f = this.seq(fNodes);
    if (!order || order === '1') return f ? this.tpl(p, { f, x }) : this.tpl(p + 'Op', { x });
    const ord = this.L.ord(order);
    return f ? this.tpl(p + 'N', { ord, f, x }) : this.tpl(p + 'OpN', { ord, x });
  }

  sqrt(n) {
    const x = this.arg(n.body, { underRoot: this.proba && n.body.length === 1,          // √(f(1 − f)/n): "le tout sur N" would leave N out of the root
      nested: !this.writing && n.body.length === 1 && n.body[0].t === 'frac' });        // √(55/64), not √55/64: "la racine carrée de la fraction 55 sur 64\"
    const pause = this.closing(n.body, 'endRoot');
    if (!n.idx || !n.idx.length || isNum(n.idx, '2')) return this.tpl('sqrt', { x }) + pause;
    if (isNum(n.idx, '3')) return this.tpl('cbrt', { x }) + pause;
    return this.tpl('nroot', { n: this.L.ord(this.seq(n.idx)), x }) + pause;
  }

  script(n, ctx = {}) {
    const base = n.base;
    if (base && base.t === 'bigop') return this.bigop(base.k, n.sub, n.sup);
    if (base && base.t === 'fn') return this.fnapply({ fn: n, arg: null });
    // 127,44\ \text{cm}^2: "centimètres carrés"
    if (base && (base.t === 'text' || (base.t === 'font' && base.k === 'mathrm')) && !(n.sub && n.sub.length) && !n.primes && endsNumber(ctx.prev) && (isNum(n.sup || [], '2') || isNum(n.sup || [], '3'))) {
      const name = base.t === 'text' ? base.v.trim() : this.uprightText(base.body);
      const unit = name === '€' ? this.tpl(isNum(n.sup, '2') ? 'squared' : 'cubed', { b: 'euros' }) : name && !/\^/.test(name) && this.unitWords(`${name}^${n.sup[0].v}`, { count: ctx.prev.t === 'num' ? ctx.prev.v : null });
      if (unit) return unit;
    }
    if (base && (base.t === 'bar' || (base.t === 'group' && base.close === '|' && base.open !== '|'))) {
      const x = base.t === 'group' ? this.seq(base.body) : '';                          // f(x) |_{x=0}
      if (n.sub && n.sup) return this.tpl('evalFromTo', { x, a: this.seq(n.sub), b: this.seq(n.sup) });
      // ℒ*|_ℳ: no "=" under the bar, so it restricts a function to a set
      if (n.sub && !n.sub.some((y) => y.t === 'sym' && y.k === 'equals')) return this.tpl('restrictedTo', { x, a: this.seq(n.sub) });
      if (n.sub) return this.tpl('evalAt', { x, a: this.seq(n.sub) });
    }
    let b = '', mustBracket = false;
    if (base) {
      // (1011)₂, 1011₂, (1F)₁₆: a number written in another base — its digits, then the base
      if (n.sub && isNumOnly(n.sub) && !(n.sup && n.sup.length) && !n.primes) {
        const radix = n.sub[0].v;
        const body = base.t === 'group' && base.open === '(' ? base.body.map((x) => (isBraceComma(x) ? x.body[0] : x)) : base.t === 'num' ? [base] : null;
        const digits = body && body.every((x) => x.t === 'num' || (x.t === 'id' && /^[A-Fa-f]$/.test(x.v)) ||
          (x.t === 'punct' && (x.v === ',' || x.v === '.')))
          ? body.map((x) => x.v).join('') : '';
        if (digits && digitsFitBase(digits, radix)) {
          // base 10 is an ordinary number ("0,625"); others digit by digit, "virgule" / "point" between
          const sep = this.L.code === 'fr' ? 'virgule' : 'point';
          const hexa = (c) => (/[A-F]/.test(c) && !this.plain ? `${this.w('capital')} ${c}` : c);
          const said = radix === '10' ? (this.L.decimalComma ? digits.replace('.', ',') : digits.replace(',', '.'))
            : digits.toUpperCase().split(/[.,]/).map((p) => (this.literal && radix !== '2'
              // 3DCCCCCD: a long run of one digit is counted
              ? (p.match(/(.)\1{3,}|./g) || []).map((c, k) => (c.length === 1 ? hexa(c) : `, ${c[0] === '0' ? `${k ? `${this.say('then')} ` : ''}${this.say('zeros').replace('{n}', c.length)}` : this.say('runOf').replace('{n}', c.length).replace('{x}', hexa(c[0]))},`)).join(' ').replace(/ ,/g, ',').replace(/^, |,$/g, '')
              : p.split('').join(' '))).join(` ${sep} `);
          return `${said} ${this.tpl('inBase', { b: radix })}`;
        }
      }
      // A_n^p, C_5^2, C_{n-1}^{k-1}: what is below, then what is above
      if (this.isCombination(n)) return this.combination(n);
      // (u_n)_{n ∈ ℕ}: the sequence, then where n lives — "U indice N, N appartenant à N"
      if (base.t === 'group' && base.open === '(' && n.sub && n.sub.some((x) => x.t === 'sym' && x.k === 'in') && !(n.sup && n.sup.length)) {
        return `${this.seq(base.body)}, ${this.seq(n.sub, { inSetHead: true })}`;
      }
      // ℝ₊*, ℤ⁻: "R plus étoile", not "R indice plus"
      if (base.t === 'font' && ['mathbb', 'Bbb', 'mathds'].includes(base.k)) {
        const marks = [...(n.sub || []), ...(n.sup || [])];
        if (marks.length && marks.every((x) => x.t === 'sym' && ['plus', 'minus', 'star', 'times', 'ast'].includes(x.k))) {
          return [this.node(base, ctx), ...marks.map((x) => this.w(x.k === 'plus' || x.k === 'minus' ? x.k : 'star'))].join(' ');
        }
      }
      // [F(x)]_a^b: an evaluation between bounds, as in ∫₀¹ x² dx = [x³/3]₀¹
      if (base.t === 'group' && base.open === '[' && base.close === ']' && n.sub && n.sub.length && n.sup && n.sup.length) {
        const x = this.seq(base.body);
        return this.tpl('evalFromTo', { x: this.writing ? this.wrapGroup('[', x).replace(/,$/, '') : base.body.length > 1 ? this.tpl('inBrackets', { x }) : x, a: this.seq(n.sub), b: this.seq(n.sup) });
      }
      // (x + 1)², (a/b)², (xʸ)², (sin x)²: the brackets matter; (x)² doesn't need them
      const spread = (x) => !!x && ((x.t === 'frac' && (this.writing || !this.namedFraction(x))) || (x.t === 'script' && !!x.sup && x.sup.length > 0) || x.t === 'sqrt' || x.t === 'apply' || x.t === 'fnapply');
      mustBracket = base.t === 'group' && (base.open === '(' || base.open === '[') && (base.body.length > 1 || spread(base.body[0])) && (n.sup || n.primes);
      b = mustBracket ? this.group(base, { force: true }) : this.node(base, ctx);
      // {0, 1}*, {a, b}²: where the set ends
      if (isSet(base) && n.sup && n.sup.length && !(n.sup.length === 1 && (n.sup[0].k === 'complement' || n.sup[0].v === 'c'))) b = `${b.replace(/[,\s]+$/, '')}, ${this.say('endSet')},`;
      // Cu²⁺, SO₄²⁻: in upright (chemical) text a sign after the number is a charge, not a power
      const charge = n.sup && n.sup.length === 2 && n.sup[0].t === 'num' && n.sup[1].t === 'sym' && (n.sup[1].k === 'plus' || n.sup[1].k === 'minus');
      if (charge && (ctx.upright || base.t === 'font' || base.t === 'text')) {
        let head = b;
        if (n.sub && n.sub.length) head = `${head} ${this.seq(n.sub)}`;
        return `${head} ${n.sup[0].v} ${this.w(n.sup[1].k === 'plus' ? 'plus' : 'minus')}`;
      }
    }
    if (n.primes) b = `${b} ${this.w(['prime', 'dprime', 'tprime'][Math.min(n.primes, 3) - 1])}`;
    if (n.sub && n.sub.length) {
      this.below = (this.below || 0) + 1;                                               // Q_{n+1}: a sum, in logic too
      const ranked = this.literal && n.sub.length === 1 ? this.orderInBrackets(n.sub) : null;              // x_{(5)}
      const s = ranked ? this.say('inParens').replace('{x}', () => this.arg(ranked)) : this.indexWord(n.sub) || `${this.smallIndex(base, n.sub)}${this.arg(n.sub, { inExp: true })}`;
      this.below--;
      const upright = ctx.upright || (base && (base.t === 'text' || base.t === 'word' || base.t === 'font'));
      // H₂O: "H 2 O"; prod₀, a word: "prod indice 0"
      const title = !base ? '' : base.t === 'text' || base.t === 'word' ? base.v.trim() : base.t === 'font' ? this.uprightText(base.body) : '';
      const isWord = /^\p{L}{2,}$/u.test(title || '') && !/^(?:[A-Z][a-z]?)+$/.test(title);
      if (upright && !isWord && isNumOnly(n.sub)) b = `${b} ${s}`;
      else b = this.tpl('sub', { b, s }) + (ranked && this.isSimple(ranked) ? '' : this.closing(n.sub, 'endIndex'));
    }
    if (n.sup && n.sup.length) b = this.sup(b, n.sup, base, mustBracket && !(n.sub && n.sub.length) ? { ...ctx, whole: true } : ctx);
    return b.trim();
  }

  /** M_e, S_a written down: under a capital, a small letter is announced (not i, j, k, m, n, t: nobody writes a capital there). */
  smallIndex(base, sub) {
    const capital = base && base.t === 'id' && /^[A-Z]$/.test(base.v), one = sub.length === 1 && sub[0].t === 'id' ? sub[0].v : '';
    return this.writing && !this.plain && capital && /^[a-hl-su-z]$/.test(one) && !/[mn]/.test(one) ? `${this.say('small')} ` : '';
  }

  /** n, 3, 3 − k, n + p − 1: what can stand in a number of combinations. */
  isCount(nodes) {
    return nodes.length > 0 && nodes.length % 2 === 1 && nodes.every((x, i) => (i % 2
      ? x.t === 'sym' && (x.k === 'plus' || x.k === 'minus')
      : x.t === 'id' || x.t === 'num' || (x.t === 'script' && !x.sup && !x.primes && x.base && x.base.t === 'id')));
  }

  /** Z_{\max}, x_{min}: the index is a word, "Z indice max" — not "le maximum", not "M A X". */
  indexWord(sub) {
    const one = sub.length === 1 ? sub[0] : null;
    if (one && one.t === 'fn' && /^(?:max|min|sup|inf)$/.test(one.k)) return one.k;
    const run = sub.length > 1 && sub.every((x) => x.t === 'id') ? sub.map((x) => x.v).join('') : '';
    // (in an answer of capitals no small letter is a name: R_{out})
    return INDEX_WORDS.has(run) || (this.plain && /^[a-z]{2,}$/.test(run)) ? run : '';
  }

  /** A_n^p, C_n^p: what is below and what is above ("C 8 3" says neither). */
  combination(n) {
    return this.tpl('belowAbove', { b: this.node(n.base), s: this.seq(n.sub), e: this.seq(n.sup) });
  }

  sup(b, sup, base, ctx = {}) {
    const one = sup.length === 1 ? sup[0] : null;
    // f⁽ⁿ⁾: the n-th derivative; x⁽ⁱ⁾: a number above, in brackets
    const order = this.orderInBrackets(sup);
    const named = order && base ? this.funcBase(base) : null;
    if (named) {
      const k = this.arg(order);
      if (!DERIVED_LETTERS.has(named.letter)) return this.tpl('supInBrackets', { b, k });
      return this.tpl(this.writing ? 'nthDerivWritten' : 'nthDeriv', { f: b, k });
    }
    if (order && base && base.t !== 'num' && !(base.t === 'id' && base.v === 'e') && (order.length === 1 || base.t === 'greek' || base.t === 'accent')) return this.tpl('supInBrackets', { b, k: this.arg(order) });
    // Aᶜ, 𝒞ᶜ, (A ∪ B)ᶜ: the complement of a set
    const setBase = !!base && ((base.t === 'id' && /^[A-Z]$/.test(base.v)) || this.isScriptLetter(base) || base.t === 'group');
    if (one && setBase && ((one.t === 'id' && one.v === 'c') || (one.t === 'sym' && one.k === 'complement'))) {
      return this.tpl('complementOf', { x: b });
    }
    if (one && one.t === 'sym') {
      if (one.k === 'circ' || one.k === 'degrees') return `${b} ${this.w('degrees')}`;
      if (one.k === 'transposeMark') return `${b} ${this.w('transpose')}`;
      if (one.k === 'star' || one.k === 'times') return `${b} ${this.w('star')}`;
      // Q₀⁺ (next state), f⁺: to write it, the sign is above; not Na⁺ nor 0⁺
      if (this.writing && !this.words && (one.k === 'plus' || one.k === 'minus') && !ctx.upright && base && ['id', 'script', 'group', 'greek'].includes(base.t)) return `${b} ${this.say(one.k === 'plus' ? 'supPlus' : 'supMinus')}`;
      if (one.k === 'plus') return `${b} ${this.words ? this.L.grammar.plus : this.w('plus')}`;
      if (one.k === 'minus') return `${b} ${this.w('minus')}`;
      if (one.k === 'dagger') return `${b} ${this.w('dagger')}`;
      if (one.k === 'perp') return `${b} ${this.w('perpSup')}`;
      if (one.k === 'prime') return `${b} ${this.w('prime')}`;
    }
    // inside an exponent, e^{x²} is "e puissance x carré": "x au carré" there would sound like (e^x)²
    // (k − 1)²: "entre parenthèses K moins 1, le tout au carré" — "K moins 1, au carré" could be k − 1²
    const whole = !!ctx.whole && !this.writing && !/(?:fermez l[ae] \S+|close \S+(?: \S+)?),$/.test(b);
    if (whole) b = `${b.replace(/[,\s]+$/, '')}, ${this.say('allOf')}`;
    if (isNum(sup, '2')) return this.tpl(ctx.inExp && !whole ? 'squaredInExp' : 'squared', { b }) + (whole ? ',' : '');
    if (isNum(sup, '3')) return this.tpl(ctx.inExp && !whole ? 'cubedInExp' : 'cubed', { b }) + (whole ? ',' : '');
    const baseIsNumber = !!base && base.t === 'num';
    const letter = base ? this.funcBase(base) : null;
    const upper = letter && letter.letter.length === 1 && letter.letter >= 'A' && letter.letter <= 'Z';
    const isT = one && ((one.t === 'id' && one.v === 'T') || (one.t === 'font' && one.body.length === 1 && one.body[0].t === 'id' && one.body[0].v === 'T'));
    if (isT && !baseIsNumber) return `${b} ${this.w('transpose')}`;
    if (isNegOne(sup) && letter && (upper || FUNC_LETTERS.has(letter.letter))) {
      // f⁻¹ is a reciprocal function ("F réciproque"); A⁻¹ is an inverse matrix ("A inverse")
      return /^[a-z]$/.test(letter.letter) ? this.tpl('letterInverse', { f: b }) : `${b} ${this.w('inverse')}`;
    }
    const e = this.arg(sup, { inExp: true });
    // e^{-t/8}, not e^{-t} over 8: said where it ends, even when nobody writes
    const divided = !this.writing && sup.some((x) => (x.t === 'frac' && !this.namedFraction(x)) || (x.t === 'sym' && x.k === 'over'));
    return this.tpl('power', { b, e }) + (divided ? `, ${this.w('endExponent')},` : this.closing(sup, 'endExponent'));
  }

  /** ({0, 1}, a): where the set ends, when something else than a set comes after its comma. */
  endSets(body) {
    return body.flatMap((x, i) => (isSet(x) && body[i + 1] && body[i + 1].t === 'punct' && body[i + 2] && !isSet(body[i + 2]) ? [x, { t: 'sym', k: 'endSet' }] : [x]));
  }

  group(n, ctx = {}) {
    const { open, close, body } = n;
    const inner = (extra = {}) => this.arg(this.endSets(body), { ...(ctx.inProb ? { inProb: true } : {}), ...extra });
    if (open === '|') {
      if (close !== '|') return inner();
      if (body.length === 1 && body[0].t === 'env') return this.tpl('det', { x: this.env(body[0]) });
      // |z|, |z₁|, |z̄|: for a complex number it is the modulus
      const core = body.length === 1 ? (body[0].t === 'script' || body[0].t === 'accent' ? (body[0].base || body[0].body[0]) : body[0]) : null;
      if (core && core.t === 'id' && (core.v === 'z' || core.v === 'w')) return this.tpl('modulus', { x: inner() });
      if (this.isCardinal(body)) return this.tpl('of', { f: this.say('cardinal'), x: inner() }) + (body.length > 1 ? ',' : '');
      return this.tpl('abs', { x: inner() }) + this.closing(body, 'endAbs');
    }
    if (open === '⟦') {
      const ends = splitTop(body, ',;');
      if (ends.length === 2) return this.tpl('integerRange', { a: this.seq(ends[0]), b: this.seq(ends[1]) }) + ',';
      return inner();
    }
    if (open === '‖') return this.tpl('norm', { x: inner() }) + this.closing(body, 'endNorm');
    // ⟨u, v⟩, ⟨u | v⟩: the inner product; ⟨x⟩ alone: between angle brackets
    if (open === '⟨' && close === '⟩') {
      const bar = body.findIndex((x) => x.t === 'bar' || (x.t === 'sym' && x.k === 'mid'));
      const ends = bar > 0 ? [body.slice(0, bar), body.slice(bar + 1)] : splitTop(body, ',;');
      if (ends.length === 2 && ends.every((p) => p.length)) {
        return this.tpl(this.writing ? 'innerProductWritten' : 'innerProduct', { a: this.arg(ends[0]), b: this.arg(ends[1]) }) +
          (this.isSimple(ends[1]) ? '' : ',');
      }
      return this.tpl('inAngles', { x: inner() }) + ',';
    }
    if (open === '{') {
      if (close !== '}') {                                                              // \left\{ … \right.  → a system
        if (body.length === 1 && body[0].t === 'env') return this.env({ ...body[0], name: 'cases' });
        return inner();
      }
      // set-builder notation: { x ∈ ℝ | x > 0 }
      const sep = body.findIndex((x) => (x.t === 'sym' && (x.k === 'mid' || x.k === 'colon')) || x.t === 'bar');
      if (sep > 0 && sep < body.length - 1) {
        return this.tpl('setBuilder', {
          x: this.seq(body.slice(0, sep), { inSetHead: true }),
          cond: this.seq(body.slice(sep + 1), { inSet: true }),
        });
      }
      // {X = 1} ∩ {Y = 2}: events written between braces, no sets of numbers
      if (this.proba && body.some((x) => x.t === 'sym' && RELATIONS.has(x.k)) && !body.some((x) => x.t === 'punct')) return this.wrapGroup('{', inner({ inProb: true }), 'inBraces') + ',';
      // {{A, B}, {C}}: the outer braces are said, or its last set would seem to be the whole
      if (splitTop(body, ',;').some((p) => p.length === 1 && isSet(p[0]))) return this.unit(`${this.w('openBrace')} ${inner({ inSet: true })} ${this.w('closeBrace')},`);
      const rules = this.grammar ? splitTop(body, ',') : [];
      if (rules.length > 1 && rules.every((p) => p.some((x) => (x.t === 'sym' && x.k === 'to') || (x.t === 'text' && x.v.trim().startsWith(this.L.grammar.to))))) {
        return this.tpl('set', { x: rules.map((p) => this.seq(p, { inSet: true })).join('; ') }) + ',';
      }
      return this.tpl('set', { x: inner({ inSet: true }) }) + ',';
    }
    if (open === '⌊') return this.tpl('floor', { x: inner() }) + (this.closing(body, 'endFloor') || ',');
    if (open === '⌈') return this.tpl('ceil', { x: inner() }) + (this.closing(body, 'endFloor') || ',');
    if (open !== '(' && open !== '[') return inner();
    if (!body.length) return open === '(' && close === ')' ? this.say('emptyCall') : `${this.w('openBracket')} ${this.w('closeBracket')}`;
    // (AB) ∥ (CD): two lines; [AB]: a segment; [AB): a half-line
    if (this.isTwoPoints(body) && !ctx.upright && !ctx.force && !this.logic) {
      const nearLine = (x) => !!x && x.t === 'sym' && /^(?:n\.)?(?:parallel|perp)$/.test(x.k);
      const line = open === '(' && close === ')' && (nearLine(ctx.prev) || nearLine(ctx.next));
      const segment = open === '[' && close === ']';
      if (open === '[' && close === ')') {
        return this.writing ? `${this.w('openBracket')} ${inner()} ${this.w('closeParen')},` : this.tpl('halfLine', { x: inner() });
      }
      if (this.writing && (line || segment || (!ctx.prev && !ctx.next))) return this.wrapGroup(open, inner());
      if (line || segment) return this.tpl(line ? 'line' : 'segment', { x: inner() });
    }
    // $(u_n)$ alone: the sequence
    const only = this.proba && open === '(' && close === ')' && !ctx.prev && !ctx.next && body.length === 1 && body[0].t === 'script' ? body[0] : null;
    if (only && only.base && only.base.t === 'id' && /^[a-z]$/.test(only.base.v) && only.sub && only.sub.length === 1 && /^[nk]$/.test(this.bareLetter(only.sub[0]) || '') && !(only.sup && only.sup.length)) {
      return this.writing ? this.wrapGroup(open, inner()) : `${this.say('sequence')} ${inner()}`;
    }
    // [H₃O⁺]: a concentration
    if (open === '[' && close === ']' && body.length === 1 && this.isSpecies(body[0])) return this.tpl('concentration', { x: inner() });
    // (1/2)^n: a named fraction needs no spoken brackets ("un demi puissance n")
    if (!(ctx.force && this.writing) && body.length === 1 && body[0].t === 'frac' && isNumOnly(body[0].n) && isNumOnly(body[0].d) &&
        this.L.fractions[body[0].n[0].v + '/' + body[0].d[0].v]) return inner();

    const parts = splitTop(body, ',;');
    const mixed = (open === '[') !== (close === ']');
    // next to ∈, ∪, ⊆ … or to a × (a product of intervals, an open box): (a, b) is an interval
    const near = (x) => !!x && x.t === 'sym' && (INTERVAL_NEIGHBOURS.has(x.k) || x.k === 'times');
    const closedPair = open === '[' && close === ']';
    // (what belongs to a set is a couple: (i, j) ∈ A)
    const belongs = open === '(' && close === ')' && !!ctx.next && ctx.next.t === 'sym' && /^(?:not)?in$/.test(ctx.next.k);
    if (!ctx.force && !belongs && parts.length === 2 && parts[0].length && parts[1].length && (mixed || closedPair || near(ctx.prev) || near(ctx.next))) {
      const key = open === '[' ? (close === ']' ? 'intervalClosed' : 'intervalRightOpen') : (close === ']' ? 'intervalLeftOpen' : 'intervalOpen');
      return this.unit(this.tpl(key, { a: this.seq(parts[0]), b: this.seq(parts[1]) }) + ',');
    }
    if (body.length === 1 && body[0].t === 'env') return inner();                       // brackets around a matrix
    if (!ctx.force && this.isSimpleContent(body)) {
      // (O ; i⃗, j⃗) is a frame of reference, read as its list: "O, vecteur i, vecteur j"
      if (parts.length >= 2 && parts.some((p) => p.length === 1 && this.isVector(p[0]))) return inner();
      if (parts.length >= 2) {                                                          // (1, 2) is a pair
        const listed = parts.length > 3 || parts.some((x) => x.length === 1 && x[0].t === 'sym' && x[0].k === 'dots');
        return this.unit(this.tpl(listed ? 'tuple' : parts.length === 2 ? 'pair' : 'triple', { x: inner() }));
      }
      // 2 × (-5): someone who writes puts the brackets too
      return this.writing && isSign(body[0]) ? this.wrapGroup(open, inner()) : inner();
    }
    return this.wrapGroup(open, inner());                                              // the quantity x + 1,
  }

  // the argument of f(…) or \sin(…): brackets are only spoken when leaving them out would mislead
  groupArg(g, prob) {
    const ctx = prob ? { inProb: true } : {};
    if (g.t === 'script') return this.script(g, ctx);
    if (g.t !== 'group') return this.node(g, ctx);
    if (g.open !== '(') return this.group(g, ctx);
    const inner = this.arg(this.endSets(g.body), ctx);
    // P(X > 2): an event, read plainly — "P of X greater than 2"
    const last = g.body[g.body.length - 1];
    if (this.writing && !this.hasLooseOperator(g.body) && last && last.t === 'script' && last.sup && last.sup.length) return this.wrapGroup('(', inner);   // E(X²), not E(X)²
    // Φ(a/5), not Φ(a)/5
    if (this.literal && !prob && g.body.some((x) => (x.t === 'sym' && x.k === 'over') || (x.t === 'frac' && !this.namedFraction(x)))) return this.wrapGroup('(', inner);
    // ε-fermeture(δ({0}, a) ∪ {1}): not a union with the closure
    const joined = this.grammar && g.body.some((x, i) => i > 0 && x.t === 'sym' && /^(?:cup|cap|setminus)$/.test(x.k));
    if ((!this.hasLooseOperator(g.body) && !joined) || prob) return inner;
    // F(i-1, c - p_i) + v_i: where the last argument ends
    if (!this.writing && (joined || this.severalArgs(g))) return `${this.say('ofParen')} ${inner}, ${this.w('closeParen')},`;
    return this.wrapGroup('(', inner, 'argParen');
  }

  apply(n) {
    if (n.sup) {
      const x = this.apply({ ...n, sup: null }).replace(/[,\s]+$/, '');
      // E(X)² to write it: "le carré de E de X" (the square of an expression is said after its bracket)
      if (this.literal && (isNum(n.sup, '2') || isNum(n.sup, '3'))) return this.unit(this.say(isNum(n.sup, '2') ? 'squareOf' : 'cubeOf').replace('{x}', () => x));
      // "E de X au carré, moins E de X, le tout au carré": the whole of what? In probability its brackets are said
      return this.proba ? this.sup(this.wrapGroup('(', x), n.sup, null, { whole: true }) : this.sup(this.tpl('wholeCall', { x }), n.sup, null);
    }
    const info = this.funcBase(n.f);
    const f = n.f;
    // newtemp(), main(), f(): nothing between the brackets, and they are written
    if (isEmptyCall(n.arg)) return this.unit(`${this.node(f)} ${this.say('emptyCall')}`);
    // a^*(b + c) in a language: a word after another, not a call
    if (this.words && f.t === 'script' && f.sup && f.sup.length === 1 && f.sup[0].t === 'sym' && /^(?:ast|star|times|plus)$/.test(f.sup[0].k)) return `${this.node(f)}, ${this.node(n.arg)}`;
    // A(1, 2) is a point with coordinates, f(1, 2) is a function call
    const listed = splitTop(n.arg.body, ',;'), numbers = (p) => p.length > 0 && p.every((x) => x.t === 'num' || isSign(x) || x.t === 'frac');
    if (!this.network && info && !info.primes && !info.inverse && !info.marked && !this.isScriptLetter(f) && /^[A-Z]$/.test(info.letter) &&
        // (E, F, G are points too when their numbers are apart by a semicolon)
        (!FUNC_LETTERS.has(info.letter) || (!this.proba && listed.every(numbers) && n.arg.body.some((x) => x.t === 'punct' && x.v === ';'))) && listed.length >= 2 &&
        // (only numbers and small letters are coordinates: the cut C(S, \overline{S}) and the value V(i, c) are calls)
        !listed.some((p) => p.some((x) => x.t === 'accent' || isSet(x) || (x.t === 'id' && /[A-Zcijkmnw]/.test(x.v)))) && !this.severalArgs(n.arg)) {
      return this.unit(this.tpl('point', { p: this.node(n.f), x: this.seq(n.arg.body) }));
    }
    // 𝒫(E): the set of all subsets of E
    if (f.t === 'font' && this.isScriptLetter(f) && f.body.length === 1 && f.body[0].v === 'P') {
      return this.tpl('powerSet', { x: this.groupArg(n.arg) });
    }
    // P_A(B): the probability of B given A — "P de B sachant A"
    const small = (x) => x.t === 'num' || x.t === 'punct' || (x.t === 'id' && /[a-z]/.test(x.v)) || (x.t === 'script' && !!x.base && small(x.base));   // P_X(k): the law of X
    if (f.t === 'script' && f.sub && f.sub.length && !(f.sup && f.sup.length) && !f.primes && this.bareLetter(f.base) === 'P'
        && !(f.sub.length === 1 && /^[XYZ]$/.test(this.bareLetter(f.sub[0]) || '')) && !n.arg.body.every(small)) {
      return `${this.tpl('of', { f: this.node(f.base), x: this.groupArg(n.arg, true) })} ${this.w('given')} ${this.seq(f.sub, { inProb: true })},`;
    }
    // \mathrm{Re}(z), \operatorname{Im}(z): "la partie réelle de Z"
    const fname = f.t === 'font' && f.body.every((x) => x.t === 'id') ? f.body.map((x) => x.v).join('') : f.t === 'text' ? f.v.trim() : '';
    if (fname === 'Re' || fname === 'Im') return `${this.w(fname === 'Re' ? 're' : 'im')} ${this.groupArg(n.arg)}`;
    const prob = !!info && (info.letter === 'P' || info.letter === 'E');
    // PGCD(84, 36): "le PGCD de 84 et 36"
    const parts = splitTop(n.arg.body, ',;');
    if (parts.length >= 2 && parts.every((p) => p.length && this.isSimple(p) && !p.some((x) => x.t === 'sym' && x.k === 'dots')) && !(info && info.letter === 'P') && !this.words
        && (this.isNamedFunction(f) || !this.writing)) {
      const each = parts.map((p) => this.seq(p));
      // f(0, c) = 0: "F de 0 et C, égale 0" — "F de 0, C égale 0" would be f(0) and c = 0
      return this.unit(`${this.tpl('of', { f: this.node(f), x: `${each.slice(0, -1).join(', ')} ${this.w('and')} ${each[each.length - 1]}` })},`);
    }
    // E(X²): "E de X carré", as it is said in class; "E de X au carré" could be E(X)²
    const lone = this.proba && !this.writing && info && /^[EV]$/.test(info.letter) && n.arg.t === 'group' && n.arg.body.length === 1 && n.arg.body[0];
    // E(X + Y), not E(X) + Y
    const summed = this.proba && ((info && /^[EV]$/.test(info.letter)) || this.isNamedFunction(f)) && n.arg.t === 'group' && n.arg.body.some((x, i) => i > 0 && x.t === 'sym' && ADDITIVE.has(x.k));
    const x = summed ? this.wrapGroup('(', this.arg(n.arg.body)) : lone && lone.t === 'script' && isNum(lone.sup || [], '2') && !this.spokenParens(lone) ? this.script(lone, { inExp: true }) : this.groupArg(prob && info.letter === 'P' ? this.slashGiven(n.arg) : n.arg, prob);
    const name = f.t === 'id' && this.isGrowth(f, n.arg) ? this.w(f.v === 'O' ? 'bigO' : 'littleO') : this.node(f);
    return this.unit(this.tpl('of', { f: name, x }) + (this.isSimpleContent(n.arg.body) ? '' : ','));
  }

  fnapply(n, ctx = {}) {
    let fnNode = n.fn, sub = null, sup = null;
    if (fnNode.t === 'script') { sub = fnNode.sub; sup = fnNode.sup; fnNode = fnNode.base; }
    const k = fnNode.k;
    const name = fnNode.word || this.fnName(k);
    let phrase, endsWithOf = false;
    if (k === 'lim' && sub && sub.findIndex((x) => x.t === 'sym' && x.k === 'to') > 0) {
      const at = sub.findIndex((x) => x.t === 'sym' && x.k === 'to');
      phrase = this.tpl('lim', { v: this.seq(sub.slice(0, at)), a: this.seq(sub.slice(at + 1)) });
      endsWithOf = true;
    } else if (LIMOPS.has(k) && sub && sub.length) {
      phrase = this.tpl('opOver', { op: name, a: severalOf(this.seq(sub, { inSetHead: true })) });
      endsWithOf = true;
    } else {
      phrase = name;
      if (sub && sub.length) phrase = k === 'log' ? this.tpl('logBase', { b: this.seq(sub) }) : this.tpl('sub', { b: phrase, s: this.seq(sub) });
      if (sup && sup.length) {
        if (isNegOne(sup)) phrase = this.tpl('fnInverse', { f: phrase });
        else if (isNum(sup, '2')) phrase = this.tpl('fnSquared', { f: phrase });
        else phrase = this.tpl('fnPower', { f: phrase, e: this.seq(sup) });
      }
    }
    if (!n.arg) return phrase;
    const single = n.arg.length === 1 ? n.arg[0] : null;
    if (isEmptyCall(single)) return `${phrase} ${this.say('emptyCall')}`;
    // gcd(84, 36): "le PGCD de 84 et 36"
    if ((k === 'gcd' || k === 'lcm') && single && single.t === 'group') {
      const parts = splitTop(single.body, ',;');
      if (parts.length === 2 && parts.every((p) => p.length && this.isSimple(p))) {
        return this.tpl('of', { f: phrase, x: parts.map((p) => this.seq(p)).join(` ${this.w('and')} `) });
      }
    }
    const operated = !!ctx.next && ctx.next.t === 'sym' && (ADDITIVE.has(ctx.next.k) || ctx.next.k === 'times' || ctx.next.k === 'cdot');
    // min(5, 20): "le minimum entre 5 et 20"
    if ((k === 'min' || k === 'max' || k === 'inf' || k === 'sup') && !endsWithOf && single && single.t === 'group' && single.open !== '[') {
      const parts = splitTop(single.body, ',;');
      // min(a, min_i(b + c)): where it ends
      if (this.literal && !sub && parts.length > 1 && parts.every((p) => p.length) && !parts.every((p) => this.isSimple(p))) {
        const said = parts.map((p) => this.arg(p).replace(/,$/, ''));
        const x = `${said.slice(0, -1).join(', ')}, ${this.w('and')} ${said[said.length - 1]}, ${this.say('endMin').replace('{f}', name.replace(/^(?:le |la |the )/, ''))},`;
        return this.L.code === 'fr' ? `${phrase} entre ${x}` : this.tpl('of', { f: phrase, x });
      }
      if (parts.length > 1 && parts.every((p) => p.length) && !(this.writing && (operated || !parts.every((p) => this.isSimple(p))))) {
        const said = parts.map((p) => this.arg(p));
        const x = `${said.slice(0, -1).join(', ')} ${this.w('and')} ${said[said.length - 1]},`;
        return this.L.code === 'fr' ? `${phrase} entre ${x}` : this.tpl('of', { f: phrase, x });
      }
    }
    // min_j(t_j) − t_i: where the minimum ends
    if (this.writing && operated && LIMOPS.has(k) && single && single.t === 'group' && single.open === '(') return `${endsWithOf ? phrase : this.tpl('of', { f: phrase, x: '' }).trim()} ${this.wrapGroup('(', this.arg(single.body))}`;
    const isGroup = single && (single.t === 'group' || (single.t === 'script' && single.base && single.base.t === 'group'));
    const x = isGroup ? this.groupArg(single, k === 'Pr') : this.arg(n.arg);
    const pause = n.arg.length > 1 || (isGroup && single.t === 'group' && !this.isSimpleContent(single.body)) ||
      (single && single.t === 'frac') ? ',' : '';
    if (endsWithOf) return `${phrase} ${x}${pause}`;
    return this.tpl('of', { f: phrase, x }) + pause;
  }

  bigop(k, sub, sup) {
    const op = this.op(k);
    if (sub && sub.length && sup && sup.length) {
      // French: "la somme pour k allant de 0 à n de"
      const v = sub[0];
      if (this.L.t.opVarFromTo && sub.length > 2 && (v.t === 'id' || v.t === 'greek') && sub[1].t === 'sym' && sub[1].k === 'equals') {
        return this.tpl('opVarFromTo', { op, v: this.node(v), a: this.seq(sub.slice(2)), b: this.seq(sup) });
      }
      return this.tpl('opFromTo', { op, a: this.seq(sub), b: this.seq(sup) });
    }
    // Σ_{i ∈ ℕ}, ⋃_{k ≥ 1}: the index ranges over the set — "i appartenant à N", "i in N"
    if (sub && sub.length) return this.tpl('opOver', { op, a: severalOf(this.seq(sub, { inSetHead: true })) });
    return this.tpl('opOf', { op });
  }

  env(n) {
    const rows = n.rows, name = n.name;
    const R = rows.length;
    const C = rows.reduce((m, r) => Math.max(m, r.length), 0);
    const cell = (c) => this.seq(c || []);
    if (name === 'cases' || name === 'dcases' || name === 'rcases') {
      if (C <= 1) return `${this.tpl('system')}: ${rows.map((r) => cell(r[0])).join('; ')}.`;
      return `${this.tpl('cases')}: ${rows.map((r) => r.map(cell).filter(Boolean).join(', ')).join('; ')}.`;
    }
    if (name === 'array' || name === 'tabular') {
      // usually a table of variations or of values, not a matrix
      return `${this.tpl('table')}. ` + rows.map((r) => {
        const cells = r.map(cell);
        return cells.length > 1 ? `${cells[0]}: ${cells.slice(1).filter(Boolean).join(', ')}` : cells[0];
      }).filter(Boolean).join('. ') + '.';
    }
    if (/matrix$/.test(name)) {
      let s;
      if (R === 1 && C === 1) s = cell(rows[0][0]);
      else if (C === 1) s = `${this.tpl('colvec')} ${rows.map((r) => cell(r[0])).join(', ')}`;
      else if (R === 1) s = `${this.tpl('rowvec')} ${rows[0].map(cell).join(', ')}`;
      else {
        s = `${this.tpl('matrix', { r: R, c: C })}. ` +
          rows.map((r, i) => `${this.tpl('rowLabel', { i: i + 1 })}: ${r.map(cell).join(', ')}`).join('. ') + '.';
      }
      return name === 'vmatrix' ? this.tpl('det', { x: s }) : s;
    }
    // align, aligned, gather, split, equation…: one statement per row, alignment marks are not spoken
    return rows.map((r) => r.map(cell).filter(Boolean).join(' ')).filter(Boolean).join('; ');
  }
}

/* ─────────────────────────────── public: LaTeX ─────────────────────────────── */

// French interval notation: ]a ; b[ (open), ]a ; b] and [a ; b[ (half-open). A plain scanner,
// not a regular expression: each bracket looks ahead at most INTERVAL_MAX characters, so the
// cost stays linear whatever the input (a regex here backtracked for minutes on long spaces).
// A ";" separator wins over ",", so the decimal comma of ]0,5 ; 2[ stays inside its endpoint.
const INTERVAL_MAX = 120;

function matchInterval(src, from, open) {
  let depth = 0, paren = 0, semi = -1, lastComma = -1;
  const limit = Math.min(src.length, from + INTERVAL_MAX);
  for (let j = from; j < limit; j++) {
    const c = src[j];
    if (c === '{') { depth++; continue; }
    if (c === '}') { if (depth === 0) return null; depth--; continue; }
    if (depth > 0) continue;
    if (c === '$' || c === '&') return null;
    // [a, b) is the English half-open interval, and "=" never sits inside an endpoint: in
    // [-∞, b) = ⋃ [-∞, b - 1/k] the first "[" must not reach the second one
    if (c === '(') { paren++; continue; }
    if (c === ')') { if (paren === 0) return null; paren--; continue; }
    if (c === '=') return null;
    if (c === ';') { if (semi < 0) semi = j; continue; }
    if (c === ',') { lastComma = j; continue; }
    let closeChar = null, closeLen = 0;
    if (c === '[' || c === ']') { closeChar = c; closeLen = 1; }
    else if (c === '\\' && (src.startsWith('\\right[', j) || src.startsWith('\\right]', j))) { closeChar = src[j + 6]; closeLen = 7; }
    if (!closeChar) continue;
    const sep = semi >= 0 ? semi : lastComma;
    // [10 - 20[: a class typed with a dash
    const dashed = sep < 0 && /^\s*(\d+(?:[.,]\d+)?)\s*(?:--?|–)\s*(\d+(?:[.,]\d+)?)\s*$/.exec(src.slice(from, j));
    if (dashed && (open === ']' || closeChar === '[') && Number(dashed[1].replace(',', '.')) < Number(dashed[2].replace(',', '.'))) return { kind: (open === ']' ? 'O' : 'C') + (closeChar === '[' ? 'O' : 'C'), a: dashed[1], b: dashed[2], end: j + closeLen };
    if (sep < 0) return null;
    const a = src.slice(from, sep).trim(), b = src.slice(sep + 1, j).trim();
    if (!a || !b) return null;
    const kind = (open === ']' ? 'O' : 'C') + (closeChar === '[' ? 'O' : 'C');
    if (kind === 'CC') return null;                     // [a ; b] is read by the bracket parser
    return { kind, a, b, end: j + closeLen };
  }
  return null;
}

export function frenchIntervals(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    let open = null, len = 0;
    if (src.startsWith('\\left', i) && (src[i + 5] === '[' || src[i + 5] === ']')) { open = src[i + 5]; len = 6; }
    else if (src[i] === '[' || src[i] === ']') { open = src[i]; len = 1; }
    if (open) {
      const m = matchInterval(src, i + len, open);
      if (m) {
        out += `\\interval${m.kind}{${m.a}}{${m.b}}`;
        i = m.end;
        continue;
      }
    }
    out += src[i];
    i++;
  }
  return out;
}

// Before a capital that nobody needs to hear is one: langage C, exercice B, classe A, colonne D
const NAMED_BEFORE = /(?:^|[^\p{L}])(?:langages?|languages?|en|in|codes?|programmes?|programs?|exercices?|exercises?|questions?|parties?|parts?|annexes?|sections?|colonnes?|columns?|classes?|class|types?|enregistrements?|records?|plans?|groupes?|groups?)\s*$/iu;
/** "G est LR(0)", "G1 est ambiguë", "Bascule D :": the capitals alone in a sentence said so, for someone who writes. */
function loneNames(line, L, caps, grammar) {
  return line.replace(/([A-Z])→(?=[A-Z](?!\p{L}))/gu, '$1 → ').replace(/(^|[\s({’'])(\*{0,2})([A-Z])(\d{0,2})(?=\*{0,2}(?:[\s:;,)}]|\.?$|\.\s))/g, (all, pre, mark, c, n, at) => {
    const before = line.slice(0, at + pre.length), after = line.slice(at + all.length).replace(/^\*+/, '');
    if (!caps.has(c) || (n && !grammar) || NAMED_BEFORE.test(before) || before.trimEnd().endsWith(PH_CLOSE) || /\d\s*$/.test(before)
      || (/^\)/.test(after) && !before.includes('('))
      || (/^\.\s/.test(after) && isInitial(line, line.length - after.length, true))
      || (c === 'I' && L.code !== 'fr') || (c === 'Y' && /^\s+a\b/.test(after))
      || (c === 'A' && (L.code === 'fr' ? /^\s+(?:partir|cause|travers|la|les?|l['’]|une?|chaque|noter|savoir|retenir|moins|gauche|droite|faire|rendre|priori|posteriori)(?!\p{L})/u.test(after)
        : /^\s+\p{L}{2,}/u.test(after) && !/^\s+(?:is|and|or|gives|to|has|does|sends?|must|can|wins?|beats?)(?!\p{L})/u.test(after)
          // ("an" would stand before a vowel)
          && !/^\s+(?!uni|one|once|eu|use|usu|uti)[aeiou]\p{L}+/u.test(after)))) return all;
    return `${pre}${mark}${L.w.capital} ${c}${n ? ` ${n}` : ''}`;
  });
}

/** The letters these formulas use as names: not those of words, units and operators. */
function lettersOf(texs) {
  const seen = new Set();
  for (const tex of texs) {
    // words and units (\text{Pour}, \mathrm{mol}), ℝ and environment names are not variables
    const s = String(tex || '')
      .replace(/\\(?:vec|overrightarrow)\s*(?:\{[^{}]*\}|[A-Za-z])/g, ' ')        // vecteur i is never "grand I"'s twin
      .replace(/\\begin\{(?:array|tabular)\}\s*\{[^{}]*\}/g, ' ')
      .replace(/\\(?:text[a-z]*|mathrm|operatorname|mbox|mathbb|Bbb|mathds|begin|end)\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, ' ')
      .replace(/\\[a-zA-Z]+/g, ' ')
      .replace(/(^|[^A-Za-z])(?:Premier|Suivant|First|Follow|Fermeture|Closure|Transition|Action|Goto|Move|Pile|Stack)(?![A-Za-z])/g, '$1 ');   // Premier(E): its e isn't E's twin
    for (const m of s.matchAll(/[A-Za-z]/g)) seen.add(m[0]);
  }
  return seen;
}

/** Capitals whose lower-case twin also appears in these formulas (F and f): said "grand F". */
export function caseLetters(texs) {
  const seen = lettersOf(texs), both = new Set();
  for (const c of seen) if (c >= 'A' && c <= 'Z' && seen.has(c.toLowerCase())) both.add(c);
  // Δ and δ in the same answer: '\delta' stands for the pair
  const greek = new Set();
  for (const tex of texs) {
    for (const m of String(tex || '').matchAll(/\\([A-Za-z]+)/g)) greek.add(GREEK_VARIANTS[m[1]] || m[1]);
    for (const c of String(tex || '')) if (UNICODE_GREEK[c]) greek.add(c === c.toLowerCase() ? UNICODE_GREEK[c] : UNICODE_GREEK[c][0].toUpperCase() + UNICODE_GREEK[c].slice(1));
  }
  for (const k of GREEK) if (greek.has(k) && greek.has(k[0].toUpperCase() + k.slice(1))) both.add('\\' + k);
  return both;
}

const BIT_GROUPS = String.raw`[01]+(?:(?:\\[ ,;:]|~)\s*[01]+)*`;
const BITS_IN_TEX = new RegExp(String.raw`(^|[^\w.,\\])(\(\s*)?(${BIT_GROUPS})(?:(\{,\}|[.,])(${BIT_GROUPS}))?(?![\d.]|\{,\}|,\d)(\s*\))?(?:\s*_\s*(?:\{\s*\(?(\d+)\)?\s*\}|(\d)))?`, 'g');

/** Is it a binary number? groups: its digits as they are grouped in the answer. 1000 and 10 000 are not. */
function looksBinary(groups, fraction) {
  const all = groups.join('') + (fraction ? fraction.join('') : ''), ones = all.split('1').length - 1;
  if (fraction) return ones > 1 && all.length > 5;
  if (/^0/.test(all)) return all.length > 2;
  return ones > 1 && ((all.length > 7 && !(groups.length > 1 && /^0+$/.test(groups[groups.length - 1]) && groups.slice(1).every((g) => g.length === 3)))
    || (groups.length > 1 && !/^0+$/.test(groups[groups.length - 1])));
}

/** 0111 0110 1000…: digit by digit, by the groups of the answer or by four; a long run at the end is counted. */
function sayBinary(groups, lang) {
  const say = SAID[lang];
  const field = (chunks) => {
    const said = [];
    let run = 0;
    const digit = chunks[chunks.length - 1].slice(-1);
    if (chunks.length > 1) while (chunks.length && [...chunks[chunks.length - 1]].every((c) => c === digit)) run += chunks.pop().length;
    else {
      const whole = chunks.pop(), same = whole.length - whole.split('').reverse().findIndex((c) => c !== digit);
      run = same > whole.length ? whole.length : whole.length - same;
      if (run < 5) run = 0;
      chunks = whole.length < 7 && !run ? [whole] : whole.slice(0, whole.length - run).match(/[01]{1,4}/g) || [];
    }
    if (run && run < 5) { for (; run > 0; run -= 4) chunks.push(digit.repeat(Math.min(4, run))); run = 0; }
    said.push(...chunks.map((c) => c.split('').join(' ')));
    if (run) said.push(`${said.length ? `${say.then} ` : ''}${say[digit === '0' ? 'zeros' : 'ones'].replace('{n}', run)}`);
    return said.join(', ');
  };
  return groups.every((g) => g.length < 5) || groups.length === 1 ? field([...groups]) : groups.map((g) => field([g])).join(' ; ');
}

/** The binary numbers of a formula, in an answer about binary: (0011\ 1110)_2, 101{,}01_2, 01110110. */
function readBits(tex, L, writing) {
  const lang = L.code === 'fr' ? 'fr' : 'en';
  const cut = (s) => s.split(/[^01]+/).filter(Boolean);
  const one = (s) => (looksBinary(cut(s)) ? `\\text{ ${sayBinary(cut(s), lang)} }` : s);
  // (1)\ 0111: the carry keeps its brackets
  if (writing) tex = tex.replace(/\(\s*([01])\s*\)(?=(?:\s|\\[ ,;:]|~)*[01])/g, (_, b) => `\\text{ ${SAID[lang].inParens.replace('{x}', b)}, }`);
  // (1110111)_{Gray}; 1000\,0000\ldots 0: digit by digit too
  if (/gray/i.test(tex)) tex = tex.replace(/\(?((?:[01]|\\[ ,;:]|\s)+)\)?\s*_\s*\{?\s*(?:\\(?:text|mathrm)\s*\{\s*)?(?:code\s+)?(Gray|GRAY)\s*\}?\s*\}?/g, (_, b) => `\\text{ ${sayBinary(cut(b), lang)} ${lang === 'fr' ? 'en code Gray' : 'in Gray code'} }`);
  if (/dots/.test(tex)) tex = tex.replace(/(^|[^\w.,}])([01]{4}(?:(?:\\[ ,;:]|\s)*[01]{4})*)(?:\\[ ,;:]|\s)*\\(?:l?dots|cdots)(?![A-Za-z])\s*([01])(?![\d.,])/g, (_, pre, b, end) => `${pre}\\text{ ${cut(b).map((x) => x.split('').join(' ')).join(', ')}, ${lang === 'fr' ? `et ainsi de suite jusqu'au dernier ${end}` : `and so on up to the last ${end}`} }`);
  const out = tex.replace(BITS_IN_TEX, (all, pre, open = '', a, comma, b, close = '', base1, base2) => {
    const base = base1 || base2, two = base === '2';
    if (base && !two) return all;
    const whole = !!open === !!close;
    if (two ? !whole : comma && !(comma !== ',' && looksBinary(cut(a), cut(b)))) return comma && comma !== '{,}' ? `${pre}${open}${one(a)}${comma}${one(b)}${close}` : all;
    if (!two && !comma) { const said = one(a); return said === a ? all : `${pre}${open}${said}${close}`; }
    const said = [sayBinary(cut(a), lang), ...(comma ? [SAID[lang].comma, sayBinary(cut(b), lang)] : [])].join(comma && /[^01{},.]/.test(a + b) ? ', ' : ' ');
    return `${pre}${two ? '' : open}\\text{ ${said}${two ? ` ${L.t.inBase.replace('{b}', '2')}` : ''} }${two ? '' : close}`;
  }).replace(/(^|[^\w([{,.])([01]),M(?![A-Za-z])/g, '$1$2{,}M');
  // 000 \to 001 \to 111: numbers written with as many digits as the one that starts with 0
  const wide = /(?:^|[^\w.,}])(0[01]{1,7})(?![\w.,{]|\s*\)?\s*_)/.exec(tex.replace(/\\[,;: ]/g, ''));
  return !wide || /[2-9]/.test(tex.replace(/_\s*(?:\{[^{}]*\}|\d)/g, '')) ? out
    : out.replace(new RegExp(String.raw`(^|[^\w.,}])([01]{${wide[1].length}})(?![\w.,{]|\s*\)?\s*_)`, 'g'), (_, pre, b) => `${pre}\\text{ ${b.split('').join(' ')} }`);
}
const BINARY_WORDS = /binaire|mantisse|IEEE ?-?754|virgule flottante|base (?:2|deux|two)\b|compl[ée]ment à (?:1|2|un|deux)|\bbinary\b|mantissa|floating[- ]point|(?:one|two)['’]s complement/i;

const POINT_LINE = /(?:^|[^\p{L}])(?:points?|sommets?|couples?|coordonn[ée]es|vecteurs?|solutions?|origine|optimum|optimale?s?|vertices|vertex)(?![\p{L}])/iu;
const MEASURE_LINE = /moyenne|probabilit|[ée]cart|fr[ée]quence|[ée]gale? [àa] \(/iu;
// "la solution optimale est (4,3)", "les sommets sont A (0,0), (4,0) et (2,3)", "(x, y) = (4,3)", "atteinte en (4,3)"
const POINT_BEFORE = /(?:^|[^\p{L}])(?:points?|sommets?|couples?|coordonn[ée]es|vecteurs?|solutions?|origine|optimum|optimale?s?|vertices|vertex)(?:\s+(?:optimale?s?|optimaux|r[ée]alisables?|admissibles?|extr[êe]mes?|directeurs?|normal|uniques?|critiques?|suivante?s?|de base|du|des|de|la|le|les|polygone|domaine|r[ée]gion|sommet|point|sont|est|donc|is|are|of|the|\p{Lu}\d?))*\s*[:=]?\s*(?:\p{Lu}\d?'?\s*[:=]?\s*)?$|\(\s*\p{L}\w?\s*[,;]\s*\p{L}\w?\s*\)\s*=\s*$|\p{L}\s*(?:\*|\^\*)\s*=\s*$|(?:^|\s)(?:en|at)\s*$/iu;
const NEXT_POINT = /^\s*(?:[,;]|et|ou|puis|and|or|then|→|->)?\s*(?:\p{Lu}\d?'?\s*[:=]?\s*)?$/u;
const UNIT_AFTER = /^\s*(?:[€$%°]|(?:mol|kg|g|mg|cm|mm|km|m|ms|s|h|min|L|mL|V|A|W|N|J|euros?|DA|dinars?)(?![\p{L}\p{N}]))/u;
/** A(4,3) and "le point (4,3)" typed without dollars: two whole numbers, not the decimal 4,3. */
function typedPoints(text, { proba, vertices }) {
  if (!/\(-?\d+\s*,\s*-?\d/.test(text)) return text;
  return text.split('\n').map((line) => {
    const points = POINT_LINE.test(line) && !MEASURE_LINE.test(line);
    let end = -1;                                              // where the last point of a list ended
    return line.replace(/`[^`]*`|\$[^$]+\$|(^|[^\p{L}\p{N}_$\\'’.])([A-Z](?:_?\d|')?)?\((-?\d+(?:,-?\d+)+)\)(?![\p{L}\p{N}^_])/gu, (all, pre, name, list, at) => {
      if (list === undefined) return all;
      // C(5,2) = 10 counts something
      if (name && !vertices && (/^\s*[=*/+×·]/.test(line.slice(at + all.length)) || /[=*/+×·]\s*$/.test(line.slice(0, at + pre.length)))) return all;
      const items = list.split(','), two = items.length === 2, from = at + pre.length, to = at + all.length;
      if (name) {
        const told = /(?:^|[^\p{L}])(?:point|sommet|vertex)s?\s*$/iu.test(line.slice(0, from));
        if (!two || !(vertices || told || (!proba && !/^[BEFGNPU]/.test(name)))) return all;
        end = to;
        return `${pre}$${name}(${list.replace(/,/g, ', ')})$`;
      }
      // "environ 0,35 (0,3517)", "le prix (12,50)", "(0,5) mol/L": a decimal
      const point = points && (!two || (!/^0\d|\d{4}/.test(items[1]) && !UNIT_AFTER.test(line.slice(to))
        && (POINT_BEFORE.test(line.slice(0, from)) || (end >= 0 && NEXT_POINT.test(line.slice(end, from))))));
      if (!point) return all;
      end = to;
      return `${pre}(${list.replace(/,/g, ', ')})`;
    });
  }).join('\n');
}

/**
 * (4,3) alone, x^* = (2,6,2,0,0), A(4,0), \max(3,5,7), \sum m(1,3,5): whole numbers, one after the other.
 * 3 \times (2,5), (0,5)^3, P(2,5), \mathcal{E}(0,5), F(1,96) keep their decimals, and so does B(0,3) (a law).
 */
function separatePoints(s, proba) {
  return s.replace(/\(\s*(-?\d+(?:\s*,\s*-?\d+)+)\s*(?=\\right|\))/g, (all, list, at, whole) => {
    if (/\d,\d/.test(list) && /,\s/.test(list)) return all;             // (3, 2,5): a space after the comma that separates
    const items = list.split(/\s*,\s*/), before = whole.slice(0, at).replace(/\\left\s*$/, '').replace(/(?:\\[,;: ]|\s)+$/, ''), after = whole.slice(at + all.length).replace(/^(?:\\right\s*)?\)(?:\\[,;: ]|\s)*/, '');
    const law = /(?:^|[^A-Za-z\\])(?:\\(?:mathcal|mathscr|mathrm|mathbb)\s*)?\{?\s*[BNPEGU]\s*\}?$|\\(?:mathcal|mathscr)\s*(?:\{\s*[BNPEGU]\s*\}|[BNPEGU])$/.test(before);
    let several;
    if (items.length > 2) several = !law && !(items.length % 2 === 0 && items.every((x, k) => (k % 2 ? !/^(?:0|-.*)$/.test(x) : x === '0')));
    else {
      const name = /(?:^|[^A-Za-z\\{])([A-Z])(?:_\s*(?:\{[^{}]*\}|\w)|'+)?$/.exec(before);
      // T(0,5) = 20: a value of T, not a point; = (-0,75): one number
      const value = /^=\s*(?:\\(?:frac|dfrac)|-?\s*\d)/.test(after);
      several = /\\(?:sum|prod|Sigma|Pi)\s*[mMdD]$/.test(before) || (name ? !proba && !/[EFPTUVQXY]/.test(name[1]) && !(name[1] === 'B' && items[0] === '0') && !(value && !/[ZW]/.test(name[1]))
        : !(/^-?0$/.test(items[0]) && items[1].length > 1) && !/^-?\d{4}/.test(items[1]) && (!before || /(?:[=,;(]|\\\{|\\(?:to|in|rightarrow|longrightarrow))$/.test(before)) && (!after || /^(?:[,;)]|\\(?:to|rightarrow|longrightarrow|quad|qquad|text|in|notin|\}))/.test(after)));
    }
    return several ? `(${items.join(', ')}` : all;
  });
}

/**
 * \{0,1\} and [0,1] list two numbers, not the decimal 0,1; \{0,5 ; 1,2\} and \{0,25, 0,5\} hold decimals.
 * S = \{2,5\} is one solution, \{0,75\} one number; M[2,3] is a cell. `words`: about grammars or networks, where numbers are whole.
 * 10^{20}/10 is not 10^{20/10}: the bar after a power is said "divisé par", after a pause.
 */
function separateItems(tex, L, words, proba = false) {
  let s = tex.replace(/(\^\s*(?:\{(?!\s*(?:[23*+]|-\s*1|\\\w+)\s*\})[^{}]*\}|[a-zA-Z14-9]))\s*\/(?!\/)/g, (_, up) => `${up} \\text{, ${L.code === 'fr' ? 'divisé par' : 'divided by'} } `);
  if (!L.decimalComma) return s;
  // 1,5.10^3: the point is a multiplication, decimals have a comma
  // (0.10^2 = 0.01 and 1000 \times 1.10^5 are decimals written with a point)
  const pointed = /\d\.\d/.test(s.replace(/\d\s*\.\s*10\s*\^/g, ''));
  s = s.replace(/(\\times\s*)?(\d+(?:\{?,\}?\d+)?)\s*\.\s*(?=10\s*\^)/g, (all, times = '', n) => (/,/.test(n) || !(n === '0' || (times && n === '1') || pointed) ? `${times}${n} \\cdot ` : all));
  // the normal law N(0,1), the uniform one U(2,6): two parameters
  s = s.replace(/((?:\\mathcal\s*(?:\{\s*[NU]\s*\}|[NU])|\\(?:sim|hookrightarrow)\s*[NU])\s*(?:\\left\s*)?\(\s*-?\d+)\s*,\s*(?=-?\d+\s*(?:\^\s*(?:2|\{\s*2\s*\})\s*)?(?:\\right\s*)?\))/g, '$1 ; ');
  if (!words) s = separatePoints(s, proba);
  const oneNumber = (set, before) => {
    const m = /^\s*(-?)\s*(\d+),(\d+)\s*$/.exec(set);
    if (!m || words || (!m[1] && m[2] === '0' && m[3] === '1')) return false;
    return !!m[1] || /S(?:_\w)?\s*=\s*$/.test(before) || m[2].length !== m[3].length || m[2] === '0' || Number(m[2]) >= Number(m[3]);
  };
  return s.replace(/\\\{((?:(?!\\\}).)*)\\\}/g, (all, set, at, whole) => (!/\d,\d/.test(set) || oneNumber(set, whole.slice(0, at)) || /;/.test(set) || /\d,\d+\s*,\s/.test(set) || /,\s+\d+,\d/.test(set)
    ? all.replace(/(\d),(?=\d)/g, '$1{,}') : `\\{${set.replace(/(\d),(?=\d)/g, '$1, ')}\\}`))
    .replace(/(\\(?:min|max|gcd|lcm)\s*\(\s*\d+),(?=\d+\s*\))/g, '$1, ')
    .replace(/(\\[A-Za-z]+\s*|[A-Za-z\d})])?\[(\d+),(\d+)\]/g, (all, pre = '', a, b) => (pre && pre[0] !== '\\' && !/[A-Z}]/.test(pre) ? all : `${pre}[${a}, ${b}]`));
}

// "la loi binomiale", "la loi", "X suit": how the words before a law lead to it, so its name is said once
const LAW_SAID = /(?:^|[^\p{L}])(?:lois?\s+(?:de\s+|d['’])?(?:binomiales?|bernoulli|poisson|g[ée]om[ée]triques?|exponentielles?|uniformes?(?:\s+(?:continues?|discr[èe]tes?))?|hyperg[ée]om[ée]triques?|normales?|pascal)|(?:binomial|bernoulli|poisson|geometric|exponential|uniform|hypergeometric|normal)(?:\s+(?:distribution|law))?)$/iu;
function lawLead(before) {
  const s = String(before || '').slice(-80).replace(/[\s\u00a0*_"«»“”:(]+$/, '');
  if (LAW_SAID.test(s)) return 'name';
  if (/(?:^|[^\p{L}])lois?$/iu.test(s)) return 'loi';
  if (/(?:^|[^\p{L}])(?:suit|suivent|suive|suivant|suivre|follows?|following)$/iu.test(s)) return 'verb';
  return /(?:^|[^\p{L}])(?:est|is)$/iu.test(s) ? 'is' : '';
}
/** ||u|| typed with bars: a norm; ||x| - |y||: absolute values inside another one. */
function typedNorms(typed) {
  // | |x| - |y| |, with spaces between the bars
  const s = typed.replace(/(^|[=(+<>-]\s*)\|\s+\|([^|]*)\|([^|]*[-+][^|]*)\|([^|]*)\|\s+\|/g, '$1||$2|$3|$4||');
  let out = '', i = 0;
  while (i < s.length) {
    const at = s.indexOf('||', i);
    if (at === -1) break;
    const before = out + s.slice(i, at), last = before.replace(/(?:\\[,;:! ]|\s)+$/, ''), end = s.indexOf('||', at + 2), inner = end === -1 ? '' : s.slice(at + 2, end);
    const bars = (before.replace(/\\\||\\left\s*\||\\right\s*\|/g, '').match(/\|/g) || []).length;
    const opens = bars % 2 === 0 && (!last || /(?:[-+=<>,;:(\[{}*/^]|\\[A-Za-z]+)$/.test(last) || (/\d$/.test(before) && /[A-Za-z]/.test(inner)));
    const inside = (inner.match(/\|/g) || []).length;
    if (!opens || !inner.trim() || inside % 2) { out = s.slice(0, at) === before ? before + '||' : `${before}||`; i = at + 2; continue; }
    // ||x| - |y||: absolute values inside another one
    const nested = inside === 2 && /^[^|]*[^|\s][^|]*\|[^|]*[-+][^|]*\|[^|]*[^|\s][^|]*$/.test(inner);
    if (nested) { const [a, b, c] = inner.split('|'); out = `${before}\\left|\\left|${a}\\right|${b}\\left|${c}\\right|\\right|`; } else out = `${before}\\|${inner}\\|`;
    i = end + 2;
  }
  return out + s.slice(i);
}
/** The same signs typed in other ways: [\![0, n]\!], \complement A, \#A, and B(10 ; 0,2) after "la loi". */
function setSigns(tex, L, { proba = false, law = '', grammar = false, network = false } = {}) {
  let s = tex.replace(/∁/g, '\\complement ').replace(/℃/g, '°C').replace(/\\(?:text|textrm|mathrm|mathit)\s*\{\s*log\s*\}(?=\s*_)/g, () => '\\log')
    .replace(/(?:\\left\s*)?\[\s*(?:\\!\s*)+(?:\\left\s*)?\[/g, '⟦').replace(/(?:\\right\s*)?\]\s*(?:\\!\s*)+(?:\\right\s*)?\]/g, '⟧')
    .replace(/(\^\s*\{?\s*)?\\complement(?![A-Za-z])\s*(?:_\s*(?:\{[^{}]*\}|\\[A-Za-z]+|\w))?\s*(?:\^\s*)?(\{[^{}]*\}|\([^()]*\)|\\(?:overline|bar)\s*\{[^{}]*\}|[A-Z](?![A-Za-z])(?:_\s*(?:\{[^{}]*\}|\w))?)/g,
      (all, above, set) => (above ? all : `${set[0] !== '{' ? set : /^\{\s*[A-Z]\s*\}$/.test(set) ? set.slice(1, -1).trim() : `(${set.slice(1, -1)})`}^{c}`));
  if (proba) {
    s = s.replace(/\[\s*\[([^[\]]*[;,][^[\]]*)\]\s*\]/g, '⟦$1⟧')
      .replace(/\\(?:mathbb|mathbf|mathrm|mathsf|mathit|Bbb|bm|boldsymbol|operatorname)\s*\{\s*([PEV])\s*\}/g, '$1')        // 𝔼(X), ℙ(A): written E(X), P(A)
      .replace(/(^|[^A-Za-z\\])P\s*\^\s*(\{\s*(?:[A-W]|\\(?:overline|bar)\s*\{?[A-W]\}?)\s*\}|[A-W])(?=\s*(?:\\left\s*)?\()/g, '$1P_$2')        // P^A(B): P_A(B)
      .replace(/(?:\\(?:mathbb|mathbf|mathds|mathbbm|Bbb|bm|boldsymbol)\s*(?:\{\s*1\s*\}|1)|𝟙)\s*_\s*(\{(?:[^{}]|\{[^{}]*\})*\}|\w)(?:\s*(?:\\left\s*)?\(([^()]*?)(?:\\right\s*)?\))?/g,
        (_, set, x, at, whole) => `${/[\w)}\]]\s*(?:\\[,;: ]\s*)*$/.test(whole.slice(0, at)) && !/\\(?:times|cdot)\s*$/.test(whole.slice(0, at)) ? '\\times ' : ''}\\text{${L.t.indicator} }${set.replace(/^\{|\}$/g, '')}${x ? `\\text{ ${L.t.indicatorAt} }${x}` : ''}`);
  }
  if (/#/.test(s)) {
    if (!grammar && !network) s = s.replace(/\\#\s*(?=\\Omega|[A-Z(]|\\\{)/g, () => `\\operatorname{${SAID[L.code === 'fr' ? 'fr' : 'en'].cardinal}}`);
    // any other # is a sign to write: [S' \to S \bullet, \#], \text{C#}
    s = s.replace(/(\\(?:text|textbf|textit|texttt|mathrm|mathtt)\s*\{[^{}]*)\}/g, (all) => all.replace(/\\?#/g, ` ${L.w.hash} `)).replace(/\\?#/g, () => `\\text{ ${L.w.hash} }`);
  }
  // ||u||: a norm typed with four bars. |x||y| is a product, P(A||B) has no norm
  if (!grammar && !network && /\|\s*\|/.test(s)) s = typedNorms(s);
  if (law && law !== 'is') s = s.replace(/^\s*(?:\\mathrm\s*\{\s*([BPGEUHN])\s*\}|([BPGEUHN]))(?=\s*(?:\\left\s*)?\((?![^()]*[A-Z=])[^()]*\))/, (_, a, b) => `\\mathcal{${a || b}}`);
  return s;
}

/**
 * Say one LaTeX expression in words. Never throws; unknown input degrades to its plain characters.
 * opts.caseSet: capitals to say "grand"/"capital" (computed from `tex` if absent);
 * opts.quantified: the prose before it says "pour tout" / "for all".
 */
export function latexToSpeech(tex, lang = 'en', opts = {}) {
  const L = getLocale(lang);
  tex = setSigns(fixTex(String(tex ?? '')), L, opts);
  // 10\,000 and 3{,}141\,592: a thin space between digit groups is a thousands separator
  const grouped = separateItems(opts.bits ? readBits(String(tex ?? ''), L, !!opts.literal) : String(tex ?? ''), L, !!(opts.grammar || opts.network), !!opts.proba).replace(/(\d)(?:\\[,;: ]|\\thinspace|\{\\,\}|~)(?=\d{3}(?!\d))/g, '$1')
    // A △ B between two sets is their symmetric difference; △ABC before a name stays a triangle
    .replace(/([A-Za-z)}\]])\s*\\(?:triangle|bigtriangleup|vartriangle)(?![a-zA-Z])\s*/g, '$1 \\symdiff ')
    // A \backslash B between two sets: A without B
    .replace(/(\p{Lu}(?:_\w|_\{\w+\})?'*|\\\}|\)|\\Omega)\s*\\backslash(?![A-Za-z])\s*(?=\p{Lu}|\\\{|\()/gu, '$1 \\setminus ');
  const read = opts.grammar ? readRegexes(grouped, L, !!opts.shapes, !!opts.literal || !!opts.shapes) : grouped;
  const words = !!opts.grammar && (!!opts.words || read !== grouped || writesWords(read));
  const commas = L.decimalComma || ((opts.decimals ?? commaDecimals(grouped)) ? 'braces' : false);
  const src = frenchIntervals(opts.network ? networkTex(grouped, lang, { xor: new Speaker(L, { shapes: !!opts.shapes }).sw('xor'), dictation: !!opts.literal, say: (code) => codeToSpeech(code, lang, { inline: true, dictation: !!opts.literal }) }) : opts.grammar ? readGrammar(read, L, !!opts.shapes, !!opts.literal || !!opts.shapes) : grouped);
  try {
    const nodes = new Parser(smallScripts(src), commas, lang).parseAll();
    const caseSet = new Set([...(opts.caseSet || caseLetters([src])), ...(opts.caps || [])]);
    // logic reading only for formulas that look Boolean, inside an answer about logic
    const logic = !!opts.logic && (/\\(?:overline|bar|oplus|land|lor|neg|lnot)\b/.test(src)
      || (/\\cdot\b/.test(src) && !/\d/.test(src.replace(/_\s*(?:\{[^{}]*\}|\d)/g, ' ').replace(/(^|[^\d.,])[01](?![\d.,])/g, '$1')))
      // X_2 + X_3, in an answer whose names are all capitals: the same "ou" as next to a bar
      // (1 + 1 = 10 has no name in it: an addition of bits)
      || (!!opts.plain && /\+/.test(src) && /[A-Z]/.test(src) && /^(?:[A-Z\s+=()]|(?:^|[^\d.,])[01](?![\d.,])|_\s*(?:\w|\{\s*(?:\w+|\\text\s*\{\w+\})\s*\})|\\[,;: ])+$/.test(src)));
    const said = tidy(new Speaker(L, { caseSet, quantified: opts.quantified || false, logic, literal: !!opts.literal, proba: !!opts.proba, law: opts.law || '', grammar: !!opts.grammar,
      shapes: !!opts.shapes, words, plain: !!opts.plain, glue: !!opts.glue, memory: !!opts.bits, vertices: !!opts.vertices, network: !!opts.network, bits: !!opts.network && hasBits(grouped) && (/\\oplus|⊕/.test(grouped) ? 'all' : true) }).seq(nodes));
    return L.code === 'fr' ? contractFrench(said) : said;
  } catch {
    return tidy(src.replace(/\\[a-zA-Z]+/g, ' ').replace(/[\\{}^_$&~]/g, ' '));
  }
}

const NODE = String.raw`(?:[A-Z](?:'|_\s*(?:\{\s*\d+\s*\}|\d+))?|\\(?:overline|bar)\s*(?:\{\s*[A-Z](?:_\d)?\s*\}|[A-Z])|\([^()]{1,40}\)(?:\s*\^\s*\{?[+-]\}?)?)`;
const ARROW_NEXT = new RegExp(String.raw`(^|[^\w\\{}_^])(${NODE})(\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?=\s*${NODE}(?![\w({]))`, 'g');
const NODE_PATH = new RegExp(String.raw`^\s*(${NODE})(?:\s*(?:-|–)\s*${NODE})*\s*(?:-|–)\s*(${NODE})\s*$`);
const PATH_WORD = /(?:^|[^\p{L}])(?:cycle|cha[iî]ne|chemin|circuit|parcours|trajet|tourn[ée]e|path|chain|route|walk|tour)[^\p{L}]*(?:\p{L}+[^\p{L}]*)?$/iu;

/** S_1 \to D is an arrow from a node to a node ("vers"); a cycle A - B - C - A is no subtraction; 1{,}2 \to 1 gives a bit. */
function readArrows(tex, L, { writing, before = '', bits, vertices }) {
  const say = SAID[L.code === 'fr' ? 'fr' : 'en'], out = tex.trim();
  // s \to a \to t, 1 \to 3: from a vertex to the next one (M \to +\infty stays a limit)
  if (vertices && !/\\lim(?![A-Za-z])|\\mathbb|[ℝℕℤ]/.test(tex)) tex = tex.replace(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?!\s*[+-]?\s*\\infty)/g, () => '\\nodeTo ');
  const path = NODE_PATH.exec(tex);
  if (path && ((path[1] === path[2] && out.split(/-|–/).length > 3) || PATH_WORD.test(before))) {
    return tex.replace(/\s*(?:-|–)\s*(?![^(]*\))/g, () => (writing ? ` \\text{ ${say.dash} } ` : ', '));
  }
  if (bits) {
    const digits = (b) => `\\text{ ${b.split('').join(' ')} }`;
    if (/(?:\d\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])\s*\d+\s*){2}/.test(tex)) return tex.replace(/(\d\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g, '$1\\nodeTo ');
    // 8 \to 1000, 101 \to 5: a digit and its bits
    tex = tex.replace(/((?:^|[^\w}.,])[\dA-F]\s*\\(?:to|(?:long)?rightarrow)\s*)([01]{3,4})(?![\d.,{])/g, (_, pre, b) => pre + digits(b))
      .replace(/(^|[^\w}.,])([01]{3,4})(?=\s*\\(?:to|(?:long)?rightarrow)\s*[\dA-F](?![\w.,{]))/g, (_, pre, b) => pre + digits(b));
  }
  if (bits) tex = tex.replace(/(\d\s*\}?\s*|(?:^|[^A-Za-z\\])[A-F]\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?=\s*(?:\d|\([\dA-F]+(?:(?:\{,\}|[.,])[\dA-F]+)?\)\s*_|\\text\{ [01] ))/g, (_, pre) => `${pre}\\givesBit `);
  const read = tex.replace(ARROW_NEXT, (_, pre, node, gap) => `${pre}${node}${gap}\\nodeTo `);
  // B \to D \leftarrow A, a chain in a graph
  return writing && read !== tex ? read.replace(/\\(?:left|longleft)arrow(?![A-Za-z])/g, () => `\\text{ ${say.leftArrow} }`) : read;
}

// "→" in a sentence, with what stands on both sides
// (\uE0D8 is the small letter a of an English text)
const SHORT_BEFORE = /(?:^|[\s(«"“'’])(?:\*\*)?(?:\p{L}\d?['’′]?|\uE0D8|\d{1,2})(?:\*\*)?$/u, SHORT_AFTER = /^(?:\*\*)?(?:\p{L}\d?['’′]?|\uE0D8|\d{1,2})(?:\*\*)?(?=$|[\s,;:.!?)»"”])/u;
const LETTER_A = /(^|[\s(*])a(?=\**[ \t]*(?:[→⟶➜➔]|->[ \t]))|((?:[→⟶➜➔]|[ \t]->)[ \t]*\**)a(?=$|[\s,;:.!?)*])/gm;
const PLAIN_ARROW = /[ \t]*[→⟶➜➔][ \t]*|[ \t]+->[ \t]+/g;
/**
 * An arrow in a sentence: from a name to a name ("Client → Serveur" : "vers"), a limit ("x → 0", left to
 * the reading of signs: "tend vers"), or what follows from the words before it ("flèche").
 */
function plainArrows(text, L, { vertices, dictation }) {
  const say = SAID[L.code === 'fr' ? 'fr' : 'en'], towards = dictation ? say.arrowTo : L.grammar.towards;
  const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
  return gluedArrows(text, L, dictation).split('\n').map((line) => (/[→⟶➜➔]| -> /.test(line) ? line.replace(PLAIN_ARROW, (all, at) => {
    const before = line.slice(0, at), after = line.slice(at + all.length);
    if (/^[ \t>*•|-]*$/.test(before)) return `${/^[ \t]*$/.test(all) ? '' : all.match(/^[ \t]*/)[0]}${say.arrow}, `;
    const from = before.split(/[,;:.!?()|…]\s|\s[–—-]\s|\||[→⟶➜➔]| -> /).pop(), to = after.split(/[,;:.!?()|…](?:\s|$)|\s[–—-]\s|\||[→⟶➜➔]| -> /)[0];
    // l'arc A → B est saturé: the two names are next to the arrow
    if (SHORT_BEFORE.test(from) && SHORT_AFTER.test(to) && (vertices || /\p{Lu}|\uE0D8/u.test(from.slice(-3) + to.slice(0, 2))) && !/[=<>≤≥]/.test(from.slice(-6) + to.slice(0, 6))) return ` ${towards} `;
    if (/^[+−-]?\s*∞/.test(to) || (!vertices && /(?:^|[^\p{L}\p{N}_)])[a-z](?:\([a-z]\))?$/u.test(from) && (/^[+−-]?\d+(?:[.,]\d+)?[+−-]?\s*$/.test(to)
      || (/^[a-z]\s*$/.test(to) && /(?:quand|lorsque|si|when|as) \S+$/iu.test(from))))) return all;
    return words(from) <= 3 && words(to) <= 3 && !/[=<>≤≥]/.test(from + to) ? ` ${towards} ` : `, ${say.arrow}, `;
  }) : line)).join('\n');
}
// A -5-> B, Client --SYN--> Serveur, q0 —a→ q1: the label of an arrow drawn with dashes
const DRAWN_LABEL = String.raw`((?:<<|«\s?)[^<>«»\n]{1,20}(?:>>|\s?»)|[^\s\-–—─<>→|$](?:(?:[^\n\-–—─<>→|$]|[\p{L}\p{N}]-(?=[\p{L}\p{N}])){0,28}[^\s\-–—─<>→|$])?)`;
const DRAWN_ARROWS = new RegExp(String.raw`([^\s!<>\-–—─|])[ \t]*(?:[-–—─]{2,3}[ ]?${DRAWN_LABEL}[ ]?[-–—─]{2,3}[>→]|[-–—─]{2,3}${DRAWN_LABEL}(?:[-–—─][>→]|→)|[–—─]${DRAWN_LABEL}(?:[–—─]?[>→]))[ \t]*(?=[^\s>|])`, 'gu');
const DRAWN_THIN = new RegExp(String.raw`([^\s!<>\-–—─|])([ \t]*)-${DRAWN_LABEL}->[ \t]*(?=[^\s>|])`, 'gu');
// A →(5) B; A -5- B, an edge that goes no way
const ARROW_THEN = new RegExp(String.raw`(^|[^\p{L}\p{N}_])(${VERTEX})[ \t]*(?:→|-{1,2}>)[ \t]?\(([^()\n]{1,8})\)(?=[ \t]*${VERTEX}(?![\p{L}\p{N}_({[]))`, 'gu');
const DRAWN_EDGE = /(^|[^\p{L}\p{N}_])([A-Z][₀-₉\d]?|s)[ \t]*(?:-(\d{1,3}(?:[/,.]\d{1,3})?)-|[-–—─]{2,3}[ ]?(\d{1,3}(?:[/,.]\d{1,3})?)[ ]?[-–—─]{2,3}|[–—─](\d{1,3}(?:[/,.]\d{1,3})?)[–—─])(?=[ \t]*(?:[A-Z][₀-₉\d]?|t)(?![\p{L}\p{N}_({[]))/gu;
/** -->, ==>, <--: the arrows of a keyboard; between two machines or two vertices, <-> is no equivalence. */
// (q0 --a--> q1 keeps its label)
const LONG_DASHED = /(^[ \t]*|[^\s<!-][ \t]+)[-–—─]{2,}[>→](?=[ \t])/gm, LONG_GLUED = /^([ \t]*(?:(?:[-*+•]|\d+[.)])[ \t]+)?\**[A-Z]'*\**)-{2,}>/gm;
const HAS_LABEL = /[-–—─]{2,}[ ]?[^\n\-–—─>→]{1,30}$/;
/** In a grammar S --> aSb is a rule and S ==> aSb a derivation, as with the short arrows. */
const shortArrows = (text) => (/[-–—─]{2,}[>→]|={2,}>/.test(text) ? text.split(MATHS_OR_CODE).map((part, k) => (k % 2 ? part : part
  .replace(LONG_DASHED, (all, before, at, whole) => (HAS_LABEL.test(whole.slice(Math.max(0, at - 40), at) + before) ? all : `${before}→`))
  .replace(LONG_GLUED, (_, before) => `${before} → `)
  .replace(/(^|[ \t])={2,}>(?=[ \t])/gm, (_, before) => `${before}=>`))).join('') : text);
/** The rules of a grammar, however they are typed: long arrows, names in bold, one formula per name. */
const typedRules = (text) => joinedRules(boldRules(shortArrows(text)));
function keyboardArrows(text, L, { program, net, vertices }) {
  if (!/[-–—─=]>|[-–—─]→|<[-–—─]|[↔⇄⇆]|←|⟵/.test(text)) return text;
  const say = SAID[L.code === 'fr' ? 'fr' : 'en'];
  return text.split('\n').map((line) => {
    if (line.includes('<!--')) return line;
    let s = line.replace(/([ \t]*)<[-–—─]{2,}>([ \t]*)/g, ' <-> ')
      .replace(/([ \t]*)(?:[-–—─]{2,}[>→]|[–—─]>)[ \t]*/g, (all, gap, at) => (!gap && at && program ? '-- > ' : ' → '))
      .replace(/([ \t])={2,}>(?=[ \t])/g, '$1=>')
      .replace(/([ \t])<[-–—─]+(?=[ \t])/g, '$1←');
    if (net || vertices) s = s.replace(/([\p{L}\p{N})*])[ \t]*(?:↔|⇄|⇆|<->)[ \t]*(?=[\p{L}\p{N}(*])/gu, (_, a) => `${a}, ${say.bothWays}, `);
    if (net) s = s.replace(/((?:^|[^\p{L}\p{N}])\p{Lu}[\p{L}\p{N}]*\**)[ \t]*[←⟵][ \t]*(?=\**\p{Lu})/gu, (_, a) => `${a}, ${say.leftArrow}, `);
    return s;
  }).join('\n');
}
function drawnArrows(text, L, { dictation, vertices, program }) {
  if (!/[-–—─→]/.test(text)) return text;
  const g = L.grammar, say = SAID[L.code === 'fr' ? 'fr' : 'en'], cut = dictation ? '' : ',';
  const by = (label) => `${cut} ${g.by} ${label === 'a' && L.code !== 'fr' ? '\uE0D8' : label.trim().replace(/^\[(.*)\]$|^\((.+)\)$/, '$1$2')}${cut} ${g.towards} `;
  return text.split('\n').map((line) => {
    if (!/[-–—─→]/.test(line) || /^\s*[-–—─]{3,}\s*$/.test(line)) return line;
    let s = line.replace(DRAWN_ARROWS, (_, before, a, b, c) => before + by(a || b || c))
      .replace(DRAWN_THIN, (all, before, gap, label) => (!gap && (program || !/[\p{L}\p{N})]/u.test(before) || !/^[\p{L}\p{N}/,.]+$/u.test(label)) ? all : before + by(label)));
    if (vertices) {
      s = s.replace(ARROW_THEN, (_, pre, from, label) => pre + from + by(label));
      if (!/=/.test(s)) s = s.replace(DRAWN_EDGE, (_, pre, from, a, b, c) => (dictation ? `${pre}${from} ${say.dash} ${a || b || c} ${say.dash} ` : `${pre}${from}, ${say.edge} ${a || b || c}, `));
    }
    return s;
  }).join('\n');
}
const EDGE_WORDS = /(?:^|[^\p{L}])(?:arêtes?|arcs?|edges?|kruskal|prim|arbre couvrant|spanning tree)(?!\p{L})/iu;
const PATH_WORDS = /(?:^|[^\p{L}])(?:chemins?|cycles?|circuits?|cha[iî]nes?|tourn[ée]es?|paths?)(?!\p{L})/iu;
const CAPITAL_WORDS = /^(?:PERT|MPM|CPM|GANTT|PRIM|FORD|FLOYD|LIFO|FIFO|DEBUT|FIN|COURT|LONG|OUI|NON|VRAI|FAUX|MIN|MAX|TOTAL|DATE|YES|TRUE|FALSE|START|END)$/;
const NAMED_PATH = /^(\**)((?=..)s?[A-Z]{1,9}t?)(\**)$/;
const SOURCE_ARC = /(?:^|[^\p{L}\p{N}])s[A-Z](?![\p{L}\p{N}])/u;
/** "l'arête AB", "le chemin ACBD", "arêtes AB, BC et CD": vertices, not words. */
function edgeNames(text) {
  const outside = (line, fn) => line.split(/(\$[^$]*\$)/).map((part, k) => (k % 2 ? part : fn(part))).join('');
  return text.split('\n').map((line) => outside(line, (part) => {
    let s = part.replace(/((?:^|[^\p{L}])(?:chemins?|cycles?|circuits?|cha[iî]nes?|paths?)\s+(?::\s*)?\*{0,2})(s?[A-Z]{1,6}t?)(?![\p{L}\p{N}])/giu, (all, pre, names) => (/^(?=..)s?[A-Z]+t?$/.test(names) && !/\p{Lu}{2}\s+$/u.test(pre) ? `${pre}$${names}$` : all));
    // "le chemin critique est ABDF", "les chemins ABD et ACD" (a title all in capitals has words, not vertices)
    if (PATH_WORDS.test(line)) s = outside(s, (p) => p.replace(/(^|[^\p{L}\p{N}$-])(s?[A-Z]{1,8}t?)(?![\p{L}\p{N}$-])/gu, (all, pre, names, at) => {
      const before = line.slice(0, line.indexOf(p) + at + pre.length);
      if (names.length < 3 || CAPITAL_WORDS.test(names) || (names.length > 6 && names[0] !== names[names.length - 1] && !/^s?[A-H]+t?$/.test(names))) return all;
      return !PATH_WORDS.test(before) || /\p{Lu}{2}['’]?\s*$/u.test(before) || /^\s+\p{Lu}{2}/u.test(p.slice(at + all.length)) ? all : `${pre}$${names}$`;
    }));
    // (the edges of a set, {AB, BC}, are read with its braces)
    if (EDGE_WORDS.test(line)) s = outside(s, (p) => p.split(/(\{[^{}]*\})/).map((bit, k) => (k % 2 && listedSet(bit, 0) ? bit
      : bit.replace(/(^|[^\p{L}\p{N}$-])([A-Zs][A-Z]|[A-Z]t)(?![\p{L}\p{N}$-])/gu, (all, pre, names) => (
        (/^(?:PL|LP|RO|OR|MT|ML|OK|TD|TP|ET|OU|IF|[EI]t)$/.test(names) || (names === 'At' && !SOURCE_ARC.test(line))) ? all : `${pre}$${names}$`)))).join(''));
    return s;
  })).join('\n');
}
/** A->B between names is the arrow of a drawing; p->next, written without backticks, is the one of a program. */
const gluedArrows = (text, L, dictation) => text.replace(/([\p{Lu}\d]['’′]?)->(?=[\p{Lu}\d])/gu, '$1 → ')
  .replace(/(^|[^\p{L}\p{N}_])([a-z_]\w*(?:\[\w+\])?)->(?=[a-z_]\w)(?!inf)/gu, (_, pre, name) => `${pre}${name} ${SAID[L.code === 'fr' ? 'fr' : 'en'][dictation ? 'arrowTyped' : 'arrow']} `);

// 0–4, 1939–1945, pages 10-12: from … to …
const RANGE = /(^|[\s(«"“:;,])(\d{1,4}(?:[.,]\d{1,2})?)[ \u00a0]?(–|-|\u2012)[ \u00a0]?(\d{1,4}(?:[.,]\d{1,2})?)(?=$|[\s)»"”:;,.!?%])(?![.,]\d)/gm;
const RANGE_WORD = /(?:pages?|pp?\.|bits?|octets?|ports?|classes?|tranches?|bytes?|lignes?|lines?|questions?|exercices?|exercises?|chapitres?|chapters?|articles?|vers|verses|de|entre|from|between|années?|years?|minutes?|semaines?|weeks?)\s*$/iu;
// 10 - 20 ans, 3-5 minutes
const COUNTED_RANGE = /^[ \u00a0]?(?:%|€)|^[ \u00a0](?:ans?|ann[ée]es?|mois|semaines?|jours?|heures?|min(?:utes?)?|secondes?|personnes?|[ée]l[èe]ves?|[ée]tudiants?|clients?|points?|pts|km|cm|mm|kg|euros?|dinars?|DA|MAD|DH|lignes?|pages?|fois|bits?|octets?|years?|months?|weeks?|days?|hours?|seconds?|people|students?|customers?|times|lines?|bytes?)(?!\p{L})/u;
// classe 10 - 20 = 5 élèves
const RANGE_NAME = /(?:^|[^\p{L}])(?:pages?|bits?|octets?|bytes?|ports?|classes?|tranches?)\s*$/iu;
// chemin critique : 1-2-4-6, les arcs 1-2 et 2-3, | Arc | … | 1-2 |: vertices or steps that have numbers
const NUMBERED = /(?:^|[^\p{L}])(?:chemins?|circuits?|cycles?|tourn[ée]es?|trajets?|itin[ée]raires?|cha[îi]nes?|arcs?|ar[êe]tes?|liaisons?|paths?|routes?|tours?|edges?|links?)(?!\p{L})/iu;
const NUMBERED_END = new RegExp(`${NUMBERED.source}[ \\u00a0]*:?[ \\u00a0]*$`, 'iu');
const NUMBERED_ROWS = /^\**(?:arcs?|ar[êe]tes?|liaisons?|t[âa]ches?|activit[ée]s?|op[ée]rations?|edges?|links?|tasks?|activit(?:y|ies))(?!\p{L})/iu;
const TWO_ENDS = /^\**\d{1,2}[ \u00a0]?[-–][ \u00a0]?\d{1,2}\**$/;
const sayNumbered = (path, dash) => { const names = path.split(/[ \u00a0]?[-–][ \u00a0]?/); return names.join(names.length > 2 ? ', ' : ` ${dash} `); };
function numberedPaths(line, dash) {
  if (!/\d[ \u00a0]?[-–][ \u00a0]?\d/.test(line) || !NUMBERED.test(line)) return line;
  // (next to a sign it is a calculation: 5 - 3 = 2)
  const near = (before, after) => !/[=+×*/<>≤≥≈][ \u00a0]*$/.test(before) && !/^[ \u00a0]*[=+×*/<>≤≥≈%]/.test(after);
  return line.replace(/(^|[\s(«"“:;,|])(\d{1,2}(?:[-–]\d{1,2})+)(?=$|[\s)»"”:;,.!?|])(?![.,]\d)/g, (all, pre, path, at) => {
    const before = line.slice(0, at + pre.length);
    // (chemin 1-3-5 = 4 + 3)
    return near(before, line.slice(at + all.length)) || (NUMBERED_END.test(before) && /-.*-/.test(path)) ? pre + sayNumbered(path, dash) : all;
  })
    .replace(/(\d{1,2}(?:[ \u00a0][-–][ \u00a0]\d{1,2})+)(?=$|[\s)»"”:;,.!?|])(?![.,]\d)/g, (all, path, at, whole) => {
      const before = whole.slice(0, at), lead = before.split(/[|.;=\d]/).pop();
      return NUMBERED.test(lead) && !/[\d.,=]$/.test(before) && near(before, whole.slice(at + all.length)) ? sayNumbered(path, dash) : all;
    });
}
/** A dash between two numbers ("à"), or between the letters of an edge or of a path: A–B, A - C - D. */
function saidDashes(text, L, { dictation, vertices }) {
  const say = SAID[L.code === 'fr' ? 'fr' : 'en'];
  if (vertices) text = text.split('\n').map((line) => numberedPaths(line, say.dash)).join('\n');
  text = text.split('\n').map((line) => (/^\s*\|?[\s|:-]*$/.test(line) ? line : line.replace(RANGE, (all, pre, a, dash, b, at) => {
    const before = line.slice(0, at + pre.length), after = line.slice(at + all.length), grows = asNumber(a) < asNumber(b);
    if (grows && RANGE_NAME.test(before)) return `${pre}${a} ${dictation ? say.dash : say.rangeTo} ${b}`;
    if (/[=+×*/<>≤≥≈-]\s*$/.test(before) || /^\s*[=+×*/<>≤≥≈]/.test(after)) return all;
    const years = /^(?:1\d|20)\d\d$/.test(a) && /^(?:1\d|20)\d\d$/.test(b);
    const cell = /\|\s*$/.test(before) && /^\s*\|/.test(after);
    const counted = grows && (cell || COUNTED_RANGE.test(after));
    if (dash === '-' && !years && !counted && !RANGE_WORD.test(before)) return dictation ? `${pre}${a} ${say.dash} ${b}` : all;
    return `${pre}${a} ${dictation ? say.dash : say.rangeTo} ${b}`;
  }))).join('\n');
  return text.replace(/(^|[\s(«"“:;,|])((?:\*{2})?)((?:[A-Z]\d?|s(?=[ \u00a0]?[–-][ \u00a0]?[A-Z]))(?:[ \u00a0]?[–-][ \u00a0]?[A-Z]\d?)*[ \u00a0]?[–-][ \u00a0]?(?:[A-Z]\d?|t))\2(?=$|[\s)»"”:;,.!?|])/gm, (all, pre, bold, path) => {
    const names = path.split(/[ \u00a0]?[–-][ \u00a0]?/);
    if (!vertices && (!dictation || /[a-z]/.test(path))) return all;
    return `${pre}${bold}${names.join(dictation ? ` ${say.dash} ` : names.length > 2 ? ', ' : ' ')}${bold}`;
  });
}

/** 10/10 on an arc, 5/8: "sur". A date (12/05, le 12/11), two years, 24/7 and an address/8 are left to the voice. */
function saidRatios(text, L) {
  return text.replace(/(^|[^\d\p{L}/.,-])(\d+(?:[.,]\d+)?)\s?\/\s?([1-9]\d*(?:[.,]\d+)?)(?![\d\p{L}/]|[.,-]\d)/gu, (all, pre, a, b, at) => {
    if (/^(?:1\d|20)\d\d$/.test(a) && /^(?:1\d|20)\d\d$/.test(b)) return all;
    if ((a === '24' && b === '7') || /(?:^|[^\p{L}])(?:le|du|au|dès|on|since|until|by)\s$/iu.test(text.slice(Math.max(0, at - 8), at + pre.length)) || /^\s?(?:d['’]heure|(?:of an )?hour)/.test(text.slice(at + all.length))) return all;
    return `${pre}${a} ${L.code === 'fr' ? 'sur' : 'over'} ${b}`;
  });
}

/**
 * French articles that meet inside a reading: "la norme de le vecteur" → "du vecteur",
 * "supérieur à le module" → "au module", "de les" → "des", "de un demi" → "d'un demi".
 * Only for text this code wrote: in prose, "de le" can be a pronoun ("permet de le calculer").
 */
export function contractFrench(s) {
  const cap = (src, word) => (src[0] === src[0].toUpperCase() ? word[0].toUpperCase() + word.slice(1) : word);
  return String(s)
    .replace(/(^|[^\p{L}'])([Dd]e) (les?|vecteur)\b/gu, (_, pre, de, w) =>
      pre + (w === 'le' ? cap(de, 'du') : w === 'les' ? cap(de, 'des') : cap(de, 'du') + ' vecteur'))
    .replace(/(^|[^\p{L}'])([Àà]) (les?|vecteur)\b/gu, (_, pre, a, w) =>
      pre + (w === 'le' ? cap(a, 'au') : w === 'les' ? cap(a, 'aux') : cap(a, 'au') + ' vecteur'))
    .replace(/(^|[^\p{L}'])([Dd])e (une?)\b/gu, (_, pre, d, u) => `${pre}${d}'${u}`);
}

/* ─────────────────────── public: Markdown + LaTeX text ─────────────────────── */

const PH_OPEN = '\uE000', PH_CLOSE = '\uE001', PH_BASE = 0xE100;
const END_PUNCT = /[.!?:;,…。！？؟،؛](?:\s*["'”’»)\]])*$/;               // « … dort. » ends a sentence

let EMOJI_RE;
try { EMOJI_RE = new RegExp('[\\p{Extended_Pictographic}\\u{1F3FB}-\\u{1F3FF}\\u{1F1E6}-\\u{1F1FF}\\u200D\\uFE0F\\u20E3]', 'gu'); }
catch { EMOJI_RE = /[\u2600-\u27BF\uFE0F\u200D]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g; }

function findInlineClose(text, i) {
  const next = text[i + 1];
  if (next === undefined || /\s/.test(next)) return -1;
  const j = inlineEnd(text, i, true);                       // \text{si $x>0$}: the dollars inside braces don't close it
  return j !== -1 ? j : inlineEnd(text, i, false);
}

function inlineEnd(text, i, braces) {
  let depth = 0;
  for (let j = i + 1; j < text.length; j++) {
    const ch = text[j];
    if (ch === '\\') { j++; continue; }
    if (ch === '\n' && text[j + 1] === '\n') return -1;
    if (braces && ch === '{') depth++;
    if (braces && ch === '}') depth = Math.max(0, depth - 1);
    if (ch === '$' && !depth) {
      if (/\s/.test(text[j - 1]) || isDigit(text[j + 1] || '')) continue;
      return j > i + 1 ? j : -1;
    }
  }
  return -1;
}

/**
 * Walk the text and hand every LaTeX fragment to `fn(tex, isDisplay, textBefore)`; returns the text with
 * fragments replaced. `sign`: what a "\$" of the text becomes ("\$" again when it is walked a second time).
 */
export function replaceMath(text, fn, sign = '$') {
  let out = '', i = 0;
  const n = text.length;
  while (i < n) {
    const c = text[i];
    if (c === '\\') {
      const two = text.substr(i, 2);
      if (two === '\\[' || two === '\\(') {
        const j = text.indexOf(two === '\\[' ? '\\]' : '\\)', i + 2);
        if (j !== -1) { out += fn(text.slice(i + 2, j), two === '\\[', out, text.slice(i, j + 2)); i = j + 2; continue; }
      }
      if (text.startsWith('\\begin{', i)) {
        const m = /^\\begin\{([a-zA-Z*]+)\}/.exec(text.slice(i, i + 48));
        if (m) {
          const endTag = `\\end{${m[1]}}`;
          const j = text.indexOf(endTag, i);
          if (j !== -1) { out += fn(text.slice(i, j + endTag.length), true, out); i = j + endTag.length; continue; }
        }
      }
      if (two === '\\$') { out += sign; i += 2; continue; }
      out += c; i++;
      continue;
    }
    if (c === '$') {
      if (text[i + 1] === '$') {
        const j = text.indexOf('$$', i + 2);
        if (j !== -1) { out += fn(text.slice(i + 2, j), true, out, text.slice(i, j + 2)); i = j + 2; continue; }
        i += 2;                                           // a dangling $$: drop it
        continue;
      }
      const j = findInlineClose(text, i);
      if (j !== -1) { out += fn(text.slice(i + 1, j), false, out, text.slice(i, j + 1)); i = j + 1; continue; }
    }
    out += c; i++;
  }
  return out;
}

function stripMarkdownLine(line) {
  let s = line;
  if (/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(s) && s.includes('-')) return '';   // table rule / hr
  if (/^\s*([-*_]\s*){3,}$/.test(s)) return '';
  s = s.replace(/^\s{0,3}(?:>\s?)+/, '');
  s = s.replace(/^\s{0,3}#{1,6}\s+/, '').replace(/\s#{1,6}\s*$/, '');
  s = s.replace(/^\s*[-*+•]\s+(?:\[[ xX]\]\s+)?/, '');
  s = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<(https?:\/\/[^>\s]+)>/g, '$1');
  s = stripTags(s);
  s = s.replace(/\*\*\*(\S(?:.*?\S)?)\*\*\*/g, '$1').replace(/\*\*(\S(?:.*?\S)?)\*\*/g, '$1').replace(/__(\S(?:.*?\S)?)__/g, '$1');
  // (the stars of 2*x*y and of a*b* are signs)
  s = s.replace(/(^|[^\p{L}\p{N})\]}*\\])\*(\S(?:[^*]*?\S)?)\*(?![\p{L}\p{N}*])/gu, '$1$2');
  s = s.replace(/(^|[\s(])_(\S(?:[^_]*?\S)?)_(?=[\s).,;:!?]|$)/g, '$1$2');
  s = s.replace(/~~(\S(?:.*?\S)?)~~/g, '$1');
  if (s.includes('|')) {
    if (/^\s*\|.*\|\s*$/.test(s) || (s.match(/\|/g) || []).length >= 2) {
      s = s.replace(/^\s*\|(?:\s*\|)*/, '').replace(/\|\s*$/, '').replace(/\s*\|\s*/g, ', ');
    }
  }
  return s.replace(/\\([*_`#~\[\]()>|-])/g, '$1');
}

// id_salle, #id_salle (not x_1, nor u_max, nor a word between _ _)
const TYPED_NAME = /(^|[^\p{L}\p{N}_#/\\.:@&=-])(#?\p{L}[\p{L}\p{N}]+(?:_[\p{L}\p{N}]+)*_\p{L}[\p{L}\p{N}]+)(?![\p{L}\p{N}_])/gu;
// u_n, (u_n), x_1: a lone letter with a subscript (but not snake_case words)
const STRONG = /\\[a-zA-Z]+|[A-Za-z0-9)\]}]\^|\^\{|_\{|(?:^|[^A-Za-z])[A-Za-z]_[A-Za-z0-9]|[)\]]_[A-Za-z0-9]/;
const WEAK = /^[A-Za-z0-9+\-*/=<>()[\]{}.,:;|!%^_'\\]+$/;
const PLAIN_WORD = /^(?:[A-Za-z]{2,}|(?:[cdjlmnst]|qu)['’][a-z]{2,})[.,;:!?]?$/i;

// LaTeX that was written without $ delimiters: "so x^2 + \frac{1}{2} = 0 holds"
// Plain-text units after a number: 72 km/h, 2 mol/L, 9,81 m/s^2. A lone capital (A, N, V…) is more
// often a point or a label than amperes or newtons, so only L counts among single capitals.
const UNIT_TEXT = '[A-Za-zµ°Ω]+(?:\\^-?\\d+|[²³])?(?:[./][A-Za-zµ°Ω]+(?:\\^-?\\d+|[²³])?)*';
const UNIT_TOKEN = new RegExp(`^${UNIT_TEXT}$`);
const LONE_CAPITAL = /^[A-KM-Z]$/;

function isPlainUnit(token, L) {
  const s = token.replace(/[.,;:!?)]+$/, '');
  if (!UNIT_TOKEN.test(s) || LONE_CAPITAL.test(s)) return false;
  const units = L.units || ENGLISH.units;
  return s.split(/[./]/).every((p) => !!units[p.replace(/(?:\^-?\d+|[²³])$/, '')]);
}

function convertBareLatex(line, lang, opts) {
  return mapBareMath(line, lang, (tex, punct) => ' ' + latexToSpeech(tex, lang, opts) + punct);
}

// What can follow a lone letter that is a variable: "a + b", "a \times b", "a^2".
const OPERATOR_NEXT = /^(?:[-+*/=<>^_,;:|!)\]]|\\(?:times|cdot|div|pm|mp|in|notin|ni|neq?|leq?|geq?|l[te]qslant|geqslant|equiv|approx|sim|simeq|cong|to|mapsto|implies|iff|mid|mod|bmod|wedge|vee|land|lor|cup|cap|setminus|circ|oplus|otimes|(?:long)?(?:left|right|leftright)arrow|(?:Long)?(?:Left|Right|Leftright)arrow|q?quad|ll|gg|subset(?:eq)?|supset(?:eq)?|propto|parallel|perp)(?![A-Za-z]))/;

/**
 * Hands every formula written without $ ("so x^2 + \frac{1}{2} = 0 holds") to `fn(tex, punctuation)`
 * and puts back what it returns.
 */
export function mapBareMath(line, lang, fn, strongest = STRONG) {
  if (!/\\[a-zA-Z]+|[\^_]/.test(line) && !strongest.test(line)) return line;
  const L = getLocale(lang);
  line = line.replace(/(\d)\s*[xX]\s*(?=10\s*\^)/g, '$1 × ')       // 2 x 10^-3: the x is a times sign
    // e^(- λ t): the exponent stays in one piece
    .replace(/([\^_])\(([^()\n]{1,60})\)/g, (all, mark, inner) => (/\s/.test(inner) && !/\p{L}{3}/u.test(inner) ? `${mark}(${inner.replace(/\s+/g, '')})` : all));
  const toks = [];
  let cur = '', depth = 0;
  for (const ch of line) {
    if (ch === '{') depth++;
    else if (ch === '}') depth = Math.max(0, depth - 1);
    if (/\s/.test(ch) && depth === 0) { if (cur) toks.push(cur); toks.push(ch); cur = ''; }
    else cur += ch;
  }
  if (cur) toks.push(cur);
  const isSpace = (t) => /^\s$/.test(t);
  const mathy = (t) => !t.includes(PH_OPEN) && (strongest.test(t) || (WEAK.test(t) && !PLAIN_WORD.test(t)));
  // "mol/L" after "10^-3" stays text, so replacePlainSymbols can say it as a unit
  const unitAfterNumber = (k) => {
    const before = toks[k - 1] && isSpace(toks[k - 1]) ? toks[k - 2] : toks[k - 1];
    return !!before && /\d\)?$/.test(before) && isPlainUnit(toks[k], L);
  };
  let out = '', i = 0;
  while (i < toks.length) {
    if (isSpace(toks[i]) || !mathy(toks[i]) || unitAfterNumber(i)) { out += toks[i++]; continue; }
    // "On a \frac{1}{2}", "il y a x^2", "there is a x^2 term": words, not the variables y and a
    if (toks[i] === 'y' && toks[i + 2] === 'a') { out += toks[i++]; continue; }
    if (toks[i] === 'a' && toks[i + 2] && !OPERATOR_NEXT.test(toks[i + 2])) { out += toks[i++]; continue; }
    let j = i, lastMathy = i, strong = false;
    while (j < toks.length && (isSpace(toks[j]) || mathy(toks[j]))) {
      if (!isSpace(toks[j])) {
        if (j > i && unitAfterNumber(j)) break;
        lastMathy = j;
        if (strongest.test(toks[j])) strong = true;
      }
      j++;
    }
    const run = toks.slice(i, lastMathy + 1).join('');
    if (strong) {
      const m = /^(.*?)(\s*[.,;:!?]*)$/s.exec(run);
      out += fn(m[1], m[2]);
    } else out += run;
    i = lastMathy + 1;
  }
  return out;
}

// Commands that make a run a formula for sure: not \n, \d or \Users, and not \textbf{words} either.
const KNOWN_CS = new Set([SYM_CS, BIGOP_CS, FN_ALIASES, GREEK_VARIANTS, ACCENT_CS, LONG_ARROWS].map(Object.keys)
  .concat([...FN_CS], [...FONT_CS], [...TRANSPARENT_CS], [...GREEK], [...GREEK].map((g) => g[0].toUpperCase() + g.slice(1)),
    ['frac', 'dfrac', 'tfrac', 'cfrac', 'binom', 'dbinom', 'tbinom', 'sqrt', 'left', 'right', 'not', 'overset', 'underset', 'stackrel', 'operatorname', 'exists'])
  .reduce((all, list) => all.concat(list), []).filter((name) => name.length > 1));
// \{A, B\}: a set (not the count of a typed regex, a\{2,3\})
const BRACED_SET = /(?:^|[^\w\])}.*])\\\{[^{}\\]*[^{}]*\\\}/, STRONG_OR_SET = new RegExp(`${STRONG.source}|${BRACED_SET.source}`);
const SURE_BARE = /\\[a-zA-Z]{2}|[_^]\{|\\\{/;
const LINE_START = /^(?:[ \t]*(?:>|#{1,6}|[-*+]|\d{1,9}[.)])[ \t]+)*/;

/**
 * LaTeX written without $ is put between $…$ before anything else touches it: its letters are then
 * read like those of the other formulas ("grand A fois grand B").
 */
function delimitLatex(text, lang) {
  if (!SURE_BARE.test(text)) return text;
  const kept = [];
  const hidden = replaceMath(text, (tex, display, before, raw = tex) => `\uE0F4${kept.push(raw) - 1}\uE0F5`, '\\$');
  const delimit = (piece) => mapBareMath(piece, lang, (run, punct) => {
    const names = (run.match(/\\[a-zA-Z]+/g) || []).map((name) => name.slice(1));
    const sure = names.length ? names.some((name) => KNOWN_CS.has(name)) : /[_^]\{/.test(run) || BRACED_SET.test(run);
    if (!sure || /[\uE0F4`~]|.\$|__|[A-Za-z]:\\|[A-Za-z]{2,}_(?!\{)/.test(run)) return run + punct;
    const lead = /^(?:a\s+)?[:;,.!?]+(?=\s)\s*/.exec(run);        // "on a : \\bar A": the colon isn't maths
    let tex = run.slice(lead ? lead[0].length : 0).replace(/^\$/, '');
    if ((tex.match(/\\\|/g) || []).length === 1) tex = tex.replace('\\|', '|');      // (Markdown's | of a table, not a norm)
    return `${lead ? lead[0] : ''}\uE0F8${tex}\uE0F8${punct}`;
  }, STRONG_OR_SET);
  return hidden.split('\n').map((typed) => {
    if (!SURE_BARE.test(typed)) return typed;
    const line = typed.replace(UNCLOSED, '');
    const start = LINE_START.exec(line)[0];
    // (bold words and the cells of a table are not one formula)
    const read = start + line.slice(start.length).split(/^[ \t]*\|/.test(line) ? /(\*\*|\|)/ : /(\*\*)/).map(delimit).join('');
    // ("5 $" on the same line is money: it opens no formula)
    return read.includes('\uE0F8') ? read.replace(/(^|[^\\])\$/g, '$1\\$$').replace(/\uE0F8/g, '$$') : line;
  }).join('\n').replace(/\uE0F4(\d+)\uE0F5/g, (all, i) => kept[i]);
}

// t1 = a - b, (x - y), b² - 4ac, F(b) - F(a), E - T alone on its line: a dash between two operands, where something is calculated
const SCRIPTS = `[${UP}${DOWN}]*`, NUMBER_TYPED = String.raw`\d+(?:[.,]\d+)?`;
const OPERAND_TYPED = String.raw`(?:(?!(?:si|ni|ai|hi|[Oo]k)(?!\p{L}))[A-Za-z](?:[ijk]{1,2}|\d{0,2})['’]?|[\u0391-\u03A9\u03B1-\u03C9](?:[ijk]{1,2}|\d{1,2})?|${NUMBER_TYPED}(?:[a-gi-z]|[abcknpqxyzABC]{2})?|id|num|nb|val)`;
const CALL_TYPED = String.raw`(?:[A-Za-z]['’]?|cos|sin|tan|ln|log|exp|max|min)\(`;
const NOT_LONGER = String.raw`(?![\p{L}\p{N}_'’(]|\s*[-–]\s*\p{L}{3})`;
const BEFORE_TYPED = String.raw`(?:^|[^\p{L}\p{N}_.,/'’-])`;
const TYPED_MINUS = new RegExp(String.raw`(${BEFORE_TYPED}(?=[\p{L}\d])|(?=[)\]]))(${OPERAND_TYPED}${SCRIPTS}|${NUMBER_TYPED}[ \u00a0]?%|[)\]]${SCRIPTS})(?:([ \u00a0]+)[-–](?=[ \u00a0]+(?:${OPERAND_TYPED}${SCRIPTS}${NOT_LONGER}|${CALL_TYPED}|[(√]))|([ \u00a0]+)[-–](?=${OPERAND_TYPED}${SCRIPTS}${NOT_LONGER}))`, 'gu');
const ALONE_MINUS = new RegExp(String.raw`^\s*(?:[-*+]\s+)?${OPERAND_TYPED}[ \u00a0]+[-–][ \u00a0]+${OPERAND_TYPED}\s*[.;]?\s*$`, 'u');
// n-1, 2n-1, a-b, x-y-1 (not a-z, 12-15, a-t-il, c-a-d)
const GLUED_MINUS = new RegExp(String.raw`(${BEFORE_TYPED})(?!(?:a-[zf]|c-a-d|\d+(?:[.,]\d+)?-\d)(?![\p{L}\p{N}]))((?:\d+)?[a-z]\d?${SCRIPTS}|[NK]|\d+|[)])[-–](?=(?:\d+(?:[.,]\d+)?[a-z]?|[a-z]\d?)${SCRIPTS}(?![\p{L}\p{N}_'’]|[.,]\d|-\p{L}{2}))`, 'gu');
// (b² is a formula) - 4ac
const AFTER_FORMULA = new RegExp(`(${PH_CLOSE})([ \\u00a0]+)[-–](?=[ \\u00a0]+\\d+[abcknpqxyz]{1,2}[ \\u00a0]*(?:[=+*/)≤≥<>×]|[.;,]?\\s*$))`, 'g');
// marge = LS - ES
const TWO_CAPITALS = /(^|[=+(:]\s*)([A-Z]{2})([ \u00a0]+)[-–](?=[ \u00a0]+[A-Z]{2}(?!\p{L}))/gu;
// (LS - ES), slack = LFT - EFT
const DATES_MINUS = /(^|[^\p{L}\p{N}])([EL][SF]T?)([ \u00a0]+)[-–](?=[ \u00a0]+[EL][SF]T?(?![\p{L}\p{N}]))/gu;
// étendue = max - min, marge = date au plus tard - date au plus tôt: an amount taken away from another one
const AMOUNT = String.raw`(?:max(?:imum)?|min(?:imum)?|recettes?|revenus?|prix|gains?|co[ûu]ts?|charges|d[ée]penses?|capacit[ée]s?|flots?|dates?|d[ée]but|fin|offre|demande|valeur|temps|dur[ée]e|distance|total|somme|moyenne|earliest|latest|revenue|price|costs?|capacity|flow|supply|demand|value|time|duration|sum|mean)(?!\p{L})`;
const AMOUNTS_MINUS = new RegExp(String.raw`(=[ \u00a0]*${AMOUNT}(?:[ \u00a0]+[\p{L}\d'’]+){0,8})([ \u00a0]+)[-–](?=[ \u00a0]+${AMOUNT})`, 'gu');
const HEADINGS = 'exercices?|exos?|questions?|parties?|cas|[ée]tapes?|t[dp]s?|pages?|lignes?|figures?|tableaux?|num[ée]ros?|n°|chapitres?|groupes?|semestres?|it[ée]rations?|phases?|r[èe]gles?|m[ée]thodes?|niveaux?|options?|versions?|solutions?|contraintes?|exemples?|points?|sommets?|t[âa]ches?|sc[ée]narios?|situations?|hypoth[èe]ses?|jours?|[ée]tats?|cours|s[ée]ances?|s[ée]ries?|sections?|annexes?|parts?|steps?|exercises?|problems?|rows?|lines?|tables?|groups?|chapters?|cases?|rules?|methods?|constraints?|examples?|corners?|tasks?|states?|lectures?';
const HEADING_WORD = new RegExp(`(?:^|[^\\p{L}])(?:${HEADINGS})\\s*(?:n°\\s*)?$`, 'iu');
const CALCULATES = /(?:^|[^\p{L}])(?:calcul(?:e|er|es|ons|ez)|vaut|donne|fait|est|soit|soustrai[rt]e?|obtient|computes?|gives?|is|equals|subtracts?)\s+$/iu;
// -x + y ≤ 4, Z = -2x₁ + 3x₂, Δ = - 4: a dash glued to what it takes away. The voices may skip it before a letter
const LEADING_MINUS = /(^\s*(?:[-*+]\s+)?|[=≤≥<>(:,;]\s*)[-–](?=(?:\d+(?:[.,]\d+)?)?[A-Za-z]['’]?(?:\d{1,2}|[₀-₉]{1,3})?(?![\p{L}\p{N}_-]))/gu;
const NEGATIVE = /(^\s*(?=-\d[\d.,]*\s*[+×*/=])|[=≤≥<>≈]\s*|\()[-–][ \u00a0]?(?=\d+(?:[.,]\d+)?(?![\p{L}\p{N}_-]|[.,]\d))/gu;
function typedMinus(line, minus, vertices) {
  if (!/[-–]/.test(line)) return line;
  const signs = /[=+≤≥<>×]|\s[*/]\s/.test(line);
  if (/[=≤≥<>]|\s\+\s/.test(line)) line = line.replace(LEADING_MINUS, (_, pre) => `${pre}${minus} `).replace(NEGATIVE, (_, pre) => `${pre}${minus} `);
  if (signs && /[^\s(=]\)?[-–][^\s-]/.test(line)) {
    for (let k = 0; k < 2; k++) {
      line = line.replace(GLUED_MINUS, (all, pre, left, at, whole) => {
        const before = whole.slice(0, at + pre.length), after = whole.slice(at + all.length);
        // a-b may join two vertices, 4-b) may head a line, [a-c] may be a set of characters
        if (HEADING_WORD.test(before) || /\[[^\]]*$/.test(before) || (vertices && /[a-z]$/.test(left) && /^[a-z]/.test(after))) return all;
        if (/^\s*(?:[-*+]\s+)?$/.test(before) && /^[A-Za-z\d]{1,2}\)/.test(after)) return all;
        return `${pre}${left} ${minus} `;
      });
    }
  }
  if (!/\S[ \u00a0]+[-–][ \u00a0]*\S/.test(line)) return line;
  if (/=/.test(line)) line = line.replace(TWO_CAPITALS, (_, pre, left, gap) => `${pre}${left}${gap}${minus}`);
  line = line.replace(AFTER_FORMULA, (_, formula, gap) => `${formula}${gap}${minus}`)
    .replace(DATES_MINUS, (_, pre, left, gap) => `${pre}${left}${gap}${minus}`);
  if (/=/.test(line)) line = line.replace(AMOUNTS_MINUS, (_, left, gap) => `${left}${gap}${minus}`);
  const alone = ALONE_MINUS.test(line);
  return line.replace(TYPED_MINUS, (all, pre, left, gap, tight, at, whole) => {
    const before = whole.slice(0, at + pre.length), after = whole.slice(at + all.length).replace(/^\s+/, '');
    // (Question 1 - a) …: the b) of "(a - b)" closes a bracket)
    const closed = (before.match(/\(/g) || []).length <= (before.match(/\)/g) || []).length;
    const call = new RegExp(`^${CALL_TYPED}`).test(after), scripted = SMALL_SIGN.test(left);
    const label = (/^\s*(?:[-*+]\s+)?$/.test(before) && (call ? /^(?:[A-Ha-h]|[2-9]|\d\d)$/ : /^(?:[A-Ha-h]|\d{1,2})$/).test(left)) || (closed && left !== ')' && /^[A-Za-z\d]{1,2}\)/.test(after));
    const inBrackets = !closed && (/[([]\s*$/.test(before) || /^[A-Za-z\d'’.,]+\s*\)/.test(after));
    const less = (/^(?:[i-z]\d?|[NK]|\d+[a-z])$/.test(left) && /^\d/.test(after)) || (call && (/[)%\d]$/.test(left) || scripted)) || (scripted && /^[\d(]|^[a-zα-ω](?!\p{L})/u.test(after));
    // [0 - 20] is a range
    const range = /\[\s*$/.test(before) && /^\d[\d.,]*\s*[[\]]/.test(after);
    const sure = !range && (tight ? signs && !label && !HEADING_WORD.test(before) : alone || inBrackets || (!label && !HEADING_WORD.test(before) && (signs || less || CALCULATES.test(before))));
    return sure ? `${pre}${left}${gap || tight}${minus}${tight ? ' ' : ''}` : all;
  });
}
// Question 1 - P(A) = 0,2, Cas 2 – x = 3: the dash after the number of a heading takes nothing away
const LABEL_DASH = new RegExp(`((?:^|[^\\p{L}\\p{N}])(?:${HEADINGS})[ \\u00a0]?(?:n°[ \\u00a0]?)?)([\\dA-Za-z]{1,4}(?:\\.\\d{1,2})?)([ \\u00a0]?[a-h]?\\))?(\\*{0,2}[ \\u00a0]+)[-–](?=[ \\u00a0]+(?!\\*{0,2}\\p{L}{3})\\S)(?![ \\u00a0]+\\d+[ \\u00a0]*(?:[).,;:]|$))`, 'gimu');
const Q_DASH = /(^[ \t>*#-]*(?:Q\.?[ \u00a0]?\d{1,2}[a-h]?|(?:[2-9]|1\d|[a-h])(?=\*{0,2}[ \u00a0]+[-–][ \u00a0]+[A-Z]\())\*{0,2}[ \u00a0]+)[-–](?=[ \u00a0]+(?!Q\.?\d)\S)/gm;
// [10 - 20[, [150-160[, [10 ; 20[ typed: a class of values
const TYPED_CLASS = /(^|[^\p{L}\p{N}\])])([[\]])[ \u00a0]?(\d+(?:[.,]\d+)?)[ \u00a0]?([-–;])[ \u00a0]?(\d+(?:[.,]\d+)?)[ \u00a0]?([[\]])(?![\p{L}\p{N}(])/gu;
// classe 10 - 20 = 5 élèves
const CLASS_RANGE = /((?:^|[^\p{L}])(?:classes?|tranches?)[ \u00a0]+)(\d+(?:[.,]\d+)?)[ \u00a0]?[-–][ \u00a0]?(\d+(?:[.,]\d+)?)(?![.,]?\d)/giu;
const asNumber = (s) => Number(s.replace(',', '.'));
const readyMaths = (text, proba, prose) => {
  const s = prose ? text : labelsAndClasses(String(text), proba);
  return proba ? probaMaths(s, (line) => delimitLatex(line, 'fr')) : fixMath(s);
};
function labelsAndClasses(text, proba) {
  if (proba && /[-–—]>|→/.test(text)) text = text.split(MATHS_OR_CODE).map((part, k) => (k % 2 ? part : part.replace(/([ \t])[-–—]{2,}>(?=[ \t])/g, '$1→')
    .replace(/(^|[^\p{L}\p{N}_$])(P[ ]?\([^()$\n]{1,40}\))[ \t]*→[ \t]*([+−-]?[ ]?(?:∞|\d+(?:[.,]\d+)?))(?![\p{L}\p{N}%/(]|[ \t]*[→/+*×])/gu, (_, pre, left, right) => `${pre}$${left} \\to ${right}$`))).join('');
  if (/[-–]/.test(text)) {
    text = text.replace(LABEL_DASH, (all, head, name, tail = '', gap) => (/^(?:\d{1,3}(?:\.\d{1,2})?[a-h]?|[A-Ha-h]|[IVX]{1,4})$/.test(name) ? `${head}${name}${tail}${gap}—` : all))
      .replace(Q_DASH, '$1—');
    if (proba) text = text.replace(CLASS_RANGE, (all, pre, a, b) => (asNumber(a) < asNumber(b) ? `${pre}${a} \u2012 ${b}` : all));
  }
  if (!/[[\]][ \u00a0]?\d/.test(text)) return text;
  return text.split(MATHS_OR_CODE).map((part, k) => (k % 2 ? part : part.replace(TYPED_CLASS, (all, pre, open, a, dash, b, close) =>
    ((open === ']' || close === '[' || (dash !== ';' && (proba || /[ \u00a0][-–][ \u00a0]/.test(all)))) && asNumber(a) < asNumber(b) ? `${pre}$${open}${a} ; ${b}${close}$` : all)))).join('');
}

function replacePlainSymbols(line, sp, lang) {
  let s = typedMinus(line.replace(/℃/g, '°C'), sp.w('minus'), sp.vertices);
  const word = (k) => ` ${sp.sw(k)} `;
  const power = (e) => {
    if (e === '2') return sp.tpl('squared', { b: '' }).trim();
    if (e === '3') return sp.tpl('cubed', { b: '' }).trim();
    return sp.tpl('power', { b: '', e: e.replace(/^-/, sp.w('neg') + ' ') }).trim();
  };
  // units first, before "^2" and "/" mean anything else: "72 km/h" → "72 kilomètres par heure"
  s = s.replace(new RegExp(`(\\d+(?:[.,]\\d+)?|${PH_CLOSE})(\\s*)(${UNIT_TEXT})(?=$|[\\s,;:!?)]|\\.(?:\\s|$))`, 'g'), (m, num, gap, u, at, whole) => {
    if (num === PH_CLOSE && sp.measured && !sp.measured.has(whole[at - 1])) return m;
    // "the 1990s", "2g": a single letter glued to a number is not read as a unit
    if (LONE_CAPITAL.test(u.replace(/[²³]$/, '')) || (!gap && (num === PH_CLOSE || u.length === 1 || /^[^m][²³]$/.test(u)))) return m;
    const said = sp.unitWords(u, { force: true, count: num === PH_CLOSE ? null : num });
    return said ? `${num} ${said}` : m;
  });
  s = s.replace(/<=>|<->/g, word('iff')).replace(/=>/g, word('implies')).replace(/->/g, word('to'))
    .replace(/<=/g, word('le')).replace(/>=/g, word('ge')).replace(/!=/g, word('ne'));
  s = s.replace(/([0-9A-Za-z\u00B5\u0391-\u03A9\u03B1-\u03C9)\]])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]+)/g, (_, b, sup) => `${b} ${power([...sup].map((c) => SUP_DIGITS[c]).join(''))} `);
  s = s.replace(/([0-9A-Za-z)\]])\^\(?(-?\d+|[A-Za-z])\)?/g, (_, b, e) => `${b} ${power(e)} `);
  s = s.replace(new RegExp(`[${DOWN}]+`, 'g'), (run) => [...run].map((c) => SMALL_DOWN[c]).join(''));                    // H₂O
  s = s.replace(/√\s*\(?([0-9A-Za-z.,]+)\)?/g, (_, x) => ` ${sp.tpl('sqrt', { x })} `).replace(/√/g, ` ${sp.tpl('sqrt', { x: '' })} `);
  s = s.replace(/[½⅓⅔¼¾]/g, (c) => ` ${sp.L.fractions[VULGAR[c]] || VULGAR[c].replace('/', ` ${sp.w('over')} `)} `);
  s = s.replace(/[∑∏∫∬∭∮⋃⋂]/g, (c) => ` ${sp.tpl('opOf', { op: sp.op(BIGOP_CH[c]) })} `);
  s = s.replace(/(\d)\s*[·⋅∙]\s*(?=\d)/g, `$1 ${sp.w('times')} `).replace(/[·⋅∙]/g, ' ');
  s = s.replace(/∃\s*!/g, word('existsOne'));
  s = s.replace(PLAIN_SIGNS, (c) => word(SYM_CH[c])).replace(/[∗⁎⋆]/g, word('star')).replace(/↑/g, word('arrowUp')).replace(/↓/g, word('arrowDown'))
    .replace(/⌊([^⌊⌋\n]{1,60})⌋/g, (_, x) => ` ${sp.tpl('floor', { x })} `)
    .replace(/⌈([^⌈⌉\n]{1,60})⌉/g, (_, x) => ` ${sp.tpl('ceil', { x })} `).replace(/[⋮⋱⋰⋯]/g, '…');
  s = s.replace(/[\u2102-\u2131]|[\uD835][\uDC00-\uDFFF]/g, (c) => { const l = styledLetter(c); return l ? (l.v || l.body[0].v) : c; })
    .replace(new RegExp(UNKNOWN_SIGN, 'g'), word('unknownSign'));
  if (!/^el\b/i.test(lang || '')) {
    s = s.replace(/(^|[^\u0370-\u03FF])([\u0391-\u03A9\u03B1-\u03C9ϕϵϑµ])(?![\u0370-\u03FF])/g,
      (m, pre, g) => (UNICODE_GREEK[g] ? `${pre} ${sp.greek(UNICODE_GREEK[g], g !== g.toLowerCase())} ` : m));
  }
  s = s.replace(/[ℝℕℤℚℂ]/g, (c) => NUMBER_SETS[c]);
  s = s.replace(/\s?=\s?/g, word('equals'));
  s = s.replace(/([\p{L}\p{N})\]])\s*\+\s*(?=[\p{L}\p{N}(\[])/gu, `$1 ${sp.w('plus')} `);
  s = s.replace(/([0-9A-Za-z)\]])\s*\*\s*(?=[0-9A-Za-z(\[])/g, `$1 ${sp.w('times')} `);
  s = s.replace(/(\d)\s+-\s+(?=\d)/g, `$1 ${sp.w('minus')} `);
  s = s.replace(/ < /g, word('lt')).replace(/ > /g, word('gt'));
  return s;
}

const REMARK = new RegExp(`(${PH_CLOSE})[ \\t]+(?=\\((?:\\p{L}{2}|[ \\t]*${PH_OPEN}))`, 'gu');

const MULTIPLICITY = /(^|[\s("'«[—–-])([`$]?)(\d{1,4}|n)\.\.(\*|\d{1,4}|n)\2(?=$|[\s)"'»\],;:.!?—–-])/gm;

// Prose that quantifies the formula right after it: "Pour tout $x \in \mathbb{R}$" → "x appartenant à R".
// "avec $C \in \mathbb{R}$", "for $x \in [0, 1]$": the formula is a phrase, not a sentence.
const QUANT_PROSE = /(?:^|[^A-Za-zÀ-ÿ])(?:pour tout(?:es?)?|pour une?|pour|avec|for some|quel(?:le)?s? que soi(?:en)?t|soi(?:en)?t|il existe(?: une?)?(?: unique)?|for (?:all|every|any|each)|for|with|there exists?(?: an?)?(?: unique)?|let)\s*$/i;

// les points (0 ; 100), (20 ; 60) et (50 ; 0): "les points 0; 100, le point 20; 60 et le point 50; 0"
const ONE_OF = {
  points: ['le point', 'the point'], sommets: ['le sommet'], coins: ['le coin'], cases: ['la case'], cellules: ['la cellule'], arcs: ["l'arc", 'the arc'], 'arêtes': ["l'arête"],
  paires: ['la paire'], cells: ['', 'the cell'], edges: ['', 'the edge'], vertices: ['', 'the vertex'], corners: ['', 'the corner'],
};
const COORDINATE_WORDS = /^(?:\p{L}{1,2}|moins|minus|plus|sur|over|indice|sub|index|prime|grand|capital|petit|small|virgule|point|and|puis|then|infini|infinity)$/u;
const LISTED_PAIRS = '(?:le|the)[ \\uE0D0](?:couple|pair)[ \\uE0D0]((?:[^.;:!?]|[;.](?=[\\s\\uE0D0]?-?\\d|[\\s\\uE0D0]?(?:moins|minus)[\\s\\uE0D0]))*)';
const PLACE_PAIRS = new RegExp(`(^|[^\\p{L}])((points?|sommets?|coins?|cases?|cellules?|arcs?|arêtes?|couples?|paires?|cells?|edges?|pairs?|vertex|vertices|corners?)\\s+(?:de coordonnées\\s+|with coordinates\\s+)?)${LISTED_PAIRS}`, 'giu');
const PASSES_BY = new RegExp(`((?:^|[^\\p{L}])pass(?:e|ent|ant|es|ing)\\s+(?:par|through)\\s+)(?=(?:le|the)[ \\uE0D0](?:couple|pair)[ \\uE0D0](?:-?\\d|moins|minus))${LISTED_PAIRS}`, 'giu');
/** The couples of one list are named after it, as long as nothing else stands between them. */
function placePairs(s) {
  const others = (rest, one) => {
    let listed = true;
    return rest.split(/((?:le|the)[ \uE0D0](?:couple|pair)[ \uE0D0])/i).map((part, i, all) => {
      if (i % 2 === 0) return part;
      listed = listed && (all[i - 1].match(/\p{L}+/gu) || []).every((w) => COORDINATE_WORDS.test(w));
      return listed ? `${one[/^le/i.test(part) ? 0 : 1] || part.trim()} ` : part;
    }).join('');
  };
  return s
    // la droite passe par (0 ; 3) et (6 ; 0): two points
    .replace(PASSES_BY, (_, head, rest) => `${head}${/par\s+$/i.test(head) ? 'le' : 'the'} point ${others(rest, ONE_OF.points)}`)
    .replace(PLACE_PAIRS, (_, pre, head, noun, rest) => {
      const one = ONE_OF[noun.toLowerCase()];
      return pre + head + (one ? others(rest, one) : rest.replace(/((?:^|[\s,])(?:et|ou|and|or|puis|then)\s+)(?:le couple|the pair)\s+/gi, '$1'));
    })
    // … et le couple (x, y): the noun is already there
    .replace(/(^|[^\p{L}])(point|sommet|coin|case|cellule|arc|arête|couple|paire|cell|edge|pair|vertex|corner)([ \uE0D0])(?:le|the)[ \uE0D0](?:couple|pair)(?=[ \uE0D0])/giu, '$1$2');
}

/** la somme sur (i, j) ∈ A: "sur les couples I, J, appartenant à A" */
const severalOf = (said) => said.replace(/^[\s\uE0D0]*l[ea][\s\uE0D0]+(couple|triplet|liste)(?!\p{L})/u, 'les $1s').replace(/^[\s\uE0D0]*the[\s\uE0D0]+(pair|triple|list)(?!\p{L})/u, 'the $1s');

// "les vecteurs $\vec u$ et $\vec v$" would say "vecteurs vecteur U et vecteur V";
// "L'angle $\widehat{BAC}$" would say "L'angle l'angle B A C".
function dedupeVectors(s) {
  return placePairs(s)
    .replace(/(le|the)\uE0D0(couple|pair)\uE0D0(?!-?\d)/g, '$1 $2 ')
    .replace(/\b(vecteurs?|vectors?)\s+(?:vecteur|vector)\s+/gi, '$1 ')
    .replace(/\b(vecteurs|vectors)\b([^.;:!?]*)/gi, (_, head, rest) =>
      head + rest.replace(/(\s*(?:,|\bet\b|\band\b)\s+)(?:vecteur|vector)\s+/gi, '$1'))
    .replace(/\b(angle|segment|ensemble|matrice|tableau|système)\s+(?:l'|le\s+|la\s+)\1\b/gi, '$1')
    // pour tout (i, j)
    .replace(/\b(tout|chaque|aucun)\s+le couple\b/gi, '$1 couple').replace(/\b(for all|for every|for each|every|each|any)[\s\uE0D0]+the[\s\uE0D0]+(pair|triple|list)\b/gi, (_, w, noun) => (/all/i.test(w) ? `for all ${noun}s` : `${w} ${noun}`))
    // l'ensemble des (x, y) tels que, la somme sur (i, j) ∈ A, il existe (a, b)
    .replace(/\b(des)[\s\uE0D0]+l[ea][\s\uE0D0]+(couple|triplet|liste)\b/gi, '$1 $2s')
    .replace(/\b(set of)[\s\uE0D0]+the[\s\uE0D0]+(pair|triple|list)\b/gi, '$1 the $2s')
    .replace(/\b(il existe)[\s\uE0D0]+l([ea])[\s\uE0D0]+(couple|triplet|liste)\b/gi, (_, w, a, noun) => `${w} un${a === 'a' ? 'e' : ''} ${noun}`).replace(/\b(there exists)[\s\uE0D0]+the[\s\uE0D0]+(pair|triple|list)\b/gi, '$1 a $2')
    .replace(/\btoute?[\s\uE0D0]+l([ea])[\s\uE0D0]+(triplet|liste)\b/gi, (_, a, noun) => `tout${a === 'a' ? 'e' : ''} ${noun}`)
    .replace(/\bintervalle\s+l'intervalle\b/gi, 'intervalle').replace(/\b(suites?)\s+la suite\b/gi, '$1').replace(/\b(sequences?)\s+the sequence\b/gi, '$1')
    .replace(/\b(angle|segment|set|matrix|table|system)\s+(?:the\s+)?\1\b/gi, '$1')
    .replace(/\binterval\s+the\s+((?:closed|open)\s+)?interval\b/gi, '$1interval');
}

// Abbreviations a voice reads letter by letter or not at all.
const ABBREVIATIONS = {
  fr: [
    [/(^|[^\p{L}])c[.\-]{0,2}à[.\-]{0,2}d\.?(?!\p{L})/giu, "$1c'est-à-dire"],
    [/(^|[^\p{L}])p(?:ar)?\.\s?ex\.(?!\p{L})/giu, '$1par exemple'],
    [/(^|[^\p{L}])cf\.(?=\s)/giu, '$1voir'],
    [/(^|[^\p{L}])env\.(?=\s)/giu, '$1environ'],
    [/(^|[^\p{L}\d] ?|^\d+ )n°\s?(?!\p{L})/giu, '$1numéro '],
  ],
  en: [
    [/(^|[^\p{L}\d] ?|^\d+ )n°\s?(?!\p{L})/giu, '$1number '],
    [/(^|[^\p{L}])e\.\s?g\.(?!\p{L})/giu, '$1for example'],
    [/(^|[^\p{L}])i\.\s?e\.(?!\p{L})/giu, '$1that is'],
    [/(^|[^\p{L}])cf\.(?=\s)/giu, '$1see'],
    [/(^|[^\p{L}])approx\.(?=\s)/giu, '$1approximately'],
    [/(^|[^\p{L}])w\.r\.t\.(?!\p{L})/giu, '$1with respect to'],
  ],
};

function expandAbbreviations(line, code) {
  let s = line;
  for (const [re, by] of ABBREVIATIONS[code] || []) s = s.replace(re, by);
  // 1 000 000 (French thousands separators, often non-breaking): one number, not "1, 0 0 0"
  // (no lookbehind: Safari before iOS 16.4 cannot even parse one, and the whole page would fail)
  if (code === 'fr') s = s.replace(/(^|[^\d.,])(\d{1,3})((?:[   ]\d{3})+)(?!\d)/g, (_, pre, a, rest) => pre + a + rest.replace(/[   ]/g, ''));
  return s;
}

// *aggregation* (agrégation): to the ear, the same word twice. Someone who writes hears that the italic
// one is English, and which letters it has twice.
const TERM_THEN_WORD = /([*_])([A-Za-z]{4,40})\1(\s{0,3}\([*_]?)(\p{L}{4,40})(?=[*_]?\s{0,3}[),;])/gu;
const MENU_PATH = /(?:^|[\s(:*«])(?:Fichier|Accueil|Insertion|Mise en page|Formules|Données|Révision|Affichage|Développeur|File|Home|Insert|Page Layout|Formulas|Data|Review|View|Developer)(?:\*{0,2} > \*{0,2}\p{Lu}[^>\n.;(]{1,60}?(?=$|[\n.;(]|\*{0,2} > ))+/gmu;
const WORD_THEN_TERM = /(^|[^\p{L}])(\p{L}{4,40})([*_]?\s{0,3}\()([*_])([A-Za-z]{4,40})\4(?=\s{0,3}[),;])/gu;
const bare = (w) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function sameSound(term, word) {
  const a = bare(term), b = bare(word), key = (w) => w.replace(/z/g, 's').replace(/(.)\1/g, '$1');
  if (key(a) !== key(b) || term.toLowerCase() === word.toLowerCase()) return '';
  const pairs = (w) => (w.match(/(.)\1/g) || []).map((p) => p[0].toUpperCase());
  const more = pairs(a).filter((c) => !pairs(b).includes(c)).map((c) => `deux ${c}`);
  const less = pairs(b).filter((c) => !pairs(a).includes(c)).map((c) => `un seul ${c}`);
  const z = a.includes('z') && !b.includes('z') ? ['un Z'] : [];
  const how = [...more, ...less, ...z].join(' et ');
  return `, en anglais${how ? ` avec ${how}` : ''}`;
}

// In a language course **créées** is what the question asks: after its group the word is spelled, for the
// ear cannot tell "créées" from "créer" nor "s'est" from "c'est". The marks around such a word:
const BOLD = '\uE0E2', BOLD_END = '\uE0E3', BOLD_MARKS = /[\uE0E2\uE0E3]/g;
const LETTER_NAMES = {
  fr: { '\u0301': '{x} accent aigu', '\u0300': '{x} accent grave', '\u0302': '{x} accent circonflexe', '\u0308': '{x} tréma', '\u0327': '{x} cédille',
    œ: 'O E collés', æ: 'A E collés', "'": 'apostrophe', '-': "trait d'union", ' ': 'espace', twice: 'deux {x}', big: '{x} majuscule', none: '{x} sans accent' },
  en: { '\u0301': '{x} acute', '\u0300': '{x} grave', '\u0302': '{x} circumflex', '\u0308': '{x} diaeresis', '\u0327': '{x} cedilla',
    œ: 'O E joined', æ: 'A E joined', "'": 'apostrophe', '-': 'hyphen', ' ': 'space', twice: 'double {x}', big: 'capital {x}', none: '{x}' },
};
/** "créées, C, R, E accent aigu, E accent aigu, E, S." */
function spelled(group, base) {
  const say = LETTER_NAMES[base];
  return `${group.split(' ').map((word) => {
    const letters = Array.from(word.normalize('NFC').replace(/’/g, "'")), out = [];
    if (letters.length === 1 && /[aou]/.test(word)) return `${word}, ${say.none.replace('{x}', word.toUpperCase())}`;
    for (let i = 0; i < letters.length; i++) {
      const c = letters[i], low = c.toLowerCase(), [plain, accent] = low.normalize('NFD');
      let name = say[low] || (accent && say[accent] ? say[accent].replace('{x}', plain.toUpperCase()) : low.toUpperCase());
      if (c !== low) name = say.big.replace('{x}', name);
      else if (!accent && letters[i + 1] === c && !say[low]) { name = say.twice.replace('{x}', name); i++; }
      out.push(name);
    }
    return `${word}, ${out.join(', ')}`;
  }).join(' ; ')}.`;
}
/** Marks the bold words of a line that are to be spelled: at most four, and not the label of a line. */
function markBold(line) {
  if (!line.includes('**') || /^\s*#/.test(line)) return line;
  return line.replace(/\*\*([\p{L}'’ -]{1,60})([.,;:!?]?)\*\*(?!\*)(\s{0,3}:)?/gu, (all, words, sign, colon, at) => {
    const group = words.trim();
    if (!/\p{L}/u.test(group) || group.split(/\s+/).length > 4) return all;
    if ((colon || sign === ':') && /^[\s>*+•-]*(?:\p{L}\)|\d+[.)])?\s*$/u.test(line.slice(0, at))) return all;
    return `${BOLD}${group.split(/\s+/).join(GLUE)}${BOLD_END}${sign}${colon || ''}`;
  });
}

// Marks a reading that starts with an article, so "de" + "le module" can become "du module".
const JOIN = '';

// *thread*, _hardware_, *Soft skills*, *C#*: an italic stretch of plain English letters (no accent,
// so French emphasis like *très* stays in the French voice). **Bold** and "* " list marks never match.
const ENGLISH_TERM = /(^|[^*_\p{L}\p{N}\\])([*_])([A-Za-z](?:[A-Za-z0-9'’+#./ -]{0,58}[A-Za-z0-9+#])?)\2(?![*_\p{L}\p{N}])/gu;

/**
 * Make any model output safe to hand to a speech engine: Markdown marks are removed,
 * LaTeX and math symbols are said in words (in `lang` when we know its vocabulary),
 * emoji are dropped. Text that is already plain speech passes through unchanged.
 */
export function toSpeakable(input, lang = 'en', options = {}) {
  return speakable(input, lang, options).split(GLUE).join(' ').replace(BOLD_MARKS, '');
}

function speakable(input, lang, { dictation = false, proba, logic, grammar, network, vertices, caps, plain, decimals, bits, prose = false, program = false, codeVoice = 'answer', shapes = false, termVoice, breaks = false } = {}) {
  if (input == null) return '';
  const L = getLocale(lang);
  const stash = [];
  const measured = new Set();    // a unit may follow these: formulas, numbers (*langage* L: not litres)
  const keep = (s, formula) => {
    const mark = String.fromCharCode(PH_BASE + stash.push(s) - 1);
    if (formula || /\d\s*$/.test(s)) measured.add(mark);
    return PH_OPEN + mark + PH_CLOSE;
  };
  // codeVoice 'mixed' / 'english': code words carry VOICE marks (see codespeech.js)
  const voices = codeVoice;
  const topics = topicsOf(input);                                    // (when the caller doesn't say)
  caps = caps || topics.caps;
  plain = dictation && (plain ?? topics.plain);
  // someone who writes hears every capital, unless all names are capitals
  if (dictation) caps = new Set([...[...caps].filter((c) => c[0] === '\\'), ...(plain ? '' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')]);
  const sp = new Speaker(L, { shapes, literal: dictation, plain });
  decimals = decimals ?? topics.decimals;
  bits = bits ?? topics.bits;
  proba = proba ?? topics.proba;
  sp.proba = proba;
  sp.vertices = vertices = vertices ?? topics.vertices;
  sp.measured = measured;
  const net = network ?? topics.network, letters = grammar ?? topics.grammar, logical = logic ?? topics.logic;

  const written = String(input).replace(/\r\n?/g, '\n');
  let text = readyMaths(written, proba, prose);
  // Code is read the way a developer dictates it (codespeech.js): blocks line by line, inline
  // code in the sentence. ```bash names the language; ```ls -la``` on one line is code itself.
  text = text.replace(/```([^\n`]*)\n?([\s\S]*?)(?:```|$)/g, (_, info, body) => {
    let language = info.trim();
    // (a block inside a list item: the indentation of its marks isn't part of the code)
    const inItem = /\n( +)$/.exec(body);
    if (inItem) body = body.replace(new RegExp(`^ {1,${inItem[1].length}}`, 'gm'), '');
    if (!body.trim() || /\s/.test(language)) { body = language + (body ? `\n${body}` : ''); language = ''; }
    const said = (net && /^(?:text|txt|plaintext)?$/i.test(language) && networkBlock(body, lang, L.code === 'fr' ? 'retour à la ligne' : 'new line'))
      || codeToSpeech(body, lang, { language, dictation, voices, breaks });
    return said ? `\n${keep(said)}\n` : '\n';
  });
  // 0..*, 1..20: the multiplicities of a class diagram
  text = text.replace(MULTIPLICITY, (_, pre, mark, a, b) => pre + (dictation
    ? keep(codeToSpeech(`${a}..${b}`, lang, { inline: true, dictation, voices }))
    : sp.tpl('multiplicity', { a: a === 'n' ? 'N' : a, b: b === '*' ? sp.w('many') : b === 'n' ? 'N' : b })));
  // a sign named on its own, '(' or **;** or $\{$, is said like the code it is
  if (!prose) text = boldSigns(text, letters);
  if (!letters) text = wrappedSigns(text, replaceMath, false, program);
  if (!proba && !prose) text = typedBars(text, letters);
  if (L.decimalComma && !prose && !letters && !net) text = typedPoints(text, { proba, vertices });
  if (letters) text = wrappedSigns(grammarProse(typedRules(text), L), replaceMath, true);
  // M[T', *] = T' → * F T', typed: "M de T prime et étoile, égale …", as in a formula
  if (letters && !dictation) text = text.replace(/\$M\[(?:\\.|[^$\\\n])*\]\$(?=\s*=\s)/g, (cell) => `${cell},`);
  const noted = new Set();       // the names already said "sans accent"
  const told = new Set();        // the names of a grammar already said "en un mot"
  // (``a `b` c``: code that holds a backtick)
  // Le caractère \n: typed without code marks
  if (!prose) text = text.replace(/\$[^$\n]+\$|`[^`\n]+`|(^|[\s(«"“'’])(\\[ntr0])(?![\p{L}\p{N}{\\(\]])/gu, (all, pre, esc) => (esc ? `${pre}\`${esc}\`` : all));
  text = text.replace(/``(?!`)((?:[^`\n]|`(?!`))+)``(?!`)|`([^`\n]+)`/g, (all, wide, one, at, whole) => {
    const code = one || wide.replace(/^ (.*\S.*) $/, '$1'), after = whole.slice(at + all.length, at + all.length + 20);
    const sure = (net && (networkCode(code, lang, { dictation, after }) || '').replace(/ /g, dictation && /^[01 ]{1,24}$/.test(code) ? GLUE : ' '))
      || (letters && grammarCode(code, lang, { dictation, shapes, caps, told })), maths = !sure && !/⊕/.test(code) && mathsOfCode(code, letters);
    if (maths) return `$${maths}$`;
    return keep(sure
    || (/⊕/.test(code) && /^[\w\s⊕=()'.+]+$/.test(code) && latexToSpeech(code.replace(/⊕/g, ' \\oplus '), lang, { network: net, logic: !net, literal: dictation, shapes, plain, glue: dictation, ...(dictation ? { caseSet: caps } : {}) }))
    // someone who writes hears it in one piece, cut only where a long command may pause
    || (dictation ? dictatedCode(code, lang, { voices, letters, noted, after }).replace(/ /g, GLUE).split(BREAK).join(' ')
      : codeToSpeech(code, lang, { inline: true, voices, letters, noted }).replace(/, sans accent$/, '$&' + (/^\s*[\p{L}\p{N}(]/u.test(after) ? ',' : ''))));
  });

  if (vertices) text = edgeNames(text);
  if (!proba && !prose) text = typedPrimes(typedSums(typedSets(text, vertices), vertices));
  if (!prose) text = delimitLatex(text, lang);
  // F and f in different formulas of one answer are still told apart ("grand F").
  const fragments = [];
  replaceMath(text, (tex) => { fragments.push(tex); return ''; });
  const caseSet = new Set([...caseLetters(fragments).values()].filter((c) => !plain || c[0] === '\\').concat([...caps]));

  sp.caseSet = new Set([...caps].filter((c) => c[0] === '\\'));       // (Δ written outside a formula)

  text = replaceMath(text, (tex, display, before) => {
    const q = QUANT_PROSE.exec(before.replace(/[*_\s]+$/, ' '));
    const quantified = q ? (/\blet\s*$/i.test(q[0]) ? 'let' : true) : false;
    // AB \backslash CD, the corner of a Karnaugh map
    const corner = logical && /^\s*([A-Z](?:[A-Z\s]|_\d)*)\\(?:backslash|setminus)\s*([A-Z](?:[A-Z\s]|_\d)*)$/.exec(tex);
    if (corner) return ` ${keep(SAID[L.code === 'fr' ? 'fr' : 'en'].rowsCols.replace('{a}', latexToSpeech(corner[1], lang, dictation ? { caps, literal: true } : {})).replace('{b}', latexToSpeech(corner[2], lang, dictation ? { caps, literal: true } : {})))} `;
    // ("(P) max Z = …", "(S) { …": the name of the program or of the system, then a pause)
    if (!letters) tex = tex.replace(/^(\s*\([A-Z](?:_\w|_\{\w+\}|'+)?\))\s*(?:\\[;,:!> ]|~|\s)*(?=\\(?:max|min|begin|left\s*\\\{))/, (all, name) => `${name} \\quad `);
    if (letters) tex = ruleRows(tex.replace(/∣/g, '\\mid '));
    if (!letters && !shapes) tex = readArrows(tex, L, { writing: dictation, before, bits, vertices });
    const how = { caseSet, quantified, proba, law: lawLead(before), logic: logical, grammar: letters, caps, decimals, bits, network: net, vertices, literal: dictation, shapes, plain, glue: dictation };
    // \text{Expr} \to \text{Expr} + \text{Terme}: read with a letter for each name
    const lent = letters && lendTex(tex);
    let said = (lent && namesBack(latexToSpeech(lent.text, lang, how), lent, lang, dictation, told)) || latexToSpeech(tex, lang, how);
    if (!said) return ' ';
    // "les moyennes $\geq 10$", "des contraintes $\leq$": the subject is in the sentence
    if (/^\s*(?:\\(?:leq?|geq?|leqslant|geqslant|lt|gt)(?![A-Za-z])|[<>≤≥])/.test(tex)) {
      said = said.replace(/^(?:est|is) /, '');
      if (/^\s*(?:\\[a-z]+|\S)\s*$/.test(tex)) said = said.replace(/ (?:à|to)$/, '');
    }
    // "la norme de $\|\vec u\|$" → "de" + "la norme…" is fine, but "de" + "le module" must become "du module"
    if (L.code === 'fr' && !display && /(?:^|[^\p{L}])(?:de|à)\s*$/iu.test(before.slice(-40)) && /^(?:les?|vecteur|une?)\b/.test(said)) said = JOIN + said;
    return display ? `\n${keep(said, true)}\n` : ` ${keep(said, true)} `;
  });
  // id_salle, #id_salle, typed in a sentence: someone who writes needs the underscore
  if (dictation && !prose) text = text.replace(TYPED_NAME, (_, pre, name) => pre + keep(dictatedCode(name, lang, { voices, letters, noted }).replace(/ /g, GLUE).split(BREAK).join(' ')));
  // x := 5, x <> y, written without $ nor `
  text = text.replace(/(^|[^ \t])[ \t]*:=[ \t]*/g, (_, pre) => `${pre} ${SAID[L.code === 'fr' ? 'fr' : 'en'].assign} `)
    .replace(/(^|\s)<>(?=[\s.,;:)]|$)/gm, (_, pre) => pre + TERMINAL[L.code === 'fr' ? 'fr' : 'en']['<>']);

  if (!prose) {
    if (!proba && !shapes) text = drawnArrows(text, L, { dictation, vertices, program });
    text = keyboardArrows(text, L, { program, net, vertices });
    // <<include>>, «extend»: a stereotype
    text = text.replace(/(^|[^\p{L}\p{N}_)<])(?:<<([\p{L}]{2,20})>>(?![\p{L}\p{N}_(>])|«(include|extends?|interface|abstract|enumeration|entity|actor|system|boundary|control|service|use|import|access)»)/gmu, (_, pre, a, b) => `${pre}${a || b}, ${SAID[L.code === 'fr' ? 'fr' : 'en'].chevrons},`);
  }

  if (proba) {
    text = text.replace(/(\d)[ \u00A0\u202F]*€²/g, (_, n) => `${n} euros ${L.code === 'fr' ? 'au carré' : 'squared'}`);
    // P(A ∩ B) = P(A)P(B) (événements indépendants): the remark comes after a pause
    text = text.replace(REMARK, '$1, ');
    // → on conclut: the arrow is drawn, nothing "tend vers" (n → +∞ is already a formula)
    text = text.replace(/(^[ \t>*•-]*|[ \t]*)[→⟶➜➔][ \t]*/gm, (all, pre, at, whole) => (at === 0 || whole[at - 1] === '\n' ? pre : ', ') + `${SAID[L.code === 'fr' ? 'fr' : 'en'].arrow}, `);
  }

  else if (!shapes) {
    // s → a → t in English: the letter, not the article
    if (L.code !== 'fr' && !net) for (let k = 0; k < 2; k++) text = text.replace(LETTER_A, (_, pre, arrow) => `${pre ?? arrow}\uE0D8`);
    text = net ? gluedArrows(text, L, dictation) : plainArrows(text, L, { vertices, dictation });
    text = text.replace(/\uE0D8/g, () => keep('A'));
  }
  if (!shapes && !net) text = saidRatios(saidDashes(text, L, { dictation, vertices }), L);

  // "G est LR(0)", "Bascule D :": a name of one letter in a sentence, a capital like in the formulas
  if ((dictation || proba || letters || (caps && caps.size > 2)) && !prose && !plain && caps && caps.size) text = text.split('\n').map((l) => (l.includes('|') ? l : loneNames(l, L, caps, letters))).join('\n');

  // A French answer writes the English terms it keeps in italics (*thread*, *hardware*), the usual
  // way to mark a foreign word; with a second voice ('mixed' / 'english') an English voice says them.
  // termVoice decides on its own when given: 'english' (an English voice), 'answer' (the French
  // voice says them, and the sentence stays one utterance: no cut, no change of voice inside it).
  if (dictation && L.code === 'fr') {
    text = text.replace(TERM_THEN_WORD, (all, mark, term, open, word) => `${mark}${term}${mark}${sameSound(term, word)}${open}${word}`)
      .replace(WORD_THEN_TERM, (all, pre, word, open, mark, term) => `${pre}${word}${open}${mark}${term}${mark}${sameSound(term, word)}`);
  }
  // Insertion › Tableau: the menus of a path, one after the other (also typed with >, after the name of a tab)
  text = text.replace(MENU_PATH, (all) => all.replace(/ > /g, ' › '));
  text = text.replace(/(\S)[ \u00a0]*›[ \u00a0]*(?=\S)/g, (_, pre) => `${pre}, ${L.code === 'fr' ? 'puis' : 'then'} `);
  const termsInEnglish = termVoice ? termVoice === 'english' : voices === 'mixed' || voices === 'english';
  if (termsInEnglish && L.code === 'fr') {
    text = text.replace(ENGLISH_TERM, (all, pre, mark, term) =>
      (term.split(/\s+/).length <= 6 && !looksFrench(term) ? `${pre}${keep(`${VOICE.en}${term}${VOICE.fr}`)}` : all));
  }

  if (net) {
    text = networkProse(text, lang, { keep, dictation, xor: sp.sw('xor'), say: (code) => codeToSpeech(code, lang, { inline: true, dictation, voices }) });
  }
  if (letters) {
    // cells of a table written without backticks: | $ | acc |
    text = text.replace(/^.*(?:\||[;,:] ).*$/gm, (row) => row.replace(/([|;,:]\s*)(\$|acc)(?=\s*(?:[|;,]|$))/g,
      (_, pre, w) => `${pre}${w === '$' ? getLocale(lang).grammar.dollar : dictation ? 'A C C' : getLocale(lang).grammar.accept}`));
    // "le mot abb": letter by letter (bac and ca are words of the sentence)
    text = text.replace(/(^|[\s(«"“])((?!(?:bac|ca|acc)(?!\p{L}))[abc]{2,}|0[01]{2,})(?![\p{L}\p{N}_'’/:-]|[.,]\d)/gu, (_, pre, w) => `${pre}${w.toUpperCase().split('').join(' ')}`);
    // Premier(E) = { (, id }, written without $
    text = text.replace(/\{([^{}\n]*)\}/g, (all, set) => (/(?:^|,)\s*[()$]\s*(?=,|$)/.test(set)
      ? `{${set.replace(/(^|,)\s*([()$])\s*(?=,|$)/g, (_, before, c) => `${before} ${c === '(' ? L.grammar.open : c === ')' ? L.grammar.close : L.grammar.dollar}`)}}` : all));
  }

  // 01110110 in a sentence or in a cell
  if (bits) {
    text = text.replace(/(^|[^\p{L}\p{N}_.,/:-])([01]{4,}(?: [01]{4,})*)(?![\p{L}\p{N}_/:-]|[.,]\d)/gu, (all, pre, s) => (looksBinary(s.split(' ')) ? `${pre}${keep(sayBinary(s.split(' '), L.code === 'fr' ? 'fr' : 'en'))}` : all));
  }

  // a cell with only a dash: written, but nothing to hear
  const sayWords = SAID[L.code === 'fr' ? 'fr' : 'en'];
  text = dictation ? text.replace(/\uE0E0([^\uE0E1]*)[–—-]\uE0E1/g, `$1${sayWords.dash}`) : text.replace(/^.*\uE0E0.*$/gm, (row) => row.replace(/\uE0E0[^\uE0E1]*\uE0E1[ \t]*[;|]?/g, '').replace(/[ \t]*;[ \t]*$/, '').replace(/ : *$/, ''));
  // 10^9 octets/s
  text = text.replace(/(^|[^\p{L}])((?:[kKMGT]?(?:bits?|octets?|bytes?)))\/s(?![\p{L}\p{N}])/gu, `$1$2 ${sayWords.perSecond}`);
  if (dictation) {
    // "S. Martin" is written in one go; […] in a quotation shows that words were left out
    text = text.replace(/\.[ \u00a0]+(?=[\p{Lu}\d])/gu, (all, at, whole) => (isShortened(whole, at) || isInitial(whole, at, true, prose) ? `.${GLUE}` : all))
      .replace(/(^|[^\p{L}\p{N}\])])\[\s?(?:…|\.\.\.)\s?\]/gmu, `$1, ${sayWords.cutOut},`);
    if (prose) text = text.split('\n').map(markBold).join('\n');
    // « … » is copied with its marks; [date] is a blank to fill in
    // 98 ET 224: the operation on the bits, not the word between two results
    text = text.replace(/([\d$\uE001]\s+)(ET|OU|XOR|AND|OR)(?=\s+[\d$\uE000])/g, (_, pre, op) => `${pre}${op === 'XOR' ? op : sayWords.logical.replace('{x}', op)}`);
    text = text.replace(/«\s*([^«»\n]+?)\s*»/g, `${sayWords.openQuote} $1 ${sayWords.closeQuote}`)
      .replace(/(^|[\s(:])["“]([^"“”\n]+)["”](?=$|[\s).,;:!?])/gm, `$1${sayWords.openQuote} $2 ${sayWords.closeQuote}`)
      .replace(/(^|[\s,(])\[(?!(?:Entr[ée]e|Enter|Ctrl|Alt|Shift|Maj|Tab|[EÉ]chap|Esc|Suppr|Del|Espace|Space|sic)\b)(\p{L}[\p{L}’' -]{2,40})\](?![([\p{L}])/gmu, `$1$2, ${sayWords.fill},`).replace(new RegExp(`(, ${sayWords.fill}),(?=\\s*(?:$|[.!?;:]))`, 'gm'), '$1');
  }

  // "= {a, b, ε}", written without $: the braces mean a set, they are not dropped
  text = text.replace(/([=∈∉⊂⊆∪∩:|;,]\s*)\{([^{}\n]*\S[^{}\n]*)\}/g, (_, pre, set) => {
    const items = set.trim().replace(/(^|,)\s*([-+*/])\s*(?=,|$)/g, (__, before, op) => `${before} ${SET_SIGN[L.code === 'fr' ? 'fr' : 'en'][op]}`);
    return `${pre}${L.t.set.replace('{x}', () => items.trim())}`;
  });

  // 0<p<1, f(x)>0 written without $
  text = text.replace(COMPARED, (whole, pre, all, at, line) => (pre === '/' && line[at - 1] === '<' ? whole : pre + all.replace(/\s*([<>])(=?)\s*/g, (__, c, eq) => ` ${sp.w(eq ? (c === '<' ? 'le' : 'ge') : c === '<' ? 'lt' : 'gt')} `)));

  const lines = [];
  for (const raw of text.split('\n')) {
    let line = stripMarkdownLine(raw);
    line = expandAbbreviations(line, L.code);
    // /etc/hosts, ~/.bashrc, https://…, config.yaml written without backticks
    line = line.replace(CODE_IN_PROSE, (_, pre, code) => {
      const trail = /[.,;:!?]+$/.exec(code);
      const core = trail ? code.slice(0, -trail[0].length) : code;
      return `${pre}${keep(codeToSpeech(core, lang, { inline: true, dictation, voices, noted }))}${trail ? trail[0] : ''}`;
    });
    line = line.replace(SMALL_AFTER_NAME, (all, pre, name, signs) => (/[^⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]|^⁻$/.test(signs) ? `${pre}${name}${smallScripts(signs)}` : all));
    line = convertBareLatex(line, lang, { caseSet, decimals, bits, literal: dictation, logic: logical, shapes, plain, glue: dictation, proba });
    line = replacePlainSymbols(line, sp, lang);
    // nothing a voice would spell out ("underscore", "caret") survives
    line = line.replace(/#(?=[\p{L}\p{N}_])/gu, () => ` ${L.w.hash} `).replace(/([\p{L}\p{N}])#(?=[\s.,;:!?)»"”]|$)/gu, (_, c) => `${c} ${L.w.hash}`);
    line = line.replace(EMOJI_RE, ' ').replace(/[*#`~|\\^_]/g, ' ').replace(/[{}]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!line) continue;
    if (!END_PUNCT.test(line)) line += '.';
    lines.push(line);
  }

  let out = lines.join(' ');
  const restore = new RegExp(PH_OPEN + '([\\uE100-\\uF8FF])' + PH_CLOSE, 'g');
  out = out.replace(restore, (_, ch) => stash[ch.charCodeAt(0) - PH_BASE] ?? '');
  if (out.includes(JOIN)) {
    out = out.replace(new RegExp(`(^|[^\\p{L}])([Dd]e|[Àà])\\s+${JOIN}(les?|vecteur|une?)(?!\\p{L})`, 'gu'),
      (_, pre, prep, w) => contractFrench(`${pre}${prep} ${w}`)).split(JOIN).join('');
  }
  out = sayMarks(dedupeVectors(out), lang);
  return out
    .replace(/\s+/g, ' ')
    .replace(/\s+([,;.:!?،؛)])/g, '$1').replace(/\(\s+/g, '(')
    .replace(/([,;،؛])(?:\s*[,;،؛])+/g, '$1')
    .replace(/[,;،؛]\s*([.!?])/g, '$1')
    .replace(/([.!?:])\s*[,;،؛]/g, '$1')
    .replace(/([!?])\s*\./g, '$1')
    .replace(/:\s*\./g, ':')
    .replace(/\.(?:\s*\.)+/g, '.')
    .trim();
}

/**
 * Long spoken text (a code block, a long paragraph) cut after sentences into parts of about
 * `max` characters, so each is a short utterance: some voices stop a long one partway.
 */
export function splitSpoken(text, max = 300) {
  const s = String(text || '').trim();
  if (!s) return [];
  // the voice marks of code (codespeech VOICE) are not heard: they do not count
  const len = (x) => stripVoices(x).length;
  if (len(s) <= max) return [s];
  const parts = [];
  const re = /[.!?]\s+/g;
  let start = 0, m;
  while ((m = re.exec(s))) { parts.push(s.slice(start, m.index + 1)); start = m.index + m[0].length; }
  if (start < s.length) parts.push(s.slice(start));
  // one endless sentence (a wide row of a table): cut after a semicolon, a colon or a comma
  for (let k = 0; max >= 100 && k < parts.length; k++) {
    if (len(parts[k]) <= max) continue;
    const soft = [...parts[k].slice(0, max).matchAll(/[;:,]\s+/g)].map((x) => x.index + 1);
    const best = [/;/, /[:,]/].map((mark) => soft.filter((at) => mark.test(parts[k][at - 1])).pop() || 0).find((at) => at > max / 3);
    if (best) parts.splice(k, 1, parts[k].slice(0, best), parts[k].slice(best).trim());
  }
  const out = [];
  let cur = '';
  for (const p of parts) {
    if (cur && len(cur) + 1 + len(p) > max) { out.push(cur); cur = p; } else cur = cur ? `${cur} ${p}` : p;
  }
  if (cur) out.push(cur);
  return out;
}

// Where a long dictation group may be cut, best first: before a new logical step, before "et" /
// "égale", before a verb like "appartient à". Also right after a bracket is closed.
const CUT_BEFORE = {
  fr: [
    ['si et seulement si', 'implique', 'équivaut à', 'donc', 'car', 'tels que', 'tel que', 'telle que', 'pour tout',
      'il existe', 'alors', 'ouvrez', '(', 'chevron ouvrant', 'accolade ouvrante'],
    ['et', 'ou', 'égale', 'où'],
    ['est inclus dans', 'appartient à', "n'appartient pas à", 'est'],
  ],
  en: [
    ['if and only if', 'implies', 'is equivalent to', 'so', 'since', 'such that', 'for all', 'for every',
      'there exists', 'then', 'open', '('],
    ['and', 'or', 'equals', 'where'],
    ['is a subset of', 'is in', 'is not in', 'is'],
  ],
};
// The first word of a shape in brackets (Symboles simples): "(signe E arrondi)", "(a rounded E sign)"
const SHAPE_START = /^\((?:signe|un|une|deux|trois|double|grand|a|an|two|three|avec|with)$/;
const CUT_AFTER = ['fermez la parenthèse', 'fermez le crochet', 'chevron fermant', 'accolade fermante',
  'close parenthesis', 'close bracket', 'close angle bracket', 'close brace'];
// A group never ends on these: "de | A", "fermez | le crochet" would be cut mid-phrase.
const NO_END = new Set(['de', 'du', 'des', 'à', 'au', 'aux', 'le', 'la', 'les', "l'", 'un', 'une', 'en', 'sur', 'dans',
  'ouvrez', 'fermez', 'the', 'of', 'to', 'a', 'an', 'in', 'by', 'from', 'open', 'close', 'over', 'fois', 'times', 'plus', 'moins', 'minus', 'vers', 'signe']);

// "grand X", "X indice 1", "0 1 1 0", "D X": said together, whatever the length of the group
const TOGETHER = [
  [/(la) (lettre) (grecque) (?=\S)|(the) (Greek) (letter) (?=\S)/g, (x) => x.replace(/ /g, GLUE)],
  [/ flèche vers la (gauche|droite)/g, ` flèche${GLUE}vers${GLUE}la${GLUE}$1`],
  [/ (en|in) (base \d+|code Gray|Gray code)(?![\w,.]\w)/g, (_, a, b) => ` ${a}${GLUE}${b.replace(' ', GLUE)}`],
  [/ point (d'exclamation|d'interrogation)/g, ` point${GLUE}$1`],
  [/(^|[\s\uE0D0\uE00E\uE00F])(barre verticale|vertical bar|se dérive(?: étoile| plus)?(?: en)?)(?=[\s,;:.\uE0D0]|$)/g, (_, pre, x) => pre + x.replace(/ /g, GLUE)],
  // the name of one sign: double et commercial, tiret supérieur
  [/(^|[\s\uE0D0\uE00E\uE00F])((?:double )?(?:et commercial|barre verticale|ampersand|vertical bar)|double (?:[ée]gal|étoile|deux-points|inférieur|supérieur|equals|star|colon|less than|greater than)|triple (?:[ée]gal|equals)|(?:égal|tiret) supérieur|tiret bas|accent circonflexe|(?:dash|equals) greater than|(?:exclamation|question) mark|exclamation point)(?=[\s,;:.\uE0D0]|$)/g,
    (_, pre, x) => pre + x.replace(/ /g, GLUE)],
  // C P I, spelled: one name
  [/(^|\s)([A-Z](?: [A-Z]){1,4})(?=[\s,;:.]|$)/g, (_, pre, name) => pre + name.split(' ').join(GLUE)],
  [/(^|[\s\uE0D0])(le|the) (couple|pair|triplet|triple) (?=\S)/g, `$1$2${GLUE}$3${GLUE}`],
  // (\uE00E and \uE00F: the marks of the voices)
  [/(^|[\s\uE0D0\uE00E\uE00F])(crochet|parenth[eè]se|chevron|accolade) (ouvrante?|fermante?)(?=[\s,;:.\uE0D0]|$)/g, `$1$2${GLUE}$3`],
  // := and ::= are one sign, E.val one name
  [/(^|[\s\uE0D0\uE00E\uE00F])((?:deux-points )+[ée]gal|(?:colon )+equals)(?=[\s,;:.\uE0D0]|$)/g, (_, pre, x) => pre + x.replace(/ /g, GLUE)],
  [/ ([\uE00E\uE00F]?)(point|dot) (?=\S)/g, `${GLUE}$1$2${GLUE}`],
  [/(^|[\s\uE0D0\uE00E\uE00F])(en majuscules|all caps) (?=\S)/g, (_, pre, x) => pre + x.replace(' ', GLUE) + GLUE],
  // an item [C → c • C, c/d], (x, L B): short enough to be heard whole
  [/(^|[\s\uE0D0'’])(crochet\uE0D0ouvrant (?:(?!crochet)[^;.]){1,110}crochet\uE0D0fermant|parenth[eè]se\uE0D0ouvrante (?:(?!parenth)[^;.]){1,60}parenth[eè]se\uE0D0fermante|open square bracket (?:(?!square)[^;.]){1,110}close square bracket|open parenthesis (?:(?!parenth)[^;.]){1,60}close parenthesis)/g, (_, pre, x) => pre + x.replace(/ /g, GLUE)],
  [/(^|[\s\uE0D0\uE00E\uE00F])(open|close) (angle bracket|square bracket|brace|paren(?:thesis)?)(?=[\s,;:.\uE0D0]|$)/g, (_, pre, a, b) => pre + a + GLUE + b.replace(' ', GLUE)],
  [/(^|\s)(signe) (?=[ée]gal|inf|sup)/g, `$1$2${GLUE}`],
  [/ (vers|to) (?=\d(?:[\s\uE0D0]\d)+)/g, ` $1${GLUE}`],
  [/(^|[\s\uE0D0])(flèche|arrow) (vers|to) (?=\S)/g, `$1$2${GLUE}$3${GLUE}`],
  [/ (supérieur|inférieur) ou égal à (?=\S)/g, `${GLUE}$1${GLUE}ou${GLUE}égal${GLUE}à${GLUE}`],
  [/ (n'est pas|est)( strictement)? inclus (dans|ou égal à) (?=\S)/g, (x) => x.replace(/ /g, GLUE)],
  [/ (contient ou égale|contains or equals|contains the element|contient l'élément) (?=\S)/g, (x) => x.replace(/ /g, GLUE)],
  [/ (is|is not)( strictly)? a subset of( or equal to)? (?=\S)/g, (x) => x.replace(/ /g, GLUE)],
  [/ (greater|less) than or equal to (?=\S)/g, `${GLUE}$1${GLUE}than${GLUE}or${GLUE}equal${GLUE}to${GLUE}`],
  [/ to the power of (?=\S)/g, `${GLUE}to${GLUE}the${GLUE}power${GLUE}of${GLUE}`],
  [/ (de|from) (\d+|[A-Z]) (à|to) (?=(?:\d+|[A-Z])(?![\p{L}\d]))/gu, ` $1${GLUE}$2${GLUE}$3${GLUE}`],
  [/ (sur|over) (?=(?:(?:grand|capital) [A-Z]|\d+|[A-Z])(?![\p{L}\d]))/gu, `${GLUE}$1${GLUE}`],
  [/ (moins|minus|negative) (?=\d)/g, ` $1${GLUE}`],
  [/(^|[\s\uE0D0'’\uE00E\uE00F])(grand|petit|capital|small|majuscule|minuscule|lower-case) (?=\p{L}(?!\p{L}))/giu, `$1$2${GLUE}`],
  [/ (indice|puissance|sub|sup|exposant|superscript) (?=\S)/g, `${GLUE}$1${GLUE}`],
  [/ au (carré|cube)(?=[\s,;:.\uE0D0]|$)/g, `${GLUE}au${GLUE}$1`],
  [/ (squared|cubed|prime|seconde)(?=[\s,;:.\uE0D0]|$)/g, `${GLUE}$1`],
  [/(^|[\s\uE0D0])([\dD]) (?=[\dA-Z](?![\p{L}\d]))/gu, `$1$2${GLUE}`],
  [/(^|[\s\uE0D0])([\dD]) (?=[\dA-Z](?![\p{L}\d]))/gu, `$1$2${GLUE}`],
  // Q 1: one name; "par A vers Q 1": one arrow
  [/(^|[\s\uE0D0])([A-Z]) (?=\d{1,3}(?![\p{L}\d])(?![\s\uE0D0][A-Z](?!\p{L})))/gu, `$1$2${GLUE}`],
  [/(^|[\s\uE0D0])(par|with) ((?:(?:grand|petit|capital|small|virgule|comma|epsilon|indice|sub|[A-Z]|\d+)[\s\uE0D0])+)(vers|to) (?=\S)/g,
    (_, pre, by, label, to) => `${pre}${by}${GLUE}${label.split(' ').join(GLUE)}${to}${GLUE}`],
];

function cutLong(words, lang, max) {
  const upTo = [0];
  for (const w of words) upTo.push(upTo[upTo.length - 1] + wordsIn(w));
  const total = upTo[words.length];
  if (total <= max || words.length < 2) return [words];
  const tiers = CUT_BEFORE[lang === 'fr' ? 'fr' : 'en'];
  const lower = words.map((w) => stripVoices(w).toLowerCase().replace(/[,;:.]+$/, ''));
  // never between a sign and its shape ("appartenant à | (signe E arrondi)"): they are written together
  const opens = (w) => !!w && w.startsWith('(') && !SHAPE_START.test(w);
  // (words kept together count as the words they are)
  const loose = lower.map((w) => w.split(GLUE).join(' '));
  const phraseAt = (i, phrase) => (phrase === '(' ? opens(lower[i]) : `${loose.slice(i, i + 5).join(' ')} `.startsWith(`${phrase} `));
  const closesBefore = (i) => { const said = ` ${loose.slice(Math.max(0, i - 3), i).join(' ')}`; return CUT_AFTER.some((p) => said.endsWith(` ${p}`)); };
  const middle = total / 2, off = (i) => Math.abs(upTo[i] - middle);
  // a cut never falls just before a shape or inside it
  const inShape = (i) => {
    if (SHAPE_START.test(lower[i])) return true;
    for (let j = i - 1; j >= 0 && j >= i - 10; j--) {
      if (lower[j].includes(')')) return false;
      if (SHAPE_START.test(lower[j])) return true;
    }
    return false;
  };
  const nearest = (ok) => {
    let best = -1;
    for (let i = 1; i < words.length; i++) {
      if (upTo[i] >= 3 && total - upTo[i] >= 3 && ok(i) && !inShape(i) && (best < 0 || off(i) < off(best))) best = i;
    }
    return best;
  };
  let at = -1;
  for (const [t, list] of tiers.entries()) {
    at = nearest((i) => list.some((p) => phraseAt(i, p)) || (t === 0 && closesBefore(i)));
    if (at > 0) break;
  }
  if (at < 0) at = nearest((i) => !NO_END.has(lower[i - 1]));
  if (at < 0) for (let i = 1; i < words.length; i++) if (at < 0 || off(i) < off(at)) at = i;
  return [...cutLong(words.slice(0, at), lang, max), ...cutLong(words.slice(at), lang, max)];
}

/**
 * Spoken text cut into dictation groups of at most `max` words: at commas, semicolons and colons
 * first, then before a connector ("implique", "et", "such that"), the way a teacher dictates.
 */
const SET_BEGINS = /(?:l'ensemble|the set) \S+(?: \S+)?,$/i;
const LINK_WORD = /^(?:égale|fois|plus|moins|sur|et|ou|de|à|si|vers|donc|avec|union|inter|equals|times|minus|over|and|or|of|to|if|so|with|for)$/i;

export function dictationGroups(text, lang = 'en', max = 10) {
  const out = [];
  const base = lang === 'fr' ? 'fr' : 'en';
  const whole = String(text || '').replace(asidesIn(base), (x) => x.replace(/ /g, ASIDE_GLUE));
  // (what a sign looks like stays with its name)
  const said = TOGETHER.reduce((s, [re, by]) => s.replace(re, by), whole).replace(/ (?=\([^() ]*\uE0D3)/g, GLUE);
  for (const sentence of splitSpoken(said, 1)) {
    let cur = [], from = 0;                                                             // (where its last clause begins)
    const flush = () => { if (cur.length) out.push(cur.join(' ')); cur = []; from = 0; };
    for (const clause of sentence.match(/(?:[^,;:]|[,:](?=\d)|[,;:](?=\uE0D0))+[,;:]?/g) || [sentence]) {
      let words = clause.trim().split(/\s+/).filter(Boolean);
      if (!words.length) continue;
      // "égale" alone, then a long clause: it starts that clause
      if (cur.length && cur.length < 3 && !/[,;:]$/.test(cur[cur.length - 1]) && wordsIn(clause) > max) { words = [...cur, ...words]; cur = []; }
      if (cur.length && wordsIn(cur.join(' ')) + wordsIn(clause) > max) {
        // "égale l'ensemble 1, | 2, 4, 5": a set begins with its group, not at the end of the one before
        const last = cur.slice(from), begun = from > 0 && wordsIn(clause) < 4 && SET_BEGINS.test(last.join(' ')) && wordsIn(last.join(' ')) + wordsIn(clause) <= max;
        if (begun) cur = cur.slice(0, from);
        flush();
        if (begun) cur = last;
      }
      if (wordsIn(clause) > max) {
        for (const piece of cutLong(words, lang, max)) out.push(piece.join(' '));
        continue;
      }
      from = cur.length;
      cur.push(...words);
    }
    flush();
  }
  // "égale", "fois", "à": never a group of its own
  for (let i = 0; i < out.length; i++) {
    if (!LINK_WORD.test(stripVoices(out[i]).trim())) continue;
    if (i + 1 < out.length) out.splice(i, 2, `${out[i]} ${out[i + 1]}`);
    else if (i) out.splice(i - 1, 2, `${out[i - 1]} ${out[i]}`);
  }
  return out.map((group) => group.split(GLUE).join(' ').split(ASIDE_GLUE).join(' '));
}

/**
 * Seconds of silence after a dictation group, to write it down by hand (or type a code line) at
 * an ordinary pace, while the listener has already started writing during the slow reading.
 * A plain word takes about 2 s more to write than to hear; a formula has about two spoken words
 * per written symbol ("est inclus dans" is ⊆), so far less per spoken word. `mathShare` (0 to 1)
 * is how much of the piece is formulas. One press on the earbuds pauses for more time.
 * Words that only show what a sign looks like aren't written: no time for them.
 */
export function writingPause(text, { code = false, mathShare = 0 } = {}) {
  const words = String(text || '').replace(asidesIn('fr'), '').replace(asidesIn('en'), '').replace(/la lettre grecque |the Greek letter /g, '').split(/\s+/).filter(Boolean).length;
  if (code) return Math.min(10, Math.max(1.5, Math.round(words * 5) / 10));
  const perWord = 2 - 1.5 * Math.min(1, Math.max(0, mathShare));
  return Math.min(20, Math.max(1.5, Math.round(words * perWord * 10) / 10));
}

/** How much of a Markdown piece is formulas: the share of its characters inside $…$. */
function mathShareOf(md) {
  const s = String(md || '');
  if (!s.trim()) return 0;
  const math = (s.match(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g) || []).join('').length;
  return math / s.trim().length;
}

/**
 * One Markdown piece of an answer as spoken parts: [{text, slow, pause, segments?}]. With
 * `dictation`, the listener writes while listening: everything is read slowly, a code block one
 * line per part, other text in short groups, each followed by `pause` seconds to write it down.
 * With `codeVoice` 'mixed' or 'english', a part whose code is said partly by another voice has
 * `segments` [{text, lang}], read one after the other with no pause between them.
 */
/** The cells of a Markdown table row, or null. A bar inside $…$ or `…`, or written \|, stays in its cell. */
function rowCells(line) {
  const s = String(line || '').trim();
  if (s.length < 3 || s[0] !== '|' || !s.endsWith('|') || s.includes('\n')) return null;
  const cells = [];
  let cell = '', mode = '';
  for (let i = 1; i < s.length; i++) {
    const c = s[i];
    if (!mode && c === '`' && s[i + 1] === '`') {                     // ``a | `b` ``
      const end = s.indexOf('``', i + 2);
      if (end > 0) { cell += s.slice(i, end + 2); i = end + 1; continue; }
    }
    if (c === '\\' && mode !== '`' && i + 1 < s.length) { cell += c + s[++i]; continue; }
    if (mode) { if (c === mode) mode = ''; }
    else if (c === '`' || (c === '$' && !/\s/.test(s[i + 1] || ' '))) { if (s.indexOf(c, i + 1) > 0) mode = c; }
    else if (c === '|') { cells.push(cell.trim()); cell = ''; continue; }
    cell += c;
  }
  return cell.trim() ? null : cells;
}

const EMPTY_CELL = /^(?:[-–—]|&nbsp;)?$/;
const IS_DOT = /^(?:\.|`\.`|\$\\?\.\$|\$\\text\{\.\}\$)$/;     // a full stop, the character itself
const TABLE_RULE = /^\s*\|(?:\s*:?-{2,}:?\s*\|)+\s*$/;
// "→ q0", "$\to q_0$", "* q2", "q2 \*", "$q_2^*$": the marks of the first and the final states
const ARROW = String.raw`(?:→|->|\\(?:long)?rightarrow(?![A-Za-z])|\\to(?![A-Za-z]))`;
const STAR = String.raw`\\?(?:\*|ast(?![A-Za-z]))`;
const STATE_COLUMN = /[ée]tat|state|δ|\\delta|\b(?:AF[DN]|[DN]FA)\b|^$/i;
const STATE_MARKS = [
  ['start', new RegExp(String.raw`^\$\s*${ARROW}\s*\$\s*|^${ARROW}\s*`), ''],
  ['start', new RegExp(String.raw`^\$\s*${ARROW}\s*`), '$'],
  ['final', new RegExp(String.raw`^\$\s*${STAR}\s*\$\s*|^${STAR}\s*`), ''],
  ['final', new RegExp(String.raw`^\$\s*${STAR}\s*`), '$'],
  ['final', new RegExp(String.raw`\s*\$\s*${STAR}\s*\$$|\s*${STAR}$`), ''],
  ['final', new RegExp(String.raw`\s*\^?\s*\{?\s*${STAR}\s*\}?\s*\$$`), '$'],
];

/** The name of a state in an automaton's table, said with what its arrow and its star mean. */
function stateName(cell, g) {
  let s = cell.replace(/\*\*(.+?)\*\*/g, '$1');
  if (/^\*[^*]+\*$/.test(s)) return cell;                             // italics
  const is = {};
  for (let round = 0; round < 2; round++) {                           // "→ *q0" and "*→ q0"
    for (const [what, re, by] of STATE_MARKS) if (re.test(s)) { s = s.replace(re, () => by); is[what] = true; }
  }
  if ((!is.start && !is.final) || !/[\p{L}\d]/u.test(s)) return cell;
  return `${is.start && is.final ? g.startFinal : is.start ? g.start : g.final} ${s}`;
}

// "(, id" in one cell and "), $" in the next: without the column names nobody hears where one stops
const SEVERAL = /[,;](?!\d)/;

/**
 * Reads the tables of one answer, piece by piece: it remembers the column names, and a row with an
 * empty cell, or with several values in one cell, becomes "E prime : plus, 2 ; dollar, 3" (each value
 * with its column): an empty cell makes no sound, so "E prime, 2, 3" would not say where they go.
 * Returns the Markdown to say; anything that is not such a row comes back as it was.
 */
export function tableReader() {
  const lines = lineReader();
  let allCaps;                               // decided at the first name of the answer, and kept: a stream does not know what follows
  const reader = readRows(), table = {};
  return (md, lang, options = {}) => {
    md = endMarkers(md, table);              // (in a table: by what the rows before have shown of it)
    const line = lines(md, options);
    if (line === null) { if (!md) reader(md, lang, options); return ''; }
    return line + read(md, lang, options);
  };
  function read(md, lang, options) {
    const said = reader(md, lang, options);
    if (!options.dictation) return said;
    const first = allCaps === undefined;
    if (first && /[A-Z]/.test(mathsOf(md, !!options.proba).join(' ').replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}|\\[A-Za-z]+/g, ' '))) allCaps = !!options.plain;
    return allCaps ? (first ? ALL_CAPS_FIRST : ALL_CAPS) + said : said;
  }
}

// In front of a piece that starts a paragraph, or a line, after another one
const PARAGRAPH = '\uE0E4', NEW_LINE = '\uE0E5';
const NO_PROSE = /^\s*(?:#{1,6}\s|\||```|~~~|[-*+•–—]\s|\d+[.)]\s|\p{L}\)|\$\$|\\\[|\*\*[^*\n]*\*\*\s*:?\s*$|[-*_]{3})/u;
/**
 * In a language course the lines of a text count: a paragraph after a paragraph, the lines of a letter.
 * The chunker then hands '' for a blank line and '\n' for a new line; this gives what to put in front of
 * the next piece, or null for these signals.
 */
function lineReader() {
  let gap = 0, prose = false, ended = false;
  return (md, { prose: on = false, dictation = false }) => {
    if (!md.trim() || (on && /^[>\s]*$/.test(md))) { gap = md === '\n' ? Math.max(gap, 1) : 2; return null; }
    const text = md.replace(/^\s*(?:>\s?)+/, ''), before = prose, after = ended;
    if (gap || !prose) prose = !NO_PROSE.test(text);
    ended = /[.!?…][\s*_»”"’')\]]*$/.test(text);
    const said = on && dictation && gap && before && prose ? (gap > 1 && after ? PARAGRAPH : NEW_LINE) : '';
    gap = 0;
    return said;
  };
}
/** What names the row of a table: a formula, a letter, a number, a piece of code (not a word, which names itself). */
const ROW_NAME = /^\**(?:\$[^$]{1,60}\$|`[A-Za-z]['′]*`|[A-Z]{1,2}['′]*\d*|[A-Za-zα-ωΔΩ]['′]?[₀-₉ᵢⱼₖₙ]{1,3}['′*]{0,2}|[a-z]\d{1,2}|\d{1,4}|[01](?: [01]){1,3})\**$/;
/** The same without the numbers: $e_1$, $\\Delta_j$, `A`, O1 (not 3, nor $\\frac{1}{2}$). */
const namesRow = (c) => ROW_NAME.test(c) && /(?:^|[^\\A-Za-z])[A-Za-zα-ωΔΩ]|\\(?:Delta|alpha|beta|gamma|delta|epsilon|varepsilon|lambda|mu|pi|rho|sigma|theta|omega|varphi|phi)(?![A-Za-z])/.test(c);
/** [0 ; 10[, $[18\,000 ; 24\,000[$: a class of values. */
const isInterval = (c) => /^\**\$?\s*[[\]][^[\]]*[;,][^[\]]*[[\]]\s*\$?\**$/.test(c);
/** 3, A, W1, B', $S_1$, $sA$: a name so short that the one of its column goes in front of it. */
const BARE_NAME = /^\**[$`]?(?:\d{1,4}|[A-Za-z]|[A-Z]{1,2}\d{0,2}['′]{0,2}|[A-Z]_\{?[\dA-Za-z]\}?|(?=[^$]*\$)s?[A-Z]{1,8}t?)[$`]?\**$/;
/** "état" in front of "1", "objet" in front of "3": the first column, when it is one word for one thing. */
const rowWord = (h) => {
  const s = String(h || '').replace(/[*_]/g, '').trim();
  if (/^(?:n[°ºo]\.?|#)$/i.test(s)) return 'N°';
  return /^\p{L}{3,}$/u.test(s) && !/^(?:bases?|sym[bp]oles?|symbols?|total|noms?|names?)$/i.test(s) && (!/s$/i.test(s) || /^(?:mois|cas|processus|process|class|pass)$/i.test(s)) ? s : '';
};
/** a, $, D1, $x_1$, ε: a column that no word names. */
const isSignColumn = (h) => !!h && !/\p{L}{3}/u.test(h.replace(/\$[^$]*\$|`[^`]*`/g, ' '));
/** i \ c, $X \backslash Y$, De \ Vers: the corner of a table read both ways, what its rows are and what its columns are. */
const CORNER_NAME = String.raw`(\$[^$]{1,40}\$|[\p{L}\d](?:[\p{L}\d'’ _-]{0,30}[\p{L}\d'’])?)`;
const CORNER = new RegExp(String.raw`^${CORNER_NAME}( *)(\\\\?|∖|/)( *)${CORNER_NAME}$`, 'u');
const cornerOf = (cells) => {
  const sign = /\\(?:backslash|setminus)(?![A-Za-z])/;
  if (cells.slice(1).some((c) => sign.test(c))) return null;                         // A ∖ B next to B ∖ A: sets
  const one = cells[0].replace(/\*\*/g, '').replace(/^\$([^$]+?)\s*(?:\\(?:backslash|setminus)(?![A-Za-z])|\\\\)\s*([^$]+)\$$/, (_, a, b) => `$${a}$ \\ $${b}$`).replace(/^([^$]+?)\s*\\(?:backslash|setminus)(?![A-Za-z])\s*([^$]+)$/, (_, a, b) => `${a} \\ ${b}`);
  const m = CORNER.exec(one.trim());
  if (!m) return null;
  // i / c, when the other columns are named by a value or a letter (v / p is a ratio, Entrée/Sortie a title)
  if (m[3] === '/' && !(((m[2] && m[4]) || (m[1][0] === '$' && m[5][0] === '$')) && cells.slice(1).every((c) => !c || BARE_NAME.test(c) || TOTAL_ROW.test(c)))) return null;
  // AB \ CD above 00, 01, 11, 10: a Karnaugh map, its variables one after the other
  const map = cells.slice(1).every((c) => /^\**\$?[01](?: ?[01]){0,2}\$?\**$/.test(c));
  const name = (x) => (map && /^\$?(?:[A-Z](?:_\d|_\{\d\})?\s*){2,4}\$?$/.test(x) ? `$${x.match(/[A-Z](?:_\d|_\{\d\})?/g).join('\\ ')}$` : /^\p{L}['′]?\d{0,2}$/u.test(x) ? `$${x}$` : x);
  return [name(m[1]), name(m[5])];
};
// The columns whose cells are lists or strings: always with their names
const SETS_COLUMN = /^\**(?:premiers?|suivants?|first|follow)(?![\p{L}])/iu, STACK_COLUMN = /^\**(?:piles?|stack)\**$/i;
// 4 (A), $\\infty$ (B), 20 (4): a length and where it comes from, a quantity and its cost
const IN_BRACKETS = /^(?:(\$[^$]{1,40}\$|[^\s()$`|]{1,8}) |(\d{1,5}(?:[.,]\d+)?))\((\$[^$]{1,30}\$|[A-Z]\d?|\d{1,5}(?:[.,]\d+)?)\)$/;
const TOTAL_ROW = /^\**(?:sous-)?(?:total|totaux|somme|sum|totals)(?![\p{L}])/iu;
/** AC, BDE: letters in the order of the alphabet, with or without the marks of a state (not OK, ACC nor AFN). */
const isStateSet = (cell) => {
  const run = (/^[^A-Za-z$`]*([A-Z]{2,6})[^A-Za-z$`]*$/.exec(cell) || [])[1];
  return !!run && !/^(?:AFN|NO)$/.test(run) && run.split('').every((c, k) => !k || c > run[k - 1]);
};
function readRows() {
  let head = null, body = false;
  // which columns hold bits (0 the names of the rows, then all the others), the letters said alone in this table
  let bitColumns = [false, false], letters = new Set(), naming = false, corner = null;
  return (md, lang, { grammar = false, caps, plain = false, dictation = false, vertices, size = 0 } = {}) => {
    const say = SAID[String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'];
    if (dictation) caps = new Set(plain ? '' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    // (a column A next to a column a)
    if (caps && caps.size && /^\s*\|/.test(md)) md = md.replace(/(\|\s*(?:(?:→|->|\*)\s*)*)([A-Z])(?=\s*\|)/g, (all, pre, c) => (caps.has(c) ? `${pre}$${c}$` : all));
    // a table of keys or operators: a sign alone in its cell is what the cell says
    if (/^\s*\|/.test(md)) md = md.replace(/(\|\s*)(?:\\([*^_~\\])|([*^_~]))(?=\s*\|)/g, (_, pre, a, b) => `${pre}\`${a || b}\``);
    let cells = rowCells(md);
    if (!cells) { head = null; body = false; bitColumns = [false, false]; letters = new Set(); naming = false; corner = null; return md; }
    // the column "Arête" of Kruskal's table: AB is an edge; "Arc", "Chemin", "Chaîne": sA, ABDF, sABt
    if (vertices && head && (EDGE_WORDS.test(head.join(' ')) || PATH_WORDS.test(head.join(' '))) && cells.some((c) => NAMED_PATH.test(c))) {
      const edges = EDGE_WORDS.test(head.join(' '));
      cells = cells.map((c, k) => c.replace(NAMED_PATH, (all, a, x, b) => (
        (edges && /^[A-Z]{2}$/.test(x)) || ((EDGE_WORDS.test(head[k] || '') || PATH_WORDS.test(head[k] || '')) && !CAPITAL_WORDS.test(x)) ? `${a}$${x}$${b}` : all)));
      md = `| ${cells.join(' | ')} |`;
    }
    // the state AC of a minimal automaton: the states A and C together, not a word
    if (grammar && body && head && (STATE_COLUMN.test(head[0]) || STATE_COLUMN.test(head[1] || 'x')) && cells.some(isStateSet)) { cells = cells.map((c) => (isStateSet(c) ? c.replace(/[A-Z]+/, (x) => `$${x.split('').join('\\ ')}$`) : c)); md = `| ${cells.join(' | ')} |`; }
    // 1-2 under "Arc" or "Tâche": its two ends
    if (vertices && cells.some((c) => TWO_ENDS.test(c))) {
      const names = head || cells;
      cells = cells.map((c, k) => (TWO_ENDS.test(c) && NUMBERED_ROWS.test(names[head ? k : 0] || '') ? sayNumbered(c, say.dash) : c));
      md = `| ${cells.join(' | ')} |`;
    }
    if (cells.some((c) => IN_BRACKETS.test(c))) { const letter = (x) => (/^[A-Z]$/.test(x) ? `$${x}$` : x); cells = cells.map((c) => c.replace(IN_BRACKETS, (_, a, b, x) => `${letter(a || b)} ${say.inBrackets} ${letter(x)}`)); md = `| ${cells.join(' | ')} |`; }
    if (!TABLE_RULE.test(md)) {
      // two rules in one cell of a parsing table
      const now = writtenCells(cells, dictation).map((c) => (grammar && dictation ? c.replace(/(\$|`)\s*\/\s*(?=[$`])/g, (_, end) => `${end}, ${say.sameCell}, `) : c));
      if (now.some((c, k) => c !== cells[k])) { cells = now; md = `| ${now.join(' | ')} |`; }
    }
    if (TABLE_RULE.test(md)) { body = !!head; return md; }
    if (!head) {
      head = cells;
      naming = cells.slice(1).some((c) => SETS_COLUMN.test(c)) || (!dictation && cells.length > 2 && cells.some((c) => STACK_COLUMN.test(c)));
      // |x| + |y|: no table
      if (cells.length < 2 || cells.every((c) => !c) || (!/^\s*\|\s/.test(md) && cells.some((c) => /^[-+−–×·*/=<>≤≥≠∪∩,.]/.test(c)))) return md;
      corner = cornerOf(cells);
      const names = corner ? [say.rowsCols.replace('{a}', () => corner[0]).replace('{b}', () => corner[1]), ...cells.slice(1)] : cells;
      const count = size && say.rows[size > 1 ? 1 : 0].replace('{n}', size);      // (known when the whole table is there)
      return `${(!size ? say.columns : dictation ? say.tableToWrite : say.table).replace('{n}', cells.length).replace('{r}', count)} : ${names.map((c) => (IS_DOT.test(c) ? say.charDot : signCell(c, grammar) || say.none)).join(' ; ')}`;
    }
    if (!body) return md;
    // a dash is an empty cell, unless it is the minus of a sign table
    const signs = !grammar && (cells.some((c) => /^(?:\$?\+\$?|\$-\$)$/.test(c)) || /signe|\bsign\b|[A-Za-z]['’′]?\([xtn]\)/i.test(cells[0]) && cells.some((c) => c === '-'));
    if (signs) { md = md.replace(/\|\s*([-–−+])\s*(?=\|)/g, (_, c) => `| $${c === '+' ? '+' : '-'}$ `); cells = rowCells(md); }
    const first = grammar && STATE_COLUMN.test(head[0]) ? stateName(cells[0], getLocale(lang).grammar) : signs ? cells[0] : signCell(cells[0], grammar);
    // the marks may also stand in a second column of states ("AFN | AFD | a | b")
    const rest = cells.slice(1).map((c, k) => (grammar && k === 0 && c && head[1] && STATE_COLUMN.test(head[1]) ? stateName(c, getLocale(lang).grammar) : signs ? c : signCell(c, grammar)));
    // (a dash is said to someone who writes: toSpeakable takes it out for the others)
    const dash = (c) => !signs && /^[-–—]$/.test(c);
    const gaps = rest.map((c) => !dash(c) && (!c || (!signs && EMPTY_CELL.test(c))));
    const filled = gaps.lastIndexOf(false), nameless = !first || (!signs && EMPTY_CELL.test(first) && !dash(first));
    if (filled < 0 && nameless) return '';
    // only the last cells empty (the "Rapport" of a simplex row): the order still says it all
    const few = gaps.filter(Boolean).length * 2 <= rest.length;
    // "état 1 : 1 ; 2"; to write it: "ligne C indice 1 : 4 ; 7 ; vide ; 6"
    const word = first === cells[0] && BARE_NAME.test(first) ? rowWord(corner ? corner[0] : head[0]) : '';
    // (in a table read both ways the row says that it is one: "ligne 0 : 0,1 ; 0,2")
    const label = word ? `${word} ${first}` : (dictation || corner) && rest.length > 1 && ROW_NAME.test(first) ? say.row.replace('{x}', () => first) : dash(first) ? say.dash : first || say.none;
    const several = rest.length > 1 && rest.some((c) => SEVERAL.test(c.replace(/\$[^$]*\$/g, '')));
    const named = rest.some((c, k) => !gaps[k] && !dash(c)) && (naming || several || (rest.length > 1 && (!few || (dictation ? nameless || TOTAL_ROW.test(first) : gaps.slice(0, filled + 1).includes(true)))));
    // a pile and what is left to read: the first cell is no name
    const stack = STACK_COLUMN.test(head[0]);
    if (named) {
      naming = true;
      // (a column with no name: its cell only)
      const cell = (c, k) => `${head[k] ? `${isSignColumn(head[k]) ? say.column.replace('{x}', () => (IS_DOT.test(head[k]) ? say.charDot : signCell(head[k], grammar))) : head[k]} : ` : ''}${dash(c) ? say.dash : c}`;
      const said = rest.map((c, k) => (gaps[k] ? '' : cell(c, k + 1))).filter(Boolean).join(' ; ');
      return stack && first ? `${cell(first, 0)} ; ${said}` : nameless ? said : `${label} : ${said}`;
    }
    if (stack) return [first || say.none, inOrder(rest, gaps, dash, say)].join(' ; ');
    // "E indice 1 : 1 ; 0 ; 4": with a comma only, the name and the first value would be heard as 1,1
    if ((dictation || corner) && rest.length > 1 || word || first !== cells[0] || namesRow(first) || isInterval(first) || nameless || gaps.includes(true) || rest.some(dash)) return `${label} : ${inOrder(rest, gaps, dash, say)}`;
    return rest.every((c, k) => c === cells[k + 1]) ? md : `| ${[first, ...rest].join(' | ')} |`;
  };
  // the cells one after the other; the dashes and the empty cells are said, and counted from three in a row
  function inOrder(rest, gaps, dash, say) {
    const out = [];
    for (let k = 0, n; k < rest.length; k += n) {
      const same = dash(rest[k]) ? (j) => dash(rest[j]) : gaps[k] ? (j) => gaps[j] : null;
      n = 1;
      if (!same) { out.push(rest[k]); continue; }
      while (k + n < rest.length && same(k + n)) n += 1;
      if (gaps[k] && k && n > 1 && k + n === rest.length) out.push(say.restNone);
      else if (n > 2) out.push((gaps[k] ? say.empties : say.dashes).replace('{n}', n));
      else for (let j = 0; j < n; j++) out.push(gaps[k] ? say.none : say.dash);
    }
    return out.join(' ; ');
  }
  // to write them: 00, 01, 11, 10 digit by digit; the names A, C and the edge AC of a graph are capitals, not words
  // (00, 01, 11, 10 for everyone: "onze" is no pair of bits)
  function writtenCells(cells, writing) {
    cells.forEach((c, k) => { if (/^0[01]{1,3}$/.test(c)) bitColumns[k && 1] = true; });
    if (!writing) return cells.map((c, k) => (bitColumns[k && 1] && /^[01]{2,4}$/.test(c) ? c.split('').join(' ') : c));
    const list = /^[A-Z](?:\s*[,;-]\s*[A-Z])*$/;
    for (const c of cells) if (list.test(c)) for (const x of c.match(/[A-Z]/g)) letters.add(x);
    return cells.map((c, k) => (bitColumns[k && 1] && /^[01]{2,4}$/.test(c) ? c.split('').join(' ')
      : /^[A-Z]{2}$/.test(c) && letters.has(c[0]) && letters.has(c[1]) ? `$${c[0]}\\ ${c[1]}$`
      : list.test(c) && c.length > 1 && !c.includes('-') ? c.replace(/[A-Z]/g, '$$$&$$') : c));
  }
}

/** A part that tells how to write and isn't written itself ("Lettres en majuscules."): all of it is an aside. */
const helper = (text, pause) => ({ text, slow: true, pause, asides: [text] });
/** "Tableau à écrire : 3 colonnes, les titres et 2 lignes.": not written, but the lines of the table are drawn meanwhile. */
const TABLE_SIZE = /^(?:Tableau à écrire|Table to write)\s?: (\d+) (?:colonnes?, les titres et|columns?, the headings and) (\d+|une?|one)[^.:]*[.:]?$/;
/** Names in each part the words that nobody writes ("(signe C avec un trait dessous)"), so that they can be said faster. */
function withAsides(parts, base) {
  return parts.map((p) => {
    if (p.asides) return p;
    const table = TABLE_SIZE.exec(p.text);
    if (table) return { ...p, asides: [p.text], pause: p.pause && Math.min(12, 3 + Number(table[1]) + (Number(table[2]) || 1)) };
    const found = p.text.match(asidesIn(base));
    return found ? { ...p, asides: [...new Set(found)] } : p;
  });
}

export function spokenParts(md, lang, options = {}) {
  const line = String(md || '')[0];
  if (line === PARAGRAPH || line === NEW_LINE) {
    const said = SAID[String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'][line === PARAGRAPH ? 'paragraph' : 'newLine'];
    const parts = spokenParts(md.slice(1), lang, options);
    return parts.length ? [helper(said, 1), ...parts] : parts;
  }
  const mark = String(md || '')[0], plain = mark === ALL_CAPS || mark === ALL_CAPS_FIRST;
  const parts = partsOf(plain ? md.slice(1) : md, lang, { ...options, plain });
  const text = SAID[String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'].allCapsNote;
  return mark === ALL_CAPS_FIRST && parts.length ? [helper(text, 0.5), ...parts] : parts;
}

function partsOf(md, lang, { dictation = false, proba, logic, grammar, network, vertices, caps, plain, decimals, bits, prose, program, codeVoice = 'answer', shapes = false, termVoice } = {}) {
  const data = graphSource(md), graph = data != null && graphSpeech(data, lang);
  // (its lines, as a list, when it can't be drawn)
  if (data != null && !graph) return graphLines(data).split('\n').flatMap((line) => spokenParts(line, lang, { dictation, proba, logic, grammar, network, vertices, caps, plain, decimals, bits, prose, program, codeVoice, shapes, termVoice }));
  const drawing = graph || umlSpeech(md, lang, { dictation, voices: codeVoice });
  if (drawing) {                                                     // a UML diagram or a graph: how to draw it, a step at a time
    // the formulas of a graph are those of the answer: said the same way
    const how = graph ? { proba, logic, grammar, network, vertices, caps, plain, decimals, bits } : {};
    // (someone who writes hears every capital, there too)
    if (graph && dictation && !plain) how.caps = new Set([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', ...[...(caps || [])].filter((c) => c[0] === '\\')]);
    return drawing.flatMap((step) => {
      const parts = spokenParts(step, lang, { ...how, dictation: false, codeVoice, shapes, termVoice });
      const text = parts.map((p) => p.text).join(' ');
      const one = { text, slow: dictation, pause: dictation ? writingPause(text, {}) : 0 };
      const asides = [...new Set(parts.flatMap((p) => p.asides || []))];
      if (asides.length) one.asides = asides;
      if (parts.some((p) => p.segments)) one.segments = parts.flatMap((p) => p.segments || [{ text: p.text, lang: String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en' }]);
      return one;
    });
  }
  if (/[✗✘✕✖✓✔]/.test(md)) md = md.replace(/`[^`]*`|\$[^$]*\$|[✗✘✕✖✓✔]/g, (c) => (c.length > 1 ? c : SAID[String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'][/[✓✔]/.test(c) ? 'tick' : 'cross']));
  md = readyMaths(md, proba, prose);                                                  // (a formula in a ```latex block isn't dictated as code)
  const base = String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  const said = sayLongNumbers(speakable(md, lang, { dictation, proba, logic, grammar, network, vertices, caps, plain, decimals, bits, prose, program, codeVoice, shapes, termVoice, breaks: dictation }), base, dictation ? GLUE : ' ');
  let parts;
  if (!dictation) parts = splitSpoken(said, 300).map((text) => ({ text, slow: false, pause: 0 }));
  else if (/^\s*```/.test(String(md || ''))) {
    parts = splitSpoken(said.split(GLUE).join(' '), 1).flatMap((line) => line.split(BREAK)).map((t) => t.trim()).filter(Boolean).map((text) => ({ text, slow: true, pause: writingPause(stripVoices(text), { code: true }) }));
  } else {
    const mathShare = mathShareOf(md);
    parts = dictationGroups(said, lang).flatMap((group) => {
      const text = group.replace(BOLD_MARKS, ''), one = { text, slow: true, pause: writingPause(stripVoices(text), { mathShare }) };
      if (text === group) return [one];
      return [one, ...(group.match(/\uE0E2[^\uE0E2\uE0E3]+\uE0E3/g) || []).map((w) => {
        const letters = spelled(w.slice(1, -1), base);
        return { text: letters, slow: true, pause: writingPause(letters, { code: true }) };
      })];
    });
  }
  if (!/[]/.test(said)) return withAsides(parts, base);
  const voiced = voiceSegments(parts.map((p) => p.text), base);
  return withAsides(parts.map((p, k) => (voiced[k].segments
    ? { ...p, text: voiced[k].text, segments: voiced[k].segments }
    : { ...p, text: voiced[k].text })), base);
}

const isRow = (md) => /^\s*\|/.test(md || '') && !!rowCells(md);
/**
 * What is said for each piece of an answer: [{ md, parts }]. A table is held back until its last row is there, so that
 * its size is said before it, and its end after it: someone who writes knows what to draw, and when it is finished.
 */
export function answerReader() {
  const row = tableReader();
  let table = [];
  const read = (md, lang, options, size) => ({ md, parts: spokenParts(row(md, lang, { ...options, size }), lang, options) });
  const close = (lang, options) => {
    const rows = table;
    table = [];
    const size = TABLE_RULE.test(rows[1] || '') ? rows.slice(2).filter((r) => rowCells(r).some((c) => c)).length : 0;
    const out = rows.map((md) => read(md, lang, options, size));
    const last = out.filter((p) => p.parts.length).pop();
    if (size && last && rowCells(rows[0]).length > 1) {
      const text = SAID[String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'].endTable;
      last.parts = [...last.parts, options.dictation ? helper(text, 0.5) : { text, slow: false, pause: 0 }];
    }
    return out;
  };
  return (pieces, lang, options = {}, final = true) => {
    const out = [];
    for (const md of pieces) {
      if (isRow(md)) { table.push(md); continue; }
      out.push(...close(lang, options), read(md, lang, options));
    }
    return final ? [...out, ...close(lang, options)] : out;
  };
}

/** What the data of a ```graph block is read as: what it is, then each step to draw it. Null when it can't be drawn. */
function graphSpeech(data, lang) {
  const base = String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en', model = parseGraph(data, base);
  return model && announced([graphIntro(model, base), ...graphSteps(model, base).map((s) => s.text)], base);
}

/** "Dessin à faire : …" before the steps of a drawing, "Fin du dessin." after the last one (in the same piece: the picture follows the pieces). */
function announced(steps, base) {
  const say = SAID[base], last = steps.length - 1;
  return steps.map((text, k) => `${k ? '' : `${say.toDraw}${base === 'fr' ? ' : ' : ': '}`}${text}${k && k === last ? ` ${say.endDrawing}` : ''}`);
}

/** What a ```plantuml block is read as: what it is, then each step to draw it. Null for any other text. */
function umlSpeech(md, lang, how) {
  const source = umlSource(md);
  const model = source && parseUml(source);
  if (!model) return null;
  const base = String(lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  // "1..*" is written as it is: the signs are said, not what they mean
  const signs = (t) => t.replace(/`(\w+|\*)\.\.(\w+|\*)`/g, (_, a, b) => `${a} ${base === 'fr' ? 'point point' : 'dot dot'} ${b === '*' ? star : b}`).replace(/`\*`/g, star);
  const star = base === 'fr' ? 'étoile' : 'star';
  return announced([umlIntro(model, base), ...umlSteps(model, base, { ...how, spoken: true }).map((s) => signs(s.text))], base);
}

/** True when the text still contains something a speech engine would read badly. */
export function looksUnspeakable(text) {
  return /\\[a-zA-Z]+|\$[^$\s][^$]*\$|[\^_]\{|\*\*|^#{1,6}\s|```/m.test(String(text || ''));
}
