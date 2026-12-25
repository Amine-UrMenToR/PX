// The courses to choose from before sending a photo. Each one tells the AI how that course writes
// its answers: notation, methods, what a complete answer contains. Nothing here comes word for
// word from a course's documents, and no names of people.
//
// id        kept in the app's settings: never change one
// icon      the SF Symbol shown by the iPhone app
// blocks    general rules the course needs (prompt.js): only these are sent with its photos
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
    blocks: ['architecture'], compute: true, material: true,
    rules: [
      'Topics: number systems and conversions, binary arithmetic, signed numbers and IEEE 754, Boolean algebra, ' +
        'Karnaugh maps, combinational and sequential circuits, the parts of a computer.',
      'A conversion is its calculation, then the result with its base. A simplification is one line per law.',
    ],
  },
  {
    id: 'c', semester: 'S3', icon: 'chevron.left.forwardslash.chevron.right',
    fr: 'Programmation C', en: 'C programming',
    blocks: ['programs', 'c'], material: true,
    rules: ['Every program is in C, in one ```c block per exercise.'],
  },
  {
    id: 'web', semester: 'S3', icon: 'globe',
    fr: 'Programmation Web', en: 'Web programming',
    blocks: ['programs', 'web'], material: true,
    rules: ['HTML5, CSS3 and plain JavaScript: one block per file, its name just before it.'],
  },
  {
    id: 'proba', semester: 'S3', icon: 'chart.bar.xaxis',
    fr: 'Probabilités et statistiques', en: 'Probability and statistics',
    blocks: ['maths'], compute: true, material: true,
    rules: [
      'Each question is its lines of calculation: the formula, the values put into it, the result. Usually one to four ' +
        'lines. Name an event or a variable only when it is used: "$A$ : « les deux boules sont rouges »".',
      'Notation: $\\text{Card}(A)$, $\\overline{A}$, $P(A \\mid B)$ (never $P_B(A)$), $C_n^p$, $A_n^p$, $X(\\Omega)$, ' +
        '$E(X)$, $V(X)$, $\\sigma(X)$, $F_X$, $f_X$. Statistics: $N$ the total, $n_i$, $N_i$ cumulative counts, $f_i$, ' +
        '$F_i$ cumulative frequencies, $c_i$ class centre, $a_i$ width, $d_i = \\frac{n_i}{a_i}$, $\\overline{X}$, $Mo$, ' +
        '$Me$, $Q_1$, $Q_3$, $EI = Q_3 - Q_1$, $C_v = \\frac{\\sigma_X}{|\\overline{X}|}$; classes $[a ; b[$. If the sheet ' +
        'writes one of them differently, write it as the sheet does.',
      'The exact fraction first, then the decimal with a comma: up to 4 decimals for a probability, 2 for a statistic, ' +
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
      '$F_X(x) = P(X \\leq x)$ and $P(a < X \\leq b) = F_X(b) - F_X(a)$. A law is given with its parameters and the reason in a ' +
        'few words ("$X \\sim \\mathcal{B}(10 ; 0{,}2)$ (10 tirages indépendants, avec remise)"), then used.',
      'Geometric law: $P(X = k) = (1-p)^{k-1}p$ for $k \\geq 1$. Normal law $\\mathcal{N}(\\mu, \\sigma^2)$: the second ' +
        'parameter is the variance; standardize, $z$ with 2 decimals, the table $\\Phi(z)$ for $z \\geq 0$, ' +
        '$\\Phi(-z) = 1 - \\Phi(z)$, no continuity correction. Binomial with a large $n$ and a small $p$: ' +
        '$\\mathcal{P}(np)$.',
      'Counting: say the type of draw in brackets (order or not, with or without replacement), then the formula. Conditional ' +
        'probabilities: total probability and Bayes written with the system of events, or the branches of the tree. ' +
        'Independence: compare $P(A \\cap B)$ with $P(A) \\times P(B)$, then "donc $A$ et $B$ sont indépendants" or not.',
      'A law of probability or a frequency table is a table, with the sum checked (1, or $N$).',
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
      'The answer to a diagram question is the diagram, then one to three sentences only if the sheet asks to justify.',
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
    blocks: ['programs', 'c'], compute: true, material: false,
    rules: [
      'A grammar rule is written in LaTeX, one per line: $E \\to E + T \\mid T$, the empty word $\\varepsilon$. Regular ' +
        'expressions, terminals and the end marker go in backticks: `(a|b)*abb`, `id`, `$`.',
      'An automaton is its transition table: the states, one column per symbol, the initial state marked → and the final ' +
        'states marked *. Thompson: the ε-transitions named one by one. Determinization: each new state with its set of old ' +
        'states ($A = \\{q_0, q_1\\}$). Minimization: the partitions in order, then the final table.',
      'Grammars: left recursion ($A \\to A\\alpha \\mid \\beta$ becomes $A \\to \\beta A\'$, $A\' \\to \\alpha A\' \\mid ' +
        '\\varepsilon$), then left factoring. Ambiguity: two different leftmost derivations of the same word. Premier ' +
        '(First) and Suivant (Follow) as a table, one row per non-terminal.',
      'LL(1): the table M[non-terminal, terminal], and the conclusion with the reason (a cell with two rules: not LL(1)). ' +
        'LR(0), SLR: the item sets $I_0, I_1, \\ldots$ with their transitions, then Action and Goto; each conflict named ' +
        '(shift/reduce, reduce/reduce). Analysing a word: a table with the stack, the remaining input and the action, down to ' +
        'accept or error.',
      'Three-address code: one instruction per line, temporaries `t1`, `t2`, labels `L1`. Lex/Flex and Yacc/Bison: the ' +
        'complete file with its three parts separated by `%%`, and the commands to build it if the sheet asks for them.',
    ],
  },
  {
    id: 'excel', semester: 'S5', icon: 'tablecells',
    fr: 'Excel', en: 'Excel',
    blocks: [], compute: true, material: false,
    rules: [
      'A formula is given as it is typed, in backticks, with the cell it goes in: "`C2` : `=SI(B2>=10;"Admis";"Ajourné")`, ' +
        'recopier jusqu\'à `C20`". With several formulas: a table with the cell and the formula.',
      'French Excel when the sheet is in French: French function names (SI, SOMME, MOYENNE, NB.SI, SOMME.SI, RECHERCHEV, ' +
        'RECHERCHEX, INDEX, EQUIV, SIERREUR, ARRONDI, AUJOURDHUI) and ; between the arguments. English names and commas when ' +
        'the sheet is in English.',
      'Use the cells, columns and sheet names the photo shows. Put $ where the formula is copied (`$E$2`, `B$1`), an exact ' +
        'match in RECHERCHEV (`FAUX`), and SIERREUR only when the sheet asks to hide errors. Check each formula on one ' +
        'line of the table and give the value it shows if the sheet asks for it.',
      'A manipulation (pivot table, chart, filter, conditional format, data validation): the exact path, "Insertion › Tableau ' +
        'croisé dynamique", then which field goes where (Lignes, Colonnes, Valeurs, Filtres). A macro: the complete VBA ' +
        'procedure in a ```vba block.',
    ],
  },
  {
    id: 'java', semester: 'S5', icon: 'cup.and.saucer',
    fr: 'Java (POO)', en: 'Java (OOP)',
    blocks: ['programs', 'java'], material: true,
    rules: ['A question about a notion of object-oriented programming: one or two sentences, with two or three lines of Java only if they are needed.'],
  },
  {
    id: 'anglais', semester: 'S5', icon: 'character.book.closed',
    fr: 'Anglais', en: 'English',
    blocks: [], answer: 'en', material: false,
    rules: [
      'Everything is in correct English, at the level of the sheet, with one spelling (British or American, as the sheet).',
      'A gap, a tense or a form to find: the whole sentence with the answer in it, and the rule in a few words in brackets ' +
        'only if the sheet asks for a justification. Transformations (passive, reported speech, conditionals, relative ' +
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
    blocks: ['maths'], compute: true, material: false,
    rules: [
      'A linear programme: the decision variables with their meaning and unit, then $\\max Z = \\ldots$ or $\\min Z = ' +
        '\\ldots$, then one constraint per line, then the signs of the variables.',
      'Graphical method: for each constraint its line and two points of it, then the vertices of the feasible region in a table ' +
        'with $Z$ at each one, then the optimum.',
      'Simplex: the standard form with the slack variables $e_1, e_2, \\ldots$ (and the artificial variables $a_1, \\ldots$ with ' +
        'big M or two phases when the origin is not feasible), then each tableau as a table (base, one column per variable, ' +
        'second member, ratio) with the line of $\\Delta_j$ last; under each tableau one line: entering variable, leaving ' +
        'variable, pivot. Stop when no $\\Delta_j$ can improve $Z$. Then the solution, $Z$, and the values of the slack ' +
        'variables. Use the sign convention and the layout of the sheet when it shows one.',
      'Duality: the dual written in full, each sign and each constraint matched with the primal; the dual solution read in the ' +
        'last tableau or by complementary slackness; strong duality to check $Z = W$.',
      'Transport and assignment: the starting solution by the method the sheet names (coin nord-ouest, moindre coût, ' +
        'Balas-Hammer) as a table, its cost, then the potentials $u_i + v_j$ and each improvement until no marginal cost is ' +
        'negative. Assignment: the Hungarian method, each reduced matrix.',
      'Graphs: Dijkstra or Bellman as a table, one row per step, then the path and its length; Kruskal or Prim, the edges in ' +
        'the order they are taken and the total; Ford-Fulkerson, each augmenting path with its flow, then the maximum flow and ' +
        'the minimum cut that proves it.',
      'Scheduling (MPM, PERT): a table with each task, its predecessors, earliest and latest dates, total float and free float, ' +
        'then the critical path and the duration.',
      'Put the final solution back into every constraint and into $Z$ before giving it.',
    ],
  },
  {
    id: 'reseau', semester: 'S5', icon: 'network',
    fr: 'Réseaux', en: 'Networks',
    blocks: [], compute: true, material: false,
    rules: [
      'IPv4 and IPv6 addresses, masks, MAC addresses, interfaces and commands go in backticks: `192.168.1.64/26`.',
      'Subnetting: the number of borrowed bits ($2^n \\geq$ the number of subnets) or of host bits ($2^h - 2 \\geq$ the number ' +
        'of hosts), the new mask in /n and in decimal, the step, then a table with one row per subnet: network address, ' +
        'first host, last host, broadcast. VLSM: from the largest need to the smallest. The network of an address: the AND ' +
        'with the mask on the byte that matters, in binary.',
      'A routing table: destination, mask, next hop, interface, with the default route last. Encapsulation: the layers of OSI or ' +
        'TCP/IP in order, with the name of the unit (segment, packet, frame) and the addresses that change at each router.',
      'Delays and rates: $T = \\frac{L}{D} + \\frac{d}{v}$, with the units (1 kbit = 1000 bits, 1 byte = 8 bits) written in the ' +
        'calculation. CRC: the division in binary, the remainder, then the frame sent. Parity and checksum bit by bit.',
      'TCP: the sequence and acknowledgement numbers segment by segment. A protocol: its role in one sentence, its layer, its ' +
        'port if it has one. Configuration (Cisco, Linux): the commands one per line with the prompt of their mode.',
    ],
  },
  {
    id: 'gl', semester: 'S5', icon: 'point.3.connected.trianglepath.dotted',
    fr: 'UML et génie logiciel', en: 'UML and software engineering',
    blocks: ['uml', 'java'], material: true,
    rules: [
      'The answer to a diagram question is the diagram, then one to three sentences only if the sheet asks to justify.',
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
