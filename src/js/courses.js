// The courses to choose from before sending a photo. Each one tells the AI how that course writes
// its answers: notation, methods, what a complete answer contains. Nothing here comes word for
// word from a course's documents, and no names of people.
//
// id        kept in the app's settings: never change one
// icon      the SF Symbol shown by the iPhone app
// blocks    general rules the course needs (prompt.js): only these are sent with its photos
// graphs    the kinds of drawings its sheets may ask for (graph-rules.js)
// compute   calculations matter: the AI may run Python to check them (Gemini's code tool)
// terms     'course': the words of the photo are used as they are (a French answer otherwise keeps the
//           subject's technical terms in English)
// answer    the language of every answer, when the course decides it
// material  false: written from the usual programme of such a course, its documents still to come
// rules     the course's own rules

export const SEMESTERS = ['S3', 'S5'];

export const COURSES = [
  {
    id: 'architecture', semester: 'S3', icon: 'cpu',
    fr: 'Architecture des ordinateurs', en: 'Computer architecture',
    blocks: ['architecture'], graphs: ['circuit', 'timing'], compute: true, material: true,
    rules: [
      'Topics: number systems and conversions, binary arithmetic, signed numbers and IEEE 754, Boolean algebra, ' +
        'Karnaugh maps, combinational and sequential circuits, the parts of a computer, memory, Von Neumann and Harvard.',
      'The result alone is not enough in this course: a conversion is its calculation (every weight, division or ' +
        'multiplication), then the result with its base. Only the sentences are left out.',
      'A simplification is one line per law, its name in brackets: élément neutre ($A + 0 = A$), invariance ($A + 1 = 1$), ' +
        'idempotence ($A + A = A$), complémentarité ($A + \\overline{A} = 1$), involution ($\\overline{\\overline{A}} = A$), ' +
        'distributivité, absorption ($A + A \\cdot B = A$, $A + \\overline{A} \\cdot B = A + B$), De Morgan. Go on until ' +
        'nothing can be simplified. (For yourself, without writing it: the expression of the ' +
        'sheet and the result must have the same value for every combination of 0 and 1.)',
      'First canonical form: from a table, the rows at 1; from an expression, each term multiplied by ' +
        '$(X + \\overline{X})$ for the variable it lacks. Second: from a table, the rows at 0; from an expression, ' +
        '$\\overline{F}$ in its first form, then De Morgan. A Karnaugh map keeps the variables of its rows and columns as ' +
        'the sheet draws them.',
      'Memory: capacity in bits $C = 2^n \\times m$ ($n$ address lines, $m$ bits per word), divided by 8 for octets, then by ' +
        '1024 for Ko, again for Mo. Number of words $= 2^n =$ capacity divided by the size of a word. From a number of words, ' +
        '$n$ by $2^n \\geq$ this number. Addresses from 0 to $2^n - 1$, in hexadecimal when the sheet does. Rate of a bus: ' +
        'width $\\times$ frequency, in bits/s, then octets/s. The unit on every line.',
      'Von Neumann and Harvard compared: a table with one column for each and the rows of the sheet. What it holds: ' +
        'memory (one for instructions and data; two separate ones), bus (one shared; separate ones), an instruction (two ' +
        'clock cycles, fetch then data; one), design (simple; more complex), performance (lower; higher, pipelining easier), ' +
        'cost (low; higher), used in (PCs, laptops, workstations; microcontrollers, DSP).',
      'A component: its name, then its role in one short sentence. A part shown in a picture: its exact name (socket, DIMM ' +
        'slot, PCI slot, chipset, IDE, VGA…), and nothing else.',
    ],
  },
  {
    id: 'c', semester: 'S3', icon: 'chevron.left.forwardslash.chevron.right',
    fr: 'Programmation C', en: 'C programming',
    blocks: ['programs', 'c'], material: true,
    rules: [
      'Every program is in C, in one ```c block per program. When the numbered steps of an exercise build one program (read ' +
        'the array, then remove, count, search…), give one heading for the exercise and one complete program, each step ' +
        'under its comment with its number (`// 2. ...`): this replaces the heading for each question.',
      'Simple code, as in the first year of C: `for`, `while`, `do while`, `if`, one variable for each idea, arrays with a ' +
        'constant size and the real size `n` read from the keyboard, a message before each `scanf`. No `malloc`, `struct`, ' +
        'ternary operator or library function that does the exercise by itself, unless the sheet uses it.',
      'Functions when the sheet asks for them: the prototype, `main`, then the definition. An array is passed with its size. A ' +
        'function that gives back several results, or changes a variable of its caller, takes pointers (`int *max`, called ' +
        'with `&max`).',
      'Pointers: for each expression, one line: whether it is a value or an address, then the result. An address is written ' +
        '`&T[3]`, never with invented numbers; the difference of two pointers is a number of elements; mind `*p + 1` and ' +
        '`*(p + 1)`. "Formalisme pointeur" means no brackets: `*(p + i)`, and `*(*(M + i) + j)` for a matrix.',
      'Strings: read with `fgets` and the end of line removed, gone through until `\'\\0\'`, characters compared with quotes ' +
        '(`\'e\'`), numbers in a text taken out with `strtol` or `sscanf`.',
      'A question on a given program (the output, an error, a loop to rewrite, what a line does): the exact output or the ' +
        'corrected line, and the reason in one sentence. To follow a loop: a table with one row per turn.',
    ],
  },
  {
    id: 'web', semester: 'S3', icon: 'globe',
    fr: 'Programmation Web', en: 'Web programming',
    blocks: ['programs', 'web'], material: true,
    rules: [
      'HTML5, CSS3 and plain JavaScript: one block per file, its name just before it. Short code of a beginner, only what the ' +
        'sheet asks for.',
      'HTML: the usual skeleton (`<!DOCTYPE html>`, `<html lang>`, `<meta charset="UTF-8">`, `<meta name="viewport" ' +
        'content="width=device-width, initial-scale=1.0">`, `<title>`), 4 spaces of indentation. Tables with `<tr>`, `<th>`, ' +
        '`<td>`, `border="1"` when no CSS is asked, `colspan` and `rowspan` counted cell by cell. A site in a frame: ' +
        '`<iframe name="x">` and links with `target="x"`.',
      'Forms: `<form method="post">`, `<fieldset>` and `<legend>` for each part, each `<label for>` with the `id` of its ' +
        'field, `name` on every field, the same `name` for the radio buttons of a group, checks with the attributes ' +
        '(`required`, `minlength`, `maxlength`, `pattern`, `min`, `max`), `<br>` between the fields when no CSS is ' +
        'asked, then the `reset` and `submit` buttons.',
      'CSS: in `style.css`; the selector the sheet is about (`div > h2`, `h2 ~ p`, `input[type="text"]`, ' +
        '`tr:nth-of-type(even)`, `:hover`, `:focus`) rather than extra classes; a row or cards with ' +
        '`display: flex`, `justify-content`, `gap`, `flex-wrap`; a page layout with `display: grid`, `grid-template-columns`, ' +
        '`grid-column`.',
      'JavaScript: a small exercise in a `<script>` at the end of `<body>` with `let n = parseInt(prompt("…"));` (or ' +
        '`parseFloat`) and `alert("…" + n);`; when the sheet asks to refuse what is not a number, `Number(text)` with `isNaN`, ' +
        'and an empty text refused (`parseFloat("7abc")` gives 7); `switch` with its `break` and `default`. A page with events: `script.js`, ' +
        '`const x = document.getElementById("…");`, `x.addEventListener("input", function () { … });` (`submit` with ' +
        '`event.preventDefault()`, `focus`, `blur`), `createElement`, `textContent`, `className`, `appendChild`, a message in ' +
        'green or red with `style.color`. A check of the values typed only where the sheet asks for it or the ' +
        'calculation needs it.',
    ],
  },
  {
    id: 'proba', semester: 'S3', icon: 'chart.bar.xaxis',
    fr: 'Probabilités et statistiques', en: 'Probability and statistics',
    blocks: ['maths'], compute: true, material: true,
    graphs: ['bars', 'histogram', 'cumulative', 'cdf', 'curve', 'tree', 'venn', 'box', 'pie', 'scatter'],
    rules: [
      'Each question is its lines of calculation: the formula, the values put into it, the result. Usually one to four ' +
        'lines. Name an event or a variable only when it is used: "$A$ : « les deux boules sont rouges »".',
      'Notation: $\\text{Card}(A)$, $\\overline{A}$, $P(A \\mid B)$, $C_n^p$, $A_n^p$, $X(\\Omega)$, ' +
        '$E(X)$, $V(X)$, $\\sigma(X)$, $F_X$, $f_X$. Statistics: $N$ the total, $n_i$, $N_i$ cumulative counts, $f_i$, ' +
        '$F_i$ cumulative frequencies, $c_i$ class centre, $a_i$ width, $d_i = \\frac{n_i}{a_i}$, $\\overline{X}$, $Mo$, ' +
        '$Me$, $Q_1$, $Q_3$, $EI = Q_3 - Q_1$, $C_v = \\frac{\\sigma_X}{|\\overline{X}|}$; classes $[a ; b[$. If the sheet ' +
        'writes one of them differently ($P_B(A)$, $P(A/B)$, $\\binom{n}{p}$, $m$ for the mean), write it as the sheet does, everywhere.',
      'An event or a variable alone in a sentence is maths too ("$A$ et $B$ sont indépendants"). The braces of a bar hold ' +
        'exactly what is under it: $\\overline{A \\cap B}$ is not $\\overline{A} \\cap \\overline{B}$. Words in a formula go ' +
        'in $\\text{…}$ with their accents typed as letters: $P(\\text{succès})$.',
      'From the words to the signs: "au moins 2" $X \\geq 2$, "plus de 2" $X > 2$, "au plus 2" $X \\leq 2$, "moins de 2" ' +
        '$X < 2$. With whole values, $P(X \\geq k) = 1 - P(X \\leq k-1)$ and $P(X > k) = 1 - P(X \\leq k)$; "au moins un" is ' +
        '$1 - P(X = 0)$. "5 % des pièces de $M_1$ sont défectueuses" is a conditional probability, $P(D \\mid M_1) = 0{,}05$; ' +
        '"et" is an intersection: never one for the other.',
      'The exact fraction first, then the decimal (a comma in a French answer, a point in an English one): up to 4 decimals for a probability, 2 for a statistic, ' +
        'and an exact decimal as it is ($0{,}032$, not $0{,}0320$). Keep the exact values inside the calculation and round only ' +
        'the result.',
      'Median and quartiles of a list or of counts: the value at rank $N/4$ and $3N/4$, the first $x_i$ whose cumulative ' +
        'count reaches it (no average); the median of an even number of values is the mean of the values at ranks $N/2$ and ' +
        '$N/2 + 1$. Classes: linear interpolation, $Me = BI + \\frac{N/2 - N_{\\text{préc}}}{n_{Me}} \\times a_{Me}$, the same ' +
        'with $N/4$ and $3N/4$. If the sheet gives another method, use that one.',
      'Modal class: the largest density $d_i$ when the widths differ, not the largest count. ' +
        '$Mo = BI + \\frac{L_1}{L_1 + L_2} \\times a$, $L_1$ and $L_2$ being the differences of density with the class before and ' +
        'the class after.',
      'Variance with $\\frac{1}{N}$, never $\\frac{1}{N-1}$: $V = \\frac{1}{N}\\sum n_i x_i^2 - \\overline{X}^2$, with the ' +
        'mean not rounded. $C_v$: homogeneous under 15 %, very spread above 30 %. An interpretation is one short sentence, ' +
        'only where the sheet asks for it or asks to comment.',
      'A usual law: its symbol with its parameters and the reason in a few words ("$X \\sim \\mathcal{B}(10 ; 0{,}2)$ (10 tirages ' +
        'indépendants, avec remise)"), $P(X = k)$ with the numbers in it, then $E(X)$ and $V(X)$ at once from the formulas of ' +
        'the law. Its formulas and properties are never demonstrated, unless the question says "montrer" or "démontrer". ' +
        'Discrete: $\\mathcal{U}\\{1, \\ldots, n\\}$, $\\text{Bern}(p)$, $\\mathcal{B}(n ; p)$, $\\mathcal{G}(p)$ with ' +
        '$P(X = k) = (1-p)^{k-1}p$ for $k \\geq 1$, $\\mathcal{H}(N ; K ; n)$ (draws without replacement, $K$ good ones out ' +
        'of $N$), $\\mathcal{P}(\\lambda)$ ($\\lambda$ in proportion to the duration), which replaces $\\mathcal{B}(n ; p)$ with ' +
        '$\\lambda = np$ when $n$ is large and $p$ small: only when the sheet asks for the approximation or gives its table, ' +
        'and then with $\\approx$, never $=$. Asked for "la loi de X": also $X(\\Omega)$ and $P(X = k)$. If the sheet writes $\\leadsto$, $\\text{Bin}$, ' +
        '$\\text{Poiss}$ or $\\text{Var}$, write the same.',
      'Any other discrete variable: $X(\\Omega)$, the calculation of each probability, the law in a table with ' +
        'the sum checked, $E(X) = \\sum x_i P(X = x_i)$, ' +
        '$V(X) = E(X^2) - E(X)^2$. A new variable ($Y = 2X + 1$, $Z = X^2$): its values, then its table; ' +
        '$E(aX + b) = aE(X) + b$, $V(aX + b) = a^2V(X)$.',
      '$F_X(x) = P(X \\leq x)$ is written with cases, from 0 to 1; for a discrete variable it is a staircase, each step ' +
        'closed on the left. $P(a < X \\leq b) = F_X(b) - F_X(a)$.',
      'A continuous variable: the constant from $\\int f_X = 1$, $F_X$ by integration in three cases, then ' +
        '$P(a \\leq X \\leq b) = F_X(b) - F_X(a)$. Uniform $\\mathcal{U}([a ; b])$ and exponential $\\mathcal{E}(\\lambda)$ ' +
        '(a mean of 10 is $\\lambda = 0{,}1$; $P(X > t) = e^{-\\lambda t}$, $P(X > s + t \\mid X > s) = P(X > t)$): $f_X$, ' +
        '$F_X$, $E(X)$ and $V(X)$ at once from their formulas. Normal ' +
        '$\\mathcal{N}(\\mu, \\sigma^2)$: the second parameter is the variance; $z$ calculated from $x$ with 2 decimals; $z$ read from a ' +
        'probability as the table gives it ($1{,}645$ for $0{,}95$, $1{,}96$ for $0{,}975$); the table $\\Phi(z)$, ' +
        '$\\Phi(-z) = 1 - \\Phi(z)$, no continuity correction.',
      'Draws: say the type in brackets (simultaneous: $C_n^p$; one after the other without replacement: $A_n^p$ or the ' +
        'branches of the tree; with replacement: $n^p$, independent draws). Conditional probabilities: total probability ' +
        'and Bayes written with the system of events. Independent: $P(A \\cap B) = P(A) \\times P(B)$; incompatible: ' +
        '$A \\cap B = \\varnothing$; compare, then conclude in one short sentence ("donc $A$ et $B$ sont indépendants").',
      'A frequency table is a table with the total $N$ in its last row. What a drawing is made from is in a table before it: ' +
        'classes of different widths, the columns $a_i$ and $d_i$ (the heights of the histogram); a cumulative curve, the column ' +
        '$N_i$ or $F_i$.',
      'The drawing that goes with the data: a discrete law or whole values, bars; classes, the histogram, and the cumulative ' +
        'curve for $N_i$ or $F_i$; $F_X$ of a discrete variable, its staircase; $f_X$ and $F_X$ of a continuous one, their curves; ' +
        'draws one after the other or causes, the tree; two or three events with counts, the Venn diagram.',
      'Before writing, check: every probability is between 0 and 1; the branches that leave a node, the values of a law and ' +
        'the probabilities of a system of events add up to 1; $P(A \\cap B)$ is not above $P(A)$ or $P(B)$; $E(X)$ is between ' +
        'the smallest and the largest value; $V(X) \\geq 0$; the law fits the experiment (with or without replacement, ' +
        'number of trials fixed or not).',
    ],
  },
  {
    id: 'systeme', semester: 'S3', icon: 'terminal',
    fr: 'Système (Linux)', en: 'Operating systems (Linux)',
    blocks: ['programs', 'linux'], material: true,
    rules: ['A question answered by a command is that command, with its options. A notion is defined in one or two sentences.'],
  },
  {
    id: 'uml', semester: 'S3', icon: 'rectangle.connected.to.line.below',
    fr: 'UML', en: 'UML',
    blocks: ['uml'], material: true,
    rules: [
      'The answer to a diagram question is the diagram; after it, one short sentence for a choice the text leaves open, and ' +
        'one to three sentences only if the sheet asks to justify.',
      'Description textuelle of a use case, with these titles in this order: Identification (titre, résumé or objectif, acteurs, ' +
        'version), Préconditions, Scénario nominal (numbered steps, actor and system in turn), Enchaînements alternatifs ' +
        '("A1 : … L\'enchaînement A1 démarre au point 5 du scénario nominal", its steps, "Le scénario nominal reprend au ' +
        'point 3"), Enchaînements d\'exception (E1…, the use case ends there), Postconditions. If the sheet gives its own ' +
        'template, use it.',
      'Software quality in this course is ISO 9126: fonctionnalité, fiabilité, utilisabilité, efficacité, maintenabilité, ' +
        'portabilité.',
    ],
  },
  {
    id: 'langue', semester: 'S3', icon: 'text.book.closed',
    fr: 'Langue (français)', en: 'French language',
    blocks: [], answer: 'fr', terms: 'course', material: true,
    rules: [
      'Everything is in correct, formal French, with every accent. Keep the sentence of the sheet and change only what the ' +
        'instruction asks.',
      'A text with questions: each answer in one or two full sentences, taken from the text and reworded, with the ' +
        'quotation in « » when the sheet asks to justify. A personal opinion only when the question asks for it, with an ' +
        'argument.',
      'A scientific definition: the term, a verb of definition (est, désigne, consiste à, indique), the category it belongs ' +
        'to, then its essential properties; neutral, no example and no opinion. A reformulation keeps the meaning with other ' +
        'words and another structure.',
      'A word that the exercise asks to conjugate, correct, choose or fill in goes in **bold**, alone, in its sentence: the app ' +
        'spells it aloud. Nothing else is in bold.',
      'A logical connector: the connector, then what it expresses (cause, conséquence, but, opposition, concession, addition, ' +
        'illustration…). Check the mood it needs: afin que, pour que, bien que with the subjunctive; afin de, pour with the ' +
        'infinitive; grâce à, malgré with a noun.',
      'An explanatory process (procédé explicatif): its name (définition, reformulation, exemple, comparaison, énumération…), ' +
        'then the words of the text that show it.',
      'A verb to conjugate: the whole sentence with the verb in the right form. Conditional present or past: the agreement of ' +
        'the past participle checked.',
      'A written text at the length the sheet asks, ready to be copied. A synthesis: an introduction (theme, texts, question, ' +
        'plan), a development of two or three parts that compares the ideas of the texts, a conclusion with an opening; no ' +
        'opinion, no quotation. A letter or an e-mail: sender, recipient, date, "Objet", formal greeting and closing.',
    ],
  },
  {
    id: 'compilation', semester: 'S5', icon: 'gearshape.2',
    fr: 'Compilation', en: 'Compilers',
    blocks: ['programs', 'c'], graphs: ['automaton', 'syntax', 'network', 'dag'], compute: true, material: true,
    rules: [
      'Words of the course, unless the sheet uses others: Premier, Suivant, décaler, réduire, transition, axiome; the table ' +
        'entries `d5`, `r2`, `acc`. Terminals, words, stacks and the end marker in backticks in tables, stacks and sentences: `id`, `aab$`, `$`; inside a LaTeX rule, ' +
        'item or set they are written `\\text{id}`, `+`, `\\$`. A conflict cell holds both entries with a slash: `d5` / `r2`. The → ' +
        'before an initial state and the ε of a table header or a diagram are plain characters. A ' +
        'grammar rule in LaTeX, one per line: $E \\to E + T \\mid T$, with names $\\text{Expr} \\to \\text{Expr} + \\text{Terme}$, the empty word $\\varepsilon$; the point of an item is ' +
        '$\\bullet$. In a table, one production per cell, and never a bare | or a bare dollar. The words and table headers ' +
        'written in French in these rules stay in French, not in italics; the rule about English terms is for the other terms.',
      'Regular expression: `(a|b)*abb`, with | * + ?, then one short line for what each part stands for. Before you write it, ' +
        'test it on the shortest words that belong and on words that do not, the empty word included. "Montrer que le langage ' +
        'est régulier": the expression (or the automaton), then the conclusion.',
      'Automaton (AFN, AFD): the transition table, one row per state, the initial state marked → and each final state marked ' +
        '*, $\\varnothing$ where there is no transition. When the sheet asks for the automaton, its graph too, in a ' +
        '```graph block (`type: automaton`). The table and the graph must agree, arrow by arrow.',
      'Thompson: the states numbered, every ε-transition written. AFN to AFD, one line per calculation: ' +
        '$A = \\varepsilon\\text{-f}(\\{0\\}) = \\{0, 1, 3\\}$, then ' +
        '$\\varepsilon\\text{-f}(\\text{trans}(A, a)) = \\varepsilon\\text{-f}(\\{2\\}) = \\{2\\} = B$ for each state and each ' +
        'symbol, until no new set appears; then the table, then the graph. A state is final when its set holds a final state ' +
        'of the AFN. Minimization: first remove the states never reached and complete the AFD (a sink state if one is missing); ' +
        '$P_0$ = final | non-final states, ' +
        '$P_1$, … with what separates the states, until two partitions are equal; then the merged table. Simulation of a ' +
        'word: the set of states after each symbol, accepted if the last one holds a final state.',
      'Derivation: one replacement per step, with $\\Rightarrow$, always the leftmost (gauche) or always the rightmost ' +
        '(droite) non-terminal; a syntax tree is a ```graph block (`type: tree`): each node is the left side of a rule and ' +
        'its children are the whole right side, and its leaves read from left to right give the word. Ambiguous: one word with ' +
        'two different trees (two blocks), or two leftmost derivations, written out. Left recursion or a conflict in a table does not prove ' +
        'ambiguity; a table without conflict proves that the grammar is not ambiguous. Left recursion: ' +
        '$A \\to A\\alpha \\mid \\beta$ becomes $A \\to \\beta A\'$, $A\' \\to \\alpha A\' \\mid \\varepsilon$, the indirect ' +
        'one too; then left factoring.',
      'Premier and Suivant: one table, a row per non-terminal, repeated until nothing changes. $\\varepsilon$ is never in ' +
        'Suivant, `$` is never in Premier and is in Suivant of the axiom. For $A \\to \\alpha B \\beta$: Premier(β) without ' +
        'ε goes into Suivant(B), and Suivant(A) as well when β is empty or can give ε.',
      'LL(1): $A \\to \\alpha$ goes in the cells $M[A, a]$ for each $a$ in Premier(α), and for each $a$ in Suivant(A) when ' +
        'α can give ε; an empty cell is an error. LL(1) if no cell holds two rules; if not, name the cell and its rules. ' +
        'Analysis of a word: Pile | Entrée | Action, the stack with `$` at the bottom on the left and its top on the right, ' +
        'one action per row (the production used, "dépiler `a`"), down to accepter or erreur.',
      'LR: the augmented grammar numbered from 0 (0: $S\' \\to S$). $I_0$ is the closure of $S\' \\to \\bullet S$; then ' +
        '$I_1 = \\text{transition}(I_0, S)$, … for every symbol after a point, each set complete with its closure, a set ' +
        'already found used again under its number. One table: État | Actions (terminals and `$`) | Successeurs ' +
        '(non-terminals). `dN` shifts to state N, `rN` reduces by rule N, `acc` for $S\' \\to S \\bullet$ under `$`. LR(0) ' +
        'reduces in all the columns of the Actions; SLR(1) only under the terminals of Suivant of the left side. When the ' +
        'sheet asks for both: the LR(0) table, then for SLR(1) first the Suivant of each left side that is reduced, then the ' +
        'complete SLR(1) table; only the changed rows when the sheet asks just for the difference. Two ' +
        'entries in a cell: a conflict (décaler/réduire or réduire/réduire), named with its state and its symbol; none: ' +
        'the grammar is LR(0), or SLR(1). LR(1) and LALR(1) only when the sheet names them: an item with its symbol, ' +
        '$[A \\to \\alpha \\bullet B \\beta, a]$, the closure adding $[B \\to \\bullet \\gamma, b]$ for each $b$ in Premier(βa); LALR(1) ' +
        'joins the sets that differ only by these symbols. The graph of the sets, when it is asked for: a `type: automaton` block ' +
        '(`I_0 -> I_1 : S`).',
      'Analysis of a word by an LR table: Pile | Entrée | Action, the stack as `0 a 3 S 4`. A reduction by ' +
        '$A \\to \\beta$ takes off as many pairs as β has symbols, then puts A and the successor of the state now on top. ' +
        'Check each row against the table before you write the next one.',
      'Semantic analysis: a table Production | Règle sémantique ($E \\to E_1 + T$, $E.\\text{val} = E_1.\\text{val} + ' +
        'T.\\text{val}$). Synthesized: from the children (or the node\'s own inherited attributes, or the lexer); ' +
        'inherited: from the parent or the siblings. S-attribuée: synthesized only; L-attribuée: each inherited attribute ' +
        'uses only inherited attributes of the parent and any attributes, synthesized or inherited, of the siblings on its left. ' +
        'The value of an ' +
        'expression: the decorated tree, from the leaves to the root, a `type: tree` block with the attribute in each node ' +
        '(`E.val = 14`). An abstract tree (AST) keeps operators and operands only, a `type: tree` block too. A dependency ' +
        'graph is a `type: network` block, an arrow from each attribute to the ones calculated from it (`F.val -> T.val`); with a cycle it ' +
        'cannot be evaluated.',
      'Intermediate code: postfix (`a b + c *`); three-address code, one operator per line, `t1 = b * c`, `if a < b goto ' +
        'L1`, labels; quadruples No | Op | Arg1 | Arg2 | Résultat (`uminus` for the unary minus); triplets without the ' +
        'result, a line used as `(0)`. An array element: offset = index × size of an element, ' +
        'address = base + offset. ' +
        'Optimization: one change at a time with its name (common subexpression, dead code, loop invariant, induction ' +
        'variable), then the final code. Basic blocks: a block starts at the first line, at the target of a jump and after a ' +
        'jump; the flow graph is a `type: network` block (`B1 -> B2`). The DAG of a block or of an expression, a `type: network` ' +
        'block too: a calculation that comes back is one circle only, a copy (`x = t4`) adds its name to the circle that has the value, so ' +
        'every variable of the block is written on one circle (`t4, x (-)`); then the code read from it. Target code: the machine of the sheet; when it writes `op source, destination`, ' +
        '`ADD R1, R0` leaves the result in R0; cost of an instruction = 1 + 1 for each operand that is a constant or a ' +
        'memory address (`*R0` counts 0, unless the sheet says otherwise), then the total.',
      'Flex and Bison: the complete file, its parts separated by `%%`; keywords before identifiers and `<=` before `<`, ' +
        'blanks skipped, any other character an error. Bison: %union, %token, %type, then %left and %right from the lowest ' +
        'priority to the highest, `$$ = $1 + $3;` as the action, yyerror and main. The commands in order: `bison -dy ' +
        'parser.y`, `flex lexer.l`, `gcc lex.yy.c y.tab.c -o prog` (with `-lfl`, or `%option noyywrap` in the ' +
        'lexer), with the names of the sheet.',
    ],
  },
  {
    id: 'excel', semester: 'S5', icon: 'tablecells',
    fr: 'Excel', en: 'Excel',
    blocks: [], compute: true, material: false,
    rules: [
      'A formula is given as it is typed, in backticks, with the cell it goes in: "`C2` : `=SI(B2>=10;"Admis";"Ajourné")`, ' +
        'recopier jusqu\'à `C20`". With several formulas in the same question: a table with the cell and ' +
        'the formula. Always say in which cell a formula goes.',
      'French Excel when the sheet is in French: French function names (SI, SOMME, MOYENNE, NB.SI, SOMME.SI, RECHERCHEV, ' +
        'RECHERCHEX, INDEX, EQUIV, SIERREUR, ARRONDI, AUJOURDHUI) and ; between the arguments. English names and commas when ' +
        'the sheet is in English.',
      'Use the cells, columns and sheet names the photo shows. Put $ where the formula is copied (`$E$2`, `B$1`), an exact ' +
        'match in RECHERCHEV (`FAUX`), and SIERREUR only when the sheet asks to hide errors. Check each formula on one ' +
        'line of the table and give the value it shows if the sheet asks for it.',
      'A manipulation (pivot table, chart, filter, conditional format, data validation): the exact path, "Insertion › Tableau ' +
        'croisé dynamique", then which field goes where (Lignes, Colonnes, Valeurs, Filtres). A macro (when it copies cells, it keeps their number format: times, dates): the complete VBA ' +
        'procedure in a ```vba block.',
    ],
  },
  {
    id: 'java', semester: 'S5', icon: 'cup.and.saucer',
    fr: 'Java (POO)', en: 'Java (OOP)',
    blocks: ['programs', 'java'], material: true,
    rules: [
      'A question about a notion of object-oriented programming: one or two sentences, with two or three lines of Java only if they are needed.',
      'Only the imports the file needs; a window that also uses `List` needs `import java.util.List;` by name. When the sheet ' +
        'shows decimals with a point, `String.format(Locale.US, …)`: without it a French computer prints a comma.',
    ],
  },
  {
    id: 'anglais', semester: 'S5', icon: 'character.book.closed',
    fr: 'Anglais', en: 'English',
    blocks: [], answer: 'en', material: false,
    rules: [
      'Everything is in correct English, at the level of the sheet, with one spelling (British or American, as the sheet).',
      'A gap, a tense or a form to find: the whole sentence with the answer in it, and the rule in a few words in brackets ' +
        'only if the sheet asks for a justification. The words of the answer in **bold** (the app spells them aloud), nothing else ' +
        'in bold. Transformations (passive, reported speech, conditionals, relative ' +
        'clauses): the new sentence only, with the tenses checked.',
      'A text with questions: each answer in one or two full sentences, from the text and in your own words; true or false with ' +
        'the sentence of the text that proves it. Vocabulary: the word and its meaning or synonym in this text.',
      'A piece of writing at the length the sheet asks, ready to be copied: clear paragraphs, linking words, a formal register ' +
        'for a letter, an e-mail, a CV or a report.',
    ],
  },
  {
    id: 'ro', semester: 'S5', icon: 'function',
    fr: 'Recherche opérationnelle', en: 'Operations research',
    blocks: ['maths'], graphs: ['lp', 'network', 'dates', 'gantt', 'bounds'], compute: true, material: false,
    rules: [
      'In a French answer these names are written in French: programme linéaire, variable d’écart, variable artificielle, ' +
        'variable entrante, variable sortante, pivot, région réalisable, sommet, dual, chemin critique, au plus tôt, au plus ' +
        'tard, marge totale, marge libre, flot maximum, coupe minimale, arbre couvrant.',
      'Exact numbers: a fraction stays a fraction ($\\frac{7}{3}$) in every tableau, vertex and solution, with a decimal only ' +
        'beside a final result. With the Python tool, run the whole method in exact fractions (`fractions.Fraction`), copy every ' +
        'tableau and step from its output, and find the optimum again another way (all the vertices, ' +
        '`scipy.optimize.linprog`, all the paths).',
      'A linear programme from a text: the decision variables with their meaning and unit ("$x_1$ : nombre de tables ' +
        'produites par jour"), then $\\max Z = \\ldots$ or $\\min Z = \\ldots$, then "Sous les contraintes :" and one constraint per ' +
        'line, the variables on the left, the number on the right, what it stands for in brackets, then the signs. "Au plus", ' +
        '"disponible": $\\leq$; "au moins": $\\geq$. A proportion becomes a linear constraint, and all the quantities have the ' +
        'same units. $x_j \\in \\mathbb{N}$ only when the sheet asks for whole numbers. Read the text again, sentence by ' +
        'sentence: no condition is missing and none is invented.',
      'Graphical method: for each constraint the equation of its line, two points of it and the side to keep; the vertices of ' +
        'the region, each with the two lines that give it and its calculation, named $O$ (the origin), $A$, $B$, $C$… and never ' +
        'like a line; the drawing (`type: lp`) with these names in `corners:`; a table Sommet | $x_1$ | $x_2$ | $Z$; then the ' +
        'optimum. Empty region: no solution. Region open in the direction that improves ' +
        '$Z$: no finite optimum. The same best $Z$ at two vertices: every point of the segment between them.',
      'Standard form: a negative second member is first multiplied by −1; then $\\leq$ gives $+ e_i$, $\\geq$ gives ' +
        '$- e_i + a_i$, $=$ gives $+ a_i$, all of them $\\geq 0$. A free variable is $x = x\' - x\'\'$.',
      'Simplex: the standard form, then each tableau as a table Base | one column per variable | $b$ | Ratio, its last row ' +
        '$\\Delta_j$, with "$Z = 36$" in the column $b$; under it one line "Variable entrante : $x_2$, variable sortante : ' +
        '$e_2$, pivot : $2$". Unless the sheet shows another layout or other signs: $\\Delta_j = c_j - z_j$; the entering variable ' +
        'has the largest $\\Delta_j > 0$ in a max, the most negative in a min; the leaving one has the smallest ratio ' +
        '$\\frac{b_i}{a_{ij}}$, only where $a_{ij} > 0$; the pivot row is divided by the pivot, then its column becomes 0 in all ' +
        'the other rows. Stop when no $\\Delta_j$ is positive (max) or negative (min). Then the solution: every variable with its ' +
        'value, the slack variables too, and $Z$.',
      'Special cases, named when they happen: no $a_{ij} > 0$ in the entering column: no finite optimum; an artificial ' +
        'variable not 0 at the end: no solution; $\\Delta_j = 0$ outside the base: several optimal solutions; a base variable at ' +
        '0: degenerate. Big M: the artificial variables cost $-M$ in a max and $+M$ in a min, $M$ stays a letter in the row ' +
        '$\\Delta_j$. Two phases: phase 1 brings $\\min W = \\sum a_i$ to 0; phase 2 starts from its last tableau without the ' +
        '$a_i$, the row $\\Delta_j$ calculated again from $Z$.',
      'Duality: one dual variable per constraint, one dual constraint per variable, costs and second members exchanged, the ' +
        'matrix transposed. A max with $\\leq$ and $x \\geq 0$ gives a min with $\\geq$ and $y \\geq 0$, and the reverse; $=$ gives a ' +
        'free variable, a free variable gives $=$; a constraint written the other way gives a variable $\\leq 0$. The dual ' +
        'solution: in the last tableau ($y_i = -\\Delta_{e_i}$ for a max with $\\leq$ and the signs above), or by complementary ' +
        'slackness (a constraint that is not tight gives $y_i = 0$; $x_j > 0$ makes the dual constraint j an equality). Check ' +
        '$Z = W$. $y_i$ is what one more unit of resource i adds to $Z$.',
      'Sensitivity: the interval of a cost that keeps the sign of every $\\Delta_j$; the interval of a second member that keeps ' +
        '$B^{-1}b \\geq 0$ ($B^{-1}$ is under the slack variables of the last tableau).',
      'Whole numbers: the optimum without this condition first, then branch and bound: for each node the constraint added ' +
        '($x_1 \\leq 2$ or $x_1 \\geq 3$), its solution, its $Z$ and what ends it (entière, pas de solution, borne moins bonne), then ' +
        'its drawing (`type: tree`). Gomory cut: from the row with the largest fractional part, $\\sum_j f_{ij} x_j \\geq f_i$, then ' +
        'the dual simplex. Knapsack: the objects by decreasing value ÷ weight; by dynamic programming: the recurrence, a table ' +
        'with a row per object and a column per capacity, then the choice read back.',
      'Transport: total supply = total demand, otherwise a fictive origin or destination at cost 0. The starting solution by ' +
        'the method of the sheet (coin nord-ouest, moindre coût, Balas-Hammer with the differences of each step) as a table of ' +
        'the quantities, – in an empty cell, the supplies in the last column and the demands in the last row, then its cost. ' +
        '$m + n - 1$ cells are filled; if there are fewer, a 0 is put in one more. Then $u_i + v_j = c_{ij}$ on the filled cells ' +
        'with $u_1 = 0$, $\\delta_{ij} = c_{ij} - (u_i + v_j)$ on the empty ones; the most negative enters, its cycle with + and −, the ' +
        'quantity moved (the smallest one on a −), the new table and its cost, until every $\\delta_{ij} \\geq 0$.',
      'Assignment (Hungarian method): the matrix after the rows, then after the columns are reduced; the zeros covered by the ' +
        'fewest lines; if there are fewer than n, the smallest number not covered is taken from the ones not covered and added ' +
        'where two lines cross, again until n; then the pairs and the total on the first matrix. A max: first the largest ' +
        'value minus each cell.',
      'Shortest path: Dijkstra (no negative length) as a table Étape | Sommet fixé | one column per vertex, each cell the ' +
        'length and the vertex it comes from, `4 (A)`, $\\infty$ if unknown, – once the vertex is fixed; then the path ' +
        '(A → C → B) and its length. Bellman when there is no circuit: the vertices by level, each with its min; Bellman-Ford with ' +
        'negative lengths: one row per round, and a value that still changes at round n is a negative circuit. Floyd: one ' +
        'matrix per vertex.',
      'An edge is written $AB$, an arc or a path A → B. Spanning tree: Kruskal, the edges in increasing order, each one taken or refused (cycle), or Prim, the edges in the ' +
        'order taken from the first vertex; n − 1 edges and their total. Flow: Ford-Fulkerson, each augmenting path with what it ' +
        'adds, the flow of each arc at the end over its capacity (`3/5`), the maximum flow, then the set $S$ of marked vertices and the minimum cut ' +
        '$C(S, \\overline{S})$ with the same value. Colouring (Welsh-Powell): the vertices by decreasing degree, one colour ' +
        'at a time.',
      'Scheduling: a table Tâche | Prédécesseurs | Durée | Au plus tôt | Au plus tard | Marge totale | Marge libre. Earliest ' +
        'start: the largest earliest start + duration of the predecessors (0 for a first task). Duration of the project: the largest earliest start + ' +
        'duration. Latest start: the smallest latest start of the successors − its duration (for a last task, the duration of the project − its own). ' +
        'Total float: latest − earliest. Free float: the smallest earliest start of the successors (or the end of the ' +
        'project) − its earliest start − its duration. A calculation shown is written $\\text{MT}(A) = 5 - 2 = 3$. Then the ' +
        'critical path (float 0), all of them when there are several, and the duration. In MPM the circles are the tasks (also when the ' +
        'sheet only says "graph of the project"), in PERT they are the steps; the drawing the sheet asks for has the same dates as the table.',
      'Queue M/M/1: $\\rho = \\frac{\\lambda}{\\mu} < 1$, $P_n = (1 - \\rho)\\rho^n$, $L = \\frac{\\rho}{1 - \\rho}$, ' +
        '$L_q = \\frac{\\rho^2}{1 - \\rho}$, $W = \\frac{1}{\\mu - \\lambda}$, $W_q = \\frac{\\rho}{\\mu - \\lambda}$, $\\lambda$ and ' +
        '$\\mu$ in the same unit of time.',
      'Before writing, put the final solution back into every constraint and into $Z$; the length of a path, the cost of a ' +
        'table, a flow or a cut is added up again on the data of the sheet.',
    ],
  },
  {
    id: 'reseau', semester: 'S5', icon: 'network',
    fr: 'Réseaux', en: 'Networks',
    blocks: ['programs', 'linux'], graphs: ['signal', 'network'], compute: true, material: true,
    rules: [
      'Addresses, masks, prefixes, MAC addresses, bit strings, bytes in hexadecimal and commands go in backticks: ' +
        '`192.168.1.64/26`, `255.255.255.192`, `01111110`, `04 D2`, `0x0800`. A direction or a path is written with →: ' +
        'Client → Serveur, A → B → D. Copy every digit of the sheet exactly and count the bits again before you calculate. ' +
        'Units in every calculation: 1 kbit/s = 1000 bit/s, 1 octet = 8 bits.',
      'Layers: a table N° | Couche | Rôle | PDU (7 to 5 données, 4 segment, 3 paquet, 2 trame, 1 bit). Encapsulation in order; ' +
        'at each router the MAC addresses change and the IP addresses do not (unless there is NAT).',
      'Transmission: Nyquist $C = 2W\\log_2 M$ (no noise), Shannon $C = W\\log_2(1 + S/N)$ with S/N as a ratio, first ' +
        'converted from dB: $S/N = 10^{\\text{dB}/10}$. Rate $D = R\\log_2 M$, R in bauds. Delays: emission $L/D$, propagation ' +
        '$d/v$; store and forward, k packets of L bits over n links: $(n + k - 1)L/D$ plus the propagation. Line codes, one ' +
        'row per bit: NRZ 0 low, 1 high; Manchester, in the middle of the bit, 1 rises (low then high) and 0 falls; AMI 0 is ' +
        'no voltage, the 1s alternate + and −. Use the convention of the sheet when it gives one, and name it.',
      'Errors: even parity makes the total number of 1s even; VRC is one parity bit per row, LRC per column. CRC: the generator ' +
        'in bits, degree r; add r zeros to the message; the division by XOR as a table Étape | Reste courant | ⊕ | Résultat, ' +
        'each value on r + 1 bits, the generator when the first bit is 1 and zeros when it is 0; the remainder on exactly r ' +
        'bits; the block sent = message + remainder. Then divide the block sent again: the remainder must be 0. A remainder ' +
        'of 0 at the receiver means no error detected, not no error; a CRC detects and does not correct.',
      'Hamming distance: the number of 1s in the XOR. Detect s errors: $d_{\\min} \\geq s + 1$; correct t: ' +
        '$d_{\\min} \\geq 2t + 1$. Hamming (7,4), ranks from 7 on the left to 1 on the right, `A B C P2 D P1 P0`: ' +
        '$P_0 = A \\oplus C \\oplus D$, $P_1 = A \\oplus B \\oplus D$, $P_2 = A \\oplus B \\oplus C$; the syndrome ' +
        '$Q_2Q_1Q_0$ is the rank of the wrong bit, 0 for none. If the sheet orders the bits another way, follow it.',
      'HDLC: `Fanion | Adresse | Contrôle | Information | FCS | Fanion`, the flag `01111110`. Bit stuffing: a 0 after five 1s in ' +
        'a row, between the flags only; the receiver takes it out. Control: I = `0 N(S) P/F N(R)`, S = `1 0 SS P/F N(R)` with ' +
        'RR 00, REJ 01, RNR 10, SREJ 11, numbers modulo 8. N(S) is the number of the frame, N(R) the next frame expected: it ' +
        'acknowledges all the ones before. REJ: start again from N(R); SREJ: that frame only. An exchange is a table ' +
        'N° | Sens | Trame | Effet, the frames as `I(N(S),N(R))`, `RR(3)`, from SABM and UA to DISC and UA.',
      'Ethernet II: destination 6, source 6, type 2 (`0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6), data 46 to 1500 with padding, ' +
        'FCS 4: 64 to 1518 octets; preamble and SFD (8) and the gap (12) are outside the frame. A frame with a wrong FCS is ' +
        'dropped and Ethernet does not send it again. Switch: one row per frame, Source learned with its port | Ports out | ' +
        'Why; destination known: that port only, and nothing at all if it is the port the frame came from; ' +
        'unknown or `FF:FF:FF:FF:FF:FF`: every port except the one it came from. ' +
        'ARP: the request in broadcast, the reply in unicast; for another network, ARP looks for the router, not for the ' +
        'final machine.',
      'Subnetting: borrowed bits n with $2^n \\geq$ the number of subnets, or host bits h with $2^h - 2 \\geq$ the number of ' +
        'hosts; the new mask in /n and in decimal; the step = 256 − the byte of the mask, in that byte; then a table, one ' +
        'row per subnet: Réseau | Première machine | Dernière machine | Diffusion (the next network minus 1). VLSM: from the ' +
        'largest need to the smallest, each block on a multiple of its size. The network of an address: the AND with the mask, ' +
        'in binary for the byte that matters. Two machines talk without a router only in the same network. Aggregation: the ' +
        'longest common prefix, then check that it holds nothing else.',
      'IP fragmentation: useful data per fragment, except the last = the largest multiple of 8 that is ≤ MTU − header; as soon ' +
        'as the data left is ≤ MTU − header it all goes in the last fragment (its size need not be a multiple of 8). A table Fragment | ' +
        'Longueur totale | Données | Offset | MF, offset = octets before it ÷ 8, MF 0 on the last one only (a ' +
        'fragment that had MF 1 and is cut again keeps MF 1 on its last piece), the same identification; the sum of the data must give the original. The destination alone puts them together. Decoding a ' +
        'header or a frame: Champ | Hexa | Valeur, octet by octet. TTL: minus 1 at each router, dropped at 0 with ICMP type 11 ' +
        'code 0; ICMP type 3 is unreachable (0 network, 1 host, 3 port, 4 fragmentation needed), 8 and 0 are the ping.',
      'Routing table: Destination | Masque | Passerelle | Interface | Métrique, one row per network, direct networks without a ' +
        'gateway, the default route `0.0.0.0/0` last; the longest prefix that matches wins. Dijkstra: a table Étape | M | one ' +
        'column per node, each cell cost and predecessor (`5, C`), ∞ if unknown, the smallest cost fixed at each step; then ' +
        'Destination | Chemin | Prochain saut | Coût. Bellman-Ford, distance vector: one table per round, calculated only from ' +
        'the values of the round before, cost = cost of the link + distance of the neighbour, until nothing changes. RIP counts ' +
        'hops, 16 is infinity; OSPF is link state with Dijkstra.',
      'UDP: a header of 8 octets (source port, destination port, length, checksum), no connection. TCP: 20 octets at least; ' +
        'SYN and FIN use one number each, a segment of n octets uses n, a pure ACK none; ACK = the next octet expected. An ' +
        'exchange is a table N° | Sens | Drapeaux | Seq | ACK | Données: SYN, SYN+ACK, ACK, the data, then FIN, ACK, FIN, ACK. ' +
        'Rate limited by the window, in bit/s = window in octets × 8 ÷ RTT; window that fills the link, in ' +
        'octets = rate in bit/s × RTT ÷ 8. Congestion: one row per RTT; ' +
        'slow start doubles cwnd up to ssthresh, then +1 MSS per RTT; a timeout sets ssthresh to half of cwnd and cwnd to 1; ' +
        'three duplicate ACKs set both to half (Reno). Follow the version of the sheet.',
      'Sockets in Python: complete programs, the server and the client in two blocks. TCP server: socket, bind, listen, accept, ' +
        'then recv and sendall; client: socket, connect. UDP: sendto and recvfrom, without listen or accept. Text goes through ' +
        '.encode() and .decode(); recv may give a part of a message and gives `b""` when the other side closes. Several clients: ' +
        '`threading.Thread(target=client, args=(conn, addr), daemon=True).start()`, a Lock around shared data. Say which ' +
        'program starts first. Commands (Linux, Cisco): one per line, with the names of the sheet.',
    ],
  },
  {
    id: 'gl', semester: 'S5', icon: 'point.3.connected.trianglepath.dotted',
    fr: 'UML et génie logiciel', en: 'UML and software engineering',
    blocks: ['uml', 'java'], material: true,
    rules: [
      'The answer to a diagram question is the diagram; after it, one short sentence for a choice the text leaves open, and ' +
        'one to three sentences only if the sheet asks to justify.',
      'Description textuelle of a use case, with these titles in this order: Objectif, Acteurs, Préconditions, Postconditions, ' +
        'Scénario nominal (numbered steps), Scénarios alternatifs (A1… with the point where each starts and where the nominal ' +
        'one goes on), Scénarios d\'exception (E1… "se termine en échec").',
      'From UML to Java: inheritance is extends, an interface implements with @Override; 0..1 or 1 is a private reference; ' +
        '0..* is `private List<B> lesB = new ArrayList<B>();`; a fixed number is an array; {ordered} a List; a qualified ' +
        'association a Map; both directions, one reference in each class, named after the role; a composition creates its ' +
        'part in the constructor (`private final`); an association class is a normal class with its attributes and two ' +
        'references; states are an enum with one attribute and one method per event that tests it. Underlined is static, ' +
        'italic is abstract.',
      'Génie logiciel: the life cycles (cascade, prototypage, V, spirale, incrémental) with, for the V, spécification facing ' +
        'tests d\'acceptation, conception architecturale facing tests d\'intégration, conception détaillée facing tests ' +
        'unitaires; the quality factors of the course (validité, fiabilité, robustesse, extensibilité, réutilisabilité, ' +
        'compatibilité, efficacité, portabilité, vérifiabilité, traçabilité, intégrité, facilité d\'emploi); functional and ' +
        'non-functional needs; Scrum (Product Owner, Scrum Master, Developers; Sprint of 1 to 4 weeks, Planning, Daily of 15 ' +
        'minutes, Review, Retrospective; Product Backlog, Sprint Backlog, incrément).',
      'An automaton of the method: the states E1…, the events, then a table of the transitions (départ, événement, arrivée). A ' +
        'DFD: the entities, the processes P1…, the stores D1…, then the flows F1… with their direction ("F1 : de Adhérent vers ' +
        'P1, demande"), level by level; an entity never reaches a store without a process.',
    ],
  },
];

export const courseById = (id) => COURSES.find((c) => c.id === id) || null;

/** For the app's list: [{id, semester, icon, name}] in the language of the interface. */
export function courseList(uiLang = 'en') {
  return COURSES.map((c) => ({ id: c.id, semester: c.semester, icon: c.icon, name: uiLang === 'fr' ? c.fr : c.en }));
}
