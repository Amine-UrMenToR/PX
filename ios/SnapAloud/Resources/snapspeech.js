(() => {
  // src/js/speech-locales.js
  var en = {
    code: "en",
    decimalComma: false,
    w: {
      many: "many",
      plus: "plus",
      minus: "minus",
      neg: "negative",
      equals: "equals",
      times: "times",
      cdot: "times",
      div: "divided by",
      over: "over",
      pm: "plus or minus",
      mp: "minus or plus",
      lt: "is less than",
      gt: "is greater than",
      le: "is less than or equal to",
      ge: "is greater than or equal to",
      ne: "is not equal to",
      approx: "is approximately",
      equiv: "is equivalent to",
      sim: "is similar to",
      cong: "is congruent to",
      propto: "is proportional to",
      ll: "is much less than",
      gg: "is much greater than",
      to: "goes to",
      gets: "becomes",
      leftrightarrow: "corresponds to",
      implies: "implies",
      impliedby: "is implied by",
      iff: "if and only if",
      mapsto: "maps to",
      up: "increases",
      down: "decreases",
      in: "is in",
      notin: "is not in",
      ni: "contains the element",
      subset: "is a subset of",
      subseteq: "is a subset of or equal to",
      subsetneq: "is a strict subset of",
      supsetneq: "strictly contains",
      prec: "precedes",
      succ: "comes after",
      preceq: "precedes or equals",
      succeq: "comes after or equals",
      odot: "circled dot",
      ominus: "circled minus",
      uplus: "disjoint union",
      nand: "nand",
      nor: "nor",
      models: "satisfies",
      bowtie: "joined with",
      square: "small square",
      check: "check mark",
      cross: "cross mark",
      permille: "per thousand",
      hash: "hash",
      rising: "an arrow going up",
      falling: "an arrow going down",
      arrowUp: "an arrow up",
      arrowDown: "an arrow down",
      unknownSign: ", a rare sign, look at the screen,",
      supset: "contains",
      supseteq: "contains or equals",
      cup: "union",
      cap: "intersection",
      setminus: "minus",
      emptyset: "the empty set",
      forall: "for all",
      exists: "there exists",
      nexists: "there does not exist",
      not: "not",
      and: "and",
      or: "or",
      wedge: "and",
      vee: "or",
      oplus: "direct sum",
      otimes: "tensor",
      infty: "infinity",
      partial: "partial",
      nabla: "del",
      dots: "and so on",
      therefore: "therefore",
      because: "because",
      angle: "angle",
      triangle: "triangle",
      symdiff: "symmetric difference",
      parallel: "is parallel to",
      perp: "is perpendicular to",
      vdash: "moves to",
      backslash: "backslash",
      mid: "such that",
      given: "given",
      divides: "divides",
      ndivides: "does not divide",
      degrees: "degrees",
      percent: "percent",
      prime: "prime",
      dprime: "double prime",
      tprime: "triple prime",
      factorial: "factorial",
      hbar: "h bar",
      ell: "l",
      re: "the real part of",
      im: "the imaginary part of",
      transpose: "transpose",
      inverse: "inverse",
      star: "star",
      dagger: "dagger",
      perpSup: "perp",
      complement: "complement",
      mod: "mod",
      circ: "composed with",
      mixedAnd: "and",
      inSetHead: "in",
      notInSetHead: "not in",
      letIn: "be in",
      xor: "xor",
      capital: "capital",
      follows: "follows",
      following: "following",
      letFollow: "follow",
      per: "per",
      congruent: "is congruent to",
      equilibrium: "is in equilibrium with",
      hook: "injects into",
      leadsto: "leads to",
      dotProduct: "dot",
      crossProduct: "cross",
      yields: "gives",
      openParen: "open parenthesis",
      closeParen: "close parenthesis",
      openBracket: "open bracket",
      closeBracket: "close bracket",
      openBrace: "open brace",
      closeBrace: "close brace",
      cartesian: "cross",
      existsOne: "there exists a unique",
      bigO: "big O",
      littleO: "little o",
      // said to someone who writes: where each of these ends
      endRoot: "end of root",
      endExponent: "end of exponent",
      endIndex: "end of subscript",
      endFraction: "end of fraction",
      endAbs: "end of absolute value",
      endNorm: "end of norm",
      endFloor: "end of the part"
    },
    t: {
      of: "{f} of {x}",
      frac: "{n} over {d}",
      fracAllOver: "{n}, all over {d},",
      fracLong: "the fraction {n}, over {d},",
      paren: "the quantity {x},",
      argParen: "the quantity {x},",
      pair: "the pair {x},",
      triple: "the triple {x},",
      tuple: "the list {x},",
      point: "{p}, with coordinates {x},",
      setBuilder: "the set of {x} such that {cond},",
      segment: "segment {x}",
      squared: "{b} squared",
      cubed: "{b} cubed",
      power: "{b} to the power of {e}",
      sub: "{b} sub {s}",
      wholeCall: "{x}, all",
      multiplicity: "{a} to {b}",
      sqrt: "the square root of {x}",
      cbrt: "the cube root of {x}",
      nroot: "the {n} root of {x}",
      abs: "the absolute value of {x}",
      norm: "the norm of {x}",
      floor: "the floor of {x}",
      ceil: "the ceiling of {x}",
      det: "the determinant of {x}",
      set: "the set {x}",
      binom: "{n} choose {k}",
      opFromTo: "{op} from {a} to {b} of",
      opOver: "{op} over {a} of",
      opOf: "{op} of",
      lim: "the limit as {v} approaches {a} of",
      limOver: "the limit over {s} of",
      logBase: "log base {b}",
      fnSquared: "{f} squared",
      fnInverse: "inverse {f}",
      fnPower: "{f} to the power of {e}",
      fnOver: "{f} over {s}",
      deriv: "the derivative of {f} with respect to {x}",
      derivN: "the {ord} derivative of {f} with respect to {x}",
      derivOp: "the derivative with respect to {x} of",
      derivOpN: "the {ord} derivative with respect to {x} of",
      pderiv: "the partial derivative of {f} with respect to {x}",
      pderivN: "the {ord} partial derivative of {f} with respect to {x}",
      pderivOp: "the partial derivative with respect to {x} of",
      pderivOpN: "the {ord} partial derivative with respect to {x} of",
      vec: "vector {x}",
      hat: "{x} hat",
      bar: "{x} bar",
      dot: "{x} dot",
      ddot: "{x} double dot",
      tilde: "{x} tilde",
      matrix: "the {r} by {c} matrix",
      rowLabel: "row {i}",
      colvec: "the column vector",
      rowvec: "the row vector",
      cases: "the following cases",
      system: "the system",
      intervalClosed: "the closed interval from {a} to {b}",
      intervalOpen: "the open interval from {a} to {b}",
      intervalLeftOpen: "the interval from {a}, excluded, to {b}, included",
      intervalRightOpen: "the interval from {a}, included, to {b}, excluded",
      inBrackets: "in square brackets {x}",
      inBraces: "in braces {x}",
      indicator: "the indicator function of",
      indicatorAt: "at",
      evalAt: "{x}, evaluated at {a}",
      evalFromTo: "{x}, evaluated from {a} to {b}",
      lawB: "the binomial distribution with parameters {args}",
      lawN: "the normal distribution with parameters {args}",
      lawU: "the uniform distribution with parameters {args}",
      lawE: "the exponential distribution with parameter {args}",
      lawP: "the Poisson distribution with parameter {args}",
      lawG: "the geometric distribution with parameter {args}",
      lawBern: "the Bernoulli distribution with parameter {args}",
      lawH: "the hypergeometric distribution with parameters {args}",
      lawPascal: "the Pascal distribution with parameters {args}",
      lawUon: "the uniform distribution on {args}",
      minterms: "the sum of the minterms {args}",
      maxterms: "the product of the maxterms {args}",
      mapsFromTo: "from {a} to {b}",
      angleOf: "angle {x}",
      modulus: "the modulus of {x}",
      integerRange: "the integers from {a} to {b}",
      table: "the table",
      lawParams: "with parameters {args}",
      lawParam: "with parameter {args}",
      letterInverse: "{f} inverse",
      inBase: "in base {b}",
      concentration: "the concentration of {x}",
      squaredInExp: "{b} squared",
      cubedInExp: "{b} cubed",
      // \mathcal{C}: a script capital, not the letter C; 𝒫(E): the set of all subsets of E
      script: "script {x}",
      powerSet: "the power set of {x}",
      complementOf: "the complement of {x}",
      restrictedTo: "{x}, restricted to {a}",
      greekCapital: "capital {g}",
      line: "line {x}",
      halfLine: "the half-line {x}",
      nthDeriv: "the derivative of order {k} of {f}",
      nthDerivWritten: "the derivative of order {k} (above, in parentheses) of {f}",
      supInBrackets: "{b}, with {k} above, in parentheses,",
      belowAbove: "{b}, {s} below, {e} above,",
      innerProduct: "the inner product of {a} and {b}",
      innerProductWritten: "the inner product, in angle brackets, of {a} and {b}",
      inAngles: "{x}, in angle brackets"
    },
    /** "is a subset of" → "is not a subset of", "contains (a backwards C)" → "does not contain (a backwards C crossed out)" */
    negate(s) {
      return s.replace(/^is /, "is not ").replace(/^contains or equals/, "neither contains nor equals").replace(/^precedes/, "does not precede").replace(/^comes/, "does not come").replace(/^satisfies/, "does not satisfy").replace(/^strictly contains/, "does not strictly contain").replace(/^contains/, "does not contain").replace(/^implies/, "does not imply").replace(/^(goes|tends) to/, "does not go to").replace(/^if and only if/, "is not equivalent to").replace(/\)$/, " crossed out)");
    },
    // symbol: [after a number, after "per", feminine in French]
    units: {
      m: ["meters", "meter"],
      km: ["kilometers", "kilometer"],
      cm: ["centimeters", "centimeter"],
      mm: ["millimeters", "millimeter"],
      µm: ["micrometers", "micrometer"],
      nm: ["nanometers", "nanometer"],
      µs: ["microseconds", "microsecond"],
      µg: ["micrograms", "microgram"],
      µL: ["microliters", "microliter"],
      s: ["seconds", "second"],
      ms: ["milliseconds", "millisecond"],
      min: ["minutes", "minute"],
      h: ["hours", "hour"],
      g: ["grams", "gram"],
      kg: ["kilograms", "kilogram"],
      mg: ["milligrams", "milligram"],
      L: ["liters", "liter"],
      l: ["liters", "liter"],
      mL: ["milliliters", "milliliter"],
      ml: ["milliliters", "milliliter"],
      cL: ["centiliters", "centiliter"],
      dL: ["deciliters", "deciliter"],
      mol: ["moles", "mole"],
      mmol: ["millimoles", "millimole"],
      J: ["joules", "joule"],
      kJ: ["kilojoules", "kilojoule"],
      W: ["watts", "watt"],
      kW: ["kilowatts", "kilowatt"],
      kWh: ["kilowatt hours", "kilowatt hour"],
      N: ["newtons", "newton"],
      Pa: ["pascals", "pascal"],
      hPa: ["hectopascals", "hectopascal"],
      kPa: ["kilopascals", "kilopascal"],
      bar: ["bars", "bar"],
      V: ["volts", "volt"],
      A: ["amperes", "ampere"],
      mA: ["milliamperes", "milliampere"],
      Ω: ["ohms", "ohm"],
      kΩ: ["kilohms", "kilohm"],
      MΩ: ["megohms", "megohm"],
      C: ["coulombs", "coulomb"],
      Hz: ["hertz", "hertz"],
      kHz: ["kilohertz", "kilohertz"],
      K: ["kelvins", "kelvin"],
      "°C": ["degrees Celsius", "degree Celsius"],
      eV: ["electron volts", "electron volt"],
      rad: ["radians", "radian"],
      // computing: storage, bandwidth, clock, latency
      B: ["bytes", "byte"],
      kB: ["kilobytes", "kilobyte"],
      KB: ["kilobytes", "kilobyte"],
      MB: ["megabytes", "megabyte"],
      GB: ["gigabytes", "gigabyte"],
      TB: ["terabytes", "terabyte"],
      KiB: ["kibibytes", "kibibyte"],
      MiB: ["mebibytes", "mebibyte"],
      GiB: ["gibibytes", "gibibyte"],
      TiB: ["tebibytes", "tebibyte"],
      bit: ["bits", "bit"],
      bits: ["bits", "bit"],
      kbit: ["kilobits", "kilobit"],
      Kbit: ["kilobits", "kilobit"],
      Mbit: ["megabits", "megabit"],
      Gbit: ["gigabits", "gigabit"],
      dB: ["decibels", "decibel"],
      MHz: ["megahertz", "megahertz"],
      GHz: ["gigahertz", "gigahertz"],
      ns: ["nanoseconds", "nanosecond"],
      ps: ["picoseconds", "picosecond"]
    },
    ops: {
      sum: "the sum",
      prod: "the product",
      coprod: "the coproduct",
      int: "the integral",
      iint: "the double integral",
      iiint: "the triple integral",
      oint: "the contour integral",
      bigcup: "the union",
      bigcap: "the intersection",
      bigoplus: "the direct sum",
      bigotimes: "the tensor product",
      bigvee: "the disjunction",
      bigwedge: "the conjunction"
    },
    fn: {
      sin: "sine",
      cos: "cosine",
      tan: "tangent",
      cot: "cotangent",
      sec: "secant",
      csc: "cosecant",
      arcsin: "arc sine",
      arccos: "arc cosine",
      arctan: "arc tangent",
      arccot: "arc cotangent",
      sinh: "hyperbolic sine",
      cosh: "hyperbolic cosine",
      tanh: "hyperbolic tangent",
      coth: "hyperbolic cotangent",
      log: "log",
      ln: "natural log",
      lg: "log",
      exp: "the exponential",
      det: "the determinant",
      gcd: "the greatest common divisor",
      lcm: "the least common multiple",
      max: "the maximum",
      min: "the minimum",
      sup: "the supremum",
      inf: "the infimum",
      lim: "the limit",
      limsup: "the limit superior",
      liminf: "the limit inferior",
      arg: "the argument",
      deg: "the degree",
      dim: "the dimension",
      ker: "the kernel",
      Pr: "the probability",
      sgn: "the sign",
      tr: "the trace",
      rank: "the rank",
      argmax: "arg max",
      argmin: "arg min"
    },
    greek: {},
    // "Simple symbols": each symbol said with what it looks like ("is in (a rounded E sign)").
    // grammars and automata (readGrammar in speechmath.js)
    grammar: { to: "gives", arrow: "an arrow to the right", rule: "rule", or: "or", bar: "a vertical bar", between: "bar", derives: "derives", derivesStar: "derives star", derivesPlus: "derives plus", doubleArrow: "a double arrow to the right", by: "with", towards: "to", dollar: "dollar", dollarShape: "an S with a vertical bar", item: "the item", itemWith: "with", open: "open parenthesis", close: "close parenthesis", star: "star", plus: "to the plus", range: "to", length: "the length of", count: "the number of", inWord: "in", start: "start state", final: "final state", startFinal: "start and final state", dot: "dot", dotShape: "a big dot", closure: "epsilon-closure of", dashF: "dash F", of: "of", and: "and", openSquare: "open square bracket", closeSquare: "close square bracket", accept: "accept" },
    shapes: {
      w: {
        in: "is in (a rounded E sign)",
        notin: "is not in (a rounded E crossed out)",
        ni: "contains the element (a backwards rounded E)",
        subset: "is a subset of (a C-shaped sign)",
        subseteq: "is a subset of or equal to (a C with a line under it)",
        subsetneq: "is a strict subset of (a C with a crossed-out line under it)",
        supset: "contains (a backwards C)",
        supseteq: "contains or equals (a backwards C with a line under it)",
        cup: "union (a U sign)",
        cap: "intersection (an upside-down U)",
        setminus: "minus (a backslash)",
        emptyset: "the empty set (a zero with a slash)",
        forall: "for all (an upside-down A)",
        exists: "there exists (a backwards E)",
        nexists: "there is no (a backwards E crossed out)",
        existsOne: "there exists a unique (a backwards E followed by an exclamation mark)",
        not: "not (a dash with a small hook down)",
        xor: "exclusive or (a plus in a circle)",
        oplus: "direct sum (a plus in a circle)",
        otimes: "tensor product (a cross in a circle)",
        implies: "implies (a double arrow to the right)",
        impliedby: "is implied by (a double arrow to the left)",
        iff: "if and only if (a double arrow both ways)",
        to: "tends to (an arrow to the right)",
        gets: "becomes (an arrow to the left)",
        leftrightarrow: "corresponds to (an arrow both ways)",
        mapsto: "maps to (an arrow with a small bar at its start)",
        lt: "is less than (a less-than sign pointing left)",
        gt: "is greater than (a greater-than sign pointing right)",
        le: "is less than or equal to (a less-than sign with a line under it)",
        ge: "is greater than or equal to (a greater-than sign with a line under it)",
        ne: "is not equal to (an equals sign crossed out)",
        approx: "is approximately equal to (two waves one above the other)",
        equiv: "is equivalent to (an equals sign with three lines)",
        cong: "is congruent to (an equals sign with three lines)",
        sim: "is similar to (a wave)",
        follows: "follows (a wave)",
        following: "following (a wave)",
        letFollow: "following (a wave)",
        propto: "is proportional to (an open alpha)",
        pm: "plus or minus (a plus with a line under it)",
        mp: "minus or plus (a minus with a plus under it)",
        infty: "infinity (an 8 lying down)",
        partial: "partial (a d curled to the left)",
        nabla: "nabla (a triangle pointing down)",
        therefore: "therefore (three dots in a triangle)",
        because: "because (three dots in a triangle pointing down)",
        triangle: "triangle (a small triangle)",
        symdiff: "symmetric difference (a small triangle)",
        parallel: "is parallel to (two vertical lines)",
        perp: "is perpendicular to (an upside-down T)",
        vdash: "moves to (a T lying on its left side)",
        mid: "such that (a vertical line)",
        given: "given (a vertical line)",
        divides: "divides (a vertical line)",
        ndivides: "does not divide (a vertical line crossed out)",
        factorial: "factorial (an exclamation mark)",
        circ: "composed with (a small circle)",
        hook: "injects into (a hooked arrow)",
        dots: "and so on (three dots)",
        inSetHead: "in (a rounded E sign)",
        letIn: "be in (a rounded E sign)",
        notInSetHead: "not in (a rounded E crossed out)",
        wedge: "and (an upside-down V)",
        vee: "or (a V sign)",
        logic_plus: "or (a plus sign)",
        logic_cdot: "and (a dot in the middle)",
        logic_times: "and (a dot in the middle)"
      },
      ops: {
        sum: "the sum (a capital sigma)",
        prod: "the product (a capital pi)",
        int: "the integral (a long S)",
        iint: "the double integral (two long S)",
        iiint: "the triple integral (three long S)",
        oint: "the contour integral (a long S with a circle)",
        bigcup: "the union (a big U)",
        bigcap: "the intersection (a big upside-down U)"
      },
      greek: "the Greek letter {g}",
      bb: "double-struck {l}",
      barOne: "not {x} ({x} with a bar over it)"
    },
    fractions: { "1/2": "one half", "1/3": "one third", "2/3": "two thirds", "1/4": "one quarter", "3/4": "three quarters" },
    ord(n) {
      const words = { 2: "second", 3: "third", 4: "fourth", 5: "fifth" };
      if (words[n]) return words[n];
      if (/^\d+$/.test(n)) {
        const k = Number(n) % 100, u = k % 10;
        const suf = k >= 11 && k <= 13 ? "th" : u === 1 ? "st" : u === 2 ? "nd" : u === 3 ? "rd" : "th";
        return n + suf;
      }
      return n + "-th";
    }
  };
  var fr = {
    code: "fr",
    decimalComma: true,
    w: {
      many: "plusieurs",
      plus: "plus",
      minus: "moins",
      neg: "moins",
      equals: "égale",
      times: "fois",
      cdot: "fois",
      div: "divisé par",
      over: "sur",
      pm: "plus ou moins",
      mp: "moins ou plus",
      lt: "est inférieur à",
      gt: "est supérieur à",
      le: "est inférieur ou égal à",
      ge: "est supérieur ou égal à",
      ne: "est différent de",
      approx: "est environ égal à",
      equiv: "est équivalent à",
      sim: "est semblable à",
      cong: "est congru à",
      propto: "est proportionnel à",
      ll: "est très inférieur à",
      gg: "est très supérieur à",
      to: "tend vers",
      gets: "reçoit",
      leftrightarrow: "correspond à",
      implies: "implique",
      impliedby: "est impliqué par",
      iff: "si et seulement si",
      mapsto: "a pour image",
      up: "augmente",
      down: "diminue",
      in: "appartient à",
      notin: "n'appartient pas à",
      ni: "contient l'élément",
      subset: "est inclus dans",
      subseteq: "est inclus ou égal à",
      subsetneq: "est strictement inclus dans",
      supsetneq: "contient strictement",
      supset: "contient",
      supseteq: "contient ou égale",
      prec: "précède",
      succ: "succède à",
      preceq: "précède ou égale",
      succeq: "succède ou égale",
      odot: "point cerclé",
      ominus: "moins cerclé",
      uplus: "union disjointe",
      nand: "nand",
      nor: "nor",
      models: "satisfait",
      bowtie: "jointure",
      square: "petit carré",
      check: "coche",
      cross: "croix",
      permille: "pour mille",
      hash: "dièse",
      rising: "flèche qui monte",
      falling: "flèche qui descend",
      arrowUp: "flèche vers le haut",
      arrowDown: "flèche vers le bas",
      unknownSign: ", un signe rare, regardez l'écran,",
      cup: "union",
      cap: "inter",
      setminus: "privé de",
      emptyset: "l'ensemble vide",
      forall: "pour tout",
      exists: "il existe",
      nexists: "il n'existe pas",
      not: "non",
      and: "et",
      or: "ou",
      wedge: "et",
      vee: "ou",
      oplus: "somme directe",
      otimes: "produit tensoriel",
      infty: "l'infini",
      partial: "d rond",
      nabla: "nabla",
      dots: "et ainsi de suite",
      therefore: "donc",
      because: "car",
      angle: "angle",
      triangle: "triangle",
      symdiff: "différence symétrique",
      parallel: "est parallèle à",
      perp: "est perpendiculaire à",
      vdash: "passe à",
      backslash: "antislash",
      mid: "tel que",
      given: "sachant",
      divides: "divise",
      ndivides: "ne divise pas",
      degrees: "degrés",
      percent: "pour cent",
      prime: "prime",
      dprime: "seconde",
      tprime: "tierce",
      factorial: "factorielle",
      hbar: "h barre",
      ell: "l",
      re: "la partie réelle de",
      im: "la partie imaginaire de",
      transpose: "transposée",
      inverse: "inverse",
      star: "étoile",
      dagger: "dague",
      perpSup: "orthogonal",
      complement: "complémentaire",
      mod: "modulo",
      circ: "rond",
      mixedAnd: "et",
      inSetHead: "appartenant à",
      notInSetHead: "n'appartenant pas à",
      letIn: "appartenant à",
      xor: "ou exclusif",
      capital: "grand",
      follows: "suit",
      following: "suivant",
      letFollow: "suivant",
      per: "par",
      congruent: "est congru à",
      equilibrium: "est en équilibre avec",
      hook: "s'injecte dans",
      leadsto: "suit",
      dotProduct: "scalaire",
      crossProduct: "vectoriel",
      yields: "donne",
      openParen: "ouvrez la parenthèse",
      closeParen: "fermez la parenthèse",
      openBracket: "ouvrez le crochet",
      closeBracket: "fermez le crochet",
      openBrace: "ouvrez l'accolade",
      closeBrace: "fermez l'accolade",
      cartesian: "croix",
      existsOne: "il existe un unique",
      bigO: "grand O",
      littleO: "petit o",
      // said to someone who writes: where each of these ends
      endRoot: "fin de la racine",
      endExponent: "fin de l'exposant",
      endIndex: "fin de l'indice",
      endFraction: "fin de la fraction",
      endAbs: "fin de la valeur absolue",
      endNorm: "fin de la norme",
      endFloor: "fin de la partie entière"
    },
    t: {
      of: "{f} de {x}",
      frac: "{n} sur {d}",
      fracAllOver: "{n}, le tout sur {d},",
      fracLong: "la fraction {n}, sur {d},",
      paren: "entre parenthèses {x},",
      argParen: "{x},",
      pair: "le couple {x},",
      triple: "le triplet {x},",
      tuple: "la liste {x},",
      point: "{p} de coordonnées {x},",
      setBuilder: "l'ensemble des {x} tels que {cond},",
      segment: "le segment {x}",
      squared: "{b} au carré",
      cubed: "{b} au cube",
      power: "{b} puissance {e}",
      sub: "{b} indice {s}",
      wholeCall: "{x}, le tout",
      multiplicity: "{a} à {b}",
      sqrt: "la racine carrée de {x}",
      cbrt: "la racine cubique de {x}",
      nroot: "la racine {n} de {x}",
      abs: "la valeur absolue de {x}",
      norm: "la norme de {x}",
      floor: "la partie entière de {x}",
      ceil: "la partie entière supérieure de {x}",
      det: "le déterminant de {x}",
      set: "l'ensemble {x}",
      binom: "{k} parmi {n}",
      opFromTo: "{op} de {a} à {b} de",
      opOver: "{op} sur {a} de",
      opOf: "{op} de",
      lim: "la limite quand {v} tend vers {a} de",
      limOver: "la limite sur {s} de",
      logBase: "log en base {b}",
      fnSquared: "{f} carré",
      fnInverse: "{f} réciproque",
      fnPower: "{f} puissance {e}",
      fnOver: "{f} sur {s}",
      deriv: "la dérivée de {f} par rapport à {x}",
      derivN: "la dérivée {ord} de {f} par rapport à {x}",
      derivOp: "la dérivée par rapport à {x} de",
      derivOpN: "la dérivée {ord} par rapport à {x} de",
      pderiv: "la dérivée partielle de {f} par rapport à {x}",
      pderivN: "la dérivée partielle {ord} de {f} par rapport à {x}",
      pderivOp: "la dérivée partielle par rapport à {x} de",
      pderivOpN: "la dérivée partielle {ord} par rapport à {x} de",
      vec: "vecteur {x}",
      hat: "{x} chapeau",
      bar: "{x} barre",
      dot: "{x} point",
      ddot: "{x} deux points",
      tilde: "{x} tilde",
      matrix: "la matrice à {r} lignes et {c} colonnes",
      rowLabel: "ligne {i}",
      colvec: "le vecteur colonne",
      rowvec: "le vecteur ligne",
      cases: "les cas suivants",
      system: "le système",
      intervalClosed: "l'intervalle fermé de {a} à {b}",
      intervalOpen: "l'intervalle ouvert de {a} à {b}",
      intervalLeftOpen: "l'intervalle de {a}, exclu, à {b}, inclus",
      intervalRightOpen: "l'intervalle de {a}, inclus, à {b}, exclu",
      inBrackets: "entre crochets {x}",
      inBraces: "entre accolades {x}",
      indicator: "l'indicatrice de",
      indicatorAt: "en",
      evalAt: "{x}, évalué en {a}",
      evalFromTo: "{x}, évalué de {a} à {b}",
      lawB: "la loi binomiale de paramètres {args}",
      lawN: "la loi normale de paramètres {args}",
      lawU: "la loi uniforme de paramètres {args}",
      lawE: "la loi exponentielle de paramètre {args}",
      lawP: "la loi de Poisson de paramètre {args}",
      lawG: "la loi géométrique de paramètre {args}",
      lawBern: "la loi de Bernoulli de paramètre {args}",
      lawH: "la loi hypergéométrique de paramètres {args}",
      lawPascal: "la loi de Pascal de paramètres {args}",
      lawUon: "la loi uniforme sur {args}",
      minterms: "la somme des mintermes {args}",
      maxterms: "le produit des maxtermes {args}",
      mapsFromTo: "de {a} dans {b}",
      angleOf: "l'angle {x}",
      modulus: "le module de {x}",
      integerRange: "l'ensemble des entiers de {a} à {b}",
      table: "le tableau",
      lawParams: "de paramètres {args}",
      lawParam: "de paramètre {args}",
      letterInverse: "{f} réciproque",
      inBase: "en base {b}",
      concentration: "la concentration en {x}",
      squaredInExp: "{b} carré",
      cubedInExp: "{b} cube",
      script: "{x} rond",
      powerSet: "l'ensemble des parties de {x}",
      complementOf: "le complémentaire de {x}",
      restrictedTo: "{x}, restreint à {a}",
      greekCapital: "{g} majuscule",
      line: "la droite {x}",
      halfLine: "la demi-droite {x}",
      nthDeriv: "la dérivée d'ordre {k} de {f}",
      nthDerivWritten: "la dérivée d'ordre {k} (en exposant, entre parenthèses) de {f}",
      supInBrackets: "{b}, avec {k} en exposant, entre parenthèses,",
      belowAbove: "{b}, {s} en bas, {e} en haut,",
      innerProduct: "le produit scalaire de {a} et {b}",
      innerProductWritten: "le produit scalaire, entre chevrons, de {a} et {b}",
      inAngles: "{x}, entre chevrons",
      // only French: "la somme pour k allant de 0 à n de"
      opVarFromTo: "{op} pour {v} allant de {a} à {b} de"
    },
    /** "est inclus dans" → "n'est pas inclus dans", "contient (signe C à l'envers)" → "ne contient pas (signe C à l'envers barré)" */
    negate(s) {
      return s.replace(/^est /, "n'est pas ").replace(/^contient ou égale/, "ne contient ni n'égale").replace(/^précède/, "ne précède pas").replace(/^succède/, "ne succède pas").replace(/^satisfait/, "ne satisfait pas").replace(/^contient/, "ne contient pas").replace(/^implique/, "n'implique pas").replace(/^tend vers/, "ne tend pas vers").replace(/^si et seulement si/, "n'est pas équivalent à").replace(/\)$/, " barré)");
    },
    units: {
      m: ["mètres", "mètre"],
      km: ["kilomètres", "kilomètre"],
      cm: ["centimètres", "centimètre"],
      mm: ["millimètres", "millimètre"],
      µm: ["micromètres", "micromètre"],
      nm: ["nanomètres", "nanomètre"],
      µs: ["microsecondes", "microseconde", 1],
      µg: ["microgrammes", "microgramme"],
      µL: ["microlitres", "microlitre"],
      s: ["secondes", "seconde", 1],
      ms: ["millisecondes", "milliseconde", 1],
      min: ["minutes", "minute", 1],
      h: ["heures", "heure", 1],
      g: ["grammes", "gramme"],
      kg: ["kilogrammes", "kilogramme"],
      mg: ["milligrammes", "milligramme"],
      L: ["litres", "litre"],
      l: ["litres", "litre"],
      mL: ["millilitres", "millilitre"],
      ml: ["millilitres", "millilitre"],
      cL: ["centilitres", "centilitre"],
      dL: ["décilitres", "décilitre"],
      mol: ["moles", "mole", 1],
      mmol: ["millimoles", "millimole", 1],
      J: ["joules", "joule"],
      kJ: ["kilojoules", "kilojoule"],
      W: ["watts", "watt"],
      kW: ["kilowatts", "kilowatt"],
      kWh: ["kilowattheures", "kilowattheure"],
      N: ["newtons", "newton"],
      Pa: ["pascals", "pascal"],
      hPa: ["hectopascals", "hectopascal"],
      kPa: ["kilopascals", "kilopascal"],
      bar: ["bars", "bar"],
      V: ["volts", "volt"],
      A: ["ampères", "ampère"],
      mA: ["milliampères", "milliampère"],
      Ω: ["ohms", "ohm"],
      kΩ: ["kiloohms", "kiloohm"],
      MΩ: ["mégaohms", "mégaohm"],
      C: ["coulombs", "coulomb"],
      Hz: ["hertz", "hertz"],
      kHz: ["kilohertz", "kilohertz"],
      K: ["kelvins", "kelvin"],
      "°C": ["degrés Celsius", "degré Celsius"],
      eV: ["électronvolts", "électronvolt"],
      rad: ["radians", "radian"],
      // informatique : mémoire, débit, fréquence, latence
      o: ["octets", "octet"],
      Ko: ["kilooctets", "kilooctet"],
      ko: ["kilooctets", "kilooctet"],
      Mo: ["mégaoctets", "mégaoctet"],
      Go: ["gigaoctets", "gigaoctet"],
      To: ["téraoctets", "téraoctet"],
      Kio: ["kibioctets", "kibioctet"],
      Mio: ["mébioctets", "mébioctet"],
      Gio: ["gibioctets", "gibioctet"],
      Tio: ["tébioctets", "tébioctet"],
      B: ["octets", "octet"],
      kB: ["kilooctets", "kilooctet"],
      KB: ["kilooctets", "kilooctet"],
      MB: ["mégaoctets", "mégaoctet"],
      GB: ["gigaoctets", "gigaoctet"],
      TB: ["téraoctets", "téraoctet"],
      KiB: ["kibioctets", "kibioctet"],
      MiB: ["mébioctets", "mébioctet"],
      GiB: ["gibioctets", "gibioctet"],
      bit: ["bits", "bit"],
      bits: ["bits", "bit"],
      kbit: ["kilobits", "kilobit"],
      Kbit: ["kilobits", "kilobit"],
      Mbit: ["mégabits", "mégabit"],
      Gbit: ["gigabits", "gigabit"],
      dB: ["décibels", "décibel"],
      MHz: ["mégahertz", "mégahertz"],
      GHz: ["gigahertz", "gigahertz"],
      ns: ["nanosecondes", "nanoseconde", 1],
      ps: ["picosecondes", "picoseconde", 1]
    },
    ops: {
      sum: "la somme",
      prod: "le produit",
      coprod: "le coproduit",
      int: "l'intégrale",
      iint: "l'intégrale double",
      iiint: "l'intégrale triple",
      oint: "l'intégrale curviligne",
      bigcup: "l'union",
      bigcap: "l'intersection",
      bigoplus: "la somme directe",
      bigotimes: "le produit tensoriel",
      bigvee: "la disjonction",
      bigwedge: "la conjonction"
    },
    fn: {
      sin: "sinus",
      cos: "cosinus",
      tan: "tangente",
      cot: "cotangente",
      sec: "sécante",
      csc: "cosécante",
      arcsin: "arc sinus",
      arccos: "arc cosinus",
      arctan: "arc tangente",
      arccot: "arc cotangente",
      sinh: "sinus hyperbolique",
      cosh: "cosinus hyperbolique",
      tanh: "tangente hyperbolique",
      coth: "cotangente hyperbolique",
      log: "log",
      ln: "logarithme népérien",
      lg: "log",
      exp: "exponentielle",
      det: "le déterminant",
      gcd: "le PGCD",
      lcm: "le PPCM",
      max: "le maximum",
      min: "le minimum",
      sup: "la borne supérieure",
      inf: "la borne inférieure",
      lim: "la limite",
      limsup: "la limite supérieure",
      liminf: "la limite inférieure",
      arg: "l'argument",
      deg: "le degré",
      dim: "la dimension",
      ker: "le noyau",
      Pr: "la probabilité",
      sgn: "le signe",
      tr: "la trace",
      rank: "le rang",
      argmax: "arg max",
      argmin: "arg min"
    },
    greek: { beta: "bêta", zeta: "zêta", eta: "êta", theta: "thêta", xi: "ksi", rho: "rhô", chi: "khi", omega: "oméga" },
    // "Symboles simples": each symbol said with what it looks like, for someone who writes it
    // down without knowing it ("appartient à (signe E arrondi)").
    // grammars and automata (readGrammar in speechmath.js)
    grammar: { to: "donne", arrow: "une flèche vers la droite", rule: "règle", or: "ou", bar: "une barre verticale", between: "barre", derives: "se dérive en", derivesStar: "se dérive étoile en", derivesPlus: "se dérive plus en", doubleArrow: "une double flèche vers la droite", by: "par", towards: "vers", dollar: "dollar", dollarShape: "un S barré", item: "l'item", itemWith: "avec", open: "parenthèse ouvrante", close: "parenthèse fermante", star: "étoile", plus: "exposant plus", range: "à", length: "la longueur de", count: "le nombre de", inWord: "dans", start: "état initial", final: "état final", startFinal: "état initial et final", dot: "point", dotShape: "un gros point", closure: "epsilon-fermeture de", dashF: "tiret F", of: "de", and: "et", openSquare: "crochet ouvrant", closeSquare: "crochet fermant", accept: "accepter" },
    shapes: {
      w: {
        in: "appartient à (signe E arrondi)",
        notin: "n'appartient pas à (signe E arrondi barré)",
        ni: "contient l'élément (signe E arrondi à l'envers)",
        subset: "est inclus dans (signe en forme de C)",
        subseteq: "est inclus ou égal à (signe C avec un trait dessous)",
        subsetneq: "est strictement inclus dans (signe C avec un trait barré dessous)",
        supset: "contient (signe C à l'envers)",
        supseteq: "contient ou égale (signe C à l'envers avec un trait dessous)",
        cup: "union (signe U)",
        cap: "inter (signe U à l'envers)",
        setminus: "privé de (une barre oblique inversée)",
        emptyset: "l'ensemble vide (un zéro barré)",
        forall: "pour tout (signe A à l'envers)",
        exists: "il existe (signe E à l'envers)",
        nexists: "il n'existe pas (signe E à l'envers barré)",
        existsOne: "il existe un unique (signe E à l'envers suivi d'un point d'exclamation)",
        not: "non (un trait avec un petit crochet vers le bas)",
        xor: "ou exclusif (signe plus dans un cercle)",
        oplus: "somme directe (signe plus dans un cercle)",
        otimes: "produit tensoriel (signe croix dans un cercle)",
        implies: "implique (double flèche vers la droite)",
        impliedby: "est impliqué par (double flèche vers la gauche)",
        iff: "si et seulement si (double flèche dans les deux sens)",
        to: "tend vers (flèche vers la droite)",
        gets: "reçoit (flèche vers la gauche)",
        leftrightarrow: "correspond à (flèche dans les deux sens)",
        mapsto: "a pour image (flèche avec un petit trait au départ)",
        lt: "est inférieur à (signe inférieur pointé vers la gauche)",
        gt: "est supérieur à (signe supérieur pointé vers la droite)",
        le: "est inférieur ou égal à (signe inférieur avec un trait dessous)",
        ge: "est supérieur ou égal à (signe supérieur avec un trait dessous)",
        ne: "est différent de (signe égal barré)",
        approx: "est environ égal à (deux vagues l'une sur l'autre)",
        equiv: "est équivalent à (signe égal à trois traits)",
        cong: "est congru à (signe égal à trois traits)",
        sim: "est semblable à (une vague)",
        follows: "suit (une vague)",
        following: "suivant (une vague)",
        letFollow: "suivant (une vague)",
        propto: "est proportionnel à (signe alpha ouvert)",
        pm: "plus ou moins (signe plus avec un trait dessous)",
        mp: "moins ou plus (signe moins avec un plus dessous)",
        infty: "l'infini (un 8 couché)",
        partial: "d rond (un d arrondi vers la gauche)",
        nabla: "nabla (un triangle la pointe en bas)",
        therefore: "donc (trois points en triangle)",
        because: "car (trois points en triangle la pointe en bas)",
        triangle: "triangle (un petit triangle)",
        symdiff: "différence symétrique (un petit triangle)",
        parallel: "est parallèle à (deux traits verticaux)",
        perp: "est perpendiculaire à (un T à l'envers)",
        vdash: "passe à (un T couché avec la barre à gauche)",
        mid: "tel que (un trait vertical)",
        given: "sachant (un trait vertical)",
        divides: "divise (un trait vertical)",
        ndivides: "ne divise pas (un trait vertical barré)",
        factorial: "factorielle (un point d'exclamation)",
        circ: "rond (un petit rond)",
        hook: "s'injecte dans (flèche avec un crochet)",
        dots: "et ainsi de suite (trois points)",
        inSetHead: "appartenant à (signe E arrondi)",
        letIn: "appartenant à (signe E arrondi)",
        notInSetHead: "n'appartenant pas à (signe E arrondi barré)",
        wedge: "et (signe V à l'envers)",
        vee: "ou (signe V)",
        // Boolean algebra: + is "ou", · is "et", as the course writes them
        logic_plus: "ou (signe plus)",
        logic_cdot: "et (un point au milieu)",
        logic_times: "et (un point au milieu)"
      },
      ops: {
        sum: "la somme (grand sigma)",
        prod: "le produit (grand pi)",
        int: "l'intégrale (un S allongé)",
        iint: "l'intégrale double (deux S allongés)",
        iiint: "l'intégrale triple (trois S allongés)",
        oint: "l'intégrale curviligne (un S allongé avec un rond)",
        bigcup: "l'union (grand U)",
        bigcap: "l'intersection (grand U à l'envers)"
      },
      greek: "la lettre grecque {g}",
      bb: "{l} double barre",
      barOne: "non {x} ({x} avec une barre au-dessus)"
    },
    fractions: { "1/2": "un demi", "1/3": "un tiers", "2/3": "deux tiers", "1/4": "un quart", "3/4": "trois quarts" },
    ord(n) {
      const words = { 2: "seconde", 3: "troisième", 4: "quatrième", 5: "cinquième" };
      if (words[n]) return words[n];
      return /^\d+$/.test(n) ? n + "e" : n + "-ième";
    }
  };
  var LOCALES = { en, fr };
  function getLocale(lang) {
    const base = String(lang || "en").toLowerCase().split(/[-_]/)[0];
    return LOCALES[base] || en;
  }
  var ENGLISH = en;

  // src/js/lang-detect.js
  var FR_WORDS = new Set("le la les un une des du de et est sont pour dans avec sur pas que qui ce cette ces au aux il elle nous vous ils elles ne mais ou donc si son sa ses leur leurs été être avoir fait comme aussi très tout tous toute toutes alors ainsi entre sans sous chez où quand voici voilà égale vaut donne soit puis ensuite enfin réponse solution calcul calculer nombre peut faut y par vers selon chaque car puisque lorsque fonction fonctions équation équations droite courbe suite suites dérivée intégrale limite limites réel réels entier entiers vecteur vecteurs milieu longueur masse vitesse quantité matière valeur valeurs vérifie mesure commande commandes fichier fichiers dossier dossiers répertoire ligne lignes tapez exécutez ouvrez affiche permet erreur".split(" "));
  var FR_PHRASES = /\bon (?:a|peut|obtient|trouve|cherche|calcule|divise|pose|note|sait|remarque|utilise|en déduit|factorise|résout)\b/g;
  var EN_WORDS = new Set("the and is are was were be been of to in that it for with this these those at by from but not then so we you they he she his her their our your its which what when where who how there here can will would should could has have had do does did equals gives answer solution step first next finally let find function functions equation equations derivative therefore because since each every value values solve using real integer integers number numbers line curve limit sum area length speed mass command commands file files folder directory run open error shows prints".split(" "));
  var FR_MORE = new Set("exemple exemples langue langues texte textes mot mots cours langage langages automate automates jeton jetons axiome axiomes arbre arbres sommet sommets graphe graphes flot flots coupe coupes contrainte contraintes chemin chemins marge marges gauche lexicale ambigu forme formes ordonnancement couvrant minimale maximale loi lois uniforme classe abstraite attribut attributs processus noyau tampon tas pile piles liste listes tableau tableaux boucle boucles trame trames paquet paquets routage adresse adresses masque passerelle".split(" "));
  var FR_ENDING = /(?:iques?|eux|euses?|eurs?|aires?|oires?|elles?|ettes?|ismes?|istes?|tifs?)$/;
  function looksFrench(term) {
    return String(term || "").toLowerCase().split(/[\s'’-]+/).filter(Boolean).some((w) => FR_WORDS.has(w) && !EN_WORDS.has(w) || FR_MORE.has(w) || FR_ENDING.test(w) || /[àâçéèêëîôùûœ]/.test(w));
  }
  function detectLang(text, fallback = "en") {
    const { fr: fr2, en: en2 } = scores(text);
    if (en2 === 0 && fr2 >= 1) return "fr";
    if (fr2 === 0 && en2 >= 1) return "en";
    if (fr2 + en2 < 2) return fallback;
    if (fr2 === en2) return fallback;
    return fr2 > en2 ? "fr" : "en";
  }
  function detectLangSure(text) {
    const { fr: fr2, en: en2 } = scores(text);
    const hi = Math.max(fr2, en2), lo = Math.min(fr2, en2);
    if (hi >= 3 && hi >= 2 * lo) return fr2 > en2 ? "fr" : "en";
    return null;
  }
  function scores(text) {
    const plain = String(text || "").replace(/```[\s\S]*?(```|$)/g, " ").replace(/`[^`\n]*`?/g, " ").replace(/\$\$[\s\S]*?(\$\$|$)|\$[^$\n]*\$|\\\[[\s\S]*?(\\\]|$)|\\\([\s\S]*?(\\\)|$)/g, " ").replace(/[a-z][a-z0-9+.-]*:\/\/\S+/gi, " ").replace(/(^|\s)(?:~|\.{1,2})?\/\S*/g, " ").replace(/\\[a-zA-Z]+/g, " ").toLowerCase();
    let fr2 = 0, en2 = 0;
    const elisions = plain.match(/\b(?:l|d|qu|j|n|s|c|m|t)['’][a-zàâäçéèêëîïôöùûüÿœ]/g);
    if (elisions) fr2 += elisions.length * 1.5;
    const accents = plain.match(/[àâçéèêëîïôûùüÿœ]/g);
    if (accents) fr2 += Math.min(accents.length * 0.5, 6);
    const phrases = plain.match(FR_PHRASES);
    if (phrases) fr2 += phrases.length * 2;
    for (const w of plain.match(/[a-zàâäçéèêëîïôöùûüÿœ]+/g) || []) {
      if (FR_WORDS.has(w)) fr2++;
      if (EN_WORDS.has(w)) en2++;
    }
    return { fr: fr2, en: en2 };
  }

  // src/js/mathfix.js
  var TEX_DOCUMENT = /\\(?:documentclass|usepackage|maketitle|section|subsection|chapter|newcommand|renewcommand|includegraphics|item|textbf|textit|begin\{(?:document|itemize|enumerate|tabular|figure|table|verbatim|center)\})(?![A-Za-z])/;
  var TEX_COMMAND = new RegExp("\\\\(?:" + [
    "[dt]?frac",
    "cfrac",
    "sqrt",
    "[dt]?binom",
    "sum",
    "prod",
    "i{0,2}int",
    "oint",
    "lim(?:sup|inf)?",
    "sup",
    "inf",
    "max",
    "min",
    "log",
    "ln",
    "exp",
    "sin",
    "cos",
    "tan",
    "arc(?:sin|cos|tan)",
    "det",
    "ker",
    "dim",
    "times",
    "cdot",
    "cdots",
    "ldots",
    "dots",
    "div",
    "pm",
    "mp",
    "ast",
    "circ",
    "leq?",
    "geq?",
    "leqslant",
    "geqslant",
    "neq?",
    "approx",
    "equiv",
    "sim",
    "simeq",
    "cong",
    "propto",
    "ll",
    "gg",
    "in",
    "notin",
    "ni",
    "subset(?:eq)?",
    "supset(?:eq)?",
    "cup",
    "cap",
    "bigcup",
    "bigcap",
    "setminus",
    "emptyset",
    "varnothing",
    "forall",
    "exists",
    "nexists",
    "neg",
    "lnot",
    "wedge",
    "land",
    "vee",
    "lor",
    "oplus",
    "otimes",
    "implies",
    "iff",
    "to",
    "mapsto",
    "(?:long)?(?:left|right|leftright)arrow",
    "(?:Long)?(?:Left|Right|Leftright)arrow",
    "infty",
    "partial",
    "nabla",
    "angle",
    "perp",
    "parallel",
    "overline",
    "underline",
    "widehat",
    "hat",
    "bar",
    "vec",
    "overrightarrow",
    "tilde",
    "dot",
    "ddot",
    "boxed",
    "mathbb",
    "mathcal",
    "mathrm",
    "mathbf",
    "mathfrak",
    "operatorname",
    "left",
    "right",
    "lvert",
    "rvert",
    "lVert",
    "rVert",
    "lfloor",
    "rfloor",
    "lceil",
    "rceil",
    "langle",
    "rangle",
    "alpha",
    "beta",
    "gamma",
    "delta",
    "varepsilon",
    "epsilon",
    "zeta",
    "eta",
    "theta",
    "iota",
    "kappa",
    "lambda",
    "mu",
    "nu",
    "xi",
    "pi",
    "rho",
    "sigma",
    "tau",
    "upsilon",
    "varphi",
    "phi",
    "chi",
    "psi",
    "omega",
    "Gamma",
    "Delta",
    "Theta",
    "Lambda",
    "Xi",
    "Pi",
    "Sigma",
    "Phi",
    "Psi",
    "Omega",
    "begin\\{(?:aligned|align\\*?|cases|[pbvBV]?matrix|array|gathered|equation\\*?)\\}"
  ].join("|") + ")(?![A-Za-z])");
  var LONE_COMMAND = /^\\[A-Za-z]+(?:\{\})*$/;
  var NEEDS_ARGUMENT = /^\\(?:[dt]?frac|cfrac|sqrt|[dt]?binom|overline|underline|widehat|hat|bar|vec|overrightarrow|tilde|dot|ddot|boxed|mathbb|mathcal|mathrm|mathbf|mathfrak|operatorname|left|right)\b/;
  var LOOKS_LIKE_CODE = /[";#]|[A-Za-z]:\\|^\s*[:/~.]|\\[nt](?![A-Za-z])|\[\^?(?:a-z|A-Z|0-9)/;
  var delimited = (s) => {
    const m = /^\s*(?:\$\$([\s\S]+)\$\$|\$([^$]+)\$|\\\(([\s\S]+)\\\)|\\\[([\s\S]+)\\\])\s*$/.exec(s);
    return m ? (m[1] ?? m[2] ?? m[3] ?? m[4]).trim() : null;
  };
  function inlineFormula(code) {
    const inner = delimited(code);
    if (inner != null) {
      if (/^\s*\$/.test(code)) return /^[A-Z_][A-Z_0-9]+$/.test(inner) ? null : inner;
      return TEX_COMMAND.test(inner) || /^[A-Za-z]\s*[=^_<>+]/.test(inner) ? inner : null;
    }
    if (!TEX_COMMAND.test(code) || TEX_DOCUMENT.test(code) || LOOKS_LIKE_CODE.test(code)) return null;
    if (LONE_COMMAND.test(code.trim()) && NEEDS_ARGUMENT.test(code.trim())) return null;
    return code.includes("$") ? null : code.trim();
  }
  function fencedFormulas(info, body) {
    const lang = info.trim().toLowerCase();
    const text = body.trim();
    if (!text || TEX_DOCUMENT.test(text)) return null;
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!/^(?:latex|tex|math|katex|mathjax)$/.test(lang)) {
      if (lang && !/^(?:text|plaintext|txt|markdown|md)$/.test(lang)) return null;
      return delimited(text) != null || lines.every((l) => delimited(l) != null && TEX_COMMAND.test(l)) ? text : null;
    }
    if (/\$|\\\[|\\\(/.test(text)) return text;
    if (/\\\\|\\begin\{/.test(text)) return `$$${/\\begin\{/.test(text) ? text : `\\begin{aligned}${text}\\end{aligned}`}$$`;
    return lines.map((l) => `$$${l}$$`).join("\n");
  }
  var TEX_ACCENTS = { "`": ["̀", /[aeu]/i], "'": ["́", /e/i], "^": ["̂", /[aeiou]/i], '"': ["̈", /[aeiou]/i], "~": ["̃", /n/i] };
  var AFTER_ACUTE = new RegExp("^(?:e?s?(?!\\p{L})|[aeiouyàâèéêîïôûü]|(?:[bcdfgjklmnpqrstvz]|[bcdfgkptv][lr]|ch|ph|th|gn|qu)[aeiouyàâèéêîïôûü\\\\])", "iu");
  var isLetter = (c) => new RegExp("\\p{L}", "u").test(c);
  function texAccents(tex2) {
    if (!/\\[`'^"~c]/.test(tex2)) return tex2;
    return tex2.replace(/\\([`'^"~])(?:\{\\?([A-Za-z])\}|\\?([A-Za-z])|)/g, (all, sign2, a, b, at2, whole2) => {
      const [mark2, letters] = TEX_ACCENTS[sign2], c = a || b || "";
      const before = whole2[at2 - 1] ?? "", after = whole2.slice(at2 + all.length);
      const touches = isLetter(before) || isLetter(after[0] ?? "");
      const ok = c && letters.test(c) && (a || touches || sign2 === "`" && /^a$/i.test(c) && /^\s+[a-zà-ÿ]/.test(after)) && !(/[A-Z]/.test(c) && /[a-zà-ÿ]/.test(before)) && (sign2 !== "'" || AFTER_ACUTE.test(after)) && (sign2 !== '"' || isLetter(before));
      if (ok) return (c + mark2).normalize("NFC");
      return sign2 === "'" || sign2 === '"' ? sign2 + all.slice(2) : all;
    }).replace(/\\c(?:\{([cC])\}|[ \t]+([cC])(?![A-Za-z]))/g, (_, a, b) => (a || b) === "c" ? "ç" : "Ç");
  }
  var MACRON = "ĀāĒēĪīŌōŪūȲȳḠḡ";
  var HAT = "ĈĉĜĝĤĥĴĵŜŝŴŵŶŷẐẑ";
  var BARRED = `(?:[${MACRON}]|[A-Za-z][₀-₉]+[\\u0304\\u0305]|[^\\s$\`\\\\{}()\\u0300-\\u036f][\\u0304\\u0305])`;
  var BAR_RUN = new RegExp(`${BARRED}(?:[ \\u0304\\u0305]*${BARRED})*`, "gu");
  var MARKED = new RegExp(`[${MACRON}${HAT}\\u0302-\\u0305\\u20d7]|\\p{L}[¯‾ˉ]`, "u");
  var MARKED_RUN = new RegExp(`(?:[^\\s$\`\\\\{}()\\u0300-\\u036f][\\u0302-\\u0305\\u20d7]|[${MACRON}${HAT}])+`, "gu");
  var FOREIGN_WORD = new RegExp(`[\\p{Ll}][${MACRON}${HAT}]|[${MACRON}${HAT}][\\p{Ll}]`, "u");
  var unmarked = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function markedLetters(tex2) {
    if (!MARKED.test(tex2)) return tex2;
    return tex2.replace(new RegExp("(\\p{L})[¯‾ˉ]", "gu"), "$1̅").replace(/([A-Za-z]?)\(([^()$]*(?:\([^()$]*\)[^()$]*)*)\)[\u0304\u0305]/g, (_, f, x) => f ? `${f}(\\overline{${unmarked(x)}})` : `\\overline{${unmarked(x)}}`).replace(BAR_RUN, (run) => {
      const bare4 = unmarked(run).trim();
      return /[^\p{L}\s]/u.test(bare4) ? `\\overline{${bare4}}` : bare4.replace(/\S/gu, "\\overline{$&}");
    }).replace(new RegExp(`[${HAT}]|\\p{L}\\u0302`, "gu"), (c) => `\\hat{${unmarked(c)}}`).replace(new RegExp("(\\p{L})\\u0303", "gu"), "\\tilde{$1}").replace(/([A-Z]{2})\u20d7/g, "\\overrightarrow{$1}").replace(new RegExp("(\\p{L})\\u20d7", "gu"), "\\vec{$1}").replace(/([_^])(\\(?:overline|hat|tilde|vec|overrightarrow)\{[^{}]*\})/g, "$1{$2}");
  }
  var FORMULA_WORD = /^[A-Za-z0-9\u0370-\u03ff()[\]{}=<>≤≥≠≈+\-−*/·×∩∪∈|,;.^_'′\\²³¹⁰-ₜ\u02b0-\u02e3\u1d2c-\u1d6aⱼ~∼]+$/;
  var balanced = (s) => s.split("(").length === s.split(")").length && s.split("[").length === s.split("]").length;
  function markedWords(text) {
    if (!MARKED.test(text)) return text;
    const long = (run) => /\s/.test(run) && /[^\p{L}\s]/u.test(unmarked(run)) ? `$${markedLetters(run)}$` : run;
    return text.replace(/[A-Za-z]?\([^()$\n]*\)[\u0304\u0305]/g, (m) => `$${markedLetters(m)}$`).replace(BAR_RUN, long).replace(/[^\s$]+/g, (word) => {
      if (!MARKED.test(word) || FOREIGN_WORD.test(word) && !/[\u0302-\u0305\u20d7]/.test(word)) return word;
      const [, before, inside2, end] = /^([«"“'’*_]*)([\s\S]*?)([.,;:!?»"”*_]*)$/.exec(word);
      const tex2 = markedLetters(inside2);
      if (balanced(inside2) && FORMULA_WORD.test(tex2) && !/[a-z]{2}/.test(tex2.replace(/\\[a-z]+/g, " "))) return `${before}$${tex2}$${end}`;
      return word.replace(MARKED_RUN, (run) => `$${markedLetters(run)}$`);
    });
  }
  var TEXT_GROUP = /\\(?:text(?:rm|bf|it|sf|tt|normal)?|mbox|operatorname\*?)\s*\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g;
  var L = "A-Za-zÀ-ÖØ-öø-ÿœŒ";
  var A_WORD = `(?:(?:[ldnscjmtLDNSCJMT]|[Qq]u)['’][${L}]{2,}|[${L}]{2,}(?:-[${L}]{2,})+|[${L}]+)`;
  var WORD_RUN = new RegExp(`\\\\[A-Za-z]+|\\\\[^A-Za-z]|${A_WORD}(?: +(?:\\d+(?= +[${L}])|${A_WORD}))*`, "g");
  var ACCENTED = /[À-ÖØ-öø-ÿœŒ]/;
  var LINKING = /^(?:et|ou|si|sinon|avec|pour|donc|car|alors|sachant|où|and|or|if|then|else|given|where|otherwise)$/;
  var LITTLE = /^(?:une?|des?|du|les?|la|aux?|en|par|sur|est|sont|the|of|is|are|an|by|on|at|to|in)$/;
  var FUNCTION = /^(?:ln|log|exp|sin|cos|tan|max|min|Pr)$/;
  var NAME = /^(?:[Vv]ar|[Cc]ov|[Cc]ard|Esp)$/;
  var MAYBE_WORDS = new RegExp(`[À-ÖØ-öø-ÿœŒ]|(?:^|[^\\\\A-Za-z])(?:${[LINKING, LITTLE, FUNCTION, NAME].map((r) => r.source.slice(1, -1)).join("|")})(?![A-Za-z])|\\d\\s?%`);
  function wordsInMaths(tex2) {
    if (!MAYBE_WORDS.test(tex2)) return tex2;
    return tex2.replace(/(\d\s?)%/g, "$1\\%").replace(WORD_RUN, (run, at2, whole2) => {
      if (run[0] === "\\") return run;
      const before = whole2.slice(0, at2), after = whole2.slice(at2 + run.length);
      const words = run.split(/ +/), several = (w) => w.length > 1 && !/^(?:[A-Z]+|\d+)$/.test(w) && !FUNCTION.test(w) && !NAME.test(w);
      const calls = /^\s*(?:\\left\s*)?[([]|^\s*\\\{/.test(after);
      const sentence = words.some((w) => w === "à" || w.length > 1 && ACCENTED.test(w)) || words.filter(several).length > 1 && words.some((w) => LITTLE.test(w)) && words.some((w) => /^[a-z'’-]{3,}$/.test(w) && !LINKING.test(w));
      const wordy = words.map((w, i2) => sentence ? w === "à" || several(w) : LINKING.test(w) && words.length + (/[^\s({[]\s*$/.test(before) ? 1 : 0) + (/^\s*[^\s)}\]]/.test(after) ? 1 : 0) > 1 && (i2 > 0 || /(?:^|[\s()[\]{}|,;=\d])$/.test(before)) && (i2 < words.length - 1 || /^(?:$|[\s()[\]{}|,;=\d\\])/.test(after)) && (words.length > 1 || /\s$/.test(before) || /^\s/.test(after)));
      let out = "", i = 0;
      const space = (k) => k > 0 || /\s$/.test(before) ? " " : "";
      while (i < words.length) {
        if (wordy[i]) {
          const end = sentence ? wordy.lastIndexOf(true) : i;
          const more = end < words.length - 1 || /^\s/.test(after);
          const text = `\\text{${space(i)}${words.slice(i, end + 1).join(" ")}${more ? " " : ""}}`;
          out += /[_^]\s*$/.test(before) && i === 0 ? `{${text}}` : text;
          i = end + 1;
          continue;
        }
        const w = words[i], last = i === words.length - 1, next2 = words[i + 1];
        const called = last ? calls || /^\s+[\d\\]/.test(after) && w !== "max" && w !== "min" || w === "log" && /^\s*_/.test(after) : /^(?:\d+|[A-Za-z])$/.test(next2);
        const asked = called && !(i === 0 && /[_^]\s*$/.test(before));
        out += (i > 0 && !wordy[i - 1] ? " " : "") + (asked && FUNCTION.test(w) ? `\\${w}` : asked && NAME.test(w) && (last || /^[A-Z]$/.test(next2)) ? `\\operatorname{${w}}` : w);
        i++;
      }
      return out;
    });
  }
  var LOOSE = /[_^]\s*(?:\d\d|[-−]\s*[\dA-Za-z\\]|\()|[<>!=]=|=<|[=-]>|\\(?:sum|prod)\s*_[a-z]\s*=/;
  var CODE_IN_IT = /&&|\|\||["#;]\s*$|==/;
  var NUMBER = "\\d+(?:(?:[.,]|\\{,\\})\\d+)?";
  var LOOSE_E = new RegExp(`((?:^|[^A-Za-z\\\\])e\\s*\\^)\\s*([-−](?:${NUMBER})?(?:\\\\[a-z]+ ?|[a-z](?![a-z]))?(?:[a-z](?![a-z]))?)(?![\\d}])`, "g");
  var LOOSE_POWER = new RegExp(`([_^])\\s*((?:[-−]\\s*)?${NUMBER}|[-−]\\s*[A-Za-z](?![A-Za-z]))`, "g");
  var RULE_START = /^\s*(?:\(?\d+\s*[:.)]\s*)?(?:[A-Z]\w*'*|\\(?:text|mathrm)\s*\{[^{}]*\}|<[^<>]*>|\\langle(?![A-Za-z])[^<>]*?\\rangle)\s*(?:\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|::=)/;
  var SIGN_ALONE = /(?:\\(?:to|rightarrow|mid)(?![A-Za-z])|\|)\s*(?:[<>!]=|=>|->|<>)|(?:[<>!]=|=>|->)\s*(?:\\mid(?![A-Za-z])|\||$)/;
  var RULE_SIDE = /\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?:[\sA-Z'<>=!+*/().;|-]|id|num|\\(?:(?:text|mathrm)\s*\{[^{}]*\}|mid(?![A-Za-z])|(?:var)?epsilon(?![A-Za-z])|[,;:! ]))*$/;
  function tidyTex(tex2) {
    if (/\\[.+*?]/.test(tex2)) tex2 = tex2.replace(/\\(?:text\w*|math\w+)\s*\{[^{}]*\}|\\\\|\\([.+*?])/g, (all, c) => c ? `\\backslash ${c}` : all);
    if (!LOOSE.test(tex2) || CODE_IN_IT.test(tex2)) return tex2;
    if (/[<>!]=|=>|->/.test(tex2) && RULE_START.test(tex2) && (SIGN_ALONE.test(tex2) || RULE_SIDE.test(tex2))) return tex2;
    const tidy3 = (part) => part.replace(/(\\(?:sum|prod)\s*)_([a-z])\s*=\s*(\w)(?=\s*\^)/g, "$1_{$2=$3}").replace(/(.?)\s*([_^])\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, (_, base, sign2, x) => {
      const named2 = sign2 === "^" ? /[a-dfghuvxyzA-Z]/.test(base) : /[X-Z]/.test(base) && /^\s*\w\s*$/.test(x);
      return `${base}${sign2}{${named2 ? `(${x})` : x}}`;
    }).replace(LOOSE_E, "$1{$2}").replace(LOOSE_POWER, (all, sign2, x) => x.length === 1 ? all : `${sign2}{${x.replace("−", "-")}}`).replace(/<=+>/g, "\\Leftrightarrow ").replace(/=+>/g, "\\Rightarrow ").replace(/<=|=</g, "\\leq ").replace(/>=/g, "\\geq ").replace(/(.?)!=/g, (all, before) => /[\dnk)}]/.test(before) ? all : `${before}\\neq `).replace(/-+>/g, "\\to ");
    let out = "", last = 0;
    for (const m of tex2.matchAll(TEXT_GROUP)) {
      out += tidy3(tex2.slice(last, m.index)) + m[0];
      last = m.index + m[0].length;
    }
    return out + tidy3(tex2.slice(last));
  }
  var FOLLOWS = /([A-Z](?:_\{?\w+\}?)?)\s*~\s*(?=\\(?:mathcal|mathscr|mathrm|text|operatorname)\s*\{|[BPGEUHN]\s*(?:\\left\s*)?\()/g;
  function fixTex(tex2, words = true) {
    tex2 = tidyTex(tex2);
    if (!/[\\`´~]/.test(tex2) && !MARKED.test(tex2) && !(words && MAYBE_WORDS.test(tex2))) return tex2;
    const s = texAccents(tex2).replace(FOLLOWS, "$1 \\sim ");
    let out = "", last = 0;
    const maths2 = (part) => {
      const said2 = markedLetters(part.replace(/([A-Za-z\d)\]}])[`´]/g, "$1'"));
      return words ? wordsInMaths(said2) : said2;
    };
    for (const m of s.matchAll(TEXT_GROUP)) {
      out += maths2(s.slice(last, m.index)) + m[0];
      last = m.index + m[0].length;
    }
    return out + maths2(s.slice(last));
  }
  var SEGMENT = /\\\$|``(?!`)[^\n]*?[^`]``(?!`)|([A-Za-z])`(?=[\s),;:=.|∩∪]|$)|`[^`\n]+`|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:\\.|[^$\\\n])+\$/g;
  function fixMarks(text) {
    const s = text.replace(new RegExp("(\\p{L}?)\\\\`(?:\\{([aeuAEU])\\}|([aeuAEU]))(?=(\\p{L}?)(\\s+[a-zà-ÿ])?)", "gu"), (m, before, a, b, after, next2) => before || after || next2 && /a/i.test(a || b) ? before + ((a || b) + "̀").normalize("NFC") : m).replace(new RegExp("\\p{L}[\\u0300-\\u036f]+", "gu"), (m) => m.normalize("NFC"));
    let out = "", last = 0;
    const words = (part) => markedWords(/\\['"^c]/.test(part) ? texAccents(part) : part);
    const add = (part) => {
      out += (out.endsWith("$") && part.startsWith("$") ? " " : "") + part;
    };
    for (const m of s.matchAll(SEGMENT)) {
      add(words(s.slice(last, m.index)));
      last = m.index + m[0].length;
      if (m[1]) add(`${m[1]}'`);
      else if (/^(?:\\\$|`)/.test(m[0])) add(m[0]);
      else {
        const two = m[0].startsWith("$") && m[0][1] !== "$" ? 1 : 2, inside2 = m[0].slice(two, -two);
        const sure = two === 2 || !/^\s|\s$/.test(inside2) && !/^\d/.test(s.slice(last)) || MATHS_INSIDE.test(inside2);
        add(m[0].slice(0, two) + fixTex(inside2, sure) + m[0].slice(-two));
      }
    }
    add(words(s.slice(last)));
    return out;
  }
  var HAS_MARKS = new RegExp(`\\\\[\`'^"~]|\\\\c[ {]|[A-Za-z][\`´]|[A-Z}]\\s*~|[\\u0300-\\u036f]|${MARKED.source}`, "u");
  var INTERVAL = /^\][ \t]*(?:\\[A-Za-z]+|[ \t](?![A-Za-zÀ-ÿ]{2})|[^\s\\[\]=→,;$])+[,;][^[\]=→$\n]*[[\]]/;
  var NEW_BLOCK = /^[ \t]*(?:\||[-*•][ \t]|\d+[.)][ \t]|#{1,6}[ \t]|>|```|\n|$)/;
  function opensMath(text, i) {
    const next2 = text[i + 1], then = text[i + 2];
    if (next2 === void 0 || /\s/.test(next2)) return false;
    if (then === "$") return true;
    if (/[,;}"'’»”]/.test(next2) || next2 === "*" && then === "*" || next2 === "/" && !/\d/.test(then || "")) return false;
    if (/[.:!?]/.test(next2)) return then !== void 0 && !/\s/.test(then);
    if (next2 !== ")" && next2 !== "]") return true;
    const line = text.slice(text.lastIndexOf("\n", i - 1) + 1, i);
    return line.lastIndexOf(next2 === ")" ? "(" : "[") <= line.lastIndexOf(next2) || next2 === "]" && INTERVAL.test(text.slice(i + 1, i + 60));
  }
  var HIDDEN = /```[\s\S]*?(?:```|$)|``(?!`)[^\n]*?[^`]``(?!`)|`[^`\n]+`|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\\\$/g;
  var TABLE_RULE = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;
  var BAR_IN_MATHS = /\$[^$|]*[({][^$|)}]*\|[^$]*[)}][^$|]*\$|\$[^$|]*\|[^$|\s][^$|]*\|\$/;
  var PARSER_COLUMNS = /\|[\s*]*(?:pile|stack|entrée|input|tampon|buffer)(?![\p{L}\p{N}])/iu;
  var PARSER_WORD = /(?:^|[^\p{L}])(?:piles?|stack|entrées?|input|tampon|buffer|marqueur|marker|cha[iî]ne|string|action|(?:premier|suivant|first|follow)(?=\s*\()|LL|LR|SLR|LALR)(?![\p{L}])/iu;
  var SENTENCE = /(?:^|[\s(])(?:et|ou|car|est|sont|à|du|des|la|les|le|un|une|the|and|or|is|are|on|puis|dans|par|pour|avec|donc|devient|becomes|with|from)(?=[\s),.;:]|$)|(?:^|\s)[ld]['’][a-zà-ÿ]{3,}/i;
  function braceDepth(t) {
    let depth = 0;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === "\\") i++;
      else if (t[i] === "{") depth++;
      else if (t[i] === "}" && --depth < 0) return -1;
    }
    return depth;
  }
  var count = (t, re) => (t.match(re) || []).length;
  function canBeFormula(t, about) {
    if (!t || braceDepth(t) || /\\[A-Za-z]+\s*\{[^{}]*$/.test(t)) return false;
    const loose = /^\s|\s$/.test(t);
    if (loose && (!MATHS_INSIDE.test(t) || /^\s*[,;)}\]/]/.test(t) || /^\s/.test(t) && !/\s$/.test(t))) return false;
    const words = t.replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}/g, "").replace(/([\p{L}\p{N}}'])\([^()]*\)/gu, "$1");
    return !(SENTENCE.test(words) && (loose || about && !t.includes("\\"))) && !(about && !t.includes("\\") && PARSER_WORD.test(words));
  }
  function unfinished(t) {
    if (/^\\?.$|^\\[A-Za-z]+$/.test(t.trim())) return false;
    const s = t.replace(/\\(?:left|right|[bB]igg?[lrm]?)\s*(?:\\[{}|]|[^\sA-Za-z\\])/g, "");
    return count(s, /\\\{/g) !== count(s, /\\\}/g) || count(s, /[[\]]/g) % 2 === 1 || /[,;]\s*$/.test(s);
  }
  var IN_LIST = /^\s*(?:[,;/)\]}]|\\\}|\\(?:right|[bB]igg?r?)(?![A-Za-z]))/;
  function partsOfText(text, seen, table) {
    const lines = text.split("\n"), parts2 = [];
    let from = 0;
    lines.forEach((line, n) => {
      const at2 = from, end = at2 + line.length, hidden = seen.slice(at2, end);
      from = end + 1;
      if (!/^\s*\|/.test(hidden)) {
        if (line.trim()) table.columns = table.rows = table.parser = 0;
        parts2.push([at2, end, false]);
        return;
      }
      const bars = [...hidden.matchAll(/\\.|\|/g)].filter((m) => m[0] === "|").map((m) => at2 + m.index);
      const cells = bars.map((bar, k) => [bar + 1, bars[k + 1] ?? end]).filter(([a, b], k) => k < bars.length - 1 || text.slice(a, b).trim());
      if (TABLE_RULE.test(line)) {
        table.columns = cells.length;
        return;
      }
      if (!table.rows) {
        table.parser = PARSER_COLUMNS.test(line);
        table.columns = TABLE_RULE.test(lines[n + 1] || "") && lines[n + 1].includes("|") ? count(lines[n + 1], /-+/g) : 0;
      }
      table.rows = (table.rows || 0) + 1;
      const inside2 = (!table.parser || table.columns && cells.length > table.columns) && BAR_IN_MATHS.test(hidden), apart = !inside2 && (table.parser || table.columns && cells.length <= table.columns);
      for (const [a, b] of cells) if (apart || !inside2 && text.slice(a, b).trim() === "$") parts2.push([a, b, true]);
      if (!apart) parts2.push([at2, end, false]);
    });
    return parts2;
  }
  function endMarkers(markdown, table = {}) {
    const text = markdown.includes("$$") ? markdown.replace(/^[ \t]*\|.*$/gm, (row) => row.replace(/(\|[ \t]*)\$\$(?!\$)([^$|]*[^$|\\])\$(?=[ \t]*(?:\||$))/g, (m, bar, t) => `${bar}$\\$${t}$`).replace(/(\|[ \t]*)\$(?!\$)([^$|]*[^$|\\])\$\$(?=[ \t]*(?:\||$))/g, (m, bar, t) => `${bar}$${t}\\$$`)) : markdown;
    const seen = text.replace(HIDDEN, (m) => m.replace(/[^\n]/g, ""));
    const parts2 = partsOfText(text, seen, table);
    const dollars = [...seen.matchAll(/\$/g)].map((m) => m.index);
    if (!dollars.length) return text;
    const signs = /* @__PURE__ */ new Set(), done = /* @__PURE__ */ new Set();
    for (const [from, to, cell] of parts2) {
      const part = seen.slice(from, to), about = PARSER_WORD.test(part);
      const here = dollars.filter((p) => p >= from && p < to && !done.has(p));
      const fits = (t) => canBeFormula(t, about);
      for (let k = 0; k < here.length; k++) {
        const p = here[k], q = here[k + 1], opens = opensMath(seen, p);
        if (q !== void 0) {
          const inner = seen.slice(p + 1, q);
          if (opens && /\\[A-Za-z]+\s*\{[^{}]*$/.test(inner)) {
            let j = k + 1;
            while (j < here.length && braceDepth(seen.slice(p + 1, here[j])) > 0) j++;
            if (j < here.length) {
              k = j;
              continue;
            }
          }
          if (opens && unfinished(inner)) {
            let j = k + 1;
            const all = () => seen.slice(p + 1, here[j]), open = () => unfinished(all()) || /\s$/.test(all());
            while (j < here.length && open() && IN_LIST.test(seen.slice(here[j] + 1, to))) j++;
            if (j > k + 1 && j < here.length && !open() && !braceDepth(all()) && (all().includes("\\") || !(SENTENCE.test(all()) || PARSER_WORD.test(all())))) {
              for (let m = k + 1; m < j; m++) signs.add(here[m]);
              k = j;
              continue;
            }
          }
          if ((opens || /^\s/.test(inner)) && fits(inner)) {
            k++;
            continue;
          }
          if (/\\\$[ \t]*$/.test(text.slice(p + 1, q)) && !SENTENCE.test(inner) && fits(inner.trim())) {
            k++;
            continue;
          }
        } else if (opens && !cell) {
          const next2 = dollars.find((d) => d > p), inner = next2 === void 0 ? "" : seen.slice(p + 1, next2);
          if (fits(inner) && !inner.split("\n").slice(1).some((l) => NEW_BLOCK.test(l))) {
            done.add(next2);
            continue;
          }
        }
        const before = seen.slice(from, p), after = seen.slice(p + 1, to);
        const formula2 = here.slice(k + 1).some((q2) => !/\d\s?$/.test(seen.slice(from, q2)) && !/^\d[\d.,]*(?:\s|[;:!?)]|$)/.test(seen.slice(q2 + 1, to)));
        if (cell || formula2 || !(/\d\s?$/.test(before) || /^\d/.test(after) || !(before + after).trim())) signs.add(p);
      }
      for (const p of here) done.add(p);
    }
    return signs.size ? text.replace(/\$/g, (c, i) => signs.has(i) ? "\\$" : c) : text;
  }
  var MATHS_INSIDE = /\\[a-zA-Z]+|[A-Za-z0-9)\]}]\s*[\^_=<>+]|^\s*[A-Za-z]\s*$|^\s+-?\d+(?:[.,]\d+)?\s+$/;
  function fixMath(markdown, table) {
    let s = String(markdown ?? "");
    if (s.includes("~~~")) s = s.replace(/^([ \t]*)~~~+([^\n~]*)\n([\s\S]*?\n)[ \t]*~~~+[ \t]*$/gm, "$1```$2\n$3$1```");
    if (table || s.includes("$")) s = endMarkers(s, table);
    const marks = HAS_MARKS.test(s);
    if (!marks && !/[`$]|\\[([]/.test(s)) return s;
    const code = [];
    const keep = (m) => {
      code.push(m);
      return `${code.length - 1}`;
    };
    s = s.replace(/```([^\n`]*)\n([\s\S]*?)```/g, (m, info, body) => {
      const maths2 = fencedFormulas(info, body);
      return maths2 == null ? keep(m) : maths2;
    });
    s = s.replace(/```[\s\S]*$/, keep);
    if (marks || /[$\\]/.test(s) && MAYBE_WORDS.test(s)) s = fixMarks(s);
    s = s.replace(/`([^`\n]+)`/g, (m, c) => {
      const tex2 = inlineFormula(c);
      return tex2 == null ? keep(m) : `$${tex2}$`;
    });
    s = s.replace(/(^|[^\\$])\$(?!\$)((?:\\.|[^$\\\n])+)\$(?!\$)/g, (m, pre, inner) => inner !== inner.trim() && (MATHS_INSIDE.test(inner) || /\\\$[ \t]+$/.test(inner)) ? `${pre}$${inner.trim()}$` : m);
    if (LOOSE.test(s)) s = s.replace(/(^|[^\\$])(\$\$?)(?!\$)((?:\\[\s\S]|[^$\\])+)\2(?!\$)|(\\[([])([\s\S]+?)(\\[)\]])/g, (m, pre, mark2, inner, open, tex2, close) => mark2 ? inner.includes("\n\n") || mark2 === "$" && inner.includes("\n") ? m : `${pre}${mark2}${tidyTex(inner)}${mark2}` : `${open}${tidyTex(tex2)}${close}`);
    return s.replace(/\uE0F0(\d+)\uE0F1/g, (_, i) => code[Number(i)]);
  }
  var MAY_BECOME = new RegExp("^\\$[ \\t]+(?![,;)}\\]/])(?:\\\\[A-Za-z]*|[^\\p{L}\\\\$\\n|]|\\p{L}(?!\\p{L}))*$", "u");

  // src/js/probamath.js
  var L2 = "A-Za-zÀ-ÖØ-öø-ÿœŒ";
  var WORD = `(?:(?:[ldnscjmtLDNSCJMT]|[Qq]u)['’])?[${L2}]{2,}(?:-[${L2}]+)*`;
  var ORDINAL = `\\d+(?:ère|er|re|nde|nd|ème|e|st|rd|th)(?![${L2}])`;
  var PHRASE = new RegExp(`\\\\[A-Za-z]+|(?:${ORDINAL} +)?${WORD}(?: +(?:${WORD}|${ORDINAL}|\\d+(?![\\d.,])|[${L2}](?![${L2}(_^])))*`, "g");
  var KEPT = /(\\(?:text[a-z]*|mbox|operatorname\*?|math[a-z]+|begin|end|color)\s*\{[^{}]*\})/;
  var isWord = (w) => w.length > 3 && /[a-zà-ÿ]{3}/.test(w) && /[aeiouyà-ÿœ]/i.test(w) || /^(?:as|roi|six|dix|sac|non|oui|pas|ace|red|odd|win)$/i.test(w);
  function plainWords(tex2) {
    return tex2.split(KEPT).map((part, k) => k % 2 ? part : part.replace(PHRASE, (run, at2, whole2) => {
      if (run[0] === "\\" || !run.split(/ +/).some(isWord)) return run;
      return /[_^]\s*$/.test(whole2.slice(0, at2)) ? `{\\text{${run}}}` : `\\text{${run}}`;
    })).join("");
  }
  var UP = "²³¹⁰ⁱ⁴-⁾ⁿᵃᵇᶜᵈᵉᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻʲ";
  var DOWN = "₀-₎ₐ-ₜᵢᵣᵤᵥⱼ";
  var GAP = "[ \\t\\u00a0\\u202f]";
  var RAISED = new RegExp(`^[${UP}](?:[·.,/]?[${UP}])*`);
  var LOWERED = new RegExp(`^[${DOWN}](?:[,.]?[${DOWN}])*`);
  var SPACES = new RegExp(`^${GAP}*`);
  var fullSize = (small2) => small2.normalize("NFKC").replace(/\u2212/g, "-").replace(/(\d)[·.](?=\d)/g, "$1{,}");
  var HELD = /^\uE0F2\d+\uE0F3/;
  var PAIR = { "(": ")", "{": "}", "[": "]" };
  function closing(s, i) {
    const open = [PAIR[s[i]]];
    for (let k = i + 1; k < s.length; k++) {
      const c = s[k];
      if (c === "(" || c === "{" || c === "[" && s[i] === "[") open.push(PAIR[c]);
      else if (c === open[open.length - 1]) {
        open.pop();
        if (!open.length) return k + 1;
      } else if (c === ")" || c === "}") return -1;
    }
    return -1;
  }
  function list(text, ctx) {
    const s = /^\s*\d+(?:,\d+){2,}/.test(text) ? text.replace(/,(?=\S)/g, ", ") : text;
    for (let i = 0, tex2 = ""; ; ) {
      const start = i + /^\s*/.exec(s.slice(i))[0].length, x = maths(s, start, ctx, true);
      if (!x) return null;
      const between = /^\s*(?:[,;]|\\?\||\\mid(?![A-Za-z]))\s*/.exec(s.slice(x.end));
      tex2 += x.tex + (between ? between[0].replace("\\|", "|") : "");
      if (!between) return /\S/.test(s.slice(x.end)) ? null : tex2;
      i = x.end + between[0].length;
    }
  }
  var said = (s, ctx) => through(s, ctx, true, (x) => x.sure || x.relation || x.op || /^[A-Z](?![A-Za-z])/.test(x.tex), (tex2) => tex2);
  var inside = (s, ctx) => (s.includes("\\") ? s : list(s, ctx) ?? said(s, ctx)).trim();
  var EXPONENT = /^\^\s*(?:(\*|[-+−]?∞|[-+−](?:\d+(?:[.,]\d+)?)?[a-zλμθ]{0,2}(?![A-Za-z]))|(\d+(?:[.,]\d+)?|[A-Za-zλμ]))/;
  var AFTER_E = /^\^\s*([-+−]?(?:\d+(?:[.,]\d+)?)?[a-zλμθ]{0,2})(?![A-Za-z])/;
  function hung(s, k, base, ctx) {
    const got = { end: k, tex: "", index: false, power: false };
    for (; ; ) {
      const t = s.slice(got.end, got.end + 200);
      let m = /^([_^]) *([({])/.exec(t), more;
      if (m) {
        const end = closing(s, got.end + m[0].length - 1);
        if (end < 0) return got;
        more = `${m[1]}{${inside(s.slice(got.end + m[0].length, end - 1), ctx)}}`;
        got.end = end;
      } else if (m = RAISED.exec(t)) more = `^{${fullSize(m[0])}}`;
      else if (m = LOWERED.exec(t)) more = `_{${fullSize(m[0])}}`;
      else if (m = /^_([A-Za-z0-9\u0370-\u03ff]+)/.exec(t)) more = `_{${m[1]}}`;
      else if ((m = base === "e" ? AFTER_E.exec(t) : EXPONENT.exec(t)) && (m[1] || m[2])) more = `^{${(m[1] || m[2]).replace("−", "-")}}`;
      else if (/[A-Za-z}]$/.test(base) && (m = new RegExp("^['′’](?!\\p{LC})", "u").exec(t))) more = "'";
      else if (/(?:^.|\d|\))$/.test(base) && (m = /[\dnk)]$/.test(base) ? /^!/.exec(t) : /^!(?!=)/.exec(t))) more = "!";
      else return got;
      if (more[0] === "_") got.index = true;
      if (more[0] === "^") got.power = true;
      if (!/^[_^] *[({]/.test(t)) got.end += m[0].length;
      got.tex += more;
    }
  }
  var FUNCTION2 = /^(?:ln|log|exp|max|min)$/;
  var WORDY = /^(?:P|E|V|N|n|Var|Card|card|Esp)$/;
  var CALL = /^(?:[Vv]ar|[Cc]ov|[Cc]ard|[Cc]orr|Esp|exp|ln|log|max|min|[PpEVFfgGhHQσΦφρ])(?![\p{LC}\d])/u;
  var LAW = /^(?:\\mathcal\{[A-Z]\}|[BPGEUHN]|[A-Z][a-zé]{2,}) ?(?=\()/;
  var PRODUCT = /^(?:npq|np|nq|pq|nk|kp|kx|xf|xy|[ab][XYxy])(?![\p{LC}\d])/u;
  var SHORT = /^(?:Med|Me|Mo|EI|IQR|CV|Cv|[xynfpcdaNF]i)(?![\p{LC}\d])/u;
  var SETS = { ℕ: "N", ℝ: "R", ℤ: "Z", ℚ: "Q" };
  function atom(s, k, ctx, loose) {
    const t = s.slice(k, k + 400), c = t[0];
    const give = (end2, tex2, what) => {
      const h = hung(s, end2, tex2, ctx);
      return { ...what, end: h.end, tex: tex2 + h.tex, index: h.index, power: h.power, sure: !!what.sure || h.power && !/^[mshgldc]$/.test(tex2) || h.index && new RegExp("\\p{LC}", "u").test(tex2) };
    };
    let m = HELD.exec(t);
    if (m) return { ...give(k + m[0].length, m[0], { named: true }), held: true };
    if (/^[-−–+](?=[\d\p{LC}(√∞Σ∑∫\\\uE0F2])/u.test(t)) {
      const x = atom(s, k + 1, ctx, loose);
      return x && { ...x, tex: (c === "+" ? "+" : "-") + x.tex };
    }
    if (m = /^(?:√|(?:sqrt|racine)(?= *\()) */.exec(t)) {
      const at2 = k + m[0].length, end2 = s[at2] === "(" ? closing(s, at2) : -1;
      if (end2 > 0) return give(end2, `\\sqrt{${inside(s.slice(at2 + 1, end2 - 1), ctx)}}`, { named: true, sure: true });
      let x = atom(s, at2, ctx, loose), more;
      if (!x) return null;
      while (!x.number && s[x.end] === "(" && (more = atom(s, x.end, ctx, loose))) x = { ...more, tex: x.tex + more.tex };
      return { ...x, tex: `\\sqrt{${x.tex}}`, number: false, named: true, sure: true };
    }
    if (m = /^[Σ∑∏∫] ?/.exec(t)) {
      const at2 = k + 1, sign2 = { "∏": "\\prod", "∫": "\\int" }[c] ?? "\\sum";
      const range = /^ *\( *([a-z]) *(?:=|allant de|de) *([\w-]+) *(?:à|to|→|->|\.\.\.?|…) *([\w+∞-]+) *\)/.exec(s.slice(at2)) ?? /^_([a-z]) *= *(\d+)\^([\w+∞-]+)/.exec(s.slice(at2));
      const h = range ? { end: at2 + range[0].length, tex: `_{${range[1]} = ${range[2]}}^{${range[3]}}` } : hung(s, at2, sign2, ctx);
      const x = atom(s, h.end + SPACES.exec(s.slice(h.end))[0].length, ctx, loose);
      return x && { ...x, tex: `${sign2}${h.tex} ${x.tex}`, number: false, named: true, sure: true, sum: true, integral: c === "∫" };
    }
    if (m = new RegExp("^lim(?!\\p{LC})", "u").exec(t)) {
      const to = /^ *_? *[({]? *([a-z]|[ₙₖₓₜ]) *(?:→|⟶|->|\\to(?![A-Za-z])) *([-+−]?) *(∞|\\infty|\d+|[a-z](?![a-z]))[⁺⁻]? *[)}]?/.exec(s.slice(k + 3));
      const at2 = k + 3 + (to ? to[0].length : 0), x = atom(s, at2 + SPACES.exec(s.slice(at2))[0].length, ctx, loose);
      return x && { ...x, tex: `\\lim${to ? `_{${fullSize(to[1])} \\to ${to[2].replace("−", "-")}${to[3]}}` : ""} ${x.tex}`, number: false, named: true, sure: true, sum: true };
    }
    if (m = /^([CA])\( *(\d+|[a-zN](?: ?[-+−] ?\d+)?) *[,;] *(\d+|[a-zN](?: ?[-+−] ?\d+)?) *\)/.exec(t)) return give(k + m[0].length, `${m[1]}_{${m[2]}}^{${m[3]}}`, { named: true, call: true, sure: true });
    if (m = CALL.exec(t)) {
      const h = hung(s, k + m[0].length, m[0], ctx), apart = s[h.end] === " ", at2 = h.end + (apart ? 1 : 0);
      const end2 = /[([{]/.test(s[at2] ?? "") && !(s[at2] === "{" && !/^P/.test(c)) ? closing(s, at2) : -1;
      if (end2 > 0) {
        const words = s.slice(at2 + 1, end2 - 1), all2 = list(words, ctx), some = all2 ?? (WORDY.test(m[0]) && !apart ? said(words, ctx) : null);
        if (some != null && !(apart && !/[A-ZΩ\uE0F2]|^x$/.test(words))) {
          const name = FUNCTION2.test(m[0]) ? `\\${m[0]}` : m[0].length > 1 ? `\\operatorname{${m[0]}}` : m[0];
          return give(end2, `${name}${h.tex}${s[at2] === "{" ? "\\{" : s[at2]}${some}${s[at2] === "{" ? "\\}" : PAIR[s[at2]]}`, { named: true, call: true, sure: true });
        }
      }
    }
    if (m = /^\d{1,3}(?:[\u00a0\u202f]\d{3})+(?:[.,]\d+)?|^\d+(?:[.,]\d+(?![.,]?\d))?/.exec(t)) {
      const end2 = k + m[0].length;
      if (/^(?:e|er|re|ère|ème|nde?|st|th|rd)(?![\p{LC}\d^⁻²³¹⁰-⁹ˣᵗᵏⁿ])/u.test(s.slice(end2)) || new RegExp("^\\p{LC}{2}", "u").test(s.slice(end2)) && !atom(s, end2, ctx, loose)) return null;
      return give(end2, m[0], { number: true });
    }
    if (c === "\\") {
      m = /^\\(?:[dt]?frac|binom)(?=\{)|^\\(?:overline|bar|hat|text|math[a-z]+|sqrt|operatorname|vec|tilde)(?=\{)|^\\(?:[a-z]*(?:alpha|beta|gamma|delta|lambda|mu|sigma|theta|phi|rho|pi)|Omega|Phi|Sigma|omega|infty|emptyset|varnothing|[lc]?dots)(?![A-Za-z])/.exec(t);
      if (!m) return null;
      let end2 = k + m[0].length;
      for (let n = /frac|binom/.test(m[0]) ? 2 : s[end2] === "{" ? 1 : 0; n > 0; n--) {
        if (s[end2] !== "{" || (end2 = closing(s, end2)) < 0) return null;
      }
      return give(end2, s.slice(k, end2), { named: true, sure: true });
    }
    if (m = /^([ℕℝℤℚ])([*⁺₊]*)/.exec(t)) return { end: k + m[0].length, tex: `\\mathbb{${SETS[m[1]]}}${m[2] ? `^{${m[2].normalize("NFKC")}}` : ""}`, named: true, sure: true };
    if (m = /^(?:∅|∞|…|\.\.\.)/.exec(t)) return { end: k + m[0].length, tex: m[0], number: true };
    if (m = PRODUCT.exec(t) ?? (loose ? /^[A-Z]{2,3}(?![\p{LC}\d])/u.exec(t) : null)) return give(k + m[0].length, m[0], { named: true });
    if (m = SHORT.exec(t)) return give(k + m[0].length, m[0][1] === "i" ? `${m[0][0]}_{i}` : m[0], { named: true });
    if (m = /^([A-Za-z])(\d+)(?![\p{LC}\d]|[.,]\d)/u.exec(t)) return { ...give(k + m[0].length, `${m[1]}_{${m[2]}}`, { named: true }), sure: false };
    if (m = new RegExp("^(?:[\\u0370-\\u03ff]|[A-Za-z](?=[PEVFf]\\()|[A-Za-z](?![\\p{LC}\\d]|['’]\\p{LC}))", "u").exec(t)) return give(k + 1, c, { named: true });
    if (c === "(") {
      const end2 = closing(s, k), words = s.slice(k + 1, end2 - 1), all2 = end2 < 0 ? null : list(words, ctx), one = all2 == null ? null : maths(words.trim(), 0, ctx, true);
      return all2 == null ? null : give(end2, `(${all2})`, { group: true, named: one.named, op: one.op, relation: one.relation, bare: !one.op && !one.call });
    }
    if (c === "{") {
      const end2 = closing(s, k), words = s.slice(k + 1, end2 - 1), all2 = end2 < 0 ? null : list(words, ctx) ?? (/^[\p{LC}\s,;'’-]+$/u.test(words) ? words : null);
      return all2 == null ? null : give(end2, `\\{${all2}\\}`, { named: true, sure: true });
    }
    if (c === "|" && !ctx.row && (m = /^\|([^|]{1,60})\|(?!\|)/.exec(t))) {
      const all2 = list(m[1], ctx);
      return all2 == null ? null : give(k + m[0].length, `|${all2}|`, { named: true, sure: true });
    }
    if (c !== "[" && c !== "]") return null;
    let depth = 0, end = k + 1;
    for (; end < s.length && !(depth === 0 && /[[\]]/.test(s[end])); end++) depth += /[({]/.test(s[end]) ? 1 : /[)}]/.test(s[end]) ? -1 : 0;
    const body = s.slice(k + 1, end), ends = end < s.length ? /^([^;]+);([^;]+)$/.exec(body) ?? /^ *([-+−]?\d+|[a-z]) *,()? *([-+−]?\d+|[a-z]) *$/.exec(body) : null;
    if (ends) {
      const [a, b] = [ends[1], ends[3] ?? ends[2]].map((x) => list(x, ctx));
      if (a != null && b != null) return { end: end + 1, tex: `${c}${a.trim()} ; ${b.trim()}${s[end]}`, named: true, sure: true };
    }
    const close = c === "[" ? closing(s, k) : -1, all = close < 0 ? null : list(s.slice(k + 1, close - 1), ctx);
    return all == null ? null : give(close, `[${all}]`, { group: true, named: new RegExp("\\p{LC}", "u").test(all), op: true, sure: false });
  }
  var SIGN = /^(?:(<=>|⇔|=>|⇒|<=|⩽|>=|⩾|!=|==?|[≠≤≥<>≈≃≅∈∉⊂⊆~∼↪⤳]|→|⟶|->|\\(?:Leftrightarrow|Rightarrow|iff|implies|leq?|geq?|neq?|approx|simeq|in|notin|subset|sim|to)(?![A-Za-z]))|([∩∪∖]|\\(?:cap|cup|setminus)(?![A-Za-z]))|([-−–+×·⋅÷/.*]|\\(?:times|cdot|div|pm)(?![A-Za-z])))/;
  var AS_TEX = { "<=>": "\\Leftrightarrow ", "⇔": "\\Leftrightarrow ", "=>": "\\Rightarrow ", "⇒": "\\Rightarrow ", "<=": "\\leq ", "⩽": "\\leq ", ">=": "\\geq ", "⩾": "\\geq ", "!=": "\\neq ", "==": "=", "~": "\\sim ", "∼": "\\sim ", "↪": "\\sim ", "⤳": "\\sim ", "→": "\\to ", "⟶": "\\to ", "->": "\\to ", "*": "\\times ", ".": "\\cdot ", "−": "-", "–": "-" };
  var LETTERS = /^-?(?:[npqkxtuzNλμσθρπ]|npq?|n?q|pq)$/;
  var solid = (x) => x.number || x.index || x.power || x.group || x.call || x.held || LETTERS.test(x.tex);
  var follows = (s, end, what) => what.test(s.slice(end, end + 12));
  function next(s, x, ctx, loose, all) {
    const c = s[x.end] ?? "", gap = SPACES.exec(s.slice(x.end))[0], at2 = x.end + gap.length;
    let y;
    if (/[\p{LC}([√\\\uE0F2]/u.test(c) && !(c === "\\" && SIGN.test(s.slice(x.end))) && (/[([]/.test(c) || x.number || x.index || x.power || x.group || x.call || /[\u0370-\u03ff]$/.test(x.tex) || /^[A-Za-z]$/.test(x.tex)) && (y = atom(s, x.end, ctx, loose)) && !(y.group && y.bare && x.number)) return { y, between: "", sure: !!(y.group && y.op) };
    if (gap && c !== "\n") {
      if (all.integral && follows(s, at2, /^d[a-z](?![\p{LC}\d])/u)) return { y: { end: at2 + 2, tex: s.slice(at2, at2 + 2), named: true }, between: "\\," };
      if (follows(s, at2, /^x[ \u00a0]+\S/) && (y = atom(s, at2 + 1 + SPACES.exec(s.slice(at2 + 1))[0].length, ctx, loose)) && (!ctx.x || (x.number || x.call) && (y.number || y.call))) return { y, between: " \\times ", op: true, sure: solid(x) && solid(y) };
      const free = loose || all.relation || all.sum || x.power;
      if ((free || x.call || x.number && /[.,]/.test(x.tex)) && follows(s, at2, /^[\p{LC}\d(√Σ∑∫\\]/u) && !(s[at2] === "\\" && SIGN.test(s.slice(at2))) && (y = atom(s, at2, ctx, loose))) {
        const factor = s[at2] === "(" ? y.op && !y.relation : /\d/.test(s[at2]) ? y.power && !x.number : y.power || y.index || y.call || y.sum || /^\\(?:sqrt|[dt]?frac|binom)/.test(y.tex) || free && (/^(?:[pqkλμθ]|npq?|pq)$/.test(y.tex) || ctx.x && y.tex === "x" || all.integral && y.tex === "t");
        if (factor && !((y.call || y.index) && x.number && all.relation && !all.sum && !loose && follows(s, y.end, /^ *(?:[=≈≤≥<>]|\\approx)/))) return { y, between: " " };
      }
    }
    const sign2 = SIGN.exec(s.slice(at2, at2 + 20));
    if (!sign2 || follows(s, at2, /^<\/?[a-z]+ *\/?>/)) return null;
    const from = at2 + sign2[0].length, gap2 = SPACES.exec(s.slice(from))[0], mark2 = sign2[0];
    if (mark2 === "." && (gap || gap2 || x.number || !/[\p{LC}(]/u.test(s[from] ?? ""))) return null;
    if (mark2 === "*" && (s[from] === "*" || !gap !== !gap2)) return null;
    const law = /^(?:[~∼↪⤳→⟶]|->|\\sim)$/.test(mark2) && /^[A-Z](?:_\{[^{}]*\})?$|^\uE0F2\d+\uE0F3$/.test(x.tex) ? LAW.exec(s.slice(from + gap2.length)) : null;
    if (law) {
      const open = from + gap2.length + law[0].length, end = closing(s, open), args = end < 0 ? null : list(s.slice(open + 1, end - 1), ctx), name = law[0].trim();
      if (args != null) return { y: { end, tex: `${name[0] === "\\" ? name : name.length > 1 ? `\\text{${name}}` : `\\mathcal{${name}}`}(${args})`, named: true, sure: true }, between: " \\sim ", relation: true };
    }
    y = atom(s, from + gap2.length, ctx, loose);
    if (!y || /^(?:→|⟶|->)$/.test(mark2) && !(LETTERS.test(x.tex) && /^[-+]?(?:∞|\d)/.test(y.tex))) return null;
    const numbers = x.number && y.number, bothSolid = solid(x) && solid(y);
    const sure = !!sign2[2] || (/^[+÷×]$/.test(mark2) ? true : /^[-−–]$/.test(mark2) ? bothSolid && !numbers : !!sign2[3] && bothSolid);
    return { y, between: gap + (AS_TEX[mark2] ?? mark2) + gap2, relation: !!sign2[1], op: !!sign2[3], sure };
  }
  function maths(s, i, ctx, loose = false) {
    let x = atom(s, i, ctx, loose), tex2 = "";
    if (!x) return null;
    const all = { sure: false, named: false, typed: false, relation: false, op: false, sum: false, integral: false, call: false };
    const take = (y, step = {}) => {
      const percent = /^[ \u00a0\u202f]?\\?%/.exec(s.slice(y.end, y.end + 3));
      tex2 += (step.between ?? "") + y.tex + (percent ? " \\%" : "");
      if (percent) y.end += percent[0].length;
      all.sure = all.sure || !y.held && y.sure || !!step.sure;
      all.named = all.named || !!y.named;
      all.typed = all.typed || !y.held || !!step.between;
      all.relation = all.relation || !!step.relation;
      all.op = all.op || !!step.op;
      all.sum = all.sum || !!y.sum;
      all.integral = all.integral || !!y.integral;
      all.call = all.call || !!y.call;
      x = y;
    };
    take(x);
    for (let step; step = next(s, x, ctx, loose, all); ) take(step.y, step);
    const more = all.relation && x.number && !loose ? /^(?: *, *(?:\d+(?![.,]?\d)|…|\.\.\.|[nNk](?: *[-+] *1)?(?![\p{LC}\d'’])))+/u.exec(s.slice(x.end)) : null;
    if (more && /…|\.\.\./.test(more[0])) {
      tex2 += more[0];
      x = { ...x, end: x.end + more[0].length };
    }
    return { ...all, end: x.end, tex: tex2, sure: all.typed && (all.sure || all.relation) };
  }
  var VARIABLE = new RegExp("(?:^|[^\\p{LC}])[A-Za-z]\\( *x *[)|]|[^\\p{LC}]x[²³⁴ⁿ^₀-₉_]|(?:^|[^\\p{LC}])dx(?!\\p{LC})|\\dx(?![\\p{LC}\\d])|(?:^|[^\\p{LC}])x *(?:[<>≤≥∈=]|\\\\[lg]eq)|[<>≤≥=∈] *x(?![\\p{LC}])(?! +[\\d(])", "u");
  function through(s, ctx, loose, take, write) {
    let out = "";
    for (let i = 0; i < s.length; ) {
      const before = s.slice(Math.max(0, i - 2), i);
      const x = new RegExp("[\\p{LC}\\d_\\\\'’^]$|\\p{LC}-$", "u").test(before) || /^(?:\d{1,2}\/\d{1,2}\/\d{2,4}|(?:19|20)\d\d[/-](?:19|20)\d\d)(?!\d)/.test(s.slice(i, i + 12)) ? null : maths(s, i, ctx, loose);
      if (x && take(x) && !new RegExp("^-\\p{LC}", "u").test(s.slice(x.end))) {
        out += write(x.tex, out, s[x.end] ?? "");
        i = x.end;
        continue;
      }
      const skip2 = /^(?:\d{1,2}\/\d{1,2}\/\d{2,4}(?!\d)|(?:19|20)\d\d[/-](?:19|20)\d\d(?!\d)|(?:[ldnscjmtLDNSCJMT]|[Qq]u)['’](?=[A-Zσ](?:[(₀-₉_]))|[\p{LC}\d]+(?:['’.,-]?[\p{LC}\d]+)*|\\[A-Za-z]+|\uE0F2\d+\uE0F3|\uE0F6\d+\uE0F7|[\s\S])/u.exec(s.slice(i))[0];
      out += skip2;
      i += skip2.length;
    }
    return out;
  }
  var STYLED = /[ℬℰℋ𝒜-𝔃ℙ𝔸-𝕫𝐀-𝑧𝚨-𝟋𝟙]/gu;
  var SCRIPT = /[ℬℰℋ𝒜-𝔃]/u;
  var OVER = /(^|[=(] *)(\(?)((?:\d+ )?[\p{LC}][\p{LC}\d '’-]{2,70}?)(\)?) *\/ *(\(?)((?:\d+ )?[\p{LC}][\p{LC}\d '’-]{2,70}?)(\)?)(?= *(?:[=≈.,;)]|$))/gu;
  var COUNTED = /cas|nombre|effectif|total|somme|issues|tirages|number|cases|outcomes|sum/i;
  function convert(line, held) {
    let s = line.replace(STYLED, (c) => c === "𝟙" ? "\\mathbb{1}" : SCRIPT.test(c) ? `\\mathcal{${c.normalize("NFKC")}}` : c.normalize("NFKC")).replace(/<(su[bp])>([^<>]{1,30})<\/\1>/g, (_, how, x) => /^(?:e|er|re|ère|ème|nde?|st|th|rd)$/.test(x) ? x : `${how === "sub" ? "_" : "^"}{${x}}`);
    const ctx = { x: VARIABLE.test(s), row: /^\s*\|.*\|\s*$/.test(s) };
    if (ctx.row) s = s.replace(/(\| *)([xynfpcdaNF])i(?= *\|)/g, (_, bar, x) => `${bar}${x}_{i}`);
    if (s.includes("/")) s = s.replace(OVER, (all, before, a, up, b, c, down, d) => !!a !== !!b || !!c !== !!d || !(before.includes("=") || COUNTED.test(up) && COUNTED.test(down) || /^\d/.test(up) && /^\d/.test(down)) || !new RegExp("\\p{LC}{3}", "u").test(up) || !new RegExp("\\p{LC}{3}", "u").test(down) ? all : `${before}${held.push(`\\frac{\\text{${up.trim()}}}{\\text{${down.trim()}}}`) - 1}`);
    const write = (tex2, out, after) => `${/[$\uE0F3]$/.test(out) ? " " : ""}$${plainWords(fixTex(tex2.replace(/\uE0F2(\d+)\uE0F3/g, (_, n) => ` ${held[n]} `))).trim()}$${/[$\uE0F2]/.test(after) ? " " : ""}`;
    const start = /^[\s>*-]*(?=[=≈≤≥<>])/.exec(s), sign2 = start && SIGN.exec(s.slice(start[0].length));
    if (sign2 && sign2[1]) {
      const at2 = start[0].length + sign2[0].length + SPACES.exec(s.slice(start[0].length + sign2[0].length))[0].length, x = maths(s, at2, ctx);
      if (x && (x.sure || x.op)) return start[0] + write(`${sign2[0]} ${x.tex}`, "", s[x.end] ?? "") + through(s.slice(x.end), ctx, false, (y) => y.sure, write);
    }
    return through(s, ctx, false, (x) => x.sure, write);
  }
  var CODE = /==|&&|\|\||"|;\s*$|^\s*=\s*[A-Z]{2}|[A-Za-z_]\w*\.[a-z_]\w*\(|[A-Z]{3,}[.(]|\b(?:import|print|def|while|return|range|select|from)\b/;
  var ONLY_WORDS = /^[\p{LC}\s\d,.:;'’()«»?!-]*$/u;
  function noCode(line) {
    if (CODE.test(line)) return null;
    const s = probaMaths(line);
    return s.includes("$") && ONLY_WORDS.test(s.replace(/\$[^$]+\$/g, " ")) ? s : null;
  }
  function codeMaths(code) {
    const s = code.trim();
    if (/^[A-Za-zΩλμσθ](?:_\w)?['′]?$/.test(s)) return `$${s}$`;
    return noCode(s);
  }
  function blockMaths(block) {
    const m = /^```[ \t]*(?:text|txt|plaintext|maths?)?[ \t]*\n([\s\S]*?)\n?[ \t]*```$/.exec(block);
    const lines = m ? m[1].split("\n").filter((l) => l.trim()) : [], read = lines.map(noCode);
    return read.some((l) => l != null) && lines.every((l, k) => read[k] != null || !CODE.test(l) && ONLY_WORDS.test(l)) ? lines.map((l, k) => read[k] ?? l).join("\n") : null;
  }
  var LAW_CALL = /((?:^|[^\p{LC}])(?:[Ll]ois?|suit|suivent|suivant|binomiale|[Pp]oisson|g[ée]om[ée]trique|exponentielle|uniforme|[Bb]ernoulli|distribution|follows)\s+)([BPGEUHN])(\((?:[^()A-Z=]|\([^()]*\))*\))/gu;
  var PART = /```[\s\S]*?(?:```|$)|``(?!`)[^\n]*?[^`]``(?!`)|`[^`\n]+`|\\\$|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:\\.|[^$\\\n])+\$/g;
  var PRIMED = /(^|[\s(«"“,;:])([A-Z])['’′](?=$|[\s.,;:!?)»"”])/gm;
  var usual = (tex2) => tex2.replace(/\\(?:text|mathrm|mathbf|mathsf|operatorname)\s*\{\s*([PEV])\s*\}(?=\s*(?:\\left\s*)?[([_])/g, "$1").replace(/\\Pr(?![A-Za-z])/g, "P").replace(/(^|[^\w^{\\])(\d+|n) ?C ?(\d+|k)(?!\w)/g, "$1C_{$2}^{$3}");
  var TYPED = new RegExp("[$`(=∩∪<>≤≥≈~√Σ∑∫|{[\\]^_×+²³¹⁰-₎ₐ-ₜᵢᵏᵗˣⱼℕ]|\\d *\\/ *\\d|\\p{LC} *\\/ *\\p{LC}|\\d!|(?:^|[^\\p{LC}])[\\dnpkxt] *[-−] *[\\dnpkxt](?![\\p{LC}\\d])|[A-Z]['’′](?![A-Za-zÀ-ÿ])", "u");
  var UNCLOSED = /(?:\\?\$){1,2}(?=\\[A-Za-z]{2}|[A-Za-z][_^])/g;
  var LEFT_OUT = /\\[A-Za-z]{2}|[_^]\{|\\\{/;
  function probaMaths(text, delimit = null) {
    const s = fixMath(text).replace(/(?:\\\$){1,2}(?=\\[A-Za-z]{2}|[A-Za-z][_^])/g, "");
    if (!TYPED.test(s)) return s;
    const held = [], kept = [];
    const hold = (tex2) => `${held.push(tex2) - 1}`, keep = (m) => `${kept.push(m) - 1}`;
    return s.replace(PART, (m) => {
      if (m.startsWith("```")) return keep(blockMaths(m) ?? m);
      if (m[0] === "`") {
        const read = m[1] === "`" ? null : codeMaths(m.slice(1, -1)), one = read && /^\$([^$]+)\$$/.exec(read);
        return one ? hold(plainWords(fixTex(one[1]))) : keep(read ?? m);
      }
      if (m === "\\$") return keep(m);
      return /^\$[^$]/.test(m) ? hold(plainWords(usual(m.slice(1, -1)))) : keep(m.slice(0, 2) + plainWords(usual(m.slice(2, -2))) + m.slice(-2));
    }).replace(PRIMED, (_, before, letter) => `${before}${hold(`${letter}'`)}`).replace(LAW_CALL, (_, before, law, args) => `${before}${hold(`\\mathcal{${law}}${args}`)}`).split("\n").map((typed) => {
      const line = typed.replace(UNCLOSED, "").replace(/\$/g, () => keep("\\$")), read = convert(line, held);
      if (!delimit || !LEFT_OUT.test(line) || !LEFT_OUT.test(read.replace(/\$[^$]+\$/g, " "))) return read;
      const whole2 = delimit(line).replace(/\$([^$]+)\$/g, (_, tex2) => hold(plainWords(usual(tex2.replace(/\uE0F2(\d+)\uE0F3/g, (__, n) => ` ${held[n]} `)))));
      return convert(whole2, held);
    }).join("\n").replace(/\uE0F2(\d+)\uE0F3/g, (_, n) => `$${held[n]}$`).replace(/\uE0F6(\d+)\uE0F7/g, (_, n) => kept[n]);
  }

  // src/js/html-tags.js
  var KNOWN = "br|strong|em|b|i|u|del|s|sup|sub";
  var TAG = new RegExp(`<(/?)(${KNOWN})(\\s*/?|(?:\\s+[a-z-]+\\s*=\\s*(?:"[^"<>]*"|'[^'<>]*'|[^\\s"'<>]+))+\\s*/?)>`, "gi");
  function eachTag(text, tag, other) {
    let out = "", at2 = 0;
    const lower = text.toLowerCase();
    for (const m of text.matchAll(TAG)) {
      const name = m[2].toLowerCase();
      if (name !== "br" && !(m[1] ? new RegExp(`<${name}[\\s>]`).test(lower) : lower.includes(`</${name}>`))) continue;
      out += other(text.slice(at2, m.index)) + tag(m[0]);
      at2 = m.index + m[0].length;
    }
    return out + other(text.slice(at2));
  }
  function stripTags(text) {
    return text.includes("<") ? eachTag(text, () => " ", (s) => s) : text;
  }

  // src/js/netspeech.js
  var NETWORK_WORDS = new RegExp("(?:^|[^\\p{L}\\p{N}])(?:adresses? (?:ip|mac)|(?:ip|mac) address(?:es)?|ipv[46]|sous-r[ée]seaux?|subnet(?:s|ting)?|masques? (?:de )?(?:sous-)?r[ée]seaux?|datagram(?:me)?s?|trames?|ethernet|hdlc|lapb|csma|icmp|udp|tcp|crc|hamming|routeurs?|routers?|routage|routing (?:tables?|algorithms?)|parit[ée]s? crois[ée]es?|codage manchester|manchester (?:code|coding|encoding)|nrz|bellman[- ]ford|vecteurs? de distances?|distance[- ]vector|[ée]tats? (?:de|des) liens?|link[- ]state|r[ée]seaux? (?:informatiques?|locaux|local)|bit stuffing)(?![\\p{L}\\p{N}])", "iu");
  var NETWORK_NAMES = /(?:^|[^\p{L}\p{N}])(?:ARP|OSI|RIP|OSPF|BGP|VLSM|CIDR|MTU|LRC|VRC)(?![\p{L}\p{N}])/u;
  function isNetworkTopic(text) {
    const s = String(text || "");
    return NETWORK_WORDS.test(s) || NETWORK_NAMES.test(s);
  }
  var WORDS = {
    fr: { apart: " espace ", bar: "barre verticale", colon: "deux-points", until: "à", minus: "moins", not: "complément de", point: "point", slash: "slash", to: "vers", arrow: "flèche vers", equals: "égale", of: "de", dash: "tiret", open: "parenthèse ouvrante", close: "parenthèse fermante", plus: "plus", rule: "un trait", xor: "ou exclusif" },
    en: { apart: " space ", bar: "vertical bar", colon: "colon", until: "to", minus: "minus", not: "complement of", point: "dot", slash: "slash", to: "to", arrow: "arrow to", equals: "equals", of: "of", dash: "dash", open: "open parenthesis", close: "close parenthesis", plus: "plus", rule: "a line", xor: "xor" }
  };
  var wordsOf = (lang) => WORDS[String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en"];
  var spell = (s) => s.toUpperCase().split("").join(" ");
  function sayBits(digits) {
    if (digits.length <= 5) return spell(digits);
    const groups = digits.match(/.{1,4}/g);
    if (groups[groups.length - 1].length === 1) {
      const last = groups.pop();
      groups[groups.length - 1] += last;
    }
    return groups.map(spell).join(", ");
  }
  var SURE_BITS = /^(?:0[01]{2,}|(?!10+$)[01]{4,})$/;
  var HEX_PAIRS = /^[0-9A-Fa-f]{2}(?: [0-9A-Fa-f]{2})+$/;
  var COUNTED2 = /^\s*(?:bits?|octets?|bytes?|bauds?|[kMG]?(?:bit|bps|o|B|Hz)(?:\/s)?|[mµn]?s|m|km|stations?|h[ôo]tes?|hosts?|paquets?|packets?|trames?|frames?|segments?)(?![\p{L}\p{N}])|^\s*[%€×÷]/u;
  var FIELD = "SYN(?:[-_ ]SENT|[-_ ]RCVD|[-_ ]RECEIVED)?|ACK|FIN(?:[-_]WAIT[-_ ]?[12])?|RST|PSH|URG|Seq|Ack|seq|ack|SEQ|win|Win|WIN|len|Len|LEN|cwnd|ssthresh|rwnd|MSS|RTT|RTO|TTL|MF|DF|OFFSET|Offset|offset|HLEN|MTU|ISN|LISTEN|ESTABLISHED|CLOSED|CLOSE[-_]WAIT|LAST[-_]ACK|TIME[-_]WAIT|SREJ|REJ|RNR|RR|UA|DISC|DM|FRMR|SABME?|FCS|CRC|BCC|LRC|VRC|SOH|STX|ETX|ETB|EOT|ENQ|NAK|DLE|Fanion|P\\/F|N\\([SR]\\)|V\\([SRA]\\)|[A-Z]\\d?\\d?";
  var FIELDS = new RegExp(`^(?:(?:${FIELD}|\\d+)(?![\\p{L}\\p{N}_])|[\\s,;:=+→()/-])+$`, "u");
  function sayFields(s, w, dictation) {
    if (/\d\s*-\s*\d/.test(s.replace(/[-_ ]WAIT[-_ ]?\d/g, "")) && !/[A-Z]\d-\d/.test(s)) return null;
    let out = s.replace(/_/g, " ").replace(/(^|[^\p{L}\p{N}-])([A-Z]\d?|[NV]\([SRA]\))-(?=\d)/gu, `$1$2 ${w.minus} `).replace(/ +- +/g, ` ${w.minus} `).replace(/(^|[^\p{L}\p{N}-])([A-Z]\d?(?:-[A-Z]\d?)+)(?![\p{L}\p{N}-])/gu, (_, pre, path) => pre + path.split("-").join(dictation ? ` ${w.dash} ` : ", ")).replace(/\s*\/\s*/g, ` ${w.slash} `).replace(/\s*:\s*/g, ` ${w.colon} `);
    if (dictation) out = out.replace(/\(/g, ` ${w.open} `).replace(/\)/g, ` ${w.close} `);
    else out = out.replace(/([NV])\(([SRA])\)/g, `$1 ${w.of} $2`).replace(/\(/g, " ").replace(/\)/g, " ");
    return out.replace(/\s*=\s*/g, ` ${w.equals} `).replace(/\s*\+\s*/g, ` ${w.plus} `).replace(/\s*→\s*/g, ` ${dictation ? w.arrow : w.to} `).replace(/,(?=\S)/g, ", ").replace(/\s+/g, " ").replace(/ ,/g, ",").trim();
  }
  function networkCode(code, lang, { dictation = false, after = "" } = {}) {
    const w = wordsOf(lang), s = String(code).trim();
    if (/^[01]+$/.test(s)) return s.length > 2 && (s[0] === "0" || !COUNTED2.test(after)) ? sayBits(s) : null;
    if (/^[01]+(?: [01]+)+$/.test(s)) return s.split(" ").map(sayBits).join(dictation ? w.apart : ", ");
    if (/^[01]{4,8}(?:\.[01]{4,8}){1,3}(?:\/\d{1,2})?$/.test(s)) return sayBinaryAddress(s, w);
    if (/^[0-9A-Fa-f]{4}(?: [0-9A-Fa-f]{4})+$/.test(s)) return s.split(" ").map(spell).join(", ");
    if (HEX_PAIRS.test(s)) return s.split(" ").map(spell).join(", ");
    if (/^(?=.*\d)(?=.*[A-F])[0-9A-F]{4,}$/.test(s)) return s.match(/.{1,2}/g).map(spell).join(", ");
    if (/[A-Za-z]/.test(s) && FIELDS.test(s)) return sayFields(s, w, dictation);
    return null;
  }
  function networkBlock(body, lang, newLine) {
    const w = wordsOf(lang), said2 = [];
    for (const raw of body.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (/^[-─—=_\s|+]{2,}$/.test(line)) {
        said2.push(w.rule);
        continue;
      }
      const parts2 = /[01]/.test(line) && /^(?:[01]+|⊕|XOR|[|=]|\s+)+$/i.test(line) ? line.match(/[01]+|⊕|XOR|[|=]/gi) : null;
      if (parts2) said2.push(parts2.map((p) => /^[01]/.test(p) ? sayBits(p) : p === "|" ? w.bar : p === "=" ? w.equals : w.xor).join(", ").replace(new RegExp(`${w.xor}, `, "g"), `${w.xor} `));
      else if (HEX_PAIRS.test(line.replace(/\s+/g, " "))) said2.push(line.split(/\s+/).map(spell).join(", "));
      else return null;
    }
    return said2.length ? `${said2.join(`, ${newLine}. `)}.` : null;
  }
  function sayBinaryAddress(s, w) {
    const [bits, prefix] = s.split("/");
    return `${bits.split(".").map(sayBits).join(`, ${w.point}, `)}${prefix ? `, ${w.slash} ${prefix}` : ""}`;
  }
  var BEFORE = "(^|[^\\p{L}\\p{N}_./:%=&?@-])";
  var BINARY_ADDRESS = new RegExp(`${BEFORE}([01]{8}(?:\\.[01]{4,8}){1,3}(?:\\/\\d{1,2})?)(?![\\p{L}\\p{N}_/:-]|\\.\\d)`, "gu");
  var ADDRESS = new RegExp(`${BEFORE}(\\d{1,3}(?:\\.\\d{1,3}){3}(?::\\d{1,5})?(?:\\/\\d{1,2})?|[0-9A-Fa-f]{2}(?:[:-][0-9A-Fa-f]{2}){5}|(?=[0-9A-Fa-f:]*::|(?:[0-9A-Fa-f]{1,4}:){7})(?:[0-9A-Fa-f]{0,4}:){2,7}[0-9A-Fa-f]{0,4}(?:\\/\\d{1,3})?|0x[0-9A-Fa-f]+)(?![\\p{L}\\p{N}_/:-]|\\.\\d)`, "gu");
  var PAIRS_IN_PROSE = new RegExp(`${BEFORE}([0-9A-F]{2}(?: [0-9A-F]{2}){3,})(?![\\p{L}\\p{N}_/:-]|[.,]\\d)`, "gu");
  var THOUSANDS_OR_BITS = new RegExp(`${BEFORE}([1-9]\\d{0,2}(?:[ \\u00A0\\u202F]\\d{3})+(?!\\d)|[01]{3,})(?![\\p{L}\\p{N}_/:-]|[.,]\\d)`, "gu");
  function networkProse(text, lang, { say, keep, xor, dictation = false }) {
    const w = wordsOf(lang);
    let s = text.replace(/([01]+)\*\*([01])\*\*([01]*)|\*\*([01])\*\*([01]{2,})/g, (_, a, b, c, d, e) => d ? d + e : a + b + c).replace(/(^|[^\p{L}\p{N}_])~(?=0?[01]{4,}(?!\d))/gu, `$1${w.not} `).replace(/(\d{1,3}(?:\.\d{1,3}){3}) ?[-–] ?(?=\d{1,3}(?:\.\d{1,3}){3})/g, `$1 ${w.until} `).replace(/(^|[^\p{L}\p{N}_.,^])([A-Za-z]|\d+)( ?)([-−–])\3(\d+)(?![\p{L}\p{N}]|\.\d|[–-]\d)/gu, (all, pre, a, space, dash, b, at2, whole2) => {
      const after = whole2.slice(at2 + all.length), before = whole2.slice(0, at2 + pre.length);
      if (dash !== "−" && /^\d+$/.test(a) && Number(a) < Number(b) && (/(?:^|[^\p{L}])(?:bits?|octets?|bytes?|ports?|pages?)\s*$/iu.test(before) || /\|\s*$/.test(before) && /^\s*\|/.test(after))) return `${pre}${a} ${w.until} ${b}`;
      if (dash !== "–" && !space || /\^\s*\([^()]*$/.test(before)) return all;
      if (dash === "−" || /^\s*=/.test(after)) return `${pre}${a} ${w.minus} ${b}`;
      if (new RegExp("^\\s*(?:points?|pts|marks?)(?!\\p{L})", "iu").test(after) || /(?:exercices?|exo|questions?|parties?|exercises?|parts?|chapitres?|chapters?|td|tp|q)\s*(?:n°\s*)?$/iu.test(before)) return all;
      if (/[A-Za-z]/.test(a)) return `${pre}${a} ${w.minus} ${b}`;
      return Number(a) < Number(b) ? `${pre}${a} ${w.until} ${b}` : dash === "-" ? `${pre}${a} ${w.minus} ${b}` : all;
    }).replace(/([01]{3,})\*\*(?=[01]{3,})/g, "$1**, ").replace(/ ?⊕ ?/g, ` ${xor} `).replace(BINARY_ADDRESS, (_, pre, a) => pre + keep(sayBinaryAddress(a, w))).replace(ADDRESS, (_, pre, a) => pre + keep(say(a))).replace(PAIRS_IN_PROSE, (_, pre, bytes) => pre + keep(bytes.split(" ").map(spell).join(", ")));
    s = s.split("\n").map((line) => {
      let sure = false;
      const isNumber = (all, pre, d, at2) => !/^[01]+$/.test(d) || /[.,]/.test(pre) && /\d$/.test(line.slice(0, at2)) || d[0] !== "0" && (COUNTED2.test(line.slice(at2 + all.length)) || /[×÷]\s*$/.test(line.slice(0, at2 + pre.length)));
      line.replace(THOUSANDS_OR_BITS, (all, pre, d, at2) => {
        if (SURE_BITS.test(d) && !isNumber(all, pre, d, at2)) sure = true;
        return "";
      });
      const last = line.match(/(?:^|[\s(,;])\.\d{1,3}(?![\d.])/g) || [];
      return line.replace(THOUSANDS_OR_BITS, (all, pre, d, at2) => !isNumber(all, pre, d, at2) && (sure || SURE_BITS.test(d)) ? pre + keep(sayBits(d)) : all).replace(/(^|[\s(,;])\.(\d{1,3})(?![\d.])/g, (all, pre, d) => last.length > 1 ? `${pre}${w.point} ${d}` : all).replace(/(^|[^\p{L}\p{N}_$\\])(N\([SR]\)|V\([SRA]\)|(?:I|RR|RNR|REJ|SREJ)\(\d(?:\s*,\s*\d)?\))/gu, (_, pre, f) => pre + keep(sayFields(f, w, dictation))).replace(/(^|[^\p{L}\p{N}_-])([A-Z]\d?(?:[–-][A-Z]\d?){2,})(?![\p{L}\p{N}_-])/gu, (_, pre, path) => pre + keep(path.split(/[–-]/).join(dictation ? ` ${w.dash} ` : ", "))).replace(new RegExp(" ?→ *(?=\\d+ \\p{Ll})", "gu"), dictation ? ` ${w.arrow} ` : ", ").replace(/ ?→ ?/g, ` ${dictation ? w.arrow : w.to} `);
    }).join("\n");
    return s;
  }
  function networkTex(tex2, lang, { xor, say, dictation = false }) {
    const w = wordsOf(lang);
    return tex2.replace(/(^|[^\w:.])((?=[0-9A-Fa-f:]*::|(?:[0-9A-Fa-f]{1,4}:){7})(?:[0-9A-Fa-f]{0,4}:){2,7}[0-9A-Fa-f]{0,4}(?:\s*\/\s*\d{1,3})?)(?![\w:])/g, (_, pre, a) => `${pre} \\text{ ${say(a.replace(/\s/g, ""))} } `).replace(/(^|[^\d.,])(\d{1,3}(?:\.\d{1,3}){3}(?:\s*\/\s*\d{1,2})?)(?![\d.])/g, (_, pre, a) => `${pre} \\text{ ${say(a.replace(/\s/g, ""))} } `).replace(/(^|[=,(;]\s*|\\(?:to|rightarrow)\s*)\/\s*(\d{1,2})(?![\d.])/g, (_, pre, n) => `${pre} \\text{ ${w.slash} ${n} } `).replace(/\\(?:text|mathtt|texttt|mathrm)\s*\{\s*([01]{3,}(?: [01]+)*)\s*\}/g, (_, d) => ` \\text{ ${d.split(" ").map(sayBits).join(", ")} } `).replace(/\\oplus(?![A-Za-z])|⊕/g, () => ` \\text{ ${xor} } `).replace(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→/g, (arrow, at2, whole2) => {
      const before = whole2.slice(0, at2), after = whole2.slice(at2 + arrow.length);
      return /_\s*\{[^{}]*$/.test(before) || /^\s*[+-]?\s*\\infty/.test(after) || /[A-Za-z)}]\s*$/.test(before) && /^\s*0(?![\d.,])/.test(after) || /(?:^|[^A-Za-z\\}])[a-z]\s*(?::|\\colon(?![A-Za-z]))[^:,]*$/.test(before) ? arrow : ` \\text{ ${dictation ? w.arrow : w.to} } `;
    });
  }
  function hasBits(tex2) {
    if (!/\\(?:times|cdot|div|d?frac|approx|l?ceil|lfloor|%)|[/×÷]/.test(tex2)) return true;
    return !/[2-9]/.test(tex2.replace(/\d+\s*[\^_]\s*(?:\{[^{}]*\}|\w)/g, " ").replace(/[\^_]\s*(?:\{[^{}]*\}|\d)/g, " "));
  }

  // src/js/chunker.js
  var ABBREVIATIONS = /* @__PURE__ */ new Set([
    "e.g",
    "i.e",
    "etc",
    "vs",
    "cf",
    "dr",
    "mr",
    "mrs",
    "ms",
    "st",
    "fig",
    "eq",
    "p",
    "pp",
    "approx",
    "resp",
    "m",
    "mme",
    "mlle",
    "ex",
    "env",
    "no",
    "n°",
    "apt",
    "c.-à-d",
    "c-à-d",
    "c.à.d",
    "cad"
  ]);
  function wordBefore(text, i) {
    let j = i;
    while (j > 0 && /[A-Za-zÀ-ÿ.°-]/.test(text[j - 1])) j--;
    return text.slice(j, i).toLowerCase();
  }
  var STARTERS = new Set("le la les un une des du de ce cet cette ces cela ça il elle ils elles on je tu nous vous mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs donc or car mais et ou si alors ainsi puis ensuite enfin comme pour par dans en sur avec sans à au aux soit soient quand lorsque quel quelle quels quelles qui que quoi où comment pourquoi chaque tout toute tous toutes plusieurs aucun aucune ici voici voilà après avant selon d'après oui non faux vrai the a an this that these those it he she they we you i in at of for with by from as so then thus hence but and now let there here when where what who which how why its his her our their my your each every all some no yes not true false if is are after before because however finally".split(" "));
  var BEFORE_NAME = /(?:^|[^\p{L}'’])(?:par|de|et|ou|à|avec|chez|selon|pour|contre|que|chercheur|monsieur|madame|m|mm|mme|mlle|dr|pr|prof|mr|mrs|ms|by|of|and|or|with|to|from|for|against|that|professor)\.?\s+$/iu;
  function isShortened(text, i) {
    const before = text.slice(Math.max(0, i - 6), i), after = text.slice(i + 1, i + 6).trimStart();
    return /(?:^|[^\p{L}])(?:Mrs?|Ms|Dr|Prof|Pr|St|Mme|Mlle|MM)$/u.test(before) && new RegExp("^\\p{Lu}", "u").test(after) || /(?:^|[^\p{L}])(?:[Aa]pt|[Ff]ig|[Vv]ol|pp?)$/u.test(before) && /^\d/.test(after);
  }
  function isInitial(text, i, final = false, prose = false) {
    const head = new RegExp(`(^|[\\s(«"“'’])((?:\\p{Lu}h?\\.[ -]?)*\\p{Lu}h?)$`, "u").exec(text.slice(Math.max(0, i - 40), i));
    if (!head) return false;
    const before = text.slice(Math.max(0, i - 40), i).slice(0, head.index + head[1].length);
    if (/[\p{L}\p{N}]\s+$/u.test(before) && !/\n[ \t]*$/.test(before) && !(prose && BEFORE_NAME.test(before))) return false;
    const after = new RegExp("^[ \\t\\u00a0]+(\\p{Lu}[\\p{L}'’-]*\\.?)?", "u").exec(text.slice(i + 1, i + 42));
    if (!after) return false;
    if (i + 1 + after[0].length >= text.length && !final) return null;
    const next2 = after[1];
    if (!next2) return false;
    if (new RegExp("^\\p{Lu}h?\\.$", "u").test(next2) || new RegExp("^(?:\\p{Lu}h?\\.-)", "u").test(text.slice(i + 1).trimStart().slice(0, 4))) return true;
    const word = next2.replace(/\.$/, "").toLowerCase();
    return word.length > 1 && (prose || before.trim() || !/(?:ons|ez)$/.test(word)) && !STARTERS.has(word) && !/^(?:[cdjlmnst]|qu)['’]/.test(word);
  }
  function isItemMarker(text, i, final) {
    if (!/\s/.test(text[i - 1] || "")) return false;
    if (!/(?:→|⟶|->)[^.→>]*$/.test(text.slice(text.lastIndexOf("\n", i - 1) + 1, i))) return false;
    const rest = text.slice(i + 1);
    if (!final && /^[ \t\u00a0\u202f]*[A-ZÀ-Ý]?$/.test(rest)) return null;
    return !/^\s*(?:[A-ZÀ-Ý][a-zà-ÿ’']|\n|$)/.test(rest);
  }
  function isListMarker(text, i) {
    let j = i;
    while (j > 0 && /\d/.test(text[j - 1])) j--;
    if (j === i) return false;
    const lineStart = text.lastIndexOf("\n", j - 1) + 1;
    return /^\s*$/.test(text.slice(lineStart, j));
  }
  var inFormula = (text, i) => text[i] === "!" ? /(?:[\d)}]|(?:^|[^A-Za-zÀ-ÿ])[A-Za-z])$/.test(text.slice(Math.max(0, i - 2), i)) : text[i] === "…" || text.slice(i - 2, i + 1) === "...";
  function findCut(text, final = false, { minLen = 24, maxLen = 320, prose = false } = {}) {
    const n = text.length;
    let mode = null;
    let lastSoft = -1, lastSpace = -1;
    const row = /^\s*\|/.test(text);
    for (let i = 0; i < n; i++) {
      const c = text[i];
      if (row && c === "\n" && text.slice(0, i).trim()) return i + 1;
      if (mode === null) {
        if (c === "\\") {
          const nx = text[i + 1];
          if (nx === "(" || nx === "[") {
            mode = "\\" + nx;
            i++;
            continue;
          }
          if (text.startsWith("\\begin{", i)) {
            const m = /^\\begin\{([a-zA-Z*]+)\}/.exec(text.slice(i, i + 48));
            if (m) {
              mode = "env:" + m[1];
              i += m[0].length - 1;
              continue;
            }
          }
          i++;
          continue;
        }
        if (c === "`") {
          if (text.startsWith("```", i)) {
            mode = "```";
            i += 2;
          } else mode = "`";
          continue;
        }
        if (c === "~" && text.startsWith("~~~", i) && !text.slice(0, i).trim()) {
          mode = "~~~";
          i += 2;
          continue;
        }
        if (c === "$") {
          if (text[i + 1] === "$") {
            mode = "$$";
            i++;
            continue;
          }
          if (opensMath(text, i)) mode = "$";
          continue;
        }
        if (c === "\n") {
          if (text.slice(0, i).trim()) return i + 1;
          continue;
        }
        if (!row && (c === "." || c === "!" || c === "?" || c === "…")) {
          const nx = text[i + 1];
          if (nx === void 0) break;
          if (/\s/.test(nx) && i + 1 >= minLen) {
            if (c === "." && (ABBREVIATIONS.has(wordBefore(text, i)) || isListMarker(text, i))) continue;
            if (!prose && inFormula(text, i)) {
              const after = /^[ \t\u00a0\u202f]*([\s\S]?)/.exec(text.slice(i + 1))[1];
              if (!after && !final) break;
              if (/[=≈≠≤≥<>∈×÷+*/−–,;-]/.test(after) && after) continue;
            }
            const marker = c === "." && !prose && isItemMarker(text, i, final);
            if (marker === null) break;
            if (marker) continue;
            const initial = c === "." && isInitial(text, i, final, prose);
            if (initial === null) break;
            if (initial) continue;
            if (prose && !final && /^[ \t\u00a0]+$/.test(text.slice(i + 1, i + 8))) break;
            const close = /^\s*[»”’)\]]+/.exec(text.slice(i + 1, i + 8));
            return i + 1 + (close ? close[0].length : 0);
          }
        }
        if ((c === "," || c === ";" || c === ":") && /\s/.test(text[i + 1] || "")) lastSoft = i + 1;
        else if (c === " ") lastSpace = i + 1;
        if (i >= maxLen && !row) {
          if (lastSoft > minLen) return lastSoft;
          if (lastSpace > minLen) return lastSpace;
        }
        continue;
      }
      if (mode === "$") {
        if (c === "\\") {
          i++;
          continue;
        }
        if (c === "$") mode = null;
        else if (c === "\n" && text[i + 1] === "\n") mode = null;
        else if (c === "\n") {
          const next2 = text.slice(i + 1, i + 9);
          if (!final && next2.length < 8 && !next2.includes("\n")) return -1;
          if (next2 && NEW_BLOCK.test(next2)) return i + 1;
        }
      } else if (mode === "$$") {
        if (c === "$" && text[i + 1] === "$") {
          mode = null;
          i++;
        }
      } else if (mode === "\\(" || mode === "\\[") {
        if (c === "\\" && text[i + 1] === (mode === "\\(" ? ")" : "]")) {
          mode = null;
          i++;
        }
      } else if (mode.startsWith("env:")) {
        const end = "\\end{" + mode.slice(4) + "}";
        if (text.startsWith(end, i)) {
          mode = null;
          i += end.length - 1;
        }
      } else if (mode === "```") {
        if (text.startsWith("```", i)) {
          mode = null;
          i += 2;
        }
      } else if (mode === "~~~") {
        if (c === "~" && text.startsWith("~~~", i) && /\n[ \t]*$/.test(text.slice(0, i))) {
          mode = null;
          i += 2;
        }
      } else if (mode === "`") {
        if (c === "`" || c === "\n") mode = null;
      }
    }
    return final && text.trim() ? n : -1;
  }
  var breaksIn = (space) => space.split("\n").length - 1;
  var SpeechChunker = class {
    constructor(options = {}) {
      this.buffer = "";
      this.options = options;
      this.tables = !!options.tables;
      this.breaks = 0;
    }
    /** Add newly received text; returns the pieces that are now complete. */
    push(delta) {
      this.buffer += delta;
      return this.drain(false);
    }
    /** No more text is coming; returns whatever is left. */
    flush() {
      return this.drain(true);
    }
    drain(final) {
      const out = [];
      for (let guard = 0; guard < 5e3; guard++) {
        const cut = findCut(this.buffer, final, this.options);
        if (cut <= 0) break;
        const raw = this.buffer.slice(0, cut), piece3 = raw.trim();
        if (this.tables && /^[ \t]*\n\s*\|/.test(this.buffer)) out.push("");
        else if (this.options.prose && piece3) {
          const gap = this.breaks + breaksIn(raw.slice(0, raw.length - raw.trimStart().length));
          if (gap) out.push(gap > 1 ? "" : "\n");
        }
        this.breaks = piece3 ? breaksIn(raw.slice(raw.trimEnd().length)) : this.breaks + breaksIn(raw);
        this.buffer = this.buffer.slice(cut);
        if (piece3) out.push(piece3);
      }
      if (final) {
        if (this.buffer.trim()) out.push(this.buffer.trim());
        this.buffer = "";
      }
      return out;
    }
  };

  // src/js/codespeech.js
  var VOICE = { en: "", fr: "" };
  var VOICE_ANY = /[\uE00E\uE00F]/g;
  var BREAK = "";
  var stripVoices = (s) => String(s || "").replace(VOICE_ANY, "");
  var WORDS2 = {
    fr: {
      open: { "(": "parenthèse ouvrante", "[": "crochet ouvrant", "{": "accolade ouvrante" },
      close: { ")": "parenthèse fermante", "]": "crochet fermant", "}": "accolade fermante" },
      pair: { "()": "parenthèses", "[]": "crochets", "{}": "accolades" },
      pairLit: { "()": "parenthèse ouvrante parenthèse fermante", "[]": "crochet ouvrant crochet fermant", "{}": "accolade ouvrante accolade fermante" },
      ops: {
        "===": "triple égal",
        "!==": "strictement différent de",
        "**=": "puissance égal",
        "...": "trois points",
        "==": "double égal",
        "!=": "différent de",
        "<=": "inférieur ou égal à",
        ">=": "supérieur ou égal à",
        "=>": "flèche",
        "->": "flèche",
        "::": "double deux-points",
        "&&": "double et commercial",
        "||": "double barre verticale",
        "++": "plus plus",
        "--": "moins moins",
        "+=": "plus égal",
        "-=": "moins égal",
        "*=": "fois égal",
        "/=": "divisé égal",
        "%=": "modulo égal",
        "**": "double étoile",
        "<<": "double inférieur",
        ">>": "double supérieur",
        "..": "point point",
        ":=": "deux-points égal",
        "|>": "pipe supérieur",
        "??": "double point d'interrogation",
        "?.": "point d'interrogation point"
      },
      // dictation: the signs as they are typed
      lit: {
        "!==": "point d'exclamation double égal",
        "!=": "point d'exclamation égal",
        "=>": "égal supérieur",
        "->": "tiret supérieur",
        "??": "point d'interrogation point d'interrogation"
      },
      // a comparison in a program: i < 10
      cmp: { "<": "inférieur à", ">": "supérieur à" },
      sym: {
        "=": "égal",
        "+": "plus",
        "<": "inférieur",
        ">": "supérieur",
        "|": "barre verticale",
        "&": "et commercial",
        "!": "point d'exclamation",
        "?": "point d'interrogation",
        ":": "deux-points",
        ";": "point-virgule",
        ",": "virgule",
        ".": "point",
        "@": "arobase",
        "$": "dollar",
        "#": "dièse",
        "~": "tilde",
        "^": "accent circonflexe",
        "\\": "antislash",
        "`": "accent grave",
        "/": "slash",
        '"': "guillemet",
        "'": "apostrophe",
        "-": "tiret",
        "*": "étoile",
        "%": "pourcent",
        "_": "tiret bas",
        "€": "euros",
        "£": "livres",
        "×": "signe multiplié",
        "÷": "signe divisé",
        "→": "flèche",
        "←": "flèche vers la gauche",
        "↑": "flèche vers le haut",
        "↓": "flèche vers le bas",
        "…": "points de suspension",
        "«": "guillemet ouvrant",
        "»": "guillemet fermant",
        "°": "degré",
        "©": "copyright",
        "®": "marque déposée",
        "™": "trademark",
        "•": "puce",
        "–": "tiret",
        "—": "tiret",
        "’": "apostrophe",
        "‘": "apostrophe",
        "“": "guillemet",
        "”": "guillemet",
        "·": "point médian",
        "✓": "coche",
        "✔": "coche",
        "✗": "croix",
        "✘": "croix",
        "§": "paragraphe",
        "²": "exposant 2",
        "³": "exposant 3",
        "±": "plus ou moins",
        "≠": "différent de",
        "≤": "inférieur ou égal à",
        "≥": "supérieur ou égal à",
        "¿": "point d'interrogation inversé",
        "¡": "point d'exclamation inversé",
        // signs of mathematics: the words they have in a formula
        "∪": "union",
        "∩": "inter",
        "∈": "appartient à",
        "∉": "n'appartient pas à",
        "∋": "contient",
        "⊂": "est inclus dans",
        "⊆": "est inclus ou égal à",
        "⊄": "n'est pas inclus dans",
        "⊃": "contient",
        "⊇": "contient ou égale",
        "∅": "ensemble vide",
        "∀": "pour tout",
        "∃": "il existe",
        "∄": "il n'existe pas",
        "≈": "environ égal à",
        "≃": "environ égal à",
        "≡": "est équivalent à",
        "√": "racine carrée de",
        "∞": "infini",
        "∑": "somme",
        "∏": "produit",
        "∫": "intégrale",
        "∖": "privé de",
        "⇒": "implique",
        "⟹": "implique",
        "⇐": "est impliqué par",
        "⇔": "si et seulement si",
        "⟺": "si et seulement si",
        "↔": "correspond à",
        "↦": "a pour image",
        "⟶": "flèche",
        "−": "moins",
        "⋅": "point médian",
        "∘": "rond",
        "⊕": "ou exclusif",
        "∧": "et",
        "∨": "ou",
        "¬": "non",
        "⟨": "chevron ouvrant",
        "⟩": "chevron fermant",
        "≔": "deux-points égal",
        "∣": "barre verticale",
        "′": "prime",
        "∗": "étoile",
        "⋆": "étoile",
        "½": "un demi",
        "¼": "un quart"
      },
      raised: "exposant",
      lowered: "indice",
      shellPipe: "pipe",
      // a unit stuck to a number in code: 10px, 0.3s, 90deg (units1: one of them, 1px)
      units: {
        px: "pixels",
        pt: "points",
        s: "secondes",
        ms: "millisecondes",
        deg: "degrés",
        rad: "radians",
        turn: "tours",
        fr: "F R",
        "%": "pour cent",
        em: "E M",
        rem: "rem",
        vh: "V H",
        vw: "V W",
        vmin: "V min",
        vmax: "V max",
        ch: "C H",
        hz: "hertz",
        khz: "kilohertz",
        cm: "centimètres",
        mm: "millimètres",
        dpi: "D P I",
        dppx: "D P P X"
      },
      units1: {
        px: "pixel",
        pt: "point",
        s: "seconde",
        ms: "milliseconde",
        deg: "degré",
        rad: "radian",
        turn: "tour",
        cm: "centimètre",
        mm: "millimètre"
      },
      singular: (v) => Math.abs(v) < 2,
      minus: "moins",
      dash: "tiret",
      star: "étoile",
      times: "fois",
      div: "divisé par",
      percent: "pourcent",
      modulo: "modulo",
      under: "tiret bas",
      dunder: "double tiret bas",
      point: "point",
      slash2: "double slash",
      unaryMinus: "moins",
      quoted: "entre guillemets",
      single: "entre apostrophes",
      backtick: "entre accents graves",
      empty: "chaîne vide",
      comment: "commentaire",
      doc: "docstring",
      shebang: "shebang",
      more: "et {n} lignes de plus",
      newLine: "retour à la ligne",
      blank: "ligne vide",
      indent: "indentation de",
      indentElided: "indentation d'",
      spaces: "{n} espaces",
      spaces1: "un espace",
      gap: "espace",
      tabs: "{n} tabulations",
      tabs1: "une tabulation",
      tabGap: "tabulation",
      noGap: "sans espace",
      nothing: "rien",
      small: "minuscule",
      allSmall: "en minuscules",
      noAccent: "sans accent",
      noApostrophe: "sans apostrophe",
      fn: "fonction",
      then: "puis",
      zeros: "{n} zéros",
      // dictation: a sign, not the word it stands for
      typedSym: { "€": "symbole euro", "£": "symbole livre", "°": "signe degré" },
      accents: { "̀": "accent grave", "́": "accent aigu", "̂": "accent circonflexe", "̈": "tréma", "̧": "cédille", "̃": "tilde", "̊": "rond" },
      ligatures: { "ø": "O barré", "æ": "A E liés", "œ": "O E liés", "ß": "eszett" },
      tree: {
        of: "Arbre {i} sur {n}",
        folder: "Le dossier {x} contient {n} éléments: {y}",
        folder1: "Le dossier {x} contient 1 élément: {y}",
        top: "{n} éléments à la racine: {y}",
        node: "{x} a {n} fils: {y}",
        number: "{x} numéro {n}",
        index: "indice",
        note: "Les numéros aident à suivre l'arbre, ils ne s'écrivent pas"
      },
      // dictation: everything a beginner needs to type the code exactly
      capital: "majuscule",
      allCaps: "en majuscules",
      oneWord: "en un seul mot",
      finalS: "avec S à la fin",
      and: "et",
      or: "ou",
      keys: {
        ctrl: "Contrôle",
        alt: "Alt",
        shift: "Maj",
        cmd: "Commande",
        esc: "Échap",
        enter: "Entrée",
        tab: "Tab",
        space: "Espace",
        backspace: "Retour arrière",
        del: "Suppr"
      },
      capsOne: "avec {x} en majuscule",
      capsMany: "avec {x} en majuscules",
      // (the second one when the block shows text with its accents: a page, what a program prints)
      codeIntro: "Code en minuscules et sans accent, sauf si je le dis.",
      codeAccents: "Code en minuscules et sans accent, sauf si je le dis.",
      textIntro: "Code en minuscules, sauf si je dis majuscule, et texte avec ses accents normaux.",
      accented: "avec accent",
      accentedAll: "avec les accents",
      arrowRight: "flèche vers la droite",
      endCommand: "fin de la commande",
      quoteOpen: { '"': "ouvrez les guillemets", "'": "apostrophe", "`": "accent grave" },
      quoteClose: { '"': "fermez les guillemets", "'": "apostrophe", "`": "accent grave" },
      chevronOpen: "chevron ouvrant",
      chevronClose: "chevron fermant",
      triple: "trois guillemets",
      lt: "chevron ouvrant",
      gt: "chevron fermant",
      marks: {
        "/*": "slash étoile",
        "*/": "étoile slash",
        "//": "double slash",
        "#": "dièse",
        "--": "tiret tiret",
        ";": "point-virgule",
        "@": "arobase",
        "'": "apostrophe",
        "<!--": "chevron ouvrant point d'exclamation tiret tiret",
        "-->": "tiret tiret chevron fermant",
        "#!": "dièse point d'exclamation"
      },
      tag: "balise",
      endTag: "fin de balise",
      tagSelf: "fin de balise",
      link: "le lien",
      entities: {
        nbsp: "espace insécable",
        lt: "signe inférieur",
        gt: "signe supérieur",
        amp: "et commercial",
        quot: "guillemet",
        apos: "apostrophe",
        copy: "copyright",
        reg: "marque déposée",
        euro: "euros",
        times: "signe multiplié",
        hellip: "points de suspension",
        laquo: "guillemet ouvrant",
        raquo: "guillemet fermant",
        eacute: "é",
        egrave: "è",
        ecirc: "ê",
        agrave: "à",
        ccedil: "ç",
        deg: "degré"
      }
    },
    en: {
      open: { "(": "open paren", "[": "open bracket", "{": "open brace" },
      close: { ")": "close paren", "]": "close bracket", "}": "close brace" },
      pair: { "()": "parens", "[]": "brackets", "{}": "braces" },
      pairLit: { "()": "open paren close paren", "[]": "open bracket close bracket", "{}": "open brace close brace" },
      ops: {
        "===": "triple equals",
        "!==": "strictly not equal to",
        "**=": "power equals",
        "...": "dot dot dot",
        "==": "double equals",
        "!=": "not equals",
        "<=": "less than or equal to",
        ">=": "greater than or equal to",
        "=>": "arrow",
        "->": "arrow",
        "::": "double colon",
        "&&": "double ampersand",
        "||": "double pipe",
        "++": "plus plus",
        "--": "minus minus",
        "+=": "plus equals",
        "-=": "minus equals",
        "*=": "times equals",
        "/=": "divide equals",
        "%=": "mod equals",
        "**": "double star",
        "<<": "double less than",
        ">>": "double greater than",
        "..": "dot dot",
        ":=": "colon equals",
        "|>": "pipe greater than",
        "??": "double question mark",
        "?.": "question mark dot"
      },
      lit: {
        "!==": "exclamation mark double equals",
        "!=": "exclamation mark equals",
        "=>": "equals greater than",
        "->": "dash greater than",
        "??": "question mark question mark"
      },
      cmp: { "<": "less than", ">": "greater than" },
      sym: {
        "=": "equals",
        "+": "plus",
        "<": "less than",
        ">": "greater than",
        "|": "pipe",
        "&": "ampersand",
        "!": "exclamation mark",
        "?": "question mark",
        ":": "colon",
        ";": "semicolon",
        ",": "comma",
        ".": "dot",
        "@": "at",
        "$": "dollar",
        "#": "hash",
        "~": "tilde",
        "^": "caret",
        "\\": "backslash",
        "`": "backtick",
        "/": "slash",
        '"': "quote",
        "'": "apostrophe",
        "-": "dash",
        "*": "star",
        "%": "percent",
        "_": "underscore",
        "€": "euros",
        "£": "pounds",
        "×": "multiplication sign",
        "÷": "division sign",
        "→": "arrow",
        "←": "left arrow",
        "↑": "up arrow",
        "↓": "down arrow",
        "…": "ellipsis",
        "«": "open guillemet",
        "»": "close guillemet",
        "°": "degree",
        "©": "copyright",
        "®": "registered",
        "™": "trademark",
        "•": "bullet",
        "–": "dash",
        "—": "dash",
        "’": "apostrophe",
        "‘": "apostrophe",
        "“": "quote",
        "”": "quote",
        "·": "middle dot",
        "✓": "check mark",
        "✔": "check mark",
        "✗": "cross",
        "✘": "cross",
        "§": "section sign",
        "²": "superscript 2",
        "³": "superscript 3",
        "±": "plus or minus",
        "≠": "not equal to",
        "≤": "less than or equal to",
        "≥": "greater than or equal to",
        "¿": "inverted question mark",
        "¡": "inverted exclamation mark",
        "∪": "union",
        "∩": "intersection",
        "∈": "is in",
        "∉": "is not in",
        "∋": "contains",
        "⊂": "is a subset of",
        "⊆": "is a subset of or equal to",
        "⊄": "is not a subset of",
        "⊃": "contains",
        "⊇": "contains or equals",
        "∅": "empty set",
        "∀": "for all",
        "∃": "there exists",
        "∄": "there does not exist",
        "≈": "approximately equal to",
        "≃": "approximately equal to",
        "≡": "is equivalent to",
        "√": "square root of",
        "∞": "infinity",
        "∑": "sum",
        "∏": "product",
        "∫": "integral",
        "∖": "minus",
        "⇒": "implies",
        "⟹": "implies",
        "⇐": "is implied by",
        "⇔": "if and only if",
        "⟺": "if and only if",
        "↔": "corresponds to",
        "↦": "maps to",
        "⟶": "arrow",
        "−": "minus",
        "⋅": "middle dot",
        "∘": "composed with",
        "⊕": "exclusive or",
        "∧": "and",
        "∨": "or",
        "¬": "not",
        "⟨": "open angle bracket",
        "⟩": "close angle bracket",
        "≔": "colon equals",
        "∣": "vertical bar",
        "′": "prime",
        "∗": "star",
        "⋆": "star",
        "½": "one half",
        "¼": "one quarter"
      },
      raised: "superscript",
      lowered: "subscript",
      shellPipe: "pipe",
      units: {
        px: "pixels",
        pt: "points",
        s: "seconds",
        ms: "milliseconds",
        deg: "degrees",
        rad: "radians",
        turn: "turns",
        fr: "F R",
        "%": "percent",
        em: "E M",
        rem: "rem",
        vh: "V H",
        vw: "V W",
        vmin: "V min",
        vmax: "V max",
        ch: "C H",
        hz: "hertz",
        khz: "kilohertz",
        cm: "centimeters",
        mm: "millimeters",
        dpi: "D P I",
        dppx: "D P P X"
      },
      units1: {
        px: "pixel",
        pt: "point",
        s: "second",
        ms: "millisecond",
        deg: "degree",
        rad: "radian",
        turn: "turn",
        cm: "centimeter",
        mm: "millimeter"
      },
      singular: (v) => v === 1,
      minus: "minus",
      dash: "dash",
      star: "star",
      times: "times",
      div: "divided by",
      percent: "percent",
      modulo: "mod",
      under: "underscore",
      dunder: "double underscore",
      point: "point",
      slash2: "double slash",
      unaryMinus: "minus",
      quoted: "in quotes",
      single: "in single quotes",
      backtick: "in backticks",
      empty: "empty string",
      comment: "comment",
      doc: "docstring",
      shebang: "shebang",
      more: "and {n} more lines",
      newLine: "new line",
      blank: "blank line",
      indent: "indent",
      indentElided: "",
      spaces: "{n} spaces",
      spaces1: "1 space",
      gap: "space",
      tabs: "{n} tabs",
      tabs1: "1 tab",
      blank1: "one space",
      tabGap: "tab",
      noGap: "no space",
      nothing: "nothing",
      small: "lower-case",
      allSmall: "in lower case",
      noAccent: "no accent",
      noApostrophe: "no apostrophe",
      fn: "function",
      then: "then",
      zeros: "{n} zeros",
      typedSym: { "€": "euro sign", "£": "pound sign", "°": "degree sign" },
      accents: { "̀": "grave accent", "́": "acute accent", "̂": "circumflex", "̈": "diaeresis", "̧": "cedilla", "̃": "tilde", "̊": "ring" },
      ligatures: { "ø": "O slash", "æ": "A E ligature", "œ": "O E ligature", "ß": "sharp S" },
      tree: {
        of: "Tree {i} of {n}",
        folder: "The folder {x} contains {n} items: {y}",
        folder1: "The folder {x} contains 1 item: {y}",
        top: "{n} items at the top: {y}",
        node: "{x} has {n} children: {y}",
        node1: "{x} has 1 child: {y}",
        number: "{x} number {n}",
        index: "index",
        note: "The numbers only help to follow the tree, they are not written"
      },
      capital: "capital",
      allCaps: "all caps",
      oneWord: "one word",
      and: "and",
      or: "or",
      keys: {
        ctrl: "Control",
        alt: "Alt",
        shift: "Shift",
        cmd: "Command",
        esc: "Escape",
        enter: "Enter",
        tab: "Tab",
        space: "Space",
        backspace: "Backspace",
        del: "Delete"
      },
      capsOne: "with a capital {x}",
      capsMany: "with capitals {x}",
      codeIntro: "Code in lower case unless I say capital.",
      codeAccents: "Code in lower case and without accents, unless I say so.",
      textIntro: "Code in lower case unless I say capital, and text with its usual accents.",
      accented: "with its accent",
      accentedAll: "with the accents",
      arrowRight: "right arrow",
      endCommand: "end of the command",
      quoteOpen: { '"': "open quote", "'": "single quote", "`": "backtick" },
      quoteClose: { '"': "close quote", "'": "single quote", "`": "backtick" },
      chevronOpen: "less than",
      chevronClose: "greater than",
      triple: "triple quote",
      lt: "open angle bracket",
      gt: "close angle bracket",
      marks: {
        "/*": "slash star",
        "*/": "star slash",
        "//": "double slash",
        "#": "hash",
        "--": "dash dash",
        ";": "semicolon",
        "@": "at",
        "'": "apostrophe",
        "<!--": "open angle bracket exclamation mark dash dash",
        "-->": "dash dash close angle bracket",
        "#!": "hash exclamation mark"
      },
      tag: "tag",
      endTag: "end tag",
      tagSelf: "end of tag",
      link: "the link",
      entities: {
        nbsp: "non-breaking space",
        lt: "less-than sign",
        gt: "greater-than sign",
        amp: "ampersand",
        quot: "quote",
        apos: "apostrophe",
        copy: "copyright",
        reg: "registered",
        euro: "euros",
        times: "multiplication sign",
        hellip: "ellipsis",
        laquo: "open guillemet",
        raquo: "close guillemet",
        eacute: "é",
        egrave: "è",
        ecirc: "ê",
        agrave: "à",
        ccedil: "ç",
        deg: "degree"
      }
    }
  };
  var PRON = {
    tulpn: "T U L P N",
    tulnp: "T U L N P",
    tuln: "T U L N",
    chmod: "C H mod",
    chown: "C H own",
    chgrp: "C H group",
    mkdir: "make dir",
    rmdir: "remove dir",
    mkfs: "make F S",
    systemctl: "system C T L",
    journalctl: "journal C T L",
    kubectl: "kube C T L",
    sysctl: "sys C T L",
    hostnamectl: "hostname C T L",
    ifconfig: "if config",
    iwconfig: "I W config",
    iptables: "I P tables",
    nmap: "N map",
    wget: "W get",
    rsync: "R sync",
    lsusb: "L S U S B",
    lspci: "L S P C I",
    lsof: "L S O F",
    dmesg: "D message",
    fdisk: "F disk",
    umount: "U mount",
    useradd: "user add",
    userdel: "user del",
    usermod: "user mod",
    groupadd: "group add",
    groupdel: "group del",
    passwd: "pass W D",
    uname: "U name",
    whoami: "who am I",
    htop: "H top",
    xargs: "X args",
    nohup: "no hup",
    sudo: "sudo",
    etc: "E T C",
    usr: "U S R",
    sbin: "S bin",
    ubuntu: "ubuntu",
    debian: "debian",
    fedora: "fedora",
    centos: "cent O S",
    macos: "mac O S",
    ios: "I O S",
    json: "J S O N",
    jsonl: "J S O N L",
    yml: "Y M L",
    toml: "T O M L",
    csv: "C S V",
    pdf: "P D F",
    svg: "S V G",
    exe: "E X E",
    id: "I D",
    ip: "I P",
    os: "O S",
    io: "I O",
    ui: "U I",
    ux: "U X",
    api: "A P I",
    url: "U R L",
    uri: "U R I",
    cli: "C L I",
    gui: "G U I",
    utf: "U T F",
    ascii: "ascii",
    sql: "S Q L",
    sqlite: "S Q lite",
    mysql: "my S Q L",
    postgres: "postgres",
    stdin: "S T D in",
    stdout: "S T D out",
    stderr: "S T D err",
    stdio: "S T D I O",
    stdlib: "S T D lib",
    kwargs: "K W args",
    argv: "arg V",
    argc: "arg C",
    println: "print L N",
    printf: "print F",
    sprintf: "S print F",
    fprintf: "F print F",
    scanf: "scan F",
    malloc: "M alloc",
    calloc: "C alloc",
    realloc: "R E alloc",
    sizeof: "size of",
    typedef: "type def",
    usize: "U size",
    isize: "I size",
    py: "P Y",
    npx: "N P X",
    pnpm: "P N P M",
    localhost: "localhost",
    github: "github",
    gitlab: "gitlab",
    ssl: "S S L",
    tls: "T L S",
    dns: "D N S",
    vpn: "V P N",
    cpu: "C P U",
    gpu: "G P U",
    ram: "RAM",
    usb: "U S B",
    hdmi: "H D M I",
    wifi: "wifi",
    regex: "regex",
    enum: "enum",
    aux: "A U X",
    mov: "move",
    movl: "move L",
    movq: "move Q",
    movb: "move B",
    movw: "move W",
    lea: "L E A",
    syscall: "sys call",
    nop: "no op",
    addi: "add I",
    addiu: "add I U",
    andi: "and I",
    ori: "or I",
    xori: "xor I",
    subi: "sub I",
    addu: "add U",
    subu: "sub U",
    multu: "mult U",
    divu: "div U",
    mfhi: "M F high",
    mflo: "M F low",
    venv: "V env",
    nginx: "engine X",
    sshd: "S S H D",
    crontab: "cron tab",
    bashrc: "bash R C",
    zshrc: "Z S H R C",
    // the web: tags, attributes, CSS functions and DOM names a voice would otherwise mangle
    li: "L I",
    ul: "U L",
    ol: "O L",
    img: "I M G",
    href: "H ref",
    em: "E M",
    tbody: "T body",
    thead: "T head",
    tfoot: "T foot",
    iframe: "I frame",
    textarea: "text area",
    fieldset: "field set",
    optgroup: "opt group",
    figcaption: "fig caption",
    colspan: "col span",
    rowspan: "row span",
    charset: "char set",
    viewport: "view port",
    stylesheet: "style sheet",
    maxlength: "max length",
    minlength: "min length",
    usemap: "use map",
    enctype: "enc type",
    datetime: "date time",
    frameborder: "frame border",
    tabindex: "tab index",
    srcset: "src set",
    noscript: "no script",
    blockquote: "block quote",
    rgba: "R G B A",
    hsla: "H S L A",
    nowrap: "no wrap",
    webkit: "webkit",
    minmax: "min max",
    calc: "calc",
    onclick: "on click",
    ondblclick: "on double click",
    onload: "on load",
    onchange: "on change",
    oninput: "on input",
    onsubmit: "on submit",
    onfocus: "on focus",
    onblur: "on blur",
    onmouseover: "on mouse over",
    onmouseout: "on mouse out",
    onmouseenter: "on mouse enter",
    onmouseleave: "on mouse leave",
    onkeyup: "on key up",
    onkeydown: "on key down",
    onkeypress: "on key press",
    onreset: "on reset",
    onselect: "on select",
    onresize: "on resize",
    onscroll: "on scroll",
    nan: "N a N",
    isnan: "is N a N",
    typeof: "type of",
    instanceof: "instance of",
    elif: "el if",
    fi: "F I",
    esac: "E S A C",
    du: "D U",
    env: "E N V",
    umask: "U mask",
    tty: "T T Y",
    pid: "P I D",
    ppid: "P P I D",
    uid: "U I D",
    gid: "G I D",
    apt: "apt",
    dnf: "D N F",
    ssh: "S S H",
    scp: "S C P",
    cron: "cron",
    chroot: "C H root",
    lsblk: "L S B L K"
  };
  var TYPED_SPELL = new Set("mkdir rmdir mkfs chgrp dmesg mov movl movq movb movw nop mfhi mflo nginx".split(" "));
  var TYPED_PRON = { udp: "U D P", icmp: "I C M P", eth: "E T H", jpeg: "J P E G", inet: "I N E T", vb: "V B", ouvres: "O U V R E S" };
  var ODD_NAME = /yy|^([^aeiou])\1|q(?!u)|^(?:c[bcdfgkmnpqstvz]|d[bcdfgklmnpqstvz]|f[bcdfgkmnpqstvz]|g[bcdfgkmpqstvz]|[jkv][bcdfgkmnpqstvz]|t[bcdfgklmnpqtvz]|p[bcdfgkmqtvz]|b[bcdfghkmnpqstvwz]|r[bcdfgklmnpqstvz]|l[bcdfgkmnpqstvz]|m[bcdfgklpqrstvz]|n[bcdfgklmpqrstvz])|^[^aeiouyàâäéèêëîïôöùûüœ\d]{6,}$/;
  var isOdd = (part) => {
    const low = part.toLowerCase();
    return low.length > 2 && ODD_NAME.test(low) && !has(PRON, low) && !has(TYPED_PRON, low) && !isSpelled(part) && !EN_WORDS2.has(low);
  };
  var NO_ACCENT = new RegExp("^(?:(?:peri|para|kilo|centi|milli|dia)metre|parametre|caractere|numero|resultat|generateur|operateur|operande|etudiant|eleve|employe|departement|prenom|annee|duree|entree|donnee|equipe|ecole|etat|etape|etiquette|derniere|premiere|deuxieme|troisieme|matiere|societe|quantite|qualite|capacite|priorite|securite|unite|reponse|requete|evenement|frere|pere|mere|systeme|probleme|modele|methode|periode|categorie|chaine|boite|depot|deposer|decoder|demarrer|arreter|creer|crediter|debiter|verifier|vehicule|medecin|medicament|ecrire|ecriture|lumiere|bibliotheque|etage|egalite|verite|salarie|cle|reseau|numerique|transposee|inversee|triee|repertoire|energie|intensite|frequence|probabilite|esperance|ecart|mediane|melange|reserver|fenetre|foret|geometrie|integrale|derivee|fonctionnalite|activite|identite|proprietaire|propriete|createur|ete|deja|apres|tres|meme|etre|coordonnee|arrivee|depart|cree|regle|element|cout|debut|ecran|abonne|deverrouiller|velo|universite|degre|zero|refusee|operation|mystere|hote|reservation|telephone|temperature|editeur|metier|reduction|adherent|representant|interet|depense|benefice|deplacement|deplacer|electrique|specialite|eleveur|enonce|reel|carre|hopital|chomage|impot|pret|bareme|critere|litterature)s?$");
  var EN_WORDS2 = new Set(
    // HTML
    "html head body title meta link script style div span header footer nav main section article aside figure caption form input button label select option textarea fieldset legend table row col colgroup image video audio source track picture canvas embed object area map strong small mark code pre quote cite abbr address time sub sup details summary dialog template slot base center font frame doctype href src alt class name type value placeholder required disabled checked selected readonly autofocus autocomplete action method target rel charset content lang dir width height span border cols rows max min step pattern multiple accept for poster controls autoplay loop muted preload use shape coords date datetime hidden draggable download media sizes set async defer role aria tab index view port sheet length enc color colour background size position repeat attachment clip origin radius collapse spacing margin padding top right bottom left family weight variant line letter word text align decoration indent shadow overflow wrap white space vertical display flex direction grow shrink basis justify items self order gap grid template columns areas auto column start end fit sizing opacity visibility cursor outline list z float clear transition transform animation duration delay timing function iteration count fill mode keyframes filter blur quotes counter increment reset layout empty cells none block inline relative absolute fixed sticky static middle baseline stretch between around evenly reverse bold bolder lighter normal italic oblique underline overline through solid dashed dotted double groove ridge inset outset visible scroll inherit initial unset transparent black white red green blue yellow orange purple pink gray grey brown cyan magenta lime navy teal silver gold maroon olive aqua fuchsia light dark sky steel coral salmon tomato violet indigo crimson khaki beige ivory lavender linear radial gradient to ease in out infinite alternate forwards backwards both pointer default uppercase lowercase capitalize disc circle square decimal sans serif monospace cursive fantasy arial helvetica verdana georgia times roman courier segoe hover focus active visited first last child nth odd even not of before after marker selection root important screen print all and only orientation landscape portrait import url var rgb hsl cover contain no box scale rotate translate skew deg webkit moz let const return if else while do switch case break continue new this true false null undefined try catch finally throw extends super export from await yield delete void get document window console log error warn info alert prompt confirm parse int float number string boolean array math random floor ceil round sqrt pow abs fixed push pop shift unshift slice splice join split filter reduce each find includes sort concat keys values entries trim upper lower replace starts ends with char at substring substr element elements by tag query selector add event listener remove append child children create inner outer attribute toggle contains parent node next previous sibling click dbl change submit load key up down press mouse over enter leave move resize prevent stop propagation local session storage item json stringify interval request fetch then response promise resolve reject is finite location reload navigator user agent history back forward target current class name list prototype call apply bind args arguments callback handler is has can should will did on off my your our new old main app data info items user users names full age email mail password pass login logout sign register counter total sum average result results message msg errors success status btn field fields output update edit save submit cancel ok yes show hide open close render print read write file files path folder lists cell cells menu links page pages home about contact container wrapper card subtitle description price quantity amount product products cart customer client hello world test check valid invalid tmp temp foo bar baz icon logo photo picture enabled prev score level player game timer clock day month year hour minute second week today now name first second third one two three four five six seven eight nine ten zero hundred thousand table header footer content sidebar side device alpha dashboard front leading offset property pseudo theme mini multi semi sections classes params param props mode modes gold golden antique slate medium pale deep dim hot mint misty old rosy royal saddle sandy sea spring forest ghost lawn lemon chiffon honey dew indian floral corn flower silk cadet chartreuse chocolate azure bisque blanched almond burly wood fire brick gainsboro lace olive drab orchid papaya whip peach puff peru plum powder rebecca sienna snow tan thistle turquoise wheat smoke aquamarine moccasin navajo linen cream rose aliceblue antiquewhite blanchedalmond blueviolet burlywood cadetblue cornflowerblue cornsilk darkblue darkcyan darkgoldenrod darkgray darkgrey darkgreen darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkturquoise darkviolet deeppink deepskyblue dimgray dodgerblue firebrick floralwhite forestgreen ghostwhite goldenrod greenyellow honeydew hotpink indianred lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgrey lightgreen lightpink lightsalmon lightseagreen lightskyblue lightslategray lightsteelblue lightyellow limegreen mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose navajowhite oldlace olivedrab orangered palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff powderblue rebeccapurple rosybrown royalblue saddlebrown sandybrown seagreen seashell skyblue slateblue slategray springgreen steelblue whitesmoke yellowgreen currentcolor install upgrade purge cache search grep echo cat touch tail less more uniq cut paste diff stat kill free tar zip unzip gzip curl ping traceroute service journal group groups help alias source which whereis hostname sleep watch exit reboot shutdown halt nano vim emacs bash shell boot dev lib mnt opt proc run srv sys tmp usr null zero home bin mount sort head find make dir own mod done jobs job man python node java awk sed syslog hosts host conf config read archive exists exist backup script logs".split(/\s+/).filter(Boolean)
  );
  var FR_HINTS = new Set("le la les des du de un une est et pour dans avec sur par que qui ne pas au aux ce cette ces son ses nous vous il elle ils elles sont entre si sinon alors mais ou donc car tout tous toute toutes plus très bien aussi comme quand chaque votre vos notre nos leur leurs mon ma mes ton ta tes ici voici bonjour merci oui non nom prénom".split(" "));
  var EN_HINTS = new Set("the is are and of to with for this that your you it be from by an not or as at all can will has have was were does my our their its hello world please".split(" "));
  function proseLang(text, fallback) {
    const s = String(text || "");
    if (/[àâçéèêëîïôûùüÿœæ]/i.test(s)) return "fr";
    const words = s.toLowerCase().match(new RegExp("\\p{L}+", "gu")) || [];
    let fr2 = 0, en2 = 0;
    for (const w of words) {
      if (FR_HINTS.has(w)) fr2++;
      if (EN_HINTS.has(w)) en2++;
    }
    if (fr2 !== en2) return fr2 > en2 ? "fr" : "en";
    if (words.length && words.every((w) => EN_WORDS2.has(w))) return "en";
    return fallback;
  }
  var SHELL_COMMANDS = new Set("ls cd pwd mkdir rmdir rm cp mv touch cat less more head tail grep egrep find locate sed awk sort uniq wc chmod chown chgrp sudo su apt apt-get apt-cache dpkg dnf yum pacman zypper snap flatpak brew pip pip3 pipx npm npx yarn pnpm git ssh scp sftp rsync curl wget tar zip unzip gzip gunzip ps top htop kill killall pkill df du free mount umount systemctl service journalctl ip ifconfig ping traceroute netstat ss nano vim vi nvim emacs echo printf export source alias history man which whereis whoami uname hostname date crontab useradd usermod userdel passwd groups ln docker podman kubectl make cmake gcc g++ clang python python3 node deno bun java javac go cargo rustc nc nmap tee xargs env exit clear reboot shutdown lsblk lsusb lspci fdisk mkfs dd bash sh zsh fish chsh tmux screen code open start dir cls type copy del diff patch file stat watch time sleep nohup jobs bg fg sysctl iptables ufw firewall-cmd openssl gpg base64 md5sum sha256sum cut tr umask groupadd chroot".split(" "));
  var SHELL_LANGS = /* @__PURE__ */ new Set([
    "bash",
    "sh",
    "shell",
    "zsh",
    "fish",
    "console",
    "terminal",
    "shellsession",
    "shell-session",
    "powershell",
    "ps",
    "ps1",
    "pwsh",
    "cmd",
    "bat",
    "batch",
    "dockerfile",
    "makefile",
    "make",
    "nginx",
    "apache",
    "ini",
    "conf"
  ]);
  var PROGRAM_LANGS = /* @__PURE__ */ new Set([
    "python",
    "py",
    "python3",
    "javascript",
    "js",
    "mjs",
    "typescript",
    "ts",
    "jsx",
    "tsx",
    "java",
    "c",
    "h",
    "cpp",
    "c++",
    "cc",
    "hpp",
    "cs",
    "csharp",
    "c#",
    "go",
    "golang",
    "rust",
    "rs",
    "php",
    "ruby",
    "rb",
    "swift",
    "kotlin",
    "kt",
    "scala",
    "dart",
    "r",
    "lua",
    "perl",
    "pl",
    "matlab",
    "octave",
    "julia",
    "haskell",
    "hs",
    "elixir",
    "ocaml",
    "vb",
    "vba",
    "lex",
    "flex",
    "yacc",
    "bison"
  ]);
  var MARKUP_LANGS = /* @__PURE__ */ new Set(["html", "htm", "xml", "svg", "vue", "svelte", "xhtml"]);
  var HASH_COMMENTS = /* @__PURE__ */ new Set([
    ...SHELL_LANGS,
    "python",
    "py",
    "python3",
    "ruby",
    "rb",
    "perl",
    "pl",
    "r",
    "yaml",
    "yml",
    "toml",
    "elixir",
    "julia",
    "text",
    "txt",
    "gitignore",
    "properties"
  ]);
  var SLASH_COMMENTS = /* @__PURE__ */ new Set([
    "javascript",
    "js",
    "mjs",
    "typescript",
    "ts",
    "jsx",
    "tsx",
    "java",
    "c",
    "h",
    "cpp",
    "c++",
    "cc",
    "hpp",
    "cs",
    "csharp",
    "c#",
    "go",
    "golang",
    "rust",
    "rs",
    "php",
    "swift",
    "kotlin",
    "kt",
    "scala",
    "dart",
    "json5",
    "lex",
    "flex",
    "yacc",
    "bison",
    "jsonc",
    "scss",
    "less",
    "sass",
    "groovy",
    "proto"
  ]);
  var DASH_COMMENTS = /* @__PURE__ */ new Set(["sql", "mysql", "postgresql", "psql", "sqlite", "plsql", "lua", "haskell", "hs", "elm"]);
  var ASM_COMMENTS = {
    asm: ";",
    nasm: ";",
    masm: ";",
    x86: ";",
    x86asm: ";",
    assembly: ";",
    avr: ";",
    z80: ";",
    6502: ";",
    mips: "#",
    riscv: "#",
    "risc-v": "#",
    gas: "#",
    s: "#",
    att: "#",
    arm: "@",
    armasm: "@",
    aarch64: "//",
    arm64: "//"
  };
  var REGISTER = /^(?:[re]?[abcd]x|[abcd][lh]|[re]?(?:si|di|sp|bp|ip)|[re]flags|r(?:[0-9]|1[0-5])[dwb]?|[xyz]mm\d{1,2}|cr[0-8]|[c-gs]s|[wx]\d{1,2}|sp|lr|pc|fp|xzr|wzr)$/i;
  var ASM_SPELL = new Set("je jne jz jnz jg jge jl jle ja jae jb jbe jc jnc jo js jmp jal jalr jr beq bne blt bgt ble bge bltz bgtz blez bgez beqz bnez slt slti sltu sll srl sra lui lb lbu lh lhu lw sb sh sw li la bl bx blx ldr str ldm stm cbz cbnz adr adrp lsl lsr asr ror cmp cmn tst teq mvn bic orr eor svc shl shr sar rcl rcr cwd cdq cbw imul idiv neg sete setne".split(" "));
  var VOWEL = /[aeiouyàâäéèêëîïôöùûüœ]/i;
  var SHORT_WORDS = new Set("by and or not as on in is set asc top all add end for if key max min sum avg row use new get put let var try out off due day may can has but own one two six ten yes no ok go do to of at up who why how".split(" "));
  var OP_LIST = Object.keys(WORDS2.en.ops).sort((a, b) => b.length - a.length);
  var has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  function context(language, code) {
    const lang = String(language || "").toLowerCase().replace(/^\{?\.?/, "").replace(/[}\s].*$/, "");
    const firstLine = String(code || "").split("\n").map((l) => stripPrompt(l).text).find((l) => l.trim()) || "";
    const firstWord = (firstLine.trim().match(/^[\w.+-]+/) || [""])[0].toLowerCase();
    const prompted = /^[ \t]*(?:\$|PS [^>]*>|[\w.-]+@[\w.-]+:[^\s$#]*[$#]|>>>)\s/m.test(String(code || ""));
    const cron = /^(?:cron|crontab)$/.test(lang) || !lang && /^\s*(?:[\d*][\d*,/-]*\s+){5}\S*[/a-z$]/.test(firstLine);
    const shell = cron || SHELL_LANGS.has(lang) || !lang && (SHELL_COMMANDS.has(firstWord) || prompted);
    const program = PROGRAM_LANGS.has(lang);
    const yacc = /^(?:yacc|bison)$/.test(lang) || /^%(?:token|left|right|nonassoc|type|start|union)\b|\$\$ *=/m.test(String(code || ""));
    const lex = !yacc && (/^(?:lex|flex)$/.test(lang) || (program || !lang) && /\byy(?:text|lex|lval)\b/.test(String(code || "")) && /^(?:%%\s*$|\S+[ \t]+\{)/m.test(String(code || "")));
    return {
      shell,
      program,
      yacc,
      lex,
      ini: /^(?:nginx|apache|ini|conf|makefile|make|powershell|ps1?|pwsh)$/.test(lang),
      css: /^(?:css|scss|sass|less)$/.test(lang),
      vb: /^vba?$/.test(lang),
      script: /^(?:javascript|js|mjs|typescript|ts|jsx|tsx)$/.test(lang),
      // what a program prints: every space of it counts
      text: /^(?:|te?xt|plaintext|output|sortie)$/.test(lang) && !shell,
      // t1 = a + b, goto L2: instructions, not a print-out
      steps: !lang && /^[ \t]*(?:\w+[ \t]*:[ \t]*)?(?:if[ \t].{1,60}[ \t])?goto[ \t]+\w+[ \t]*$/m.test(String(code || "")),
      // =SI(B2>=10;"Admis";"Refusé"): a formula of Excel
      sheet: /^(?:excel|xlsx?|calc)$/.test(lang) || !lang && /^\s*=\s*[-+(]*(?:[A-Z$\d"]|\[@)/.test(firstLine),
      markup: MARKUP_LANGS.has(lang) || !lang && /^\s*<\/?[a-z!][^>]*>/i.test(firstLine),
      sql: DASH_COMMENTS.has(lang) && !["lua", "haskell", "hs", "elm"].includes(lang),
      hash: HASH_COMMENTS.has(lang) || !lang && shell,
      slash: SLASH_COMMENTS.has(lang) || !lang && /^\s*\/\//.test(firstLine),
      dash: DASH_COMMENTS.has(lang),
      asm: has(ASM_COMMENTS, lang) ? ASM_COMMENTS[lang] : null,
      vim: ["vim", "vi", "ex", "viml"].includes(lang)
    };
  }
  function stripPrompt(line) {
    const m = /^\s*(?:\$|PS [^>]*>|[\w.-]+@[\w.-]+:[^\s$#]*[$#]|>>>|\.\.\.)\s/.exec(line);
    return m ? { text: line.slice(m[0].length), prompt: true } : { text: line, prompt: false };
  }
  var spell2 = (w) => w.toUpperCase().split("").join(" ");
  var isSpelled = (w) => !VOWEL.test(w) && w.length <= 5 || w === w.toUpperCase() && /[A-Z]/.test(w) && w.length <= 3 && !SHORT_WORDS.has(w.toLowerCase());
  var GREEK = { α: "alpha", β: "bêta", γ: "gamma", δ: "delta", ε: "epsilon", θ: "thêta", λ: "lambda", μ: "mu", π: "pi", ρ: "rho", σ: "sigma", φ: "phi", ω: "oméga", Σ: "sigma", Δ: "delta", Ω: "oméga" };
  function wordPart(w, typed = false) {
    if (!w) return "";
    if (/^\d+$/.test(w)) return w;
    const low = w.toLowerCase();
    if (typed === true && TYPED_SPELL.has(low)) return spell2(low);
    if (typed === true && has(TYPED_PRON, low)) return TYPED_PRON[low];
    if (has(PRON, low)) return PRON[low];
    if (w.length === 1) return GREEK[w] || w.toUpperCase();
    if (/^([a-z])\1+$/i.test(w) && w.length <= 4) return spell2(w);
    if (!VOWEL.test(w) && w.length <= 5) return spell2(w);
    if (w === w.toUpperCase() && /[A-Z]/.test(w) && w.length <= 3 && !SHORT_WORDS.has(low)) return spell2(w);
    if (w === w.toUpperCase()) return low;
    return w;
  }
  var spellCase = (w, L3, mark2) => w.split("").map((ch) => mark2 && /[A-Z]/.test(ch) ? `${L3.capital} ${ch}` : ch.toUpperCase()).join(" ");
  function rawParts(word) {
    return word.split(/_+/).filter(Boolean).flatMap((p) => p.replace(/([a-z\u00E0-\u00FF])([A-Z\u00C0-\u00DE])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/([A-Za-z])(\d)/g, "$1 $2").replace(/(\d)([A-Za-z])/g, "$1 $2").split(" ").filter(Boolean));
  }
  var pronIsWord = (said2) => /(?:^|\s)[a-z]{2,}(?:\s|$)/.test(said2);
  function nameKind(word) {
    const low = word.toLowerCase();
    if (has(PRON, low)) return pronIsWord(PRON[low]) ? "en" : "letters";
    let words = 0;
    for (const p of rawParts(word)) {
      const l = p.toLowerCase();
      if (/^\d+$/.test(p) || p.length === 1) continue;
      if (has(PRON, l)) {
        if (pronIsWord(PRON[l])) words++;
        continue;
      }
      if (isSpelled(p)) continue;
      if (EN_WORDS2.has(l)) {
        words++;
        continue;
      }
      return "other";
    }
    return words ? "en" : "letters";
  }
  var PRON_ANY_CASE = /* @__PURE__ */ new Set(["nan", "isnan"]);
  function identifier(word, typed = false) {
    const low = word.toLowerCase();
    if (typed && TYPED_SPELL.has(low)) return spell2(low);
    if (has(PRON, low) && (word === low || word === word.toUpperCase() || PRON_ANY_CASE.has(low))) return PRON[low];
    return word.split(/(_+)/).filter(Boolean).map((p) => {
      if (p[0] === "_") return p.length === 1 ? "" : p.length === 2 ? "" : Array(p.length).fill("").join(" ");
      return rawParts(p).map((w) => wordPart(w, typed)).join(" ");
    }).join(" ");
  }
  var nameWords = (word, L3, typed = false) => identifier(word, typed).replace(/\u0001/g, L3.under).replace(/\u0002/g, L3.dunder);
  var list2 = (items, L3) => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${L3.and} ${items[items.length - 1]}`;
  var BARE_ACCENT = /(?:^|[^aeiouyq])e(?:[bcdfgjklmnpqrstvz]|[bcdfgptv][lr]|[cpt]h|qu)[aeiouy]|(?:i[etr]|ti|ri|li|ni|ai)te$|(?:oe|ee|iere)$/;
  var NO_BARE_ACCENT = /^(?:premier|recette|mesure|petite?|demand|semaine|menu|second|jeton|devis|devoir|devenir|devant|retour|retard|retir|recherch|recharg|remise|remarqu|remorqu|relation|relev|relat|regard|revenu|revenir|revoir|repos|redimension|mercredi|venir|tenir|cela|celui|cheval|chemin|chemise|besoin|genou|leçon|lecon|melon|niveau|autre|suite|limite|visite|site|traite|droite|ecrite|cette|vite|unite$|w?here|there|tee$|t?h?ree$|free|see$|employee)/;
  var ACCENT = /[À-ÖØ-öø-ÿŒœ]/;
  var accentsIn = (text, L3, ctx) => ctx.dictation && ctx.block && !ctx.told && !(ctx.accents && (ctx.page || ctx.text)) && ACCENT.test(text) ? /\s/.test(text.trim()) ? L3.accentedAll : L3.accented : "";
  function accentNote(word, L3, ctx) {
    if (!ctx.dictation) return "";
    if (ctx.block && !(ctx.accents && (ctx.page || ctx.text))) return ACCENT.test(word) && !ctx.told ? L3.accented : "";
    if (!ctx.noted || L3 !== WORDS2.fr || ACCENT.test(word)) return "";
    let note = "";
    if (langOfName(word, ctx) === "en") return note;
    for (const part of rawParts(word)) {
      const low = part.toLowerCase().replace(/s$/, "");
      if (!(NO_ACCENT.test(low) || !ctx.prose && !ctx.text && !ctx.phrase && !new RegExp("^\\p{Lu}{2,}$", "u").test(part) && BARE_ACCENT.test(low) && !NO_BARE_ACCENT.test(low)) || ctx.noted.has(low)) continue;
      ctx.noted.add(low);
      note = L3.noAccent;
    }
    return note;
  }
  function nameTokens(word, L3, ctx) {
    if (ctx.letters && word === "id") return [{ s: word, lang: null }];
    const spelled2 = ctx.dictation && TYPED_SPELL.has(word.toLowerCase());
    const lang = spelled2 ? null : ctx.prose && !isCodeLike(word) ? ctx.prose : langOfName(word, ctx);
    let name = nameWords(word, L3, !!ctx.dictation), letters = "";
    if (ctx.dictation && rawParts(word).some(isOdd)) {
      if (rawParts(word).length > 1) name = word.split(/(_+)/).filter(Boolean).map((p) => p[0] === "_" ? nameWords(p, L3) : rawParts(p).map((x) => isOdd(x) ? spell2(x) : wordPart(x, true)).join(" ")).join(" ");
      else if (word.length <= 4) name = spell2(word);
      else if (!ctx.noted || !ctx.noted.has(`abc ${word}`)) {
        if (ctx.noted) ctx.noted.add(`abc ${word}`);
        letters = spell2(word);
      }
    }
    if (!ctx.dictation || ctx.sheet && word === word.toUpperCase()) return [{ s: name, lang }];
    const tokens = [];
    const allCaps = word.length >= 2 && new RegExp("\\p{Lu}", "u").test(word) && word === word.toUpperCase();
    let hint = "";
    if (allCaps) tokens.push({ s: L3.allCaps, lang: null });
    else {
      const caps = [];
      let letters2 = 0;
      for (const p of word.split(/_+/).filter(Boolean).flatMap(rawParts)) {
        if (!new RegExp("^\\p{Lu}", "u").test(p)) continue;
        if (p.length > 1 && p === p.toUpperCase()) {
          caps.push(wordPart(p));
          letters2 += 2;
        } else {
          caps.push(p[0]);
          letters2++;
        }
      }
      if (letters2 === 1 && new RegExp("^\\p{Lu}", "u").test(word)) tokens.push({ s: L3.capital, lang: null });
      else if (caps.length) hint = (letters2 === 1 ? L3.capsOne : L3.capsMany).replace("{x}", list2(caps, L3));
    }
    const pieces = name.split(" ").filter((p) => new RegExp("\\p{L}", "u").test(p));
    const oneWord = !word.includes("_") && pieces.length > 1 && pieces.some((p) => p.length > 1);
    let after = [letters, oneWord ? L3.oneWord : "", hint, accentNote(word, L3, ctx)].filter(Boolean).join(", ");
    if (after && ctx.names && !ctx.names.twins.has(word.toLowerCase())) {
      if (ctx.names.said.has(word)) after = "";
      else ctx.names.said.add(word);
    }
    if (L3.finalS && lang !== "en" && ctx.names && /[^s]s$/i.test(word) && word.length > 2) {
      const key2 = `s ${word}`;
      if (ctx.names.plurals.has(word.toLowerCase()) || ctx.loneString === word && word.length > 4 && nameKind(word) !== "en" && !ctx.names.said.has(key2)) {
        ctx.names.said.add(key2);
        after = [after, L3.finalS].filter(Boolean).join(", ");
      }
    }
    if (after) tokens.push({ s: `${name},`, lang }, { s: `${after},`, lang: null });
    else tokens.push({ s: name, lang });
    return tokens;
  }
  var SHEET_WORDS = {
    SI: "si",
    ET: "et",
    OU: "ou",
    MAJUSCULE: "majuscule",
    MINUSCULE: "minuscule",
    NON: "non",
    SIERREUR: "si erreur",
    ENS: "E N S",
    RECHERCHEV: "recherche V",
    RECHERCHEH: "recherche H",
    RECHERCHEX: "recherche X",
    NBVAL: "N B val",
    SOMMEPROD: "somme prod",
    AUJOURDHUI: "aujourd'hui",
    STXT: "S T X T",
    NBCAR: "N B car",
    IF: "if",
    AND: "and",
    OR: "or",
    NOT: "not",
    IFERROR: "if error",
    SUMIF: "sum if",
    SUMIFS: "sum ifs",
    COUNTIF: "count if",
    COUNTIFS: "count ifs",
    COUNTA: "count A",
    AVERAGEIF: "average if",
    AVERAGEIFS: "average ifs",
    SUMPRODUCT: "sum product",
    VLOOKUP: "V lookup",
    HLOOKUP: "H lookup",
    XLOOKUP: "X lookup"
  };
  var HEX_ADDRESS = /^(?:[0-9A-Fa-f]{2}(?:[:-][0-9A-Fa-f]{2}){5}|(?=[0-9A-Fa-f:]*::|(?:[0-9A-Fa-f]{1,4}:){7})(?:[0-9A-Fa-f]{0,4}:){2,7}[0-9A-Fa-f]{0,4}(?:\/\d{1,3})?)(?![\p{L}\p{N}_:])/u;
  function hexAddress(text, L3) {
    const [address, prefix] = text.split("/");
    const said2 = address.split(/(::|:|-)/).filter(Boolean).map((p) => p === "::" ? L3.ops["::"] : p === ":" ? L3.sym[":"] : p === "-" ? L3.dash : spell2(p)).join(" ");
    return prefix ? `${said2} ${L3.sym["/"]} ${prefix}` : said2;
  }
  var LANGUAGE_WORD = /^(?:[abc]{2,}|0[01]+|(?!10+(?!\d))[01]{4,})(?![\p{L}\p{N}_])/u;
  var REGULAR = /^[\sa-d01()|*+?.ε]+$/;
  var isCodeLike = (w) => /[\d_]/.test(w) || new RegExp("\\p{Ll}\\p{Lu}", "u").test(w) || w.length >= 2 && new RegExp("\\p{Lu}", "u").test(w) && w === w.toUpperCase();
  function langOfName(word, ctx) {
    const kind = nameKind(word);
    if (kind === "en") return "en";
    if (kind === "letters") return null;
    return ctx.textLang || null;
  }
  function fraction(digits, L3, typed) {
    const run = /0{4,}/.exec(digits);
    if (run) {
      const after = digits.slice(run.index + run[0].length);
      return [digits.slice(0, run.index), L3.zeros.replace("{n}", String(run[0].length)), after && fraction(after, L3, typed)].filter(Boolean).join(`, ${L3.then} `);
    }
    return typed && digits.length > 6 ? digits.match(/.{1,3}/g).map(spell2).join(", ") : digits;
  }
  function hexDigits(digits, L3, typed) {
    const letters = digits.match(/[a-f]/gi) || [], capitals = letters.filter((c) => c < "a").length;
    if (!typed || !capitals) return spell2(digits);
    return capitals === letters.length && capitals > 1 ? `${spell2(digits)} ${L3.allCaps}` : spellCase(digits, L3, true);
  }
  function number(text, L3, typed = false) {
    if (/^0x[0-9a-f]+$/i.test(text)) return `0 ${text[1].toUpperCase()} ${/[A-F]/.test(text.slice(2)) && typed ? `${L3.then} ` : ""}${hexDigits(text.slice(2), L3, typed)}`;
    if (/^0[xbo][0-9a-f]+$/i.test(text)) return `0 ${spell2(text.slice(1))}`;
    if (typed && /^(?:0\d{3,}|\d{10,})$/.test(text)) return text.match(/.{1,3}/g).map(spell2).join(", ");
    const parts2 = text.split(".");
    if (parts2.length === 2) return `${parts2[0]} ${L3.point} ${fraction(parts2[1], L3, typed)}`;
    return parts2.join(` ${L3.point} `);
  }
  function url(text, L3, ctx, out) {
    if (ctx.dictation) {
      const [, scheme, rest2] = /^([^:]*):\/\/(.*)$/.exec(text);
      out.push({ s: `${scheme.length > 5 ? scheme : spell2(scheme)} ${L3.sym[":"]} ${L3.sym["/"]} ${L3.sym["/"]}`, lang: null });
      return speakLine(rest2, L3, { ...ctx, shell: true, inUrl: true }, out);
    }
    const rest = text.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, "");
    return speakLine(rest, L3, { ...ctx, shell: true, inUrl: true }, out);
  }
  var isWordChar = (c) => !!c && /[\p{L}\p{N}_]/u.test(c);
  var SMALL = /[⁰¹²³⁴-⁹⁺⁻⁼ⁿⁱᵏᵐᵖᵗ₀-₉₊₋₌ₐ-ₜᵢⱼᵣᵤᵥ]/;
  var RAISED2 = /^[⁰¹²³⁴-⁹⁺⁻⁼ⁿⁱᵏᵐᵖᵗ]+/;
  var LOWERED2 = /^[₀-₉₊₋₌ₐ-ₜᵢⱼᵣᵤᵥ]+/;
  var proseCtx = (ctx, lang) => ({
    ...ctx,
    program: false,
    shell: false,
    markup: false,
    hash: false,
    slash: false,
    dash: false,
    asm: null,
    inUrl: false,
    prose: lang,
    textLang: lang,
    state: { doc: null }
  });
  function proseNatural(text, L3, ctx) {
    const plain = { ...ctx, voice: null, prose: null };
    return String(text).replace(/&(#?\w+);/g, (_, e) => ` ${L3.entities[e.toLowerCase()] || ""} `).replace(/<(\/?)([a-z][a-z0-9]*)\s*\/?>/gi, (_, end, name) => ` ${end ? L3.endTag : L3.tag} ${nameWords(name, L3)} `).replace(CODE_IN_PROSE, (_, pre, code) => `${pre}${render(speakLine(code, L3, { ...plain, program: false, markup: false }, []), plain)}`).replace(/\s+/g, " ").trim();
  }
  var openAt = (left, mark2, close) => {
    const at2 = left.lastIndexOf(mark2);
    return at2 >= 0 && left.indexOf(close, at2) < 0;
  };
  var saidWhole = (w, ctx) => /^[aày]$/.test(w) && (ctx.text || ctx.prose) || ctx.str && w === "du" ? true : w.length > 1 && !isSpelled(w) && !has(TYPED_PRON, w.toLowerCase()) && !(has(PRON, w.toLowerCase()) && !pronIsWord(PRON[w.toLowerCase()]));
  function spaceCounts(left, rest, ctx) {
    const a = new RegExp("(?:^|[^\\p{L}\\p{N}_])(\\p{L}+)$", "u").exec(left.slice(-60)), b = new RegExp("^(\\p{L}+)(?![\\p{N}_])", "u").exec(rest.slice(0, 60));
    return !(a && b && saidWhole(a[1], ctx) && saidWhole(b[1], ctx));
  }
  function saySpaces(line, i, k, L3, ctx) {
    const run = line.slice(i, k), a = line[i - 1] || "", b = line[k] || "", rest = line.slice(k, k + 200), left = line.slice(Math.max(0, i - 400), i);
    const tabs = run.split("	").length - 1;
    const counted = tabs === 1 && run.length === 1 ? L3.tabGap : tabs === run.length ? L3.tabs.replace("{n}", String(tabs)) : run.length === 1 ? L3.gap : [tabs ? L3[tabs === 1 ? "tabs1" : "tabs"].replace("{n}", String(tabs)) : "", L3[run.length - tabs === 1 ? "spaces1" : "spaces"].replace("{n}", String(run.length - tabs))].filter(Boolean).join(` ${L3.and} `);
    if (ctx.str) return openAt(left, "${", "}") ? null : run.length > 1 || tabs || ctx.classes || spaceCounts(left, rest, ctx) ? counted : null;
    if (!a || !b) return null;
    if (ctx.page) return /[:;!?»]/.test(b) || a === "«" || [a, b].some((c) => has(L3.sym, c) && !/[,.;:!?'’"«»]/.test(c)) ? L3.gap : null;
    if (ctx.prose) return null;
    if (ctx.markup) return !ctx.state.inTag && (a === ">" || b === "<") ? L3.gap : null;
    if (ctx.shell) return shellSpace(left, a, b, rest, L3, ctx);
    if (ctx.css) {
      const brace = line.indexOf("{");
      const selector = ctx.selector || !/^\s*@/.test(line) && (brace >= 0 ? i < brace : /,\s*$/.test(line) && !line.includes(":"));
      return selector && !/[>+~,{(]/.test(a + b) ? L3.gap : null;
    }
    if (ctx.text) {
      if (run.length > 1 || tabs) return counted;
      if (ctx.steps && !(isWordChar(a) && isWordChar(b))) return null;
      return spaceCounts(left, rest, ctx) ? L3.gap : null;
    }
    if ((ctx.program || ctx.dictation && (/[-+]{2}$/.test(left) || /^[-+]{2}/.test(rest))) && a === b && /[-+&]/.test(a)) return L3.gap;
    if (ctx.vb && /^_\s*$/.test(rest)) return L3.gap;
    return null;
  }
  function shellSpace(left, a, b, rest, L3, ctx) {
    if (ctx.ini || openAt(left, "((", "))")) return null;
    const token = /\S*$/.exec(left)[0];
    if (/[\w,]=$/.test(token)) return `${L3.nothing}, ${L3.gap},`;
    return spaceCounts(left, rest, ctx) ? L3.gap : null;
  }
  function classAt(line, i, ctx) {
    const m = /^\[(?:\\.|[^\]\\])+\]/.exec(line.slice(i, i + 200));
    if (!m) return null;
    if (ctx.regex) return m[0];
    if (ctx.prose && !ctx.str) return null;
    const body = m[0].slice(1, -1), before = line[i - 1] || "";
    if (/^\s.*\s$/.test(body) || /^\[|[^\\]\[/.test(body)) return null;
    if (ctx.program && (isWordChar(before) || before === ")")) return null;
    if (/(?:^|\D)0-9(?!\d)|(?:^|[^a-z])a-z(?![a-z])|(?:^|[^A-Z])A-Z(?![A-Z])/.test(body)) return m[0];
    if (ctx.program || ctx.sheet || isWordChar(before) || before === ")") return null;
    if (/(?:^|[^\p{L}\p{N}])(?:[a-z]-[a-z]|[A-Z]-[A-Z]|\d-\d)(?![\p{L}\p{N}])/u.test(body)) return m[0];
    if (/\\[tnrswd]/.test(body)) return m[0];
    for (const ch of body) if (/[a-z]/.test(ch) && body.includes(ch.toUpperCase()) && body.length <= 4) return m[0];
    if (/^\^./.test(body) && !/\s/.test(body)) return m[0];
    return /^[+*?{]/.test(line.slice(i + m[0].length)) && !/[\s,]|^\w+$/.test(body) ? m[0] : null;
  }
  function charName(ch, L3, mixed2) {
    if (new RegExp("\\p{L}", "u").test(ch)) {
      const low = ch.toLowerCase(), split = low.normalize("NFD");
      const said2 = has(L3.ligatures, low) ? L3.ligatures[low] : [split[0].toUpperCase(), ...split.slice(1).split("").map((x) => L3.accents[x] || "")].filter(Boolean).join(" ");
      return ch !== low ? `${L3.capital} ${said2}` : mixed2 ? `${L3.small} ${said2}` : said2;
    }
    return ch === " " ? L3.gap : ch === "	" ? L3.tabGap : L3.sym[ch] || L3.open[ch] || L3.close[ch] || ch;
  }
  function sayClass(text, L3) {
    const body = text.slice(1, -1), mixed2 = new RegExp("\\p{Ll}", "u").test(body.replace(/\\./g, "")) && new RegExp("\\p{Lu}", "u").test(body.replace(/\\./g, ""));
    const items = (body.match(/\\.|[\s\S]/gu) || []).map((x) => x.length > 1 && x[0] === "\\" ? `${L3.sym["\\"]} ${charName(x.slice(1), L3, false)}` : charName(x, L3, mixed2));
    let said2 = "";
    for (let k = 0; k < items.length; k++) {
      if (items[k + 1] === L3.dash && k + 2 < items.length) {
        said2 += `${said2 && !said2.endsWith(",") ? "," : ""} ${items[k]} ${L3.dash} ${items[k + 2]}${k + 3 < items.length ? "," : ""}`;
        k += 2;
      } else said2 += ` ${items[k]}`;
    }
    return `${L3.open["["]}${said2} ${L3.close["]"]}`;
  }
  var REGEX_LITERAL = /^\/(?![*/\s])((?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\[])+)\/([dgimsuvy]*)(?![\w/])/;
  function patternEnd(line, from) {
    let shut = "";
    for (let k = from; k < line.length; k++) {
      const c = line[k];
      if (c === "\\") {
        k++;
        continue;
      }
      if (shut) {
        if (c === shut) shut = "";
      } else if (c === '"') shut = '"';
      else if (c === "[") shut = "]";
      else if (/\s/.test(c)) return k;
    }
    return line.length;
  }
  function speakLine(line, L3, ctx, out = []) {
    const n = line.length;
    const st = ctx.state || (ctx.state = {});
    let i = 0;
    let spaced2 = true;
    let prev = "";
    let prevWord = "";
    const cut = () => {
      if (ctx.dictation && out.length) out[out.length - 1].cut = true;
    };
    const say = (s, kind = "op", lang = null) => {
      if (s) out.push({ s, lang });
      prev = kind;
      spaced2 = false;
    };
    const typed = !!ctx.dictation && (!ctx.prose || !!ctx.str || !!ctx.page) && !ctx.inUrl;
    const first = out.length;
    const gaps = [];
    const exLine = !!ctx.vim || /^\s*:/.test(line) && !ctx.markup && !/[{};]/.test(line);
    let capsAt = -1;
    let capsOpen = false;
    const sayName = (w) => {
      if (ctx.dictation) {
        const letters = new RegExp("^(?:\\p{L}|\\d+)(?: (?:\\p{L}|\\d+))*$", "u").test(nameWords(w, L3, true));
        if (/^[a-z][a-z\d]*$/.test(w) && (capsAt === out.length && w.length === 1 || capsOpen && letters)) out.push({ s: w.replace(/\d/g, "").length === 1 ? L3.small : L3.allSmall, lang: null });
        capsOpen = letters && !ctx.sql && !ctx.sheet && /^[A-Z][A-Z\d]+$/.test(w);
      }
      for (const t of nameTokens(w, L3, ctx)) out.push(t);
      prev = "word";
      spaced2 = false;
      prevWord = w.toLowerCase();
      if (/^[A-Z]{2,}$/.test(w)) capsAt = out.length;
    };
    const spaceAfter = (j) => j >= n || /\s/.test(line[j]);
    const proseOf = (text) => {
      const lang = proseLang(text, ctx.base);
      if (ctx.dictation) {
        const inner = { ...proseCtx(ctx, lang), page: !!ctx.markup && !st.block, noted: ctx.markup && !st.block ? ctx.noted : null };
        const note = accentsIn(text, L3, inner);
        speakLine(text, L3, note ? { ...inner, told: true } : inner, out);
        if (note) out.push({ s: `, ${note}`, lang: null });
      } else say(proseNatural(text, WORDS2[lang], ctx), "word", lang);
    };
    const small2 = SMALL.test(line);
    while (i < n) {
      const c = line[i];
      const rest = line.slice(i);
      if (st.block) {
        const end = rest.indexOf(st.block);
        const body = (end < 0 ? rest : rest.slice(0, end)).replace(ctx.dictation ? /^$/ : /^\s*\*+\s?/, "").trim();
        if (body) proseOf(body);
        if (end < 0) break;
        if (ctx.dictation) {
          say(",");
          say(L3.marks[st.block]);
        }
        i += end + st.block.length;
        st.block = null;
        spaced2 = true;
        continue;
      }
      if (st.embedded && !new RegExp(`^<\\/${st.embedded}\\b`, "i").test(rest)) {
        const close = rest.search(new RegExp(`<\\/${st.embedded}\\b`, "i"));
        const code = close < 0 ? rest : rest.slice(0, close);
        if (code.trim()) {
          const inner = st.inner || (st.inner = { ...context(st.embedded === "script" ? "javascript" : "css", ""), state: {} });
          speakLine(code, L3, { ...ctx, ...inner, prose: null, state: inner.state }, out);
        }
        i += code.length;
        spaced2 = true;
        if (close < 0) break;
        continue;
      }
      if (ctx.lex && i === 0 && !ctx.str && !ctx.prose && !st.inC) {
        if (/^%%\s*$/.test(line)) st.rules = (st.rules || 0) + 1;
        if (/^%\{/.test(line)) st.inC = true;
        const def = !st.rules && ctx.sections ? /^[A-Za-z_]\w*(?=[ \t]+\S)/.exec(line) : null;
        const end = def ? def[0].length : /^[^\s%]/.test(line) && (ctx.sections ? st.rules === 1 : /^\S.*\s\{/.test(line)) ? patternEnd(line, 0) : 0;
        if (end) {
          const regex = (t) => speakLine(t, L3, { ...ctx, lex: false, regex: true, program: false, slash: false, state: {} }, out);
          if (def) sayName(def[0]);
          else regex(line.slice(0, end));
          i = end;
          while (i < n && /\s/.test(line[i])) i++;
          if (i < n && ctx.dictation) say(L3.gap);
          else if (i < n) say(",");
          if (def) {
            regex(line.slice(i).trim());
            i = n;
          }
          spaced2 = true;
          continue;
        }
      }
      if (ctx.lex && i === 0 && /^%\}/.test(line)) st.inC = false;
      if (/\s/.test(c)) {
        let k = i + 1;
        while (k < n && /\s/.test(line[k])) k++;
        if (typed && (i > 0 || ctx.str)) {
          const said2 = ctx.regex ? k - i === 1 ? L3.gap : L3.spaces.replace("{n}", String(k - i)) : saySpaces(line, i, k, L3, ctx);
          if (said2) out.push({ s: said2, lang: null });
          else if (out.length > first && !(ctx.str && line[i - 2] === "%" && new RegExp("^[cdjlmnst]['’]\\p{L}{2}", "iu").test(line.slice(k, k + 4)))) gaps.push(out.length);
        }
        cut();
        spaced2 = true;
        i = k;
        continue;
      }
      if (ctx.markup && !st.inTag && c !== "<") {
        const end = rest.indexOf("<");
        const text = (end < 0 ? rest : rest.slice(0, end)).trim();
        if (text) {
          say(",", "op");
          proseOf(text);
          if (ctx.dictation && end >= 0 && /\s$/.test(rest.slice(0, end))) say(L3.gap);
          say(",", "op");
          prev = "word";
        }
        i += end < 0 ? rest.length : end;
        continue;
      }
      let m = null;
      if (c === "[" && (m = classAt(line, i, ctx))) {
        say(sayClass(m, L3), "close");
        if (!/^[+*?{]/.test(line.slice(i + m.length, i + m.length + 1))) cut();
        i += m.length;
        continue;
      }
      if (c === "/" && (ctx.script || ctx.lone) && !ctx.str && !ctx.regex && prev !== "num" && prev !== "close" && (prev !== "word" || prevWord === "return") && (m = REGEX_LITERAL.exec(rest)) && (ctx.script || m[0].length === rest.length && /[[\\^$+*?(|]/.test(m[1]))) {
        say(L3.sym["/"]);
        speakLine(m[1], L3, { ...ctx, regex: true, program: false, slash: false, script: false, state: {} }, out);
        say(L3.sym["/"], "word");
        if (m[2]) say(spell2(m[2]), "word");
        i += m[0].length;
        continue;
      }
      if (c === "\\" && i + 1 < n) {
        const e = line[i + 1];
        if (/["'`]/.test(e)) {
          say(`${L3.sym["\\"]} ${L3.sym[e]}`);
          i += 2;
          continue;
        }
        if ((ctx.str || ctx.regex) && /[A-Za-z]/.test(e) && !/^[A-Za-z]:\\/.test(line) && (ctx.escapes || ctx.regex || !/[a-z]/.test(line[i + 2] || ""))) {
          say(`${L3.sym["\\"]} ${charName(e, L3, false)}`);
          i += 2;
          continue;
        }
      }
      if (ctx.vb && c === "'" || ctx.asm && rest.startsWith(ctx.asm) && (spaced2 || i === 0) || ctx.hash && c === "#" && spaced2 && line[i + 1] !== "!" && !ctx.inUrl || ctx.slash && rest.startsWith("//") && (spaced2 || i === 0) || ctx.dash && rest.startsWith("--") && spaced2) {
        const mark2 = (/^(?:\/\/|--|#|;|@|')/.exec(rest) || [""])[0];
        const text = rest.replace(/^(?:#+|\/\/+|--+|;+|@+|')\s*/, "").trim();
        if (ctx.dictation) {
          say(`${L3.marks[mark2] || ""},`);
          const note = accentsIn(text, L3, { ...ctx, text: false });
          if (text) speakLine(text, L3, { ...proseCtx(ctx, proseLang(text, ctx.base)), told: !!note || ctx.told }, out);
          if (note) say(`, ${note}`);
        } else if (text) {
          const lang = proseLang(text, ctx.base);
          say(`${L3.comment}:`);
          say(proseNatural(text, WORDS2[lang], ctx), "word", lang);
        }
        break;
      }
      if (!ctx.str && !ctx.regex && (rest.startsWith("/*") && !ctx.shell && (ctx.program || ctx.css || spaced2) || rest.startsWith("<!--"))) {
        const html = rest.startsWith("<!--");
        const end = html ? rest.indexOf("-->", 4) : rest.indexOf("*/", 2);
        const body = rest.slice(html ? 4 : 2, end < 0 ? void 0 : end).replace(/^\s*\*+\s?/gm, "").trim();
        if (ctx.dictation) say(`${L3.marks[html ? "<!--" : "/*"]},`);
        else if (body) say(`${L3.comment}:`);
        if (body) proseOf(body);
        if (ctx.dictation && end >= 0) say(`, ${L3.marks[html ? "-->" : "*/"]}`);
        if (end < 0) {
          st.block = html ? "-->" : "*/";
          break;
        }
        i += end + (html ? 3 : 2);
        spaced2 = true;
        continue;
      }
      if (i === 0 && rest.startsWith("#!")) {
        say(ctx.dictation ? L3.marks["#!"] : L3.shebang);
        i += 2;
        spaced2 = true;
        continue;
      }
      if (rest.startsWith('"""') || rest.startsWith("'''")) {
        const fence = rest.slice(0, 3);
        const end = rest.indexOf(fence, 3);
        const body = rest.slice(3, end < 0 ? void 0 : end).trim();
        if (end < 0) st.doc = fence;
        if (ctx.dictation) say([L3.triple, body, accentsIn(body, L3, ctx), end < 0 ? "" : L3.triple].filter(Boolean).join(", "), "word", body ? proseLang(body, ctx.base) : null);
        else say(body ? `${L3.doc}: ${body}` : L3.doc, "word", body ? proseLang(body, ctx.base) : null);
        i = end < 0 ? n : i + end + 3;
        continue;
      }
      if (small2 && (m = RAISED2.exec(rest) || LOWERED2.exec(rest))) {
        say(`${RAISED2.test(c) ? L3.raised : L3.lowered} ${m[0].normalize("NFKD").match(/\d+|./gu).map((x) => L3.sym[x] || x.toUpperCase()).join(" ")}`);
        i += m[0].length;
        continue;
      }
      if (m = /^[a-z][a-z0-9+.-]*:\/\/[^\s'"<>()`]+/i.exec(rest)) {
        url(m[0], L3, ctx, out);
        prev = "word";
        spaced2 = false;
        i += m[0].length;
        continue;
      }
      if (!ctx.dictation && (m = /^\$\{(\w+)\}/.exec(rest))) {
        say(L3.sym.$);
        sayName(m[1]);
        i += m[0].length;
        continue;
      }
      if (c === "'" && isWordChar(line[i - 1]) && (isWordChar(line[i + 1]) || ctx.prose)) {
        say(L3.sym["'"]);
        i++;
        continue;
      }
      if (c === '"' || c === "'" || c === "`") {
        let j = i + 1;
        while (j < n && line[j] !== c) j += line[j] === "\\" ? 2 : 1;
        if (ctx.str && j >= n) {
          say(L3.sym[c]);
          i++;
          continue;
        }
        if (c === "'" && isWordChar(line[i - 1]) && j >= n) {
          say(L3.sym["'"]);
          i++;
          continue;
        }
        stringLiteral(line.slice(i + 1, Math.min(j, n)), c, L3, ctx.markup && /\bclass\s*=\s*$/i.test(line.slice(Math.max(0, i - 20), i)) ? { ...ctx, classes: true } : ctx, out);
        cut();
        prev = "word";
        spaced2 = false;
        i = Math.min(j + 1, n);
        continue;
      }
      if (m = /^<!(doctype)\s+([\w-]+)\s*>/i.exec(rest)) {
        if (ctx.dictation) {
          say(`${L3.lt} ${L3.sym["!"]}`);
          sayName(m[1]);
          if (/^[A-Z]+$/.test(m[1]) && /^[a-z]+$/.test(m[2])) say(L3.allSmall);
          sayName(m[2]);
          say(L3.gt);
        } else {
          say("doctype", "word", "en");
          sayName(m[2]);
        }
        i += m[0].length;
        continue;
      }
      if (c === "<" && (m = /^<([\w./+-]+\.h(?:pp)?)>/.exec(rest))) {
        say(L3.chevronOpen);
        speakLine(m[1], L3, { ...ctx, program: false }, out);
        say(L3.chevronClose, "word");
        i += m[0].length;
        continue;
      }
      if (c === "<" && (m = /^<(\/?)([A-Za-z][\w:-]*)/.exec(rest)) && (ctx.markup || !ctx.program && /^<\/?[a-z][a-z0-9-]*(\s[^<>]*)?\/?>/.test(rest))) {
        const closing2 = !!m[1];
        if (ctx.dictation) say(closing2 ? `${L3.lt} ${L3.sym["/"]}` : L3.lt);
        else say(closing2 ? L3.endTag : L3.tag);
        sayName(m[2]);
        i += m[0].length;
        if (!closing2 && /^\s+[^\s/>]/.test(line.slice(i))) say(",");
        if (closing2) {
          const close = line.indexOf(">", i);
          if (ctx.dictation) say(`${L3.gt},`);
          i = close < 0 ? n : close + 1;
          st.inTag = false;
          if (st.embedded && st.embedded === m[2].toLowerCase()) {
            st.embedded = null;
            st.inner = null;
          }
        } else {
          st.inTag = true;
          st.opening = m[2].toLowerCase();
        }
        continue;
      }
      if (st.inTag && rest.startsWith("/>")) {
        say(ctx.dictation ? `${L3.sym["/"]} ${L3.gt},` : `${L3.tagSelf},`);
        st.inTag = false;
        i += 2;
        spaced2 = true;
        continue;
      }
      if (st.inTag && c === ">") {
        if (ctx.dictation) {
          say(`${L3.gt},`);
          cut();
        }
        st.inTag = false;
        if (ctx.markup && (st.opening === "script" || st.opening === "style")) st.embedded = st.opening;
        i++;
        spaced2 = true;
        continue;
      }
      if (c === "&" && !ctx.dictation && (m = /^&(#?\w+);/.exec(rest)) && L3.entities[m[1].toLowerCase()]) {
        say(L3.entities[m[1].toLowerCase()], "word");
        i += m[0].length;
        continue;
      }
      if (c === "#" && (m = /^#([0-9a-f]{3,8})(?![\w-])/i.exec(rest)) && [3, 4, 6, 8].includes(m[1].length)) {
        say(`${L3.sym["#"]} ${hexDigits(m[1], L3, !!ctx.dictation)}`, "word");
        i += m[0].length;
        continue;
      }
      if (/[0-9A-Fa-f:]/.test(c) && !isWordChar(line[i - 1]) && !/[[\]:.]/.test(line[i - 1] || "") && (m = HEX_ADDRESS.exec(rest)) && /\d|^[A-F:-]+$/i.test(m[0]) && !(m[0].startsWith("::") && line[i - 1])) {
        say(`${/\d\s$/.test(line.slice(0, i)) ? ", " : ""}${hexAddress(m[0], L3)}`, "word");
        i += m[0].length;
        continue;
      }
      if (ctx.letters && !isWordChar(line[i - 1]) && !/\d[.,]$/.test(line.slice(0, i)) && (m = LANGUAGE_WORD.exec(rest) || ctx.dictation && line.length < 80 && REGULAR.test(line) && /[*|()+]/.test(line) && /^[01]+/.exec(rest))) {
        say(spell2(m[0]), "word");
        i += m[0].length;
        continue;
      }
      if (ctx.letters && !ctx.dictation && c === "|" && REGULAR.test(line) && !/^\|+$/.test(line)) {
        say(L3.or);
        i++;
        continue;
      }
      if (c === "%" && !/\d/.test(line[i - 1] || "") && (m = /^%([-+#0]*)(\d*)(?:(\.)(\d*|\*))?((?:hh?|ll?|[Lzjt])?[A-Za-z])/.exec(rest)) && (m[1] || m[2] || m[3] && (m[4] || !/[A-Za-z]/.test(rest[m[0].length] || "")))) {
        say([L3.sym["%"], ...m[1].split("").map((f) => L3.sym[f] || f), m[2], m[3] ? L3.point : "", m[4] === "*" ? L3.star : m[4], spellCase(m[5], L3, true)].filter(Boolean).join(" "), "word");
        i += m[0].length;
        continue;
      }
      if (ctx.sheet && !isWordChar(line[i - 1]) && (m = /^(\d+),(\d+)(?![\d,])/.exec(rest))) {
        say(`${m[1]} ${L3.sym[","]} ${m[2]}`, "num");
        i += m[0].length;
        continue;
      }
      if ((m = /^(?:0x[0-9a-f]+|0b[01]+|0o[0-7]+|\d+(?:\.\d+)*)/i.exec(rest)) && !isWordChar(line[i - 1])) {
        const modes = ctx.shell && /^[0-7]{3,4}$/.test(m[0]) && (prevWord === "chmod" || prevWord === "umask");
        if (!ctx.dictation && prev === "num" && spaced2 && /\.\d+\./.test(m[0])) say(",");
        say(modes ? m[0].split("").join(" ") : number(m[0], L3, !!ctx.dictation), "num", ctx.prose || null);
        i += m[0].length;
        const unit = !exLine && !ctx.dictation && /^[a-z%]+(?![\w-])/i.exec(line.slice(i));
        const key2 = unit && unit[0].toLowerCase();
        const word = key2 && has(L3.units, key2) && (L3.singular(parseFloat(m[0])) && has(L3.units1, key2) ? L3.units1[key2] : L3.units[key2]);
        if (word) {
          say(word, "word");
          i += unit[0].length;
        }
        continue;
      }
      if (spaced2 && (m = /^[-dlcbps]?[-r][-w][-xsStT][-r][-w][-xsStT][-r][-w][-xtT](?![\w-])/.exec(rest)) && /[rwx]/.test(m[0])) {
        say(m[0].split("").map((ch) => ch === "-" ? L3.dash : /[ST]/.test(ch) ? `${L3.capital} ${ch}` : ch.toUpperCase()).join(" "), "word");
        i += m[0].length;
        continue;
      }
      if (c === "%" && (m = /^%([A-Za-z])(?![A-Za-z])/.exec(rest)) && /[A-Z]/.test(m[1])) {
        say(`${L3.sym["%"]} ${L3.capital} ${m[1]}`, "word");
        i += m[0].length;
        continue;
      }
      if (c === "-" && spaced2 && (ctx.shell || prev === "word") && !ctx.program && !ctx.asm && !ctx.prose && (m = /^(--?)([A-Za-z][\w-]*|\d+(?![\w.]))/.exec(rest))) {
        const dashes = m[1].length === 2 ? `${L3.dash} ${L3.dash}` : L3.dash;
        say(dashes);
        const parts2 = m[2].split("-");
        parts2.forEach((p, k) => {
          if (k) say(L3.dash);
          if (!p) return;
          if (m[1].length === 2 || p.length >= 4 && VOWEL.test(p)) sayName(p);
          else say(spellCase(p, L3, true), "word");
        });
        prev = "word";
        i += m[0].length;
        continue;
      }
      if (m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(small2 ? rest.split(SMALL, 1)[0] : rest)) {
        if (ctx.sheet && has(SHEET_WORDS, m[0])) {
          let said2 = SHEET_WORDS[m[0]];
          if (ctx.dictation && m[0] === "AUJOURDHUI") {
            say(`aujourdhui, ${L3.noApostrophe},`, "word");
            i += m[0].length;
            continue;
          }
          if (ctx.dictation ? /^(?:ET|OU|AND|OR|M[AI][JN]USCULE)$/.test(m[0]) : /USCULE$/.test(m[0])) {
            say(`${L3.fn} ${said2}`, "word");
            i += m[0].length;
            continue;
          }
          say(ctx.dictation && new RegExp("\\p{L}{2,}", "u").test(said2) && said2.includes(" ") ? `${said2}, ${L3.oneWord},` : said2, "word");
          i += m[0].length;
          continue;
        }
        const asmSpell = ctx.asm && (REGISTER.test(m[0]) || ASM_SPELL.has(m[0].toLowerCase()));
        if (asmSpell) say(spell2(m[0]), "word");
        else if (ctx.prose && !isCodeLike(m[0])) {
          if (ctx.dictation && new RegExp("^\\p{Lu}", "u").test(m[0])) say(L3.capital);
          const note = accentNote(m[0], L3, ctx);
          const low = m[0].toLowerCase();
          say(!VOWEL.test(m[0]) && m[0].length <= 5 || ctx.dictation && /^([a-z])\1{1,3}$/.test(low) ? spell2(m[0]) : ctx.dictation && has(TYPED_PRON, low) ? TYPED_PRON[low] : m[0], "word", ctx.prose);
          if (note) say(`, ${note},`, "word");
        } else sayName(m[0]);
        i += m[0].length;
        continue;
      }
      if ((c === "(" || c === "[" || c === "{") && L3.pair[c + line[i + 1]]) {
        say((ctx.dictation ? L3.pairLit : L3.pair)[c + line[i + 1]], "close");
        i += 2;
        continue;
      }
      if (L3.open[c]) {
        say(L3.open[c]);
        i++;
        continue;
      }
      if (L3.close[c]) {
        say(L3.close[c], "close");
        if ((ctx.regex || ctx.sheet) && !/[+*?{]/.test(line[i + 1] || "")) cut();
        i++;
        continue;
      }
      if (c === "\\" && line.slice(i + 1).trim() === "" && !ctx.prose && !ctx.str && !ctx.regex && !ctx.dictation) break;
      const before = spaced2;
      const operand = prev === "word" || prev === "num" || prev === "close";
      if (rest.startsWith("--")) {
        say(ctx.program ? L3.ops["--"] : `${L3.dash} ${L3.dash}`);
        i += 2;
        continue;
      }
      if (c === "-" && !rest.startsWith("->") && !rest.startsWith("-=")) {
        const hyphen = ctx.prose || ctx.regex || ctx.sheet && ctx.str && ctx.dictation || ctx.shell && !ctx.program || !before && operand && isWordChar(line[i + 1]) && !ctx.program && !ctx.sheet;
        say(hyphen ? L3.dash : operand ? L3.minus : L3.unaryMinus);
        i++;
        continue;
      }
      if (c === "/" && !rest.startsWith("//") && !rest.startsWith("/=")) {
        say(ctx.program && before && spaceAfter(i + 1) && operand ? L3.div : L3.sym["/"]);
        i++;
        continue;
      }
      if (c === "*" && !rest.startsWith("**") && !rest.startsWith("*=")) {
        say(ctx.program && !ctx.yacc && !ctx.lex && before && spaceAfter(i + 1) && operand ? L3.times : ctx.letters && ctx.dictation && /\w/.test(line[i - 1] || "") && /[\w(]/.test(line[i + 1] || "") && line.length < 80 && REGULAR.test(line) ? `${L3.star},` : L3.star);
        i++;
        continue;
      }
      if (c === "%" && !rest.startsWith("%=")) {
        say(ctx.program && before && spaceAfter(i + 1) && operand ? L3.modulo : L3.percent);
        i++;
        continue;
      }
      if (rest.startsWith("//")) {
        say(L3.slash2);
        i += 2;
        continue;
      }
      const op = OP_LIST.find((o) => rest.startsWith(o));
      if (op) {
        say(ctx.dictation && ((ctx.str || ctx.text || ctx.sheet || ctx.regex) && /^[<>]=$/.test(op) ? `${L3.sym[op[0]]} ${L3.sym["="]}` : L3.lit[op]) || L3.ops[op]);
        i += op.length;
        continue;
      }
      if ((c === "<" || c === ">") && ctx.program && before && spaceAfter(i + 1) && operand) {
        say(L3.cmp[c]);
        i++;
        continue;
      }
      if ((c === "<" || c === ">") && !ctx.shell && /(?:^|[^\w.$-])[A-Za-z]\s*$/.test(line.slice(0, i)) && /^\s*(?:-?\d+(?:[.,]\d+)?|[A-Za-z])(?![\w./])/.test(line.slice(i + 1))) {
        say(L3.cmp[c]);
        i++;
        continue;
      }
      if (c === "|" && ctx.shell) {
        say(L3.shellPipe);
        i++;
        continue;
      }
      if (c === "=" && typed && ctx.shell && !ctx.ini && ctx.noted && !ctx.noted.has("=") && /^\s*(?:export\s+|local\s+)?[A-Za-z_]\w*$/.test(line.slice(0, i)) && !spaceAfter(i + 1)) {
        ctx.noted.add("=");
        say(`${L3.sym[c]}, ${L3.noGap},`);
        i++;
        continue;
      }
      if (ctx.dictation && L3.typedSym[c]) {
        say(L3.typedSym[c]);
        i++;
        continue;
      }
      if (L3.sym[c]) {
        say(ctx.dictation && ctx.str && c === "→" ? L3.arrowRight : L3.sym[c]);
        if (c === "," || c === ";" || c === "&" && ctx.sheet) cut();
        i++;
        continue;
      }
      if (ctx.onDrop && !/[\p{Extended_Pictographic}\u200d\ufe0f]/u.test(c)) ctx.onDrop(c);
      i++;
    }
    for (const at2 of gaps.reverse()) {
      if (at2 >= out.length) continue;
      const next2 = out[at2].s === L3.allCaps && at2 + 1 < out.length ? out[at2 + 1].s : out[at2].s;
      if (new RegExp("(?:^|\\s)(?:\\p{Lu}|\\d+)$", "u").test(out[at2 - 1].s) && new RegExp("^(?:\\p{Lu}|\\d+|(?:majuscule|capital|minuscule|lower-case) \\p{Lu})(?:\\s|$)", "u").test(next2)) {
        out.splice(at2, 0, { s: L3.gap, lang: null, cut: true });
        out[at2 - 1].cut = false;
      }
    }
    return out;
  }
  function stringLiteral(body, quote, L3, ctx, out) {
    ctx = { ...ctx, str: true, page: false, escapes: ctx.program || ctx.shell || ctx.escapes || ctx.script };
    const inner = { ...ctx, css: false, script: false, program: false, hash: false, slash: false, dash: false, asm: null, markup: false, state: {} };
    const tail = ctx.dictation ? null : /(?:\\[ntr0])+$/.exec(body);
    const core = tail ? body.slice(0, -tail[0].length) : body;
    const plain = /^[\p{L}\p{N}\s,.!?'’:;-]*$/u.test(core) && new RegExp("\\p{L}{2,}", "u").test(core) && /\s/.test(core.trim());
    const sentence = plain || new RegExp("\\p{L}{2,}\\S*\\s+\\S*\\p{L}{2,}", "u").test(core) && !/[=<>{}()[\];]/.test(core);
    const lang = proseLang(core, ctx.base);
    const blank = /^ +$/.test(body) ? body.length === 1 ? L3.blank1 || L3.spaces1 : L3.spaces.replace("{n}", String(body.length)) : "";
    if (ctx.dictation) {
      out.push({ s: L3.quoteOpen[quote], lang: null });
      if (blank) out.push({ s: blank, lang: null });
      const note = accentsIn(body, L3, ctx);
      if (!blank && body) speakLine(body, L3, { ...sentence ? proseCtx(ctx, lang) : { ...inner, textLang: lang }, told: !!note || ctx.told, loneString: new RegExp("^\\p{L}+$", "u").test(body) ? body : "" }, out);
      out.push({ s: `${L3.quoteClose[quote]},${note ? ` ${note},` : ""}`, lang: null });
      return;
    }
    if (!body) {
      out.push({ s: L3.empty, lang: null });
      return;
    }
    out.push({ s: quote === '"' ? L3.quoted : quote === "'" ? L3.single : L3.backtick, lang: null });
    if (blank) out.push({ s: blank, lang: null });
    else if (core) {
      if (/^\s/.test(core)) out.push({ s: L3.gap, lang: null });
      if (plain) out.push({ s: core.trim(), lang });
      else speakLine(core, L3, sentence ? proseCtx(ctx, lang) : { ...inner, textLang: lang }, out);
      if (/\s$/.test(core)) out.push({ s: L3.gap, lang: null });
    }
    if (tail) out.push({ s: tail[0].match(/\\./g).map((e) => `${L3.sym["\\"]} ${e[1].toUpperCase()}`).join(" "), lang: null });
    out.push({ s: ",", lang: null });
  }
  function render(tokens, ctx) {
    const v = ctx && ctx.voice;
    const marking = !!v && v.mode !== "answer";
    let out = "";
    let cur = marking ? v.base : null;
    for (const { s, lang } of tokens) {
      if (!s) continue;
      if (marking && /[\p{L}\p{N}]/u.test(s)) {
        const want = lang || v.code;
        if (want !== cur) {
          out += ` ${VOICE[want]}${s}`;
          cur = want;
          continue;
        }
      }
      out += ` ${s}`;
    }
    out = out.replace(/\s+/g, " ").replace(/\s+([,.;:])(?=\s|$)/g, "$1").replace(/,(?:\s*,)+/g, ",").trim();
    if (marking && cur !== v.base) out = out.replace(/([,.;:!?]*)$/, `${VOICE[v.base]}$1`);
    return out;
  }
  function indentation(ws, L3) {
    const tabs = (ws.match(/\t/g) || []).length;
    const spaces = ws.length - tabs;
    const count2 = (k, n) => n === 1 ? L3[k + "1"] : L3[k].replace("{n}", String(n));
    const what = [tabs ? count2("tabs", tabs) : "", spaces ? count2("spaces", spaces) : ""].filter(Boolean).join(` ${L3.and} `);
    if (!what) return "";
    return L3.indentElided && /^une?\b/.test(what) ? `${L3.indentElided}${what}` : `${L3.indent} ${what}`;
  }
  var KEY_MODS = {
    ctrl: "ctrl",
    control: "ctrl",
    ctl: "ctrl",
    "contrôle": "ctrl",
    controle: "ctrl",
    alt: "alt",
    shift: "shift",
    maj: "shift",
    cmd: "cmd",
    command: "cmd"
  };
  var VIM_MODS = { c: "ctrl", m: "alt", a: "alt", s: "shift" };
  var KEY_NAMES = {
    esc: "esc",
    escape: "esc",
    "échap": "esc",
    echap: "esc",
    enter: "enter",
    "entrée": "enter",
    entree: "enter",
    return: "enter",
    cr: "enter",
    tab: "tab",
    space: "space",
    espace: "space",
    backspace: "backspace",
    bs: "backspace",
    del: "del",
    delete: "del",
    suppr: "del"
  };
  var LONE_KEYS = /* @__PURE__ */ new Set(["esc", "escape", "échap", "echap", "entrée", "entree", "enter"]);
  function keyName(code, L3) {
    const s = String(code).trim();
    const caret = /^\^([A-Z])$/.exec(s);
    if (caret) return `${L3.keys.ctrl} ${caret[1]}`;
    const angle = /^<([^<>\s]+)>$/.exec(s);
    const parts2 = (angle ? angle[1] : s).split(angle ? /-(?=.)/ : /\s*\+\s*|-(?=.)/);
    const last = parts2.pop();
    const low = last.toLowerCase();
    const mods = parts2.map((p) => angle && VIM_MODS[p.toLowerCase()] || KEY_MODS[p.toLowerCase()]);
    if (mods.some((x) => !x)) return null;
    let key2;
    if (has(KEY_NAMES, low)) key2 = L3.keys[KEY_NAMES[low]];
    else if (mods.length && /^(?:[A-Za-z0-9]|F\d{1,2})$/.test(last)) key2 = last.toUpperCase();
    else return null;
    if (!mods.length && (angle ? low === "del" : !LONE_KEYS.has(low))) return null;
    return [...mods.map((k) => L3.keys[k]), key2].join(" ");
  }
  function capitalKey(code, L3) {
    const m = /^(\d*)([A-Z])(\2?)$/.exec(String(code).trim());
    if (!m) return null;
    const said2 = m[3] ? `${m[2]} ${m[2]} ${L3.allCaps}` : `${L3.capital} ${m[2]}`;
    return m[1] ? `${m[1]} ${said2}` : said2;
  }
  var VI_OBJECT = /^[cdyv][ia][wpbts]$/;
  var MAX_LINES = 400;
  function smallLetters(code, L3) {
    let count2 = 0;
    for (const m of code.matchAll(/(^|[^\p{L}\p{N}_])([\p{L}\p{N}_]+)/gu)) {
      const w = m[2].replace(/^\d+(?=[a-z]$)/, "");
      if (!/^[a-z][a-z\d]*$/.test(w) || /[%\\]/.test(m[1]) || m[1] === "." && (w.length > 1 || /[\w)]/.test(code[m.index - 1] || ""))) continue;
      const letters = w.replace(/\d/g, "");
      if (/^[rwxst]{2,}$/.test(w) || VI_OBJECT.test(w) || new RegExp("^(?:\\p{L}|\\d+)(?: (?:\\p{L}|\\d+))*$", "u").test(nameWords(w, L3, true)) || m[1] === "-" && w.length < 4) count2 += letters.length;
    }
    return count2;
  }
  function dictatedCode(code, lang, { after = "", noted = /* @__PURE__ */ new Set(), ...options } = {}) {
    let said2 = codeToSpeech(code, lang, { ...options, inline: true, dictation: true, breaks: true, noted }).replace(new RegExp(` *${BREAK} *`, "g"), BREAK);
    const L3 = WORDS2[String(lang).toLowerCase().startsWith("fr") ? "fr" : "en"], src = String(code).trim();
    const goesOn = /^\s*,?\s*[\p{L}\p{N}(]/u.test(after);
    const kind = context("", src);
    const short = /^\S+$/.test(src) && src.length <= 12, key2 = short ? `*small ${src}` : "*small";
    const small2 = options.letters || kind.sheet || noted.has("*small") || noted.has(key2) || new RegExp(`(?:^|[\\s${BREAK}])(?:${L3.small}|${L3.allSmall})(?:[\\s${BREAK},]|$)`).test(said2) ? 0 : smallLetters(src, L3);
    if (small2 && new RegExp(`(?:^|[\\s${BREAK}])\\p{Lu}(?=[\\s${BREAK},]|$)`, "u").test(said2)) {
      noted.add(key2);
      const word = small2 === 1 ? L3.small : L3.allSmall;
      said2 = short ? `${said2.replace(/,$/, "")} ${word}` : said2.startsWith(L3.allCaps) ? said2 : `${L3.allSmall}, ${said2}`;
    }
    if (!goesOn) return said2;
    if (/\s/.test(src) && kind.shell && !/^\w+\s*\(/.test(src)) return `${said2.replace(/,$/, "")}, ${L3.endCommand}${/^\s*,/.test(after) ? "" : ","}`;
    return new RegExp(`, (?:${L3.noAccent}|${L3.oneWord}|(?:avec|with) [^,]+(?:, [^,]+)*|[A-Z](?: [A-Z])+)$`).test(said2) && !/^\s*,/.test(after) ? `${said2},` : said2;
  }
  function withBreaks(toks) {
    const words = toks.map((t) => t.s.split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length);
    let left = words.reduce((a, b) => a + b, 0), run = 0;
    if (left <= 16) return toks;
    const out = [];
    toks.forEach((t, k) => {
      out.push(t);
      run += words[k];
      left -= words[k];
      if (t.cut && run >= 10 && left >= 5) {
        out.push({ s: BREAK, lang: null });
        run = 0;
      }
    });
    return out;
  }
  function readTrees(text) {
    const lines = text.replace(/\t/g, "    ").split("\n").map((l) => l.replace(/\s+$/, "")).filter(Boolean);
    const branch = (l) => /[├└]/.test(l || ""), bar = (l) => /^[\s│|]*$/.test(l || "");
    if (!lines.some(branch)) return null;
    const items = [];
    for (let r = 0; r < lines.length; ) {
      let end = r + 1;
      while (end < lines.length && (branch(lines[end]) || bar(lines[end]))) end++;
      if (end === r + 1 && !branch(lines[r])) {
        items.push({ line: lines[r] });
        r = end;
        continue;
      }
      const head = branch(lines[r]) ? "" : lines[r], body = lines.slice(head ? r + 1 : r, end);
      const cols = [0];
      for (const m of head.matchAll(/\s{2,}(?=\S)/g)) {
        const at2 = m.index + m[0].length;
        if (m.index > 0 && body.some((l) => /[├└]/.test(l[at2] || "")) && body.every((l) => !(l[at2 - 1] || "").trim())) cols.push(at2);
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
  function sayTrees(text, L3, ctx) {
    const items = readTrees(text);
    if (!items) return null;
    const T = L3.tree, total = items.filter((x) => x.root).length, said2 = [];
    const code = (label) => label.length === 1 && has(L3.sym, label) ? L3.sym[label] : render(speakLine(label, L3, { ...ctx, text: false, hash: true, state: { doc: null } }, []), ctx).replace(/[,.;]+$/, "");
    const fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
    let count2 = 0;
    for (const it of items) {
      if (it.line) {
        said2.push(code(it.line));
        continue;
      }
      const all = [];
      (function walk(node) {
        all.push(node);
        node.kids.forEach(walk);
      })(it.root);
      const folder = /^(?:\.{1,2}$|~|\/)/.test(it.root.label) || all.some((x) => /^\S+(?:\/|\.(?:c|h|cpp|java|class|jar|py|js|html?|css|php|sql|sh|txt|md|json|xml|csv|png|jpe?g|svg|pdf|docx?|xlsx?|log|conf))(?:\s|$)/.test(x.label));
      for (const x of all) x.name = (folder ? /^.*?(?=\s+(?:#|\/\/|←|<-|\()|$)/ : /^[^\s(:]+/).exec(x.label)?.[0] || x.label;
      const numbers = {};
      for (const x of all) if (x.name && all.some((y) => y.name === x.name && y.kids.length) && all.filter((y) => y.name === x.name).length > 1) x.number = numbers[x.name] = (numbers[x.name] || 0) + 1;
      const index = (label) => {
        const m = ctx.dictation && /^([\p{L}]+)(\d+)(?=$|[\s(:])/u.exec(label);
        return m && numbers[m[1]] ? `${code(m[1])} ${T.index} ${m[2]} ${code(label.slice(m[0].length))}`.trim() : code(label);
      };
      const called = (x, label) => x.number ? fill(T.number, { x: code(label), n: x.number }) : index(label);
      count2++;
      if (total > 1) said2.push(fill(T.of, { i: count2, n: total }));
      if (Object.keys(numbers).length && !said2.includes(T.note)) said2.push(T.note);
      if (it.root.name !== it.root.label && it.root.label) said2.push(code(it.root.label));
      for (const x of all) {
        if (!x.kids.length) continue;
        const y = x.kids.map((k) => called(k, k.label)).join("; "), n = x.kids.length;
        said2.push(fill(!x.name ? T.top : folder ? n === 1 ? T.folder1 : T.folder : n === 1 && T.node1 || T.node, { x: x.name && called(x, x.name), n, y }));
      }
    }
    return `${said2.join(". ")}.`;
  }
  function codeToSpeech(code, lang = "en", { language = "", inline = false, dictation = false, voices = "answer", onDrop = null, letters = false, noted = /* @__PURE__ */ new Set(), breaks = false } = {}) {
    const base = String(lang).toLowerCase().startsWith("fr") ? "fr" : "en";
    const mode = voices === "mixed" || voices === "english" ? voices : "answer";
    const L3 = WORDS2[mode === "english" ? "en" : base];
    const ctx = {
      ...context(language, code),
      state: { doc: null },
      dictation: !!dictation,
      base,
      onDrop,
      letters,
      voice: { mode, base, code: mode === "english" ? "en" : base },
      noted
    };
    ctx.block = !inline;
    ctx.accents = ctx.block && ctx.dictation && (ctx.text ? ACCENT.test(code) : ctx.markup && ACCENT.test(String(code).replace(/<[^<>]*>/g, " ")));
    if (ctx.block && ctx.dictation) {
      const forms = /* @__PURE__ */ new Map(), twins2 = /* @__PURE__ */ new Set();
      for (const w of String(code).match(/[\p{L}_][\p{L}\p{N}_]*/gu) || []) {
        const low = w.toLowerCase();
        if (!forms.has(low)) forms.set(low, w);
        else if (forms.get(low) !== w) twins2.add(low);
      }
      ctx.names = { said: /* @__PURE__ */ new Set(), twins: twins2, plurals: new Set([...forms.keys()].filter((w) => w.endsWith("s") && forms.has(w.slice(0, -1)))) };
    }
    const intro = ctx.accents ? L3.textIntro : ACCENT.test(String(code)) ? L3.codeAccents : L3.codeIntro;
    ctx.sections = ctx.lex && /^%%\s*$/m.test(String(code));
    if (ctx.lex || ctx.yacc) ctx.program = ctx.slash = true;
    if (inline) {
      ctx.text = false;
      ctx.lone = !language;
      if (!language && /\(\?(?:[:=!]|<[=!])/.test(String(code))) ctx.regex = true;
      ctx.phrase = new RegExp("^\\p{L}+(?:[ ,]+\\p{L}+)+[.!?]?$", "u").test(String(code).trim());
      const only = String(code || "").trim();
      if (!only && code) return render([{ s: code.length === 1 ? L3.gap : L3.spaces.replace("{n}", String(code.length)), lang: null }], ctx);
      if (/^[^\p{L}\p{N}\s]$/u.test(only) && (has(L3.sym, only) || L3.open[only] || L3.close[only])) return render([{ s: charName(only, L3, false), lang: null }], ctx);
      if (!language && /^[.#][A-Za-z][\w-]*[ .:>](?:[^=;(]|:[a-z-]+\()*$/.test(only)) ctx.css = ctx.selector = true;
      if (dictation && !letters && !language && /^\d*([a-z])\1$/.test(only)) return render([{ s: `${/\d/.test(only) ? `${parseInt(only, 10)} ` : ""}${spell2(only.replace(/\d/g, ""))} ${L3.allSmall}`, lang: null }], ctx);
      if (dictation && !language && VI_OBJECT.test(only)) return render([{ s: spell2(only), lang: null }], ctx);
      const key2 = keyName(code, L3) || capitalKey(code, L3);
      if (key2) return render([{ s: key2, lang: null }], ctx);
      if (/^--?[A-Za-z][\w-]*$/.test(String(code).trim())) ctx.shell = true;
    }
    if (!inline) {
      const trees = sayTrees(String(code || "").replace(/\r\n?/g, "\n"), L3, ctx);
      if (trees) return `${dictation ? `${intro} ` : ""}${trees}`;
    }
    const lines = String(code || "").replace(/\r\n?/g, "\n").split("\n");
    const said2 = [];
    let count2 = 0;
    let blank = false;
    for (const raw of lines) {
      let { text } = stripPrompt(raw);
      if (!text.trim()) {
        blank = said2.length > 0;
        continue;
      }
      count2++;
      if (count2 > MAX_LINES) continue;
      if (blank && dictation && !inline) said2.push([{ s: L3.blank, lang: null }]);
      blank = false;
      const toks = [];
      const indent = dictation && !inline ? indentation(/^[ \t]*/.exec(text)[0], L3) : "";
      if (indent) toks.push({ s: `${indent},`, lang: null });
      if (ctx.state.doc) {
        const end = text.indexOf(ctx.state.doc);
        const prefix = (end < 0 ? text : text.slice(0, end)).trim();
        if (prefix) toks.push({ s: [prefix, accentsIn(prefix, L3, ctx)].filter(Boolean).join(", "), lang: proseLang(prefix, base) });
        if (end < 0) {
          if (prefix) said2.push(toks);
          continue;
        }
        ctx.state.doc = null;
        text = text.slice(end + 3);
        if (dictation) toks.push({ s: `, ${L3.triple}`, lang: null });
      }
      speakLine(text, L3, ctx, toks);
      if (toks.some((t) => /[\p{L}\p{N}]/u.test(t.s))) said2.push(toks);
    }
    if (count2 > MAX_LINES) said2.push([{ s: L3.more.replace("{n}", String(count2 - MAX_LINES)), lang: null }]);
    if (inline) return render(said2.flatMap((toks, k) => {
      const line = breaks ? withBreaks(toks) : toks;
      return k ? [{ s: ",", lang: null }, ...line] : line;
    }), ctx).replace(/,$/, "");
    const body = said2.map((toks, k) => {
      const isBlank = toks.length === 1 && toks[0].s === L3.blank;
      const last = [...toks].reverse().find((t) => /[\p{L}\p{N}]/u.test(t.s));
      toks = toks.slice(0, toks.lastIndexOf(last) + 1);
      if (last) toks[toks.length - 1] = { ...last, s: last.s.replace(/[\s,.;:!?]+$/, "") };
      const end = k < said2.length - 1 && !isBlank ? [{ s: ",", lang: null }, { s: `${L3.newLine}.`, lang: null }] : [{ s: ".", lang: null }];
      return render([...breaks ? withBreaks(toks) : toks, ...end], ctx).replace(/[,;:]\s*\./g, ".").replace(/([.!?])\s*\./g, "$1");
    }).join(" ");
    return dictation && body ? `${render([{ s: intro, lang: null }], ctx)} ${body}` : body;
  }
  var CODE_IN_PROSE = new RegExp(
    `(^|[\\s(«"'])([a-z][a-z0-9+.-]*:\\/\\/[^\\s<>()"'\`]+[^\\s<>()"'\`.,;:!?]|(?:~|\\.{1,2})?\\/[\\w.@%+~-]*(?:\\/[\\w.@%+~-]*)*|[A-Za-z]:\\\\[^\\s<>"]+|[\\w-]+\\.(?:py|js|mjs|ts|tsx|jsx|sh|bash|txt|json|ya?ml|toml|conf|cfg|ini|md|html?|css|scss|c|cpp|h|hpp|java|kt|rs|go|rb|php|sql|log|csv|xml|zip|gz|tgz|tar|deb|rpm|exe|bat|ps1|env|lock|ipynb|png|jpe?g|gif|svg|webp|mp3|mp4|pdf))(?=$|[\\s),.;:!?»"'])`,
    "giu"
  );
  function voiceSegments(texts, base) {
    let cur = base;
    return texts.map((raw) => {
      const segs = [];
      let lang = cur;
      let buf = "";
      const push = () => {
        const t = buf.replace(/\s+/g, " ");
        buf = "";
        if (!t.trim()) return;
        if (!/[\p{L}\p{N}]/u.test(t) && segs.length) {
          segs[segs.length - 1].text += t;
          return;
        }
        const last = segs[segs.length - 1];
        if (last && last.lang === lang) last.text += t;
        else segs.push({ text: t, lang });
      };
      for (const ch of String(raw || "")) {
        if (ch === VOICE.en || ch === VOICE.fr) {
          push();
          lang = ch === VOICE.en ? "en" : "fr";
        } else buf += ch;
      }
      push();
      cur = lang;
      for (const s of segs) s.text = s.text.trim();
      for (let k = 1; k < segs.length; k++) {
        const lead = /^[,.;:!?]+\s*/.exec(segs[k].text);
        if (lead) {
          segs[k - 1].text += lead[0].trim();
          segs[k].text = segs[k].text.slice(lead[0].length);
        }
      }
      const kept = segs.filter((s) => s.text);
      const text = stripVoices(raw).replace(/\s+/g, " ").trim();
      return { text, segments: kept.some((s) => s.lang !== base) ? kept : null };
    });
  }

  // src/js/uml.js
  var FENCE = /^\s*```[ \t]*(?:plantuml|puml|uml)\b[^\n]*\n([\s\S]*?)(?:```\s*)?$/i;
  function umlSource(md) {
    const m = FENCE.exec(String(md || ""));
    return m ? m[1] : null;
  }
  var unquote = (s) => String(s || "").trim().replace(/^"([\s\S]*)"$/, "$1").trim();
  var clean = (s) => String(s || "").replace(/\\n/g, " ").replace(/<\/?[bui]>/gi, "").replace(/\s+/g, " ").trim();
  var same = (s) => clean(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  var NAME2 = String.raw`"[^"]+"|\([^()]+\)|:[^:]+:|\[\*\]|\[[^\]]+\]|[\p{L}\p{N}_.$@]+(?:['’-][\p{L}\p{N}_]+)*(?:<[^<>]*>)?`;
  var ARROW = String.raw`(?:<\||[<*o+#x^}])?[-.=]+(?:\[[^\]]*\])?(?:left|right|up|down|le|ri|do|[lrud])?[-.=]*(?:\|>|[>*o+#x^{])?`;
  var LINK = new RegExp(`^(${NAME2})\\s*("[^"]*")?\\s*(${ARROW})\\s*("[^"]*")?\\s*(${NAME2})\\s*(<<[^>]+>>)?\\s*(?::\\s*(.*))?$`, "u");
  var PAIR2 = String.raw`\(\s*([\p{L}\p{N}_."]+)\s*,\s*([\p{L}\p{N}_."]+)\s*\)`;
  var ASSOC_CLASS = [new RegExp(`^${PAIR2}\\s*[.-]+>?\\s*(${NAME2})`, "u"), new RegExp(`^(${NAME2})\\s*<?[.-]+\\s*${PAIR2}`, "u")];
  var QUALIFIED = [new RegExp(`^(${NAME2})\\s*\\[([^\\][*]+)\\]\\s*(?=["\\-.<o*+#x^}=])`, "u"), new RegExp(`\\[([^\\][*]+)\\]\\s*(${NAME2})(?=\\s*(?::|$))`, "u")];
  function qualified(line) {
    if (!line.includes("[") || LINK.test(line)) return { line, from: "", to: "" };
    const a = QUALIFIED[0].exec(line);
    const rest = a ? `${a[1]} ${line.slice(a[0].length)}` : line;
    const colon = rest.search(/\s:\s/), head = colon < 0 ? rest : rest.slice(0, colon), b = LINK.test(rest) ? null : QUALIFIED[1].exec(head);
    const out = b ? `${head.slice(0, b.index)} ${b[2]}${colon < 0 ? "" : rest.slice(colon)}` : rest;
    return LINK.test(out) ? { line: out, from: a ? clean(a[2]) : "", to: b ? clean(b[1]) : "" } : { line, from: "", to: "" };
  }
  var endsOf = (a, b, type) => {
    if (type !== "class" && type !== "object") return { multFrom: unquote(a), multTo: unquote(b) };
    const [multFrom, roleFrom] = endOf(a), [multTo, roleTo] = endOf(b);
    return { multFrom, multTo, roleFrom, roleTo };
  };
  function endOf(s) {
    const t = clean(unquote(s));
    const m = /^((?:\d+|\*|[nm])(?:\s*\.\.\s*(?:\d+|\*|[nm]))?(?:\s*,\s*\d+(?:\.\.(?:\d+|\*))?)*)(?:\s+(.+))?$/i.exec(t);
    if (m) return [m[1].replace(/\s+/g, ""), m[2] || ""];
    const r = /^(.+?)\s+((?:\d+|\*)(?:\.\.(?:\d+|\*))?)$/.exec(t);
    return r ? [r[2], r[1]] : new RegExp("^[+\\-#~]?\\s*\\p{L}", "u").test(t) ? ["", t] : [t, ""];
  }
  function sourceLines(source) {
    return String(source || "").replace(/\r\n?/g, "\n").replace(/\/'[\s\S]*?'\//g, "").replace(/^[ \t]*skinparam\b[^\n]*\{[^}]*\}/gim, "").replace(/^[ \t]*legend\b[\s\S]*?^[ \t]*end ?legend/gim, "").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("'") && !/^@(?:start|end)uml/i.test(l) && !/^(?:skinparam|hide|show|scale|left to right|top to bottom|!|autonumber|center|header|footer|legend|endlegend|allowmixing|allow_mixing|set )/i.test(l));
  }
  var NUMBERED = /^\d+(?:\.\d+)*[a-z]?\s*(?:\*\s*)?(?:\[[^\]]*\]\s*)?:/i;
  function isCommunication(lines) {
    if (lines.some((l) => /^title\s.*\b(?:communication|collaboration)\b/i.test(l))) return lines.some((l) => LINK.test(l));
    if (lines.some((l) => /^(?:(?:abstract|class|interface|enum|state|usecase|activate|deactivate|alt|opt|loop)\b|start$|:|\||\[\*\]|\()/i.test(l))) return false;
    const links = lines.map((l) => LINK.exec(l)).filter(Boolean);
    return links.some((m) => /^[-.]+$/.test(m[3])) && links.every((m) => !m[7] || NUMBERED.test(m[7].replace(/^[<>]\s+/, "")));
  }
  function kindOf(lines) {
    const has2 = (re) => lines.some((l) => re.test(l));
    if (isCommunication(lines)) return "object";
    if (has2(/^(?:start|stop)$/i) || has2(/^:.*;$/) || has2(/^\|[^|]+\|$/)) return "activity";
    if (has2(/^(?:abstract\s+class|abstract|class|interface|enum)\s+\S/i)) return "class";
    if (has2(/\[\*\]/) || has2(/^state\s+\S/i)) return "state";
    if (has2(/^object\s+\S/i)) return "object";
    if (has2(/^usecase\s+\S/i) || has2(/^\(.+\)/) || has2(/(?:--|\.\.|->|\.>)\s*\(.+\)/)) return "usecase";
    if (has2(/^(?:participant|boundary|control|entity|collections|activate|alt|loop|opt)\b/i)) return "sequence";
    if (has2(/^(?:rectangle|node|component|database|package|cloud|storage|artifact)\b/i)) return "object";
    if (has2(new RegExp(`^(?:${NAME2})\\s*<?-{1,2}>{0,2}\\s*(?:${NAME2})\\s*:`, "u"))) return "sequence";
    if (has2(LINK) || lines.some((l) => qualified(l).line !== l)) return "class";
    return "";
  }
  function parseUml(source) {
    let lines = sourceLines(source);
    const type = kindOf(lines);
    if (type === "object") lines = lines.map((l) => l.replace(/^participant\s+/i, "object "));
    if (!type) return null;
    let title = "";
    const rest = lines.filter((l) => {
      const m = /^title\s+(.+)$/i.exec(l);
      if (m) title = clean(m[1]);
      return !m;
    });
    const model = type === "sequence" ? parseSequence(rest) : type === "activity" ? parseActivity(rest) : parseGraph(rest, type);
    if (!model) return null;
    const automaton = type === "state" && asAutomaton(model, title);
    return { type, title, ...automaton || model };
  }
  var ACCEPTING = /^(?:final(?:e|s)?|accept(?:ing|ant|ation)?|terminal)$/i;
  var STARTING = /^(?:initiale?|start)$/i;
  function asAutomaton(model, title) {
    const { nodes, edges, groups, notes, skipped } = model;
    if (groups.length || nodes.some((n) => n.kind === "choice" || n.kind === "bar")) return null;
    if (!nodes.some((n) => ACCEPTING.test(n.stereo)) && !/\b(?:automat(?:e|on)s?|AF[NDG]|[ND]FA)\b/i.test(title)) return null;
    const states = nodes.filter((n) => n.label);
    if (!states.length) return null;
    const starts = new Set(edges.filter((e) => !(nodes.find((n) => n.id === e.from) || {}).label).map((e) => e.to));
    const rank = (n) => starts.has(n.id) || n.kind === "initial" || STARTING.test(n.stereo) ? 0 : /[\p{L}\p{N}]/u.test(n.label) ? 1 : 2;
    states.sort((a, b) => rank(a) - rank(b) || a.label.localeCompare(b.label, "fr", { numeric: true }));
    const ids = new Map(states.map((n, k) => [n.id, `${k}`]));
    const out = states.map((n) => ({
      ...n,
      id: ids.get(n.id),
      kind: "state",
      stereo: "",
      initial: n.kind === "initial" || STARTING.test(n.stereo),
      accepting: n.kind === "final" || ACCEPTING.test(n.stereo)
    }));
    const links = [];
    for (const e of edges) {
      const from = ids.get(e.from), to = ids.get(e.to);
      if (from === void 0 && to !== void 0) {
        out[Number(to)].initial = true;
        continue;
      }
      if (to === void 0 && from !== void 0) {
        out[Number(from)].accepting = true;
        continue;
      }
      if (from === void 0) continue;
      const known = links.find((x) => x.from === from && x.to === to);
      const symbols3 = e.label.split(/\s*,\s*/).filter(Boolean);
      if (!symbols3.length && e.label.trim()) symbols3.push(e.label.trim());
      if (!known) links.push({ ...e, from, to, symbols: symbols3 });
      else known.symbols.push(...symbols3.filter((s) => !known.symbols.includes(s)));
    }
    return { automaton: true, nodes: out, edges: links.map(({ symbols: symbols3, ...e }) => ({ ...e, label: symbols3.join(", ") })), groups, notes: notes.map((n) => ({ ...n, on: ids.get(n.on) || "" })), skipped };
  }
  function member(line) {
    let s = line.replace(/;$/, "").trim();
    const isStatic = /\{(?:static|classifier)\}/i.test(s);
    const isAbstract = /\{abstract\}/i.test(s);
    s = s.replace(/\{(?:static|classifier|abstract|field|method)\}/gi, "").trim();
    const v = /^([-+#~])\s*/.exec(s);
    const text = clean(v ? s.slice(v[0].length) : s);
    return { visibility: v ? v[1] : "", text, isStatic, isAbstract, method: /\(/.test(text) };
  }
  function parseGraph(lines, type) {
    const nodes = [], edges = [], groups = [], notes = [], skipped = [];
    const byKey = /* @__PURE__ */ new Map();
    const open = [];
    const group = () => {
      for (let k = open.length - 1; k >= 0; k--) if (open[k].group !== void 0) return open[k].group;
      return -1;
    };
    const add = (name, { id = "", kind, stereo = "", inner = false } = {}) => {
      const label = clean(unquote(name)), key2 = same(id || label);
      const short = type === "class" ? key2.replace(/\s*<.*>$/, "") || key2 : key2, other = byKey.get(short);
      const known = byKey.get(key2) || (other && same(other.label) === short ? other : void 0);
      if (known) {
        if (short !== key2 && !known.label.includes("<") && !id) {
          known.label = label;
          byKey.set(key2, known);
        }
        if (inner && known.implied && known.group < 0) known.group = group();
        if (kind && known.implied) {
          known.kind = kind;
          known.implied = false;
          known.group = group();
        }
        if (stereo) known.stereo = stereo;
        return known;
      }
      const node = { id: `${nodes.length}`, label, kind: kind || type, stereo, group: group(), fields: [], methods: [], implied: !kind };
      nodes.push(node);
      byKey.set(key2, node);
      if (!byKey.has(short)) byKey.set(short, node);
      if (!byKey.has(same(label))) byKey.set(same(label), node);
      return node;
    };
    const end = (raw, side) => {
      const s = raw.trim();
      if (s === "[*]") {
        const g = group();
        const key2 = `[*]${side}${g}`;
        if (byKey.has(key2)) return byKey.get(key2);
        const node = { id: `${nodes.length}`, label: "", kind: side === "from" ? "initial" : "final", stereo: "", group: g, fields: [], methods: [] };
        nodes.push(node);
        byKey.set(key2, node);
        return node;
      }
      if (/^\(.*\)$/.test(s)) return add(s.slice(1, -1), { kind: "usecase" });
      if (/^:.*:$/.test(s)) return add(s.slice(1, -1), { kind: "actor" });
      if (/^\[.*\]$/.test(s)) return add(s.slice(1, -1), { kind: "box" });
      return add(s, { inner: type === "state" && side === "from" });
    };
    const groupAsNode = (raw) => groups.findIndex((g) => g.key === same(unquote(raw)));
    let note = null;
    for (const line of lines) {
      if (note) {
        if (/^end ?note$/i.test(line)) {
          note.text = clean(note.text);
          note = null;
        } else note.text += ` ${line}`;
        continue;
      }
      const top = open[open.length - 1];
      if (line === "}" || /^}\s*$/.test(line)) {
        open.pop();
        continue;
      }
      if (top && top.node) {
        if (/^(?:--|\.\.|==|__)/.test(line)) continue;
        const m2 = member(line);
        if (m2.text) (m2.method ? top.node.methods : top.node.fields).push(m2);
        continue;
      }
      let m = /^note\s+(?:(?:left|right|top|bottom|over)(?:\s+of)?\s+([^:]+?)|(?:on|"[^"]*")[^:]*?|as\s+\S+)\s*(?::\s*(.*))?$/i.exec(line);
      if (m || /^note\b/i.test(line)) {
        const quoted2 = /^note\s+"([^"]*)"/i.exec(line);
        const one = { text: clean(quoted2 ? quoted2[1] : m && m[2] || ""), on: m && m[1] ? same(unquote(m[1])) : "" };
        notes.push(one);
        if (!one.text) note = one;
        continue;
      }
      m = /^(abstract\s+class|abstract|class|interface|enum|object|state|usecase|actor|rectangle|package|namespace|node|component|database|cloud|storage|frame|folder|artifact|boundary|control|entity)\s+(.+)$/i.exec(line);
      if (m) {
        let kind = m[1].toLowerCase().replace(/\s+/g, " ");
        let rest = m[2].trim();
        const opens = /\{\s*$/.test(rest);
        const inline = /\{(.*)\}\s*$/.exec(rest);
        rest = rest.replace(/\{[^{}]*\}?\s*$/, "").trim();
        const stereo = [...rest.matchAll(/<<\s*([^>]+?)\s*>>/g)].map((x) => x[1]).join(", ");
        rest = rest.replace(/<<[^>]+>>/g, "").replace(/#\w+/g, "").trim();
        const parents = [];
        rest = rest.replace(/\s+(extends|implements)\s+([\p{L}\p{N}_,\s]+?)(?=\s+(?:extends|implements)\s|$)/giu, (_, how, who) => {
          for (const p of who.split(",")) if (p.trim()) parents.push([how.toLowerCase(), p.trim()]);
          return "";
        }).trim();
        let extra = "";
        rest = rest.replace(new RegExp(`^(${NAME2}(?:\\s+as\\s+\\S+)?)\\s*:\\s*(.+)$`, "u"), (_, a, b) => {
          extra = b;
          return a;
        });
        const as = /^(.+?)\s+as\s+(.+)$/i.exec(rest);
        let name = as ? as[1] : rest, id = as ? as[2] : "";
        if (as && /^["(:]/.test(as[2]) && !/^["(:]/.test(as[1])) {
          name = as[2];
          id = as[1];
        }
        name = name.trim().replace(/^\(([\s\S]*)\)$/, "$1").replace(/^:([\s\S]*):$/, "$1");
        id = unquote(id).replace(/^\((.*)\)$/, "$1");
        const frame = /^(?:rectangle|package|namespace|node|component|cloud|storage|frame|folder)$/.test(kind);
        if (opens && (frame || kind === "state")) {
          const label = clean(unquote(name));
          groups.push({ label, key: same(id || label), kind: kind === "state" ? "state" : frame ? kind : "frame", parent: group() });
          open.push({ group: groups.length - 1 });
          continue;
        }
        let isAbstract = false;
        if (kind.startsWith("abstract")) {
          kind = "class";
          isAbstract = true;
        }
        if (frame || ["artifact", "boundary", "control", "entity"].includes(kind)) kind = "box";
        if (kind === "state" && /^(?:choice|fork|join|start|end)$/i.test(stereo)) {
          kind = { choice: "choice", fork: "bar", join: "bar", start: "initial", end: "final" }[stereo.toLowerCase()];
        }
        const node = add(name, { id, kind, stereo: /^(?:choice|fork|join|start|end)$/i.test(stereo) ? "" : stereo });
        if (isAbstract) node.isAbstract = true;
        if (extra) {
          const one = member(extra);
          (one.method && type !== "state" ? node.methods : node.fields).push(one);
        }
        if (inline) {
          for (const part of inline[1].split(/[;\n]/)) if (part.trim()) {
            const one = member(part);
            (one.method ? node.methods : node.fields).push(one);
          }
        }
        if (opens && !inline) open.push({ node });
        for (const [how, who] of parents) {
          edges.push({ from: node.id, to: add(who).id, kind: how === "extends" && node.kind !== "interface" ? "inherit" : how === "extends" ? "inherit" : "realize", label: "", multFrom: "", multTo: "", dashed: how !== "extends" });
        }
        continue;
      }
      let pair2 = null;
      m = ASSOC_CLASS[0].exec(line);
      if (m) pair2 = [m[1], m[2], m[3]];
      else if (m = ASSOC_CLASS[1].exec(line)) pair2 = [m[2], m[3], m[1]];
      if (pair2 && (type === "class" || type === "object")) {
        edges.push({ kind: "assocclass", pair: [end(pair2[0]).id, end(pair2[1]).id], from: "", to: end(pair2[2]).id, label: "", multFrom: "", multTo: "", dashed: true });
        continue;
      }
      const q = type === "class" || type === "object" ? qualified(line) : { line, from: "", to: "" };
      m = LINK.exec(q.line);
      if (m) {
        const gFrom = groupAsNode(m[1]), gTo = groupAsNode(m[5]);
        const from = gFrom >= 0 ? null : end(m[1], "from");
        const to = gTo >= 0 ? null : end(m[5], "to");
        const ends = [from ? from.id : `g${gFrom}`, to ? to.id : `g${gTo}`];
        const e = link({ from: ends[0], to: ends[1], arrow: m[3], ...endsOf(m[2], m[4], type), qualFrom: q.from, qualTo: q.to, label: `${m[6] || ""} ${m[7] || ""}`.trim() }, type);
        if (type === "object" && m[7]) e.messages = messagesOf(m[7], ends, [e.from, e.to]);
        edges.push(e);
        continue;
      }
      m = /^\(([^()]+)\)(?:\s+as\s+\(?([^()]+?)\)?)?$/.exec(line);
      if (m) {
        add(m[1], { id: m[2] || "", kind: "usecase" });
        continue;
      }
      m = /^:([^:]+):(?:\s+as\s+(\S+))?$/.exec(line);
      if (m) {
        add(m[1], { id: m[2] || "", kind: "actor" });
        continue;
      }
      m = new RegExp(`^(${NAME2})\\s*:\\s*(.+)$`, "u").exec(line);
      if (m && (type === "class" || type === "state" || type === "object")) {
        const node = end(m[1], "from");
        const one = member(m[2]);
        (one.method && type === "class" ? node.methods : node.fields).push(one);
        continue;
      }
      skipped.push(line);
    }
    for (const n of nodes) {
      if (!n.implied) continue;
      n.kind = type === "usecase" ? n.group >= 0 ? "usecase" : "actor" : type;
    }
    const ids = /* @__PURE__ */ new Map(), kept = [];
    for (const n of nodes) {
      const g = n.kind === "actor" ? -1 : groups.findIndex((x) => byKey.get(x.key) === n);
      if (g >= 0) {
        ids.set(n.id, `g${g}`);
        groups[g].fields = n.fields;
        continue;
      }
      ids.set(n.id, `${kept.length}`);
      kept.push(n);
    }
    const linked = notes.map((n) => ({ text: n.text, on: n.on && byKey.get(n.on) ? ids.get(byKey.get(n.on).id) : "" })).filter((n) => n.text);
    for (const n of kept) n.id = ids.get(n.id);
    const moved = (id) => ids.get(id) || id;
    for (const e of edges) {
      e.from = moved(e.from);
      e.to = moved(e.to);
      if (e.pair) e.pair = e.pair.map(moved);
      for (const x of e.messages || []) {
        x.from = moved(x.from);
        x.to = moved(x.to);
      }
    }
    if (!kept.length) return null;
    const messages = type === "object" && asCommunication(kept, edges);
    return { nodes: kept, edges: messages || edges, groups, notes: linked, skipped, ...messages && { communication: true } };
  }
  function messagesOf(label, [left, right], [from, to]) {
    const out = [];
    for (const line of label.split(/\\n/)) {
      const mark2 = /^\s*([<>])\s|\s([<>])\s*$/.exec(line);
      const text = clean(line.replace(/^\s*[<>]\s+|\s+[<>]\s*$/g, ""));
      if (!NUMBERED.test(text)) {
        if (!out.length) return null;
        if (text) out[out.length - 1].text += ` ${text}`;
        continue;
      }
      const way = mark2 && (mark2[1] || mark2[2]);
      out.push({ text, from: way === "<" ? right : way ? left : from, to: way === "<" ? left : way ? right : to });
    }
    return out.length ? out : null;
  }
  function asCommunication(nodes, edges) {
    const speaks = (id) => {
      const n = nodes[Number(id)];
      return !!n && (n.kind === "object" || n.kind === "actor" || n.label.includes(":"));
    };
    const sent = edges.filter((e) => e.messages), plain = edges.filter((e) => !e.messages && e.label);
    if (!sent.length || plain.length > sent.length || !sent.every((e) => speaks(e.from) && speaks(e.to))) return null;
    const out = [];
    for (const e of edges) {
      const known = e.messages && out.find((x) => x.messages && (x.from === e.from && x.to === e.to || x.from === e.to && x.to === e.from));
      if (known) known.messages.push(...e.messages);
      else out.push(e.messages ? { ...e, kind: "assoc", dashed: false, label: "" } : e);
    }
    return out;
  }
  function link({ from, to, arrow, multFrom, multTo, roleFrom = "", roleTo = "", qualFrom = "", qualTo = "", label }, type) {
    const left = /^(<\||[<*o+#x^}])/.exec(arrow)?.[1] || "";
    const right = /(\|>|[>*o+#x^{])$/.exec(arrow)?.[1] || "";
    const dashed = /\./.test(arrow);
    let text = clean(label).replace(/^[<>]\s+|\s+[<>]$/g, "");
    const stereo = /<<\s*(include|extends?|includes?|uses?)\s*>>/i.exec(text) || /^\s*(include|extend)s?\b/i.exec(text);
    const e = { from, to, multFrom, multTo, label: text, dashed, kind: "assoc", ...roleFrom && { roleFrom }, ...roleTo && { roleTo }, ...qualFrom && { qualFrom }, ...qualTo && { qualTo } };
    const swap = () => {
      for (const [x, y] of [["from", "to"], ["multFrom", "multTo"], ["roleFrom", "roleTo"], ["qualFrom", "qualTo"]]) {
        const a = e[x], b = e[y];
        if (a === void 0) delete e[y];
        else e[y] = a;
        if (b === void 0) delete e[x];
        else e[x] = b;
      }
    };
    if (type === "usecase" && stereo && !/\|/.test(left + right)) {
      e.kind = /^ext/i.test(stereo[1]) ? "extend" : "include";
      e.label = text.replace(/<<[^>]*>>/g, "").replace(/^\s*(?:include|extend)s?\b/i, "").replace(/^[\s:,]+/, "").trim();
      e.dashed = true;
      if (left === "<" && right !== ">") swap();
      return e;
    }
    if (/^(?:<\||\^)$/.test(left) || /^(?:\|>|\^)$/.test(right)) {
      e.kind = dashed ? "realize" : "inherit";
      if (/^(?:<\||\^)$/.test(left)) swap();
      return e;
    }
    if (type === "state") {
      e.kind = "transition";
      e.dashed = false;
      if (left === "<" && right !== ">") swap();
      return e;
    }
    if (left === "*" || right === "*" || left === "o" || right === "o") {
      e.kind = left === "*" || right === "*" ? "compose" : "aggregate";
      if (right === "*" || right === "o") swap();
      e.dashed = false;
      return e;
    }
    if (left === "<" && right !== ">") swap();
    const arrowed = left === "<" || right === ">";
    if (arrowed) e.kind = dashed ? "depend" : "directed";
    if (type === "usecase" && e.kind === "directed") e.kind = "assoc";
    return e;
  }
  var LINES = ["assoc", "directed", "aggregate", "compose"];
  function associationLinks(edges) {
    const out = /* @__PURE__ */ new Map(), taken = /* @__PURE__ */ new Set();
    edges.forEach((e, k) => {
      if (e.kind !== "assocclass") return;
      const [a, b] = e.pair;
      const links = edges.map((x, n) => ({ x, n })).filter(({ x }) => LINES.includes(x.kind) && x.from !== x.to && (x.from === a && x.to === b || x.from === b && x.to === a)).map(({ n }) => n);
      const open = links.filter((n) => !taken.has(n)), before = open.filter((n) => n < k);
      const on = before.length ? before[before.length - 1] : open.length ? open[0] : -1;
      if (on >= 0) taken.add(on);
      out.set(k, { on, links });
    });
    return out;
  }
  function parseSequence(lines) {
    const heads = [], events = [], skipped = [];
    const byKey = /* @__PURE__ */ new Map();
    const add = (name, id = "", kind = "object") => {
      const label = clean(unquote(name));
      const key2 = same(unquote(id) || label);
      if (byKey.has(key2)) return byKey.get(key2);
      const k = heads.length;
      heads.push({ label, kind, created: -1 });
      byKey.set(key2, k);
      if (!byKey.has(same(label))) byKey.set(same(label), k);
      return k;
    };
    const who = String.raw`"[^"]+"|:?[\p{L}\p{N}_.$@]+(?:\s*:\s*[\p{L}\p{N}_]+(?=\s*[<-]))?`;
    const message = new RegExp(`^(${who}|\\[)\\s*(<{0,2}[-]{1,2}(?:\\[[^\\]]*\\])?>{0,2}[ox\\\\/]?)\\s*(${who}|\\])\\s*((?:(?:\\+\\+|--|\\*\\*|!!)\\s*)*)(?:#\\w+\\s*)?(?::\\s*(.*))?$`, "u");
    let depth = 0, last = null, note = null;
    let creating = -1;
    for (const line of lines) {
      if (note) {
        if (/^end ?note$/i.test(line)) {
          note.text = clean(note.text);
          note = null;
        } else note.text += ` ${line}`;
        continue;
      }
      let m = /^(?:create\s+)?(participant|actor|boundary|control|entity|database|collections|queue)\s+(.+)$/i.exec(line);
      if (m) {
        const stereo = /<<\s*([^<>]+?)\s*>>/.exec(m[2]);
        const rest = m[2].replace(/<<[^>]*>>|#\w+|order\s+\d+/gi, "").trim();
        const as = /^(.+?)\s+as\s+(.+)$/i.exec(rest);
        const flip = as && /^"/.test(as[2]) && !/^"/.test(as[1]);
        const k = add(as ? flip ? as[2] : as[1] : rest, as ? flip ? as[1] : as[2] : "", m[1].toLowerCase() === "participant" ? "object" : m[1].toLowerCase());
        if (stereo) heads[k].stereo = clean(stereo[1]);
        if (/^create/i.test(line)) creating = k;
        continue;
      }
      if (m = /^create\s+(.+)$/i.exec(line)) {
        creating = add(m[1]);
        continue;
      }
      if (m = /^(activate|deactivate|destroy)\s+(.+?)(?:\s+#\w+)?$/i.exec(line)) {
        events.push({ t: m[1].toLowerCase(), at: add(m[2]) });
        continue;
      }
      if (m = /^(alt|opt|loop|par|break|critical|group|neg|strict|seq)\b\s*(.*)$/i.exec(line)) {
        depth++;
        events.push({ t: "open", op: m[1].toLowerCase(), guard: guardOf(m[2]) });
        continue;
      }
      if (m = /^(?:else|also|and)\b\s*(.*)$/i.exec(line)) {
        if (depth) events.push({ t: "else", guard: guardOf(m[1]) });
        continue;
      }
      if (/^end$/i.test(line)) {
        if (depth) {
          depth--;
          events.push({ t: "close" });
        }
        continue;
      }
      if (m = /^ref\s+over\s+([^:]+?)(?:\s*:\s*(.*))?$/i.exec(line)) {
        events.push({ t: "ref", over: m[1].split(",").map((x) => add(x)), text: clean(m[2]) });
        continue;
      }
      if (m = /^note\b/i.exec(line)) {
        const text2 = /:\s*(.+)$/.exec(line);
        const over = /(?:of|over)\s+([^:]+?)(?:\s*:|$)/i.exec(line);
        const one = { t: "note", at: over ? add(over[1].split(",")[0]) : last ? last.to : 0, text: text2 ? clean(text2[1]) : "" };
        events.push(one);
        if (!text2) note = one;
        continue;
      }
      if ((m = /^return\b\s*(.*)$/i.exec(line)) && last) {
        last = { t: "message", from: last.to, to: last.from, kind: "reply", text: clean(m[1]) };
        events.push(last);
        continue;
      }
      if (/^(?:==|\.\.\.|\|\|)/.test(line)) continue;
      m = message.exec(line);
      if (!m) {
        skipped.push(line);
        continue;
      }
      let [, a, arrow, b] = m;
      const suffix = m[4].match(/\+\+|--|\*\*|!!/g) || [];
      if (/^</.test(arrow)) {
        [a, b] = [b, a];
      }
      const from = a === "[" || a === "]" ? -1 : add(a), to = b === "[" || b === "]" ? -1 : add(b);
      if (to < 0) {
        skipped.push(line);
        continue;
      }
      let text = unquote(clean(m[5])).replace(/<<\s*([^<>]+?)\s*>>/g, "«$1»");
      const create = creating === to && to >= 0 ? true : suffix.includes("**") || /«\s*create\s*»/i.test(text);
      if (create && to >= 0) heads[to].created = events.length;
      creating = -1;
      last = { t: "message", from: from < 0 ? to : from, to: to < 0 ? from : to, found: from < 0, kind: create ? "create" : /--/.test(arrow) ? "reply" : />>|<</.test(arrow) ? "async" : "sync", text };
      if (suffix.includes("++")) last.activates = true;
      events.push(last);
      if (last.activates) events.push({ t: "activate", at: last.to });
      if (suffix.includes("--")) events.push({ t: "deactivate", at: last.from });
      if (suffix.includes("!!")) events.push({ t: "destroy", at: last.to });
    }
    while (depth-- > 0) events.push({ t: "close" });
    if (!heads.length || !events.some((e) => e.t === "message" || e.t === "ref")) return null;
    let n = 0;
    for (const e of events) if (e.t === "message") e.n = ++n;
    return { heads, events, skipped };
  }
  var guardOf = (s) => {
    const t = clean(s).replace(/^\[([\s\S]*)\]$/, "$1").trim();
    return t ? `[${t}]` : "";
  };
  function parseActivity(lines) {
    const lanes = [], shapes = [], skipped = [];
    let lane = "";
    const partitions = [];
    const setLane = (name) => {
      lane = clean(name.replace(/^#\w+\|/, ""));
      if (!lanes.includes(lane)) lanes.push(lane);
    };
    const shape = (kind, text = "") => {
      const s = { k: shapes.length, kind, text: clean(text), lane };
      shapes.push(s);
      return s;
    };
    const joined = [];
    for (const l of lines) {
      const prev = joined[joined.length - 1];
      if (prev && /^:/.test(prev) && !/[;|<>/\]}]$/.test(prev)) joined[joined.length - 1] = `${prev} ${l}`;
      else joined.push(l);
    }
    const root = [];
    const stack = [{ list: root }];
    const top = () => stack[stack.length - 1];
    const push = (b) => top().list.push(b);
    let label = "";
    const labelled3 = (b) => {
      if (label) {
        b.label = label;
        label = "";
      }
      return b;
    };
    const par = (s) => clean(s || "").replace(/^\(([\s\S]*)\)$/, "$1").trim().replace(/^\[([^\][]*)\]$/, "$1").trim();
    for (const line of joined) {
      let m;
      if (m = /^\|(?:#\w+\|)?([^|]+)\|$/.exec(line)) {
        setLane(m[1]);
        continue;
      }
      if (m = /^(?:partition|group)\s+(.+?)\s*\{$/i.exec(line)) {
        partitions.push(lane);
        setLane(unquote(m[1]));
        continue;
      }
      if (line === "}" && partitions.length) {
        const back = partitions.pop();
        if (back) lane = back;
        continue;
      }
      if (/^start$/i.test(line)) {
        push(labelled3({ t: "start", s: shape("start") }));
        continue;
      }
      if (m = /^(stop|end|kill|detach)$/i.exec(line)) {
        push(labelled3({ t: "stop", s: shape(/^(?:kill|detach)$/i.test(m[1]) ? "flowend" : "stop") }));
        continue;
      }
      if ((m = /^:([\s\S]*?)[;|<>/\]}]?$/.exec(line)) && line.startsWith(":")) {
        push(labelled3({ t: "action", s: shape("action", m[1]) }));
        continue;
      }
      if (m = /^->\s*(.*?);?$/.exec(line)) {
        label = clean(m[1]);
        continue;
      }
      if (m = /^if\s*\((.*?)\)\s*(?:then|is|equals)?\s*(\(.*\))?\s*(?:then)?$/i.exec(line)) {
        const b = labelled3({ t: "if", s: shape("decision", m[1]), branches: [{ guard: par(m[2]), list: [] }] });
        push(b);
        stack.push({ block: b, list: b.branches[0].list, lane });
        continue;
      }
      if ((m = /^(?:\(.*?\)\s*)?else\s*if\s*\((.*?)\)\s*(?:then)?\s*(\(.*\))?$/i.exec(line)) && top().block?.t === "if") {
        const outer = stack.pop();
        const branch = { guard: "", list: [] };
        outer.block.branches.push(branch);
        lane = outer.lane;
        const b = { t: "if", s: shape("decision", m[1]), branches: [{ guard: par(m[2]), list: [] }] };
        branch.list.push(b);
        stack.push({ block: b, list: b.branches[0].list, lane, chained: outer });
        continue;
      }
      if ((m = /^else\s*(\(.*\))?$/i.exec(line)) && top().block?.t === "if") {
        const branch = { guard: par(m[1]), list: [] };
        top().block.branches.push(branch);
        top().list = branch.list;
        continue;
      }
      if (/^endif$/i.test(line)) {
        let ended = top();
        while (ended && ended.block?.t === "if") {
          stack.pop();
          if (ended.block.branches.length === 1) ended.block.branches.push({ guard: "", list: [] });
          ended.block.merge = null;
          ended = ended.chained ? ended.chained : null;
          if (ended) stack.push(ended);
        }
        continue;
      }
      if (m = /^switch\s*\((.*?)\)$/i.exec(line)) {
        const b = labelled3({ t: "if", s: shape("decision", m[1]), branches: [] });
        push(b);
        stack.push({ block: b, list: [], lane });
        continue;
      }
      if ((m = /^case\s*(\(.*\))?$/i.exec(line)) && top().block) {
        const branch = { guard: par(m[1]), list: [] };
        top().block.branches.push(branch);
        top().list = branch.list;
        continue;
      }
      if (/^endswitch$/i.test(line)) {
        stack.pop();
        continue;
      }
      if (m = /^while\s*\((.*?)\)\s*(?:is|equals)?\s*(\(.*\))?$/i.exec(line)) {
        const b = labelled3({ t: "while", s: shape("decision", m[1]), guard: par(m[2]), out: "", list: [] });
        push(b);
        stack.push({ block: b, list: b.list });
        continue;
      }
      if (m = /^end\s*while\s*(\(.*\))?$/i.exec(line)) {
        if (top().block?.t === "while") {
          top().block.out = par(m[1]);
          stack.pop();
        } else skipped.push(line);
        continue;
      }
      if (/^repeat$/i.test(line) || (m = /^repeat\s*:(.*);$/i.exec(line))) {
        const b = labelled3({ t: "repeat", first: shape("merge"), list: [], s: null, guard: "", out: "" });
        push(b);
        stack.push({ block: b, list: b.list });
        if (m && m[1]) push({ t: "action", s: shape("action", m[1]) });
        continue;
      }
      if (m = /^repeat\s*while\s*\((.*?)\)\s*(?:is|equals)?\s*(\([^()]*\))?\s*(?:not\s*(\(.*\)))?$/i.exec(line)) {
        const b = top().block;
        if (b?.t === "repeat") {
          b.s = shape("decision", m[1]);
          b.guard = par(m[2]);
          b.out = par(m[3]);
          stack.pop();
        } else skipped.push(line);
        continue;
      }
      if (/^(?:fork|split)$/i.test(line)) {
        const b = labelled3({ t: "fork", s: shape("fork"), branches: [{ list: [] }], join: null });
        push(b);
        stack.push({ block: b, list: b.branches[0].list });
        continue;
      }
      if (/^(?:fork|split)\s+again$/i.test(line) && top().block?.t === "fork") {
        const branch = { list: [] };
        top().block.branches.push(branch);
        top().list = branch.list;
        continue;
      }
      if (/^end\s*(?:fork|merge|split)\b/i.test(line) && top().block?.t === "fork") {
        top().block.join = shape("join");
        stack.pop();
        continue;
      }
      skipped.push(line);
    }
    if (!shapes.some((s) => s.kind === "action")) return null;
    for (const s of shapes) if (lanes.length && !s.lane) s.lane = lanes[0];
    const flow = flowOf(root, shapes);
    return { lanes, shapes, root, arrows: flow, skipped };
  }
  function flowOf(root, shapes) {
    const arrows = [];
    const connect = (exits, to, extra = "") => {
      for (const x of exits) arrows.push({ from: x.from, to, label: x.label || extra || "", ...x.branch && { branch: x.branch }, ...x.out && { out: x.out } });
    };
    const walk = (list3, exits) => {
      for (const b of list3) {
        if (b.t === "start" || b.t === "action") {
          connect(exits, b.s.k, b.label);
          exits = [{ from: b.s.k }];
        } else if (b.t === "stop") {
          connect(exits, b.s.k, b.label);
          exits = [];
        } else if (b.t === "if") {
          connect(exits, b.s.k, b.label);
          let outs = [];
          for (const br of b.branches) outs = outs.concat(walk(br.list, [{ from: b.s.k, label: br.guard ? `[${br.guard}]` : "", branch: br }]));
          if (outs.length > 1) {
            b.merge = { k: shapes.length, kind: "merge", text: "", lane: b.s.lane };
            shapes.push(b.merge);
            connect(outs, b.merge.k);
            exits = [{ from: b.merge.k }];
          } else exits = outs;
        } else if (b.t === "while") {
          connect(exits, b.s.k, b.label);
          const outs = walk(b.list, [{ from: b.s.k, label: b.guard ? `[${b.guard}]` : "" }]);
          const first = arrows.length;
          connect(outs, b.s.k);
          for (const a of arrows.slice(first)) a.back = b;
          exits = [{ from: b.s.k, label: b.out ? `[${b.out}]` : "", out: b }];
        } else if (b.t === "repeat") {
          connect(exits, b.first.k, b.label);
          const outs = walk(b.list, [{ from: b.first.k }]);
          if (b.s) {
            connect(outs, b.s.k);
            arrows.push({ from: b.s.k, to: b.first.k, label: b.guard ? `[${b.guard}]` : "", back: b });
            exits = [{ from: b.s.k, label: b.out ? `[${b.out}]` : "" }];
          } else exits = outs;
        } else if (b.t === "fork") {
          connect(exits, b.s.k, b.label);
          let outs = [];
          for (const br of b.branches) outs = outs.concat(walk(br.list, [{ from: b.s.k }]));
          if (b.join) {
            connect(outs, b.join.k);
            exits = outs.length ? [{ from: b.join.k }] : [];
          } else exits = outs;
        }
      }
      return exits;
    };
    walk(root, []);
    return arrows;
  }
  var FR = {
    quote: (s) => `« ${s} »`,
    and: "et",
    none: "rien",
    automaton: "Automate",
    communication: "Diagramme de communication",
    kinds: { class: "Diagramme de classes", usecase: "Diagramme de cas d'utilisation", sequence: "Diagramme de séquence", state: "Diagramme d'états-transitions", activity: "Diagramme d'activité", object: "Diagramme d'objets" },
    oneWord: "en un seul mot",
    noAccent: "sans accent",
    allCaps: "en majuscules",
    allSmall: "en minuscules",
    cap: (x) => `avec ${x} en majuscule`,
    caps: (x) => `avec ${x} en majuscules`,
    only: (s) => s.replace("avec", "avec seulement"),
    small: "petit",
    big: "grand",
    openQuote: "ouvrez les guillemets",
    closeQuote: "fermez les guillemets",
    degree: "degré",
    nth: ["premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième"],
    square: "entre crochets",
    guillemets: "entre guillemets",
    dot: "point",
    dots: "point point",
    star: "étoile",
    signs: {
      "()": "parenthèses",
      "(": "parenthèse ouvrante",
      ")": "parenthèse fermante",
      "[": "crochet ouvrant",
      "]": "crochet fermant",
      "{": "accolade ouvrante",
      "}": "accolade fermante",
      "/": "slash",
      ":": "deux-points",
      ":=": "deux-points égal",
      "=": "égal",
      "==": "double égal",
      "!=": "point d'exclamation égal",
      "<": "inférieur à",
      ">": "supérieur à",
      "<=": "inférieur ou égal à",
      ">=": "supérieur ou égal à",
      "+": "plus",
      "-": "moins",
      "*": "étoile",
      "%": "pourcent",
      "..": "point point",
      "&&": "et commercial et commercial",
      "||": "barre barre",
      "_": "tiret bas",
      ",": "virgule"
    }
  };
  var EN = {
    quote: (s) => `“${s}”`,
    and: "and",
    none: "nothing",
    automaton: "Automaton",
    communication: "Communication diagram",
    kinds: { class: "Class diagram", usecase: "Use case diagram", sequence: "Sequence diagram", state: "State diagram", activity: "Activity diagram", object: "Object diagram" },
    oneWord: "one word",
    noAccent: "",
    allCaps: "all caps",
    allSmall: "in lower case",
    cap: (x) => `with a capital ${x}`,
    caps: (x) => `with capitals ${x}`,
    only: (s) => s.replace("with", "with only"),
    small: "small",
    big: "capital",
    openQuote: "open quote",
    closeQuote: "close quote",
    degree: "degree sign",
    nth: ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth"],
    square: "in square brackets",
    guillemets: "in guillemets",
    dot: "point",
    dots: "dot dot",
    star: "star",
    signs: {
      "()": "parentheses",
      "(": "open parenthesis",
      ")": "close parenthesis",
      "[": "open bracket",
      "]": "close bracket",
      "{": "open brace",
      "}": "close brace",
      "/": "slash",
      ":": "colon",
      ":=": "colon equals",
      "=": "equals",
      "==": "double equals",
      "!=": "exclamation mark equals",
      "<": "less than",
      ">": "greater than",
      "<=": "less than or equal to",
      ">=": "greater than or equal to",
      "+": "plus",
      "-": "minus",
      "*": "star",
      "%": "percent",
      "..": "dot dot",
      "&&": "and and",
      "||": "bar bar",
      "_": "underscore",
      ",": "comma"
    }
  };
  var wordsOf2 = (lang) => lang === "fr" ? FR : EN;
  var from_ = (s) => s.startsWith("le ") ? `du ${s.slice(3)}` : `de ${s}`;
  var inWords = (items, w) => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${w.and} ${items[items.length - 1]}`;
  var chunks = (list3, n) => {
    const out = [];
    for (let k = 0; k < list3.length; k += n) out.push(list3.slice(k, k + n));
    return out;
  };
  var JOINED = new RegExp("\\p{Ll}\\p{Lu}", "u");
  var piecesOf = (word) => word.split("_").flatMap((p) => p.replace(new RegExp("(\\p{Ll})(\\p{Lu})", "gu"), "$1 $2").replace(new RegExp("(\\p{Lu})(\\p{Lu}\\p{Ll})", "gu"), "$1 $2").replace(new RegExp("(\\p{L})(\\d)", "gu"), "$1 $2").replace(new RegExp("(\\d)(\\p{L})", "gu"), "$1 $2").split(" ")).filter(Boolean);
  var isCaps = (word) => new RegExp("\\p{Lu}[\\d_]*\\p{Lu}", "u").test(word) && word === word.toUpperCase();
  var ACCENTED2 = new Set("abonne abonnes abonnee acces role activite adherent adherents adhesion aeroport agregation annee annulee arret arreter arrivee beneficiaire bibliotheque caracteristique categorie cle cles completer controle controler cout creation creee creer creneau credite crediter debiter debut declarer declencher decrementer delai demarrer departement depense deposer depot desactiver deselectionner detail details deverrouille deverrouiller duree echeance echec ecole ecran ecrire ecriture editer editeur edition electrique element elements eleve eleves employe employes energie entete entree envoyee epreuve equipage equipages equipe equipes etage etape etapes etat etats etudiant etudiants evaluation evaluer evenement evenements expediee expedier fermee generateur generer genere hopital identite incrementer intitule libelle liberer livree materiel medecin medecins memoire methode metier modele modifiee negocier numero numeros operateur operation operations payee periode prefere prenom prenoms preparation preparer preparee presence presenter prevenir probleme propriete quantite reception recuperer reduction reference referentiel pret prets prete pretes refusee region reglement regler remuneration reparation reparer repertoire reponse repondre reseau reservation reservations reserver resultat resultats reussi salarie salaries scenario seance seances securite siege sieges selection selectionner serie societe specialite supprimee systeme telecharger telephone temperature terminee tete theme unite universite validee vehicule vehicules velo velos verification verifier videotheque".split(" "));
  var LABEL = /«\s*[^«»]*»|\d+(?:[.,:]\d+)*|[\p{L}_$][\p{L}\p{N}_$]*|\(\)|\.\.(?!\.)|:=|[=!<>]=|&&|\|\||[()[\]{}<>=/:+*%,]|\s+|[\s\S]/gu;
  function wording(lang, { spoken = false, dictation = false, voices = "answer" } = {}) {
    const w = wordsOf2(lang);
    const tick = (s) => `\`${String(s).replace(/`/g, "'")}\``;
    if (!spoken) {
      return {
        ...w,
        dictation: false,
        next: () => {
        },
        raw: w.quote,
        code: tick,
        mult: tick,
        values: tick,
        stereo: (s) => `«${s}»`,
        quote: (s) => new RegExp("[\\p{L}\\p{N}]\\(|_|\\p{Ll}\\p{Lu}", "u").test(s) && !/['’]/.test(s) ? tick(s) : w.quote(s),
        ref: (s, isCode) => isCode ? tick(s) : w.quote(s)
      };
    }
    const known = /* @__PURE__ */ new Set(), here = /* @__PURE__ */ new Set();
    const isSpecial = (word) => new RegExp("\\p{L}", "u").test(word) && (JOINED.test(word) || word.includes("_") || isCaps(word) || new RegExp("\\p{L}{2}\\d|\\d\\p{L}{2}", "u").test(word) || dictation && lang === "fr" && ACCENTED2.has(word.toLowerCase()));
    const isLetter3 = (word) => new RegExp("^\\p{L}\\d*$", "u").test(word);
    const spelled2 = (piece3, name) => new RegExp("^\\p{Ll}{2,4}$", "u").test(piece3) && ` ${name} `.includes(` ${piece3.toUpperCase().split("").join(" ")} `);
    const small2 = /* @__PURE__ */ new Map();
    const isSmall2 = (word) => {
      if (!dictation || !new RegExp("^\\p{Ll}{2,4}\\d*$", "u").test(word)) return false;
      if (!small2.has(word)) small2.set(word, /\d/.test(word) || spelled2(word, codeToSpeech(word, lang, { inline: true, voices }).trim()));
      return small2.get(word);
    };
    const hint = (word, name, write, inCaps) => {
      if (!dictation || here.has(word)) return "";
      const again = known.has(word);
      if (again && !write) return "";
      here.add(word);
      known.add(word);
      const pieces = piecesOf(word);
      const joined = !word.includes("_") && pieces.length > 1 && (JOINED.test(word) || name.split(" ").some((p) => new RegExp("\\p{L}{2}", "u").test(p))) && !isSmall2(word);
      if (again) return joined ? w.oneWord : "";
      const capitals = pieces.filter((p) => new RegExp("^\\p{Lu}", "u").test(p)).map((p) => p.length > 1 && isCaps(p) ? p.length <= 3 ? p.split("").join(" ") : p.toLowerCase() : p[0]);
      const inside2 = capitals.length > (new RegExp("^\\p{Lu}", "u").test(word) ? 1 : 0);
      const said2 = capitals.length && inWords(capitals, w), some = said2 && (said2.length === 1 ? w.cap(said2) : w.caps(said2));
      return [
        joined && w.oneWord,
        isSmall2(word) ? w.allSmall : isCaps(word) ? !inCaps && w.allCaps : inside2 && (pieces.some((p) => spelled2(p, name)) ? w.only(some) : some),
        lang === "fr" && pieces.some((p) => ACCENTED2.has(p.toLowerCase())) && w.noAccent
      ].filter(Boolean).join(", ");
    };
    const nameOf = (word, write, inCaps) => {
      if (isLetter3(word)) return `${write ? `${new RegExp("^\\p{Ll}", "u").test(word) ? w.small : w.big} ` : ""}${word[0].toUpperCase()}${word.length > 1 ? ` ${word.slice(1)}` : ""}`;
      let name = codeToSpeech(word, lang, { inline: true, voices }).trim();
      if (JOINED.test(word) && !name.includes(" ")) name = piecesOf(word).join(" ");
      const how = hint(word, name.replace(/[^\p{L}\p{N}\s]/gu, ""), write, inCaps);
      return how ? `${name}, ${how},` : name;
    };
    const tidy3 = (s) => s.replace(/\s+/g, " ").replace(/ ([,.])/g, "$1").replace(/,(?:\s*,)+/g, ",").trim();
    const text = (s, write) => {
      const calls = [];
      let prev = "", open = false;
      const quotes = dictation && (String(s).match(/"/g) || []).length % 2 === 0;
      const signAt = (all, k, way) => {
        const x = /^\s+$/.test(all[k + way] || "") ? all[k + 2 * way] : all[k + way];
        return x === void 0 ? 1 : /^(?:[()=<>:+*,]|[:=!<>]=|\(\))$/.test(x) ? 2 : 0;
      };
      const alone = (all, k) => {
        const a = signAt(all, k, -1), b = signAt(all, k, 1);
        return a && b && a + b > 2;
      };
      const out = (String(s).match(LABEL) || []).map((t, k, all) => {
        const before = prev;
        prev = t;
        if (t === '"' && quotes) {
          open = !open;
          return ` ${open ? w.openQuote : w.closeQuote} `;
        }
        if (t === "°" && open && /^n$/i.test(before)) return ` ${w.degree} `;
        if (/^«/.test(t)) {
          const x = t.slice(1, -1).trim();
          return dictation && x ? ` ${x} ${w.guillemets} ` : t;
        }
        if (/^\d/.test(t)) return /^\d+(?:\.\d+)+$/.test(t) ? t.split(".").join(` ${w.dot} `) : t;
        if (/^[\p{L}_$]/u.test(t)) return isSpecial(t) || dictation && write && isLetter3(t) && alone(all, k) ? nameOf(t, write) : t;
        if (t === "(") calls.push(/^[\p{L}_$]/u.test(before));
        const inCall = calls[calls.length - 1];
        if (t === ")") calls.pop();
        if (t === ",") return inCall ? ` ${w.signs[t]} ` : t;
        if (t === "-") return /^\s/.test(all[k + 1] || "") && /^\s/.test(before) ? w.signs[t] : t;
        return Object.prototype.hasOwnProperty.call(w.signs, t) ? ` ${w.signs[t]} ` : t;
      }).join("");
      return tidy3(out);
    };
    const code = (s, write = true, inCaps = false) => {
      const names = [];
      const src = String(s).replace(/[\p{L}_$][\p{L}\p{N}_$]*/gu, (word) => {
        if (!isSpecial(word) && !(dictation && !isCaps(word) && (isLetter3(word) && !(word === s && new RegExp("^\\p{Lu}", "u").test(word)) || isSmall2(word)))) return word;
        names.push(word);
        const n = names.length - 1;
        return `zouav${String.fromCharCode(97 + Math.floor(n / 26) % 26, 97 + n % 26)}`;
      });
      if (names.length > 600) return codeToSpeech(s, lang, { inline: true, voices });
      let said2 = codeToSpeech(src, lang, { inline: true, dictation, voices });
      said2 = said2.replace(lang === "fr" ? new RegExp("majuscule (?=[^\\p{L}\\s]?\\p{Lu})", "gu") : new RegExp("capital (?=[^\\p{L}\\s]?\\p{Lu})", "gu"), "");
      said2 = lang === "fr" ? said2.replace(/parenthèse ouvrante parenthèse fermante/g, w.signs["()"]) : said2.replace(/open parenthesis close parenthesis/g, w.signs["()"]);
      if (dictation) said2 = said2.replace(lang === "fr" ? / espace (?=ouvrez les guillemets)/g : / space (?=open quote)/g, " ");
      return tidy3(said2.replace(/zouav([a-z])([a-z])/g, (_, a, b) => nameOf(names[(a.charCodeAt(0) - 97) * 26 + b.charCodeAt(0) - 97], write, inCaps)));
    };
    const quoted2 = (s, write) => {
      const guard = /^\s*\[([^\][]*)\]\s*$/.exec(s);
      const said2 = text(guard ? guard[1] : s, write).replace(/,$/, "");
      return guard ? `${w.quote(said2)} ${w.square}` : w.quote(said2);
    };
    return {
      ...w,
      dictation,
      next: () => here.clear(),
      raw: w.quote,
      quote: (s) => quoted2(s, true),
      code: (s) => code(s),
      values: (s) => code(s, true, true),
      stereo: (s) => {
        const first = dictation && !known.has(`«${s}`);
        known.add(`«${s}`);
        return first ? `${w.quote(text(s, true))} ${w.guillemets}` : `«${s}»`;
      },
      ref: (s, isCode) => isCode ? code(s, false) : quoted2(s, false),
      mult: (s) => String(s).replace(/\.\./g, ` ${w.dots} `).replace(/\*/g, w.star).trim()
    };
  }
  function howMany(m, fr2) {
    const s = String(m || "").trim().replace(/\s+/g, "");
    const many = fr2 ? "plusieurs" : "many";
    const word = (x) => /^(?:\*|n|m)$/i.test(x) ? many : x;
    const r = /^(\w+)\.\.(\w+|\*)$/.exec(s);
    if (r) return `${word(r[1])} ${fr2 ? "à" : "to"} ${word(r[2])}`;
    if (/^(?:\*|n)$/i.test(s)) return `0 ${fr2 ? "à" : "to"} ${many}`;
    return /^\d+$/.test(s) ? s : "";
  }
  var umlKind = (model, lang) => model.automaton ? wordsOf2(lang).automaton : model.communication ? wordsOf2(lang).communication : wordsOf2(lang).kinds[model.type] || "UML";
  function umlSkipped(model, lang) {
    const n = model.skipped.length;
    if (!n) return "";
    if (lang === "fr") return `Attention, il manque quelque chose à ce dessin : ${n} ${n > 1 ? "lignes n'ont pas pu être lues" : "ligne n'a pas pu être lue"}.`;
    return `Careful, something is missing from this drawing: ${n} ${n > 1 ? "lines" : "line"} could not be read.`;
  }
  function umlIntro(model, lang) {
    const n = umlSteps(model, lang).length;
    const title = model.title ? ` ${model.title}${/[.!?]$/.test(model.title) ? "" : "."}` : "";
    const kind = umlKind(model, lang), told = same(model.title || "").startsWith(same(kind));
    const lost = model.skipped.length ? ` ${umlSkipped(model, lang)}` : "";
    return `${told ? title.trim() : `${kind}.${title}`} ${n} ${lang === "fr" ? n > 1 ? "étapes" : "étape" : n > 1 ? "steps" : "step"}.${lost}`;
  }
  function umlSteps(model, lang = "fr", how = {}) {
    const fr2 = lang === "fr";
    const w = wording(lang, how);
    const steps = [];
    const step = (text, show) => {
      steps.push({ text: text.replace(/,(?=\s*[.;:](?:\s|$))/g, "").replace(/,\s*,/g, ",").replace(/\s+/g, " ").trim(), show });
      w.next();
    };
    if (model.type === "sequence") sequenceSteps(model, fr2, w, step);
    else if (model.type === "activity") activitySteps(model, fr2, w, step);
    else if (model.automaton) automatonSteps(model, fr2, w, step);
    else graphSteps(model, fr2, w, step);
    return steps;
  }
  function automatonSteps({ nodes, edges, notes }, fr2, w, step) {
    const name = (id) => w.raw(nodes[Number(id)].label);
    const all = (list3) => inWords(list3.map((n) => w.raw(n.label)), w);
    for (const part of chunks(nodes, 6)) {
      step(part.length > 1 ? fr2 ? `${part.length} états, un cercle pour chacun, avec son nom dedans : ${all(part)}.` : `${part.length} states, a circle for each, with its name inside: ${all(part)}.` : fr2 ? `Un état : un cercle, avec son nom dedans : ${all(part)}.` : `One state: a circle, with its name inside: ${all(part)}.`, part.map((n) => `n:${n.id}`));
    }
    for (const n of nodes) {
      if (n.fields.length) step(fr2 ? `Dans ${name(n.id)}, sous son nom : ${n.fields.map((m) => w.raw(m.text)).join(", ")}.` : `In ${name(n.id)}, under its name: ${n.fields.map((m) => w.raw(m.text)).join(", ")}.`, [`n:${n.id}`]);
    }
    for (const n of nodes) {
      if (n.initial) step(fr2 ? `Une petite flèche qui ne part de rien et arrive sur ${name(n.id)} : c'est l'état initial.` : `A short arrow that comes from nothing and points to ${name(n.id)}: it is the initial state.`, [`i:${n.id}`]);
    }
    const finals = nodes.filter((n) => n.accepting);
    if (finals.length) {
      step(finals.length > 1 ? fr2 ? `Un deuxième cercle autour de ${all(finals)} : ce sont les états finaux.` : `A second circle around ${all(finals)}: they are the final states.` : fr2 ? `Un deuxième cercle autour de ${all(finals)} : c'est l'état final.` : `A second circle around ${all(finals)}: it is the final state.`, finals.map((n) => `f:${n.id}`));
    }
    edges.forEach((e, k) => {
      const above = e.label ? fr2 ? `, avec ${w.raw(e.label)} écrit dessus` : `, with ${w.raw(e.label)} written on it` : "";
      step(e.from === e.to ? fr2 ? `Une boucle sur ${name(e.from)}${above}.` : `A loop on ${name(e.from)}${above}.` : fr2 ? `Flèche de ${name(e.from)} vers ${name(e.to)}${above}.` : `Arrow from ${name(e.from)} to ${name(e.to)}${above}.`, [`e:${k}`]);
    });
    notes.forEach((n, k) => step(fr2 ? `Une note${n.on ? ` à côté de ${name(n.on)}` : ""} : ${w.raw(n.text)}.` : `A note${n.on ? ` next to ${name(n.on)}` : ""}: ${w.raw(n.text)}.`, [`t:${k}`]));
  }
  function graphSteps(model, fr2, w, step) {
    const { nodes, edges, groups, notes, type } = model;
    const { code } = w;
    const node = (id) => String(id).startsWith("g") ? groups[Number(String(id).slice(1))] : nodes[Number(id)];
    const isCode = type === "class" || type === "object";
    const isName = (label) => isCode && /^[\w:.]+$/.test(label);
    const frame = (k) => w.ref(groups[k].label);
    const which = (n) => {
      const alike = nodes.filter((x) => x.kind === n.kind && x.group === n.group);
      return alike.length > 1 ? ` ${alike.indexOf(n) + 1}` : "";
    };
    const name = (id) => {
      const n = node(id);
      const its = n.group >= 0 && ["initial", "final"].includes(n.kind) ? frame(n.group) : "";
      if (n.kind === "initial") return its ? fr2 ? `le départ de ${its}${which(n)}` : `the start of ${its}${which(n)}` : `${fr2 ? "le point de départ" : "the start point"}${which(n)}`;
      if (n.kind === "final") return its ? fr2 ? `la fin de ${its}${which(n)}` : `the end of ${its}${which(n)}` : `${fr2 ? "le point final" : "the end point"}${which(n)}`;
      if (n.kind === "bar") return `${fr2 ? "la barre" : "the bar"}${which(n)}`;
      if (n.kind === "choice") return `${fr2 ? "le losange" : "the diamond"}${which(n)}`;
      return w.ref(n.label, isName(n.label));
    };
    const written = (n) => isName(n.label) ? code(n.label) : w.quote(n.label);
    const over = (n) => n.stereo ? fr2 ? `avec ${w.stereo(n.stereo)} au-dessus du nom` : `with ${w.stereo(n.stereo)} above the name` : "";
    const labelOf = (n) => `${w.quote(n.label)}${n.stereo ? ` (${over(n)})` : ""}`;
    const of = (...kinds) => nodes.filter((n) => kinds.includes(n.kind));
    if (type === "usecase") {
      groups.forEach((g, k) => step(fr2 ? `Au milieu, dessinez un grand rectangle : le système. Écrivez ${w.quote(g.label)} en haut, à l'intérieur.` : `In the middle, draw a large rectangle: the system. Write ${w.quote(g.label)} at the top, inside.`, [`g:${k}`]));
      const actors = of("actor");
      const sides = actorSides(model);
      for (const side of ["left", "right"]) {
        const list3 = actors.filter((a) => sides.get(a.id) === side);
        if (!list3.length) continue;
        const many = list3.length > 1;
        const where = fr2 ? side === "left" ? "À gauche" : "À droite" : side === "left" ? "On the left" : "On the right";
        step(
          fr2 ? `${where}, hors du rectangle, dessinez ${many ? `${list3.length} bonshommes, un sous l'autre, avec leur nom dessous` : "un bonhomme, avec son nom dessous"} : ${inWords(list3.map(labelOf), w)}.` : `${where}, outside the rectangle, draw ${many ? `${list3.length} stick figures, one below the other, each with its name underneath` : "a stick figure with its name underneath"}: ${inWords(list3.map(labelOf), w)}.`,
          list3.map((a) => `n:${a.id}`)
        );
      }
      const cases = of("usecase");
      for (const at2 of groups.length ? [...groups.keys(), -1] : [-1]) {
        for (const part of chunks(cases.filter((n) => n.group === at2), 5)) {
          const where = at2 >= 0 ? groups.length > 1 ? fr2 ? `Dans le rectangle ${frame(at2)}` : `Inside the rectangle ${frame(at2)}` : fr2 ? "Dans le rectangle" : "Inside the rectangle" : groups.length ? fr2 ? "Hors du rectangle" : "Outside the rectangle" : fr2 ? "Au milieu" : "In the middle";
          step(
            fr2 ? `${where}, dessinez ${part.length > 1 ? `${part.length} ovales, avec un nom dans chacun` : "un ovale, avec son nom dedans"} : ${inWords(part.map((n) => w.quote(n.label)), w)}.` : `${where}, draw ${part.length > 1 ? `${part.length} ovals, with a name in each` : "an oval with its name in it"}: ${inWords(part.map((n) => w.quote(n.label)), w)}.`,
            part.map((n) => `n:${n.id}`)
          );
        }
      }
    } else {
      groups.forEach((g, k) => {
        if (g.kind === "state") return;
        const inIt = nodes.filter((n) => n.group === k && n.label).map((n) => name(n.id));
        const holds = inIt.length ? fr2 ? ` Dedans, vous mettrez ${inWords(inIt, w)}.` : ` It will hold ${inWords(inIt, w)}.` : "";
        const where = g.parent >= 0 ? fr2 ? `Dans ${frame(g.parent)}, dessinez` : `Inside ${frame(g.parent)}, draw` : fr2 ? "Dessinez" : "Draw";
        step(fr2 ? `${where} un grand cadre nommé ${w.quote(g.label)}.${holds}` : `${where} a large frame named ${w.quote(g.label)}.${holds}`, [`g:${k}`]);
      });
    }
    if (type === "class") {
      for (const n of of("class", "interface", "enum", "box")) {
        const what = n.kind === "interface" ? fr2 ? `, avec ${w.stereo("interface")} écrit au-dessus` : `, with ${w.stereo("interface")} written above it` : n.kind === "enum" ? fr2 ? `, avec ${w.stereo("enumeration")} écrit au-dessus` : `, with ${w.stereo("enumeration")} written above it` : n.isAbstract ? fr2 ? ", en italique car la classe est abstraite" : ", in italics because the class is abstract" : "";
        const also = n.stereo && !["interface", "enum"].includes(n.kind) ? `, ${over(n)}` : "";
        const parts2 = n.fields.length && n.methods.length ? 3 : n.fields.length || n.methods.length ? 2 : 1;
        const list3 = (ms) => ms.map((m) => (n.kind === "enum" && caps(ms) ? w.values : code)(`${m.visibility ? `${m.visibility} ` : ""}${m.text}`)).join(", ");
        const caps = (ms) => ms.every((m) => m.text === m.text.toUpperCase());
        const under = [...n.fields, ...n.methods].filter((m) => m.isStatic);
        step(fr2 ? `Classe ${code(n.label)} : un rectangle${parts2 > 1 ? ` coupé en ${parts2} parties` : ""}. En haut, le nom ${code(n.label)}${what}${also}.` : `Class ${code(n.label)}: a rectangle${parts2 > 1 ? ` cut into ${parts2} parts` : ""}. At the top, the name ${code(n.label)}${what}${also}.`, [`n:${n.id}`]);
        chunks(n.fields, 4).forEach((ms, k) => step(n.kind === "enum" ? fr2 ? `Dans ${code(n.label)}, les valeurs${caps(ms) ? ", en majuscules" : ""} : ${list3(ms)}.` : `In ${code(n.label)}, the values${caps(ms) ? ", in capitals" : ""}: ${list3(ms)}.` : fr2 ? `Dans ${code(n.label)}, ${k ? "les attributs suivants" : n.methods.length ? "au milieu, les attributs" : "en bas, les attributs"} : ${list3(ms)}.` : `In ${code(n.label)}, ${k ? "the next attributes" : n.methods.length ? "in the middle, the attributes" : "at the bottom, the attributes"}: ${list3(ms)}.`, [`n:${n.id}`]));
        chunks(n.methods, 4).forEach((ms, k) => step(fr2 ? `Dans ${code(n.label)}, ${k ? "les opérations suivantes" : "en bas, les opérations"} : ${list3(ms)}.` : `In ${code(n.label)}, ${k ? "the next operations" : "at the bottom, the operations"}: ${list3(ms)}.`, [`n:${n.id}`]));
        if (under.length) step(fr2 ? `Soulignez ${inWords(under.map((m) => w.ref(m.text, true)), w)} : c'est statique.` : `Underline ${inWords(under.map((m) => w.ref(m.text, true)), w)}: static.`, [`n:${n.id}`]);
      }
    } else if (type === "state") {
      const does = (g) => g.fields && g.fields.length ? ` ${fr2 ? "Sous son nom" : "Under its name"} : ${g.fields.map((m) => w.quote(m.text)).join(", ")}.` : "";
      const frames = groups.map((g, k) => k).filter((k) => groups[k].kind === "state");
      const content = (k) => {
        const mine = (...kinds) => of(...kinds).filter((n) => (frames.includes(n.group) ? n.group : -1) === k);
        const where = () => k >= 0 ? fr2 ? `Dans ${frame(k)}, ` : `In ${frame(k)}, ` : !frames.length ? "" : frames.length > 1 ? fr2 ? "Hors des grands rectangles, " : "Outside the large rectangles, " : fr2 ? `Hors de ${frame(frames[0])}, ` : `Outside ${frame(frames[0])}, `;
        const first = (text) => {
          const t = `${where()}${text}`;
          return t[0].toUpperCase() + t.slice(1);
        };
        for (const n of mine("initial")) step(k >= 0 ? first(fr2 ? "un petit rond noir plein : son départ." : "a small solid black dot: its start.") : first(fr2 ? "le départ : un petit rond noir plein." : "the start: a small solid black dot."), [`n:${n.id}`]);
        const states = mine("state", "box", "class");
        for (const part of chunks(states, 5)) {
          step(
            first(fr2 ? `${part.length > 1 ? `${part.length} états : un rectangle aux coins arrondis pour chacun` : "un état : un rectangle aux coins arrondis"}, avec son nom : ${inWords(part.map(labelOf), w)}.` : `${part.length > 1 ? `${part.length} states: a rounded rectangle for each` : "one state: a rounded rectangle"}, with its name: ${inWords(part.map(labelOf), w)}.`),
            part.map((n) => `n:${n.id}`)
          );
        }
        for (const n of states) {
          if (n.fields.length) step(fr2 ? `Dans ${name(n.id)}, sous un trait : ${n.fields.map((m) => w.quote(m.text)).join(", ")}.` : `In ${name(n.id)}, under a line: ${n.fields.map((m) => w.quote(m.text)).join(", ")}.`, [`n:${n.id}`]);
        }
        for (const [kind, one, many] of [
          ["choice", fr2 ? "un petit losange pour le choix" : "a small diamond for the choice", fr2 ? "petits losanges pour les choix" : "small diamonds for the choices"],
          ["bar", fr2 ? "une barre épaisse pour ce qui se passe en parallèle" : "a thick bar for what happens in parallel", fr2 ? "barres épaisses pour ce qui se passe en parallèle" : "thick bars for what happens in parallel"]
        ]) {
          const list3 = mine(kind);
          if (list3.length === 1) step(first(`${one}.`), [`n:${list3[0].id}`]);
          else if (list3.length) step(first(fr2 ? `${list3.length} ${many} : ${inWords(list3.map((n) => name(n.id)), w)} (n'écrivez pas ces numéros).` : `${list3.length} ${many}: ${inWords(list3.map((n) => name(n.id)), w)} (do not write these numbers).`), list3.map((n) => `n:${n.id}`));
        }
        for (const n of mine("final")) step(k >= 0 ? first(fr2 ? "un rond noir entouré d'un cercle : sa fin." : "a black dot inside a circle: its end.") : first(fr2 ? "la fin : un rond noir entouré d'un cercle." : "the end: a black dot inside a circle."), [`n:${n.id}`]);
      };
      for (const k of frames) {
        const g = groups[k], text = fr2 ? `L'état composite ${w.quote(g.label)} : un grand rectangle aux coins arrondis, son nom en haut.` : `The composite state ${w.quote(g.label)}: a large rounded rectangle, its name at the top.`;
        const where = frames.includes(g.parent) ? fr2 ? ` Il est dans ${frame(g.parent)}.` : ` It is inside ${frame(g.parent)}.` : "";
        step(`${text}${where}${does(g)}`, [`g:${k}`]);
        content(k);
      }
      content(-1);
    } else if (type === "object") {
      for (const n of nodes) {
        const extra = () => [...n.fields, ...n.methods].map((m) => code(m.text)).join(", ");
        const what = n.kind === "actor" ? fr2 ? "un bonhomme nommé" : "a stick figure named" : n.kind === "database" ? fr2 ? "un cylindre nommé" : "a cylinder named" : n.kind === "object" ? fr2 ? "un rectangle, avec le nom souligné" : "a rectangle, with the underlined name" : fr2 ? "un rectangle nommé" : "a rectangle named";
        step(`${fr2 ? "Dessinez" : "Draw"} ${what} ${written(n)}${n.stereo ? `, ${over(n)}` : ""}${n.fields.length + n.methods.length ? fr2 ? `. Dessous, sous un trait : ${extra()}` : `. Below, under a line: ${extra()}` : ""}.`, [`n:${n.id}`]);
      }
    }
    const done = /* @__PURE__ */ new Set();
    if (type === "usecase") {
      for (const a of of("actor")) {
        const mine = edges.map((e, k) => ({ e, k })).filter(({ e }) => e.kind === "assoc" && (e.from === a.id || e.to === a.id) && node(e.from === a.id ? e.to : e.from).kind === "usecase");
        for (const part of chunks(mine, 5)) {
          for (const { k } of part) done.add(k);
          step(fr2 ? `Reliez ${name(a.id)} par un trait simple à ${inWords(part.map(({ e }) => name(e.from === a.id ? e.to : e.from)), w)}.` : `Join ${name(a.id)} with a plain line to ${inWords(part.map(({ e }) => name(e.from === a.id ? e.to : e.from)), w)}.`, part.map(({ k }) => `e:${k}`));
        }
      }
    }
    const hung2 = associationLinks(edges);
    const inOrder = edges.map((e, k) => ({ e, k, at: hung2.has(k) ? Math.max(k, hung2.get(k).on) : k })).sort((x, y) => x.at - y.at || (hung2.has(x.k) ? 1 : 0) - (hung2.has(y.k) ? 1 : 0) || x.k - y.k);
    inOrder.forEach(({ e, k }) => {
      if (done.has(k)) return;
      const show = [`e:${k}`];
      if (e.kind === "assocclass") {
        const [a, b] = e.pair;
        const { on, links } = hung2.get(k), its = on >= 0 && links.length > 1 ? edges[on].label : "";
        const rank = on >= 0 && links.length > 1 && (!its || links.filter((n) => edges[n].label === its).length > 1) ? `${w.nth[links.indexOf(on)] || links.indexOf(on) + 1} ` : "";
        const which2 = its ? ` ${w.ref(its)}` : "";
        step(fr2 ? `Du milieu du ${rank}trait${which2} entre ${name(a)} et ${name(b)}, tracez un trait en pointillés jusqu'à ${name(e.to)} : c'est ${type === "object" ? "l'objet de ce lien" : "la classe d'association"}.` : `From the middle of the ${rank}line${which2} between ${name(a)} and ${name(b)}, draw a dashed line to ${name(e.to)}: it is the ${type === "object" ? "object of this link" : "association class"}.`, show);
        return;
      }
      const A = name(e.from), B = name(e.to);
      if (e.messages) {
        e.messages.forEach((m, n) => {
          const text = w.quote(m.text), itself2 = m.from === m.to;
          const a = name(m.from), b = name(m.to);
          const drawn = n ? "" : itself2 ? fr2 ? `Trait qui part de ${A} et revient à ${A}. ` : `Line that leaves ${A} and comes back to ${A}. ` : fr2 ? `Trait simple entre ${A} et ${B}. ` : `Plain line between ${A} and ${B}. `;
          const arrow = itself2 ? fr2 ? `${n ? `Sur la boucle de ${a}` : "À côté"}, une petite flèche` : `${n ? `On the loop of ${a}` : "Beside it"}, a small arrow` : fr2 ? `${n ? "Sur le même trait" : "À côté"}, une petite flèche de ${a} vers ${b}` : `${n ? "On the same line" : "Beside it"}, a small arrow from ${a} to ${b}`;
          step(`${drawn}${arrow}${fr2 ? `, avec ${text}` : `, with ${text}`}.`, show);
        });
        return;
      }
      const label = e.label ? w.quote(e.label) : "";
      const above = label ? fr2 ? `, avec ${label} écrit dessus` : `, with ${label} written on it` : "";
      const itself = e.from === e.to, diamond = e.kind === "compose" || e.kind === "aggregate";
      const near2 = [
        [e.multFrom, e.roleFrom, A, itself && (diamond ? fr2 ? "du côté du losange" : "on the side of the diamond" : e.kind === "assoc" ? fr2 ? "à un bout" : "at one end" : fr2 ? "au départ de la flèche" : "where the arrow starts")],
        [e.multTo, e.roleTo, B, itself && (e.kind === "assoc" || diamond ? fr2 ? "à l'autre bout" : "at the other end" : fr2 ? "à la pointe" : "at its head")]
      ].filter(([m, r]) => m || r).map(([m, r, x, at2]) => `${[m && w.mult(m), r && `${fr2 ? "le rôle" : "the role"} ${w.quote(r)}`].filter(Boolean).join(` ${w.and} `)} ${at2 || (fr2 ? `à côté de ${x}` : `next to ${x}`)}`);
      const small2 = [[e.qualFrom, itself ? fr2 ? "À un bout" : "At one end" : fr2 ? `Du côté de ${A}` : `On the side of ${A}`], [e.qualTo, itself ? fr2 ? "À l'autre bout" : "At the other end" : fr2 ? `Du côté de ${B}` : `On the side of ${B}`]].filter(([q]) => q).map(([q, at2]) => fr2 ? ` ${at2}, le trait part d'un petit rectangle collé à la classe, avec ${w.quote(q)} écrit dedans : association qualifiée.` : ` ${at2}, the line starts from a small rectangle against the class, with ${w.quote(q)} written in it: a qualified association.`).join("");
      const mults = small2 + (near2.length ? fr2 ? ` Écrivez ${near2.join(e.roleFrom || e.roleTo || itself ? ", et " : " et ")}.` : ` Write ${near2.join(e.roleFrom || e.roleTo || itself ? ", and " : " and ")}.` : "");
      const ab = howMany(e.multTo, fr2), ba = howMany(e.multFrom, fr2);
      const read = ab && ba && type === "class" && !itself && !w.dictation && !small2 ? fr2 ? ` Cela veut dire : pour un ${A}, ${ab} ${B} ; pour un ${B}, ${ba} ${A}.` : ` It means: for one ${A}, ${ab} ${B}; for one ${B}, ${ba} ${A}.` : "";
      if (e.kind === "inherit") {
        step(fr2 ? `Trait plein de ${A} vers ${B}, terminé par un triangle vide du côté de ${B} : ${A} hérite de ${B}.` : `Solid line from ${A} to ${B}, ending in an empty triangle on the side of ${B}: ${A} inherits from ${B}.`, show);
      } else if (e.kind === "realize") {
        step(fr2 ? `Trait en pointillés de ${A} vers ${B}, terminé par un triangle vide du côté de ${B} : ${A} réalise l'interface ${B}.` : `Dashed line from ${A} to ${B}, ending in an empty triangle on the side of ${B}: ${A} implements ${B}.`, show);
      } else if (e.kind === "compose" || e.kind === "aggregate") {
        const full = e.kind === "compose";
        if (itself) step((fr2 ? `Trait plein qui part de ${A} et revient à ${A}${above}, avec un losange ${full ? "noir" : "vide"} à un bout : ${full ? "composition" : "agrégation"}.` : `Solid line that leaves ${A} and comes back to ${A}${above}, with ${full ? "a black" : "an empty"} diamond at one end: ${full ? "composition" : "aggregation"}.`) + mults, show);
        else step((fr2 ? `Trait plein entre ${A} et ${B}${above}, avec un losange ${full ? "noir" : "vide"} du côté de ${A} : ${full ? "composition" : "agrégation"}, ${A} est le tout et ${B} la partie.` : `Solid line between ${A} and ${B}${above}, with ${full ? "a black" : "an empty"} diamond on the side of ${A}: ${full ? "composition" : "aggregation"}, ${A} is the whole and ${B} the part.`) + mults + read, show);
      } else if (e.kind === "include") {
        step(fr2 ? `Flèche en pointillés de ${A} vers ${B}, avec ${w.stereo("include")} écrit dessus : ${A} fait toujours ${B}.` : `Dashed arrow from ${A} to ${B}, with ${w.stereo("include")} written on it: ${A} always does ${B}.`, show);
      } else if (e.kind === "extend") {
        step(fr2 ? `Flèche en pointillés de ${A} vers ${B}, avec ${w.stereo("extend")} écrit dessus${e.label ? ` et la condition ${w.quote(e.label)}` : ""} : ${A} s'ajoute à ${B}, mais pas toujours.` : `Dashed arrow from ${A} to ${B}, with ${w.stereo("extend")} written on it${e.label ? ` and the condition ${w.quote(e.label)}` : ""}: ${A} adds to ${B}, but not always.`, show);
      } else if (e.kind === "transition") {
        step(e.from === e.to ? fr2 ? `Flèche qui part ${from_(A)} et revient à ${A}${above}.` : `Arrow that leaves ${A} and comes back to ${A}${above}.` : fr2 ? `Flèche ${from_(A)} vers ${B}${above}.` : `Arrow from ${A} to ${B}${above}.`, show);
      } else if (e.kind === "depend" || e.kind === "directed") {
        step((fr2 ? `Flèche ${e.kind === "depend" ? "en pointillés " : ""}${itself ? `qui part de ${A} et revient à ${A}` : `de ${A} vers ${B}`}${above}.` : `${e.kind === "depend" ? "Dashed arrow" : "Arrow"} ${itself ? `that leaves ${A} and comes back to ${A}` : `from ${A} to ${B}`}${above}.`) + mults + read, show);
      } else if (e.from === e.to) {
        step((fr2 ? `Trait qui part de ${A} et revient à ${A}${above}.` : `Line that leaves ${A} and comes back to ${A}${above}.`) + mults, show);
      } else {
        step((fr2 ? `Trait simple entre ${A} et ${B}${above}.` : `Plain line between ${A} and ${B}${above}.`) + mults + read, show);
      }
    });
    notes.forEach((n, k) => step(fr2 ? `Une note (rectangle au coin plié)${n.on ? `, reliée à ${name(n.on)} par des pointillés` : ""} : ${w.quote(n.text)}.` : `A note (rectangle with a folded corner)${n.on ? `, joined to ${name(n.on)} by a dashed line` : ""}: ${w.quote(n.text)}.`, [`t:${k}`]));
  }
  function actorSides(model) {
    const sides = /* @__PURE__ */ new Map();
    const actors = model.nodes.filter((n) => n.kind === "actor");
    for (const a of actors) sides.set(a.id, /second|system|syst[eè]me|externe|external/i.test(a.stereo) ? "right" : "left");
    for (const e of model.edges) if (e.kind === "inherit" && sides.has(e.from) && sides.has(e.to)) sides.set(e.from, sides.get(e.to));
    return sides;
  }
  function sequenceSteps(model, fr2, w, step) {
    const { heads, events } = model;
    const shown = heads.map((h, k) => ({ h, k })).filter(({ h }) => h.created < 0);
    const { code } = w;
    const isName = (k) => /^[\w:. ]+$/.test(heads[k].label) && /[:_]|[a-z][A-Z]/.test(heads[k].label);
    const name = (k) => w.ref(heads[k].label, isName(k));
    const over = (h) => h.stereo ? fr2 ? ` (avec ${w.stereo(h.stereo)} au-dessus du nom)` : ` (with ${w.stereo(h.stereo)} above the name)` : "";
    const written = (k) => `${isName(k) ? code(heads[k].label) : w.quote(heads[k].label)}${over(heads[k])}`;
    step(fr2 ? `En haut, de gauche à droite, ${shown.length} ${shown.length > 1 ? "participants" : "participant"} : ${inWords(shown.map(({ h, k }) => `${written(k)}${h.kind === "actor" ? " (un bonhomme)" : ""}`), w)}. Sous chacun, une longue ligne verticale en pointillés : sa ligne de vie.` : `At the top, from left to right, ${shown.length} participant${shown.length > 1 ? "s" : ""}: ${inWords(shown.map(({ h, k }) => `${written(k)}${h.kind === "actor" ? " (a stick figure)" : ""}`), w)}. Under each one, a long vertical dashed line: its lifeline.`, ["heads"]);
    let bars = false;
    const ops = [];
    events.forEach((e, k) => {
      const show = [`m:${k}`];
      if (e.t === "activate") {
        bars = true;
        return;
      }
      if (e.t === "message") {
        const way = e.to > e.from ? fr2 ? "vers la droite" : "to the right" : fr2 ? "vers la gauche" : "to the left";
        const above = !e.text ? "" : e.kind === "create" ? "" : fr2 ? `, avec ${w.quote(e.text)} écrit dessus` : `, with ${w.quote(e.text)} written on it`;
        const on = () => !e.text ? "" : fr2 ? `, avec ${w.quote(e.text)} écrit dessus` : `, with ${w.quote(e.text)} written on it`;
        if (e.found) step(fr2 ? `Message ${e.n} : une flèche qui arrive du bord gauche du dessin sur la ligne de ${name(e.to)}${above}.` : `Message ${e.n}: an arrow from the left edge of the drawing to the line of ${name(e.to)}${above}.`, show);
        else if (e.from === e.to) step(fr2 ? `Message ${e.n} : une flèche qui part de ${name(e.from)} et revient sur sa propre ligne${above}.` : `Message ${e.n}: an arrow that leaves ${name(e.from)} and comes back to its own line${above}.`, show);
        else if (e.kind === "create") step(fr2 ? `Message ${e.n} : flèche en pointillés de ${name(e.from)} vers le rectangle ${written(e.to)}, dessiné seulement à cette hauteur : cet objet est créé ici${on()}.` : `Message ${e.n}: dashed arrow from ${name(e.from)} to the box ${written(e.to)}, drawn only at this height: the object is created here${on()}.`, show);
        else if (e.kind === "reply") step(fr2 ? `Message ${e.n} : réponse, flèche en pointillés de ${name(e.from)} vers ${name(e.to)}, ${way}${above}.` : `Message ${e.n}: a reply, dashed arrow from ${name(e.from)} to ${name(e.to)}, ${way}${above}.`, show);
        else step(fr2 ? `Message ${e.n} : flèche pleine de ${name(e.from)} vers ${name(e.to)}, ${way}, à pointe ${e.kind === "async" ? "ouverte (asynchrone)" : "noire (synchrone)"}${above}.` : `Message ${e.n}: solid arrow from ${name(e.from)} to ${name(e.to)}, ${way}, with ${e.kind === "async" ? "an open head (asynchronous)" : "a black head (synchronous)"}${above}.`, show);
      } else if (e.t === "open") {
        ops.push({ op: e.op, k });
        const why = { alt: fr2 ? "un choix" : "a choice", opt: fr2 ? "facultatif" : "optional", loop: fr2 ? "une boucle" : "a loop", par: fr2 ? "en parallèle" : "in parallel", break: fr2 ? "une interruption" : "an interruption" }[e.op];
        step(fr2 ? `Commencez un cadre autour des messages qui suivent. Dans son coin en haut à gauche : ${code(e.op)}${why ? ` (${why})` : ""}${e.guard ? `, puis la condition ${w.quote(e.guard)}` : ""}.` : `Start a frame around the next messages. In its top left corner: ${code(e.op)}${why ? ` (${why})` : ""}${e.guard ? `, then the condition ${w.quote(e.guard)}` : ""}.`, show);
      } else if (e.t === "else") {
        const next2 = (ops[ops.length - 1] || {}).op === "par" ? fr2 ? "ce qui se fait en même temps" : "what happens at the same time" : fr2 ? "l'autre cas" : "the other case";
        step(fr2 ? `Dans le cadre, une ligne horizontale en pointillés, puis ${next2}${e.guard ? ` : ${w.quote(e.guard)}` : ""}.` : `Inside the frame, a horizontal dashed line, then ${next2}${e.guard ? `: ${w.quote(e.guard)}` : ""}.`, show);
      } else if (e.t === "close") {
        const { op, k: opened } = ops.pop();
        step(fr2 ? `Fermez le cadre ${code(op)}.` : `Close the ${code(op)} frame.`, [`m:${opened}`]);
      } else if (e.t === "ref") step(fr2 ? `Un cadre ${code("ref")} sur ${inWords(e.over.map(name), w)} : ${w.quote(e.text)}.` : `A ${code("ref")} frame over ${inWords(e.over.map(name), w)}: ${w.quote(e.text)}.`, show);
      else if (e.t === "note") step(fr2 ? `Une note à côté de ${name(e.at)} : ${w.quote(e.text)}.` : `A note next to ${name(e.at)}: ${w.quote(e.text)}.`, show);
      else if (e.t === "destroy") step(fr2 ? `Une grande croix en bas de la ligne de ${name(e.at)} : l'objet est détruit.` : `A large cross at the bottom of the line of ${name(e.at)}: the object is destroyed.`, show);
    });
    if (bars) step(fr2 ? "Pour finir, un rectangle étroit sur la ligne de vie de chaque objet, du message qu'il reçoit jusqu'à sa réponse : il est actif." : "Last, a narrow rectangle on the lifeline of each object, from the message it receives to its reply: it is active.", ["bars"]);
  }
  function activitySteps(model, fr2, w, step) {
    const { lanes, shapes, arrows } = model;
    if (lanes.length) {
      step(fr2 ? `Tracez ${lanes.length} ${lanes.length > 1 ? "colonnes côte à côte, les couloirs" : "colonne, le couloir"}, avec en haut : ${inWords(lanes.map((x) => w.quote(x)), w)}.` : `Draw ${lanes.length} column${lanes.length > 1 ? "s side by side, the swimlanes" : ", the swimlane"}, headed: ${inWords(lanes.map((x) => w.quote(x)), w)}.`, ["lanes"]);
    }
    const lane = (s) => lanes.length > 1 ? fr2 ? `, dans le couloir ${w.ref(s.lane)}` : `, in the lane ${w.ref(s.lane)}` : "";
    const about = activityMarks(model);
    const alike = (s) => shapes.filter((x) => x.kind === s.kind).length > 1;
    let latest = -1;
    const order = [...shapes].sort((a, b) => orderOf(model, a.k) - orderOf(model, b.k));
    const twins2 = (s) => s.text ? order.filter((x) => x.kind === s.kind && same(x.text) === same(s.text)) : [s];
    const placed = /* @__PURE__ */ new Set();
    const rank = (s) => {
      const all = twins2(s);
      return all.filter((x) => placed.has(x.k)).length > 1 ? `${fr2 ? "le" : "the"} ${w.nth[all.indexOf(s)] || all.indexOf(s) + 1} ` : "";
    };
    const texted = (s) => `${rank(s)}${w.ref(s.text)}`;
    const name = (s, precise = false) => {
      if (s.kind === "action") return texted(s);
      if (s.kind === "decision" && s.text) return precise ? `${rank(s) || (fr2 ? "le " : "the ")}${fr2 ? "losange" : "diamond"} ${w.ref(s.text)}` : texted(s);
      const words = fr2 ? { start: "le départ", stop: "la fin", flowend: "la fin du flux", merge: "le losange de fusion", fork: "la barre", join: "la barre de fin", decision: "le losange" } : { start: "the start", stop: "the end", flowend: "the end of the flow", merge: "the merge diamond", fork: "the bar", join: "the closing bar", decision: "the diamond" };
      const mark2 = (precise || alike(s) && s.k !== latest) && about.get(s.k);
      if (!mark2) return words[s.kind];
      const x = texted(shapes[mark2.k]);
      const at2 = { above: fr2 ? "au-dessus de" : "above", under: fr2 ? "sous" : "under", of: fr2 ? "de la décision" : "of the decision" }[mark2.where];
      return `${words[s.kind]} ${fr2 && at2.endsWith(" de") ? `${at2.slice(0, -3)} ${from_(x)}` : at2 === "de la décision" ? x.startsWith("le ") ? `du ${x.slice(3).replace(/ /, " losange ")}` : `${at2} ${x}` : `${at2} ${x}`}${mark2.where === "above" && lanes.length > 1 ? lane(s) : ""}`;
    };
    const inTo = (k) => arrows.map((a, n) => ({ ...a, n })).filter((a) => a.to === k);
    const pending = [];
    for (const s of order) {
      const coming = inTo(s.k);
      const now = coming.filter((a) => placed.has(a.from));
      for (const a of coming) if (!placed.has(a.from)) pending.push(a);
      placed.add(s.k);
      const from = now.map((a) => `${name(shapes[a.from])}${a.label ? fr2 ? ` (avec ${w.quote(a.label)} écrit dessus)` : ` (with ${w.quote(a.label)} written on it)` : ""}`);
      const apart = now.length > 1 && now.some((a) => a.label);
      const arrow = !now.length ? "" : apart ? fr2 ? `Flèche depuis ${from.join(", et flèche depuis ")}, vers ` : `Arrow from ${from.join(", and arrow from ")}, to ` : fr2 ? `${now.length > 1 ? "Flèches" : "Flèche"} depuis ${inWords(from, w)}, vers ` : `${now.length > 1 ? "Arrows" : "Arrow"} from ${inWords(from, w)}, to `;
      const nth = twins2(s).indexOf(s), more = nth > 0 ? `${w.nth[nth] || nth + 1} ` : "";
      const what = {
        start: fr2 ? "un rond noir plein, le départ" : "a solid black dot, the start",
        stop: fr2 ? "un rond noir entouré d'un cercle, la fin" : "a black dot inside a circle, the end",
        flowend: fr2 ? "un cercle barré, la fin de ce flux" : "a crossed circle, the end of this flow",
        action: fr2 ? `un ${more}rectangle aux coins arrondis, ${w.quote(s.text)}` : `a ${more}rounded rectangle, ${w.quote(s.text)}`,
        decision: fr2 ? `un ${more}losange, la décision${s.text ? ` ${w.quote(s.text)}` : ""}` : `a ${more}diamond, the decision${s.text ? ` ${w.quote(s.text)}` : ""}`,
        merge: fr2 ? "un losange vide, où les chemins se rejoignent" : "an empty diamond, where the paths meet",
        fork: fr2 ? "une barre noire épaisse : la suite se fait en parallèle" : "a thick black bar: what follows happens in parallel",
        join: fr2 ? "une barre noire épaisse : on attend que tout soit fini" : "a thick black bar: everything must be finished"
      }[s.kind];
      const text = `${arrow}${what}${lane(s)}.`;
      latest = s.k;
      step(text[0].toUpperCase() + text.slice(1), [`a:${s.k}`, ...now.map((a) => `e:${a.n}`)]);
    }
    for (const a of pending) {
      step(fr2 ? `Flèche qui remonte ${from_(name(shapes[a.from], shapes[a.from].kind === "decision"))}${a.label ? ` (avec ${w.quote(a.label)} écrit dessus)` : ""} vers ${name(shapes[a.to], true)} : on recommence.` : `Arrow back up from ${name(shapes[a.from], shapes[a.from].kind === "decision")}${a.label ? ` (with ${w.quote(a.label)} written on it)` : ""} to ${name(shapes[a.to], true)}: it starts again.`, [`e:${a.n}`]);
    }
  }
  function activityMarks({ root, shapes, arrows }) {
    const marks = /* @__PURE__ */ new Map();
    const beside = (s, where) => {
      const seen = /* @__PURE__ */ new Set([s.k]);
      for (let k = s.k; ; ) {
        const a = arrows.find((x) => (where === "above" ? x.from === k : x.to === k) && !x.back);
        k = a ? where === "above" ? a.to : a.from : -1;
        if (k < 0 || seen.has(k)) return;
        seen.add(k);
        if (shapes[k].text) {
          marks.set(s.k, { where, k });
          return;
        }
        if (shapes[k].kind !== "merge") return;
      }
    };
    const walk = (list3) => {
      for (const b of list3) {
        if (b.t === "repeat") beside(b.first, "above");
        if (b.t === "if" && b.merge && b.s.text) marks.set(b.merge.k, { where: "of", k: b.s.k });
        if (b.t === "fork") {
          beside(b.s, "under");
          if (b.join) beside(b.join, "under");
        }
        for (const br of b.branches || []) walk(br.list);
        if (b.list) walk(b.list);
      }
    };
    walk(root);
    return marks;
  }
  function activityOrder(model) {
    const out = [];
    const walk = (list3) => {
      for (const b of list3) {
        if (b.t === "repeat") {
          out.push(b.first.k);
          walk(b.list);
          if (b.s) out.push(b.s.k);
          continue;
        }
        out.push(b.s.k);
        if (b.branches) for (const br of b.branches) walk(br.list);
        if (b.list) walk(b.list);
        if (b.merge) out.push(b.merge.k);
        if (b.join) out.push(b.join.k);
      }
    };
    walk(model.root);
    return out;
  }
  var orders = /* @__PURE__ */ new WeakMap();
  function orderOf(model, k) {
    if (!orders.has(model)) orders.set(model, activityOrder(model));
    return orders.get(model).indexOf(k);
  }

  // src/js/graph-maths.js
  var tidy = (v) => Number.isFinite(v) ? Number(v.toPrecision(12)) + 0 : v;
  var GREEK2 = { alpha: "α", beta: "β", gamma: "γ", delta: "δ", Delta: "Δ", epsilon: "ε", varepsilon: "ε", lambda: "λ", Lambda: "Λ", mu: "μ", nu: "ν", pi: "π", rho: "ρ", sigma: "σ", Sigma: "Σ", tau: "τ", theta: "θ", phi: "φ", varphi: "φ", Phi: "Φ", omega: "ω", Omega: "Ω" };
  var UPPER = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  var LOWER = "₀₁₂₃₄₅₆₇₈₉";
  function plainMaths(source) {
    let s = String(source ?? "").replace(/\$/g, "").replace(/\{\s*,\s*\}/g, ",").replace(/\\%/g, "%").replace(/\\[,;:! ]|~|\\q?quad(?![A-Za-z])|[\u00A0\u202F\u2009]/g, " ").replace(/\\(?:left|right|displaystyle|[bB]igg?[lr]?|limits)(?![A-Za-z])/g, "").replace(/[−–]/g, "-").replace(/\\(?:cdot|times|ast)(?![A-Za-z])|[×·∙]/g, "*").replace(/\\div(?![A-Za-z])|÷/g, "/").replace(/\\(?:leqslant|leq|le)(?![A-Za-z])|<=/g, "≤").replace(/\\(?:geqslant|geq|ge)(?![A-Za-z])|>=/g, "≥").replace(/\\lt(?![A-Za-z])/g, "<").replace(/\\gt(?![A-Za-z])/g, ">").replace(/\\infty(?![A-Za-z])/g, "∞").replace(/\\in(?![A-Za-z])/g, "∈").replace(/\\([{}])/g, "$1").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (d) => `^${[...d].map((c) => UPPER.indexOf(c)).join("")}`).replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, (d) => `_${[...d].map((c) => LOWER.indexOf(c)).join("")}`).replace(/\\[dtc]?frac\s*(\d)\s*(\d)/g, "(($1)/($2))").replace(new RegExp("(^|[^\\\\\\p{L}])(alpha|beta|gamma|lambda|theta|sigma|mu)(?!\\p{L})", "gu"), (all, before, name) => before + GREEK2[name]).replace(/\\([A-Za-z]+)/g, (all, name) => GREEK2[name] ?? (/^(?:[dtc]?frac|sqrt|text|mathrm|mathbb|operatorname)$/.test(name) ? all : ` ${name}`));
    for (let k = 0; k < 12 && s.includes("{"); k++) {
      const before = s;
      s = s.replace(/\\[dtc]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "(($1)/($2))").replace(/\\sqrt\s*\{([^{}]*)\}/g, " sqrt($1)").replace(/_\{\s*([\p{L}\p{N}]+)\s*\}/gu, "_$1").replace(/\\(?:text|mathrm|mathbb|operatorname)\s*\{([^{}]*)\}/g, " $1 ").replace(/\^\{([^{}]*)\}/g, "^($1)");
      if (s === before) s = s.replace(/\{([^{}]*)\}/g, "($1)");
    }
    return s.replace(/\s+/g, " ").trim();
  }
  var FUNCTIONS = { exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs };
  var CONSTANTS = { e: Math.E, "π": Math.PI, pi: Math.PI };
  function formula(source, names = ["x"], given = {}) {
    const words = [...Object.keys(FUNCTIONS), ...names, ...Object.keys(given), ...Object.keys(CONSTANTS)].sort((a, b) => b.length - a.length);
    const tokens = [];
    let s = plainMaths(source);
    while (s = s.trimStart()) {
      const number3 = /^(?:\d{1,3}(?: \d{3})+(?!\d)|\d+)(?:[.,]\d+)?/.exec(s);
      const word = number3 ? null : words.find((w) => s.startsWith(w) && !/^_\w/.test(s.slice(w.length)));
      if (number3) {
        tokens.push({ v: Number(number3[0].replace(/ /g, "").replace(",", ".")) });
        s = s.slice(number3[0].length);
      } else if (word) {
        tokens.push({ name: word });
        s = s.slice(word.length);
      } else if (/^[-+*/^()[\]|%]/.test(s)) {
        tokens.push({ op: s[0] === "[" ? "(" : s[0] === "]" ? ")" : s[0] });
        s = s.slice(1);
      } else throw new Error(`not a formula: ${s}`);
    }
    let at2 = 0, open = 0;
    const op = (c) => tokens[at2] && tokens[at2].op === c;
    const starts = () => {
      const t = tokens[at2];
      return !!t && ("v" in t || !!t.name || t.op === "(" || t.op === "|" && !open);
    };
    const need = (c) => {
      if (!op(c)) throw new Error(`${c} missing`);
      at2++;
    };
    const sum = () => {
      let a = product2();
      while (op("+") || op("-")) {
        const minus = op("-");
        at2++;
        const l = a, r = product2();
        a = minus ? (e) => l(e) - r(e) : (e) => l(e) + r(e);
      }
      return a;
    };
    const product2 = () => {
      let a = signed();
      for (; ; ) {
        const l = a;
        if (op("*")) {
          at2++;
          const r = signed();
          a = (e) => l(e) * r(e);
        } else if (op("/")) {
          at2++;
          const r = signed();
          a = (e) => l(e) / r(e);
        } else if (starts()) {
          const r = power();
          a = (e) => l(e) * r(e);
        } else return a;
      }
    };
    const signed = () => {
      if (op("-")) {
        at2++;
        const r = signed();
        return (e) => -r(e);
      }
      if (op("+")) {
        at2++;
        return signed();
      }
      return power();
    };
    const power = () => {
      const base = tokens[at2] && tokens[at2].name === "e", a = atom2();
      if (!op("^")) return a;
      at2++;
      const bare4 = base && !op("(");
      let b = signed();
      while (bare4 && starts()) {
        const l = b, r = power();
        b = (e) => l(e) * r(e);
      }
      return (e) => a(e) ** b(e);
    };
    const atom2 = () => {
      const t = tokens[at2++];
      if (!t) throw new Error("unfinished");
      let a;
      if ("v" in t) a = () => t.v;
      else if (t.name && FUNCTIONS[t.name]) {
        const f = FUNCTIONS[t.name];
        let inside2;
        if (op("(")) {
          at2++;
          inside2 = sum();
          need(")");
        } else {
          inside2 = power();
          while (starts() && !FUNCTIONS[tokens[at2].name]) {
            const l = inside2, r = power();
            inside2 = (e) => l(e) * r(e);
          }
        }
        a = (e) => f(inside2(e));
      } else if (t.name) a = names.includes(t.name) ? (e) => e[t.name] : () => given[t.name] ?? CONSTANTS[t.name];
      else if (t.op === "(") {
        const was = open;
        open = 0;
        const inside2 = sum();
        open = was;
        need(")");
        a = inside2;
      } else if (t.op === "|") {
        open++;
        const inside2 = sum();
        open--;
        need("|");
        a = (e) => Math.abs(inside2(e));
      } else throw new Error(`unexpected ${t.op}`);
      if (op("%")) {
        at2++;
        const l = a;
        a = (e) => l(e) / 100;
      }
      return a;
    };
    const out = sum();
    if (at2 < tokens.length) throw new Error("something left");
    return out;
  }
  var gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  function readNumber(raw, lang = "fr") {
    const text = String(raw ?? "").trim();
    if (!text) return null;
    const s = plainMaths(text), fr2 = lang === "fr";
    const f = /^([-+]?)\(*([-+]?)(\d+)\)*\s*\/\s*\(*(\d+)\)*$/.exec(s);
    if (f && Number(f[4])) {
      const n = Number(f[3]) * (f[1] === "-" !== (f[2] === "-") ? -1 : 1), d = Number(f[4]);
      return { v: n / d, n, d, md: fraction2(n, d) };
    }
    const m = /^([-+]?)\s*(\d{1,3}(?:[ ']\d{3})+|\d*)(?:([.,])(\d+))?\s*(%?)$/.exec(!fr2 && /^[-+]?[1-9]\d{0,2}(?:,\d{3})+(?![\d,])/.test(s) ? s.replace(/,/g, "") : s);
    if (m && (m[2] || m[4])) {
      const whole2 = m[2].replace(/[ ']/g, "") || "0", v = Number(`${m[1] === "-" ? "-" : ""}${whole2}${m[4] ? `.${m[4]}` : ""}`);
      const shown = `${whole2}${m[4] ? `${fr2 ? "," : "."}${m[4]}` : ""}`;
      return { v: m[5] ? v / 100 : v, percent: !!m[5], md: `${m[1] === "-" ? `$-${shown.replace(",", "{,}")}$` : shown}${m[5] ? fr2 ? " %" : "%" : ""}` };
    }
    const e = /^([-+]?\d+(?:[.,]\d+)?)[eE]([-+]?\d+)$/.exec(s);
    if (e) return { v: Number(`${e[1].replace(",", ".")}e${e[2]}`), md: `$${e[1].replace(/[.,]/, fr2 ? "{,}" : ".")} \\times 10^{${Number(e[2])}}$` };
    if (/^[-+]?\s*(?:∞|inf(?:inity|ini)?|oo)$/i.test(s)) return { v: s[0] === "-" ? -Infinity : Infinity, md: s[0] === "-" ? "$-\\infty$" : "$+\\infty$" };
    try {
      const v = formula(text, [])({});
      return Number.isFinite(v) ? { v, md: `$${text.replace(/\$/g, "")}$` } : null;
    } catch {
      return null;
    }
  }
  var fraction2 = (n, d) => d === 1 ? number2(n) : `$${n < 0 ? "-" : ""}\\frac{${Math.abs(n)}}{${d}}$`;
  function product(list3, lang) {
    if (list3.some((x) => x.d) && list3.every((x) => x.d || Number.isInteger(x.v))) {
      const n = list3.reduce((s, x) => s * (x.d ? x.n : x.v), 1), d = list3.reduce((s, x) => s * (x.d || 1), 1), g = gcd(n, d) || 1;
      return { v: n / d, n: n / g, d: d / g, md: fraction2(n / g, d / g) };
    }
    const v = tidy(list3.reduce((s, x) => s * x.v, 1));
    return { v, md: number2(v, lang) };
  }
  var near = (v) => {
    const r = tidy(v);
    return Math.abs(r - Number(r.toFixed(4))) < 1e-9;
  };
  var commonStep = (gaps) => gaps.map((g) => Math.round(g * 1e4)).reduce((a, b) => gcd(a, b), 0) / 1e4;
  function number2(v, lang = "fr", digits = 0) {
    let r = tidy(v);
    if (!Number.isFinite(r)) return r > 0 ? "$+\\infty$" : "$-\\infty$";
    r = Math.abs(r) >= 0.01 || r === 0 ? Number(r.toFixed(digits || (Math.abs(r) >= 100 && !near(r) ? 2 : 4))) : Number(r.toPrecision(2));
    let s = String(Math.abs(r));
    if (s.includes("e")) s = Math.abs(r) < 1 ? Math.abs(r).toFixed(10).replace(/0+$/, "") : String(Math.round(Math.abs(r)));
    if (lang === "fr") s = s.replace(".", ",");
    return r < 0 ? `$-${s.replace(",", "{,}")}$` : s;
  }
  function exact(v, lang = "fr") {
    const r = tidy(v), bare4 = (s) => s.replace(/^\$|\$$/g, "").replace(/^(\d+),(\d)/, "$1{,}$2");
    const short = near(r);
    if (!short) for (let d = 3; d <= 200; d++) {
      const n = Math.round(r * d);
      if (n && Math.abs(n) < 1e4 && Math.abs(r - n / d) < 1e-9 * Math.max(1, Math.abs(r))) {
        const md2 = fraction2(n, d);
        return { md: md2, tex: bare4(md2), sign: "=" };
      }
    }
    const md = number2(r, lang);
    return short ? { md, tex: bare4(md), sign: "=" } : { md: `$\\approx ${bare4(md)}$`, tex: bare4(md), sign: "\\approx" };
  }
  function graduate(low, high, { parts: parts2 = 6, zero = true, whole: whole2 = false } = {}) {
    if (zero) {
      low = Math.min(0, low);
      high = Math.max(0, high);
    }
    if (!(high > low)) high = low + 1;
    const raw = (high - low) / parts2, p = 10 ** Math.floor(Math.log10(raw));
    let step = tidy([1, 2, 5, 10].find((k) => k * p >= raw * 0.999) * p);
    if (whole2) step = Math.max(1, Math.round(step));
    const first = Math.floor(tidy(low / step)), last = Math.ceil(tidy(high / step));
    return { from: tidy(first * step), to: tidy(last * step), step, ticks: Array.from({ length: last - first + 1 }, (_, k) => tidy((first + k) * step)) };
  }
  function graduateFractions(values) {
    const parts2 = values.filter((x) => x.d && x.d > 1);
    if (!parts2.length || values.some((x) => !x.d && !Number.isInteger(x.v))) return null;
    const den = parts2.reduce((s, x) => s * x.d / gcd(s, x.d), 1);
    const top = Math.max(...values.map((x) => Math.round(x.v * den)));
    if (den > 120 || top > 30 || values.some((x) => x.v < 0)) return null;
    const by = [1, 2, 5, 10].find((k) => top / k <= 10), last = Math.ceil(top / by);
    return { from: 0, to: last * by / den, step: by / den, den, by, ticks: Array.from({ length: last + 1 }, (_, k) => k * by / den) };
  }

  // src/js/graph.js
  var GRAPH_NAMES = "graphs?|graphes?|graphiques?|charts?|plots?";
  var DRAWN_NAMES = `plantuml|puml|uml|${GRAPH_NAMES}`;
  var FENCE2 = new RegExp(`^\\s*\`\`\`[ \\t]*(?:${GRAPH_NAMES})(?![\\p{L}\\p{N}_-])[ \\t]*([^\\n]*)\\n([\\s\\S]*?)(?:\`\`\`\\s*)?$`, "iu");
  function graphSource(md) {
    const m = FENCE2.exec(String(md || ""));
    return m ? `${m[1].trim() ? `type: ${m[1].trim()}
` : ""}${m[2]}` : null;
  }
  function graphLines(source) {
    return String(source || "").split("\n").map((l) => l.trim()).filter((l) => l && !/^type\s*[:=]/i.test(l)).map((l) => `- ${l}`).join("\n");
  }
  var bare = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/’/g, "'").replace(/[\s_]+/g, " ").trim();
  var TYPES = [
    ["automaton", /automat|^(?:n?afn|n?afd|afnd|nfa|dfa|ndfa|fsm|e nfa)\b|state (?:machine|diagram|graph)|transition (?:graph|diagram)|(?:graphe|diagramme) (?:de|des) (?:transitions?|etats)/],
    ["cdf", /^(?:cdf|(?:fonction de )?repartition|(?:cumulative )?distribution(?: function)?|step ?(?:function|graph|chart|plot)?|escalier|staircase)$/],
    ["tree", /tree|arbre|^ast$|branch/],
    ["histogram", /^histo/],
    ["cumulative", /cumul|ogive/],
    ["bars", /^(?:bars?|batons?|barres?|bar ?(?:chart|graph|plot|diagram)|(?:diagramme|graphique) (?:en|a) (?:batons?|barres?)|columns?|column chart|tuyaux d'orgue|sticks?|stick ?(?:chart|diagram|plot))$/],
    ["line", /^(?:lines?|line ?(?:chart|graph|plot)|polygone?(?: .*)?|evolution|serie chronologique|time series)$/],
    ["curve", /^(?:curves?|courbes?|functions?|fonctions?|plot|densit[ey]s?(?: .*)?)$/],
    ["scatter", /scatter|nuage|^points?$/],
    ["pie", /^pie|camembert|circulaire|secteurs/],
    ["box", /^box|moustache|^boite/],
    ["venn", /venn|ensembles|^sets?$/],
    ["lp", /^(?:lp|pl)$|linear prog|programmation lin|programme lin|methode graphique|graphical|^region/],
    ["gantt", /gantt|planning|schedule|ordonnancement/],
    ["network", /network|reseau|^graphe?s?$|pert|mpm|^flows?$|flot|digraph|^cpm$/],
    ["timing", /timing|chronogramme|waveform/],
    ["circuit", /circuit|logigramme|gates?$|portes/]
  ];
  var KEYS = {
    title: /^(?:title|titre|nom|name)$/,
    scale: /^(?:scale|echelle)$/,
    x: /^(?:x|axe (?:des )?x|x[ -]axis|abscisses?|axe horizontal|horizontal(?: axis)?)$/,
    y: /^(?:y|axe (?:des )?y|y[ -]axis|ordonnees?|axe vertical|vertical(?: axis)?)$/,
    polygon: /^(?:frequency )?polygone?$/,
    median: /^mediane?$/,
    falling: /^(?:decreasing|falling|decroissante?s?)$/,
    mean: /^(?:mean(?: point)?|moyenne|point moyen)$/,
    regression: /^(?:regression|least squares|moindres carres)$/,
    line: /^(?:line|droite|asymptote)s?$/,
    point: /^points?$/,
    shade: /^(?:shade|shaded|hachures?|hachurer?|zone|surface|area)$/,
    letters: /^(?:letters?|lettres?)$/,
    given: /^(?:given|params?|parameters?|parametres?|avec|with)$/,
    products: /^(?:products?|produits?)$/,
    sets: /^(?:sets?|ensembles?)$/,
    level: /^(?:level(?: line)?|(?:droite de )?niveau)$/,
    path: /^(?:(?:simplex )?path|chemin(?: du simplexe)?|bold|gras|critical path|chemin critique)$/,
    critical: /^(?:critical|critiques?|critical tasks|taches critiques)$/,
    one: /^(?:(?:one|single)(?: (?:row|line|bar))?|une (?:seule )?ligne|rows?|lignes?)$/,
    initial: /^(?:initial(?: states?)?|start(?: states?)?|etats? initia(?:l|ux)|initiale?|depart|debut)$/,
    final: /^(?:finals?(?: states?)?|accept(?:ing|s)?(?: states?)?|etats? (?:final|finaux|finals|acceptants?|accepteurs?|terminal|terminaux)|finaux|finales?|acceptants?|terminaux)$/,
    marks: /^(?:marks?|marques?)$/,
    corners: /^(?:corners?|vertices|vertex|sommets?)$/,
    max: /^(?:max(?:imi[sz]er?)?|maximum)$/,
    min: /^(?:min(?:imi[sz]er?)?|minimum)$/,
    window: /^(?:window|fenetre|(?:x )?range|interval(?:le)?)$/,
    bits: /^(?:bits?|message|(?:suite|sequence|bit sequence)(?: binaire)?)$/,
    inputs: /^(?:inputs?|entrees?)$/,
    outputs: /^(?:outputs?|sorties?)$/
  };
  var OPTIONS = {
    bars: ["x", "y"],
    line: ["x", "y"],
    histogram: ["x", "y", "polygon"],
    cumulative: ["x", "y", "median", "falling"],
    cdf: ["x", "y"],
    curve: ["x", "y", "shade", "point", "line", "given", "letters", "window"],
    scatter: ["x", "y", "line", "regression", "mean"],
    tree: ["products"],
    pie: [],
    box: ["x"],
    venn: ["sets", "shade"],
    lp: ["x", "y", "max", "min", "corners", "point", "level", "path"],
    network: ["path", "marks"],
    automaton: ["initial", "final", "path"],
    gantt: ["x", "critical", "one"],
    timing: ["x", "bits"],
    circuit: ["inputs", "outputs"]
  };
  var yes = (s) => /^(?:yes|oui|true|vrai|1|on|both|les deux)$/.test(bare(s));
  var MATHS = new RegExp("\\\\[A-Za-z]|[_^=<>≤≥∩∪]|^\\p{L}['′’]*$|^\\p{Lu}['′’]*\\d*$|^\\p{L}\\([^()]*\\)$|^[-+*/(){}[\\].,;:|&!%]$|^\\p{Lu}{2}$", "u");
  var OPERATOR = /^(?:max|min|exp|ln|log|sin|cos|tan|lim|sup|inf|[Cc]ard|det|dim|mod|pgcd|ppcm|gcd|lcm|Var|Cov|Bin|Poiss|Bern|frac|dfrac|overline|bar|text|mathcal|mathbb|mathrm)$/;
  var SMALL_WORD = /^(?:en|de|du|la|le|les|un|une|of|in|to|by|per|par|et|ou|or|and|sur|on|si|if|au|aux|à|the|au[- ]moins)$/i;
  var GREEK_NAME = /(^|[^\\\p{L}])(alpha|beta|gamma|lambda|theta|sigma|epsilon|mu|omega|delta)(?![\p{L}{])/gu;
  var GREEK_ALONE = /^(?:alpha|beta|gamma|lambda|theta|sigma|epsilon|mu|omega|delta)$/;
  var FUNCTION_NAME = /(^|[^\\\p{L}{])(max|min|exp|ln|log|sin|cos|tan)(?![\p{L}}])/gu;
  var inText = (s) => s.replace(new RegExp("(\\\\[A-Za-z]+(?:\\s*\\{[^{}]*\\})?)|\\p{L}{2,}\\d*", "gu"), (w, command) => command || OPERATOR.test(w) || new RegExp("^(?:[a-c]+|\\p{Lu}+\\d*|.{2}\\d*)$", "u").test(w) && !/^(?:id|nb)\d*$/.test(w) || !new RegExp("^\\p{L}\\p{Ll}+\\d*$", "u").test(w) ? w : `\\text{${w}}`);
  var tidyMaths = (s) => inText(s.trim().replace(GREEK_NAME, "$1\\$2").replace(FUNCTION_NAME, "$1\\$2")).replace(/_(\d{2,}|[i-n]{2}(?![A-Za-z]))/g, "_{$1}").replace(/(\d),(?=\d)/g, "$1{,}").replace(/<=|≤/g, "\\leq ").replace(/>=|≥/g, "\\geq ").replace(/!=|≠/g, "\\neq ").replace(/∩/g, "\\cap ").replace(/∪/g, "\\cup ").replace(/(\d) ?\* ?(?=[\p{L}\d\\(])/gu, "$1 \\times ").replace(/(^|[^\\])%/g, "$1\\%").replace(/(\\(?:leq|geq|neq|cap|cup) ) +/g, "$1");
  function mixed(s) {
    const tokens = [];
    let depth = 0;
    for (const c of s) {
      if (/\s/.test(c) && !depth) {
        tokens.push("");
        continue;
      }
      if (!tokens.length) tokens.push("");
      tokens[tokens.length - 1] += c;
      if (/[([{]/.test(c)) depth++;
      else if (/[)\]}]/.test(c) && depth) depth--;
    }
    const wordy = (t) => {
      const w = t.replace(/[,.;:!?]+$/, "");
      return !/\\/.test(w) && (SMALL_WORD.test(w) || /^[\p{L}'’-]{3,}$/u.test(w) && !OPERATOR.test(w) && !GREEK_ALONE.test(w) && !new RegExp("^\\p{Lu}+$", "u").test(w) && !/^[a-c]+$/.test(w));
    };
    const kinds = tokens.map((t) => !t ? "" : wordy(t) || new RegExp("^\\((?:[^()]*\\s)?(?:[^\\d\\s()=]{1,3}|[^()]*\\p{L}{3,}[^()]*)\\)$", "u").test(t) && !/[\\_^=]/.test(t) ? "w" : "m");
    if (!kinds.includes("w") || !tokens.some((t, k) => kinds[k] === "m" && (/\\[A-Za-z]|[_^=<>≤≥∩∪]/.test(t) || /^[b-xz]$/.test(t) || t === "y" && (k === tokens.length - 1 || tokens[k + 1][0] === "(")))) return null;
    const out = [];
    tokens.forEach((t, k) => {
      if (!t) return;
      const last = out[out.length - 1];
      if (last && kinds[k] === "m" && last.m) last.text += ` ${t}`;
      else out.push({ m: kinds[k] === "m", text: t });
    });
    return out.map((o) => {
      if (!o.m) return o.text;
      const end = /\s*[,;:.]+$/.exec(o.text), body = end ? o.text.slice(0, -end[0].length) : o.text;
      return /[\p{L}\d]/u.test(body) ? `$${tidyMaths(body)}$${end ? end[0] : ""}` : o.text;
    }).join(" ");
  }
  function named(raw) {
    const s = String(raw || "").trim().replace(/^"(.*)"$/, "$1").replace(/\\\((.*?)\\\)/g, "$$$1$$");
    if (/^\\?\$$/.test(s)) return "`$`";
    if (s === "*") return "`*`";
    if (!s || s.includes("$")) return s;
    const rule = new RegExp("^(\\p{Lu}\\d*['′’]?|<[^<>]+>)\\s*(?:->|→|::=)\\s*(\\S.*)$", "u").exec(s);
    if (rule) return `$${inText(rule[1])} \\to ${inText(rule[2].replace(/ε/g, "\\varepsilon ")).replace(/\|/g, "\\mid ")}$`;
    if (new RegExp("^(?:\\p{Lu}\\d*['′’]?|id\\d*|num\\d*)(?:_\\w+)?\\.\\p{Ll}+$", "u").test(s)) return `$${s.replace(/^(id|num)\d*/, "\\text{$&}").replace(new RegExp("\\.(\\p{Ll}{2,})$", "u"), ".\\text{$1}")}$`;
    const signed = /^(\S(?:.*\S)?)\s*\(\s*([-+*/=%<>!&|^.:]{1,3}|=?\[ ?\]=?|[^\p{L}\d\s()])\s*\)$/u.exec(s);
    if (signed) return `${named(signed[1])} (\`${signed[2]}\`)`;
    const unit = new RegExp("^(\\p{L}(?:_\\w+)?) (\\([^()]*\\))$", "u").exec(s);
    if (unit) return `$${unit[1]}$ ${unit[2]}`;
    if (GREEK_ALONE.test(s)) return `$\\${s}$`;
    const both = mixed(s);
    if (both) return both;
    if (!MATHS.test(s) || new RegExp("\\p{L}{4,} \\p{L}{3,}", "u").test(s.replace(/\\\w+(?:\{[^{}]*\})?/g, ""))) return s;
    return `$${/^[{}]$/.test(s) ? `\\${s}` : tidyMaths(s)}$`;
  }
  function pair(line) {
    const m = /^(.*\S)\s*:\s*(\S.*)$/.exec(line.trim()) || /^(.*\S)\s*=\s*([-+]?[\d.,/ ]+%?)$/.exec(line.trim());
    return m && { label: m[1].trim(), value: m[2].trim() };
  }
  function parts(text) {
    const s = String(text).trim().replace(/^\((.*)\)$/, "$1");
    return (s.includes(";") ? s.split(";") : /,\s/.test(s) ? s.split(/,\s+/) : /^[^,]+\.\d+,|,[^,]*\.\d/.test(s) ? s.split(",") : [s]).map((p) => p.trim()).filter(Boolean);
  }
  var numbersOf = (text, lang) => {
    const list3 = parts(text).map((p) => readNumber(p, lang));
    return list3.length && list3.every(Boolean) ? list3 : null;
  };
  function amount(raw, lang) {
    const s = String(raw || "").replace(/≈|\\(?:approx|simeq)(?![A-Za-z])|~/g, " ").trim(), unit = new RegExp("^([-+]?[\\d\\s.,/]*\\d)\\s*(?:€|\\\\?\\$|°C?|\\p{L}{1,10}(?:\\/\\p{L}{1,4})?)$", "u").exec(s);
    return readNumber(s, lang) || unit && readNumber(unit[1], lang);
  }
  function interval(raw, lang) {
    const s = plainMaths(raw).replace(/^(?:classe|class)\s+/i, "");
    const inside2 = /^[[\](]\s*(.+?)\s*[[\])]$/.exec(s);
    let ends = null, m;
    if (inside2) {
      const t = inside2[1];
      ends = t.includes(";") ? t.split(";") : /,\s/.test(t) ? t.split(/,\s+/) : t.split(",").length === 2 ? t.split(",") : null;
    } else if (m = /^(?:de |from |entre |between )?(-?\d[\d.,]*)\s*(?:-|à|a|to|et|and)\s*(-?\d[\d.,]*)$/i.exec(s)) ends = [m[1], m[2]];
    else if (m = /^(?:moins de|less than|under|<)\s*(-?\d[\d.,]*)$/i.exec(s)) ends = ["-∞", m[1]];
    else if ((m = /^(?:plus de|more than|over|>)\s*(-?\d[\d.,]*)$/i.exec(s)) || (m = /^(-?\d[\d.,]*)\s*(?:et plus|and more|\+)$/i.exec(s))) ends = [m[1], "+∞"];
    const n = ends && ends.length === 2 ? ends.map((e) => readNumber(e, lang)) : null;
    return n && n.every(Boolean) && n[0].v < n[1].v ? n.map((e) => e.v) : null;
  }
  var STATES = /^\s*(?:(?:[ée]tats? )?(?:initia(?:l|ux)|fina(?:l|ux|ls))(?: states?)?\s*:|\[\*\]\s*-{1,2}>)/i;
  var DELTA = /^\s*(?:δ|\\delta|delta)\s*\(\s*(.+)\s*,\s*([^,()]+?)\s*\)\s*=\s*(.+)$/;
  function guessType(lines) {
    const has2 = (re) => lines.some((l) => re.test(l));
    if (has2(/^\s*(?:max|min)\w*\s*[:=]?\s.*[xy]/i) && has2(/<=|>=|≤|≥|\\leq?|\\geq?/)) return "lp";
    if (has2(/^\s*\S+\s*(?:-{1,2}>|--)\s*\S+/) || has2(DELTA)) return has2(STATES) || has2(DELTA) ? "automaton" : "network";
    if (has2(new RegExp("^\\s*\\p{L}\\w*\\s*\\(\\s*\\p{L}\\s*\\)\\s*=|^\\s*y\\s*=", "u"))) return "curve";
    const data = lines.map(pair).filter(Boolean);
    if (data.length && data.every((r) => /^[01](?:[ ,]*[01]){3,}$/.test(r.value))) return "timing";
    if (data.length && data.filter((r) => interval(r.label, "fr")).length * 2 > data.length) return "histogram";
    if (lines.some((l, k) => k && /^\s+\S/.test(l) && !/^\s/.test(lines[0]))) return "tree";
    if (!data.length && lines.length > 2 && lines.every((l) => numbersOf(l, "fr")?.length === 2)) return "scatter";
    return "bars";
  }
  function parseGraph2(source, lang = "fr") {
    const lines = String(source || "").replace(/\r\n?/g, "\n").replace(/\t/g, "    ").split("\n").map((l) => l.trimEnd()).filter((l) => l.trim() && !/^\s*(?:#(?!\S)|\/\/|%%)/.test(l));
    let kind = "";
    const rest = lines.filter((l) => {
      const m = /^\s*(?:type|kind|genre)\s*[:=]\s*(.+)$/i.exec(l);
      if (!m) return true;
      const said2 = bare(m[1].replace(/["'.]/g, " "));
      kind = kind || (TYPES.find(([, re]) => re.test(said2)) || [""])[0];
      return false;
    });
    if (!kind && rest.length > 1 && !/^\s/.test(rest[0]) && !/[:=;[\](){}$\\\d]|-[->]/.test(rest[0])) {
      const said2 = bare(rest[0].replace(/["'.]/g, " "));
      kind = (TYPES.find(([, re]) => re.test(said2)) || [""])[0];
      if (kind) rest.shift();
    }
    if (!rest.length) return null;
    if (!kind) kind = guessType(rest);
    else if (kind === "network" && rest.some((l) => STATES.test(l))) kind = "automaton";
    const model = { kind, title: "", scale: "", x: { label: "" }, y: { label: "" }, options: {}, skipped: [], warnings: [] };
    const allowed = ["title", "scale", ...OPTIONS[kind]];
    const data = [];
    for (const l of rest) {
      const m = /^\s*([\p{L}][\p{L} '’-]{0,24}?)\s*:\s*(.*)$/u.exec(l), key2 = m && allowed.find((k) => KEYS[k].test(bare(m[1])));
      if (!key2) {
        data.push(l);
        continue;
      }
      const value = m[2].trim();
      if (key2 === "title" || key2 === "scale") model[key2] = value.replace(/^"(.*)"$/, "$1").replace(/[.\s]+$/, "");
      else if (key2 === "x" || key2 === "y") model[key2].label = named(value);
      else (model.options[key2] = model.options[key2] || []).push(value);
    }
    model.has = (k) => !!model.options[k] && yes(model.options[k][0]);
    try {
      if (READ[kind](model, data, lang) === false) return null;
    } catch {
      return null;
    }
    return model;
  }
  function readBars(m, lines, lang) {
    m.rows = [];
    for (const l of lines) {
      const r = pair(l), v = r && amount(r.value, lang);
      if (!v || !Number.isFinite(v.v)) {
        m.skipped.push(l.trim());
        continue;
      }
      const at2 = readNumber(r.label, lang);
      m.rows.push({ label: at2 && Number.isFinite(at2.v) ? at2.md : named(r.label), at: at2 && Number.isFinite(at2.v) ? at2.v : null, value: v });
    }
    if (!m.rows.length) return false;
    m.numeric = m.rows.every((r) => r.at !== null) && new Set(m.rows.map((r) => r.at)).size === m.rows.length;
    if (m.numeric) {
      m.rows.sort((a, b) => a.at - b.at);
      const low = m.rows[0].at, high = m.rows[m.rows.length - 1].at, whole2 = m.rows.every((r) => Number.isInteger(r.at)), zero = low >= 0 && low <= (high - low) * 0.6, range = high - (zero ? 0 : low);
      Object.assign(m.x, graduate(low, high, { zero, whole: whole2, parts: whole2 && range <= 16 ? Math.max(range, 1) : 7 }));
    }
    Object.assign(m.y, heights(m.rows.map((r) => r.value)));
    if (/P\s*\(|\bp_?i\b|probab/i.test(m.y.label)) addUp(m, m.rows.map((r) => r.value), lang);
  }
  var heights = (values) => graduateFractions(values) || { ...graduate(Math.min(...values.map((x) => x.v)), Math.max(...values.map((x) => x.v)), { parts: 6 }), percent: values.every((x) => x.percent) };
  function mark(axis, t, lang) {
    if (axis.names && axis.names.has(t)) return axis.names.get(t);
    if (axis.den) {
      const k = Math.round(t * axis.den);
      return k === axis.den ? "1" : k ? fraction2(k, axis.den) : "0";
    }
    return axis.percent ? `${number2(t * 100, lang)}${lang === "fr" ? " %" : "%"}` : number2(t, lang);
  }
  var onAxis = (v, axis) => axis.den && v.d && v.d !== axis.den && v.v && v.v !== 1 ? `$${v.md.replace(/\$/g, "")} = \\frac{${Math.round(v.v * axis.den)}}{${axis.den}}$` : v.md;
  function addUp(m, values, lang) {
    const sum = values.reduce((s, x) => s + x.v, 0);
    if (sum > 1.011) m.warnings.push(lang === "fr" ? `La somme des probabilités fait ${number2(sum, lang)}, et non 1.` : `The probabilities add up to ${number2(sum, lang)}, not 1.`);
  }
  function readClasses(m, lines, lang) {
    m.rows = [];
    for (const l of lines) {
      const r = pair(l), at2 = r && interval(r.label, lang), v = r && amount(r.value, lang);
      if (!at2 || !v || !(v.v >= 0)) {
        m.skipped.push(l.trim());
        continue;
      }
      m.rows.push({ a: at2[0], b: at2[1], value: v });
    }
    m.rows.sort((p, q) => p.a - q.a);
    const { rows } = m, last = rows.length - 1;
    if (last > 0) {
      if (rows[0].a === -Infinity) {
        rows[0].a = tidy(rows[0].b - (rows[1].b - rows[1].a));
        rows[0].open = true;
      }
      if (rows[last].b === Infinity) {
        rows[last].b = tidy(rows[last].a + (rows[last - 1].b - rows[last - 1].a));
        rows[last].open = true;
      }
    }
    if (!rows.length || rows.some((r) => !Number.isFinite(r.a) || !Number.isFinite(r.b)) || rows.some((r, k) => k && r.a < rows[k - 1].b - 1e-9)) return false;
    m.bounds = [...new Set(rows.flatMap((r) => [r.a, r.b]))];
    Object.assign(m.x, { from: m.bounds[0], to: m.bounds[m.bounds.length - 1], ticks: m.bounds, list: true });
    m.total = tidy(rows.reduce((s, r) => s + r.value.v, 0));
    m.shares = Math.abs(m.total - 1) < 0.02 || rows.every((r) => r.value.percent) || Math.abs(m.total - 100) < 0.5 && /%|fr[ée]q|f_i/i.test(m.y.label);
    return true;
  }
  function readHistogram(m, lines, lang) {
    if (!readClasses(m, lines, lang)) return false;
    const widths = m.rows.map((r) => tidy(r.b - r.a)), told = /densit|d_?i\b|corrig/i.test(m.y.label);
    m.unequal = widths.some((w) => Math.abs(w - widths[0]) > 1e-9);
    m.divided = m.unequal && !(told && !m.shares && m.rows.some((r) => !Number.isInteger(r.value.v)));
    m.rows.forEach((r, k) => {
      r.width = widths[k];
      r.height = m.divided ? tidy(r.value.v * (r.value.percent ? 100 : 1) / widths[k]) : r.value.v;
    });
    if (m.divided && !told) m.y.label = m.shares ? "$\\frac{f_i}{a_i}$" : "$d_i = \\frac{n_i}{a_i}$";
    Object.assign(m.y, m.divided ? graduate(0, Math.max(...m.rows.map((r) => r.height))) : heights(m.rows.map((r) => r.value)));
  }
  function nameOfF(m) {
    const plain = (s) => s.replace(/\$/g, "").replace(/\\(?:left|right)(?![A-Za-z])/g, "").trim(), y = plain(m.y.label);
    const own = new RegExp("^(?:\\\\math\\w+\\{\\s*P\\s*\\}|[Pp])\\s*\\(\\s*(\\p{L})\\s*=[^<>≤≥]*\\)$", "u").exec(y);
    if (!y || own || new RegExp("^(?:p(?:_\\{?\\w+\\}?)?|p\\s*\\(\\s*\\p{Ll}(?:_\\{?\\w+\\}?)?\\s*\\)|probabilit(?:[ée]s?|y|ies))$", "iu").test(y)) m.y.label = own && new RegExp("\\p{Lu}", "u").test(own[1]) ? `$F_${own[1]}(x)$` : "$F(x)$";
    const of = new RegExp("(?:\\(|≤|<=|\\\\leq?(?:slant)?(?![A-Za-z]))\\s*(\\p{Ll})\\s*\\)$", "u").exec(plain(m.y.label));
    if (of && new RegExp("^(?:\\p{L}(?:_\\{?\\w+\\}?)?)?$", "u").test(plain(m.x.label))) m.x.label = `$${of[1]}$`;
  }
  function nameOfTotal(m) {
    const y = m.y.label, letter = /^\$?([nf])(_\{?\w+\}?)?\$?$/.exec(y), word = /^((?:effectif|fr[ée]quence)(s?))(?=$| \()/i.exec(y), en2 = /^(count|frequenc(?:y|ies)|number)(?=s?(?:$| \())/i.exec(y);
    if (letter) m.y.label = `$${letter[1].toUpperCase()}${letter[2] || "_i"}$`;
    else if (word) m.y.label = `${word[1]} cumulé${/^f/i.test(word[1]) ? "e" : ""}${word[2]}${y.slice(word[1].length)}`;
    else if (en2) m.y.label = `Cumulative ${y.charAt(0).toLowerCase()}${y.slice(1)}`;
  }
  function readCumulative(m, lines, lang) {
    if (!readClasses(m, lines, lang)) return false;
    nameOfTotal(m);
    const values = m.rows.map((r) => r.value.v), unit = m.rows.every((r) => r.value.percent) ? 1 : m.shares ? m.total : 0;
    const rising = values.length > 2 && values.every((v, k) => !k || v >= values[k - 1]) && (Math.abs(values[values.length - 1] - 1) < 5e-3 || Math.abs(values[values.length - 1] - 100) < 0.05 && /%/.test(m.y.label));
    let sum = 0;
    const up = values.map((v) => rising ? v : sum = tidy(sum + v));
    m.total = up[up.length - 1];
    m.percent = !!unit && m.rows.every((r) => r.value.percent);
    const points = (list3) => list3.map(([x, y]) => ({ x, y }));
    m.curves = [];
    const falling = m.options.falling ? bare(m.options.falling[0]) : "";
    if (!yes(falling) || /both|les deux/.test(falling)) m.curves.push({ way: 1, points: points([[m.rows[0].a, 0], ...m.rows.map((r, k) => [r.b, up[k]])]) });
    if (yes(falling)) m.curves.push({ way: -1, points: points([[m.rows[0].a, m.total], ...m.rows.map((r, k) => [r.b, tidy(m.total - up[k])])]) });
    Object.assign(m.y, graduate(0, m.total), { percent: m.percent });
    if (m.has("median")) {
      const c = m.curves[0].points, half = m.total / 2, k = c.findIndex((p, i) => i && (c[i - 1].y - half) * (p.y - half) <= 0 && p.y !== c[i - 1].y);
      if (k > 0) m.median = { x: tidy(c[k - 1].x + (half - c[k - 1].y) / (c[k].y - c[k - 1].y) * (c[k].x - c[k - 1].x)), y: half };
    }
  }
  function readSteps(m, lines, lang) {
    if (readBars(m, lines, lang) === false || !m.numeric) return false;
    nameOfF(m);
    const values = m.rows.map((r) => r.value), sum = values.reduce((s, x) => s + x.v, 0), last = values[values.length - 1].v;
    const isF = values.length > 1 && Math.abs(last - 1) < 5e-3 && sum > 1.02 && values.every((x, k) => !k || x.v >= values[k - 1].v);
    m.warnings = [];
    if (!isF && Math.abs(sum - 1) > 0.011) m.warnings.push(lang === "fr" ? `La somme des probabilités fait ${number2(sum, lang)}, et non 1.` : `The probabilities add up to ${number2(sum, lang)}, not 1.`);
    let n = 0;
    const all = values.every((x) => x.d || Number.isInteger(x.v)) && values.some((x) => x.d);
    const den = all ? values.reduce((s, x) => s * (x.d || 1) / gcd2(s, x.d || 1), 1) : 0;
    m.rows.forEach((r, k) => {
      n = isF ? r.value.v : tidy(n + r.value.v);
      const v = k === m.rows.length - 1 && Math.abs(n - 1) < 0.011 ? 1 : n;
      r.level = isF ? r.value : all && v !== 1 ? shorter(Math.round(v * den), den) : { v, md: number2(v, lang) };
    });
    Object.assign(m.y, graduateFractions([...m.rows.map((r) => r.level), { v: 1 }]) || graduate(0, 1, { parts: 5 }));
    const { from, to, step } = m.x;
    Object.assign(m.x, { from: tidy(from - step), to: tidy(to + step), ticks: [tidy(from - step), ...m.x.ticks, tidy(to + step)] });
  }
  var gcd2 = (a, b) => b ? gcd2(b, a % b) : Math.abs(a);
  var shorter = (n, d) => {
    const g = gcd2(n, d) || 1;
    return { v: n / d, n: n / g, d: d / g, md: fraction2(n / g, d / g) };
  };
  function piece(line) {
    const l = line.replace(/^\s*[-•]\s+/, "").trim(), colon = /^(.*\S)\s*:\s*(\S.*)$/.exec(l);
    const s = l.replace(/\\(?:text|mathrm|operatorname)\s*\{([^{}]*)\}/g, " $1 ").replace(/\\q?quad(?![A-Za-z])|\\[,;:! ]/g, " ");
    const m = colon || /^(.*\S)\s+(?:on|sur|for|pour|si|if|when|quand|lorsque)\s+(\S.*)$/i.exec(s) || /^(.*\S)\s*[,;]\s*(\S.*(?:[<>≤≥∈]|\\(?:in|leq?|geq?)(?![A-Za-z])).*)$/.exec(s);
    return m ? { label: m[1], value: m[2] } : { label: l, value: "" };
  }
  function readCurve(m, lines, lang) {
    m.functions = [];
    const given = {}, letters = /* @__PURE__ */ new Map();
    const take = (text, shown) => parts(text).every((p) => {
      const e = /^([^=]+?)\s*=\s*(.+)$/.exec(p.replace(/\$/g, "")), v = e && readNumber(e[2], lang), name = e && plainMaths(e[1]);
      if (!v || !Number.isFinite(v.v) || !new RegExp("^\\p{L}(?:_\\w+)?$", "u").test(name) || name === "y") return false;
      given[name] = v.v;
      if (shown) letters.set(v.v, `$${e[1].trim()}$`);
      return true;
    });
    (m.options.given || []).forEach((t) => take(t));
    (m.options.letters || []).forEach((t) => take(t, true));
    m.letters = letters.size > 0;
    for (const l of lines) {
      if (take(l)) continue;
      let colon = piece(l), one, f;
      const turned = colon.value && ORDER.test(colon.label) && !ORDER.test(colon.value);
      if (turned) colon = { label: colon.value, value: colon.label };
      const e = /^\s*([^=<>≤≥]+?)\s*=\s*(.+)$/.exec(colon.label.replace(/\$/g, "")), body = e ? e[2] : colon.label.replace(/\$/g, "");
      const head = e ? e[1] : turned ? `f(${(plainMaths(colon.value).match(new RegExp("\\p{L}", "gu")) || []).find((c) => !(c in given)) || "x"})` : "f(x)";
      const letter2 = (new RegExp("\\(\\s*(\\p{L})\\s*\\)", "u").exec(plainMaths(head)) || [, "x"])[1], ranges = domains(colon.value, letter2, given);
      try {
        f = formula(body, [letter2], given);
      } catch {
        m.skipped.push(l.trim());
        continue;
      }
      const works = ([a, b]) => Number.isFinite(f({ [letter2]: Number.isFinite(a) ? a + 1e-9 : Number.isFinite(b) ? b - 1e-9 : 0.5 }));
      if (!ranges || ranges !== "rest" && !ranges.every(works)) {
        m.skipped.push(l.trim());
        continue;
      }
      const name = head.trim();
      one = m.functions.find((x) => x.name === name);
      if (!one) m.functions.push(one = { name, letter: letter2, pieces: [] });
      const add = ([a, b]) => one.pieces.push({ body: body.trim().replace(/[.;]$/, ""), a, b, f: (x) => f({ [letter2]: x }) });
      if (ranges === "rest") one.rest = () => around(one.pieces).filter(works).forEach(add);
      else ranges.forEach(add);
    }
    for (const fn of m.functions) if (fn.rest) fn.rest();
    m.functions = m.functions.filter((fn) => fn.pieces.length);
    if (!m.functions.length) return false;
    const letter = m.functions[0].letter;
    m.points = (m.options.point || []).map((t) => numbersOf(t, lang)).filter((p) => p && p.length === 2);
    m.shades = (m.options.shade || []).map((t) => {
      const p = parts(t), n = p.slice(0, 2).map((x) => readNumber(x, lang));
      return n.length === 2 && n.every(Boolean) ? { a: n[0].v, b: n[1].v, label: named(p[2] || "") } : null;
    }).filter(Boolean);
    const straight = readLines(m, lang, letter);
    const pieces = m.functions.flatMap((fn) => fn.pieces);
    const ends = [...pieces.flatMap((p) => [p.a, p.b]), ...m.points.map((p) => p[0].v), ...m.shades.flatMap((s) => [s.a, s.b]), ...straight.filter((s) => s.at !== void 0).map((s) => s.at)].filter(Number.isFinite);
    let low = ends.length ? Math.min(...ends) : -5, high = ends.length ? Math.max(...ends) : 5;
    const size = high - low || Math.abs(high) || 1;
    if (pieces.some((p) => p.b === Infinity)) high += Math.max(...pieces.filter((p) => p.b === Infinity).map((p) => reach(p, 1, low, high, size)));
    if (pieces.some((p) => p.a === -Infinity)) low -= Math.max(...pieces.filter((p) => p.a === -Infinity).map((p) => reach(p, -1, low, high, size)));
    const frame = (m.options.window || []).map((t) => numbersOf(t.replace(/^\s*[[\](]\s*|\s*[[\])]\s*$/g, ""), lang)).find((w) => w && w.length === 2 && w[0].v < w[1].v && w.every((v) => Number.isFinite(v.v)));
    if (frame) {
      low = Math.min(frame[0].v, ...m.points.map((p) => p[0].v));
      high = Math.max(frame[1].v, ...m.points.map((p) => p[0].v));
    }
    Object.assign(m.x, graduate(low, high, { zero: low > 0 ? low < (high - low) * 0.4 : true, parts: 8 }));
    for (const p of pieces) describe(p, m.x, lang);
    for (const p of pieces) for (const v of p.levels) if (v && !m.lines.some((s) => s.y !== void 0 && Math.abs(s.y - v) < 1e-9)) m.lines.push({ md: `$y = ${tex(v, lang)}$`, y: v, slope: 0 });
    const heights2 = (p) => {
      if (!p.marks || !(p.opens || p.ends)) return p.line.map((q2) => q2.y);
      const ys = p.marks.map((q2) => q2.y), low2 = Math.min(...ys), high2 = Math.max(...ys), more = (high2 - low2 || Math.abs(high2) || 1) * 0.6;
      return p.line.map((q2) => Math.max(low2 - (p.opens < 0 || p.ends < 0 ? more : 0), Math.min(high2 + (p.opens > 0 || p.ends > 0 ? more : 0), q2.y)));
    };
    const seen = [...pieces.flatMap(heights2), ...m.points.map((p) => p[1].v), ...straight.filter((s) => s.y !== void 0).map((s) => s.y)].filter(Number.isFinite).sort((a, b) => a - b);
    const q = (share) => seen[Math.floor((seen.length - 1) * share)], span = q(0.95) - q(0.05) || 1;
    Object.assign(m.y, graduate(Math.max(seen[0], q(0.05) - 2 * span), Math.min(seen[seen.length - 1], q(0.95) + 2 * span), { parts: 6 }));
    const flats = [...new Set(pieces.filter((p) => p.flat && !p.zero).map((p) => p.first.y))];
    if (m.letters || pieces.every((p) => p.flat) && flats.length && flats.length < 4) {
      const known = new Map([...letters].map(([v, md]) => [clear(v), md]));
      for (const p of pieces) {
        if (p.flat && !p.zero && !known.has(p.first.y)) known.set(p.first.y, p.md);
        else if (m.letters && !p.flat) {
          for (const e of [p.a > -Infinity && p.first, p.b < Infinity && p.last]) if (e && e.y && !known.has(e.y)) known.set(e.y, number2(e.y, lang));
        }
      }
      const ys = [...new Set(pieces.flatMap((p) => p.flat ? [p.first.y] : [p.a > -Infinity ? p.first.y : 0, p.b < Infinity ? p.last.y : p.levels[0] || 0]))].filter(Boolean).sort((a, b) => a - b);
      if (ys.length) Object.assign(m.y, { from: Math.min(0, ys[0] * 1.25), to: Math.max(0, ys[ys.length - 1] * 1.25), ticks: ys, list: true, names: known });
      if (m.letters) {
        const xs = [...new Set(pieces.flatMap((p) => [p.a, p.b]))].filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
        if (xs.length) Object.assign(m.x, { ticks: xs, list: true, names: known });
      }
    }
    if (!m.x.label) m.x.label = `$${letter}$`;
    if (!m.y.label && m.functions.length === 1) m.y.label = named(m.functions[0].name);
    m.drops = [];
    for (const fn of m.functions) {
      fn.pieces.sort((a, b) => a.a - b.a);
      const area = fn.pieces.reduce((s, p) => s + p.line.slice(1).reduce((t, q2, k) => t + (q2.x - p.line[k].x) * (q2.y + p.line[k].y) / 2, 0), 0);
      const density = Math.abs(area - 1) < 0.05 && fn.pieces.every((p) => p.line.every((q2) => q2.y >= 0)), top = Math.max(...fn.pieces.flatMap((p) => p.line.map((q2) => Math.abs(q2.y))));
      const jump = (x, y1, y2) => {
        if (fn.pieces.some((p) => p.opens && p.a === x || p.ends && p.b === x)) return;
        if (Math.abs(x) > 1e-9 && Math.abs(y1 - y2) > top * 0.1) m.drops.push({ x, y1: Math.min(y1, y2), y2: Math.max(y1, y2) });
      };
      fn.pieces.forEach((p, k) => {
        const before = fn.pieces[k - 1], after = fn.pieces[k + 1];
        if (before && Math.abs(before.b - p.a) < 1e-9) jump(p.a, before.last.y, p.first.y);
        else if (density && Number.isFinite(p.a)) jump(p.a, 0, p.first.y);
        if (density && Number.isFinite(p.b) && !(after && Math.abs(after.a - p.b) < 1e-9)) jump(p.b, p.last.y, 0);
      });
    }
  }
  var ORDER = /[<>≤≥]|\\(?:leq?|geq?|lt|gt)(?![A-Za-z])/;
  var ELSEWHERE = /^(?:sinon|(?:partout )?ailleurs|otherwise|else(?:where)?|everywhere else)\.?$/i;
  function around(pieces) {
    const out = [];
    let at2 = -Infinity;
    for (const p of [...pieces].sort((x, y) => x.a - y.a)) {
      if (p.a > at2 + 1e-9) out.push([at2, p.a]);
      at2 = Math.max(at2, p.b);
    }
    return at2 < Infinity ? [...out, [at2, Infinity]] : out;
  }
  function domains(text, letter, given) {
    const s = plainMaths(text);
    if (ELSEWHERE.test(s)) return "rest";
    const out = new RegExp(`^(?:si|if|pour|for|sur|on)?\\s*${letter}\\s*(?:∉|notin)\\s*(.+)$`, "i").exec(s), inside2 = out && domain(out[1], letter, given);
    if (out) return inside2 && around([{ a: inside2[0], b: inside2[1] }]);
    const list3 = s.split(/\s+(?:ou|or|et|and|cup|lor|vee|land|wedge)\s+|\s*[∪∨∧]\s*/).map((p) => domain(p, letter, given));
    if (list3.length > 1 && list3.every(Boolean)) {
      const a = Math.max(...list3.map((d) => d[0])), b = Math.min(...list3.map((d) => d[1]));
      return a < b && /\s(?:et|and|land|wedge)\s|∧/.test(s) ? [[a, b]] : list3;
    }
    const one = domain(text, letter, given);
    return one && [one];
  }
  function domain(text, letter, given) {
    let s = plainMaths(text).replace(/^(?:si|if|pour|for|sur|on|de|from)\s+/i, "");
    if (!s || /^(?:ℝ|R)$/.test(s)) return [-Infinity, Infinity];
    s = s.replace(new RegExp(`^${letter}\\s*∈\\s*`), "");
    const value = (t) => {
      const n = readNumber(t);
      if (n) return n.v;
      try {
        return formula(t, [], given)({});
      } catch {
        return NaN;
      }
    };
    let m = new RegExp(`^(.+?)\\s*[<≤]\\s*${letter}\\s*[<≤]\\s*(.+)$`).exec(s), out;
    if (m) out = [value(m[1]), value(m[2])];
    else if (m = new RegExp(`^${letter}\\s*([<≤>≥])\\s*(.+)$`).exec(s)) out = /[<≤]/.test(m[1]) ? [-Infinity, value(m[2])] : [value(m[2]), Infinity];
    else {
      const p = parts(s.replace(/^[[\](]\s*/, "").replace(/\s*[[\])]$/, ""));
      out = p.length === 2 ? p.map(value) : null;
    }
    return out && out[0] < out[1] ? out : null;
  }
  function reach(p, way, low, high, size) {
    const from = way > 0 ? high : low, seen = [...Array.from({ length: 21 }, (_, k) => low + (high - low) * k / 20), ...(Number.isFinite(p.f(from)) ? [1e-3, 0.01, 0.1, 0.3, 1] : [0.3, 1, 3]).map((k) => from + way * size * k)].filter((x) => x >= p.a && x <= p.b).map(p.f).filter(Number.isFinite);
    const end = limit(p, way), span = Math.max(...seen.map((y) => Math.abs(y - (end ?? 0))));
    if (Math.max(...seen) - Math.min(...seen) < 1e-9) return size * 0.25;
    if (end !== null) {
      for (let d = size * 0.25; d < size * 1e6; d *= 1.2) if (Math.abs(p.f(from + way * d) - end) < span * 0.03) return d;
    }
    return low === high ? size * 4 : size;
  }
  function limit(p, way) {
    const a = p.f(way * 1e8), b = p.f(way * 1e9);
    return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) < 1e-6 * (1 + Math.abs(b)) ? clear(b) : null;
  }
  function describe(p, axis, lang) {
    const a = Math.max(p.a, axis.from), b = Math.min(p.b, axis.to), n = 160, eps = (b - a) * 1e-9;
    const at2 = (x) => ({ x, y: Number.isFinite(p.f(x)) ? p.f(x) : p.f(Math.min(b - (Number.isFinite(p.b) ? eps : 0), Math.max(a + (Number.isFinite(p.a) ? eps : 0), x))) });
    const open = (x, way) => {
      if (Number.isFinite(p.f(x))) return 0;
      const [u, v, y] = [0.01, 1e-4, 1e-6].map((k) => p.f(x + way * (b - a) * k)), before = v - u, then = y - v;
      return [u, v, y].every(Number.isFinite) && before * then > 0 && Math.abs(y) > Math.abs(v) && Math.abs(then) > Math.abs(before) * 0.5 && Math.abs(then) > Math.abs(y) * 5e-3 ? Math.sign(then) : 0;
    };
    p.opens = Number.isFinite(p.a) && a === p.a ? open(a, 1) : 0;
    p.ends = Number.isFinite(p.b) && b === p.b ? open(b, -1) : 0;
    const close = (k) => k === 0 && p.opens ? a + (b - a) * 1e-3 : k === n && p.ends ? b - (b - a) * 1e-3 : a + (b - a) * k / n;
    p.line = Array.from({ length: n + 1 }, (_, k) => at2(close(k))).map((q) => ({ x: q.x, y: Math.abs(q.y) < 1e-6 ? 0 : q.y }));
    const ys = p.line.map((q) => q.y), good = ys.filter(Number.isFinite), high = Math.max(...good), low = Math.min(...good), scale = Math.max(Math.abs(high), Math.abs(low)) || 1;
    p.first = { x: a, y: clear(p.line[0].y) };
    p.last = { x: b, y: clear(p.line[n].y) };
    p.flat = high - low < 1e-7 * scale || high === low;
    p.zero = p.flat && Math.abs(high) < 1e-9;
    p.straight = !p.flat && ys.every((y, k) => Math.abs(y - (ys[0] + (ys[n] - ys[0]) * k / n)) < 1e-4 * scale);
    const up = ys.every((y, k) => !k || !(y < ys[k - 1] - 1e-9 * scale)), down = ys.every((y, k) => !k || !(y > ys[k - 1] + 1e-9 * scale));
    p.way = up ? "up" : down ? "down" : "";
    const told = readNumber(p.body, lang);
    p.md = told ? told.md : p.flat && new RegExp("\\p{L}", "u").test(plainMaths(p.body)) ? `$${p.body.replace(/\$/g, "")}$` : number2(p.first.y, lang);
    p.near = p.flat || p.straight ? null : p.b === Infinity ? limit(p, 1) : p.way === "down" && !p.opens && low >= 0 && low < high * 0.04 ? 0 : null;
    p.start = p.flat || p.straight || p.a !== -Infinity ? null : limit(p, -1);
    p.levels = [p.near, p.start].filter((v) => v !== null);
    if (p.flat || p.straight) return;
    const inside2 = axis.ticks.filter((t) => t > a + eps * 10 && t < b - eps * 10), marks = [a, ...inside2, b];
    const every = Math.max(1, Math.ceil(marks.length / 6));
    const beside = [p.opens && a + axis.step / 2, p.ends && b - axis.step / 2].filter((x) => x !== 0 && x > a && x < b);
    p.marks = [...new Set([...marks.filter((_, k) => k % every === 0 || k === marks.length - 1), ...beside].map(tidy))].sort((c, d) => c - d);
    if (!p.way) {
      const k = ys.indexOf(high), l = ys.indexOf(low), turn = k > 0 && k < n ? k : l > 0 && l < n ? l : -1;
      if (turn > 0) {
        let u = p.line[turn - 1].x, v = p.line[turn + 1].x;
        const s = turn === k ? 1 : -1;
        for (let i = 0; i < 60; i++) {
          const c = u + (v - u) / 3, d = v - (v - u) / 3;
          if (s * p.f(c) < s * p.f(d)) u = c;
          else v = d;
        }
        const x = tidy(Number(((u + v) / 2).toFixed(4)));
        p.turn = { x, y: p.f(x), top: s > 0 };
        p.marks = [...p.marks.filter((t) => Math.abs(t - x) > axis.step * 0.3), x].sort((c, d) => c - d);
      }
    }
    p.marks = p.marks.map((x) => ({ x: tidy(x), y: clear(at2(x).y) })).filter((q) => Number.isFinite(q.y) && !(p.opens && q.x <= a + eps) && !(p.ends && q.x >= b - eps));
  }
  var clear = (y) => Math.abs(y) < 1e-6 ? 0 : tidy(Number(y.toPrecision(7)));
  function readLines(m, lang, letter = "x") {
    m.lines = [];
    for (const text of m.options.line || []) {
      const s = text.replace(/\$/g, "").trim(), e = /^\s*(.+?)\s*=\s*(.+)$/.exec(s);
      const v = e && readNumber(e[2], lang), left = e && bare(plainMaths(e[1]));
      if (v && left === letter.toLowerCase()) {
        m.lines.push({ md: named(s), at: v.v });
        continue;
      }
      if (v) {
        m.lines.push({ md: named(s), y: v.v, slope: 0 });
        continue;
      }
      try {
        const f = formula(e ? e[2] : s, [letter]), c = f({ [letter]: 0 }), a = tidy(f({ [letter]: 1 }) - c);
        if (Math.abs(f({ [letter]: 7 }) - (a * 7 + c)) > 1e-6 * (1 + Math.abs(c))) throw new Error("not straight");
        m.lines.push({ md: named(e ? s : `y = ${s}`), slope: a, zero: tidy(c), f: (x) => a * x + c });
      } catch {
        m.skipped.push(`line: ${text}`);
      }
    }
    return m.lines;
  }
  function readScatter(m, lines, lang) {
    m.points = [];
    for (const l of lines) {
      const t = l.trim().replace(/^[-•]\s+/, ""), r = pair(t), p = numbersOf(r ? r.value : t, lang);
      const one = !p && r ? [readNumber(r.label, lang), readNumber(r.value, lang)] : null;
      if (p && p.length === 2) m.points.push({ x: p[0], y: p[1], label: r ? named(r.label) : "" });
      else if (p && p.length === 1 && r && readNumber(r.label, lang)) m.points.push({ x: readNumber(r.label, lang), y: p[0], label: "" });
      else if (one && one.every(Boolean)) m.points.push({ x: one[0], y: one[1], label: "" });
      else m.skipped.push(t);
    }
    if (m.points.length < 2) return false;
    const xs = m.points.map((p) => p.x.v), ys = m.points.map((p) => p.y.v), n = xs.length, mean = (list3) => list3.reduce((s, v) => s + v, 0) / n;
    const gx = tidy(mean(xs)), gy = tidy(mean(ys));
    if (m.has("mean") || m.options.mean && !/^(?:no|non)$/.test(bare(m.options.mean[0]))) m.mean = { x: gx, y: gy };
    readLines(m, lang);
    if (m.has("regression") && !m.lines.length) {
      const a = xs.reduce((s, x, k) => s + (x - gx) * (ys[k] - gy), 0) / xs.reduce((s, x) => s + (x - gx) ** 2, 0), ra = Number(a.toFixed(4)), rb = Number((gy - a * gx).toFixed(4));
      if (Number.isFinite(a)) m.lines.push({ md: `$y = ${tex(ra, lang)}x ${rb < 0 ? "-" : "+"} ${tex(Math.abs(rb), lang)}$`, slope: ra, zero: rb, f: (x) => ra * x + rb });
    }
    const span = (list3) => {
      const lo = Math.min(...list3), hi = Math.max(...list3);
      return [lo, hi, lo > 0 && lo < (hi - lo) * 1.5];
    };
    const [xl, xh, xz] = span(xs);
    Object.assign(m.x, graduate(xl, xh, { zero: xz || xl <= 0 && xh >= 0, parts: 7 }));
    const more = m.lines.filter((l) => l.f).flatMap((l) => [l.f(xl), l.f(xh)]), [yl, yh, yz] = span([...ys, ...more]);
    Object.assign(m.y, graduate(yl, yh, { zero: yz || yl <= 0 && yh >= 0, parts: 6 }));
  }
  var tex = (v, lang) => number2(v, lang).replace(/^\$|\$$/g, "").replace(/^(\d+),(\d)/, "$1{,}$2");
  function readTree(m, lines, lang) {
    const bullets = lines.length > 1 && lines.slice(1).every((l) => /^\s*(?:[-*•]\s+\S|[│├└─┬|`+\\\s-]*(?:──|--)\s*\S)/.test(l));
    const rows = lines.map((l) => {
      let text = l.replace(/^[\s│├└─┬]*(?:(?:\|--|`--|\+--|\\--)\s*)?/, "").replace(/^(?:\|\s+)+(?:--\s*)?/, "");
      if (bullets) text = text.replace(/^[-*•]\s+(?=\S)/, "");
      return { column: l.length - text.length, text: text.trim() };
    }).filter((r) => r.text);
    const valued = rows.filter((r) => {
      const p = pair(r.text);
      return p && (readNumber(p.value, lang) || p.value === "?");
    }).length;
    m.odds = valued > 0 && valued * 2 >= rows.length - 1 && !rows.some((r) => new RegExp("^[\\p{L}\\d_'′]+\\.\\p{L}{2,}", "u").test(r.text) || /^(?:[-+*/=;]|[()]|:=)$/.test(r.text));
    const root = { id: "r", depth: 0, children: [], label: "", lines: [] };
    const stack = [{ column: -1, node: root }];
    m.nodes = [];
    for (const r of rows) {
      while (stack[stack.length - 1].column >= r.column) stack.pop();
      const parent = stack[stack.length - 1].node, p = m.odds ? pair(r.text) : null, value = p && (readNumber(p.value, lang) || (p.value === "?" ? { v: NaN, md: "?" } : null));
      const on = m.odds ? null : /^\[([^\]]+)\]\s*(?:[-–—:]>?\s+|→\s*)?(\S.*)$/.exec(r.text) || /^([^<>≤≥=→]+(?:[<>]=?|[≤≥=])[^<>≤≥=→]+?)\s*(?:->|→)\s*(\S.*)$/.exec(r.text);
      const said2 = value ? p.label : on ? on[2] : r.text;
      const node = { id: `${m.nodes.length}`, depth: parent.depth + 1, parent, children: [], value: value || null, on: on ? named(on[1]) : "", lines: said2.split(/\s+\|\s+/).map(named) };
      node.label = node.lines[0];
      const short = m.odds ? null : /^([A-Za-z]\w{0,3}|\d{1,2})\s*:\s*\S/.exec(said2) || new RegExp("^(\\p{Lu}_?\\d{1,2})[\\s,(]+\\S", "u").exec(said2);
      node.short = short && (/^\d/.test(short[1]) ? lang === "fr" ? `le nœud ${short[1]}` : `node ${short[1]}` : named(short[1]));
      parent.children.push(node);
      m.nodes.push(node);
      stack.push({ column: r.column, node });
    }
    if (m.nodes.length < 2) return false;
    const first = root.children[0];
    m.root = root;
    if (root.children.length === 1 && !first.value) {
      if (m.odds && first.children.length && first.lines.length === 1 && /^(?:root|racine|start|debut|depart|origine?|arbre|tree)$/.test(bare(first.label))) {
        root.children = first.children;
        root.children.forEach((c) => {
          c.parent = root;
        });
        m.nodes.shift();
      } else {
        m.root = first;
        first.parent = null;
      }
    }
    const shift = (n, d) => {
      n.depth = d;
      n.children.forEach((c) => shift(c, d + 1));
    };
    shift(m.root, 0);
    if (m.root === root) m.nodes.unshift(root);
    m.levels = Math.max(...m.nodes.map((n) => n.depth)) + 1;
    if (!m.odds) return;
    for (const n of m.nodes) {
      const list3 = n.children.map((c) => c.value);
      if (list3.length > 1 && list3.every((x) => x && Number.isFinite(x.v))) {
        const sum = list3.reduce((s, x) => s + x.v, 0);
        if (Math.abs(sum - 1) > 0.011) m.warnings.push(lang === "fr" ? `Les branches qui partent ${n === m.root ? "de la racine" : `de ${n.label}`} font ${number2(sum, lang)}, et non 1.` : `The branches that leave ${n === m.root ? "the root" : n.label} add up to ${number2(sum, lang)}, not 1.`);
      }
    }
    if (m.has("products")) {
      for (const n of m.nodes) {
        if (n.children.length) continue;
        const path = [];
        for (let k = n; k && k !== m.root; k = k.parent) path.unshift(k);
        if (!path.every((k) => k.value && Number.isFinite(k.value.v))) continue;
        const value = product(path.map((k) => k.value), lang), events = path.every((k) => /^\$.*\$$/.test(k.label));
        n.end = { path: path.map((k) => k.label), value, md: events ? `$P(${path.map((k) => k.label.replace(/\$/g, "")).join(" \\cap ")}) = ${value.md.replace(/\$/g, "").replace(/(\d),(\d)/, "$1{,}$2")}$` : value.md };
      }
    }
  }
  function readPie(m, lines, lang) {
    if (readBars(m, lines, lang) === false || m.rows.some((r) => !(r.value.v > 0))) return false;
    const total = m.rows.reduce((s, r) => s + r.value.v, 0);
    let from = 0;
    m.rows.forEach((r) => {
      r.share = r.value.v / total;
      r.from = from;
      from += r.share;
    });
    if (m.rows.every((r) => r.value.percent) && Math.abs(total - 1) > 6e-3) m.warnings.push(lang === "fr" ? `Les pourcentages font ${number2(total * 100, lang)} %, et non 100 %.` : `The percentages add up to ${number2(total * 100, lang)}%, not 100%.`);
  }
  var FIVE = [/^(?:min(?:imum)?|x min)$/, /^(?:q ?1|premier quartile|first quartile)$/, /^(?:q ?2|me|med|mediane?)$/, /^(?:q ?3|troisieme quartile|third quartile)$/, /^(?:max(?:imum)?|x max)$/];
  function readBox(m, lines, lang) {
    m.boxes = [];
    const one = [];
    for (const l of lines) {
      const r = pair(l), k = r ? FIVE.findIndex((re) => re.test(bare(r.label.replace(/[$_{}]/g, " ")))) : -1;
      const list3 = numbersOf(r ? r.value : l, lang);
      if (k >= 0 && list3 && list3.length === 1) one[k] = list3[0];
      else if (list3 && list3.length === 5) m.boxes.push({ label: r ? named(r.label) : "", five: list3 });
      else m.skipped.push(l.trim());
    }
    if (one.filter(Boolean).length === 5) m.boxes.unshift({ label: "", five: one });
    if (!m.boxes.length || m.boxes.some((b) => b.five.some((v, k) => k && v.v < b.five[k - 1].v))) return false;
    const all = m.boxes.flatMap((b) => b.five.map((v) => v.v)), lo = Math.min(...all), hi = Math.max(...all);
    Object.assign(m.x, graduate(lo, hi, { zero: lo >= 0 && lo < (hi - lo) * 0.5, parts: 8 }));
  }
  function readVenn(m, lines, lang) {
    m.sets = m.options.sets ? parts(m.options.sets[0].replace(/,/g, ";")).map(named) : [];
    const names = m.sets.map((s) => key(s)), told = names.length > 0;
    const find = (s) => {
      const k = key(s), at2 = names.indexOf(k), like = names.flatMap((n, i) => n.startsWith(k) ? [i] : []);
      return at2 < 0 && told && k && like.length === 1 ? like[0] : at2;
    };
    const add = (s) => {
      if (find(s) < 0) {
        names.push(key(s));
        m.sets.push(named(s));
      }
      return find(s);
    };
    m.regions = [];
    const said2 = [];
    for (const l of lines) {
      const r = pair(l), v = r && (readNumber(r.value, lang) || { v: NaN, md: named(r.value) });
      if (!v) {
        m.skipped.push(l.trim());
        continue;
      }
      const written = r.label.replace(/\$/g, "").trim().replace(/^(?:[PnN]|card|\\(?:operatorname|mathrm|text)\{[Cc]ard\})\s*(?:\\left)?\((.*?)(?:\\right)?\)$/, "$1").replace(/^\|(.*)\|$/, "$1");
      const label = written.replace(/\s+(?:only|alone|seul(?:e|ement)?)\b/gi, "").replace(/\s+(?:ou|or)\s+/gi, " ∪ ").replace(/\\cup(?![A-Za-z])/g, "∪").replace(/\s+(?:et|and)\s+/gi, " ∩ ");
      if (/^(?:none|outside|neither|dehors|aucun|hors|ailleurs|ni .*|exterieur|rest|reste)$/.test(bare(label))) {
        m.regions.push({ mask: 0, value: v });
        said2.push(0);
        continue;
      }
      if (/^(?:all (?:three|3|sets)|(?:tou(?:te)?s )?les (?:trois|3|deux|2)|the (?:three|two)|both)$/.test(bare(label))) {
        said2.push("every");
        m.regions.push({ mask: -1, value: v });
        continue;
      }
      if (/^(?:\\Omega|Ω|total|en tout|all|tou(?:te)?s|univers|universe)$/i.test(label.trim())) {
        said2.push(/^(?:all|tou)/i.test(label.trim()) ? "all?" : "all");
        m.regions.push({ mask: -1, value: v });
        continue;
      }
      let mask = 0;
      const outside = [...label.matchAll(/\\(?:overline|bar)\s*(?:\{([^{}]*)\}|(\w))/g)].map((x) => x[1] ?? x[2]);
      for (const s of label.replace(/\\(?:overline|bar)\s*(?:\{[^{}]*\}|\w)/g, " ").split(new RegExp("\\\\cap(?![A-Za-z])|[∩∪(),;&+]|\\s+(?=\\p{Lu}(?:\\s|$))", "u")).map((x) => x.trim()).filter(Boolean)) mask |= 1 << add(s);
      outside.forEach(add);
      m.regions.push({ mask: /[∪()]/.test(label) ? -1 : mask, value: v });
      said2.push(/\s(?:only|alone|seul(?:e|ement)?)\b/i.test(written) ? "only" : label);
    }
    const shade = (m.options.shade || [""])[0].replace(/\$/g, "").trim();
    if (shade) for (const s of shade.replace(/\\(?:overline|bar|cap|cup|setminus|left|right)(?![A-Za-z])/g, " ").match(new RegExp("\\p{Lu}[\\p{L}\\p{N}_]*", "gu")) || []) add(s);
    if (m.sets.length < 1 || m.sets.length > 3) return false;
    const most = Math.max(...m.regions.filter((_, k) => said2[k] !== "all?").map((r) => r.value.v).filter(Number.isFinite));
    said2.forEach((t, k) => {
      if (t === "every" || t === "all?") {
        const inner = t === "every" || m.regions[k].value.v < most;
        said2[k] = inner ? "only" : "all";
        if (inner) m.regions[k].mask = (1 << m.sets.length) - 1;
      }
    });
    const total = m.regions[said2.indexOf("all")];
    m.regions = eachRegion(m, said2, find, lang);
    const sum = m.regions.reduce((s, r) => s + r.value.v, 0);
    if (total && Number.isFinite(sum) && (m.regions.length === 1 << m.sets.length ? Math.abs(sum - total.value.v) > 1e-6 * Math.max(1, sum) : sum > total.value.v + 1e-6)) m.warnings.push(lang === "fr" ? `Les régions font ${number2(sum, lang)}, et non ${number2(total.value.v, lang)}.` : `The regions add up to ${number2(sum, lang)}, not ${number2(total.value.v, lang)}.`);
    if (shade) {
      const inside2 = setTest(shade, find);
      if (inside2) m.shade = { md: named(shade), masks: Array.from({ length: 1 << m.sets.length }, (_, k) => k).filter(inside2) };
      else m.skipped.push(`shade: ${shade}`);
    }
  }
  function eachRegion(m, said2, find, lang) {
    const size = 1 << m.sets.length, every = Array.from({ length: size }, (_, k) => k), shown = m.regions.filter((r) => r.mask >= 0);
    const rows = m.regions.map((r, k) => {
      const test = said2[k] === "all" ? () => true : said2[k] === 0 || said2[k] === "only" ? (x) => x === r.mask : setTest(said2[k], find);
      return test && Number.isFinite(r.value.v) ? { on: every.map((x) => test(x) ? 1 : 0), v: r.value.v } : null;
    });
    if (rows.every((r) => r && r.on.reduce((s, x) => s + x, 0) === 1)) return shown;
    if (rows.some((r) => !r)) return shown;
    const a = rows.map((r) => [...r.on, r.v]), lead = [];
    let top = 0;
    for (let c = 0; c < size && top < a.length; c++) {
      const p = a.findIndex((r, k) => k >= top && Math.abs(r[c]) > 1e-9);
      if (p < 0) continue;
      [a[top], a[p]] = [a[p], a[top]];
      a[top] = a[top].map((x) => x / a[top][c]);
      a.forEach((r, k) => {
        if (k !== top && Math.abs(r[c]) > 1e-9) {
          const f = r[c];
          a[k] = r.map((x, i) => x - f * a[top][i]);
        }
      });
      lead[top++] = c;
    }
    if (a.slice(top).some((r) => Math.abs(r[size]) > 1e-6)) return shown;
    const found = [];
    lead.forEach((c, k) => {
      if (a[k].slice(0, size).every((x, i) => i === c || Math.abs(x) < 1e-9)) found.push({ mask: c, v: tidy(Number(a[k][size].toFixed(9))) });
    });
    if (!found.length || found.some((r) => r.v < 0)) return shown;
    const count2 = (x) => [0, 1, 1, 2, 1, 2, 2, 3][x], given = new Map(m.regions.map((r) => [tidy(r.value.v), r.value.md]));
    return found.sort((p, q) => count2(q.mask) - count2(p.mask) || p.mask - q.mask).map((r) => ({ mask: r.mask, value: { v: r.v, md: given.get(r.v) || exact(r.v, lang).md } }));
  }
  var key = (s) => plainMaths(s).replace(/\s+/g, "").toLowerCase();
  function setTest(source, find) {
    let s = source.replace(/\\(?:left|right)(?![A-Za-z])/g, "").replace(/\\(?:cap|wedge|land)(?![A-Za-z])/g, "∩").replace(/\\(?:cup|vee|lor)(?![A-Za-z])/g, "∪").replace(/\\setminus(?![A-Za-z])|\\backslash(?![A-Za-z])/g, "-").replace(/[−]/g, "-");
    for (let k = 0; k < 8 && /\\(?:overline|bar)/.test(s); k++) s = s.replace(/\\(?:overline|bar)\s*\{([^{}]*)\}/g, "¬($1)").replace(/\\(?:overline|bar)\s*(\w)/g, "¬$1");
    const tokens = s.match(/[∩∪()¬-]|[\p{L}\p{N}_]+|\S/gu) || [];
    let at2 = 0;
    const any = () => {
      let a = all();
      while (tokens[at2] === "∪") {
        at2++;
        const l = a, r = all();
        a = (m) => l(m) || r(m);
      }
      return a;
    };
    const all = () => {
      let a = one();
      while (tokens[at2] === "∩" || tokens[at2] === "-") {
        const minus = tokens[at2++] === "-", l = a, r = one();
        a = minus ? (m) => l(m) && !r(m) : (m) => l(m) && r(m);
      }
      return a;
    };
    const one = () => {
      const t = tokens[at2++];
      if (t === "¬") {
        const r = one();
        return (m) => !r(m);
      }
      if (t === "(") {
        const r = any();
        if (tokens[at2++] !== ")") throw new Error(") missing");
        return r;
      }
      const k = /^[\p{L}\p{N}_]+$/u.test(t || "") ? find(t) : -1;
      if (k < 0) throw new Error("unknown set");
      return (m) => !!(m & 1 << k);
    };
    try {
      const r = any();
      return at2 === tokens.length ? r : null;
    } catch {
      return null;
    }
  }
  var LABEL2 = new RegExp("^\\s*\\$?\\s*(?:(\\(\\s*\\p{L}[\\p{L}\\p{N}_{}'’]{0,9}\\s*\\))\\s*\\$?\\s*(?:[:.]|(?!\\s*[-+−*/<>=≤≥\\\\]))|(\\(\\s*\\d{1,2}\\s*\\))\\s*\\$?\\s*:|(\\p{L}[\\p{L}\\p{N}_{} '’.-]{0,34}?)\\s*\\$?\\s*[:)])\\s*", "u");
  var BEHIND = new RegExp("\\s+[([]\\s*([^()[\\]<>=≤≥]*(?:\\p{L}{3}|\\p{Lu}_?\\{?\\d)[^()[\\]<>=≤≥]*)[)\\]]\\s*\\$?\\s*$", "u");
  function labelled(line) {
    const front = LABEL2.exec(line), back = front ? null : BEHIND.exec(line), name = front ? front[1] || front[2] || front[3] : back ? back[1] : "";
    const rest = front ? line.slice(front[0].length) : back ? line.slice(0, back.index) : line, letter = new RegExp("^\\(?\\s*(\\p{L})_?\\{?(\\d+)\\}?\\s*\\)?$", "u").exec(name.trim());
    return { rest: rest.trim(), name: front && front[2] ? name.replace(/\s/g, "") : letter ? `$(${letter[1]}_${letter[2].length > 1 ? `{${letter[2]}}` : letter[2]})$` : named(name.replace(/^\(\s*|\s*\)$/g, "").trim()) };
  }
  var CORNER = new RegExp("\\$?(\\p{Lu}(?:_?\\{?\\d+\\}?)?['′’]?)\\$?\\s*[:=]?\\s*\\(([^()<>=≤≥]*)\\)", "u");
  function readProgram(m, lines, lang) {
    const all = [...(m.options.max || []).map((t) => ["max", t]), ...(m.options.min || []).map((t) => ["min", t])], constraints = [], labels = [];
    const fr2 = lang === "fr";
    m.corners = [];
    m.points = [];
    const corners = (text, into = m.corners) => {
      for (const [, name, at2] of text.matchAll(new RegExp(CORNER.source, "gu"))) {
        const p2 = numbersOf(at2, lang) || [], q2 = p2.length === 2 ? p2 : numbersOf(at2.replace(/^([^,]*),([^,]*)$/, "$1 ; $2"), lang);
        if (q2 && q2.length === 2) into.push({ name: name.replace(/_(\d{2,})$/, "_{$1}"), x: q2[0].v, y: q2[1].v });
        else m.skipped.push(`${name}(${at2})`);
      }
    };
    (m.options.corners || []).forEach((t) => corners(t));
    (m.options.point || []).forEach((t) => corners(t, m.points));
    const alone = new RegExp(`^\\s*(?:(?:[Ss]ommet|[Pp]oint|[Vv]ertex|[Cc]orner)\\s+)?${CORNER.source}\\s*[;.]?\\s*$`, "u");
    for (const l of lines) {
      if (alone.test(l)) {
        corners(l);
        continue;
      }
      const goal = /^\s*(?:(max|min)[\p{L}]*\.?)\s*[:=]?\s*(.+)$/iu.exec(l.replace(/\$/g, ""));
      if (goal && !/[<>≤≥]|\\[lg]eq?/.test(l)) all.push([goal[1].toLowerCase(), goal[2]]);
      else {
        const c = labelled(l);
        constraints.push(c.rest);
        labels.push(c.name);
      }
    }
    const underscored = (t) => plainMaths(t.replace(/\$/g, "")).replace(new RegExp("(\\p{L})(\\d+)(?!\\w)", "gu"), "$1_$2");
    const texts = [...all.map((a) => a[1].replace(/^\s*\w+\s*(?:\([^()]*\))?\s*=\s*/, "")), ...constraints].map(underscored);
    const names = [...new Set(texts.flatMap((t) => t.match(new RegExp("\\p{L}(?:_\\w+)?", "gu")) || []))].sort();
    if (names.length < 1 || names.length > 2) return false;
    if (names.length === 1) names.push(names[0] === "x" ? "y" : names[0] === "y" ? "x" : names[0].replace(/1$/, "2"));
    names.sort();
    m.names = names.map((n) => n.replace(/_(\w{2,})$/, "_{$1}"));
    const [p, q] = names;
    const linear = (t) => {
      const f = formula(t, names), at2 = (x, y) => f({ [p]: x, [q]: y }), c = at2(0, 0), a = tidy(at2(1, 0) - c), b = tidy(at2(0, 1) - c);
      if (Math.abs(at2(3, 5) - (3 * a + 5 * b + c)) > 1e-6 * (1 + Math.abs(c))) throw new Error("not linear");
      return { a, b, c: tidy(c) };
    };
    m.limits = [];
    texts.slice(all.length).forEach((t, k) => {
      if (/^[\p{L}_\d\s,;]+≥\s*0$/u.test(t) && /[,;]/.test(t)) return;
      const s = /^(.+?)\s*(≤|≥|=|<|>)\s*(.+)$/.exec(t);
      if (!s || /[≤≥=<>]/.test(s[3])) {
        m.skipped.push(constraints[k]);
        return;
      }
      try {
        const l = linear(s[1]), r = linear(s[3]), sign2 = s[2] === "<" ? "≤" : s[2] === ">" ? "≥" : s[2];
        let a = tidy(l.a - r.a), b = tidy(l.b - r.b), c = tidy(r.c - l.c), way2 = sign2 === "≤" ? 1 : sign2 === "≥" ? -1 : 0;
        if (!a && !b) return;
        if (c === 0 && way2 && (a && !b && a * way2 < 0 || b && !a && b * way2 < 0)) return;
        m.limits.push({ name: labels[k], md: `$${constraints[k].replace(/\$/g, "").replace(/(\d),(?=\d)/g, "$1{,}").replace(/<=|≤/g, "\\leq ").replace(/>=|≥/g, "\\geq ").replace(/([a-z])(\d+)(?!\w)/g, "$1_$2").replace(/\s*\*\s*/g, "")}$`, a, b, c, way: way2 });
      } catch {
        m.skipped.push(constraints[k]);
      }
    });
    if (!m.limits.length) return false;
    if (all.length) {
      try {
        const text = texts[0];
        m.goal = { ...linear(text), way: all[0][0] === "max" ? 1 : -1, md: all[0][1].replace(/\$/g, "").replace(/^\s*(\w+)\s*(?:\([^()]*\))?\s*=\s*/, "").replace(/([a-z])(\d+)(?!\w)/g, "$1_$2").replace(/\s*\*\s*/g, ""), name: (/^\s*\$?\s*(\w+)\s*(?:\([^()]*\))?\s*=/.exec(all[0][1]) || [, "Z"])[1] };
      } catch {
        m.skipped.push(all[0].join(": "));
      }
    }
    const first = m.options.level && numbersOf(m.options.level[0].replace(/\$/g, "").replace(/^[^=]*=/, "").trim(), lang);
    m.level = first && first.length === 1 ? { z: first[0].v } : null;
    solve(m);
    if (m.options.level && !m.level) m.skipped.push(`level: ${m.options.level[0]}`);
    const way = (m.options.path || []).flatMap((t) => t.replace(/\$/g, "").split(/\s*(?:-+>|→|\\to(?![A-Za-z])|--?|–|[,;])\s*/)).map((t) => t.trim()).filter(Boolean).map((t) => m.vertices.findIndex((v) => v.name === t));
    const edge = (a, b) => {
      const d = Math.abs(a - b);
      return d === 1 || d === m.vertices.length - 1;
    };
    m.path = way.length > 1 && way.every((v, k) => v >= 0 && (!k || edge(way[k - 1], v))) ? way : null;
    if (way.length && !m.path) m.skipped.push(`path: ${m.options.path.join(", ")}`);
    const place = (v) => `${fr2 ? "de coordonnées" : "with coordinates"} ${exact(v.x, lang).md} ${fr2 ? "et" : "and"} ${exact(v.y, lang).md}`;
    for (const c of m.lost) m.warnings.push(fr2 ? `Le point $${c.name}$, ${place(c)}, n'est pas un sommet de la région.` : `The point $${c.name}$, ${place(c)}, is not a vertex of the region.`);
    for (const v of m.missing) m.warnings.push(fr2 ? `Il manque le sommet $${v.name}$, ${place(v)}, dans la liste des sommets.` : `The vertex $${v.name}$, ${place(v)}, is missing from the list of vertices.`);
    for (const p2 of m.points) if (!p2.on) m.warnings.push(fr2 ? `Le point $${p2.name}$, ${place(p2)}, n'est sur aucune droite.` : `The point $${p2.name}$, ${place(p2)}, is on none of the lines.`);
    if (!m.x.label) m.x.label = `$${m.names[0]}$`;
    if (!m.y.label) m.y.label = `$${m.names[1]}$`;
  }
  function solve(m) {
    const lines = [...m.limits, { a: 1, b: 0, c: 0, way: -1, axis: true }, { a: 0, b: 1, c: 0, way: -1, axis: true }];
    const on = (l, p) => Math.abs(l.a * p.x + l.b * p.y - l.c) <= (Math.abs(l.a) + Math.abs(l.b)) * (6e-3 + 1e-3 * Math.max(Math.abs(p.x), Math.abs(p.y)));
    const ok = (x, y) => lines.every((l) => {
      const d = l.a * x + l.b * y - l.c, e = 1e-7 * (1 + Math.abs(l.c));
      return l.way ? d * l.way <= e : Math.abs(d) <= e;
    });
    const found = [];
    lines.forEach((l, i) => lines.slice(i + 1).forEach((k) => {
      const det = l.a * k.b - k.a * l.b;
      if (Math.abs(det) < 1e-12) return;
      const x = tidy((l.c * k.b - k.c * l.b) / det), y = tidy((l.a * k.c - k.a * l.c) / det);
      if (ok(x, y) && !found.some((v) => Math.abs(v.x - x) < 1e-7 && Math.abs(v.y - y) < 1e-7)) found.push({ x: x + 0, y: y + 0 });
    }));
    const cx = found.reduce((s, v) => s + v.x, 0) / (found.length || 1), cy = found.reduce((s, v) => s + v.y, 0) / (found.length || 1);
    found.sort((u, v) => Math.atan2(u.y - cy, u.x - cx) - Math.atan2(v.y - cy, v.x - cx));
    const first = found.reduce((best2, v, k) => v.x + v.y < found[best2].x + found[best2].y - 1e-9 ? k : best2, 0);
    m.vertices = [...found.slice(first), ...found.slice(0, first)];
    const given = [...m.corners], letters = [..."PQRSTUVWXYZABCDEFGHIJ"].filter((c) => !given.some((g) => g.name === c) && !m.points.some((g) => g.name === c)), off = (a, b) => Math.abs(a - b) / (6e-3 + 1e-3 * Math.abs(b));
    m.missing = [];
    for (const v of m.vertices) {
      const far2 = (c2) => Math.max(off(c2.x, v.x), off(c2.y, v.y)), [c] = given.filter((g) => far2(g) <= 1).sort((a, b) => far2(a) - far2(b));
      if (c) {
        v.name = c.name;
        given.splice(given.indexOf(c), 1);
        continue;
      }
      v.name = !v.x && !v.y ? "O" : letters.shift();
      if (m.corners.length && v.name !== "O") m.missing.push(v);
    }
    m.lost = given;
    m.empty = !m.vertices.length;
    const cut = (side) => m.limits.map((l) => l[side] ? l.c / l[side] : NaN).filter((v) => v > 1e-9 && Number.isFinite(v));
    const size = (side, axis) => {
      const far2 = Math.max(0, ...m.vertices.map((v) => v[axis])), cuts = cut(side), near2 = cuts.filter((v) => !far2 || v <= far2 * 2.6);
      return Math.max(far2 * 1.12, ...near2, near2.length ? 0 : Math.min(...cuts.length ? cuts : [1]), far2 ? 0 : 1);
    };
    let w = size("a", "x"), h = size("b", "y");
    for (const p of m.points) p.on = m.limits.some((l) => on(l, p));
    for (const p of m.points) if (p.on && p.x <= w * 2.6 && p.y <= h * 2.6) {
      w = Math.max(w, p.x * 1.02);
      h = Math.max(h, p.y * 1.02);
    }
    const far = 1e4 * Math.max(w, h);
    m.endless = !m.empty && Array.from({ length: 91 }, (_, k) => k * Math.PI / 180).some((t) => m.vertices.some((v) => ok(v.x + far * Math.cos(t), v.y + far * Math.sin(t))));
    Object.assign(m.x, graduate(0, w * (m.endless ? 1.25 : 1), { parts: 8 }));
    Object.assign(m.y, graduate(0, h * (m.endless ? 1.25 : 1), { parts: 8 }));
    for (const p of m.points) p.seen = p.on && p.x >= 0 && p.y >= 0 && p.x <= m.x.to * (1 + 1e-9) && p.y <= m.y.to * (1 + 1e-9);
    for (const l of m.limits) {
      l.points = twoPoints(l, m);
      l.own = m.points.map((p, k) => k).filter((k) => m.points[k].seen && on(l, m.points[k]));
    }
    if (!m.goal || m.empty) {
      m.level = null;
      return;
    }
    if (m.level) {
      m.level.points = twoPoints({ a: m.goal.a, b: m.goal.b, c: tidy(m.level.z - m.goal.c) }, m);
      if (m.level.points.length < 2) m.level = null;
    }
    const z = (v) => tidy(m.goal.a * v.x + m.goal.b * v.y + m.goal.c), values = m.vertices.map(z), best = m.goal.way > 0 ? Math.max(...values) : Math.min(...values);
    const runs = m.endless && Array.from({ length: 91 }, (_, k) => k * Math.PI / 180).some((t) => m.vertices.some((v) => ok(v.x + far * Math.cos(t), v.y + far * Math.sin(t)) && (z({ x: v.x + far * Math.cos(t), y: v.y + far * Math.sin(t) }) - best) * m.goal.way > 1e-6 * far));
    if (runs) {
      m.runs = true;
      return;
    }
    m.best = { z: best, at: m.vertices.filter((v, k) => Math.abs(values[k] - best) < 1e-7 * (1 + Math.abs(best))) };
    m.best.points = twoPoints({ a: m.goal.a, b: m.goal.b, c: tidy(best - m.goal.c) }, m);
  }
  function twoPoints({ a, b, c }, m) {
    const X = m.x.to, Y = m.y.to, y = (x2) => tidy((c - a * x2) / b), x = (v) => tidy((c - b * v) / a);
    if (!b) return [{ x: tidy(c / a), y: 0 }, { x: tidy(c / a), y: Y }];
    if (!a) return [{ x: 0, y: tidy(c / b) }, { x: X, y: tidy(c / b) }];
    const inside2 = (p) => p.x >= -1e-9 && p.x <= X * (1 + 1e-9) && p.y >= -1e-9 && p.y <= Y * (1 + 1e-9);
    const list3 = [{ x: 0, y: y(0) }, { x: x(0), y: 0 }, { x: X, y: y(X) }, { x: x(Y), y: Y }].filter(inside2);
    const apart = list3.filter((p, k) => list3.findIndex((o) => Math.hypot((o.x - p.x) / X, (o.y - p.y) / Y) < 1e-6) === k);
    if (apart.length < 2) return apart.length ? [apart[0], apart[0]] : [];
    const simple = (v) => Math.abs(v - Number(v.toFixed(1))) < 1e-9;
    if (!simple(apart[1].x) || !simple(apart[1].y)) {
      const t = [...m.x.ticks].reverse().map((v) => ({ x: v, y: y(v) })).find((p) => inside2(p) && simple(p.y) && Math.abs(p.x - apart[0].x) > X * 0.25);
      if (t && !(apart[1].x === 0 || apart[1].y === 0)) return [apart[0], t];
    }
    return apart.slice(0, 2);
  }
  function cutNames(text) {
    const out = [""];
    let depth = 0;
    for (const c of String(text)) {
      if (/[{([]/.test(c)) depth++;
      else if (/[})\]]/.test(c)) depth--;
      if (!depth && /[,;]/.test(c)) out.push("");
      else out[out.length - 1] += c;
    }
    return out.map((p) => p.trim()).filter(Boolean);
  }
  function arrowLine(t) {
    let m = DELTA.exec(t);
    if (m) return `${m[1]} -> ${/^\\?\{/.test(m[1]) ? m[3] : m[3].replace(/^\\?\{(.*?)\\?\}$/, "$1")} : ${m[2]}`;
    if ((m = /^(.+?)\s*(-{1,2}>|--)\s*\|(.+?)\|\s*(.+)$/.exec(t)) || (m = /^(\S+)\s*--?\s*([^\s>-](?:[^>-]*[^\s>-])?)\s*-{1,2}>\s*([^:]+)$/.exec(t))) return m.length > 4 ? `${m[1]} ${m[2]} ${m[4]} : ${m[3]}` : `${m[1]} -> ${m[3]} : ${m[2]}`;
    if (m = /^(.+?)\s*\[\s*label\s*=\s*"?(.*?)"?\s*\]$/i.exec(t)) return `${m[1]} : ${m[2]}`;
    return t;
  }
  function symbols(text) {
    const list3 = /^[,;]$/.test(text.trim()) ? [text.trim()] : text.split(/\s*[,;]\s*(?=\S)/).map((p) => p.trim()).filter(Boolean);
    return list3.map((p) => /^\\?\$$/.test(p) ? named(p) : /[$`]/.test(p) ? p : /^(?:\\(?:var)?epsilon|epsilon|eps|ε|ϵ)$/i.test(p) ? "$\\varepsilon$" : new RegExp("^(?:\\\\[A-Za-z]|\\p{L}['′]?$|\\d+$|\\p{L}_\\w$)", "u").test(p) || /^[\p{L} ]{4,}$/u.test(p) || new RegExp("^\\p{Lu}\\p{L}*$", "u").test(p) ? named(p) : `\`${p.replace(/^"(.*)"$/, "$1")}\``);
  }
  function readNetwork(m, lines, lang) {
    const auto = m.kind === "automaton";
    m.nodes = [];
    m.edges = [];
    if (auto) {
      m.initial = [];
      m.finals = [];
    }
    const ids = /* @__PURE__ */ new Map(), names = (m.options.marks || []).map((t) => parts(t).map(named))[0] || null;
    const marks = (text) => {
      const list3 = text.split(/\s*[|;]\s*/), more = text.split(names && names.length > 1 ? /\s*[,/]\s*/ : /,\s+/);
      return (list3.length < 2 && more.length > 1 && more.length <= Math.max(2, names ? names.length : 2) ? more : list3).map(named);
    };
    const signed = (raw) => auto ? null : /^(\S(?:.*\S)?)\s*\(\s*([-+*/=%<>!&|^.:]{1,3}|=?\[ ?\]=?|[^\p{L}\d\s()]|u?minus|u?plus|and|or|not|et|ou|non|div|mod)\s*\)$/iu.exec(raw.trim());
    const operator = (sign2) => sign2 ? { short: named(sign2[1]), sign: /^[-\u2212]$/.test(sign2[2]) ? "$-$" : /^\w+$/.test(sign2[2]) ? sign2[2] : `\`${sign2[2]}\`` } : { short: "", sign: "" };
    const id = (raw) => plainMaths((signed(raw) || [0, raw])[1]).replace(/\s+/g, ""), known = (raw) => {
      const k = id(raw);
      if (ids.has(k)) return ids.get(k);
      const near2 = [...ids].filter(([o]) => o.toLowerCase() === k.toLowerCase());
      return near2.length === 1 ? near2[0][1] : void 0;
    };
    const add = (list3, k) => {
      if (list3 && !list3.includes(k)) list3.push(k);
    };
    const circles = /* @__PURE__ */ new Map(), before = /* @__PURE__ */ new Set();
    const circleOf = (raw) => {
      const k = id(raw);
      if (signed(raw) || circles.has(k)) return k;
      for (const [c, list3] of circles) if (list3.includes(k)) return c;
      return k;
    };
    const node = (raw, old) => {
      let s = raw.trim().replace(/^"(.*)"$/, "$1"), last = false;
      if (auto && /^\(\(.*\)\)$|^\*\S+$|^\S+\*$/.test(s)) {
        last = true;
        s = s.replace(/^\(\((.*)\)\)$/, "$1").replace(/^\*|\*$/g, "");
      }
      s = s.replace(/^\((.*)\)$/, "$1");
      const k = old ? `${id(s)} ` : circleOf(s), sign2 = signed(s);
      if (old && new RegExp("^\\p{L}+$", "u").test(s)) s += "_0";
      if (ids.has(k) && sign2) Object.assign(m.nodes[ids.get(k)], { label: named(s), ...operator(sign2) });
      if (!ids.has(k)) {
        const set = auto && /^\\?\{(.*?)\\?\}$/.exec(s);
        ids.set(k, m.nodes.length);
        m.nodes.push({ label: set ? `$\\{${cutNames(set[1]).join(", ")}\\}$` : named(s), ...operator(sign2), marks: [] });
      }
      if (last) add(m.finals, ids.get(k));
      return ids.get(k);
    };
    const ARROW5 = /^(.+?)\s*(<-{1,2}>|-{1,2}>|→|\\to(?![A-Za-z])|\\rightarrow|<-{1,2}|←|--|—|–|\s-\s)\s*([^:]+?)\s*(?::\s*(.*))?$/;
    const join = (one, two, sign2, text) => {
      const back = /^(?:<-{1,2}|←)$/.test(sign2), from = back ? two : one, to = back ? one : two, twin = auto && m.edges.find((e) => e.from === from && e.to === to);
      const list3 = auto ? symbols(text) : [named(text)].filter(Boolean);
      if (twin) {
        for (const s of list3) if (!twin.list.includes(s)) twin.list.push(s);
        twin.label = twin.list.join(", ");
        return;
      }
      m.edges.push({ from, to, list: list3, label: list3.join(", "), dummy: !auto && /^(?:(?:tache|arc|fleche) )?(?:fictive?|dummy)\b/.test(bare(text)), arrow: auto || /[<>→←]|to|arrow/.test(sign2), both: !auto && /^<-+>$/.test(sign2) });
    };
    const starts = new Set(auto ? [] : lines.map((l) => ARROW5.exec(arrowLine(l.trim()))).filter(Boolean).map((e) => id(e[1])));
    const ends = (e) => starts.has(id(e[3])) ? [e[3]] : cutNames(e[3]);
    const rows = auto ? [] : lines.map((l) => ARROW5.exec(arrowLine(l.trim().replace(/;$/, "")))).filter((e) => e && !/^(?:<-{1,2}|←)$/.test(e[2]) && !ARROW5.test(e[3]));
    for (const e of rows) for (const raw of [e[1], ...ends(e)]) {
      const s = signed(raw);
      if (s && !circles.has(id(raw))) circles.set(id(raw), cutNames(s[1]).map(id));
    }
    if (circles.size) {
      const links = [], loose = [], old = /* @__PURE__ */ new Set(), first = (k) => rows.findIndex((e) => circleOf(e[1]) === k);
      rows.forEach((e, i) => ends(e).forEach((raw) => {
        const from = circleOf(e[1]), to = circleOf(raw);
        if (signed(raw) || !circles.has(to)) links.push([from, to]);
        else loose.push([from, to, id(raw), from === to ? 0 : first(to) < i ? 1 : 2]);
      }));
      const reaches = (a, b, seen = []) => a === b || !seen.includes(a) && (seen.push(a), links.some(([x, y]) => x === a && reaches(y, b, seen)));
      for (const l of loose.sort((p, q) => p[3] - q[3])) {
        if (l[3] === 2 && old.has(l[2]) || reaches(l[1], l[0])) {
          old.add(l[2]);
          before.add(`${l[0]}>${l[2]}`);
        } else links.push(l);
      }
    }
    for (const l of lines) {
      const t = arrowLine(auto && /[:,]\s*;$/.test(l.trim()) ? l.trim() : l.trim().replace(/;$/, "")), start = auto && /^(?:\[\*\]|(?:start|d[ée]but|d[ée]part|init)(?!\w))?\s*(?:-{1,2}>|→|\\to(?![A-Za-z]))\s*([^:]+)$/i.exec(t), stop = auto && /^(.+?)\s*(?:-{1,2}>|→)\s*\[\*\]/.exec(t);
      if (start) {
        for (const s of cutNames(start[1])) add(m.initial, node(s));
        continue;
      }
      if (stop) {
        add(m.finals, node(stop[1]));
        continue;
      }
      const e = ARROW5.exec(t);
      if (e) {
        const text = (e[4] || "").trim(), next2 = ARROW5.exec(e[3]);
        if (next2 && text) {
          m.skipped.push(t);
          continue;
        }
        if (next2) {
          const stops = t.split(/\s*(?:<?-{1,2}>|→|--)\s*/).map(node);
          stops.slice(1).forEach((k, i) => join(stops[i], k, e[2], ""));
          continue;
        }
        const one = node(e[1]);
        for (const to of ends(e)) join(one, node(to, before.has(`${circleOf(e[1])}>${id(to)}`)), e[2], text);
        continue;
      }
      const r = pair(t), word = auto && r && cutNames(r.value).map((v) => ["initial", "final"].find((k) => KEYS[k].test(bare(v))));
      if (word && word.length && word.every(Boolean)) {
        const k = node(r.label);
        word.forEach((w) => add(w === "initial" ? m.initial : m.finals, k));
      } else if (r) m.nodes[node(r.label)].marks = marks(r.value);
      else if (/^\S+$/.test(t)) node(t);
      else m.skipped.push(t);
    }
    if (!m.edges.length) return false;
    if (auto) {
      const none = /^(?:none|aucune?|no|non|-|∅|\\varnothing|\\emptyset)$/i;
      for (const [option, out] of [["initial", m.initial], ["final", m.finals]]) for (const text of m.options[option] || []) {
        const s = text.replace(/\$/g, "").replace(/[.\s]+$/, "").trim(), whole2 = known(s), inside2 = /^\\?\{(.*?)\\?\}$/.exec(s);
        if (none.test(s)) continue;
        const list3 = whole2 !== void 0 ? [s] : cutNames(inside2 && cutNames(s).length === 1 ? inside2[1] : s).flatMap((p) => known(p) !== void 0 ? [p] : p.split(/\s+(?:et|and)\s+|\s+/));
        for (const p of list3) if (known(p) === void 0) m.skipped.push(`${option}: ${p}`);
        else add(out, known(p));
      }
      if (!m.initial.length) m.warnings.push(lang === "fr" ? "L'état initial n'est pas indiqué." : "The initial state is not given.");
      if (!m.finals.length && !m.options.final && !m.nodes.every((n) => /^\$?I_?\{?\d/.test(n.label))) m.warnings.push(lang === "fr" ? "Aucun état final n'est indiqué." : "No final state is given.");
    }
    const link2 = (a, b) => m.edges.find((e) => e.from === a && e.to === b || (!e.arrow || e.both) && e.from === b && e.to === a);
    m.paths = [];
    for (const text of m.options.path || []) {
      const s = text.replace(/\$/g, "").replace(/\\(?:to|rightarrow)(?![A-Za-z])|→/g, "->");
      const several = /;/.test(s) || /,/.test(s) && /-/.test(s), groups = several ? s.split(/[;,]/) : [s];
      for (const g of groups) {
        const stops = g.trim().split(/\s*(?:-{1,2}>|--|-|,|\s)\s*/).filter(Boolean).map(known);
        const used = stops.slice(1).map((b, k) => link2(stops[k], b));
        if (stops.length < 2 || stops.includes(void 0) || used.some((e) => !e)) {
          m.skipped.push(`path: ${g.trim()}`);
          continue;
        }
        used.forEach((e) => {
          e.bold = true;
        });
        m.paths.push({ stops, used, several });
      }
    }
    m.markNames = names;
  }
  function readGantt(m, lines, lang) {
    m.bars = [];
    m.rows = [];
    for (const l of lines) {
      const r = pair(l.replace(new RegExp("(\\d)\\s*(?:->|→|[-–—]|jusqu['’]à|à|to|until)\\s*(?=\\d[\\d.,]*\\s*\\p{L}*\\s*$)", "u"), "$1 ; ")), n = r && parts(r.value.replace(/^[[\](]|[[\])]$/g, "")).map((p) => amount(p, lang));
      if (!n || n.length !== 2 || !n[0] || !n[1] || !(n[1].v > n[0].v)) {
        m.skipped.push(l.trim());
        continue;
      }
      const label = named(r.label);
      let row = m.rows.findIndex((x) => x.label === label);
      if (row < 0) row = m.rows.push({ label }) - 1;
      m.bars.push({ row, label, a: n[0], b: n[1] });
    }
    if (!m.bars.length) return false;
    m.one = (m.options.one || []).some((v) => !/^(?:no|non|false|faux|0)$/.test(bare(v)));
    const critical = (m.options.critical || []).flatMap((t) => t.replace(/\$/g, "").split(/\s*(?:->|→|-|,|;|\s)\s*/)).filter(Boolean).map(key);
    m.bars.forEach((b) => {
      b.critical = critical.includes(key(b.label));
    });
    const end = Math.max(...m.bars.map((b) => b.b.v)), whole2 = m.bars.every((b) => Number.isInteger(b.a.v) && Number.isInteger(b.b.v));
    Object.assign(m.x, graduate(0, end, { whole: whole2, parts: whole2 && end <= 20 ? end : 10 }));
  }
  function readTiming(m, lines, lang) {
    m.signals = [];
    m.message = ((m.options.bits || [])[0] || "").replace(/[^01]/g, "");
    const LEVEL = /[-+−–]?\s*V(?![A-Za-z])|[-+−–]1|0\s*V?(?![A-Za-z])|[1xX?+−–-]/g;
    for (const l of lines) {
      const r = pair(l), said2 = r && r.value.replace(/\$/g, ""), list3 = said2 && said2.match(LEVEL);
      if (!list3 || said2.replace(LEVEL, "").replace(/[\s,;|]+/g, "")) {
        m.skipped.push(l.trim());
        continue;
      }
      const volts = /\+|V|[-−–]1/.test(said2) || !!m.message && /[-−–]/.test(said2);
      m.signals.push({ label: volts ? r.label : named(r.label), volts, bits: list3.map((b) => /^[xX?]$/.test(b) || !volts && /^[-−–]$/.test(b) ? null : /^0/.test(b) ? 0 : /^[-−–]/.test(b) ? -1 : 1) });
    }
    if (!m.signals.length) return false;
    const sizes = m.signals.map((s) => s.bits.length), least = Math.min(...sizes), most = Math.max(...sizes);
    m.length = m.message.length || (most === 2 * least && sizes.every((k) => k === least || k === most) ? least : most);
    for (const s of m.signals) {
      s.half = s.bits.length === 2 * m.length;
      if (!s.half && s.bits.length !== m.length) m.warnings.push(lang === "fr" ? `Le signal ${s.label} a ${s.bits.length} niveaux pour ${m.length} ${m.message ? "bits" : "périodes"}.` : `The signal ${s.label} has ${s.bits.length} levels for ${m.length} ${m.message ? "bits" : "periods"}.`);
    }
  }
  function readCircuit(m, lines) {
    m.gates = [];
    m.outputs = [];
    m.inputs = [];
    const plain = (name) => name.replace(/\\(?:text|mathrm|operatorname)(?![A-Za-z])|[\s_{}$\\]/g, ""), listed = (k) => (m.options[k] || []).flatMap((t) => t.split(/\s*[,;]\s*/)).map((t) => t.replace(/\$/g, "").trim()).filter(Boolean);
    const rows = lines.map((l) => {
      const e = /^\s*([^=]+?)\s*=\s*(.+)$/.exec(l.replace(/\$/g, "").trim());
      return { l: l.trim(), name: e && e[1], id: e && plain(e[1]), body: e && e[2] };
    });
    const known = [...listed("inputs"), ...rows.filter((r) => r.name).map((r) => r.name)];
    const seen = /* @__PURE__ */ new Map(), defined = /* @__PURE__ */ new Map(), used = /* @__PURE__ */ new Set(), all = [];
    const input = (name) => {
      const k = `i${plain(name)}`;
      if (!seen.has(k)) {
        seen.set(k, { input: m.inputs.length });
        m.inputs.push({ label: named(name) });
      }
      return seen.get(k);
    };
    const gate = (type, from) => {
      const k = `${type}(${from.map((f) => f.input !== void 0 ? `i${f.input}` : `g${f.gate}`).join()})`;
      if (!seen.has(k)) {
        seen.set(k, { gate: m.gates.length });
        m.gates.push({ type, from });
      }
      return seen.get(k);
    };
    const build = (t) => {
      if (!t.name) return gate(t.type, t.from.map(build));
      const id = plain(t.name);
      if (!defined.has(id)) return input(t.name);
      used.add(id);
      return defined.get(id);
    };
    listed("inputs").forEach(input);
    for (const r of rows) {
      const tree = r.name && logic(r.body, known);
      if (!tree) {
        m.skipped.push(r.l);
        continue;
      }
      const from = build(tree);
      defined.set(r.id, from);
      all.push({ label: named(r.name), from, id: r.id });
    }
    const asked = listed("outputs").map(plain);
    m.outputs = all.filter((o) => asked.length ? asked.includes(o.id) : !used.has(o.id));
    if (!m.outputs.length) m.outputs = all;
    const live = new Set([...m.gates.flatMap((g) => g.from), ...m.outputs.map((o) => o.from)].map((f) => f.input)), left = m.inputs.map((_, k) => k).filter((k) => live.has(k));
    m.inputs = left.map((k) => m.inputs[k]);
    for (const f of seen.values()) if (f.input !== void 0) f.input = left.indexOf(f.input);
    return m.outputs.length > 0 && m.gates.length > 0;
  }
  var OPERATORS = { and: ".", et: ".", or: "+", ou: "+", xor: "⊕", "ou exclusif": "⊕", xnor: "⊙", nxor: "⊙", nand: "⊼", nor: "⊽", not: "¬", non: "¬" };
  var GATE_OF = { ".": "and", "+": "or", "⊕": "xor", "⊙": "xnor", "⊼": "nand", "⊽": "nor" };
  function logic(source, known = []) {
    const flat = (t) => t.replace(/\\(?:text|mathrm|operatorname|mathbin)\s*\{([^{}]*)\}/g, " $1 ").replace(/_\{\s*(\w+)\s*\}/g, "_$1");
    let s = flat(source.replace(/\\(?:left|right)(?![A-Za-z])/g, "")).replace(/\\(?:cdot|land|wedge|times)(?![A-Za-z])|[·∧*]|&&?/g, ".").replace(/\\(?:lor|vee)(?![A-Za-z])|∨|\|\|?/g, "+").replace(/\\oplus(?![A-Za-z])/g, "⊕").replace(/\\odot(?![A-Za-z])/g, "⊙").replace(/\\uparrow(?![A-Za-z])/g, "⊼").replace(/\\downarrow(?![A-Za-z])/g, "⊽").replace(/\\(?:lnot|neg)(?![A-Za-z])|[!~/]/g, "¬").replace(/\\[,; ]/g, " ").replace(/(^|[^\p{L}\\_])(ou exclusif|xnor|nxor|xor|nand|nor|and|et|or|ou|not|non)(?![\p{L}\d_])/giu, (x, before, w) => `${before}${OPERATORS[w.toLowerCase()]}`);
    for (let k = 0; k < 12 && /\\(?:overline|bar)/.test(s); k++) s = s.replace(/\\(?:overline|bar)\s*\{([^{}\\]*)\}/g, "¬($1)").replace(/\\(?:overline|bar)\s*(\w)/g, "¬$1");
    const long = known.map((n) => flat(n).trim()).filter((n) => n.length > 1 && new RegExp("^\\p{L}[\\w']*$", "u").test(n)).sort((a, b) => b.length - a.length);
    const tokens = s.match(new RegExp(`${long.map((n) => `${n}(?![\\p{L}\\d_])|`).join("")}[.+⊕⊙⊼⊽()¬'′,]|\\p{Lu}\\p{Ll}+\\d*(?![\\p{L}_])|\\p{L}(?:_\\w+|\\d+)?|[01](?!\\d)|\\S`, "gu")) || [];
    let at2 = 0;
    const chain = (next2, sign2, type) => () => {
      const list3 = [next2()];
      while (tokens[at2] === sign2 || type === "and" && tokens[at2] && /^[\p{L}(¬]/u.test(tokens[at2])) {
        if (tokens[at2] === sign2) at2++;
        list3.push(next2());
      }
      return list3.length > 1 ? { type, from: list3 } : list3[0];
    };
    const not = (t) => t.type === "and" ? { ...t, type: "nand" } : t.type === "or" ? { ...t, type: "nor" } : t.type === "xor" ? { ...t, type: "xnor" } : { type: "not", from: [t] };
    const one = () => {
      const t = tokens[at2++];
      let a;
      if (t === "¬") return not(one());
      if (t === "(") {
        a = or();
        if (tokens[at2++] !== ")") throw new Error(") missing");
      } else if (GATE_OF[t] && tokens[at2] === "(") {
        const list3 = [];
        do {
          at2++;
          list3.push(or());
        } while (tokens[at2] === ",");
        if (tokens[at2++] !== ")") throw new Error(") missing");
        a = { type: GATE_OF[t], from: list3 };
      } else if (t && /^[\p{L}01]/u.test(t)) a = { name: t.replace(/_(\w{2,})$/, "_{$1}") };
      else throw new Error("unexpected");
      while (tokens[at2] === "'" || tokens[at2] === "′") {
        at2++;
        a = not(a);
      }
      return a;
    };
    const and = chain(chain(one, "⊼", "nand"), ".", "and"), same2 = chain(and, "⊙", "xnor"), xor = chain(same2, "⊕", "xor"), or = chain(chain(xor, "⊽", "nor"), "+", "or");
    try {
      const r = or();
      return at2 === tokens.length ? r : null;
    } catch {
      return null;
    }
  }
  var READ = {
    bars: readBars,
    line: readBars,
    histogram: readHistogram,
    cumulative: readCumulative,
    cdf: readSteps,
    curve: readCurve,
    scatter: readScatter,
    tree: readTree,
    pie: readPie,
    box: readBox,
    venn: readVenn,
    lp: readProgram,
    network: readNetwork,
    automaton: readNetwork,
    gantt: readGantt,
    timing: readTiming,
    circuit: readCircuit
  };
  var NAMES = {
    fr: { bars: "Diagramme en barres", line: "Courbe", histogram: "Histogramme", cumulative: "Courbe cumulative", cdf: "Fonction de répartition", curve: "Courbe", scatter: "Nuage de points", tree: "Arbre", pie: "Diagramme circulaire", box: "Boîte à moustaches", venn: "Diagramme de Venn", lp: "Méthode graphique", network: "Graphe", automaton: "Automate", gantt: "Diagramme de Gantt", timing: "Chronogramme", circuit: "Logigramme" },
    en: { bars: "Bar chart", line: "Line graph", histogram: "Histogram", cumulative: "Cumulative curve", cdf: "Distribution function", curve: "Curve", scatter: "Scatter plot", tree: "Tree", pie: "Pie chart", box: "Box plot", venn: "Venn diagram", lp: "Graphical method", network: "Graph", automaton: "Automaton", gantt: "Gantt chart", timing: "Timing diagram", circuit: "Logic circuit" }
  };
  function graphKind(m, lang) {
    if (m.kind === "bars" && m.numeric && lang === "fr") return "Diagramme en bâtons";
    if (m.kind === "timing" && m.signals.some((s) => s.volts)) return lang === "fr" ? "Codage en ligne" : "Line code";
    if (m.kind === "tree" && m.odds) return lang === "fr" ? "Arbre de probabilités" : "Probability tree";
    return NAMES[lang === "fr" ? "fr" : "en"][m.kind];
  }
  function graphTrouble(m, lang) {
    const n = m.skipped.length, fr2 = lang === "fr";
    return [
      n ? fr2 ? `Attention, il manque quelque chose à ce dessin : ${n} ${n > 1 ? "lignes n'ont pas pu être lues" : "ligne n'a pas pu être lue"}.` : `Careful, something is missing from this drawing: ${n} ${n > 1 ? "lines" : "line"} could not be read.` : "",
      ...m.warnings.map((w) => `${fr2 ? "Attention" : "Careful"} : ${w[0].toLowerCase()}${w.slice(1)}`.replace(fr2 ? "" : " :", fr2 ? "" : ":"))
    ].filter(Boolean).join(" ");
  }
  function graphTitle(m, lang, between = lang === "fr" ? " : " : ": ") {
    const kind = graphKind(m, lang), title = m.title ? named(m.title) : "";
    return !title ? kind : bare(title).startsWith(bare(kind)) ? title : `${kind}${between}${title}`;
  }
  function graphIntro(m, lang) {
    const n = graphSteps2(m, lang).length, trouble = graphTrouble(m, lang);
    return `${graphTitle(m, lang, ". ")}. ${n} ${lang === "fr" ? n > 1 ? "étapes" : "étape" : n > 1 ? "steps" : "step"}.${trouble ? ` ${trouble}` : ""}`;
  }
  function graphSteps2(m, lang = "fr") {
    const fr2 = lang === "fr", steps = [], n = (v, d) => number2(v, lang, d);
    const close = (s) => s.split("$").map((p, k) => k % 2 ? p : p.replace(/ +([;:])(?= |$)/g, "$1")).join("$");
    const step = (show, french, english) => steps.push({ text: (fr2 ? french : close(english)).replace(/\s+/g, " ").trim(), show: [].concat(show) });
    const list3 = (items) => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(fr2 && items.some((i) => /\d,\d/.test(i)) ? " ; " : ", ")} ${fr2 ? "et" : "and"} ${items[items.length - 1]}`;
    const label = (a) => a.label ? `, ${a.label}` : "";
    const range = (a) => {
      const at2 = (t) => mark(a, t, lang);
      if (a.list) {
        const marks = `${fr2 ? "marquez" : "mark"} ${list3(a.ticks.map(at2))}`, gaps = a.names ? [] : a.ticks.slice(1).map((t, i) => tidy(t - a.ticks[i])), by = gaps.some((g) => Math.abs(g - gaps[0]) > 1e-9) && commonStep(gaps);
        if (!by) return marks;
        return (a.to - a.from) / by > 20 ? `${marks}, ${fr2 ? "à l'échelle" : "to scale"}` : fr2 ? `de ${at2(a.from)} à ${at2(a.to)}, gradué de ${at2(by)} en ${at2(by)} ; ${marks}` : `from ${at2(a.from)} to ${at2(a.to)}, a mark every ${at2(by)}; ${marks}`;
      }
      if (a.den) return fr2 ? `de 0 à ${at2(a.to)}, une graduation tous les ${at2(a.step)}` : `from 0 to ${at2(a.to)}, a mark every ${at2(a.step)}`;
      return fr2 ? `de ${at2(a.from)} à ${at2(a.to)}, gradué de ${at2(a.step)} en ${at2(a.step)}` : `from ${at2(a.from)} to ${at2(a.to)}, a mark every ${at2(a.step)}`;
    };
    const across = (a = m.x) => step("ax", `L'axe horizontal${label(a)} : ${range(a)}.`, `The horizontal axis${label(a)}: ${range(a)}.`);
    const upwards = (a = m.y) => step("ay", `L'axe vertical${label(a)} : ${range(a)}.`, `The vertical axis${label(a)}: ${range(a)}.`);
    const joined = (key2) => step(key2, "Reliez les points par des segments.", "Join the points with straight lines.");
    const dot = (key2, x, y) => step(key2, `En ${n(x)}, un point à la hauteur ${y}.`, `At ${n(x)}, a point at height ${y}.`);
    if (m.scale) step([], `L'échelle : ${m.scale}.`, `The scale: ${m.scale}.`);
    const SAY = {
      bars() {
        if (m.numeric) across();
        else step("ax", `L'axe horizontal${label(m.x)} : marquez ${list3(m.rows.map((r) => r.label))}.`, `The horizontal axis${label(m.x)}: mark ${list3(m.rows.map((r) => r.label))}.`);
        upwards();
        m.rows.forEach((r, k) => m.numeric ? step(`b:${k}`, `En ${r.label}, un bâton de hauteur ${onAxis(r.value, m.y)}.`, `At ${r.label}, a line of height ${onAxis(r.value, m.y)}.`) : step(`b:${k}`, `${r.label} : une barre de hauteur ${onAxis(r.value, m.y)}.`, `${r.label}: a bar of height ${onAxis(r.value, m.y)}.`));
      },
      line() {
        if (m.numeric) across();
        else step("ax", `L'axe horizontal${label(m.x)} : marquez ${list3(m.rows.map((r) => r.label))}.`, `The horizontal axis${label(m.x)}: mark ${list3(m.rows.map((r) => r.label))}.`);
        upwards();
        m.rows.forEach((r, k) => step(`b:${k}`, `En ${r.label}, un point à la hauteur ${onAxis(r.value, m.y)}.`, `At ${r.label}, a point at height ${onAxis(r.value, m.y)}.`));
        joined("join");
      },
      histogram() {
        across();
        upwards(m.divided && !/densit/i.test(m.y.label) ? { ...m.y, label: `${fr2 ? "la densité" : "the density"} ${m.y.label}` } : m.y);
        m.rows.forEach((r, k) => {
          const h = m.divided ? `$\\frac{${plainTex(r.value, lang)}}{${tex(r.width, lang)}}$, ${near(r.height) ? fr2 ? "soit" : "that is" : fr2 ? "soit environ" : "so about"} ${n(r.height)}` : r.value.md;
          const open = !r.open ? "" : fr2 ? " (classe ouverte : même largeur que sa voisine)" : " (open class: as wide as the one next to it)";
          step(`b:${k}`, `De ${n(r.a)} à ${n(r.b)}${open}, un rectangle de hauteur ${h}.`, `From ${n(r.a)} to ${n(r.b)}${open}, a rectangle of height ${h}.`);
        });
        if (m.has("polygon")) step("poly", `Le polygone : un point au milieu du haut de chaque rectangle, en ${list3(m.rows.map((r) => n((r.a + r.b) / 2)))}, reliés par des segments.`, `The polygon: a point in the middle of the top of each rectangle, at ${list3(m.rows.map((r) => n((r.a + r.b) / 2)))}, joined with straight lines.`);
      },
      cumulative() {
        across();
        upwards();
        m.curves.forEach((c, i) => {
          if (m.curves.length > 1) step([], c.way > 0 ? "La courbe croissante." : "La courbe décroissante, en pointillés.", c.way > 0 ? "The rising curve." : "The falling curve, dashed.");
          c.points.forEach((p, k) => dot(`p:${i}:${k}`, p.x, level(p.y)));
          joined(`j:${i}`);
        });
        const median = m.median && `$Me ${near(m.median.x) ? "=" : "\\approx"} ${tex(m.median.x, lang)}$`;
        if (m.median) step("med", `La médiane : à la hauteur ${level(m.median.y)}, un trait pointillé jusqu'à la courbe, puis un autre vers le bas jusqu'à l'axe : ${median}.`, `The median: at height ${level(m.median.y)}, a dashed line to the curve, then another one down to the axis: ${median}.`);
      },
      cdf() {
        across();
        upwards();
        const { rows } = m, last = rows.length - 1;
        step("s:-1", `Avant ${rows[0].label}, un trait sur l'axe, à la hauteur 0 ; rond vide en ${rows[0].label}.`, `Before ${rows[0].label}, a line on the axis, at height 0; an open circle at ${rows[0].label}.`);
        rows.forEach((r, k) => k < last ? step(`s:${k}`, `De ${r.label} à ${rows[k + 1].label}, un trait horizontal à la hauteur ${onAxis(r.level, m.y)} ; rond plein en ${r.label}, rond vide en ${rows[k + 1].label}.`, `From ${r.label} to ${rows[k + 1].label}, a horizontal line at height ${onAxis(r.level, m.y)}; a filled circle at ${r.label}, an open circle at ${rows[k + 1].label}.`) : step(`s:${k}`, `À partir de ${r.label}, un trait horizontal à la hauteur ${r.level.md} ; rond plein en ${r.label}.`, `From ${r.label} on, a horizontal line at height ${r.level.md}; a filled circle at ${r.label}.`));
      },
      curve() {
        across();
        upwards();
        m.functions.forEach((fn, i) => {
          const many = m.functions.length > 1, dashed = i % 2 === 1;
          if (many) step([], `La courbe de ${named(fn.name)}${dashed ? ", en pointillés" : ""}.`, `The curve of ${named(fn.name)}${dashed ? ", dashed" : ""}.`);
          fn.pieces.forEach((p, k) => {
            const id = `c:${i}:${k}`, a = p.first.x, b = p.last.x;
            const X2 = (v) => m.letters ? mark(m.x, v, lang) : n(v), Y = (v) => m.letters ? mark(m.y, v, lang) : n(v);
            const from = p.a === -Infinity && p.b === Infinity ? fr2 ? "Partout" : "Everywhere" : p.a === -Infinity ? fr2 ? `Avant ${X2(b)}` : `Before ${X2(b)}` : p.b === Infinity ? fr2 ? `À partir de ${X2(a)}` : `From ${X2(a)} on` : fr2 ? `De ${X2(a)} à ${X2(b)}` : `From ${X2(a)} to ${X2(b)}`;
            if (p.zero) return step(id, `${from}, la courbe suit l'axe horizontal, à la hauteur 0.`, `${from}, the curve follows the horizontal axis, at height 0.`);
            if (p.flat) return step(id, `${from}, un trait horizontal à la hauteur ${p.md}.`, `${from}, a horizontal line at height ${p.md}.`);
            if (p.straight) return step(id, `De ${X2(a)} à ${X2(b)}, un segment : il part de la hauteur ${Y(p.first.y)} et arrive à la hauteur ${Y(p.last.y)}.`, `From ${X2(a)} to ${X2(b)}, a straight line: it starts at height ${Y(p.first.y)} and ends at height ${Y(p.last.y)}.`);
            const way = p.way === "up" ? fr2 ? "qui monte" : "that rises" : p.way === "down" ? fr2 ? "qui descend" : "that falls" : p.turn ? p.turn.top ? fr2 ? "qui monte puis descend" : "that rises, then falls" : fr2 ? "qui descend puis remonte" : "that falls, then rises" : "";
            const close2 = p.near === null ? "" : p.near === 0 ? fr2 ? " et se rapproche de l'axe sans le toucher" : " and gets closer to the axis without touching it" : fr2 ? ` et se rapproche de la hauteur ${Y(p.near)} sans l'atteindre` : ` and gets closer to height ${Y(p.near)} without reaching it`;
            const wall = (v) => Math.abs(v) < 1e-9 ? fr2 ? "l'axe vertical" : "the vertical axis" : fr2 ? `la verticale en ${X2(v)}` : `the vertical line at ${X2(v)}`;
            const walls = [[p.opens, a], [p.ends, b]].filter((w) => w[0]).map(([s, v]) => fr2 ? ` Contre ${wall(v)}, elle ${s > 0 ? "monte" : "descend"} sans fin, sans toucher.` : ` Against ${wall(v)}, it goes ${s > 0 ? "up" : "down"} for ever, without touching.`).join("");
            if (m.letters && walls) return step(id, `${from}, une courbe ${way}${close2}.${walls}`, `${from}, a curve ${way}${close2}.${walls}`);
            if (m.letters) return step(id, `${from}, une courbe ${way} : elle part de la hauteur ${Y(p.first.y)}${close2 || ` et arrive à la hauteur ${Y(p.last.y)}`}.`, `${from}, a curve ${way}: it starts at height ${Y(p.first.y)}${close2 || ` and ends at height ${Y(p.last.y)}`}.`);
            p.marks.forEach((q, j) => {
              const top = p.turn && Math.abs(q.x - p.turn.x) < 1e-9;
              step(`q:${i}:${k}:${j}`, `En ${n(q.x)}, un point à la hauteur ${n(q.y)}${top ? p.turn.top ? " : c'est le sommet" : " : c'est le point le plus bas" : ""}.`, `At ${n(q.x)}, a point at height ${n(q.y)}${top ? p.turn.top ? ": it is the top" : ": it is the lowest point" : ""}.`);
            });
            return step(id, `Reliez ces points par une courbe ${way}${close2}.${walls}`, `Join these points with a curve ${way}${close2}.${walls}`);
          });
        });
        const X = (v) => m.letters ? mark(m.x, v, lang) : n(v), floor = m.drops.filter((d) => !d.y1 || !d.y2);
        if (floor.length) step("drop", `En ${list3(floor.map((d) => X(d.x)))}, un trait vertical pointillé jusqu'à l'axe.`, `At ${list3(floor.map((d) => X(d.x)))}, a dashed vertical line down to the axis.`);
        m.drops.filter((d) => d.y1 && d.y2).forEach((d) => step("drop", `En ${X(d.x)}, un trait vertical pointillé de la hauteur ${n(d.y1)} à la hauteur ${n(d.y2)}.`, `At ${X(d.x)}, a dashed vertical line from height ${n(d.y1)} to height ${n(d.y2)}.`));
        m.points.forEach((p, k) => step(`o:${k}`, `Marquez le point : en ${p[0].md}, à la hauteur ${p[1].md}.`, `Mark the point: at ${p[0].md}, height ${p[1].md}.`));
        straightLines();
        m.shades.forEach((s, k) => {
          const where = s.a === -Infinity ? fr2 ? `jusqu'à ${n(s.b)}` : `up to ${n(s.b)}` : s.b === Infinity ? fr2 ? `à partir de ${n(s.a)}` : `from ${n(s.a)} on` : fr2 ? `de ${n(s.a)} à ${n(s.b)}` : `from ${n(s.a)} to ${n(s.b)}`;
          step(`h:${k}`, `Hachurez la surface sous la courbe, ${where}${s.label ? ` : c'est ${s.label}` : ""}.`, `Shade the area under the curve, ${where}${s.label ? `: it is ${s.label}` : ""}.`);
        });
      },
      scatter() {
        across();
        upwards();
        m.points.forEach((p, k) => step(`p:${k}`, `${p.label ? `${p.label} : en` : "En"} ${p.x.md}, un point à la hauteur ${p.y.md}.`, `${p.label ? `${p.label}: at` : "At"} ${p.x.md}, a point at height ${p.y.md}.`));
        if (m.mean) step("mean", `Le point moyen $G$ : en ${n(m.mean.x)}, à la hauteur ${n(m.mean.y)}.`, `The mean point $G$: at ${n(m.mean.x)}, height ${n(m.mean.y)}.`);
        straightLines();
      },
      tree() {
        const from = (node) => node === m.root ? fr2 ? "De la racine" : "From the root" : fr2 ? `De ${node.label}` : `From ${node.label}`;
        if (m.odds) {
          if (m.root.label) step(`n:${m.root.id}`, `À gauche, la racine : ${m.root.label}.`, `On the left, the root: ${m.root.label}.`);
          for (const node of byLevel(m)) {
            if (!node.children.length) continue;
            const twin = node !== m.root && m.nodes.some((x) => x !== node && x.children.length && x.label === node.label);
            const after = twin && node.parent && node.parent !== m.root ? fr2 ? ` (après ${node.parent.label})` : ` (after ${node.parent.label})` : "";
            const c = node.children, said2 = c.map((x) => x.value ? `${x.label}, ${fr2 ? "avec" : "with"} ${x.value.md}` : x.label).join(" ; ");
            step(c.map((x) => `n:${x.id}`), `${from(node)}${after}, ${c.length} ${c.length > 1 ? "branches, de haut en bas" : "branche"} : ${said2}.`, `${from(node)}${after}, ${c.length} ${c.length > 1 ? "branches, from top to bottom" : "branch"}: ${said2}.`);
          }
          m.nodes.filter((x) => x.end).forEach((x) => step(`z:${x.id}`, `Au bout de la branche ${x.end.path.join(", puis ")} : ${x.end.md}.`, `At the end of the branch ${x.end.path.join(", then ")}: ${x.end.md}.`));
          return;
        }
        const inside2 = (x) => x.lines.join(" ; ");
        const row = (depth) => fr2 ? `Ligne ${depth}` : `Row ${depth}`, shift = m.root.label ? 1 : 0;
        step(m.root.children.length && !m.root.label ? m.root.children.map((x) => `n:${x.id}`) : `n:${m.root.id}`, `${row(1)}, ${m.root.label ? "la racine" : "de gauche à droite"} : ${m.root.label ? inside2(m.root) : m.root.children.map(inside2).join(", ")}.`, `${row(1)}, ${m.root.label ? "the root" : "from left to right"}: ${m.root.label ? inside2(m.root) : m.root.children.map(inside2).join(", ")}.`);
        for (const node of byLevel(m)) {
          if (!node.children.length || node === m.root && !m.root.label) continue;
          const own = node.short && byLevel(m).filter((x) => x.short === node.short).length === 1 ? node.short : node.label;
          const twins2 = byLevel(m).filter((x) => x.depth === node.depth && x.label === node.label), which = own === node.label && twins2.length > 1 ? twins2.indexOf(node) + 1 : 0;
          const under = `${row(node.depth + 1 + shift)}, ${which ? fr2 ? `sous le ${which === 1 ? "1er" : `${which}e`} ${node.label}` : `under the ${which}${["th", "st", "nd", "rd"][which % 10] && Math.floor(which / 10) !== 1 ? ["th", "st", "nd", "rd"][which % 10] : "th"} ${node.label}` : fr2 ? `sous ${own}` : `under ${own}`}`;
          const c = node.children, said2 = c.map((x) => `${x.on ? fr2 ? `branche ${x.on}, vers ` : `branch ${x.on}, to ` : ""}${inside2(x)}`), long = said2.some((s) => s.includes(" ; ") || s.includes(", "));
          step(c.map((x) => `n:${x.id}`), `${under}${c.length > 1 ? ", de gauche à droite" : ""} : ${said2.join(long ? " ; puis " : ", ")}.`, `${under}${c.length > 1 ? ", from left to right" : ""}: ${said2.join(long ? " ; then " : ", ")}.`);
        }
      },
      pie() {
        step("round", "Un cercle, avec un premier trait du centre vers le haut.", "A circle, with a first line from the centre to the top.");
        m.rows.forEach((r, k) => {
          const angle = n(r.share * 360, 1), share = n(r.share * 100, 1);
          step(`s:${k}`, `${k ? "Ensuite" : "Dans le sens des aiguilles d'une montre"}, ${r.label} : un angle de ${angle} degrés, soit ${share} %.`, `${k ? "Then" : "Clockwise"}, ${r.label}: an angle of ${angle} degrees, which is ${share}%.`);
        });
      },
      box() {
        across();
        m.boxes.forEach((b, k) => {
          const [lo, q1, me, q3, hi] = b.five.map((v) => v.md), head = b.label ? `${b.label} : ` : "", on = (s) => head ? `${head.replace(" :", fr2 ? " :" : ":")}${s[0].toLowerCase()}${s.slice(1)}` : s;
          step(`b:${k}`, on(`Un rectangle de $Q_1$, ${q1}, à $Q_3$, ${q3}.`), on(`A rectangle from $Q_1$, ${q1}, to $Q_3$, ${q3}.`));
          step(`m:${k}`, `Dans le rectangle, un trait vertical à la médiane, ${me}.`, `In the rectangle, a vertical line at the median, ${me}.`);
          step(`w:${k}`, `À gauche, un trait de ${q1} jusqu'au minimum, ${lo} ; à droite, un trait de ${q3} jusqu'au maximum, ${hi}.`, `On the left, a line from ${q1} to the minimum, ${lo}; on the right, a line from ${q3} to the maximum, ${hi}.`);
        });
      },
      venn() {
        const { sets } = m, k = sets.length;
        step("omega", "Un grand rectangle : $\\Omega$.", "A large rectangle: $\\Omega$.");
        step(
          sets.map((_, i) => `c:${i}`),
          k === 1 ? `Dedans, un cercle : ${sets[0]}.` : k === 2 ? `Dedans, deux cercles qui se coupent : ${sets[0]} à gauche, ${sets[1]} à droite.` : `Dedans, trois cercles qui se coupent : ${sets[0]} en haut à gauche, ${sets[1]} en haut à droite, ${sets[2]} en bas.`,
          k === 1 ? `Inside, a circle: ${sets[0]}.` : k === 2 ? `Inside, two circles that overlap: ${sets[0]} on the left, ${sets[1]} on the right.` : `Inside, three circles that overlap: ${sets[0]} at the top left, ${sets[1]} at the top right, ${sets[2]} at the bottom.`
        );
        m.regions.forEach((r, i) => {
          const inside2 = sets.filter((_, j) => r.mask & 1 << j);
          const where = !inside2.length ? fr2 ? k > 1 ? "Hors des cercles" : "Hors du cercle" : k > 1 ? "Outside the circles" : "Outside the circle" : inside2.length === k && k > 1 ? fr2 ? `Au milieu, dans ${k === 2 ? "les deux cercles" : "les trois cercles"}` : `In the middle, in ${k === 2 ? "both circles" : "all three circles"}` : fr2 ? `Dans ${list3(inside2)} seulement` : `In ${list3(inside2)} only`;
          step(`r:${i}`, `${where} : ${r.value.md}.`, `${where}: ${r.value.md}.`);
        });
        if (m.shade) step("shade", `Hachurez ${m.shade.md}.`, `Shade ${m.shade.md}.`);
      },
      lp() {
        across();
        upwards();
        const e = (v) => exact(v, lang), is = (name, v) => {
          const w = e(v);
          return `$${name} ${w.sign} ${w.tex}$`;
        };
        const [x, y] = m.names, at2 = (p) => `${is(x, p.x)}, ${is(y, p.y)}`;
        const about = (v) => /\\frac/.test(e(v).tex) ? fr2 ? `, environ ${n(v, 2)}` : `, about ${n(v, 2)}` : "", on = (p) => `${is(x, p.x)}${about(p.x)}, ${is(y, p.y)}${about(p.y)}`;
        m.limits.forEach((l, k) => {
          const [p, q] = l.points, zero = Math.abs(l.c) < 1e-9;
          const line = !l.b ? fr2 ? `une droite verticale en ${e(l.c / l.a).md}${about(l.c / l.a)}` : `a vertical line at ${e(l.c / l.a).md}${about(l.c / l.a)}` : !l.a ? fr2 ? `une droite horizontale à la hauteur ${e(l.c / l.b).md}${about(l.c / l.b)}` : `a horizontal line at height ${e(l.c / l.b).md}${about(l.c / l.b)}` : fr2 ? `la droite par le point ${on(p)} et le point ${on(q)}` : `the line through the point ${on(p)} and the point ${on(q)}`;
          const under = l.b ? l.b * l.way > 0 : l.a * l.way > 0;
          const side = !l.way ? fr2 ? "gardez la droite elle-même" : "keep the line itself" : !l.b ? fr2 ? `gardez la ${under ? "gauche" : "droite"}` : `keep the ${under ? "left" : "right"}` : !l.a || zero ? fr2 ? `gardez le ${under ? "dessous" : "dessus"}` : `keep the side ${under ? "below" : "above"}` : l.c * l.way > 0 ? fr2 ? "gardez le côté de l'origine" : "keep the side of the origin" : fr2 ? "gardez l'autre côté que l'origine" : "keep the side away from the origin";
          const own = l.own.slice(0, 2).map((i) => m.points[i]), by = own.map((o, i) => `$${o.name}$${i ? "," : fr2 ? ", de coordonnées" : ", with coordinates"} ${e(o.x).md} ${fr2 ? "et" : "and"} ${e(o.y).md}`);
          const put = own.length > 1 ? fr2 ? `placez ${by.join(", et ")}, puis tracez la droite` : `place ${by.join(", and ")}, then draw the line` : own.length && (!l.a || !l.b) ? fr2 ? `placez ${by[0]}, puis ${line}` : `place ${by[0]}, then ${line}` : line;
          const head = l.name ? `${l.name}${fr2 ? " " : ""}: ${l.md}` : l.md;
          step([`l:${k}`, ...l.own.map((i) => `a:${i}`)], `${head}${l.name ? "," : " :"} ${put} ; ${side}.`, `${head}${l.name ? "," : ":"} ${put}; ${side}.`);
        });
        if (m.empty) {
          step([], "Aucun point ne vérifie toutes les contraintes : le domaine admissible est vide.", "No point meets all the constraints: there is no feasible region.");
          return;
        }
        step(
          ["zone", ...m.vertices.map((_, k) => `v:${k}`)],
          `Hachurez le domaine admissible${m.endless ? " (il n'est pas borné)" : ""}. ${m.vertices.length > 1 ? "Ses sommets" : "Son sommet"} : ${m.vertices.map((v, k) => `$${v.name}$${k ? "" : ", de coordonnées"}${k ? "," : ""} ${e(v.x).md} et ${e(v.y).md}`).join(" ; ")}.`,
          `Shade the feasible region${m.endless ? " (it has no end)" : ""}. Its ${m.vertices.length > 1 ? "vertices" : "vertex"}: ${m.vertices.map((v, k) => `$${v.name}$${k ? "," : ", with coordinates"} ${e(v.x).md} and ${e(v.y).md}`).join("; ")}.`
        );
        if (m.level) {
          const [p, q] = m.level.points, dx = m.goal.a * m.goal.way, dy = m.goal.b * m.goal.way, up = m.goal.way > 0;
          const to = [dx && (dx > 0 ? fr2 ? "la droite" : "the right" : fr2 ? "la gauche" : "the left"), dy && (dy > 0 ? fr2 ? "le haut" : "the top" : fr2 ? "le bas" : "the bottom")].filter(Boolean).join(fr2 ? " et vers " : " and towards ");
          step(
            "level",
            `En petits points, la droite de niveau ${is(m.goal.name, m.level.z)}, par le point ${on(p)} et le point ${on(q)} ; une flèche vers ${to} : $${m.goal.name}$ ${up ? "augmente" : "diminue"} de ce côté.`,
            `Dotted, the level line ${is(m.goal.name, m.level.z)}, through the point ${on(p)} and the point ${on(q)}; an arrow towards ${to}: $${m.goal.name}$ ${up ? "grows" : "falls"} on that side.`
          );
        }
        if (m.path) {
          const z = (v) => m.goal && e(tidy(m.goal.a * v.x + m.goal.b * v.y + m.goal.c)).md, legs = m.path.slice(1).map((v, k) => [m.vertices[m.path[k]], m.vertices[v]]);
          step(
            "path",
            `Le chemin du simplexe, en gras, avec une flèche sur chaque côté : ${legs.map(([a, b]) => `de $${a.name}$ à $${b.name}$`).join(", puis ")}.${m.goal ? ` $${m.goal.name}$ vaut ${m.path.map((v) => z(m.vertices[v])).join(", puis ")}.` : ""}`,
            `The path of the simplex, bold, with an arrow on each side: ${legs.map(([a, b]) => `from $${a.name}$ to $${b.name}$`).join(", then ")}.${m.goal ? ` $${m.goal.name}$ is ${m.path.map((v) => z(m.vertices[v])).join(", then ")}.` : ""}`
          );
        }
        if (m.runs) step([], `$${m.goal.name}$ peut ${m.goal.way > 0 ? "augmenter" : "diminuer"} sans fin : il n'y a pas d'optimum.`, `$${m.goal.name}$ can ${m.goal.way > 0 ? "grow" : "fall"} without end: there is no optimum.`);
        if (m.best) {
          const { at: tops, z, points } = m.best, best = is(m.goal.name, z), value = `$${m.goal.name} = ${m.goal.md} ${e(z).sign} ${e(z).tex}$`;
          if (points.length === 2 && Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) > 1e-9) step("goal", `En pointillés, la droite ${value}, par le point ${on(points[0])} et le point ${on(points[1])}.`, `Dashed, the line ${value}, through the point ${on(points[0])} and the point ${on(points[1])}.`);
          const v = tops[0];
          step(
            "best",
            tops.length > 1 ? `Elle touche le domaine sur tout le segment $${tops.map((t) => t.name).join("")}$ : tous ses points sont optimaux, ${best}.` : `L'optimum est le sommet $${v.name}$ : ${at2(v)}, ${best}.`,
            tops.length > 1 ? `It touches the region along the whole segment $${tops.map((t) => t.name).join("")}$: all its points are optimal, ${best}.` : `The optimum is the vertex $${v.name}$: ${at2(v)}, ${best}.`
          );
        }
      },
      automaton() {
        const col = columns(m), name = (k) => m.nodes[k].label, one = m.nodes.length === 1, down = m.down;
        const line = (c, last2) => c.length > 1 ? `${list3(c.map(name))}, ${last2}` : name(c[0]);
        if (one) step("n:0", `1 rond, l'état ${name(0)}.`, `1 circle, the state ${name(0)}.`);
        else step(
          m.nodes.map((_, k) => `n:${k}`),
          `${m.nodes.length} ronds, un par état, ${down ? "de haut en bas" : "de gauche à droite"} : ${col.map((c) => line(c, down ? "côte à côte" : "l'un sous l'autre")).join(" ; puis ")}.`,
          `${m.nodes.length} circles, one for each state, from ${down ? "top to bottom" : "left to right"}: ${col.map((c) => line(c, down ? "side by side" : "one below the other")).join(" ; then ")}.`
        );
        const first = m.initial, last = m.finals;
        if (first.length) step(first.map((k) => `i:${k}`), `Une petite flèche qui ne part d'aucun rond entre dans ${list3(first.map(name))} : ${first.length > 1 ? "les états initiaux" : "l'état initial"}.`, `A short arrow that comes from no circle goes into ${list3(first.map(name))}: the initial state${first.length > 1 ? "s" : ""}.`);
        if (last.length) step(last.map((k) => `z:${k}`), `Un deuxième cercle à l'intérieur de ${list3(last.map(name))} : ${last.length > 1 ? "les états finaux" : "l'état final"}.`, `A second circle inside ${list3(last.map(name))}: the final state${last.length > 1 ? "s" : ""}.`);
        SAY.network(true);
      },
      network(arrows = false) {
        const col = columns(m), name = (k) => m.nodes[k].sign ? `${/,/.test(m.nodes[k].short) ? fr2 ? "le rond " : "the circle " : ""}${m.nodes[k].short}` : m.nodes[k].label;
        const full = (k) => m.nodes[k].sign ? `${name(k)} (${fr2 ? "opérateur" : "operator"} ${m.nodes[k].sign})` : m.nodes[k].label;
        const line = (c, last) => c.length > 1 ? `${list3(c.map(full))}, ${last}` : full(c[0]), { down } = m;
        const signs = !m.nodes.some((o) => o.sign) ? "" : fr2 ? ", le signe dans le rond et le nom à côté" : ", the sign inside the circle and the name next to it";
        if (!arrows) step(
          m.nodes.map((_, k) => `n:${k}`),
          `${m.nodes.length} ronds, ${down ? "de haut en bas" : "de gauche à droite"}${signs} : ${col.map((c) => line(c, down ? "côte à côte" : "l'un sous l'autre")).join(" ; puis ")}.`,
          `${m.nodes.length} circles, from ${down ? "top to bottom" : "left to right"}${signs}: ${col.map((c) => line(c, down ? "side by side" : "one below the other")).join(" ; then ")}.`
        );
        const told = (text) => text.replace(/(^|, )(`?)([.,])\2(?=, |$)/g, (_, pre, q, c) => `${pre}${fr2 ? `le caractère ${c === "." ? "point" : "virgule"}` : `the character ${c === "." ? "dot" : "comma"}`}`);
        const two = m.markNames || (fr2 ? ["au plus tôt", "au plus tard"] : ["earliest", "latest"]);
        col.flat().forEach((k) => {
          const { marks } = m.nodes[k];
          if (!marks.length) return;
          const said2 = marks.length > 1 ? marks.map((t, i) => two[i] ? `${two[i]} ${t}` : t).join(", ") : `${m.markNames ? `${m.markNames[0]} ` : ""}${marks[0]}`;
          step(`k:${k}`, `Dans le rond ${name(k)} : ${said2}.`, `In circle ${name(k)}: ${said2}.`);
        });
        m.edges.forEach((e, k) => {
          const task = /^\$?([^$()]+?)\s*\((-?[\d.,{}/]+)\)\$?$/.exec(e.label), value = task && (fr2 ? task[2] : task[2]).replace(/[{}]/g, ""), word = task && named(task[1]);
          const above = task ? fr2 ? ` : ${word}, et ${value} entre parenthèses` : `: ${word}, and ${value} in brackets` : e.label ? fr2 ? ` : ${told(e.label)}` : `: ${told(e.label)}` : "";
          const plain = !e.arrow || e.both, twins2 = m.edges.slice(0, k).filter((o) => plain === (!o.arrow || o.both) && (o.from === e.from && o.to === e.to || plain && o.from === e.to && o.to === e.from)).length;
          const nth = (first, second, other) => !twins2 ? first : twins2 === 1 ? second : other;
          if (e.from === e.to) step(`e:${k}`, `Une boucle sur ${name(e.from)}${above}.`, `A loop on ${name(e.from)}${above}.`);
          else if (e.arrow && !e.both) step(`e:${k}`, `${nth("Flèche", "Une deuxième flèche", "Encore une flèche")} ${e.dummy ? "en pointillés, " : ""}de ${name(e.from)} vers ${name(e.to)}${above}.`.replace(" de le ", " du "), `${e.dummy ? nth("Dashed arrow", "A second arrow, dashed,", "Another arrow, dashed,") : nth("Arrow", "A second arrow", "Another arrow")} from ${name(e.from)} to ${name(e.to)}${above}.`);
          else step(`e:${k}`, `${nth("Un trait", "Un deuxième trait", "Encore un trait")}${e.both ? " à deux flèches" : ""} entre ${name(e.from)} et ${name(e.to)}${above}.`, `${nth("A line", "A second line", "Another line")}${e.both ? " with two arrows" : ""} between ${name(e.from)} and ${name(e.to)}${above}.`);
        });
        const edges = m.paths.filter((p) => p.several), whole2 = m.paths.filter((p) => !p.several), key2 = (p) => p.used.map((e) => `f:${m.edges.indexOf(e)}`);
        whole2.forEach((p) => step(key2(p), `En gras, le chemin ${p.stops.map(name).join(", ")}.`, `In bold, the path ${p.stops.map(name).join(", ")}.`));
        const way = (p) => p.stops.length > 2 ? p.stops.map(name).join(", ") : fr2 ? `de ${name(p.stops[0])} à ${name(p.stops[1])}` : `from ${name(p.stops[0])} to ${name(p.stops[1])}`;
        if (edges.length) step(edges.flatMap(key2), `En gras : ${edges.map(way).join(" ; ")}.`, `In bold: ${edges.map(way).join("; ")}.`);
      },
      gantt() {
        const a = { ...m.x, label: "" };
        step("ax", `L'axe du temps${label(m.x)} : ${range(a)}.`, `The time axis${label(m.x)}: ${range(a)}.`);
        if (m.one) {
          [...m.bars].sort((p, q) => p.a.v - q.a.v).forEach((b) => step(`b:${m.bars.indexOf(b)}`, `De ${b.a.md} à ${b.b.md} : ${b.label}.`, `From ${b.a.md} to ${b.b.md}: ${b.label}.`));
        } else {
          m.rows.forEach((r, k) => {
            const mine = m.bars.filter((b) => b.row === k);
            step(mine.map((b) => `b:${m.bars.indexOf(b)}`), `Ligne ${r.label} : une barre ${mine.map((b) => `de ${b.a.md} à ${b.b.md}`).join(", puis ")}.`, `Row ${r.label}: a bar ${mine.map((b) => `from ${b.a.md} to ${b.b.md}`).join(", then ")}.`);
          });
        }
        const hot = m.bars.filter((b) => b.critical);
        if (hot.length) step(hot.map((b) => `x:${m.bars.indexOf(b)}`), `Hachurez les tâches critiques : ${list3(hot.map((b) => b.label))}.`, `Shade the critical tasks: ${list3(hot.map((b) => b.label))}.`);
      },
      timing() {
        const { message } = m, bits = [...message].join(", ");
        if (message) step("ax", `Le temps, de gauche à droite : ${m.length} bits de même largeur, séparés par des traits verticaux pointillés. Au-dessus, les bits : ${bits}.`, `Time, from left to right: ${m.length} bits of the same width, separated by dashed vertical lines. Above, the bits: ${bits}.`);
        else step("ax", `Le temps, de gauche à droite : ${m.length} périodes de même largeur, séparées par des traits verticaux pointillés.`, `Time, from left to right: ${m.length} periods of the same width, separated by dashed vertical lines.`);
        m.signals.forEach((s, k) => {
          const level2 = (b) => b === null ? fr2 ? "indéterminé" : "unknown" : !s.volts || !b ? `${b}` : b > 0 ? "$+V$" : "$-V$";
          const runs = [], two = s.half && s.volts;
          s.bits.forEach((b) => {
            const l = runs[runs.length - 1];
            if (l && l.b === b) l.n++;
            else runs.push({ b, n: 1 });
          });
          const unit = message ? fr2 ? ["bit", "bits"] : ["bit", "bits"] : fr2 ? ["période", "périodes"] : ["period", "periods"], half = message ? fr2 ? ["demi-bit", "demi-bits"] : ["half bit", "half bits"] : fr2 ? ["demi-période", "demi-périodes"] : ["half period", "half periods"], of = s.half ? half : unit;
          if (two) {
            const pairs = Array.from({ length: m.length }, (_, i) => [s.bits[2 * i], s.bits[2 * i + 1]]), shape = (p) => p.join(), swing = pairs.every((p) => p[0] && p[1] === -p[0]);
            const by = (b) => pairs.filter((_, i) => message[i] === b), one = (b) => new Set(by(b).map(shape)).size === 1, rule = message && one("0") && one("1");
            const way = (p) => p[1] > p[0] ? fr2 ? "monte" : "rises" : fr2 ? "descend" : "falls";
            const words = (p) => p[0] === p[1] ? `${level2(p[0])} ${fr2 ? "pendant tout le bit" : "for the whole bit"}` : fr2 ? `${level2(p[0])} puis, au milieu du bit, ${level2(p[1])}` : `${level2(p[0])} then, in the middle of the bit, ${level2(p[1])}`;
            if (swing) {
              const again = pairs.some((p, i) => i && shape(p) === shape(pairs[i - 1])), order = pairs.map(way).join(", ");
              step(
                `s:${k}`,
                `${s.label}, entre $+V$ et $-V$ : le trait change de niveau au milieu de chaque bit${rule ? ` ; il ${way(by("1")[0])} pour un 1, il ${way(by("0")[0])} pour un 0` : ""}. Bit par bit : ${order}.${again ? " Entre deux bits qui vont dans le même sens, un trait vertical ramène au niveau de départ." : ""}`,
                `${s.label}, between $+V$ and $-V$: the line changes level in the middle of each bit${rule ? ` ; it ${way(by("1")[0])} for a 1, it ${way(by("0")[0])} for a 0` : ""}. Bit by bit: ${order}.${again ? " Between two bits that go the same way, a vertical line comes back to the starting level." : ""}`
              );
            } else if (rule) step(`s:${k}`, `${s.label} : pour chaque 1, ${words(by("1")[0])} ; pour chaque 0, ${words(by("0")[0])}.`, `${s.label}: for each 1, ${words(by("1")[0])} ; for each 0, ${words(by("0")[0])}.`);
            else step(`s:${k}`, `${s.label}, bit par bit : ${pairs.map(words).join(" ; ")}.`, `${s.label}, bit by bit: ${pairs.map(words).join(" ; ")}.`);
            return;
          }
          const said2 = runs.map((r, i) => `${level2(r.b)} ${fr2 ? "pendant" : "for"} ${r.n}${i ? "" : ` ${of[r.n > 1 ? 1 : 0]}`}`).join(fr2 ? ", puis " : ", then ");
          const regular = !s.volts && runs.length > 3 && runs.every((r) => r.n === runs[0].n && r.b !== null), every = fr2 ? runs[0].n > 1 ? `tous les ${runs[0].n} ${of[1]}`.replace(/^tous (?=.*période)/, "toutes ") : `à chaque ${of[0]}` : runs[0].n > 1 ? `every ${runs[0].n} ${of[1]}` : `at each ${of[0]}`;
          step(`s:${k}`, `${s.label} : ${regular ? `il part de ${runs[0].b} et change ${every}` : said2}.`, `${s.label}: ${regular ? `it starts at ${runs[0].b} and changes ${every}` : said2}.`);
        });
      },
      circuit() {
        step(m.inputs.map((_, k) => `i:${k}`), `À gauche, ${m.inputs.length > 1 ? `${m.inputs.length} entrées, l'une sous l'autre` : "une entrée"} : ${list3(m.inputs.map((i) => i.label))}.`, `On the left, ${m.inputs.length > 1 ? `${m.inputs.length} inputs, one below the other` : "one input"}: ${list3(m.inputs.map((i) => i.label))}.`);
        const G = fr2 ? { and: "ET", or: "OU", not: "NON", nand: "NON-ET", nor: "NON-OU", xor: "OU exclusif", xnor: "NON-OU exclusif" } : { and: "AND", or: "OR", not: "NOT", nand: "NAND", nor: "NOR", xor: "XOR", xnor: "XNOR" };
        const of = (f) => f.input !== void 0 ? m.inputs[f.input].label : fr2 ? `la sortie de la porte ${f.gate + 1}` : `the output of gate ${f.gate + 1}`;
        m.gates.forEach((g, k) => step(`g:${k}`, `Porte ${k + 1}, une porte ${G[g.type]} : ${g.from.length > 1 ? "ses entrées sont" : "son entrée est"} ${list3(g.from.map(of))}.`, `Gate ${k + 1}, ${/^[AOX]/.test(G[g.type]) ? "an" : "a"} ${G[g.type]} gate: its ${g.from.length > 1 ? "inputs are" : "input is"} ${list3(g.from.map(of))}.`));
        m.outputs.forEach((o, k) => step(`o:${k}`, `La sortie ${o.label} : ${of(o.from)}.`, `The output ${o.label}: ${of(o.from)}.`));
      }
    };
    function straightLines() {
      m.lines.forEach((l, k) => {
        if (l.at !== void 0) step(`d:${k}`, `En pointillés, la droite verticale ${l.md}.`, `Dashed, the vertical line ${l.md}.`);
        else if (!l.slope) step(`d:${k}`, `En pointillés, la droite horizontale ${l.md}.`, `Dashed, the horizontal line ${l.md}.`);
        else {
          const [a, b] = lineEnds(l, m);
          step(`d:${k}`, `La droite ${l.md} : en ${n(a.x)}, elle est à la hauteur ${n(a.y)} ; en ${n(b.x)}, à la hauteur ${n(b.y)}.`, `The line ${l.md}: at ${n(a.x)} it is at height ${n(a.y)}; at ${n(b.x)}, at height ${n(b.y)}.`);
        }
      });
    }
    function level(v) {
      return m.percent ? `${n(v * 100)}${fr2 ? " %" : "%"}` : n(v);
    }
    SAY[m.kind]();
    return steps;
  }
  var plainTex = (x, lang) => x.percent ? tex(tidy(x.v * 100), lang) : x.d ? `${x.n}/${x.d}` : tex(x.v, lang);
  function byLevel(m) {
    const out = [m.root];
    for (let k = 0; k < out.length; k++) out.push(...out[k].children);
    return out;
  }
  function lineEnds(l, m) {
    const inside2 = m.x.ticks.filter((t) => {
      const y = l.f(t);
      return y >= m.y.from - 1e-9 && y <= m.y.to + 1e-9;
    });
    const ends = inside2.length > 1 ? [inside2[0], inside2[inside2.length - 1]] : [m.x.from, m.x.to];
    return ends.map((x) => ({ x, y: tidy(l.f(x)) }));
  }
  function columns(m) {
    if (m.columns) return m.columns;
    const n = m.nodes.length, out = Array.from({ length: n }, () => []), arrows = m.edges.every((e) => e.arrow && !e.both), into = new Array(n).fill(0);
    for (const e of m.edges) {
      if (e.from === e.to) continue;
      out[e.from].push(e.to);
      into[e.to]++;
      if (!e.arrow || e.both) {
        out[e.to].push(e.from);
      }
    }
    let depth = new Array(n).fill(0);
    const left = [...into], order = [];
    if (arrows) {
      const ready = left.map((c, k) => c ? -1 : k).filter((k) => k >= 0);
      while (ready.length) {
        const k = ready.shift();
        order.push(k);
        for (const t of out[k]) {
          depth[t] = Math.max(depth[t], depth[k] + 1);
          if (!--left[t]) ready.push(t);
        }
      }
    }
    const tops = m.nodes.some((k) => k.sign);
    if (order.length === n && Math.max(...depth) > 3 && !tops && !m.nodes.some((k) => k.marks.length)) {
      const close = into.map((c) => c ? -1 : 0), queue = close.flatMap((d, k) => d ? [] : [k]);
      while (queue.length) {
        const k = queue.shift();
        for (const t of out[k]) if (close[t] < 0) {
          close[t] = close[k] + 1;
          queue.push(t);
        }
      }
      if (m.edges.every((e) => close[e.to] >= close[e.from])) depth = close;
    }
    if (order.length < n || m.initial) {
      depth = new Array(n).fill(-1);
      const start = m.initial && m.initial.length ? m.initial : [arrows ? Math.max(0, into.indexOf(0)) : 0];
      for (let s = start, first = true; s[0] >= 0; s = [depth.indexOf(-1)], first = false) {
        const at2 = first ? 0 : Math.max(0, ...depth);
        for (const k of s) depth[k] = at2;
        const queue = [...s];
        while (queue.length) {
          const k = queue.shift();
          for (const t of out[k]) if (depth[t] < 0) {
            depth[t] = depth[k] + 1;
            queue.push(t);
          }
        }
      }
    }
    const col = Array.from({ length: Math.max(...depth) + 1 }, () => []);
    depth.forEach((d, k) => col[d].push(k));
    const place = /* @__PURE__ */ new Map();
    const settle = () => col.forEach((c) => c.forEach((k, i) => place.set(k, (i + 0.5) / c.length)));
    settle();
    const near_ = (k, side) => {
      const list3 = m.edges.flatMap((e) => e.from === k ? [e.to] : e.to === k ? [e.from] : []).filter((t) => t !== k && (side ? depth[t] < depth[k] : depth[t] > depth[k]));
      return list3.length ? list3.reduce((s, t) => s + place.get(t), 0) / list3.length : place.get(k);
    };
    if (tops) {
      const rank = /* @__PURE__ */ new Map(), visit = (k) => {
        if (rank.has(k)) return;
        rank.set(k, rank.size);
        out[k].forEach(visit);
      };
      into.forEach((c, k) => {
        if (!c) visit(k);
      });
      m.nodes.forEach((_, k) => visit(k));
      col.forEach((c) => c.sort((a, b) => rank.get(a) - rank.get(b)));
    } else for (let round = 0; round < 6; round++) {
      for (const c of round % 2 ? [...col].reverse() : col) {
        const goal = new Map(c.map((k) => [k, near_(k, round % 2 === 0)]));
        c.sort((a, b) => goal.get(a) - goal.get(b) || a - b);
        settle();
      }
    }
    const long = (s) => s.replace(/\\[A-Za-z]+|[${}]/g, "").length * 6.3, gap = (i) => Math.max(38, ...m.edges.filter((e) => Math.min(depth[e.from], depth[e.to]) === i && Math.abs(depth[e.from] - depth[e.to]) === 1).map((e) => long(e.label) + 26));
    m.down = tops ? true : m.kind === "automaton" ? col.length > 6 : col.reduce((sum, _, i) => sum + 38 + (i ? gap(i - 1) : 0), 0) > 450;
    return m.columns = col.filter((c) => c.length);
  }

  // src/js/numbers.js
  var WORDS3 = {
    fr: { scale: [null, ["mille", "mille"], ["million", "millions"], ["milliard", "milliards"], ["mille milliards", "mille milliards"]], one: "mille", ",": "virgule", ".": "point", zeros: "zéros", then: "puis", followed: "suivi de" },
    en: { scale: [null, ["thousand", "thousand"], ["million", "million"], ["billion", "billion"], ["trillion", "trillion"]], ",": "comma", ".": "point", zeros: "zeros", then: "then", followed: "followed by" }
  };
  var MANY_ZEROS = 7;
  var START = "";
  var END = "";
  function quantity(digits, w) {
    const groups = [];
    for (let end = digits.length; end > 0; end -= 3) groups.unshift(digits.slice(Math.max(0, end - 3), end));
    const thousands = w.one && groups.length === 5 && Number(groups[1]) ? groups.shift() : "";
    const said2 = groups.map((g, i) => {
      const n = Number(g), k = groups.length - 1 - i;
      if (!n) return "";
      if (thousands && !i) return `${Number(thousands) > 1 ? `${Number(thousands)} ` : ""}${w.one} ${n} ${w.scale[k][1]}`;
      if (k === 4 && n === 1 && w.one) return w.scale[k][0];
      if (!k) return String(n);
      return k === 1 && n === 1 && w.one ? w.one : `${n} ${w.scale[k][n > 1 ? 1 : 0]}`;
    }).filter(Boolean);
    return said2.join(groups.length > 2 ? ", " : " ");
  }
  function oneByOne(digits, first = 3) {
    const groups = [digits.slice(0, first), ...digits.slice(first).match(/\d{1,3}/g) || []].filter(Boolean);
    if (groups.length > 1 && groups[groups.length - 1].length === 1) {
      const last = groups.pop();
      groups[groups.length - 1] += last;
    }
    return groups.map((g) => g.split("").join(" ")).join(", ");
  }
  function digitsOf(digits, w, first) {
    const runs = digits.match(new RegExp(`0{${MANY_ZEROS},}|(?:(?!0{${MANY_ZEROS}})\\d)+`, "g")) || [];
    if (runs.length < 2 && !/^0+$/.test(digits)) return oneByOne(digits, first);
    return runs.map((r, i) => {
      const zeros = r.length >= MANY_ZEROS && /^0+$/.test(r);
      const said2 = zeros ? `${r.length} ${w.zeros}` : oneByOne(r, i ? 3 : first);
      return i ? `${w.then} ${said2}` : zeros ? `${w.followed} ${said2}` : said2;
    }).join(", ");
  }
  function whole(digits, w, alone) {
    if (digits.length === 4) {
      if (digits[0] === "0") return oneByOne(digits, 4);
      return /^[01]+$/.test(digits) || !w.one && alone && /^(?:19|20)/.test(digits) ? digits : quantity(digits, w);
    }
    if (SURE_BITS.test(digits) && (digits[0] === "0" || digits.length > 7 || !digits.endsWith("00"))) return sayBits(digits);
    if (digits[0] === "0") return digitsOf(digits, w);
    if (digits.length > 15) return digitsOf(digits, w, digits.length % 3 || 3);
    return quantity(digits, w);
  }
  function setApart(text, w) {
    const minus = w === WORDS3.fr ? "moins" : "minus";
    return text.replace(/(^|[^\p{L}\p{N}])0x([0-9a-f]{3,})(?![\p{L}\p{N}])/giu, (_, pre, h) => `${pre}0 x ${(h.length % 2 ? [h[0]] : []).concat(h.slice(h.length % 2).match(/../g)).map((b) => b.toUpperCase().split("").join(" ")).join(", ")}`).replace(/(^|[^\p{L}\p{N}.,])(\d+(?:[.,]\d+)?)e([+\-−]?)(\d{1,3})(?![\p{L}\p{N}]|[.,]\d)/giu, (_, pre, n, sign2, k) => `${pre}${n} E ${sign2 && sign2 !== "+" ? `${minus} ` : sign2 ? "plus " : ""}${k}`).replace(/(^|[^\p{L}\p{N}.,])([1-9]\d{0,2}(?:\.\d{3}){2,})(?![\p{L}\p{N}]|[.,]\d)/gu, (all, pre, n) => {
      const g = n.split(".");
      return g.length === 4 && g.every((x) => Number(x) < 256 && String(Number(x)) === x) ? all : pre + g.join("");
    }).replace(new RegExp("(^|[^\\p{L}\\p{N}.,])(\\d{5,}|\\d+[.,]\\d{4,})(?=\\p{L})", "gu"), "$1$2 ").replace(new RegExp("(^|[^\\p{L}\\p{N}])(\\p{L}{1,3})(\\d{6,})(?![\\p{L}\\p{N}]|[.,]\\d)", "gu"), (_, pre, l, n) => `${pre}${l} ${/000$/.test(n) ? n : `${START}${oneByOne(n)}${END}`}`);
  }
  function sayLongNumbers(text, lang, glue = " ") {
    let w = WORDS3[lang === "fr" ? "fr" : "en"];
    const join = (said2) => START + (glue === " " ? said2 : (said2.match(/(?:^| )\d(?=[ ,]|$)/g) || []).length > 7 ? said2.replace(/([^,]) /g, `$1${glue}`) : said2.replace(/ /g, glue)) + END;
    return String(text || "").split(new RegExp(`([${VOICE.en}${VOICE.fr}])`)).map((part) => {
      if (part === VOICE.en || part === VOICE.fr) {
        w = WORDS3[part === VOICE.fr ? "fr" : "en"];
        return part;
      }
      if (!/\d{4}|\d[,\s\u00a0\u202f]\d{3}|0x[\da-f]{3}|\d\.\d{3}\.\d|\de[+\-−]?\d/i.test(part)) return part;
      part = setApart(part, w);
      const commas = new RegExp(`(^|[^\\p{L}\\p{N}.,])([1-9]\\d{0,2}(?:,\\d{3}){${w === WORDS3.fr ? 2 : 1},})(?![\\p{L}\\p{N}]|,\\d)`, "gu");
      return part.replace(commas, (_, pre, n) => pre + n.replace(/,/g, "")).replace(/(^|[^\p{L}\p{N}.,])([1-9]\d{0,2}(?:[ \u00a0\u202f]\d{3})+)(?![\p{L}\p{N}]|[ \u00a0\u202f]\d)/gu, (_, pre, n) => pre + n.replace(/\D/g, "")).replace(/(^|[^\p{L}\p{N}.,])(\d+)(?:([.,])(\d+))?(?![\p{L}\p{N}]|[.,]\d)/gu, (all, pre, int, sep, frac = "", at2, whole_) => {
        if (int.length < 4 && frac.length < 4) return all;
        if (int.length === 4 && !sep && (/^[/-]\d/.test(whole_.slice(at2 + all.length)) || /\d[/-]$/.test(whole_.slice(0, at2 + pre.length)))) return all;
        const n = int.length < 4 ? int : whole(int, w, !sep);
        return n === int && !sep ? all : pre + join(sep ? `${n} ${w[sep]} ${frac.length < 4 ? frac : digitsOf(frac, w)}` : n);
      });
    }).join("").split(/((?:[.!?:](?=\s|$)|\n)+)/).map((sentence) => !PAUSED.test(sentence) ? sentence : sentence.replace(
      new RegExp(`${START}[^${END}]*${END}|,(?=[ ${glue}](?:${START}|-?${START}?\\d|(?:moins|minus)[ ${glue}]))`, "g"),
      (all, at2) => all === "," && /[\d\uE0D6]/.test(sentence[at2 - 1] || "") ? ";" : all
    )).join("").split(START).join("").split(END).join("");
  }
  var PAUSED = new RegExp(`${START}[^${END}]*,[^${END}]*${END}`);

  // src/js/signs.js
  var CODE2 = /(```[\s\S]*?(?:```|$)|``(?!`)(?:[^`\n]|`(?!`))+``(?!`)|`[^`\n]+`)/;
  var SIGN2 = String.raw`(?:::=|:=|<=|>=|<>|===?|!==?|->|=>|&&|\|\||\+\+|--|<<|>>|[-+*/%]=|\.{2,3}|\\?[()[\]{}<>=+*/%!?;:,.&|#@_^~$→←-]|\\)`;
  var bare2 = (sign2) => sign2.length === 2 && sign2[0] === "\\" ? sign2[1] : sign2;
  var BOLD = new RegExp(String.raw`(^|[\s|([«"“'‘’:])(\*\*|__)(${SIGN2})\2(?=$|[\s|)\].,;:!?»"”'’])`, "g");
  var NAMING = /(?:^|[^\p{L}])(?:symboles?|signes?|caract[èe]res?|op[ée]rateurs?|touches?|lex[èe]mes?|jetons?|tokens?|termina(?:l|ux|ls)|s[ée]parateurs?|d[ée]limiteurs?|symbols?|signs?|characters?|operators?|keys?|separators?|delimiters?)\s+(?:est\s+|is\s+)?$/iu;
  var ACTING = /(?:^|[^\p{L}])(?:lis|lit|lire|lue?s?|sur|(?:r[ée])?empil(?:e|es|er|ent|ons|ée?s?)|d[ée]pil(?:e|es|er|ent|ons|ée?s?)|d[ée]cal(?:e|er|ent|ons)|consomm(?:e|er|ent)|contien(?:t|nent)|contenir|colonnes?|cases?|avec|par|pour|de|d[èe]s|vois|voit|voir|rencontre[rz]?|trouve[rz]?|attend(?:s|re|u|ait)?|ajout(?:e|er|ent|ons)|remplac(?:e|er|ent)|reconna[iî]t|manque|est|sont|entre|apr[èe]s|avant|devant|suivi|reads?|reading|on|push(?:es|ed)?|pop(?:s|ped)?|shift(?:s|ed)?|consumes?|contains?|columns?|cells?|with|sees?|finds?|expect(?:s|ed)?|adds?|replaces?|missing|is|are|by|of|for|between|after|before|token|lookahead)\s+$/iu;
  var LISTED = /(?:^|[\s\p{L}\d)`$'"»])(?:[,(]|\s(?:et|ou|puis|ni|and|or|then|nor))\s*$/iu;
  var SUBJECT = new RegExp("^\\s+(?:est|is|manquante?|attendue?|missing|expected|(?:et|ou|and|or)\\s+\\S+\\s+(?:sont|are))(?!\\p{L})", "iu");
  var LAYOUT = /^(?:[:.,!?|→←-]|--|\.{2,3})$/;
  function boldSigns(text, letters) {
    if (!/\*\*|__/.test(text)) return text;
    return text.split(CODE2).map((part, k) => k % 2 ? part : part.replace(BOLD, (all, pre, mark2, sign2, at2, whole2) => {
      const c = bare2(sign2), start = at2 + pre.length, end = at2 + all.length;
      const before = whole2.slice(Math.max(0, start - 200), start), then = whole2.slice(end, end + 200);
      const cell = /\|\s*$/.test(before) && /^\s*\|/.test(then);
      const line = before.split("\n").pop(), after = then.split("\n")[0];
      const sure = cell || !LAYOUT.test(c) || letters && /[,.|!?]/.test(c) || NAMING.test(line) || ACTING.test(line) || LISTED.test(line) || SUBJECT.test(after) || /^\s*(?:(?:[-*+•–]|\d+[.)])\s+)?$/.test(line) && /^\s*:/.test(after);
      return sure ? `${pre}\`${c}\`` : all;
    })).join("");
  }
  var ARROW2 = String.raw`(?:→|->|⟶|⇒|=>|\$\\(?:to|(?:long)?rightarrow|Rightarrow)\$)`;
  var BOLD_LEFT = new RegExp(String.raw`^([ \t]*(?:(?:[-*+•]|\(?\d+[.):])[ \t]+)?)(\*\*|__)([A-Z][a-z]{0,8}\d?['’′]*)\2([ \t]*${ARROW2}.*)$`, "gm");
  var BOLD_WHOLE = new RegExp(String.raw`\*\*([A-Z]\d?['’′]*[ \t]*(?:→|->|⟶|⇒|=>)(?:[^*\n${"`"}$]|\*(?!\*)){1,160})\*\*`, "g");
  var boldRules = (text) => /\*\*|__/.test(text) ? text.replace(BOLD_LEFT, (_, lead, mark2, name, rest) => `${lead}${name}${rest.replace(/(\*\*|__)([^*_\n]+)\1/g, "$2")}`).replace(BOLD_WHOLE, (_, rule) => `\`${rule.trim()}\``) : text;
  var joinedRules = (text) => /\$\\(?:to|(?:long)?rightarrow)\$/.test(text) ? text.replace(/(^|[^\p{L}\p{N}_$\\])(\$?)([A-Z]'*(?:_\w)?)\2[ \t]*\$\\(?:to|(?:long)?rightarrow)\$[ \t]*\$([^$\n]+)\$/gmu, (_, pre, mark2, left, right) => `${pre}$${left} \\to ${right}$`).replace(/((?:^|[^\p{L}\p{N}_$\\])[A-Z]'*)[ \t]*\$\\(?:to|(?:long)?rightarrow)\$[ \t]*(?=[^\s.,;:|$])/gmu, (_, left) => `${left} → `) : text;
  var ASIDE = "";
  var FIRST = 57600;
  var BEFORE2 = String.raw`(^|[\s([{,;:|=*«>])`;
  var AFTER = String.raw`(?=$|[\s.,;:!?)\]}|*»<])`;
  var SINGLE = new RegExp(String.raw`${BEFORE2}['‘’](${SIGN2}|')['’]${AFTER}`, "gm");
  var DOUBLE = new RegExp(String.raw`${BEFORE2}(["“”])(${SIGN2})(["”])${AFTER}`, "gm");
  var FRENCH = new RegExp(String.raw`(«[\s\u00A0\u202F]?)(${SIGN2})([\s\u00A0\u202F]?»)`, "g");
  var ESCAPED = new RegExp(String.raw`${BEFORE2}['‘’](\\(?:[nrtabfv?'"\\]|x[0-9A-Fa-f]{1,2}|[0-7]{1,3}))['’]${AFTER}`, "gm");
  var SPACE = /(^|[\s([|,])(?:'( )'|"( )")(?=$|[\s.,;:!?)\]|])/gm;
  var NEW_LINE = /\\(?:0(?!\d)|n(?!(?:u|eq?|abla|ot|otin|i|mid|eg|[lg]eq\w*|subset\w*|supset\w*|parallel|exists|[ew]arrow|ewline|onumber|atural)(?![A-Za-z]))|t(?!(?:o|au|heta|imes|ext\w*|ilde|op|anh?|frac|riangle\w*|hinspace|ag|iny|herefore)(?![A-Za-z]))|r(?!(?:ho|ight\w*|angle|m|times|floor|ceil|brace|brack|eal)(?![A-Za-z])))/;
  var isProgram = (s) => NEW_LINE.test(s) && !/^["“]?(?:[A-Za-z]:\\|\\\\)/.test(s);
  var CALL2 = /(^|[\s(:|])([A-Za-z_]\w*(?:\.\w+)*\((?:[^()"`\n]|"(?:\\.|[^"\\`\n])*"|\([^()"`\n]*\))*\)\s?;?)/gm;
  var STRING = /(^|[^\p{L}\p{N}"])("(?:\\.|[^"\\`\n]){1,80}")/gmu;
  var TEX_SIGN = {
    "\\lbrace": "{",
    "\\rbrace": "}",
    "\\ast": "*",
    "\\mid": "|",
    "\\vert": "|",
    "\\lvert": "|",
    "\\rvert": "|",
    "\\backslash": "\\",
    "\\lt": "<",
    "\\gt": ">",
    "\\colon": ":",
    "\\lparen": "(",
    "\\rparen": ")",
    "\\lbrack": "[",
    "\\rbrack": "]",
    "\\ldots": "...",
    "\\|": "||",
    "\\to": "→",
    "\\rightarrow": "→",
    "\\longrightarrow": "→"
  };
  var LONE = new RegExp(`^${SIGN2}$`);
  function signOf(tex2) {
    let s = tex2.replace(/\\[,;:! ](?=\s*\S)|~/g, " ").trim();
    for (let k = 0, m; k < 3 && (m = /^(?:\\(?:text\w*|math\w+|mbox|operatorname)\s*)?\{([\s\S]*)\}$/.exec(s)); k++) s = m[1].trim();
    s = TEX_SIGN[s] || s.replace(/\\([{}&%#_$])/g, "$1");
    return LONE.test(s) ? bare2(s) : null;
  }
  var SAID_BY_GRAMMARS = /^(?:[-+<>$]|<=|>=|:=)$/;
  var SAID_BY_MATHS = /^(?:[-+*/=<>%^~$\\→←]|<=|>=|<>|=>|:=|\.{2,3})$/;
  var SAID_BY_PROGRAMS = /^(?:[-+<>$]|<=|>=)$/;
  var POINTS = /^[|,.:;!?]$/;
  function wrappedSigns(text, formulas, letters, program = false) {
    if (!/['"‘’“”«$]|\\[([]/.test(text)) return text;
    const aside = [];
    let found = false;
    const hide = (s2) => ASIDE + String.fromCharCode(FIRST + aside.push(s2) - 1);
    const code = (s2) => {
      found = true;
      return hide(`\`${s2}\``);
    };
    const said2 = letters ? SAID_BY_GRAMMARS : program ? SAID_BY_PROGRAMS : SAID_BY_MATHS;
    let s = text.split(CODE2).map((part, k) => k % 2 ? hide(part) : part).join("");
    s = formulas(s, (tex2, display) => {
      const field = program && !display && /^\s*[a-z_]\w*(?:\s*(?:->|\\to(?![A-Za-z]))\s*[a-z_]\w+)+\s*$/.test(tex2);
      if (field) return code(tex2.replace(/\s*(?:->|\\to(?![A-Za-z]))\s*/g, "->").trim());
      const c = display ? null : signOf(tex2);
      return hide(display ? `$$${tex2}$$` : `$${tex2}$`) + (c && !said2.test(c) ? `${c}` : "");
    }, "\\$");
    s = s.replace(/\uE0F4[\uE100-\uF8FF]\uE0F8([^\uE0F8]+)\uE0F8/g, (all, c, at2, whole2) => POINTS.test(c) && (/[\uE100-\uF8FF]\s*$/.test(whole2.slice(0, at2)) || /^\s*\uE0F4/.test(whole2.slice(at2 + all.length))) ? all.slice(0, 2) : code(c));
    if (/['"‘’“”«]/.test(s)) {
      s = s.replace(CALL2, (all, pre, call) => isProgram(call) ? pre + code(call) : all).replace(ESCAPED, (_, pre, c) => pre + code(`'${c}'`)).replace(SPACE, (_, pre, one) => pre + code(one ? "' '" : '" "')).replace(SINGLE, (_, pre, c) => pre + code(letters && c !== "\\" && c !== "'" ? bare2(c) : `'${c === "\\" ? "\\\\" : c === "'" ? "\\'" : bare2(c)}'`)).replace(FRENCH, (_, open, c, close) => open + code(bare2(c)) + close).replace(DOUBLE, (_, pre, open, c, close) => pre + open + code(bare2(c)) + close).replace(STRING, (all, pre, string) => isProgram(string) ? pre + code(string) : all);
    }
    if (!found) return text;
    for (let k = 0; k < 3 && s.includes(ASIDE); k++) s = s.replace(/\uE0F4([\uE100-\uF8FF])/g, (all, c) => aside[c.charCodeAt(0) - FIRST] ?? all);
    return s;
  }
  var signCell = (cell, letters) => {
    if (!cell || cell.length > 4 || !LONE.test(cell)) return cell;
    const c = bare2(cell);
    return /^(?:[-.$%→←]|\.{2,3}|->|--)$/.test(c) || !letters && /^(?:[-+/=<>^~]|<=|>=|=>|<>|:=)$/.test(c) ? cell : `\`${c}\``;
  };

  // src/js/grammarnames.js
  var TERMINAL_WORD = /^(?:id|num|nb|nombre|if|then|else|begin|end|while|do|int|float|char|bool|real|var|program|print|read|write|return|for|si|alors|sinon|fin|fsi|pour|fpour|d[eé]but|tantque|faire|entier|r[eé]el)$/;
  var POOL = "XYZWKHJVUBCQFRPDATNOGSLEMI";
  var SLOT = 63232;
  var ONE = "[\\uF700-\\uF71F]";
  var CALL3 = /^(?:premiers?|suivants?|prem|suiv|first|follow|actions?|goto|transiter|transition|fermeture|closure|successeurs?|r[èe]gles?|table|erreur|error|axiome|start|accept(?:er)?|si|sinon|alors|donc|et|ou|avec|car|où|or|and|with|where|if|then|else)$/i;
  var SIGN_WORD = /^(?:PLUS|MOINS|MINUS|FOIS|TIMES|MULT\w*|DIV\w*|[EÉ]GALE?|EQUALS?|POINT\w*|DOT|VIRGULE|COMMA|STAR|[EÉ]TOILE|BARRE|SLASH|DOLLAR|EPSILON)$/;
  var LABEL3 = /^(?:[ée]tapes?|entr[ée]es?|sorties?|r[ée]sultats?|conclusions?|valeurs?|r[èe]gles?|donc|exemples?|remarques?|notes?|attention|r[ée]ponses?|solutions?|cas|oui|non|vrai|faux|puis|ensuite|enfin|step|input|output|results?|value|rules?|so|examples?|answer|yes|no|true|false|next|phase|figure|tableau|graphe?|arbre|automate|grammaire|langage|compilateur|analyse(?:ur)?|afn|afd|nfa|dfa)$/i;
  var isWord2 = (w) => w.length > 1 && new RegExp("^\\p{Lu}", "u").test(w) && new RegExp("\\p{Ll}", "u").test(w) && !CALL3.test(w);
  var isLong = (w) => isWord2(w) && new RegExp("^\\p{Lu}+\\p{Ll}{2}", "u").test(w) && !new RegExp("^\\p{Lu}(?:[a-d]+|[v-z]+|id|num|nb)$", "u").test(w);
  var isCapitals = (w) => new RegExp("^\\p{Lu}[\\p{Lu}\\d_]{3,}$", "u").test(w) && !SIGN_WORD.test(w) && !new RegExp("(?:^| )\\p{L} \\p{L}(?: |$)", "u").test(codeToSpeech(w, "fr", { inline: true, letters: true }));
  var PARSER = /(?:^|[^A-Za-z])(?:LA|S)?L[LR]\s*\(/;
  var isSmall = (w) => new RegExp("^\\p{Ll}[\\p{L}_]+$", "u").test(w) && !CALL3.test(w);
  function loan() {
    const names = /* @__PURE__ */ new Map();
    let count2 = 0;
    return {
      get size() {
        return names.size;
      },
      slot(name) {
        if (!names.has(name)) names.set(name, String.fromCharCode(SLOT + names.size));
        count2++;
        return names.get(name);
      },
      /** `text` with a letter for each name, and what to say for each letter. Null when the letters run out. */
      lend(text, rest = text) {
        const used = new Set((rest.match(/[A-Za-z]+/g) || []).filter((run) => run.length < 4).join("").toUpperCase());
        const free = [...POOL].filter((c) => !used.has(c)), given = /* @__PURE__ */ new Map(), of = /* @__PURE__ */ new Map();
        if (names.size > Math.min(free.length, 26)) return null;
        for (const [name, slot] of names) {
          given.set(free[of.size], name);
          of.set(slot, free[of.size]);
        }
        return { text: text.replace(new RegExp(`([A-Za-z])?(${ONE})`, "g"), (_, pre, slot) => `${pre ? `${pre} ` : ""}${of.get(slot)}`), given, count: count2 };
      }
    };
  }
  var CODE_ARROW = /→|⟶|->|::=|⇒|⟹|=>/;
  var LAST_WORD = /([\p{L}_][\p{L}_]*(?:\d+[\p{L}_]+)*)\d*['’′]*\s*$/u;
  var CODE_CHAIN = new RegExp(`(?:→|⟶|->)\\s*(?:${ONE}|[A-Z])[\\d'’′]*\\s*(?:→|⟶|->)`);
  function lendCode(code, small2 = false) {
    const at2 = code.search(CODE_ARROW);
    if (at2 < 1) return null;
    const left = (LAST_WORD.exec(code.slice(0, at2)) || [])[1] || "", caps = isCapitals(left);
    const named2 = isWord2(left) || caps || small2 && isSmall(left) && left.length > 1;
    if (!named2 && !new RegExp("^\\p{Lu}$", "u").test(left)) return null;
    const names = loan();
    const text = code.replace(/([\p{L}_][\p{L}_]*(?:\d+[\p{L}_]+)*)(\d*['’′]*)|(['"‘“])[^'"’”\s]{1,12}['"’”]/gu, (all, word, end) => word && (word === left ? named2 : named2 ? isWord2(word) || caps && isCapitals(word) : isLong(word)) ? names.slot(word) + end : all);
    if (!names.size || CODE_CHAIN.test(text)) return null;
    if (!/→|⟶|->|::=/.test(text)) {
      const [, right = "", more] = text.split(/(?:⇒|⟹|=>)[*∗+]?/);
      if (more === void 0 && (PARSER.test(right) || !(/[+*=;|ε]/.test(right) || (right.match(new RegExp("\\p{L}+", "gu")) || []).some((w) => TERMINAL_WORD.test(w))))) return null;
    }
    return names.lend(text);
  }
  var PRIMES = "(?:'|\\^\\s*\\{?\\s*\\\\prime\\s*\\}?|_\\s*(?:\\{\\w+\\}|\\w)|\\d)*";
  var ARROW3 = "(?:\\\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→|⟶|::=)";
  var DOUBLE2 = "(?:\\\\(?:Right|Longright)arrow(?![A-Za-z])|\\\\implies(?![A-Za-z])|⇒|⟹)";
  var SYMBOL = `(?:${ONE}|[A-Z])${PRIMES}`;
  var HAS_ARROW = new RegExp(`${ARROW3}|${DOUBLE2}`);
  var TEX_CHAIN = new RegExp(`${ARROW3}\\s*${SYMBOL}\\s*${ARROW3}`);
  var TEX_LEFTS = new RegExp(`(${SYMBOL})\\s*&?\\s*(?:${ARROW3})`, "g");
  var ALL_ARROWS = new RegExp(ARROW3, "g");
  var TEX_TOKEN = new RegExp("\\\\(?:text\\w*|math(?:it|rm|sf|tt|bf|normal)|operatorname\\*?|mbox)\\s*\\{([^{}]*)\\}|\\\\[A-Za-z]+\\*?|\\\\[^A-Za-z]|\\p{L}+", "gu");
  var IN_GROUP = /^\s*([\p{L}_][\p{L}_]*(?:\d+[\p{L}_]+)*)(\d*)(['’′]*)((?:\.[\p{L}_]{1,12})?)\s*$/u;
  var DERIVES = new RegExp(`^\\s*${SYMBOL}\\s*${DOUBLE2}`);
  var LEFT_GROUP = new RegExp(`\\\\(?:text\\w*|math(?:it|rm|sf|tt|bf|normal)|operatorname\\*?|mbox)\\s*\\{([^{}]*)\\}${PRIMES}\\s*&?\\s*(?:${ARROW3}|${DOUBLE2})`, "g");
  function lendTex(tex2) {
    if (!HAS_ARROW.test(tex2) || !new RegExp("\\p{L}{2}", "u").test(tex2)) return null;
    const inGroup = (s) => IN_GROUP.exec(s.replace(/\\_/g, "_"));
    const lefts = new Set([...tex2.matchAll(LEFT_GROUP)].map((m) => (inGroup(m[1]) || [])[1]).filter((w) => w && w.length > 1 && (isWord2(w) || isSmall(w) || isCapitals(w))));
    const caps = [...lefts].some(isCapitals), names = loan();
    const text = tex2.replace(TEX_TOKEN, (all, group) => {
      if (group === void 0) return all[0] !== "\\" && isLong(all) ? names.slot(all) : all;
      const [, word, index, primes2, value] = inGroup(group) || [];
      if (!word || !(lefts.has(word) || isWord2(word) || caps && isCapitals(word))) return all;
      const slot = names.slot(word);
      return value ? `\\text{${slot}${index}${primes2}${value}}` : slot + index + primes2.replace(/[’′]/g, "'");
    });
    if (!names.size || TEX_CHAIN.test(text)) return null;
    const arrows = (text.match(ALL_ARROWS) || []).length;
    if (arrows ? (text.match(TEX_LEFTS) || []).length !== arrows : !derives(text)) return null;
    return names.lend(text, text.replace(/\\[A-Za-z]+/g, " "));
  }
  function derives(text) {
    if (!DERIVES.test(text)) return false;
    const bare4 = text.replace(/\\(?:text\w*|math\w+)\s*\{\s*([\p{L}\d]{1,12}|[^\p{L}\s]{1,2})\s*\}/gu, " $1 ");
    if (PARSER.test(bare4) || /\\(?:text|math|in|not|neg|lnot|neq?|leq?|geq?|forall|exists|land|lor)/.test(bare4.replace(/\\(?:left|leqslant)(?![A-Za-z])/g, ""))) return false;
    return bare4.match(new RegExp(DOUBLE2, "g")).length > 1 || /[+*=;/-]|\\(?:var)?epsilon/.test(bare4.replace(/\^\s*\{?\s*[*+]\s*\}?/g, "")) || (bare4.replace(/\\[A-Za-z]+/g, " ").match(new RegExp("\\p{L}+", "gu")) || []).some((w) => TERMINAL_WORD.test(w));
  }
  function namesBack(said2, { given, count: count2 }, lang, dictation, told = /* @__PURE__ */ new Set()) {
    const fr2 = !/^en/i.test(lang), glued = said2.includes("");
    let found = 0;
    const back = said2.replace(new RegExp(`(^|[^\\p{L}\\p{N}])(?:(?:grand|capital)[ \\uE0D0])?([${[...given.keys()].join("")}])(?![\\p{L}\\p{N}])`, "gu"), (_, pre, letter) => {
      const name = given.get(letter), first = !told.has(name);
      found++;
      told.add(name);
      let word = codeToSpeech(name, lang, { inline: true, dictation: dictation && first, letters: true });
      if (first && !dictation && new RegExp("\\p{Ll}\\p{Lu}|\\p{Lu}{2}\\p{Ll}", "u").test(name)) word += fr2 ? ", en un mot" : ", one word";
      if (word.includes(",")) word += ",";
      return pre + (glued ? word.replace(/ /g, "") : word);
    });
    return found === count2 ? back.replace(/,(?=\s*(?:[,.;:]|$))/g, "") : null;
  }
  var TYPED2 = /(^\s*(?:[-*+]\s+|\(?[Rr]?\d+\s?[.):]\s*)?|[|:;,(]\s*|\s)([\p{L}_][\p{L}_]*(?:\d+[\p{L}_]+)*)(\d*['’′]*\s*)(→|⟶|->|::=|⇒|⟹|=>)/gu;
  var PIECE = /\s+|([\p{L}_][\p{L}\d_]*['’′]*)|(['"‘“«])\s?[^'"’”»\s]{1,12}\s?['"’”»]|(→|⟶|->|::=)|((?:⇒|⟹|=>)[*∗+]?)|(:=|<=|>=|<>|==|!=|&&|\|\||[|+*/=<>()[\];:,.!?&%#•·∙ε\uE0F3−-]|\d+)/uy;
  var PROSE = /^(?:est|sont|à|aux?|la|les?|de|du|des|une?|car|donc|on|et|ou|où|par|avec|sans|dans|sur|qui|que|se|ne|il|elle|cette?|is|are|the|of|an|and|or|because|so|we|it|by|with|in|to|has|have|gives?|donnent?|devient|becomes?|puis)$/i;
  function markNamed(line) {
    if (!CODE_ARROW.test(line) || !new RegExp("\\p{L}{3}", "u").test(line)) return line;
    const row = /^\s*\|/.test(line);
    let out = "", from = 0;
    TYPED2.lastIndex = 0;
    for (let m; m = TYPED2.exec(line); ) {
      const start = m.index + m[1].length, end = start < from ? 0 : namedEnd(line, m, row);
      if (!end) {
        TYPED2.lastIndex = m.index + m[0].length;
        continue;
      }
      out += `${line.slice(from, start)}\`${line.slice(start, end)}\``;
      from = end;
      TYPED2.lastIndex = Math.max(end, m.index + 1);
    }
    return out + line.slice(from);
  }
  function namedEnd(line, m, row) {
    const [all, lead, name, , arrow] = m, begin = m.index + all.length;
    const caps = isCapitals(name), small2 = isSmall(name) && name.length > 2, letter = new RegExp("^\\p{Lu}$", "u").test(name);
    if (LABEL3.test(name) || !(letter || caps || small2 || isWord2(name) && name.length > 2)) return 0;
    if (small2 && !/^$|^\s*$|[|:;,(\d.)]\s*$|^\s*[-*+]\s+$/.test(lead)) return 0;
    if (/(?:→|⟶|->|⇒|⟹|=>)[*∗+]?\s*$/.test(line.slice(Math.max(0, m.index - 4), m.index + lead.length)) || PARSER.test(line.slice(begin, begin + 12))) return 0;
    const step = /[⇒⟹]|=>/.test(arrow);
    let end = begin, names = 0, sign2 = false, sure = false, unknown = 0, known = 0, before = "";
    PIECE.lastIndex = begin;
    for (let p; p = PIECE.exec(line); ) {
      const [piece3, word, quote, single, double, c] = p, next2 = line.slice(p.index + piece3.length);
      if (/^\s/.test(piece3)) {
        before = " ";
        continue;
      }
      const apart = before === " ";
      before = "";
      if (word) {
        const bare4 = word.replace(/[\d'’′]+$/, "");
        if (bare4 === name) sure = true;
        else if (isWord2(bare4) && bare4.length > 2) names++;
        else if (TERMINAL_WORD.test(bare4)) known++;
        else if (!new RegExp("^[A-Za-z]$|^\\p{Lu}{2,}$", "u").test(bare4)) {
          if (`${bare4} ${next2}`.split(/[^\p{L}]+/u).some((w) => PROSE.test(w))) break;
          unknown++;
        }
      } else if (quote) sure = true;
      else if (single) {
        return 0;
      } else if (double) {
        if (!step) return 0;
        if (/^\s*$/.test(line.slice(begin, p.index))) return 0;
        sure = true;
      } else if (c === "|") {
        if (row) break;
        sure = true;
      } else if (c === "." || c === ":" || c === "," || c === ";") {
        if (!next2.trim()) {
          if (c === ";" && apart) {
            sign2 = true;
            end = p.index + 1;
          }
          break;
        }
        if (c !== ";" && (!apart || c === "." || c === ":")) break;
        if (/^\s*[\p{L}_][\p{L}\d_]*['’′]*\s*(?:→|⟶|->|::=)/u.test(next2)) break;
        sign2 = true;
      } else if (/^[+*=<>ε]|^:=$/.test(c) || (c === "(" || c === "[") && /^\s/.test(next2)) sign2 = true;
      end = p.index + piece3.length;
    }
    if (end === begin) return 0;
    const rest = line.slice(end);
    if (/^\s*(?:→|⟶|->|::=)/.test(rest)) return 0;
    if (letter && !names) return 0;
    if (small2 && !sure) return 0;
    if (unknown && !small2 && !(sure || known || /[;ε]|:=/.test(line.slice(begin, end)))) return 0;
    return sure || known || sign2 && (names || new RegExp("\\p{L}", "u").test(line.slice(begin, end))) || names > 1 && !unknown && /^\s*(?:(?:[-*+]|\d+[.)])\s+)?$/.test(lead) && !rest.trim() ? end : 0;
  }
  var LAYOUT2 = /^\s*(?:\\left\s*\\?[{[(|.]\s*)?\\begin\s*\{(aligned|align\*?|alignedat|alignat\*?|array|cases|gathered|gather\*?|split|eqnarray\*?|matrix)\}(?:\s*\[\w\])?([\s\S]*?)\\end\s*\{\1\}\s*(?:\\right\s*\\?[}\])|.]\s*)?[.,]?\s*$/;
  var ROW = new RegExp(`^(?:\\(?\\d+\\s*[:.)]\\s*)?(?:[A-Z]|\\\\(?:text\\w*|math\\w+|operatorname)\\s*\\{\\s*(?:\\p{L}|\\\\?_|\\d)+'*\\s*\\})${PRIMES}\\s*${ARROW3}`, "u");
  var MORE = /^(?:\\(?:mid|vert)(?![A-Za-z])|\|)/;
  function ruleRows(tex2) {
    const m = LAYOUT2.exec(tex2);
    if (!m) return tex2;
    const body = /^(?:array|alignedat|alignat)/.test(m[1]) ? m[2].replace(/^\s*\{(?:[^{}]|\{[^{}]*\})*\}/, "") : m[2], rules = [];
    for (const row of body.split(/\\\\(?:\s*\[[^\]]*\])?/).map((r) => r.replace(/\\hline(?![A-Za-z])/g, "").replace(/\\&|&/g, (c) => c === "&" ? " " : c).trim())) {
      if (!row) continue;
      if (ROW.test(row)) rules.push(row);
      else if (rules.length && MORE.test(row)) rules[rules.length - 1] += ` ${row}`;
      else return tex2;
    }
    return rules.length ? rules.join(" \\\\ ") : tex2;
  }

  // src/js/grammartext.js
  var MARK = "";
  var ASIDE2 = "";
  var FIRST2 = 57600;
  var LETTERS2 = { "ε": "varepsilon", "ϵ": "varepsilon", "λ": "lambda", "Λ": "Lambda", "α": "alpha", "β": "beta", "γ": "gamma", "ω": "omega", "Σ": "Sigma", "Γ": "Gamma", "∅": "emptyset", "⊥": "bot" };
  var QUOTED = /(?:'(?=[^'\s]{1,12}')|"(?=[^"\s]{1,12}")|‘(?=[^’\s]{1,12}’)|’(?=[^’\s]{1,12}’)|“(?=[^”\s]{1,12}”)|«[ \u00a0]?(?=[^»\s]{1,12}[ \u00a0]?»))([^'"’”»\s]+)(?:['"’”]|[ \u00a0]?»)/y;
  var OPERATOR2 = /(?::=|<=|>=|<>|==|!=|->|=>|&&|\|\||\+\+|--|\*\*|[()[\]+\-−*/=<>!?;:&%#@~{}.])/y;
  var at = (re, s, i) => {
    re.lastIndex = i;
    return re.exec(s);
  };
  var skip = (s, i) => {
    while (s[i] === " " || s[i] === " " || s[i] === "	") i++;
    return i;
  };
  var sign = (c) => `\\text{${c.replace("−", "-").replace(/[&%#{}]/g, "\\$&")}}`;
  function lettersOf(run) {
    if (TERMINAL_WORD.test(run)) return [`\\text{${run}}`, "terminal"];
    if (/^[A-Z][a-zà-ÿ]{2,}$/.test(run) && !/^[A-Z][a-d]+$/.test(run)) return [`\\text{${run}}`, "word"];
    if (/^[a-zà-ÿ]{3,}$/.test(run) && !/^(?:[a-d]+|(.)\1+)$/.test(run)) return [`\\text{${run}}`, "word"];
    return /^[A-Za-z]+$/.test(run) ? [run, "letters"] : null;
  }
  function symbolAt(s, i, rule) {
    const c = s[i];
    if (c === MARK || c === "$") return { tex: "\\$", end: i + 1, kind: "sign" };
    if (LETTERS2[c]) return { tex: `\\${LETTERS2[c]} `, end: i + 1, kind: "letters" };
    let m;
    if (!/[\p{L}\p{N}'’]/u.test(s[i - 1] || " ") && (m = at(QUOTED, s, i))) {
      const inside2 = /^[\p{L}]+$/u.test(m[1]) ? `\\text{${m[1]}}` : symbols2(m[1]);
      return inside2 ? { tex: inside2, end: i + m[0].length, kind: "sign" } : null;
    }
    if (m = at(/([A-Za-zÀ-ÿ]+)(\d*)((?:_\{\w{1,4}\}|_\w)?)(['’′]*)/y, s, i)) {
      const run = lettersOf(m[1]);
      return run && { tex: `${run[0]}${m[2]}${m[3]}${"'".repeat(m[4].length)}`, end: i + m[0].length, kind: run[1] };
    }
    if (m = at(/\d+/y, s, i)) return { tex: m[0], end: i + m[0].length, kind: "letters" };
    if (m = at(/[₀-₉]+/y, s, i)) return { tex: `_{${m[0].replace(/./g, (d) => d.charCodeAt(0) - 8320)}}`, end: i + m[0].length, kind: "letters" };
    if (m = at(/…|\.{3}/y, s, i)) return { tex: "\\dots ", end: i + m[0].length, kind: "letters" };
    if (m = at(/\^(?:\{([\w*+-]{1,6})\}|([\w*+]))/y, s, i)) return { tex: `^{${m[1] || m[2]}}`, end: i + m[0].length, kind: "letters" };
    if (rule && /[.•·∙]/.test(c)) return { tex: "\\bullet ", end: i + 1, kind: "sign" };
    if (rule && (m = at(/\|(?!\|)/y, s, i))) return { tex: " \\mid ", end: i + 1, kind: "sign" };
    if (/[→⟶]/.test(c)) return null;
    if (m = at(OPERATOR2, s, i)) return { tex: sign(m[0]), end: i + m[0].length, kind: "sign" };
    return null;
  }
  function symbolsAt(s, i, { close = "", rule = false } = {}) {
    let tex2 = "", depth = 0, before = "", n = 0;
    for (; ; ) {
      const from = i;
      i = skip(s, i);
      const c = s[i], gap = i > from;
      if (c === void 0) return close ? null : { tex: tex2, end: i, n };
      if (close && !depth && c === close) return { tex: tex2, end: i, n };
      if (c === ",") {
        if (!rule || !depth && (/^,\s*(?:[A-Z][\w']*\s*(?:→|->)|\[|…|\.{3})/.test(s.slice(i, i + 24)) || new RegExp(`^,\\s*\\${close || ","}`).test(s.slice(i, i + 4)))) {
          return close ? { tex: tex2, end: i, n } : null;
        }
        tex2 += " \\text{,}";
        i++;
        n++;
        before = "sign";
        continue;
      }
      if (close === ")") {
        if (c === "(") depth++;
        else if (c === ")") depth--;
      }
      if (close === "}" && c === "{") return null;
      const x = symbolAt(s, i, rule);
      if (!x) return null;
      if (gap && (x.kind === "word" || before === "word") && !(x.kind === "sign" || before === "sign" || before === "")) return null;
      tex2 += (gap && tex2 ? " " : "") + x.tex;
      i = x.end;
      before = x.kind;
      n++;
    }
  }
  function symbols2(s, rule) {
    const x = symbolsAt(s, 0, { rule });
    return x && x.n ? x.tex : null;
  }
  var CLOSURES = /(ε|ϵ|epsilon|e)\s?[-–‑]\s?(fermetures?|ferm|f|closure|cl[ôo]ture)(\s?)(?=\()/iy;
  var NAMED = /(δ|Δ)(\*?)('?)(\s?)(?=\()|(D?tran|trans|transition|transiter|move|action|goto|successeur|table|fermeture|closure|prem|premiers?|suiv|suivants?|first|follow|nullable|annulable|firstpos|lastpos|followpos)(\s?)(?=[([])|([MTD])()(?=\[)/iy;
  var TWO = /^(?:D?tran|trans|transition|transiter|move|action|goto|successeur|table|M|T|D)$/i;
  var RULE = /([A-Z][a-z]*\d*['’′]*)\s*(?:→|->|⟶)\s*/y;
  var primes = (name) => name.replace(/[’′]/g, "'");
  function ruleAt(s, i, close) {
    const m = at(RULE, s, i);
    if (!m) return null;
    const right = symbolsAt(s, i + m[0].length, { close, rule: true });
    const left = right && symbols2(primes(m[1]));
    return left && right.n ? { tex: `${left} \\to ${right.tex}`, end: right.end, strong: true } : null;
  }
  function itemAt(s, i) {
    if (s[i] !== "[") return null;
    const from = skip(s, i + 1), m = at(RULE, s, from);
    if (!m) return null;
    let end = s.indexOf("]", from);
    if (end > 0 && s[end + 1] === "]" && /,\s*$/.test(s.slice(from, end))) end++;
    if (end < 0) return null;
    const inside2 = s.slice(from + m[0].length, end), cut = inside2.lastIndexOf(",");
    const next2 = cut < 0 ? "" : inside2.slice(cut + 1).trim() || ",";
    const ahead = cut >= 0 && !/^[A-Z]/.test(next2) && next2.length <= 14;
    const right = symbols2((ahead ? inside2.slice(0, cut) : inside2).trim(), true), left = symbols2(primes(m[1]));
    const what = ahead ? next2.split(/\/(?=.)/).map((t) => symbols2(t.trim())) : [];
    if (!left || !right || what.includes(null)) return null;
    return { tex: `[${left} \\to ${right}${what.length ? `, ${what.join("/")}` : ""}]`, end: end + 1, strong: true };
  }
  function elementAt(s, i, close) {
    i = skip(s, i);
    const next2 = s[skip(s, i + 1)];
    if (/[()[\]{},]/.test(s[i]) && (next2 === "," || next2 === close)) return { tex: sign(s[i]), end: i + 1, strong: true };
    const whole2 = callAt(s, i) || setAt(s, i) || itemAt(s, i) || pairAt(s, i) || ruleAt(s, i, close);
    if (whole2) {
      const after = s[skip(s, whole2.end)];
      if (after === "," || after === close) return whole2;
    }
    const x = symbolsAt(s, i, { close });
    return x && x.n ? { tex: x.tex, end: x.end, strong: x.n === 1 && /^\\(?:text\{[^\p{L}]|\$)/u.test(x.tex) } : null;
  }
  function listAt(s, i, close) {
    const list3 = [];
    for (let strong = false; ; ) {
      const x = elementAt(s, i, close);
      if (!x) return null;
      list3.push(x.tex.trim());
      strong = strong || !!x.strong;
      i = skip(s, x.end);
      if (s[i] === close) return { list: list3, end: i + 1, strong };
      if (s[i] !== ",") return null;
      i++;
    }
  }
  function pairAt(s, i) {
    if (s[i] !== "(") return null;
    const x = listAt(s, i + 1, ")");
    return x && x.list.length > 1 ? { tex: `(${x.list.join(", ")})`, end: x.end, strong: x.strong } : null;
  }
  var PHRASE2 = /(^|[\s([«"“:,;—–/'’])(\*{1,3})(?![\s*])([^*|\n]*[^\s*|])\2(?![*\p{L}\p{N}])/gu;
  function openStars(s, end) {
    const before = s.slice(0, end).replace(PHRASE2, "$1");
    const open = [...before.matchAll(/(?:^|[\s([«"“:,;—–/'’])(\*{1,3})(?![\s*])/g)].pop();
    return open ? open[1].length : 0;
  }
  var ONE2 = String.raw`(?:\\text\{[^{}]*\}|\\[A-Za-z]+|[A-Za-z]\d{0,3}|\d{1,3})(?:_(?:\w|\{[^{}]*\}))?'*`;
  var ONE_NAME = new RegExp(`^(?:${ONE2}|\\(${ONE2}(?:, ${ONE2})+\\))$`);
  function namesOnly(s, i, list3) {
    return list3.length > 0 && !/[\^}\]$]/.test(s[i - 1] || " ") && list3.every((x) => ONE_NAME.test(x)) && !(list3.length === 1 && /(?:→|->|::=|⟶)[^.;:,]*$/.test(s.slice(0, i)));
  }
  function setAt(s, i) {
    if (s[i] !== "{") return null;
    const built = builtSetAt(s, i);
    if (built) return built;
    const first = skip(s, i + 1);
    let x;
    if (s[first] === "}" && !/[,}]/.test(s[skip(s, first + 1)] || " ")) x = { list: [], end: first + 1, strong: false };
    else x = listAt(s, i + 1, "}");
    if (!x) return null;
    let { end } = x, strong = x.strong || namesOnly(s, i, x.list), power = "";
    const up = at(/\^(?:\{([\w*+-]{1,6})\}|([\w*+]))|([*∗])(?=\**(?![\w*]))|([⁺ⁿ²])/y, s, end);
    const run = up && up[3] ? /^\**/.exec(s.slice(end + 1))[0].length + 1 : 0, open = run && openStars(s, end);
    if (up && (!run || (run === 1 ? open !== 1 : run === open + 1))) {
      power = `^{${up[1] || up[2] || (up[3] ? "*" : { "⁺": "+", "ⁿ": "n", "²": "2" }[up[4]])}}`;
      end += up[0].length;
      strong = true;
    }
    return { tex: `\\{${x.list.join(", ")}\\}${power}`, end, strong, set: true };
  }
  function callAt(s, i) {
    const c = at(CLOSURES, s, i), m = c || at(NAMED, s, i);
    if (!m) return null;
    const from = i + m[0].length, open = s[from], word = c ? "" : m[5] || m[7] || "";
    if (/^\((?:s|e|es)\)/.test(s.slice(from, from + 4))) return null;
    const x = listAt(s, from + 1, open === "[" ? "]" : ")");
    if (!x || TWO.test(word) && x.list.length < 2 || open === "[" && x.list.length !== 2) return null;
    const spaced2 = c ? m[3] : m[4] || m[6];
    if (spaced2 && !/^\s*[=≠∪∩⊂⊆∈]/.test(s.slice(x.end, x.end + 4))) return null;
    const name = c ? `${/^e$/i.test(m[1]) ? m[1] : "\\varepsilon"}\\text{-${m[2]}}` : m[1] ? `${m[1] === "Δ" ? "\\Delta" : "\\delta"}${m[2] ? "^{*}" : ""}${m[3]}` : m[7] || `\\text{${m[5]}}`;
    return { tex: `${name}${open}${x.list.join(", ")}${open === "[" ? "]" : ")"}`, end: x.end, strong: true, call: true };
  }
  var RELATION = /\s*(?:([=≠∪∩⊂⊆⊃⊇∈∉∖])|(\\)(?![A-Za-z$])|([-−–])(?=\s*(?:\{|ε|[PpFf]))|(U)(?=\s))\s*/y;
  var RELATIONS = { "=": "=", "≠": "\\neq", "∪": "\\cup", "∩": "\\cap", "⊂": "\\subset", "⊆": "\\subseteq", "⊃": "\\supset", "⊇": "\\supseteq", "∈": "\\in", "∉": "\\notin", "∖": "\\setminus", "\\": "\\setminus", "-": "-", "U": "\\cup" };
  var ATOM = /(?:acc|accepter|accept|erreur|error|vrai|faux|true|false|oui|non)(?![\p{L}\p{N}])|(?:[A-Z][a-z]?|[a-z])(?:\d{1,3}|[₀-₉]+|_\w|_\{\w{1,4}\})?['’′]*|\d{1,4}|[ε∅ϵλΣΓ\uE0F3]/uy;
  function termAt(s, i) {
    const whole2 = callAt(s, i) || setAt(s, i) || itemAt(s, i);
    if (whole2) return whole2;
    if (s[i] === "(") {
      const x = chainAt(s, skip(s, i + 1), true), end = x && skip(s, x.end);
      if (x && x.joined && s[end] === ")") return { tex: `(${x.tex})`, end: end + 1, strong: x.strong };
    }
    if (/[()[\]+*/;:=<>,-]/.test(s[i]) && /^.\s*[∈∉]/.test(s.slice(i, i + 4))) return { tex: sign(s[i]), end: i + 1, strong: false };
    const m = at(ATOM, s, i);
    if (!m || new RegExp("^(?:[\\p{L}\\p{N}_({[^'’]|\\s*(?:→|->)|\\.\\p{L})", "u").test(s.slice(i + m[0].length, i + m[0].length + 6))) return null;
    const tex2 = new RegExp("^\\p{L}{3,}$", "u").test(m[0]) ? `\\text{${m[0]}}` : symbols2(m[0]);
    return tex2 && { tex: tex2, end: i + m[0].length, strong: false };
  }
  function chainAt(s, i, inside2) {
    const first = termAt(s, i);
    if (!first) return null;
    let { tex: tex2, end, strong } = first, last = first, best = null, joined = false;
    const keep = () => {
      if ((strong || inside2) && !/^(?:[\p{L}\p{N}_({[^]|['’](?![\s.,;:)]|$))/u.test(s.slice(end, end + 2))) best = { tex: tex2, end, strong, joined };
    };
    keep();
    for (; ; ) {
      const r = at(RELATION, s, end);
      if (!r) break;
      const op = r[1] || r[2] || (r[3] ? "-" : "U"), next2 = termAt(s, end + r[0].length);
      if (!next2 || (op === "-" || op === "U") && !((last.call || last.set) && (next2.call || next2.set || /varepsilon/.test(next2.tex)))) break;
      tex2 += ` ${RELATIONS[op]} ${next2.tex}`;
      end = next2.end;
      strong = strong || next2.strong;
      last = next2;
      joined = true;
      keep();
    }
    return best;
  }
  function markChains(s, hide) {
    if (!/[([{]/.test(s)) return s;
    let out = "";
    for (let i = 0; i < s.length; ) {
      const x = /[\p{L}\p{N}_\\]/u.test(s[i - 1] || " ") || /[\s|]/.test(s[i]) ? null : chainAt(s, i);
      if (x) {
        out += hide(`$${x.tex}$`);
        i = x.end;
      } else out += s[i++];
    }
    return out;
  }
  var STATE = String.raw`(?:\{[^{}|\n]{1,40}\}|[A-Za-z](?:_?\d{1,3}|[₀-₉]+)?['’]?|[A-Z]{2,4}|\d{1,3})`;
  var BY = String.raw`([^\s\-–—─>→|\uE0F4](?:[^\n\-–—─>→|\uE0F4]{0,14}[^\s\-–—─>→|\uE0F4])?)`;
  var STEPS = [
    // --a-->, -- a -->, ──a──>, —a→, -a->
    new RegExp(String.raw`\s*(?:[-–—─]{2,}[ ]?|[–—─][ ]?|-)${BY}(?:[ ]?[-–—─]{2,}[>→]?|[ ]?[–—─][>→]?|-[>→]|→)\s*`, "y"),
    // →^a, →(a), and →a after a state with a number
    /\s*→\s?(?:\^\{([^{}\n]{1,12})\}|\^(\S)|\(([^()\n]{1,8})\)(?=\s))\s*/y
  ];
  var STUCK = /\s*→([a-z0-9ε](?:,\s?[a-z0-9ε])*)\s+/y;
  var FROM = new RegExp(String.raw`(^|[^\p{L}\p{N}_'’.\\-])(${STATE})(?=\s*[-–—─→])`, "gu");
  var stateTex = (s) => s[0] === "{" ? (setAt(s, 0) || {}).tex : symbols2(s);
  function traceAt(s, i, state) {
    let tex2 = stateTex(state), end = i + state.length, steps = 0;
    if (!tex2) return null;
    for (; ; ) {
      const m = at(STEPS[0], s, end) || at(STEPS[1], s, end) || (/^(?:[qseQSE]_?\d+|\d+)$/.test(state) ? at(STUCK, s, end) : null);
      if (!m || m[0].includes("-") && !/[>→]/.test(m[0])) break;
      const label = (m[1] || m[2] || m[3]).trim().replace(/^\[(.*)\]$|^\((.+)\)$/, "$1$2");
      const by = label.split(/\s*,\s*/).map((t) => symbols2(t));
      const to = at(new RegExp(`${STATE}(?![\\p{L}\\p{N}_({[])`, "uy"), s, end + m[0].length), toTex = to && stateTex(to[0]);
      if (by.includes(null) || !toTex) break;
      tex2 += ` \\xrightarrow{${by.join(", ")}} ${toTex}`;
      end += m[0].length + to[0].length;
      state = to[0];
      steps++;
    }
    return steps ? { tex: tex2, end } : null;
  }
  function markTraces(s, hide) {
    if (!/[-–—─→]/.test(s)) return s;
    let out = "", from = 0;
    FROM.lastIndex = 0;
    for (let m; m = FROM.exec(s); ) {
      const i = m.index + m[1].length, x = i < from ? null : traceAt(s, i, m[2]);
      if (!x) {
        FROM.lastIndex = i + 1;
        continue;
      }
      out += s.slice(from, i) + hide(`$${x.tex}$`);
      from = x.end;
      FROM.lastIndex = Math.max(from - 1, i + 1);
    }
    return out + s.slice(from);
  }
  var PLAIN_RULE = /(^\s*(?:[-*+]\s+|\d+[.)]\s+)?|[|:;,(]\s*|\s)([A-Z]'*\s*(?:→|->|::=)\s*)((?: ;(?=\s|$)|\{[^{}\n`\uE0F4]{0,90}\}|[^;\n`$\uE0F4]){1,120})/;
  var isRuleWord = (t) => /^(?:[A-Za-z0-9'α-ω•·.()[\]+*/=<>|,\uE0F3-]{1,12}|:=|&&|[:;!?&%])$/.test(t) && !/\.\.|\d\.\d/.test(t) && !/[a-z]{3,}/.test(t.replace(/^(?:while|begin|end|print|read|write|int|float|char|bool|real|var|nombre)$|num|then|else|[a-d]{3}/g, "")) && !/^(?:et|ou|le|la|de|du|si|on|en|un|in|to|is|or|of|by|if[a-z]|il|au|ne|se|ce|at|as|we|it)$/.test(t) && !/^\(?(?:\([rR]?\d+\)|S?L[LR]\(\d\))/.test(t);
  var NEW_SENTENCE = /^[A-Z][a-z]\s+(?!(?:id|num|nb)(?![\w]))[a-zà-ÿ]{2}/;
  var DERIVATION = /(^|[\s(:;,«"“|])([A-Z]['’′]*\s*(?:⇒|⟹|=>)\s?[*∗+]?\s+)([^\n`$\uE0F4|;]{1,160})/;
  function derivationOf(code) {
    const s = code.trim();
    if (!/^[A-Z]['’′]*\s*(?:⇒|⟹|=>)/.test(s)) return null;
    const parts2 = s.split(new RegExp("\\s*(?:⇒|⟹|=>)(?:([*∗+])(?=\\s|\\p{L}|\\())?\\s*", "u"));
    let tex2 = "";
    for (let k = 0; k < parts2.length; k += 2) {
      const side = symbols2(parts2[k], true), mark2 = parts2[k - 1];
      if (!side) return null;
      tex2 += `${k ? ` \\Rightarrow${mark2 ? `^{${mark2 === "+" ? "+" : "*"}}` : ""} ` : ""}${side}`;
    }
    return tex2;
  }
  function markDerivations(text) {
    const m = DERIVATION.exec(text);
    if (!m) return text;
    const from = m.index + m[1].length, start = from + m[2].length;
    let end = start, open = 0;
    for (const [, word, gap] of m[3].matchAll(/(\S+)(\s*)/g)) {
      open += word.split("(").length - word.split(")").length;
      const bare4 = word.length > 1 && !(open > 0 && word.endsWith(",")) ? word.replace(open < 0 ? /\)[.,:]?$/ : /[.,:]$/, "") : word;
      if (!/^(?:⇒|⟹|=>)[*∗+]?$/.test(bare4) && !isRuleWord(bare4)) break;
      end += bare4.length;
      if (bare4 !== word) break;
      end += gap.length;
    }
    const side = text.slice(from, end).trimEnd(), rest = text.slice(from + side.length);
    if (end === start || /\S\s*[-+*]\s*$|[=≠∈∉<>≤≥∩∪⊂⊆−/^]\s*$/.test(text.slice(0, from)) || /^\s*[=≠∈∉<>≤≥∩∪⊂⊆]/.test(rest)) return text.slice(0, start) + markDerivations(text.slice(start));
    return `${text.slice(0, from)}\`${side}\`${markDerivations(rest)}`;
  }
  var endsRule = (rest, first) => !rest.trim() || !/→|->|::=/.test(rest) && (first || rest.includes("|")) && rest.trim().split(/\s+/).every(isRuleWord);
  function markRules(text, inTable) {
    const m = PLAIN_RULE.exec(text);
    if (!m) return text;
    const from = m.index + m[1].length;
    let end = from + m[2].length, tail = "";
    const choice = /^si\s/.test(m[3]);
    for (const [all, word] of m[3].matchAll(/(\{[^{}]*\}|\S+)(\s*)/g)) {
      const again = /^\{\s*((?:,\s+)?[^\s,][^,]*)\}$/.exec(word);
      if (again && again[1].trim().split(/\s+/).every((w) => w === "," || isRuleWord(w))) {
        tail += all;
        continue;
      }
      if (word[0] === "{" && word.length > 1) {
        if (!/=|\(|['"]/.test(word)) break;
        tail += all;
        continue;
      }
      const bare4 = word.length > 1 ? word.replace(/[.,:]$/, "") : word;
      if (/(?:^|\s)[.•·]\s+$/.test(tail) && NEW_SENTENCE.test(m[3].slice(tail.length))) break;
      if (bare4 === ";" && !endsRule(text.slice(from + m[2].length + tail.length + all.length), !text.slice(0, m.index).trim() && !/[|:;,(]/.test(m[1]))) break;
      if (inTable && bare4.includes("|") || !(isRuleWord(bare4) || choice && /^(?:si|alors|sinon|fsi)$/.test(bare4))) break;
      tail += bare4 === word ? all : bare4;
      if (bare4 !== word) break;
    }
    tail = tail.trimEnd().replace(/\s+:$/, "");
    end += tail.length;
    const rule = tail ? `\`${m[2]}${tail}\`` : text.slice(from, end);
    return text.slice(0, from) + rule + markRules(text.slice(end), inTable);
  }
  var TERMINAL_WORDS = /(^|[\s«"“])((?:[([]\s*)*(?:id|num|nb)(?:\s*(?::=|[-+*/=<>()[\];\uE0F3]|\d+(?![\w.,])|(?:id|num|nb)(?![\p{L}\p{N}_])))+)/gu;
  var markWords = (text) => text.replace(TERMINAL_WORDS, (all, pre, run) => {
    let word = run.replace(/[\s;]+$/, ""), lead = "";
    const count2 = (c) => word.split(c).length - 1;
    while (/\)$/.test(word) && count2(")") > count2("(")) word = word.slice(0, -1).trimEnd();
    while (/^\(/.test(word) && count2("(") > count2(")")) {
      const w = word.slice(1).trimStart();
      lead += word.slice(0, word.length - w.length);
      word = w;
    }
    if ((word.match(/id|num|nb/g) || []).length < 2 || !/[-+*/=]/.test(word)) return all;
    return `${pre}${lead}\`${word.includes(MARK) ? spaced(word) || word : word}\`${run.slice(lead.length + word.length)}`;
  });
  var SYMBOL2 = /[A-Z]['’′]*|[a-z]+|\d+|:=|<=|>=|<>|==|!=|&&|[()[\]+*/=<>;:,!&?−-]|\uE0F3/y;
  var LETTERS_APART = /^(?!(?:de|ce|ca|be|bac|acc|add|by|day|way)$)(?:[a-e]+|[a-dw-z]+|(?=[a-z]*(?:ibt|bta))[abeist]+)$/;
  var LINK2 = /^(?:and|or|not|true|false|div|mod|et|ou|non|vrai|faux)$/;
  var SHORT_WORD = /^(?:[EL]t|[EIO]n|[LD][ea]|[UA]n|[AD]u|Ou|Si|[AI][st]|I[fl]|To|Or|By)(?![A-Za-z'’′])/;
  function spaced(s, signs = false) {
    const out = [];
    for (let i = skip(s, 0); i < s.length; i = skip(s, i)) {
      const m = at(SYMBOL2, s, i);
      if (!m || SHORT_WORD.test(s.slice(i, i + 3))) return null;
      const t = m[0].replace(/[’′]/g, "'");
      i += m[0].length;
      if (!/^[a-z]{2,}$/.test(t) || TERMINAL_WORD.test(t) || LINK2.test(t)) out.push(t);
      else if (LETTERS_APART.test(t) || s[i] === MARK) out.push(...t);
      else return null;
    }
    const isWord3 = (t) => t.length > 1 && /^[a-z]+$/.test(t) && !/^(?:id|num|nb)$/.test(t);
    if (out.every((t) => t === MARK || isWord3(t)) || out.some((t) => LINK2.test(t)) && !out.some((t) => /^(?:id|num|nb|[^\w\uE0F3]+)$/.test(t))) return null;
    const opens = (list3, a, b) => list3.reduce((d, t) => d > 0 ? d : d + (t === a) - (t === b), 0) > 0;
    if (out.some((t, k) => t === "," && !opens(out.slice(0, k).reverse(), "(", ")") && !opens(out.slice(k + 1), ")", "("))) return null;
    return out.length > 1 && out.includes(MARK) && (signs || out.some((t) => /[A-Za-z0-9]/.test(t))) ? out.join(" ") : null;
  }
  var GLUED = /(^|[^\p{L}\p{N}_'’()[\]+*/=\uE0F3-])((?:id|num|[A-Z]['’′]*|[a-e]|[01]|[()[\]+*/=-])*\uE0F3(?:id|num|[A-Z]['’′]*|[a-e]|\d+|[()[\]+*/=-])*)(?![\p{L}\p{N}_])/gu;
  var LISTED2 = /(^|[\s«"“])(\([^()\n]*(?:\([^()\n]*\)[^()\n]*)*\)\uE0F3)(?![\p{L}\p{N}_])/gu;
  var APART = /\uE0F3(?: (?:[A-Z]['’′]*|\d{1,2}|id|num|[()+*])(?![\p{L}\p{N}_'’]))+/gu;
  function markStacks(line, code) {
    if (!line.includes(MARK)) return line;
    const cells = line.split(/(\s*[:;]\s+[A-ZÀ-Ý][A-Za-zÀ-ÿ'’ ]{3,30},\s+|\s*\|\s*|\s+[:;]\s+|:\s+|;\s+|^\s*(?:[-*+]|\d+[.)])\s+)/).map((part, k) => {
      const s = k % 2 ? null : spaced(part.trim(), true);
      return s ? part.replace(part.trim(), () => code(s)) : part;
    }).join("");
    return cells.replace(LISTED2, (all, pre, run) => {
      const s = spaced(run);
      return s ? pre + code(s) : all;
    }).replace(APART, (all) => all.split(" ").length > 2 || /['’′]/.test(all) ? code(spaced(all)) : all).replace(GLUED, (all, pre, run, i, line2) => {
      let word = run, lead = "", tail = "";
      const count2 = (c) => word.split(c).length - 1;
      while (/^[([]/.test(word) && count2("(") + count2("[") > count2(")") + count2("]")) {
        lead += word[0];
        word = word.slice(1);
      }
      while (/[)\]]$/.test(word) && count2(")") + count2("]") > count2("(") + count2("[")) {
        tail = word.slice(-1) + tail;
        word = word.slice(0, -1);
      }
      const alone = /^\uE0F3[([]+$/.test(word) || /^[)\]]+\uE0F3$/.test(word) && !/[([][^)\]]*$/.test(line2.slice(0, i).replace(/\uE0F3\S*/g, ""));
      const s = alone || /[A-Za-z0-9]/.test(word) ? spaced(word, alone) : null;
      return s ? `${pre}${lead}${code(s)}${tail}` : all;
    });
  }
  var SIGN3 = String.raw`(?:::=|:=|<=|>=|<>|==|!=|->|=>|&&|\|\||\+\+|--|\*\*|\.\.|[()[\]{}+*/=<>!?;:,.&%|−-])`;
  var NAME3 = String.raw`[A-Za-zÀ-ÿ_](?:[\wÀ-ÿ'-]|[ ](?=[a-zà-ÿ]{2}))*`;
  var VALUE = String.raw`[^\s<>,()](?:[^<>,()\n]{0,28}[^\s<>,()])?`;
  var ANGLE = new RegExp(String.raw`<[ ]?(${SIGN3}|${NAME3})(?:[ ]?,[ ]?(${SIGN3}|${VALUE}))?[ ]?>`, "y");
  var ROUND = new RegExp(String.raw`\([ ]?(${SIGN3}|${NAME3})[ ]?,[ ]?(${SIGN3}|${VALUE})[ ]?\)`, "y");
  var ONE_SIGN = new RegExp(SIGN3, "y");
  var IS_SIGN = new RegExp(`^${SIGN3}$`);
  var BNF_RULE = /^<[^<>\n]{1,40}>\s*(?:::=|:=|→|->)/;
  var HTML = /^(?:[abipqsu]|br|hr|h[1-6]|[uod]l|li|d[dt]|t[rdh]|table|tbody|thead|tfoot|div|span|su[bp]|code|pre|em|strong|small|big|mark|del|ins|kbd|img|html|head|body|title|form|input|label|select|option|button|script|style|link|meta|nav|header|footer|main|section|article|aside|details|summary|blockquote|figure|figcaption|caption|video|audio|canvas|svg|iframe|center|font|textarea)$/i;
  var TOKEN_NAME = /^(?:id(?:ent\w*)?|num\w*|nb|nombre|entier|r[eé]el|cha[iî]ne|string|cst|const\w*|mc|mot[-_ ]?cl[eé]\w*|key\w*|kw|op\w*|aff\w*|assign\w*|sep\w*|delim\w*|pv|integer|float|litt?[ée]ral)$/i;
  var isPair = (name, value) => IS_SIGN.test(name) !== IS_SIGN.test(value) ? !TERMINAL_WORD.test(name) && !TERMINAL_WORD.test(value) && Math.max(name.length, value.length) > 1 && !/^[A-Z]\d?'*$/.test(name) : !IS_SIGN.test(name) && TOKEN_NAME.test(name) && !/\s/.test(value) && !(TERMINAL_WORD.test(name) && TERMINAL_WORD.test(value));
  function tokensOf(code) {
    const s = code.trim(), bnf = BNF_RULE.test(s), list3 = [];
    if (!/^[<(]/.test(s)) return null;
    let sure = bnf;
    for (let i = 0; i < s.length; i = skip(s, i)) {
      const m = at(ANGLE, s, i) || (bnf ? null : at(ROUND, s, i));
      if (m) {
        const [all, name, value] = m, round = all[0] === "(";
        if (round ? !isPair(name, value) : !bnf && value === void 0 && HTML.test(name)) return null;
        sure = sure || round || value !== void 0 || IS_SIGN.test(name) || /^[A-Z][A-Z\d_]+$/.test(name);
        list3.push({ name, value, round });
        i += all.length;
        continue;
      }
      const dots = at(/…|\.{3}/y, s, i);
      if (dots) {
        list3.push({ tex: "\\dots" });
        i += dots[0].length;
        continue;
      }
      if (!bnf) {
        if (!/[,;]/.test(s[i]) || !list3.length) return null;
        list3.push({ pause: true });
        i++;
        continue;
      }
      if (/[→⟶]/.test(s[i])) {
        list3.push({ to: true });
        i++;
        continue;
      }
      const quoted2 = at(/'[^'\n]{1,12}'|"[^"\n]{1,12}"/y, s, i), c = quoted2 || at(ONE_SIGN, s, i), x = c ? null : symbolAt(s, i);
      if (!c && !x) return null;
      list3.push(quoted2 ? { code: c[0] } : c ? c[0] === "->" ? { to: true } : { sign: c[0] } : { tex: x.tex });
      i = c ? i + c[0].length : x.end;
    }
    return sure && !(list3.length === 1 && list3[0].value === void 0 && /^[=-]+$/.test(list3[0].name)) ? list3 : null;
  }
  function markTokens(line, code) {
    const rule = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(<.*\S)\s*$/.exec(line);
    if (rule && BNF_RULE.test(rule[2]) && tokensOf(rule[2])) return rule[1] + code(rule[2]);
    if (!/[<(]/.test(line)) return line;
    let out = "";
    for (let i = 0; i < line.length; ) {
      let end = 0;
      if (/[<(]/.test(line[i]) && !/[\p{L}\p{N}_)\]'’\uE0F4\uE100-\uF8FF]/u.test(line[i - 1] || " ")) {
        const re = line[i] === "<" ? ANGLE : ROUND;
        for (let k = i, m; m = at(re, line, k); k = skip(line, end)) {
          if (re === ROUND && !tokensOf(m[0])) break;
          end = k + m[0].length;
        }
        if (end && !tokensOf(line.slice(i, end))) end = 0;
      }
      if (end) {
        out += code(line.slice(i, end));
        i = end;
      } else out += line[i++];
    }
    return out;
  }
  var LONE2 = String.raw`(?:::=|:=|<=|>=|<>|==|!=|->|=>|&&|\|\||\+\+|\*\*)`;
  var NAMES_SIGN = String.raw`(?:op[ée]rateurs?|symboles?|signes?|lex[èe]mes?|termina(?:l|ux|ls)|caract[èe]res?|jetons?|unit[ée]s?|tokens?|operators?|symbols?|signs?|characters?)`;
  var CELL_SIGN = new RegExp(String.raw`((?:^|[|,;:(])\s*|^\s*(?:[-*+]|\d+[.)])\s+)(${LONE2})(?=\s*(?:[|,;:)]|$))`, "g");
  var NAMED_SIGN = new RegExp(String.raw`((?:^|[^\p{L}])${NAMES_SIGN}\s+)(?:(${LONE2}|[+*=<>()[\]])(?=\s|[.,;:)]|$)|([-/:;,])(?=[.)]|\s+(?:et|ou|and|or|est|a|is|has|n'est|ne|puis|then)(?!\p{L})))`, "giu");
  var NEXT_SIGN = new RegExp("((?:,|\\s(?:et|ou|and|or|puis|que|than|avant|before|pas|not|comme|as))\\s+)(::=|:=|<=|>=|<>|==|!=|&&|\\|\\||[<>])(?=\\s+\\p{L}{2,}|\\s*(?:[.,;:)]|$))", "gu");
  var OTHER_SIGN = new RegExp("((?:,|\\s(?:et|ou|and|or|puis|then))\\s+)([-+*/=()[\\];:])(?=\\s*(?:[.,)]|$)|\\s+(?:et|ou|and|or|est|sont|is|are|a|ont|has|have|ne|n'est|puis|then)(?!\\p{L}))", "gu");
  var BEFORE_WORD = new RegExp(String.raw`((?:^|[^\p{L}])\p{L}{2,}\s+)(${LONE2})(?=\s+(?:avant|apr[èe]s|before|after|et|ou|and|or|est|is|puis|then|sont|are|comme|as|pour|for|devient|becomes)(?!\p{L}))`, "gu");
  var markSigns = (line, signs) => {
    const say = (all, pre, c, d) => {
      const sign2 = signs[c] || signs[typeof d === "string" ? d : ""];
      return sign2 ? pre + sign2 : all;
    };
    const cells = line.replace(CELL_SIGN, say), named2 = cells.replace(NAMED_SIGN, say);
    return (named2 === cells ? named2 : named2.replace(OTHER_SIGN, say).replace(OTHER_SIGN, say)).replace(NEXT_SIGN, say).replace(BEFORE_WORD, say);
  };
  var ALONE = new RegExp(String.raw`(^|[\s(,])(${LONE2}|[()[\]{}<>=+*/;|-])(?=$|[\s.,;:!?)\]])`, "gu");
  var NAMES_LIST = new RegExp(String.raw`(?:^|[^\p{L}])(?:${NAMES_SIGN}|priorit[ée]s?|associativit[ée]|priority|precedence|associativity)\s+(?:(?:est|sont|is|are)\s+|:\s*)?$`, "iu");
  var SIDE_BY_SIDE = /^(?:[+*/] [-+*/)]|- [+*/)]|\( [+*/])$/;
  var BULLET = /^\s*(?:(?:[-*+•–]|\d+[.)])\s+)?$/;
  var TOKEN = String.raw`(?:id|num|nb|nombre|ident|\uE0F4[\uE100-\uF8FF]|[^\s,]{1,2}|\$)`;
  var TOKENS_BEFORE = new RegExp(String.raw`(?:\s*${TOKEN}\s*(?:,|\s(?:et|ou|and|or|puis|then))\s*)+$`, "u");
  var JOINED2 = /^\s+(?:et|ou|puis|ni|and|or|nor|then|est|sont|is|are|as|a|has|à|to|on|we|it|alors|donc|so|avant|apr[èe]s|before|after|en|dans|in|at|into|comme|car|because|since|si|if|se|ne|n'|s'|doit|must|devient|becomes|par|by|with|avec|suivie?|followed|attendue?s?|manquante?s?|expected|missing)(?![\p{L}])/iu;
  var WANTS = /(?:^|[^\p{L}])(?:sur|par|avec|contien(?:t|nent)|contenir|colonnes?|cases?|voit|vois|voir|rencontre[rz]?|remplac(?:e|er|ent)|ajout(?:e|er|ent|ons)|attend(?:re|u|ait)?|manque|est|sont|entre|on|with|contains?|columns?|cells?|sees?|finds?|expect(?:s|ed)?|adds?|replaces?|missing|is|are|by|of|between)\s+$/iu;
  var WANTED = new RegExp("^\\s+(?:attendue?s?|manquante?s?|expected|missing)(?!\\p{L})", "iu");
  var NEAR = 160;
  function loneBrackets(line) {
    const alone = /* @__PURE__ */ new Set(), open = [], upTo = (i) => line.slice(Math.max(0, i - NEAR), i);
    for (let i = 0; i < line.length; i++) {
      const c = line[i], free = !line[i - 1] || /[\s(,]/.test(line[i - 1]), ends = !line[i + 1] || /[\s.,;:!?)\]]/.test(line[i + 1]);
      if (c === "(" || c === "[" || c === "{") {
        const close = { "(": ")", "[": "]", "{": "}" }[c];
        if (!free || !ends || line[i + 1] === close && !/\([^()\s,]{1,6},\s*$/.test(upTo(i))) {
          open.push({ c, i });
          continue;
        }
        const end = line.indexOf(close, i + 1), inside2 = end < 0 ? "" : line.slice(i + 1, end);
        const ordinary = end > 0 && (c === "{" || /^\s.*\s$/.test(inside2) && new RegExp("\\p{L}{3}", "u").test(inside2) && !new RegExp("^\\s+(?:et|ou|puis|and|or|then|est|is)(?!\\p{L})", "iu").test(inside2) && !ACTING.test(upTo(i)));
        if (ordinary) open.push({ c, i });
        else alone.add(i);
      } else if (c === ")" && line[i + 1] === ")" && /\(\s*[^()\s,]{1,6}\s*,\s*$/.test(upTo(i))) {
        alone.add(i);
      } else if (c === ")" || c === "]" || c === "}") {
        const pair2 = { ")": "(", "]": "[", "}": "{" }[c], at2 = open.map((x) => x.c).lastIndexOf(pair2);
        if (at2 >= 0) {
          open.splice(at2);
          continue;
        }
        if (free && ends && !(c === ")" && i < NEAR && new RegExp("^\\s*(?:[-*•]\\s+)?(?:\\p{L}|\\d{1,2}|[ivx]{1,4})\\s$", "iu").test(line.slice(0, i)))) alone.add(i);
      }
    }
    return alone;
  }
  function sideBySide(line) {
    const found = /* @__PURE__ */ new Set();
    let run = [];
    const close = () => {
      if (run.some((x, k) => k && SIDE_BY_SIDE.test(`${run[k - 1].t} ${x.t}`))) for (const x of run) found.add(x.i);
      run = [];
    };
    const bullet = (/^\s*(?:[-*+•–]\s+)?/.exec(line) || [""])[0].length;
    for (const m of line.slice(bullet).matchAll(/[^\s,]+/g)) {
      if (/^(?:[-+*/()[\]<>=;|$]|id|num|nb|nombre|ident|[A-Z]['’]?|[a-z]|\uE0F4[\uE100-\uF8FF])$/u.test(m[0])) run.push({ t: m[0], i: bullet + m.index });
      else close();
    }
    close();
    return found;
  }
  function nameAlone(line, signs) {
    if (!/(?:^|[\s(,])(?:[()[\]{}<>=+*;|-]|[&=|:!+-]{2}|[<>]=|=>|->)(?:$|[\s.,;:!?)\]])/.test(line) || /^\s*\|.*\|\s*$/.test(line)) return line;
    const brackets = loneBrackets(line), run = sideBySide(line);
    return line.replace(ALONE, (all, pre, c, d, whole2) => {
      const at2 = typeof d === "number" ? d : 0, from = at2 + pre.length, left = line.slice(Math.max(0, from - NEAR), from), right = line.slice(from + c.length, from + NEAR), name = signs[c];
      if (!name) return all;
      if (run.has(from)) return `${pre}${name}`;
      if (c === "/") return all;
      const start = from < NEAR && BULLET.test(left), listed = TOKENS_BEFORE.exec(left), acted = ACTING.test(left) || NAMES_LIST.test(left) || listed && NAMES_LIST.test(`${left.slice(0, listed.index)} `) || listed && (ACTING.test(left.slice(0, listed.index + 1).replace(/\S$/, "")) || ACTING.test(`${left.slice(0, listed.index)} `));
      const wanted = WANTED.test(right), ends = /^\s*(?:$|[.,:!?)])/.test(right), inCase = /\(\s*[^()\s,]{1,6}\s*,\s*$/.test(left) && /^\s*\)/.test(right);
      let sure;
      if (/^[()[\]{}]$/.test(c)) sure = brackets.has(from);
      else if (start) sure = /^\s*:/.test(right) || new RegExp("^\\s+(?:est|is|sont|are)(?!\\p{L})", "u").test(right) && !/^[-*+]$/.test(c);
      else if (c === "*") sure = wanted || inCase || acted || /(?:^|[^\p{L}\p{N}])(?:[\p{L}_][\w']*|\d+(?:[.,]\d+)?|\))\s+$/u.test(left) && /^\s+(?:[\p{L}_(]|\d+(?![\d\p{L}]))/u.test(right) && !(/\d\s*$/.test(left) && /^\s*\d/.test(right)) && !/[₀-₉⁰-⁹²³¹ᵢⱼₙ]/.test(line);
      else if (c === "==" || c === "&&" || c === "||") sure = true;
      else if (c === ";") sure = wanted || inCase || WANTS.test(left) || acted && (/^\s*(?:$|[.,:)])/.test(right) || new RegExp("^\\s+(?:et|ou|and|or|est|is|on line|à la ligne)(?!\\p{L})", "u").test(right) || new RegExp("^\\s+(?:puis|then)\\s+(?:id|num|nb|[^\\p{L}\\s]|\\p{L}(?!\\p{L}))", "u").test(right));
      else sure = wanted || inCase || acted && (ends || JOINED2.test(right));
      return sure ? `${pre}${name}` : all;
    });
  }
  var ATTRIBUTE = new RegExp("([A-Z]\\d{0,2}['’′]*|id|num|nb|nombre)\\.(?!(?:txt|pdf|exe|obj|java|html?|lex|yacc|tab|out|cpp|class|js|css|md|csv|docx?|py|sh)(?![\\p{L}\\p{N}]))([\\p{Ll}][\\p{L}\\p{N}_]+)(?![(@/\\p{L}\\p{N}]|\\.\\p{L})", "uy");
  var EQUALS = /\s*(:=|\|\||[=+\-−*/])\s*/y;
  var CALL4 = new RegExp(`(?!(?:prem|suiv|first|follow|fermeture|closure|transiter|goto|action|sin|cos|log|max|min)\\b)[a-zé_][\\p{L}\\p{N}_]{2,30}\\((?:\\s*\\)|(?=[^()\\n]*(?:(?:[A-Z]\\d{0,2}|id|num)\\.\\p{Ll}|['"]))[^()\\n]{1,90}\\))`, "uy");
  function equationAt(s, i) {
    let tex2 = "", depth = 0, seen = false, best = null, called = false;
    for (; ; ) {
      while (s[i] === "(") {
        tex2 += "(";
        depth++;
        i = skip(s, i + 1);
      }
      const a = at(ATTRIBUTE, s, i), m = a || at(/\d+(?:\.\d+)?(?![\p{L}\p{N}])/uy, s, i) || (seen ? at(CALL4, s, i) || at(new RegExp("\\p{Ll}{2,}(?![\\p{L}\\p{N}(_'’-])", "uy"), s, i) : null);
      if (!m) break;
      called = called || m[0].endsWith(")");
      const of = a && (/^[A-Z]/.test(a[1]) ? primes(a[1]) : `\\text{${a[1]}}`);
      tex2 += a ? `${of}.\\text{${a[2].replace(/_/g, "\\_")}}` : /^\d/.test(m[0]) ? m[0] : `\\text{${m[0]}}`;
      seen = seen || !!a;
      i += m[0].length;
      for (let j = skip(s, i); depth && s[j] === ")"; j = skip(s, i)) {
        tex2 += ")";
        depth--;
        i = j + 1;
      }
      if (seen && !depth) best = { tex: tex2, end: i, code: called };
      const op = at(EQUALS, s, i);
      if (!op) break;
      tex2 += op[1] === "||" ? " \\text{||} " : ` ${op[1].replace("−", "-")} `;
      i += op[0].length;
    }
    return best;
  }
  function markAttributes(line, hide, code) {
    if (!new RegExp("[A-Zdbme]\\d{0,2}['’′]*\\.\\p{Ll}|\\w\\(\\s*\\)", "u").test(line)) return line;
    let out = "";
    for (let i = 0; i < line.length; ) {
      const free = !/[\p{L}\p{N}_.\\/@-]/u.test(line[i - 1] || " "), x = free && /[A-Zin(\d]/.test(line[i]) ? equationAt(line, i) : null, call = free && !x && at(CALL4, line, i);
      if (x) {
        out += x.code ? code(line.slice(i, x.end)) : hide(`$${x.tex}$`);
        i = x.end;
      } else if (call) {
        out += code(call[0]);
        i += call[0].length;
      } else out += line[i++];
    }
    return out;
  }
  var ACTION = /\{((?:[^{}\n|`$\uE0F4\uE0F3]|\|\|){2,120})\}/g;
  var isAction = (s) => new RegExp(`:=|\\p{L}{2}\\s*\\([^()]*['"]|=[^=]*;\\s*$|\\p{L}\\w*\\s*\\([^()]*\\)\\s*;\\s*$`, "u").test(s) || new RegExp("[A-Z]\\d{0,2}['’′]*\\.\\p{Ll}{2,}\\s*=", "u").test(s) && !s.includes(",");
  var markActions = (line, code) => line.replace(ACTION, (all, inside2) => isAction(inside2) ? code(all) : all);
  var IN_SET = new RegExp("⇒(?:\\s?[*∗+](?=\\s))?|\\^\\{[^{}]{1,12}\\}|_\\{[^{}]{1,8}\\}|\\^\\(([^()]{1,12})\\)|>=|<=|!=|[≥≤≠∈∉∀∃{}]|\\*(?![\\p{L}\\p{N}(])|[⁰¹²³⁴-⁹⁺⁻ⁿⁱᵏᵐ]+|\\p{LC}[\\p{LC}’'-]*\\p{LC}", "gu");
  var AS_TEX2 = {
    ">=": "\\geq ",
    "≥": "\\geq ",
    "<=": "\\leq ",
    "≤": "\\leq ",
    "!=": "\\neq ",
    "≠": "\\neq ",
    "∈": "\\in ",
    "∉": "\\notin ",
    "∀": "\\forall ",
    "∃": "\\exists ",
    "{": "\\{",
    "}": "\\}"
  };
  var LETTER_RUN = /^(?:[a-d]{2,}|[u-z]{2,4}|[u-z][a-d][u-z]|[A-Z]{2}|[a-z]{1,3}[A-Z][a-z]{0,3})$/;
  function setText(part) {
    return part.trim().replace(IN_SET, (x, power, at2, whole2) => {
      if (AS_TEX2[x]) return AS_TEX2[x];
      if (x[0] === "⇒") return x.length < 2 ? "\\Rightarrow " : `\\Rightarrow^{${x.endsWith("+") ? "+" : "*"}} `;
      if (power) return `^{${power}}`;
      if (/^[\^_]/.test(x)) return x;
      if (x === "*") return /[\p{L}\p{N})}]/u.test(whole2[at2 - 1] || "") ? "^{*}" : "*";
      if (/^[⁰¹²³⁴-⁹⁺⁻ⁿⁱᵏᵐ]/.test(x)) return `^{${x.normalize("NFKD").replace(/\u2212/g, "-")}}`;
      return LETTER_RUN.test(x) ? x : `\\text{ ${x} }`;
    }).replace(/ \} *\\text\{ /g, " ");
  }
  function builtSetAt(s, i) {
    if (s[i] !== "{") return null;
    let depth = 0, round = 0, bar = -1, end = -1;
    for (let k = i; k < s.length && k < i + 260; k++) {
      const c = s[k];
      if (/[\n`$\uE0F4\uE0F3&%#~]/.test(c) || c === "\\" && s[k + 1] !== "|") return null;
      if (c === "{") depth++;
      else if (c === "}") {
        if (!--depth) {
          end = k;
          break;
        }
      } else if (c === "(") round++;
      else if (c === ")") round--;
      else if ((c === "|" || c === "∣") && depth === 1 && round <= 0 && bar < 0) {
        if (s[k + 1] === "|") return null;
        bar = k;
      }
    }
    if (end < 0 || bar < 0) return null;
    const left = s.slice(i + 1, bar).replace(/\\$/, ""), right = s.slice(bar + 1, end);
    if (!left.trim() || new RegExp("\\p{LC}{4}", "u").test(left)) return null;
    if (!/[=<>≤≥≠∈∉⊂⊆⇒]/.test(right) && !(right.match(new RegExp("\\p{L}{3,}", "gu")) || []).some((w) => !LETTER_RUN.test(w))) return null;
    return { tex: `\\{${setText(left)} \\mid ${setText(right)}\\}`, end: end + 1, strong: true, set: true };
  }
  var TEX_GAP = /(?:\s|~|\{\}|\\(?:left|right|displaystyle|[bB]igg?[lr]?)(?![A-Za-z])|\\[,;:!> ])+/y;
  var TEX_NAME = /\\(varepsilon|epsilon|lambda|Lambda|emptyset|varnothing|Sigma|alpha|beta|gamma|omega)(?![A-Za-z])/y;
  var TEX_WORD = /\\(?:text(?:it|bf|rm|tt|sf)?|math(?:rm|it|bf|tt|sf)|operatorname)\s*\{\s*([^{}]*?)\s*\}/y;
  var INDEX = /\s*_\s*(?:\{([^{}]{1,8})\}|([A-Za-z0-9]))|([₀-₉]+)/y;
  var CLASS = /\[\^?(?:\\.|[^\][\\\n`$\uE0F4])(?:\\.|[^\][\\\n`$\uE0F4]){0,40}\]/y;
  var RANGED = /[a-z]\s*-\s*[a-z]|[A-Z]\s*-\s*[A-Z]|\d\s*-\s*\d|\\[tnrfsdw]/;
  var POST = /\^\s*(?:\{\s*(\*|\+|\\ast|\\star)\s*\}|(\*|\+|\\(?:ast|star)(?![A-Za-z])))|([*∗⋆])(?!\*)|(⁺)|(\?)|(\+)(?!\+)/y;
  var PIPE = /(?:^|\|)\s*(?:ls|cat|wc|grep|sort|uniq|head|tail|cut|awk|sed|more|less|tee|tr|xargs|find|ps|echo)(?![\p{L}\p{N}_])/u;
  function regexOf(text, tex2 = false) {
    const s = String(text).trim(), list3 = [];
    if (!tex2 && s.includes("|") && PIPE.test(s)) return null;
    let i = 0, depth = 0, real = false, big = false, last = "", m;
    const after = () => /^(?:close|set|post|power|code|sym)$/.test(last);
    const put = (k, v, end) => {
      list3.push({ k, v });
      last = k;
      i = end;
    };
    while (i < s.length) {
      const c = s[i];
      if (m = at(tex2 ? TEX_GAP : /\s+/y, s, i)) {
        i += m[0].length;
        continue;
      }
      if (m = at(tex2 ? /\\(?:mid|vert)(?![A-Za-z])|\\?\|(?!\|)/y : /\\?\|(?!\|)/y, s, i)) {
        if (!after()) return null;
        real = true;
        put("or", "|", i + m[0].length);
      } else if (c === "(") {
        depth++;
        put("open", c, i + 1);
      } else if (c === ")") {
        if (!after() || --depth < 0) return null;
        put("close", c, i + 1);
      } else if (m = at(CLASS, s, i)) {
        if (tex2 && /\\(?:times|cdot|div|pm|cup|cap|in|to|leq?|geq?|neq?|frac|sqrt|wedge|vee|land|lor)(?![A-Za-z])/.test(m[0])) return null;
        if (RANGED.test(m[0])) real = true;
        put("set", tex2 ? m[0].replace(/\\([_$%&#])/g, "$1").replace(/\s+/g, "") : m[0], i + m[0].length);
      } else if (/[-−+*/=<>.]/.test(c) && (/[-−]/.test(c) || !after()) && /^\s*(?:$|[|)?]|\\(?:mid|vert|right)(?![A-Za-z]))/.test(s.slice(i + 1))) {
        put("code", c === "−" ? "-" : c, i + 1);
      } else if (m = at(POST, s, i)) {
        const end = i + m[0].length, next2 = s[skip(s, end)] || "";
        if (m[6] && next2 && !/[)|*?\]]/.test(next2) && !(tex2 && /^\\(?:mid|vert|right)/.test(s.slice(skip(s, end))))) {
          if (!after()) return null;
          put("plus", "+", end);
          continue;
        }
        if (!after()) return null;
        real = true;
        put("post", m[5] || m[6] || (m[4] || (m[1] || m[2]) === "+" ? "^+" : "*"), end);
      } else if (m = at(/\^\s*(\{[^{}]{1,12}\}|[A-Za-z0-9])|([ⁿᵐᵏ²³])/y, s, i)) {
        if (!after()) return null;
        put("power", m[2] ? `^{${m[2].normalize("NFKD")}}` : `^${m[1]}`, i + m[0].length);
      } else if (m = at(tex2 ? /\\(?:c|l)?dots(?![A-Za-z])|…|\.{3}/y : /…|\.{3}/y, s, i)) put("sym", "\\dots", i + m[0].length);
      else if (m = at(tex2 ? /\\(?:backslash\s*|textbackslash\s*)?([.*+?])/y : /\\[^\s\p{L}\p{N}]|\\[tnrfsdw](?![A-Za-z])/uy, s, i)) put("code", tex2 ? `\\${m[1]}` : m[0], i + m[0].length);
      else if (m = at(tex2 ? /\\cdot(?![A-Za-z])|[.·]/y : /[.·•]/y, s, i)) {
        const next2 = s[skip(s, i + m[0].length)] || "";
        if (/[*+?]/.test(next2)) put("code", ".", i + m[0].length);
        else if (!after() || !next2) return null;
        else put("dot", ".", i + m[0].length);
      } else if (m = at(tex2 ? /\\(cup|cap)(?![A-Za-z])|[∪∩]/y : /[∪∩]/y, s, i)) {
        if (!after()) return null;
        put("join", m[1] === "cap" || c === "∩" ? "\\cap" : "\\cup", i + m[0].length);
      } else if (!tex2 && (m = at(/'(?:\\.|[^'\\\n]){1,12}'|"(?:\\.|[^"\\\n]){1,24}"|\{[A-Za-z_]\w*\}|\{\d+(?:,\d*)?\}/y, s, i))) put("code", m[0], i + m[0].length);
      else {
        let v = null, end = i;
        if (tex2 && (m = at(TEX_WORD, s, i))) {
          if (/^(?:[a-d]{2,}|[01]+)$/.test(m[1])) v = m[1].split("").join(" ");
          else if (/^[\p{L}][\p{L}\p{N}_-]*$/u.test(m[1])) v = m[0];
          else if (/^[^\s\p{L}\p{N}\\]{1,2}$/u.test(m[1])) {
            put("code", m[1], i + m[0].length);
            continue;
          }
        } else if (tex2 && (m = at(TEX_NAME, s, i))) v = m[0];
        else if (LETTERS2[c]) {
          m = [c];
          v = `\\${LETTERS2[c]}`;
        } else if (m = at(/[A-Za-zÀ-ÿ]+/y, s, i)) {
          const run = tex2 && !(m[0].length > 3 && /[aeiouy]/.test(m[0])) && !/^(?:id|num)$/.test(m[0]) ? [m[0], "letters"] : lettersOf(m[0]);
          if (!run || !tex2 && last === "dot" && m[0].length > 1 && run[1] !== "letters") return null;
          v = run[1] === "letters" ? run[0].split("").join(" ") : run[0];
          const digits = at(/\d{1,2}(?!\d)/y, s, i + m[0].length);
          if (digits && !tex2) {
            v += digits[0];
            m = [m[0] + digits[0]];
          }
        } else if (m = at(/[01]+(?!\d)/y, s, i)) v = m[0].split("").join(" ");
        else if (m = at(tex2 ? /\d(?!\d)/y : /\d+/y, s, i)) {
          v = m[0];
          big = true;
        }
        if (v === null) return null;
        end = i + m[0].length;
        const index = at(INDEX, s, end);
        if (index) {
          v += `_{${(index[1] || index[2] || index[3].normalize("NFKD")).trim()}}`;
          end += index[0].length;
        }
        if (m = at(/['’′]{1,2}/y, s, end)) {
          v += "'".repeat(m[0].length);
          end += m[0].length;
        }
        put("sym", v, end);
      }
    }
    if (depth || !real || !after()) return null;
    if (tex2 && big && !list3.some((t) => t.k === "or")) return null;
    return list3;
  }
  var CLASS_NAME = /^(?:lettres?|chiffres?|letters?|digits?|alpha|alphanum|id|num|signe|sign|exp|exposant|fraction|opt\w*)\s/i;
  function regexEnds(line, i, row) {
    const ends = [];
    let depth = 0;
    for (let k = i; k <= line.length && k < i + 120; k++) {
      const c = line[k];
      if (c === void 0 || c === ASIDE2 || c === MARK || c === "`") {
        if (!depth) ends.push(k);
        break;
      }
      if (c === "\\") {
        k++;
        continue;
      }
      if (row && c === "|" && !depth) {
        ends.push(k);
        break;
      }
      if (c === "(" || c === "[") depth++;
      else if (c === ")" || c === "]") {
        if (--depth < 0) {
          ends.push(k);
          break;
        }
      } else if (!depth && /\s/.test(c)) {
        ends.push(k);
        if (!/^\s*(?:\|(?!\|)|[([])/.test(line.slice(k, k + 8)) && !/\|\s*$/.test(line.slice(i, k))) break;
      } else if (!depth && /[,;:!]/.test(c)) {
        ends.push(k);
        break;
      }
    }
    return ends.reverse().slice(0, 6);
  }
  function sureRegex(text) {
    if (text.length < 2 || !/[|*+∗⁺]|\[[^\]]*[-–\\]/.test(text) || new RegExp("\\s[*∗]\\s|\\p{L}['’]\\p{L}{2}", "u").test(text)) return false;
    if ((text.match(new RegExp("\\p{L}{2,}(?=\\s+\\p{L}{2,})", "gu")) || []).some((w) => !CLASS_NAME.test(`${w} `))) return false;
    const bare4 = text.replace(/\[[^\]]*\]|\{[^}]*\}/g, "").replace(/[A-Za-z]\d/g, "x");
    if (!text.includes("|") && (/[2-9]/.test(bare4) || /[01]/.test(bare4) && /[A-Za-z]/.test(bare4))) return false;
    const list3 = regexOf(text);
    if (!list3) return false;
    if (list3.some((t) => t.k === "set" && RANGED.test(t.v) || t.k === "post" && t.v !== "?")) return true;
    return list3.some((t) => t.k === "or") && !/[A-ZÀ-Þ][a-zà-ÿ]{2}/.test(text);
  }
  function phrasesOf(line) {
    const found = /* @__PURE__ */ new Map();
    for (const m of line.matchAll(PHRASE2)) {
      if (/\s/.test(m[3]) && new RegExp("\\p{L}{3}", "u").test(m[3])) found.set(m.index + m[1].length + m[2].length, m.index + m[0].length);
    }
    return found;
  }
  function markRegexes(line, code) {
    if (!/[|*+∗⁺]|\[[^\]\n]*[-–\\]/.test(line)) return line;
    const row = /^\s*\|/.test(line), phrases = phrasesOf(line);
    let done = "", from = 0;
    for (let i = 0; i < line.length; i++) {
      if (phrases.has(i)) {
        i = phrases.get(i) - 1;
        continue;
      }
      if (!/[([A-Za-zÀ-ÿ01ε∅Σλ.]/.test(line[i])) continue;
      if (new RegExp("^(?:[cdjlmnst]|[CDJLMN])['’](?:\\*{1,3}|_{1,3})\\p{L}{2}", "u").test(line.slice(i, i + 8))) continue;
      const stars = (/(?:^|[\s([«"“:,;|])(\*{1,3})$/.exec(line.slice(Math.max(0, i - 5), i)) || ["", ""])[1];
      if (!stars && /[\p{L}\p{N}_\\)\]*+?'’|^}]/u.test(line[i - 1] || " ")) continue;
      const left = (/(?:^|[\s(:,;«])((?:[a-z][a-z_]{0,20}|[A-Z])\d?\s*(?:→|->|=)\s*)$/.exec(line.slice(from, i)) || ["", ""])[1];
      const bold = stars ? [] : line.slice(0, i).match(/\*{2,3}/g) || [], closing2 = stars || (bold.length % 2 ? bold[bold.length - 1] : "");
      let text = "";
      for (const end of regexEnds(line, i, row)) {
        text = line.slice(i, end).replace(/[.\s]+$/, "");
        if (closing2 && text.endsWith(closing2)) text = text.slice(0, -closing2.length);
        const spoken = !left && !stars && (ACTING.test(text.split("|")[0]) || new RegExp("^\\s+(?:et|puis|par|car|on|to|we|and|then|because)(?!\\p{L})", "u").test(text.split("|")[1] || ""));
        if (!spoken && sureRegex(text) && !(!left && new RegExp("^(?:\\(\\w{1,3}\\)|\\p{L}{2,})\\s+[([\\p{L}]", "u").test(text) && !CLASS_NAME.test(text))) break;
        text = "";
      }
      if (!text) continue;
      if (!stars && text.endsWith(")")) text += (/^\s*=\s*\{[^{}|\n]*\}/.exec(line.slice(i + text.length)) || [""])[0];
      const start = stars ? i : i - left.length;
      done += line.slice(from, start) + code(line.slice(start, i) + text);
      from = i + text.length;
      i = from - 1;
    }
    return done + line.slice(from);
  }
  var CODE3 = /``(?!`)(?:[^`\n]|`(?!`))+``(?!`)|`[^`\n]+`/g;
  function typedGrammar(text, formulas, say) {
    const aside = [];
    const hide = (s2) => ASIDE2 + String.fromCharCode(FIRST2 + aside.push(s2.replace(/\s+(\$+)$/, (_, end) => end)) - 1);
    const code = (s2) => hide(`\`${s2.split(MARK).join("$")}\``);
    const hideCode = (s2) => s2.replace(CODE3, (c) => code(c.slice(1, -1)));
    let s = formulas(String(text).replace(CODE3, hide), (tex2, display) => hide(display ? `$$${tex2}$$` : `$${tex2}$`), MARK);
    s = s.split("\n").map((line) => {
      if (/^\s*\|?[\s|:-]*$/.test(line)) return line;
      if (line.includes("∣") && !/^\s*\|/.test(line) && /→|->|::=/.test(line)) line = line.replace(/ ∣ /g, " | ");
      line = hideCode(markNamed(line));
      line = markChains(markTraces(markTokens(hideCode(markDerivations(line)), code), hide), hide);
      line = markActions(hideCode(markRules(line, /^\s*\|/.test(line))), code);
      line = markRegexes(line, code);
      line = markAttributes(hideCode(markWords(line)), hide, code);
      return nameAlone(markStacks(markSigns(line, say.signs), code), say.signs).replace(/((?:^|[|,:;])\s*)([()[\]*+/])(?=\s*(?:[|,;]|$))/g, (_, pre, c) => pre + say.signs[c]).replace(/(^|[^\w\uE0F4])([A-Z]'*)\s*(?:→|->)\s*/g, (_, pre, left) => `${pre}${left} ${say.to} `).split(MARK).join(say.dollar);
    }).join("\n");
    for (let k = 0; k < 3 && s.includes(ASIDE2); k++) s = s.replace(/\uE0F4([\uE100-\uF8FF])/g, (all, c) => aside[c.charCodeAt(0) - FIRST2] ?? all);
    return s;
  }
  function formulaOf(code) {
    const s = code.trim(), values = equationAt(s, 0);
    if (values && values.end === s.length) return values.code ? null : values.tex;
    if (!/[([{]|[-–—─→]/.test(s)) return null;
    const chain = chainAt(s, 0, s.includes("{") && /^[A-ZΣΓ][\w₀-₉]{0,3}['’]?\s*[=∪∩⊂⊆∖]/.test(s));
    if (chain && chain.end === s.length) return chain.tex;
    const state = new RegExp(`^${STATE}(?=\\s*[-–—─→])`, "u").exec(s), trace = state && traceAt(s, 0, state[0]);
    return trace && trace.end === s.length ? trace.tex : null;
  }

  // src/js/speechmath.js
  var GREEK3 = /* @__PURE__ */ new Set([
    "alpha",
    "beta",
    "gamma",
    "delta",
    "epsilon",
    "zeta",
    "eta",
    "theta",
    "iota",
    "kappa",
    "lambda",
    "mu",
    "nu",
    "xi",
    "omicron",
    "pi",
    "rho",
    "sigma",
    "tau",
    "upsilon",
    "phi",
    "chi",
    "psi",
    "omega"
  ]);
  var GREEK_VARIANTS = { varepsilon: "epsilon", vartheta: "theta", varphi: "phi", varrho: "rho", varsigma: "sigma", varpi: "pi", varkappa: "kappa" };
  var UNICODE_GREEK = {
    "α": "alpha",
    "β": "beta",
    "γ": "gamma",
    "δ": "delta",
    "ε": "epsilon",
    "ϵ": "epsilon",
    "ζ": "zeta",
    "η": "eta",
    "θ": "theta",
    "ϑ": "theta",
    "ι": "iota",
    "κ": "kappa",
    "λ": "lambda",
    "μ": "mu",
    "µ": "mu",
    "ν": "nu",
    "ξ": "xi",
    "ο": "omicron",
    "π": "pi",
    "ρ": "rho",
    "σ": "sigma",
    "ς": "sigma",
    "τ": "tau",
    "υ": "upsilon",
    "φ": "phi",
    "ϕ": "phi",
    "χ": "chi",
    "ψ": "psi",
    "ω": "omega",
    "Γ": "gamma",
    "Δ": "delta",
    "Θ": "theta",
    "Λ": "lambda",
    "Ξ": "xi",
    "Π": "pi",
    "Σ": "sigma",
    "Υ": "upsilon",
    "Φ": "phi",
    "Ψ": "psi",
    "Ω": "omega"
  };
  var SYM_CS = {
    pm: "pm",
    mp: "mp",
    times: "times",
    div: "div",
    cdot: "cdot",
    ast: "times",
    star: "star",
    circ: "circ",
    bullet: "cdot",
    le: "le",
    leq: "le",
    leqslant: "le",
    ge: "ge",
    geq: "ge",
    geqslant: "ge",
    ne: "ne",
    neq: "ne",
    lt: "lt",
    gt: "gt",
    approx: "approx",
    approxeq: "approx",
    simeq: "approx",
    equiv: "equiv",
    sim: "sim",
    cong: "cong",
    propto: "propto",
    ll: "ll",
    gg: "gg",
    doteq: "equals",
    coloneqq: "assign",
    nodeTo: "towards",
    givesBit: "givesBit",
    endSet: "endSet",
    triangleq: "equals",
    to: "to",
    rightarrow: "to",
    longrightarrow: "to",
    leftarrow: "gets",
    gets: "gets",
    longleftarrow: "gets",
    leftrightarrow: "leftrightarrow",
    longleftrightarrow: "leftrightarrow",
    rightleftharpoons: "equilibrium",
    leftrightharpoons: "equilibrium",
    rightleftarrows: "equilibrium",
    hookrightarrow: "hook",
    leadsto: "leadsto",
    rightsquigarrow: "leadsto",
    Rightarrow: "implies",
    implies: "implies",
    Longrightarrow: "implies",
    Leftarrow: "impliedby",
    impliedby: "impliedby",
    Longleftarrow: "impliedby",
    Leftrightarrow: "iff",
    iff: "iff",
    Longleftrightarrow: "iff",
    mapsto: "mapsto",
    longmapsto: "mapsto",
    uparrow: "arrowUp",
    nearrow: "up",
    downarrow: "arrowDown",
    searrow: "down",
    in: "in",
    notin: "notin",
    ni: "ni",
    subset: "subset",
    subseteq: "subseteq",
    subsetneq: "subsetneq",
    varsubsetneq: "subsetneq",
    supset: "supset",
    supseteq: "supseteq",
    supsetneq: "supsetneq",
    varsupsetneq: "supsetneq",
    cup: "cup",
    cap: "cap",
    setminus: "setminus",
    smallsetminus: "setminus",
    emptyset: "emptyset",
    varnothing: "emptyset",
    forall: "forall",
    exists: "exists",
    nexists: "nexists",
    neg: "not",
    lnot: "not",
    land: "wedge",
    wedge: "wedge",
    lor: "vee",
    vee: "vee",
    oplus: "oplus",
    otimes: "otimes",
    infty: "infty",
    partial: "partial",
    nabla: "nabla",
    cdots: "dots",
    ldots: "dots",
    dots: "dots",
    dotsc: "dots",
    dotsb: "dots",
    dotsm: "dots",
    dotsi: "dots",
    vdots: "dots",
    ddots: "dots",
    therefore: "therefore",
    because: "because",
    angle: "angle",
    measuredangle: "angle",
    triangle: "triangle",
    symdiff: "symdiff",
    parallel: "parallel",
    perp: "perp",
    vdash: "vdash",
    backslash: "backslash",
    mid: "mid",
    nmid: "ndivides",
    degree: "degrees",
    prime: "prime",
    hbar: "hbar",
    ell: "ell",
    Re: "re",
    Im: "im",
    top: "transposeMark",
    intercal: "transposeMark",
    nsubseteq: "n.subseteq",
    nsupseteq: "n.supseteq",
    nless: "n.lt",
    ngtr: "n.gt",
    nleq: "n.le",
    ngeq: "n.ge",
    nsim: "n.sim",
    ncong: "n.cong",
    nparallel: "n.parallel",
    nRightarrow: "n.implies",
    nLeftarrow: "n.impliedby",
    nLeftrightarrow: "n.iff",
    dagger: "dagger",
    colon: "colon",
    bmod: "mod",
    mod: "mod",
    prec: "prec",
    succ: "succ",
    preceq: "preceq",
    succeq: "succeq",
    preccurlyeq: "preceq",
    succcurlyeq: "succeq",
    complement: "complement",
    odot: "odot",
    ominus: "ominus",
    uplus: "uplus",
    veebar: "xor",
    barwedge: "nand",
    models: "models",
    vDash: "models",
    bowtie: "bowtie",
    square: "square",
    Box: "square",
    blacksquare: "square",
    checkmark: "check"
  };
  var SYM_CH = {
    "+": "plus",
    "-": "minus",
    "−": "minus",
    "–": "minus",
    "=": "equals",
    "<": "lt",
    ">": "gt",
    "/": "over",
    "*": "times",
    "!": "factorial",
    "%": "percent",
    "°": "degrees",
    ":": "colon",
    "×": "times",
    "÷": "div",
    "·": "cdot",
    "⋅": "cdot",
    "∙": "cdot",
    "±": "pm",
    "∓": "mp",
    "≤": "le",
    "≥": "ge",
    "⩽": "le",
    "⩾": "ge",
    "≠": "ne",
    "≈": "approx",
    "≃": "approx",
    "≡": "equiv",
    "∼": "sim",
    "≅": "cong",
    "∝": "propto",
    "≪": "ll",
    "≫": "gg",
    "→": "to",
    "⟶": "to",
    "⇝": "leadsto",
    "↝": "leadsto",
    "←": "gets",
    "⟵": "gets",
    "↔": "leftrightarrow",
    "⇒": "implies",
    "⟹": "implies",
    "⇌": "equilibrium",
    "⇐": "impliedby",
    "⇔": "iff",
    "⟺": "iff",
    "↦": "mapsto",
    "↑": "arrowUp",
    "↓": "arrowDown",
    "∈": "in",
    "∉": "notin",
    "∋": "ni",
    "⊂": "subset",
    "⊆": "subseteq",
    "⊃": "supset",
    "⊇": "supseteq",
    "∪": "cup",
    "∩": "cap",
    "∖": "setminus",
    "∅": "emptyset",
    "∀": "forall",
    "∃": "exists",
    "∄": "nexists",
    "¬": "not",
    "∧": "wedge",
    "∨": "vee",
    "⊕": "oplus",
    "⊗": "otimes",
    "∞": "infty",
    "∂": "partial",
    "∇": "nabla",
    "…": "dots",
    "⋯": "dots",
    "∴": "therefore",
    "∵": "because",
    "∠": "angle",
    "△": "triangle",
    "∥": "parallel",
    "⊥": "perp",
    "⊢": "vdash",
    "∣": "mid",
    "∤": "ndivides",
    "ℏ": "hbar",
    "ℓ": "ell",
    "∘": "circ",
    "†": "dagger",
    "⊤": "transposeMark",
    // the same signs under other characters, and those seldom written: none may be left out
    "⟷": "leftrightarrow",
    "⟸": "impliedby",
    "⟼": "mapsto",
    "➔": "to",
    "➜": "to",
    "➝": "to",
    "➞": "to",
    "⇄": "equilibrium",
    "⇆": "equilibrium",
    "⇋": "equilibrium",
    "↪": "hook",
    "∕": "over",
    "⁄": "over",
    "—": "minus",
    "‑": "minus",
    "‐": "minus",
    "∗": "times",
    "⁎": "times",
    "⋆": "star",
    "•": "cdot",
    "∊": "in",
    "∍": "ni",
    "∌": "n.ni",
    "⊄": "n.subset",
    "⊅": "n.supset",
    "⊈": "n.subseteq",
    "⊉": "n.supseteq",
    "⊊": "subsetneq",
    "⊋": "supsetneq",
    "≢": "n.equiv",
    "≉": "n.approx",
    "≄": "n.approx",
    "≁": "n.sim",
    "≇": "n.cong",
    "≮": "n.lt",
    "≯": "n.gt",
    "≰": "n.le",
    "≱": "n.ge",
    "≦": "le",
    "≧": "ge",
    "∦": "n.parallel",
    "⇏": "n.implies",
    "⇍": "n.impliedby",
    "⇎": "n.iff",
    "↛": "n.to",
    "≔": "assign",
    "≜": "equals",
    "≝": "equals",
    "≐": "equals",
    "∽": "sim",
    "∶": "colon",
    "⋮": "dots",
    "⋱": "dots",
    "⋰": "dots",
    "‥": "dots",
    "‰": "permille",
    "≺": "prec",
    "≻": "succ",
    "≼": "preceq",
    "≽": "succeq",
    "⊙": "odot",
    "⊖": "ominus",
    "⊎": "uplus",
    "⊻": "xor",
    "⊼": "nand",
    "⊽": "nor",
    "⊨": "models",
    "⋈": "bowtie",
    "□": "square",
    "■": "square",
    "∎": "square",
    "✕": "times",
    "✖": "times",
    "✓": "check",
    "✔": "check",
    "✗": "cross",
    "✘": "cross"
  };
  var PLAIN_SIGNS = new RegExp(`[${Object.keys(SYM_CH).filter((c) => c > "¾" && !/[–—‑‐·⋅∙…⋮⋱⋰‥•□■∎†⊤∗⁎⋆↑↓✓✔✗✘∶]/.test(c)).join("")}°]`, "g");
  var UNKNOWN_SIGN = /[\u2190-\u22FF\u27F0-\u27FF\u2A00-\u2AFF]/;
  var STYLED2 = /[\u2102-\u2131\u{1D400}-\u{1D7FF}]/u;
  var styledLetter = (c) => {
    const plain = STYLED2.test(c) ? c.normalize("NFKC") : c, at2 = c.codePointAt(0);
    if (plain === c || !/^[A-Za-z]$/.test(plain)) return null;
    const script = /[ℬℰℱℋℐℒℳℛ]/.test(c) || at2 >= 119964 && at2 <= 120067, double = /[ℂℍℕℙℚℝℤ]/.test(c) || at2 >= 120120 && at2 <= 120171;
    const letter = { t: "id", v: plain };
    return script || double ? { t: "font", k: script ? "mathcal" : "mathbb", body: [letter] } : letter;
  };
  var BIGOP_CS = {
    sum: "sum",
    prod: "prod",
    coprod: "coprod",
    int: "int",
    iint: "iint",
    iiint: "iiint",
    oint: "oint",
    bigcup: "bigcup",
    bigcap: "bigcap",
    bigoplus: "bigoplus",
    bigotimes: "bigotimes",
    bigvee: "bigvee",
    bigwedge: "bigwedge",
    intop: "int",
    smallint: "int"
  };
  var BIGOP_CH = { "⋁": "bigvee", "⋀": "bigwedge", "∐": "coprod", "∑": "sum", "∏": "prod", "∫": "int", "∬": "iint", "∭": "iiint", "∮": "oint", "⋃": "bigcup", "⋂": "bigcap" };
  var FN_CS = /* @__PURE__ */ new Set([
    "sin",
    "cos",
    "tan",
    "cot",
    "sec",
    "csc",
    "arcsin",
    "arccos",
    "arctan",
    "arccot",
    "sinh",
    "cosh",
    "tanh",
    "coth",
    "log",
    "ln",
    "lg",
    "exp",
    "det",
    "gcd",
    "lcm",
    "max",
    "min",
    "sup",
    "inf",
    "lim",
    "limsup",
    "liminf",
    "arg",
    "deg",
    "dim",
    "ker",
    "Pr",
    "sgn",
    "tr",
    "rank",
    "argmax",
    "argmin"
  ]);
  var FN_ALIASES = { tg: "tan", ctg: "cot", cosec: "csc", arctg: "arctan", sen: "sin", sign: "sgn", trace: "tr", varlimsup: "limsup", varliminf: "liminf" };
  var LIMOPS = /* @__PURE__ */ new Set(["lim", "limsup", "liminf", "max", "min", "sup", "inf", "argmax", "argmin"]);
  var TEXT_CS = /* @__PURE__ */ new Set(["text", "textrm", "textbf", "textit", "textsf", "texttt", "textnormal", "textup", "textsc", "mbox", "hbox", "emph", "intertext", "shortintertext"]);
  var FONT_CS = /* @__PURE__ */ new Set([
    "mathrm",
    "mathit",
    "mathbf",
    "mathsf",
    "mathtt",
    "boldsymbol",
    "bm",
    "mathbb",
    "mathcal",
    "mathfrak",
    "mathscr",
    "mathnormal",
    "symbf",
    "symit",
    "symrm",
    "pmb",
    "Bbb",
    "bold",
    "mathbfit",
    "mathds"
  ]);
  var ACCENT_CS = { hat: "hat", widehat: "widehat", bar: "bar", overline: "bar", vec: "vec", overrightarrow: "vec", dot: "dot", ddot: "ddot", tilde: "tilde", widetilde: "tilde" };
  var TRANSPARENT_CS = /* @__PURE__ */ new Set([
    "boxed",
    "fbox",
    "cancel",
    "bcancel",
    "xcancel",
    "smash",
    "overbrace",
    "underbrace",
    "underline",
    "substack",
    "check",
    "breve",
    "acute",
    "grave",
    "mathring",
    "overleftarrow",
    "overleftrightarrow",
    "underrightarrow",
    "mathop",
    "mathrel",
    "mathbin",
    "mathord",
    "mathopen",
    "mathclose",
    "mathpunct",
    "mathinner",
    "ensuremath",
    "lowercase",
    "uppercase"
  ]);
  var DROP_ARG_CS = /* @__PURE__ */ new Set(["phantom", "hphantom", "vphantom", "label", "tag", "hspace", "vspace", "color", "ref", "eqref", "cite"]);
  var SKIP_CS = /* @__PURE__ */ new Set([
    ",",
    ";",
    ":",
    "!",
    " ",
    ">",
    "enspace",
    "thinspace",
    "medspace",
    "thickspace",
    "negthinspace",
    "negmedspace",
    "negthickspace",
    "displaystyle",
    "textstyle",
    "scriptstyle",
    "scriptscriptstyle",
    "limits",
    "nolimits",
    "nonumber",
    "notag",
    "big",
    "Big",
    "bigg",
    "Bigg",
    "bigl",
    "bigr",
    "bigm",
    "Bigl",
    "Bigr",
    "Bigm",
    "biggl",
    "biggr",
    "biggm",
    "Biggl",
    "Biggr",
    "Biggm",
    "hline",
    "toprule",
    "midrule",
    "bottomrule",
    "centering",
    "noindent",
    "par",
    "allowbreak",
    "strut",
    "mathstrut",
    "relax",
    "protect",
    "rm",
    "bf",
    "it",
    "cal",
    "sf",
    "tt",
    "normalsize",
    "small",
    "large",
    "Large",
    "tiny",
    "hfill",
    "nobreak",
    "break",
    "#",
    "_",
    "-",
    "/",
    "null",
    "unicode"
  ]);
  var PAUSE_CS = /* @__PURE__ */ new Set(["quad", "qquad", "\\", "newline", "cr"]);
  var CS_DELIMS = {
    "{": [["}", "rbrace"], "{", "}"],
    lbrace: [["}", "rbrace"], "{", "}"],
    langle: [["rangle"], "⟨", "⟩"],
    lfloor: [["rfloor"], "⌊", "⌋"],
    lceil: [["rceil"], "⌈", "⌉"],
    llbracket: [["rrbracket"], "⟦", "⟧"],
    lvert: [["rvert"], "|", "|"],
    lVert: [["rVert"], "‖", "‖"]
  };
  var CH_DELIMS = { "⟨": ["⟩", "⟨", "⟩"], "⌊": ["⌋", "⌊", "⌋"], "⌈": ["⌉", "⌈", "⌉"], "⟦": ["⟧", "⟦", "⟧"] };
  var NUMBER_SETS = { "ℝ": "R", "ℕ": "N", "ℤ": "Z", "ℚ": "Q", "ℂ": "C" };
  var SUP_DIGITS = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "ⁿ": "n" };
  var small = (signs, letters) => Object.fromEntries([...signs].map((c, i) => [c, letters[i]]));
  var SMALL_DOWN = small("₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ", "0123456789+-=()aehijklmnoprstuvx");
  var SMALL_UP = small("⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ", "0123456789+-=()niabcdefghjklmoprstuvwxyz");
  var DOWN2 = Object.keys(SMALL_DOWN).join("");
  var UP2 = Object.keys(SMALL_UP).join("");
  var smallScripts = (tex2) => tex2.split(/(\\(?:text[a-z]*|mbox)\s*\{[^{}]*\})/).map((part, k) => k % 2 ? part : part.replace(new RegExp(`[${DOWN2}]+`, "g"), (run) => `_{${[...run].map((c) => SMALL_DOWN[c]).join("")}}`).replace(new RegExp(`[${UP2}]+`, "g"), (run) => `^{${[...run].map((c) => SMALL_UP[c]).join("")}}`)).join("");
  var SMALL_AFTER_NAME = new RegExp(`(^|[^\\p{L}\\p{N}\\\\])([A-Za-zµΑ-Ωα-ω])([${DOWN2}${UP2}]+)(?![\\p{L}\\p{N}])`, "gu");
  var VULGAR = { "½": "1/2", "⅓": "1/3", "⅔": "2/3", "¼": "1/4", "¾": "3/4" };
  var NEGATED = { equals: "ne", in: "notin", exists: "nexists", mid: "ndivides", divides: "ndivides" };
  for (const k of [
    "subset",
    "subseteq",
    "supset",
    "supseteq",
    "subsetneq",
    "supsetneq",
    "prec",
    "succ",
    "models",
    "ni",
    "lt",
    "gt",
    "le",
    "ge",
    "approx",
    "equiv",
    "sim",
    "cong",
    "propto",
    "to",
    "implies",
    "impliedby",
    "iff",
    "parallel",
    "perp"
  ]) NEGATED[k] = "n." + k;
  var LAW_NAMES = [
    [/^Bern?(?:oulli)?$/i, "Bern"],
    [/^(?:Bin(?:om(?:iale?|ial)?)?)$/i, "B"],
    [/^Pois(?:s(?:on)?)?$/i, "P"],
    [/^G[eé]om?(?:[eé]tri(?:que|c))?$/i, "G"],
    [/^Exp(?:onentiel(?:le)?|onential)?$/i, "E"],
    [/^Unif(?:orme?)?$/i, "U"],
    [/^Hyp(?:er)?(?:g[eé]o(?:m[eé]trique|metric)?)?$/i, "H"],
    [/^Norm(?:ale?)?$/i, "N"],
    [/^Pascal$/i, "Pascal"]
  ];
  var NOUN_SYMS = /* @__PURE__ */ new Set(["infty", "emptyset", "dots", "degrees", "percent", "factorial", "prime", "hbar", "ell", "star", "dagger"]);
  var ADDITIVE = /* @__PURE__ */ new Set(["plus", "minus", "pm", "mp"]);
  var RELATIONS2 = /* @__PURE__ */ new Set([
    "equals",
    "lt",
    "gt",
    "le",
    "ge",
    "ne",
    "approx",
    "equiv",
    "sim",
    "cong",
    "propto",
    "ll",
    "gg",
    "to",
    "gets",
    "leftrightarrow",
    "implies",
    "impliedby",
    "iff",
    "mapsto",
    "vdash",
    "assign",
    "towards",
    "givesBit",
    "in",
    "notin",
    "ni",
    "subset",
    "subseteq",
    "supset",
    "supseteq",
    "subsetneq",
    "supsetneq",
    "prec",
    "succ",
    "preceq",
    "succeq",
    "models",
    "bowtie"
  ]);
  for (const k of [...RELATIONS2]) if (NEGATED[k]) RELATIONS2.add(NEGATED[k]);
  var QUANTIFIERS = /* @__PURE__ */ new Set(["forall", "exists", "nexists", "existsOne"]);
  var TYPED_SIGNS = /[×÷±∓≤≥⩽⩾≠≈≃≡→⟶←↔⇒⟹⇐⇔⟺∈∉⊂⊆∪∩∖∅∀∃√∞·²³ⁿ₀-₉½¼¾ℝℕℤℚℂ\u0391-\u03A9\u03B1-\u03C9]|[<>!:]=|=>|->|[\p{L}\p{N})\]]\s*[+=<>]\s*[\p{L}\p{N}(]|\d\s+-\s+\d/u;
  var COEFFICIENT = "(?:\\d+(?:[.,]\\d+)?)?";
  var ALONE2 = "(?![\\p{L}\\p{N}_])";
  var TYPED_OPERAND = `(?:(?:\\d+(?:[.,]\\d+)?[ \\u00a0]?)?[A-Za-z][${DOWN2}]+['’′]{0,3}[${UP2}]*?${ALONE2}|${COEFFICIENT}(?!m[²³])[A-Za-z][${UP2}]+${ALONE2}|${COEFFICIENT}[A-Za-z]['’′]??${ALONE2}|\\d+(?:[.,]\\d+)?${ALONE2})`;
  var TYPED_SUM = new RegExp(`(^|[^\\p{L}\\p{N}_$\\\\.,/${DOWN2}${UP2}])([-−]?${TYPED_OPERAND}(?:(?:[ \\u00a0]*(?:(?:<(?!/?[a-z]{1,6}>)|>)=?|[+*×·/=≤≥⩽⩾≠−])[ \\u00a0]*[-−]?|[ \\u00a0]+[-–][ \\u00a0]+)${TYPED_OPERAND})+)(?![\\p{L}\\p{N}_]|['’]\\p{L}|[ \\u00a0]*[({])`, "gu");
  var PRIMED_OPERAND = `(?:(?:\\d+(?:[.,]\\d+)?[ \\u00a0]?)?[A-Za-z](?:(?:[${DOWN2}]+|\\d{1,2})['’′]{1,3}|['’′]{1,3}[${DOWN2}]*)[${UP2}]*${ALONE2}|${COEFFICIENT}(?!m[²³])[A-Za-z](?:[${DOWN2}]+|\\d{1,2})?[${UP2}]*?${ALONE2}|\\d+(?:[.,]\\d+)?${ALONE2})`;
  var PRIMED_SUM = new RegExp(TYPED_SUM.source.split(TYPED_OPERAND).join(PRIMED_OPERAND).replace("['’]\\p{L}", "['’′]"), "gu");
  var PRIME_MARK = new RegExp("(?:^|[^\\p{L}\\p{N}_])(?:\\d+(?:[.,]\\d+)?)?[A-Za-z][\\d₀-₉]{0,2}['’′]{1,3}(?!\\p{L})", "u");
  var OPENS_QUOTE = /(?:^|[\s([{,;:=+])['‘](?=[^\s'’])/g;
  function inQuote(before) {
    let open = 0;
    for (const m of `${before}x`.matchAll(OPENS_QUOTE)) open = m.index + m[0].length;
    return !!open && !/[^\s([{,;:=+]['’](?![\p{L}\p{N}])/u.test(before.slice(open));
  }
  var nearBefore = (whole2, end) => whole2.slice(Math.max(0, end - 120), end).split("\n").pop();
  function unquoted(sum, before) {
    if (!/['’]/.test(sum) || !inQuote(before)) return [sum, ""];
    return /^[^'’]*['’]$/.test(sum) ? [sum.slice(0, -1), sum.slice(-1)] : null;
  }
  var STYLED_WORD = new RegExp('^(?:\\*{2,3}\\p{L}|\\*\\p{L}[^*\\n]*\\*|_{1,3}\\p{L}|~~\\p{L}|["«“][ \\u00a0]?\\p{L}|<\\p{L}|[`\\uE000-\\uF8FF])', "u");
  var elided = (written, next2, formula2) => /(?:^|[^\p{L}\p{N}])[cdjlmnst]['’]$/iu.test(written) && (next2 ? STYLED_WORD.test(next2) : formula2 && !/[ST]['’]$/.test(written));
  var sumTex = (sum) => smallScripts(sum).replace(/[–−]/g, "-").replace(/\*/g, "\\times ").replace(/\uE0F5/g, "^*").replace(/[’′]/g, "'");
  var SMALL_SIGN = new RegExp(`[${DOWN2}${UP2}]`);
  var WRITTEN_MATHS = /(\\\$|\$\$[\s\S]*?\$\$|\$(?:\\[\s\S]|[^$\\])*\$)/;
  var TYPED_STAR = new RegExp(`(^|[\\s(=,;:*])([A-Za-z][${DOWN2}]*)\\*(?=[ \\u00a0]*[=≤≥]|[\\s).,;:]|$)`, "gm");
  var TYPED_STARRED = new RegExp(`([A-Za-z][${DOWN2}]*)\\uE0F5(?![^$\\n]*\\^\\*\\$)`, "g");
  function typedSums(text, vertices) {
    if (PRIME_MARK.test(text)) {
      text = text.split(WRITTEN_MATHS).map((part, k, parts2) => k % 2 ? part : part.replace(PRIMED_SUM, (all, pre, typed, at2, whole2) => {
        if (elided(typed, whole2.slice(at2 + all.length, at2 + all.length + 80), k + 1 < parts2.length)) return all;
        const [sum, end] = unquoted(typed, nearBefore(whole2, at2 + pre.length)) || ["", ""];
        if (!PRIME_MARK.test(sum)) return all;
        if (/[-–−]/.test(sum) && !(/[=≤≥⩽⩾<>≠]/.test(sum) && (!vertices || /[a-zZ]/.test(sum)))) return all;
        return `${pre}$${sumTex(sum.replace(/([A-Za-z])(\d{1,2})(?!\d)/g, "$1_{$2}"))}$${end}`;
      })).join("");
    }
    if (/[\p{L}₀-₉]\*(?!\*)/u.test(text)) {
      text = text.split("\n").map((line) => {
        let taken = 0;
        return line.split(WRITTEN_MATHS).map((part, k) => k % 2 ? part : part.replace(TYPED_STAR, (all, pre, name, at2, whole2) => {
          const before = whole2.slice(0, at2 + pre.length).replace(/^[ \t]*\*[ \t]/, "");
          if (((before.match(/\*/g) || []).length - taken) % 2) return all;
          taken++;
          return `${pre}${name}`;
        })).join("");
      }).join("\n");
    }
    if (!SMALL_SIGN.test(text) && !text.includes("") && !/[a-z][ \u00a0]+[-–−][ \u00a0]+[\da-z]|\d[ \u00a0]+[-–−][ \u00a0]+\d*[a-z]/.test(text)) return text;
    return text.split(WRITTEN_MATHS).map((part, k, parts2) => k % 2 ? part : part.replace(TYPED_SUM, (all, pre, typed, at2, whole2) => {
      if (elided(typed, whole2.slice(at2 + all.length, at2 + all.length + 80), k + 1 < parts2.length)) return all;
      const [sum, end] = unquoted(typed, nearBefore(whole2, at2 + pre.length)) || ["", ""];
      const minus = /[a-z\d][ \u00a0]+[-–−][ \u00a0]+(?:\d|[a-z])/.test(sum) && /[=≤≥⩽⩾<>≠]/.test(sum) && /[a-z]/.test(sum);
      return SMALL_SIGN.test(sum) || sum.includes("") || minus ? `${pre}$${sumTex(sum)}$${end}` : all;
    }).replace(TYPED_STARRED, (_, name) => `$${smallScripts(name)}^*$`)).join("");
  }
  var PRIMED2 = new RegExp(`(^|[^\\p{L}\\p{N}_$\\\\'’′‘"“«])(\\p{L}(?:[₀-₉]{1,2}|\\d{1,2})?)(['’′]{1,3})([₀-₉ᵢⱼₖₙₘ]{0,3})(?![\\p{L}\\p{N}_'’′])`, "gu");
  function typedPrimes(text) {
    if (!new RegExp("\\p{L}[\\d₀-₉]{0,2}['’′]", "u").test(text)) return text;
    return text.split(WRITTEN_MATHS).map((part, k, parts2) => k % 2 ? part : part.replace(PRIMED2, (all, pre, name, marks, low, at2, whole2) => {
      if (elided(name + marks + low, whole2.slice(at2 + all.length, at2 + all.length + 80), k + 1 < parts2.length)) return all;
      if (low && name.length > 1 || inQuote(nearBefore(whole2, at2 + pre.length))) return all;
      const next2 = whole2.slice(at2 + all.length, at2 + all.length + 12);
      if (!low && /^[cdjlmnst]$/.test(name) && new RegExp("^[ \\u00a0]+(?!(?:et|ou|puis|sont|vaut|and|or|then|is|are)(?!\\p{L}))\\p{L}{2}", "u").test(next2)) return all;
      return `${pre}$${smallScripts(name).replace(new RegExp("^(\\p{L})(\\d+)$", "u"), "$1_{$2}")}${"'".repeat(marks.length)}${smallScripts(low)}$`;
    })).join("");
  }
  var MATHS_OR_CODE = /(`+[^`\n]*`+|\\\$|\$\$[\s\S]*?\$\$|\$(?:\\[\s\S]|[^$\\])*\$)/;
  var TYPED_BARS = new RegExp(`(^|[\\s(=+\\-−*/≤≥<>,;:[{])\\|((?=[^\\s|])[^|\\n]{0,40}[^\\s|])\\|(?![\\p{L}\\p{N}(|])`, "gu");
  function typedBars(text, letters) {
    if (/[A-ZΩ)] \\ [A-ZΩ({]/.test(text)) text = text.split(MATHS_OR_CODE).map((part, k) => k % 2 ? part : part.replace(/((?:^|[\s(=∪∩])[A-ZΩ]|\)) \\ (?=[A-ZΩ({])/g, "$1 ∖ ")).join("");
    if (!/\|[^\s|][^|\n]*\|/.test(text)) return text;
    return text.split("\n").map((line) => {
      if (/^\s*\|.*\|\s*$/.test(line) && (/^\s*\|\s/.test(line) || line.match(/\|/g).length % 2) || letters && /→|->|::=/.test(line)) return line;
      return line.split(MATHS_OR_CODE).map((part, k) => k % 2 ? part : part.replace(TYPED_BARS, (all, pre, inside2) => new RegExp('\\p{LC}{4}|["`$\\\\;:?!%&#~]', "u").test(inside2) || !/[\p{L}\d]/u.test(inside2) ? all : `${pre}$|${inside2}|$`)).join("");
    }).join("\n");
  }
  var VERTEX = String.raw`(?:[A-Za-z](?:_?\d{1,2}|[₀-₉]{1,2})?['’]?|\d{1,3})`;
  var LISTED_ONE = String.raw`(?:${VERTEX}|[A-Zs][A-Z]|[A-Z]t|\(\s*${VERTEX}\s*,\s*${VERTEX}\s*\))`;
  var LISTED3 = new RegExp(String.raw`\{\s*(${LISTED_ONE}(?:\s*,\s*${LISTED_ONE})*)\s*\}(?![\p{L}\p{N}_({[^])`, "uy");
  function listedSet(s, i) {
    LISTED3.lastIndex = i;
    const m = /[_^}\]]/.test(s[i - 1] || " ") ? null : LISTED3.exec(s);
    return m && { tex: `\\{${m[1]}\\}`, end: LISTED3.lastIndex };
  }
  function typedSets(text, lists) {
    if (!(lists ? /\{[^\n]*\}/ : /\{[^\n]*[|∣][^\n]*\}/).test(text)) return text;
    return text.split(WRITTEN_MATHS).map((part, k) => {
      if (k % 2) return part;
      let done = "", from = 0;
      for (let i = part.indexOf("{"); i >= 0; i = part.indexOf("{", i + 1)) {
        const set = /[\\$\p{L}\p{N}]/u.test(part[i - 1] || " ") ? null : builtSetAt(part, i) || lists && listedSet(part, i);
        if (!set) continue;
        const name = (/(?:^|[\s(,;:])([A-ZΣΓ][\w₀-₉]{0,2}(?:\([A-Za-z]\))?\s*=\s*)$/.exec(part.slice(from, i)) || ["", ""])[1];
        done += `${part.slice(from, i - name.length)}$${name}${set.tex}$`;
        from = set.end;
        i = from - 1;
      }
      return done + part.slice(from);
    }).join("");
  }
  var CODE_MATHS = new RegExp(`[∪∩∈∉∋⊂⊆⊄⊃⊇∅∀∃∄≈≃≡≅∞∑∏∫√∖⇒⟹⇐⇔⟺≤≥≠×÷−∧∨¬ₐ-ₜᵢⱼℕℤℝℚℂ${UP2}${DOWN2}]`);
  var CODE_SIGNS = /["`;#@&%$\\~?!]|->|:=|==|\w\[|[A-Za-z]\.[A-Za-z]/;
  var CODE_FUNCTIONS = /^(?:max|min|log|ln|exp|sin|cos|tan|card|mod|pgcd|ppcm|gcd|lcm|sup|inf|lim|det|dim)$/i;
  var CODE_POWERS = /^(?=.*\^)(?:[a-d01](?:\^(?:[a-z\d]|\{[^{}]{1,8}\}|\([^()]{1,8}\)))?\s*){2,8}$/;
  function mathsOfCode(code, letters) {
    const s = code.trim(), [, name = "", braces = ""] = /^((?:[A-ZΣΓ][\w₀-₉]{0,3}['’]?\s*=\s*)?)(\{.*\})$/.exec(s) || [];
    const set = braces && builtSetAt(braces, 0);
    if (set && set.end === braces.length) return name + set.tex;
    if (CODE_SIGNS.test(s) || !(CODE_MATHS.test(s) || letters && CODE_POWERS.test(s))) return null;
    if ((s.match(new RegExp("\\p{LC}{2,}", "gu")) || []).some((w) => !CODE_FUNCTIONS.test(w))) return null;
    return s.replace(/[{}]/g, "\\$&").replace(/\^\\\{(.*?)\\\}|\^\(([^()]*)\)/g, (_, a, b) => `^{${a || b}}`).replace(/[⁰¹²³⁴-⁹⁺⁻ⁿⁱᵏᵐ]+/g, (x) => `^{${x.normalize("NFKD").replace(/\u2212/g, "-")}}`).replace(/\*(?=\s*(?:[=≤≥≠),]|$))/g, "^{*}").replace(new RegExp("\\p{LC}{2,}", "gu"), (w) => `\\text{${w}}`);
  }
  var LINK_TEXT = /^(?:si|sinon|et|ou|où|pour|avec|sans|sur|dans|donc|car|alors|puis|quand|lorsque|comme|par|est|sont|soit|soient|entre|sauf|tout|tous|toute|toutes|chaque|if|else|otherwise|and|or|where|for|with|without|on|in|so|since|then|when|as|by|is|are|let|between|except|all|each|every|le|la|les|un|une|des|du|de|au|aux|the|an|of|at|to|from|arcs?|arêtes?|couples?|paires?|points?|sommets?|coins?|cases?|cellules?|edges?|pairs?|vertex|vertices|corners?|cells?)$/i;
  var INTERVAL_NEIGHBOURS = /* @__PURE__ */ new Set(["in", "notin", "cup", "cap", "subset", "subseteq", "subsetneq", "n.subset", "n.subseteq", "setminus"]);
  var FUNC_LETTERS = /* @__PURE__ */ new Set(["f", "g", "h", "F", "G", "H", "P", "E", "\\phi", "\\psi"]);
  var INDEX_WORDS = /* @__PURE__ */ new Set(["max", "min", "tot", "moy", "obs", "sup", "inf", "ref", "init", "abs", "rel"]);
  var ADJ_RELATIONS = /* @__PURE__ */ new Set(["lt", "gt", "le", "ge", "ne"]);
  var STATED = /* @__PURE__ */ new Set([...ADJ_RELATIONS, "approx"]);
  var ELIDED = new RegExp("^(?!(?:onze|oui|ouvrez|entre|et|ou|en|à)(?!\\p{L}))[aeiouàâéèêëîïôùûœ]\\p{Ll}", "u");
  var LENGTH_UNIT = /^(?:da|[khdcmµn])?m$/;
  var DERIVED_LETTERS = /* @__PURE__ */ new Set([...FUNC_LETTERS, "u", "v", "w", "y", "z"]);
  var SAID = {
    fr: { bothWays: "flèche dans les deux sens", chevrons: "entre chevrons", when: "quand", withIt: "avec", over: "au-dessus", under: "en dessous", edge: "arête", allOf: "le tout", leSign: "inférieur ou égal", geSign: "supérieur ou égal", neSign: "différent", endSet: "fin de l'ensemble", openAngle: "chevron ouvrant", closeAngle: "chevron fermant", emptyCall: "parenthèses vides", cardinal: "le cardinal", size: "le nombre d'éléments de", topBottom: "la fraction, en haut {n}, en bas {d}", upTo: "jusqu'à", sequence: "la suite", setOf: "l'ensemble", arrow: "flèche", arrowTo: "flèche vers", arrowTyped: "tiret supérieur", rangeTo: "à", cutOut: "points de suspension entre crochets", paragraph: "Nouveau paragraphe.", newLine: "À la ligne.", allCapsNote: "Lettres en majuscules.", row: "ligne {x}", none: "vide", restNone: "le reste vide", columns: "Tableau de {n} colonnes", table: "Tableau de {n} colonnes et {r}", tableToWrite: "Tableau à écrire : {n} colonnes, les titres et {r}. Titres", rows: ["une ligne", "{n} lignes"], endTable: "Fin du tableau.", toDraw: "Dessin à faire", endDrawing: "Fin du dessin.", cross: "croix", tick: "coche", column: "colonne {x}", dashes: "{n} tirets", empties: "{n} cases vides", charDot: "le caractère point", endMin: "fin du {f}", inBrackets: "entre parenthèses", ofParen: ", entre parenthèses,", leftArrow: "flèche vers la gauche", sameCell: "et aussi", logical: "{x} logique", runOf: "{n} fois le chiffre {x}", barTwice: "double barre sur {x}, fin de la barre,", squareOf: "le carré de {x}", cubeOf: "le cube de {x}", inParens: "{x} entre parenthèses", overUnder: "la fraction, numérateur {n}, dénominateur {d}, fin de la fraction,", endSum: "fin de la somme", endProd: "fin du produit", allCaps: "en majuscules", small: "petit", comma2: "virgule", dash: "tiret", bar: "barre sur {x}, fin de la barre,", barAll: "{x}, le tout barre,", hatAll: "chapeau sur {x}, fin du chapeau,", tildeAll: "tilde sur {x}, fin du tilde,", vecAll: "grande flèche sur {x}, fin de la flèche,", chooseAll: "le binôme, {n} en haut, {k} en bas, fin du binôme,", rowsCols: "lignes {a}, colonnes {b}", perSecond: "par seconde", fill: "à compléter", openQuote: "ouvrez les guillemets", closeQuote: "fermez les guillemets", supPlus: "exposant plus", supMinus: "exposant moins", zeros: "{n} zéros", ones: "{n} fois 1", then: "puis", comma: "virgule", assign: "deux-points égal", approxFollows: "suit à peu près", approxIs: "est à peu près", tendsTo: "tend vers" },
    en: { bothWays: "an arrow both ways", chevrons: "between angle brackets", when: "as", withIt: "with", over: "above", under: "below", edge: "edge", allOf: "all", leSign: "less than or equal", geSign: "greater than or equal", neSign: "not equal", endSet: "end of set", openAngle: "open angle bracket", closeAngle: "close angle bracket", emptyCall: "empty parentheses", cardinal: "the number of elements", size: "the number of elements in", topBottom: "the fraction, on top {n}, below {d}", upTo: "up to", sequence: "the sequence", setOf: "the set", arrow: "arrow", arrowTo: "arrow to", arrowTyped: "dash greater than", rangeTo: "to", cutOut: "an ellipsis in square brackets", paragraph: "New paragraph.", newLine: "New line.", allCapsNote: "Letters in capitals.", row: "row {x}", none: "empty", restNone: "the rest empty", columns: "Table with {n} columns", table: "Table with {n} columns and {r}", tableToWrite: "Table to write: {n} columns, the headings and {r}. Headings", rows: ["one row", "{n} rows"], endTable: "End of the table.", toDraw: "Drawing to make", endDrawing: "End of the drawing.", cross: "cross", tick: "check mark", column: "column {x}", dashes: "{n} dashes", empties: "{n} empty cells", charDot: "the character dot", endMin: "end of the {f}", inBrackets: "in parentheses", ofParen: ", in parentheses,", leftArrow: "an arrow to the left", sameCell: "and also", logical: "logical {x}", runOf: "{n} times the digit {x}", barTwice: "double bar over {x}, end of bar,", squareOf: "the square of {x}", cubeOf: "the cube of {x}", inParens: "{x} in parentheses", overUnder: "the fraction, numerator {n}, denominator {d}, end of fraction,", endSum: "end of the sum", endProd: "end of the product", allCaps: "in capitals", small: "small", comma2: "comma", dash: "dash", bar: "bar over {x}, end of bar,", barAll: "{x}, all under a bar,", hatAll: "hat over {x}, end of hat,", tildeAll: "tilde over {x}, end of tilde,", vecAll: "long arrow over {x}, end of arrow,", chooseAll: "the binomial, {n} on top, {k} below, end of the binomial,", rowsCols: "rows {a}, columns {b}", perSecond: "per second", fill: "to fill in", openQuote: "open quote", closeQuote: "close quote", supPlus: "superscript plus", supMinus: "superscript minus", zeros: "{n} zeros", ones: "{n} ones", then: "then", comma: "point", assign: "colon equals", approxFollows: "approximately follows", approxIs: "is approximately", tendsTo: "tends to" }
  };
  function endsNumber(x) {
    return !!x && (x.t === "num" || x.t === "script" && !!x.base && x.base.t === "num" && !(x.sub && x.sub.length));
  }
  var isLetter2 = (c) => c >= "a" && c <= "z" || c >= "A" && c <= "Z";
  var isDigit = (c) => c >= "0" && c <= "9";
  var commaDecimals = (text) => /(?:^|[^\d,}])0\{,\}\d/.test(text) || /\d\{,\}(?:\d{1,2}|\d{4,})(?!\d)/.test(text);
  function readNumber2(rest, decimalComma) {
    let m;
    if (decimalComma !== true) {
      m = decimalComma === "braces" ? /^\d+\{,\}\d+(?!\d|\{,\}\d|\.\d)/.exec(rest) : /^0,0\d+(?![\d,])/.exec(rest);
      if (m) return [m[0].length, m[0].replace(/,|\{,\}/, ".")];
      m = /^(?!0)\d{1,3}(?:(?:,|\{,\})\d{3})+(?!\d)(?:\.\d+)?/.exec(rest);
      if (m) return [m[0].length, m[0].replace(/,|\{,\}/g, "")];
      m = /^\d+\{,\}\d+/.exec(rest);
      if (m) return [m[0].length, m[0].replace("{,}", ".")];
    } else {
      m = /^\d+(?:\{,\}\d+|,\d+(?![\d,]|\{,\}|\.(?!10\s*\^)\d))/.exec(rest);
      if (m) return [m[0].length, m[0].replace("{,}", ",")];
    }
    m = /^\d*\.\d+|^\d+/.exec(rest);
    return [m[0].length, m[0][0] === "." ? "0" + m[0] : m[0]];
  }
  function tokenize(src, decimalComma) {
    const toks = [];
    const n = src.length;
    let i = 0;
    while (i < n) {
      const c = src[i];
      if (c === "\\") {
        const d = src[i + 1];
        if (d === void 0) {
          i++;
          continue;
        }
        if (isLetter2(d)) {
          let j = i + 1;
          while (j < n && isLetter2(src[j])) j++;
          const name = src.slice(i + 1, j);
          if (src[j] === "*" && (name === "operatorname" || name === "tag")) j++;
          toks.push({ t: "cs", v: name, s: i, e: j });
          i = j;
        } else {
          toks.push({ t: "cs", v: d, s: i, e: i + 2 });
          i += 2;
        }
        continue;
      }
      if (c === " " || c === "\n" || c === "	" || c === "\r" || c === " " || c === " " || c === " ") {
        let j = i + 1;
        while (j < n && /\s/.test(src[j])) j++;
        toks.push({ t: "ws", s: i, e: j });
        i = j;
        continue;
      }
      const last = toks[toks.length - 1];
      const dotStartsNumber = c === "." && isDigit(src[i + 1] || "") && !(last && (last.t === "num" || last.t === "ch" && (isLetter2(last.v) || last.v === ")" || last.v === "}")));
      if (isDigit(c) || dotStartsNumber) {
        const [len, value] = readNumber2(src.slice(i), decimalComma);
        toks.push({ t: "num", v: value, s: i, e: i + len });
        i += len;
        continue;
      }
      const ch = String.fromCodePoint(src.codePointAt(i));
      toks.push({ t: "ch", v: ch, s: i, e: i + ch.length });
      i += ch.length;
    }
    return toks;
  }
  var sym = (k) => ({ t: "sym", k });
  var isCh = (tok, v) => !!tok && tok.t === "ch" && tok.v === v;
  var isCs = (tok, v) => !!tok && tok.t === "cs" && tok.v === v;
  var LONG_ARROWS = { xrightarrow: "to", xleftarrow: "gets", xRightarrow: "implies", xLeftarrow: "impliedby", xleftrightarrow: "leftrightarrow", xLeftrightarrow: "iff", xmapsto: "mapsto", xhookrightarrow: "to" };
  function labelled2(main, over, under) {
    const one = main.length === 1 ? main[0] : null;
    if (!over.length && !under.length) return one || { t: "brace", body: main };
    const accent = over.length === 1 && over[0].t === "sym" && !(one && one.t === "sym") && { to: "vec", minus: "bar", neg: "bar", sim: "tilde" }[over[0].k];
    if (accent) return { t: "accent", k: accent, body: main };
    if (one && (one.t === "sym" || one.t === "labelled")) return { ...one, over: over.length ? over : one.over || [], under: under.length ? under : one.under || [] };
    return { t: "labelled", body: main, over, under };
  }
  function pairBars(nodes, type, glyph) {
    const isBar = (x) => x.t === type || x.t === "script" && x.base && x.base.t === type;
    const out = [];
    let i = 0;
    while (i < nodes.length) {
      const cur = nodes[i];
      if (cur.t === type) {
        let j = -1;
        for (let k = i + 1; k < nodes.length; k++) if (isBar(nodes[k])) {
          j = k;
          break;
        }
        if (j > i + 1) {
          const group = { t: "group", open: glyph, close: glyph, body: nodes.slice(i + 1, j) };
          const closer = nodes[j];
          out.push(closer.t === "script" ? { ...closer, base: group } : group);
          i = j + 1;
          continue;
        }
        out.push(sym(type === "bar" ? "mid" : "parallel"));
        i++;
        continue;
      }
      out.push(cur);
      i++;
    }
    return out;
  }
  var Parser = class {
    constructor(src, decimalComma, lang) {
      this.src = src;
      this.lang = lang;
      this.toks = tokenize(src, decimalComma);
      this.i = 0;
    }
    eof() {
      return this.i >= this.toks.length;
    }
    peek() {
      while (this.i < this.toks.length && this.toks[this.i].t === "ws") this.i++;
      return this.toks[this.i];
    }
    isStop(tok, o) {
      if (tok.t === "ch") {
        if (tok.v === "}") return true;
        if (o.closers && (tok.v === ")" || tok.v === "]")) return true;
        if (o.bracket && tok.v === "]") return true;
        if (o.closeCh && tok.v === o.closeCh) return true;
        if (o.cell && tok.v === "&") return true;
      } else if (tok.t === "cs") {
        if (tok.v === "right" || tok.v === "end") return true;
        if (o.closeCs && o.closeCs.includes(tok.v)) return true;
        if (o.cell && (tok.v === "\\" || tok.v === "cr")) return true;
      }
      return false;
    }
    parseAll() {
      const out = [];
      while (!this.eof()) {
        out.push(...this.parseSeq({}));
        if (this.eof()) break;
        const tok = this.toks[this.i++];
        if (isCs(tok, "right")) this.readDelim();
        else if (isCs(tok, "end")) this.readRawGroup();
      }
      return out;
    }
    parseSeq(o) {
      const out = [];
      while (this.i < this.toks.length) {
        const tok = this.toks[this.i];
        if (tok.t === "ws") {
          this.i++;
          continue;
        }
        if (this.isStop(tok, o)) break;
        const start = this.i;
        const r = this.parseItem(o);
        if (this.i === start) this.i++;
        if (r == null) continue;
        if (Array.isArray(r)) out.push(...r);
        else out.push(r);
      }
      return pairBars(pairBars(out, "bar", "|"), "dbar", "‖");
    }
    parseItem(o) {
      const tok = this.toks[this.i];
      let base = null;
      if (!(tok.t === "ch" && (tok.v === "^" || tok.v === "_"))) {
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
      let sub = null, sup = null, primes2 = 0, any = false;
      for (; ; ) {
        const save = this.i;
        const tok = this.peek();
        if (tok && base && tok.t === "cs" && (tok.v === "limits" || tok.v === "nolimits")) {
          this.i++;
          continue;
        }
        if (!tok || tok.t !== "ch") {
          this.i = save;
          break;
        }
        if (tok.v === "^") {
          this.i++;
          const s = this.toks[this.i], nx = this.toks[this.i + 1];
          if (s && s.t === "ch" && (s.v === "-" || s.v === "−" || s.v === "+") && nx && nx.t === "num" && nx.s === s.e) {
            this.i += 2;
            sup = (sup || []).concat([sym(s.v === "+" ? "plus" : "minus"), { t: "num", v: nx.v }]);
            any = true;
            continue;
          }
          const a = this.parseArg();
          sup = sup ? sup.concat(a) : a;
          any = true;
        } else if (tok.v === "_") {
          this.i++;
          sub = this.parseArg();
          any = true;
        } else if (tok.v === "'" || tok.v === "′" || tok.v === "’") {
          this.i++;
          primes2++;
          any = true;
        } else if (tok.v === "″") {
          this.i++;
          primes2 += 2;
          any = true;
        } else if (SUP_DIGITS[tok.v] !== void 0 && base) {
          let digits = "";
          while (isCh(this.toks[this.i], this.toks[this.i] && this.toks[this.i].v) && SUP_DIGITS[this.toks[this.i].v] !== void 0) {
            digits += SUP_DIGITS[this.toks[this.i].v];
            this.i++;
          }
          const neg = digits[0] === "-";
          const body = digits.replace(/-/g, "");
          const nodes = /^\d+$/.test(body) ? [{ t: "num", v: body }] : [...body].map((ch) => ({ t: "id", v: ch }));
          sup = (sup || []).concat(neg ? [sym("minus"), ...nodes] : nodes);
          any = true;
        } else {
          this.i = save;
          break;
        }
      }
      if (!any) return base;
      if (sup && sup.length && sup.every((x) => x.t === "sym" && x.k === "prime")) {
        primes2 += sup.length;
        sup = null;
      }
      return { t: "script", base, sub, sup, primes: primes2 };
    }
    /** (a star over an arrow is no product) */
    parseLabel() {
      const from = this.i, label = this.parseArg();
      const written = this.toks.slice(from, this.i).filter((x) => x.t !== "ws" && !isCh(x, "{") && !isCh(x, "}"));
      return written.length === 1 && (isCh(written[0], "*") || isCs(written[0], "ast") || isCs(written[0], "star")) ? [{ t: "text", v: getLocale(this.lang).grammar.star }] : label;
    }
    parseArg() {
      const tok = this.peek();
      if (!tok) return [];
      if (isCh(tok, "{")) {
        this.i++;
        const body = this.parseSeq({});
        if (isCh(this.toks[this.i], "}")) this.i++;
        return body;
      }
      if (tok.t === "num" && tok.v.length > 1) {
        const first = tok.v[0];
        tok.v = tok.v.slice(1);
        return [{ t: "num", v: first }];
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
      if (!tok) return "";
      if (!isCh(tok, "{")) {
        this.i++;
        return this.src.slice(tok.s, tok.e);
      }
      let depth = 0, j = this.i;
      for (; j < this.toks.length; j++) {
        const t = this.toks[j];
        if (isCh(t, "{")) depth++;
        else if (isCh(t, "}")) {
          depth--;
          if (depth === 0) break;
        }
      }
      const endPos = j < this.toks.length ? this.toks[j].s : this.src.length;
      const raw = this.src.slice(tok.e, endPos);
      this.i = Math.min(j + 1, this.toks.length);
      return raw;
    }
    // the delimiter that follows \left, \right or \middle
    readDelim() {
      const tok = this.peek();
      if (!tok) return "";
      this.i++;
      if (tok.t === "ch") return tok.v === "<" ? "⟨" : tok.v === ">" ? "⟩" : tok.v;
      if (tok.t === "cs") {
        const map = {
          "{": "{",
          lbrace: "{",
          "}": "}",
          rbrace: "}",
          "|": "‖",
          Vert: "‖",
          lVert: "‖",
          rVert: "‖",
          vert: "|",
          lvert: "|",
          rvert: "|",
          langle: "⟨",
          rangle: "⟩",
          lfloor: "⌊",
          rfloor: "⌋",
          lceil: "⌈",
          rceil: "⌉",
          lbrack: "[",
          rbrack: "]",
          lparen: "(",
          rparen: ")"
        };
        return map[tok.v] || "";
      }
      return "";
    }
    parseDelimited(open, o) {
      this.i++;
      const body = this.parseSeq({ closers: true, cell: o.cell });
      const tok = this.toks[this.i];
      if (tok && tok.t === "ch" && (tok.v === ")" || tok.v === "]")) {
        this.i++;
        return { t: "group", open, close: tok.v, body };
      }
      return body;
    }
    parseCsDelimited(spec, o) {
      this.i++;
      const [closers, open, close] = spec;
      const body = this.parseSeq({ closeCs: closers, cell: o.cell });
      const tok = this.toks[this.i];
      if (tok && tok.t === "cs" && closers.includes(tok.v)) {
        this.i++;
        return { t: "group", open, close, body };
      }
      return body;
    }
    parseLeftRight() {
      this.i++;
      const open = this.readDelim();
      const body = this.parseSeq({});
      let close = "";
      if (isCs(this.toks[this.i], "right")) {
        this.i++;
        close = this.readDelim();
      }
      if (open === "(" || open === "[") {
        return { t: "group", open, close: close === "]" ? "]" : close === ")" ? ")" : open === "(" ? ")" : "]", body };
      }
      return { t: "group", open, close, body };
    }
    parseEnv() {
      this.i++;
      const name = this.readRawGroup().trim().replace(/\*$/, "");
      if (/^(array|tabular|alignedat|alignat|subarray)$/.test(name)) {
        let tok = this.peek();
        if (isCh(tok, "[")) {
          while (!this.eof() && !isCh(this.toks[this.i], "]")) this.i++;
          this.i++;
          tok = this.peek();
        }
        if (isCh(tok, "{")) this.readRawGroup();
      }
      const rows = [[]];
      for (; ; ) {
        rows[rows.length - 1].push(this.parseSeq({ cell: true }));
        const tok = this.toks[this.i];
        if (!tok) break;
        if (isCh(tok, "&")) {
          this.i++;
          continue;
        }
        if (tok.t === "cs" && (tok.v === "\\" || tok.v === "cr")) {
          this.i++;
          const spacing = /^\s*\[\s*-?[\d.]+\s*(?:pt|em|ex|mm|cm|in|mu|px)\s*\]/.exec(this.src.slice(tok.e));
          if (spacing) {
            const until = tok.e + spacing[0].length;
            while (!this.eof() && this.toks[this.i].s < until) this.i++;
          }
          rows.push([]);
          continue;
        }
        if (isCs(tok, "end")) {
          this.i++;
          this.readRawGroup();
        }
        break;
      }
      return { t: "env", name, rows: rows.filter((r) => r.some((c) => c.length)) };
    }
    parseAtom(o) {
      const tok = this.toks[this.i];
      if (tok.t === "num") {
        this.i++;
        return { t: "num", v: tok.v };
      }
      if (tok.t === "ch") return this.parseChar(tok, o);
      return this.parseCommand(tok, o);
    }
    parseChar(tok, o) {
      const c = tok.v;
      if (isLetter2(c)) {
        this.i++;
        return { t: "id", v: c };
      }
      switch (c) {
        case "{": {
          this.i++;
          const body = this.parseSeq({});
          if (isCh(this.toks[this.i], "}")) this.i++;
          return { t: "brace", body };
        }
        case "(":
        case "[":
          return this.parseDelimited(c, o);
        case "|":
          this.i++;
          return { t: "bar" };
        case "‖":
          this.i++;
          return { t: "dbar" };
        case ",":
        case ";":
        case ".":
        case "?":
          this.i++;
          return { t: "punct", v: c };
        case "√":
          this.i++;
          return { t: "sqrt", idx: null, body: this.parseArg() };
        case "'":
        case "′":
          this.i++;
          return sym("prime");
        default:
          break;
      }
      this.i++;
      if (CH_DELIMS[c]) {
        this.i--;
        const [close, open, closeGlyph] = CH_DELIMS[c];
        this.i++;
        const body = this.parseSeq({ closeCh: close, cell: o.cell });
        if (isCh(this.toks[this.i], close)) {
          this.i++;
          return { t: "group", open, close: closeGlyph, body };
        }
        return body;
      }
      if (c === "∃" && isCh(this.peek(), "!")) {
        this.i++;
        return sym("existsOne");
      }
      if (SYM_CH[c]) return sym(SYM_CH[c]);
      if (NUMBER_SETS[c]) return { t: "id", v: NUMBER_SETS[c] };
      if (BIGOP_CH[c]) return { t: "bigop", k: BIGOP_CH[c] };
      if (UNICODE_GREEK[c]) return { t: "greek", k: UNICODE_GREEK[c], up: c !== c.toLowerCase() };
      if (VULGAR[c]) {
        const [a, b] = VULGAR[c].split("/");
        return { t: "frac", n: [{ t: "num", v: a }], d: [{ t: "num", v: b }] };
      }
      if (c === "∛" || c === "∜") return { t: "sqrt", idx: [{ t: "num", v: c === "∛" ? "3" : "4" }], body: this.parseArg() };
      if (c === "∆") return { t: "greek", k: "delta", up: true };
      if (c === "℘") return { t: "font", k: "mathcal", body: [{ t: "id", v: "P" }] };
      if (c === "∁") return sym("complement");
      if (new RegExp("\\p{Sc}", "u").test(c)) return c === "$" ? null : { t: "text", v: c };
      if (new RegExp("\\p{L}", "u").test(c)) return styledLetter(c) || { t: "id", v: c };
      if (UNKNOWN_SIGN.test(c) || c > "¿" && /[\p{Sm}\p{So}]/u.test(c)) return sym("unknownSign");
      return null;
    }
    parseCommand(tok, o) {
      const name = tok.v;
      if (name === "left") return this.parseLeftRight();
      if (name === "begin") return this.parseEnv();
      if (name === "middle") {
        this.i++;
        const d = this.readDelim();
        return d === "|" ? { t: "bar" } : null;
      }
      if (CS_DELIMS[name]) return this.parseCsDelimited(CS_DELIMS[name], o);
      this.i++;
      if (name === "intervalOO" || name === "intervalOC" || name === "intervalCO") {
        const a = this.parseArg(), b = this.parseArg();
        return { t: "interval", kind: name.slice(8), a, b };
      }
      if (name === "frac" || name === "dfrac" || name === "tfrac" || name === "cfrac") {
        const n = this.parseArg(), d = this.parseArg();
        return { t: "frac", n, d };
      }
      if (name === "binom" || name === "dbinom" || name === "tbinom") {
        const n = this.parseArg(), k = this.parseArg();
        return { t: "binom", n, k };
      }
      if (name === "sqrt") {
        let idx = null;
        if (isCh(this.peek(), "[")) {
          this.i++;
          idx = this.parseSeq({ bracket: true });
          if (isCh(this.toks[this.i], "]")) this.i++;
        }
        return { t: "sqrt", idx, body: this.parseArg() };
      }
      if (TEXT_CS.has(name)) return { t: "text", v: cleanTextArg(this.readRawGroup(), this.lang) };
      if (name === "operatorname") {
        const word = this.readRawGroup().replace(/\\[,;:! ]/g, " ").replace(/[\\{}]/g, "").trim();
        const key2 = FN_ALIASES[word] || word;
        return FN_CS.has(key2) ? { t: "fn", k: key2 } : { t: "fn", k: null, word };
      }
      if (FONT_CS.has(name)) return { t: "font", k: name, body: this.parseArg() };
      if (ACCENT_CS[name]) return { t: "accent", k: ACCENT_CS[name], body: this.parseArg() };
      if (name === "underbrace" || name === "overbrace") {
        const body = this.parseArg();
        if (!isCh(this.peek(), name === "underbrace" ? "_" : "^")) return { t: "brace", body };
        this.i++;
        return [{ t: "brace", body }, { t: "punct", v: "," }, { t: "brace", body: this.parseArg() }, { t: "punct", v: "," }];
      }
      if (TRANSPARENT_CS.has(name)) return { t: "brace", body: this.parseArg() };
      if (DROP_ARG_CS.has(name)) {
        this.readRawGroup();
        return null;
      }
      if (name === "textcolor" || name === "colorbox" || name === "href") {
        this.readRawGroup();
        return { t: "brace", body: this.parseArg() };
      }
      if (name === "stackrel" || name === "overset") {
        const over = this.parseLabel();
        return labelled2(this.parseArg(), over, []);
      }
      if (name === "underset") {
        const under = this.parseArg(), main = this.parseArg();
        if (main.length === 1 && (main[0].t === "fn" || main[0].t === "bigop")) return { t: "script", base: main[0], sub: under, sup: null, primes: 0 };
        return labelled2(main, [], under);
      }
      if (LONG_ARROWS[name]) {
        let under = [];
        if (isCh(this.peek(), "[")) {
          this.i++;
          under = this.parseSeq({ bracket: true });
          if (isCh(this.toks[this.i], "]")) this.i++;
        }
        return labelled2([sym(LONG_ARROWS[name])], this.parseLabel(), under);
      }
      if (name === "pmod") return { t: "brace", body: [sym("mod"), ...this.parseArg()] };
      if (name === "not") {
        const start = this.i;
        const tokNext = this.peek();
        if (!tokNext || this.isStop(tokNext, o)) return sym("not");
        const next2 = this.parseAtom(o);
        if (this.i === start) this.i++;
        if (next2 && !Array.isArray(next2) && next2.t === "sym" && NEGATED[next2.k]) return sym(NEGATED[next2.k]);
        return [sym("not"), ...Array.isArray(next2) ? next2 : next2 ? [next2] : []];
      }
      if (name === "|" || name === "Vert") return { t: "dbar" };
      if (name === "vert") return { t: "bar" };
      if (name === "%") return sym("percent");
      if (name === "$") return { t: "text", v: "$" };
      if (name === "&") return sym("and");
      if (PAUSE_CS.has(name)) return { t: "punct", v: "," };
      if (SKIP_CS.has(name)) return null;
      if (name === "}" || name === "rbrace" || name === "rangle" || name === "rfloor" || name === "rceil" || name === "rvert" || name === "rVert") return null;
      if (name === "exists" && isCh(this.peek(), "!")) {
        this.i++;
        return sym("existsOne");
      }
      if (SYM_CS[name]) return sym(SYM_CS[name]);
      if (BIGOP_CS[name]) return { t: "bigop", k: BIGOP_CS[name] };
      const fnKey = FN_ALIASES[name] || name;
      if (FN_CS.has(fnKey)) return { t: "fn", k: fnKey };
      const lower = name[0].toLowerCase() + name.slice(1);
      if (GREEK3.has(lower)) return { t: "greek", k: lower, up: lower !== name };
      if (GREEK_VARIANTS[name]) return { t: "greek", k: GREEK_VARIANTS[name] };
      if (/^[RNZQC]$/.test(name)) return { t: "id", v: name };
      if (name.length === 1) return null;
      return { t: "word", v: name };
    }
  };
  function cleanTextArg(raw, lang) {
    let s = raw.replace(/\$([^$]*)\$/g, (_, m) => " " + latexToSpeech(m, lang) + " ").replace(/\\(?:overline|bar)\s*(?:\{\s*([A-Za-z])\s*\}|([A-Za-z])(?![A-Za-z]))/g, (_, a, b) => `${a || b}̅`);
    for (let k = 0; k < 4; k++) s = s.replace(/\\[a-zA-Z]+\s*\{([^{}]*)\}/g, "$1");
    return sayMarks(s.replace(/\\([%&#_$ {}])/g, "$1").replace(/~/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/[{}]/g, ""), lang);
  }
  function sayMarks(s, lang) {
    if (!/[\u0100-\u024f\u0300-\u036f\u1e00-\u1eff`´¯‾]/.test(s)) return s;
    const bar = getLocale(lang).t.bar;
    return s.replace(new RegExp("(^|[^\\p{L}\\p{M}])(\\p{L}\\p{M}*)(?![\\p{L}\\p{M}])", "gu"), (all, pre, one) => {
      const parts2 = one.normalize("NFD");
      return /[\u0304\u0305]/.test(parts2) ? `${pre}${bar.replace("{x}", () => parts2[0].toUpperCase())}` : all;
    }).normalize("NFC").replace(new RegExp("\\p{M}+", "gu"), "").replace(new RegExp("(\\p{L})´(?=\\p{L})", "gu"), "$1'").replace(/[`´¯‾]/g, " ");
  }
  var isNumOnly = (nodes) => nodes.length === 1 && nodes[0].t === "num" && /^\d+$/.test(nodes[0].v);
  var LOGIC_SYMS = { plus: "or", cdot: "and", oplus: "xor", times: "and" };
  function digitsFitBase(digits, radix) {
    const r = Number(radix);
    if (!Number.isInteger(r) || r < 2 || r > 16) return false;
    const parts2 = String(digits).split(/[.,]/);
    if (parts2.length > 2 || parts2.some((p) => !p)) return false;
    return parts2.every((p) => [...p.toUpperCase()].every((ch) => {
      const v = "0123456789ABCDEF".indexOf(ch);
      return v >= 0 && v < r;
    }));
  }
  var STRONG_LOGIC = /bool[ée]?[ae]n|boole|\bN(?:AND|OR)\b|portes? (?:XOR|ou exclusif)|XOR gates?|additionneurs?|(?:full|half)[- ]adders?|portes? logiques?|logic (?:gate|circuit)|circuits? logiques?|tables? de v[ée]rit[ée]|truth tables?|karnaugh|m[ia][nx]terms?|bascules?|flip-flops?|multiplexe|de morgan/i;
  function isLogicTopic(text) {
    if (!STRONG_LOGIC.test(String(text || "")) && isNetworkTopic(text)) return false;
    return /(?:^|[^\p{L}\p{N}])(?:bool[ée]?(?:en|enne|ens|ennes|ean|eans)|portes? logiques?|logic gates?|tables? de v[ée]rit[ée]|truth tables?|alg[èe]bre de boole|xor|nand|nor gates?|ou exclusif|exclusive or|flip-flops?|bascules?|multiplexeurs?|multiplexers?|circuits? logiques?|logic circuits?|karnaugh|minterms?|maxterms?|de morgan)(?![\p{L}\p{N}])/iu.test(String(text || "")) || /(?:^|[^\p{L}\p{N}])NOR(?![\p{L}\p{N}])/u.test(String(text || ""));
  }
  function isGrammarTopic(text) {
    const s = String(text || "");
    return GRAMMAR_WORDS.test(s) || GRAMMAR_NAMES.test(s) || TRANSITIONS.test(s);
  }
  var TRANSITIONS = /^\s*\|\s*\**(?:[ÉEée]tats?|states?)\**\s*\|.*(?:\n\s*\|.*)*?\n\s*\|\s*\$?(?:→|->|\\to(?![A-Za-z])|\*)/im;
  var AS_TYPED = { signs: Object.fromEntries([..."()[]*+/"].map((c) => [c, c])), to: "→", dollar: " " };
  function twins(text) {
    const seen = /* @__PURE__ */ new Set();
    let mixed2 = false;
    const marked = typedGrammar(typedRules(text.replace(/```[\s\S]*?(?:```|$)/g, " ")), replaceMath, AS_TYPED);
    for (const [part] of marked.matchAll(/\$(?:\\.|[^$\\\n])+\$|`[^`\n]+`|^\s*\|.*$/gm)) {
      const bare4 = part.replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}|\\[A-Za-z]+/g, " ");
      if (/→|->|⇒|=>|\\(?:to|(?:long|x)?rightarrow|(?:Long|xR|R)ightarrow|Longrightarrow)(?![A-Za-z])/.test(part)) mixed2 = mixed2 || /(?:^|[^A-Za-z])[A-Z](?![A-Za-z0-9.])/.test(bare4) && /(?:^|[^A-Za-z])[a-z](?![A-Za-z0-9._^])/.test(bare4) || /(?:^|[^A-Za-z])(?:[a-z]+[A-Z]|[A-Z]+[a-z](?![a-z]))/.test(bare4);
      for (const [w] of bare4.matchAll(/[A-Za-zÀ-ÿ]+(?![A-Za-zÀ-ÿ0-9.])/g)) {
        if (w.length === 1 || part[0] !== "$" && part[0] !== "`" && isStateSet(w) || w.length < 5 && /^[A-Za-z]+$/.test(w) && /[a-z]/.test(w) && /[A-Z]/.test(w.slice(1))) for (const c of w) seen.add(c);
      }
    }
    const capitals = [...seen].filter((c) => c >= "A" && c <= "Z"), both = capitals.filter((c) => seen.has(c.toLowerCase()));
    return new Set(mixed2 || both.length ? capitals : []);
  }
  function mathsOf(text, proba = false) {
    const all = [];
    replaceMath((proba ? probaMaths : fixMath)(String(text || "")).replace(/```[\s\S]*?(?:```|$)|`[^`\n]+`/g, (m) => {
      const data = m.endsWith("```") ? graphSource(m) : null, model = data != null && parseGraph2(data, "en");
      return model ? graphSteps2(model, "en").map((s) => s.text).join(" ") : " ";
    }), (tex2) => {
      all.push(tex2);
      return "";
    });
    return all;
  }
  function answerCaps(formulas, pairs, logic2) {
    const caps = caseLetters(formulas.map((t) => t.replace(/(^|[^A-Za-z\\])e\s*\^/g, "$1 ^").replace(/(\\[,;:! ]|\\frac\s*\{|[\s{})])d(?=\s*[a-z](?![a-z]))/g, "$1 ")));
    if (pairs) for (const c of pairs) caps.add(c);
    for (const t of logic2 ? [] : formulas) {
      for (const m of t.matchAll(/\\(?:overline|bar)\s*\{?\s*([X-Z])\s*\}?(?![\w']*\s*[A-Z])|\\(?:max|min)\s*(?:\{\s*\})?\s*(Z)(?![A-Za-z])/g)) caps.add(m[1] || m[2]);
    }
    return caps;
  }
  function probaCaps(formulas) {
    const caps = /* @__PURE__ */ new Set(), named2 = /* @__PURE__ */ new Set(), seen = /* @__PURE__ */ new Set();
    for (const tex2 of formulas) {
      const calls = tex2.replace(/\\(?:math[a-z]+|text[a-z]*|operatorname)\s*\{\s*(P|E|V|Var|Cov)\s*\}/g, " $1 ");
      for (const m of calls.matchAll(/(?:^|[^A-Za-z\\])(?:P|E|V|Var|Cov)\s*(?:_\s*([A-Za-z0-9]|\{(?:[^{}]|\{[^{}]*\})*\})\s*)?(?:\\left\s*)?[([]((?:[^()[\]]|\((?:[^()]|\([^()]*\))*\))*)/g)) {
        for (const [c] of `${m[1] || ""} ${m[2]}`.replace(/\\(?:text[a-z]*|mbox)\s*\{[^{}]*\}|\\[A-Za-z]+/g, " ").matchAll(/[A-Z]/g)) named2.add(c);
      }
      const t = tex2.replace(/\\(?:text[a-z]*|math[a-z]+|operatorname|mbox|begin|end)\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, " ");
      for (const m of t.matchAll(/(?:^|[^A-Za-z\\])(?:([NFK])(?![A-Za-z])|(X)\s*_|(P)\s*_(?:[A-Za-z0-9]|\{[^{}]*\})(?!\s*(?:\\left\s*)?[(\[]))/g)) caps.add(m[1] || m[2] || m[3]);
      for (const m of t.matchAll(/(?:^|[^A-Za-z\\])([A-Z])(?![A-Za-z])/g)) seen.add(m[1]);
    }
    for (const c of seen) if (!/[A-EPVX-Z]/.test(c) && !named2.has(c)) caps.add(c);
    return caps;
  }
  function allCapitals(text, formulas, grammar, logic2) {
    const small2 = /* @__PURE__ */ new Set(), big = /* @__PURE__ */ new Set();
    let capitals = 0;
    const cells = [...text.replace(/```[\s\S]*?(?:```|$)/g, " ").matchAll(/\|\s*([A-Za-z])\s*(?=\|)/g)].map((m) => m[1]);
    const rules = grammar ? [...text.matchAll(/`([^`\n]+)`|^.*(?:→|->).*$/gm)].map((m) => m[1] || m[0].replace(/\$[^$]*\$/g, " ")) : [];
    for (const tex2 of [...formulas, ...cells, ...rules]) {
      const bare4 = tex2.replace(/\\begin\{(?:array|tabular)\}\s*\{[^{}]*\}/g, " ").replace(/\\(?:text[a-z]*|mathrm|operatorname|mbox|mathbb|begin|end)\s*\{[^{}]*\}|\\[A-Za-z]+/g, " ");
      for (const [w] of bare4.matchAll(/[A-Za-zÀ-ÿ]+/g)) {
        if (/^[A-Z]+$/.test(w) && w.length < 5) {
          capitals += w.length;
          for (const c of w) big.add(c);
        } else if (w.length === 1 || !(grammar || /^[a-z]{3,}$/.test(w))) {
          for (const c of w) if (c >= "a" && c <= "z") small2.add(c);
        }
      }
    }
    return capitals > 3 && small2.size <= (logic2 ? Math.floor(big.size / 2) : 0);
  }
  function topicsOf(text, course = "") {
    const formulas = mathsOf(text, course === "proba");
    const chances = course === "proba" || !course && formulas.some((tex2) => PROBA_SIGNS.test(tex2));
    let grammar = !chances && isGrammarTopic(text), network = course !== "proba" && isNetworkTopic(text);
    if (course === "compilation") {
      grammar = grammar || !network || (String(text).match(new RegExp(NETWORK_WORDS.source, `${NETWORK_WORDS.flags}g`)) || []).length < 3;
      network = false;
    } else if (course === "reseau") {
      network = network || !grammar;
      grammar = false;
    } else if (grammar && network) {
      const many = (re) => (String(text).match(new RegExp(re.source, `${re.flags}g`)) || []).length;
      network = many(NETWORK_WORDS) + many(NETWORK_NAMES) > many(GRAMMAR_WORDS) + many(GRAMMAR_NAMES);
      grammar = !network;
    }
    const proba = chances || !course && (PROBA_WORDS.test(String(text || "")) || TYPED_LAW.test(String(text || "")));
    const vertices = course === "ro" || !course && !proba && !grammar && !network && VERTEX_WORDS.test(String(text || ""));
    const logic2 = course === "architecture" ? true : chances ? false : network || course === "reseau" ? STRONG_LOGIC.test(String(text || "")) : isLogicTopic(proba ? String(text).replace(/de morgan/gi, " ") : text);
    const caps = /* @__PURE__ */ new Set([...answerCaps(formulas, grammar ? twins(String(text)) : null, course === "architecture"), ...proba ? probaCaps(formulas) : []]);
    if (caps.size > 2) {
      const calls = /(^|[^A-Za-z\\])(?:P|E|V|Var|Cov)\s*(?:_\s*(?:[A-Za-z0-9]|\{[^{}]*\})\s*)?(?=(?:\\left\s*)?[([])/g;
      for (const c of lettersOf2(proba ? formulas.map((t) => t.replace(calls, "$1 ")) : formulas)) if (/[A-Z]/.test(c)) caps.add(c);
    }
    if (vertices) caps.add("\\delta");
    return {
      grammar,
      network,
      caps,
      plain: allCapitals(String(text || ""), formulas, grammar, logic2),
      decimals: formulas.some(commaDecimals),
      bits: !network && !grammar && !chances && (course === "architecture" || BINARY_WORDS.test(String(text || ""))),
      logic: logic2,
      prose: course === "langue" || course === "anglais",
      program: /^(?:c|java|web|systeme)$/.test(course),
      proba,
      vertices
    };
  }
  var VERTEX_WORDS = new RegExp("(?:^|[^\\p{L}])(?:plus (?:courts?|longs?) chemins?|(?:shortest|longest) paths?|dijkstra|bellman|ford[- ]fulkerson|kruskal|arbres? couvrants?|spanning trees?|flots? max(?:imum|imal|imaux)?|max(?:imum|imal)? flow|simplexe|simplex (?:method|algorithm|tableaux?)|(?:m[ée]thode|algorithme|tableaux?) (?:du )?simplex|chemins? critiques?|critical path)(?!\\p{L})", "iu");
  var PROBA_SIGNS = /(?:^|[^A-Za-z\\])P\s*(?:\\left\s*)?\(\s*(?:\\(?:overline|bar)\s*(?:\{[^{}]*\}|[A-Z])|[A-Z](?:_(?:\{[^{}]*\}|\w))?)\s*(?:\\right\s*)?(?:\)|\\(?:cap|cup|mid|leq?|geq?)(?![A-Za-z])|[|=<>∩∪≤≥])/;
  var TYPED_LAW = /(?:^|[^\p{L}\p{N}])[A-Z]\d? ?[~∼↪] ?(?:[BPGEUHN]|[ℬℰℋ𝒫𝒢𝒰𝒩𝓑𝓟𝓖𝓔𝓤𝓗𝓝]) ?\(/u;
  var PROBA_WORDS = new RegExp("(?:^|[^\\p{L}])(?:probabilit[ée]s?|probability|variables? al[ée]atoires?|random variables?|lois? (?:binomiale|de poisson|g[ée]om[ée]trique|exponentielle|uniforme|de bernoulli)|(?:binomial|poisson|geometric|exponential) distribution|tirages? (?:avec|sans) remise)(?!\\p{L})", "iu");
  var GRAMMAR_WORDS = new RegExp("(?:^|[^\\p{L}\\p{N}])(?:grammaires?|grammars?|non[- ]?termina(?:l|ux|ls)|automat(?:es?|on|a)|analyses? (?:lexicales?|syntaxiques?|descendantes?|ascendantes?)|analyseurs? (?:lexica(?:l|ux)|syntaxiques?)|(?:lexical|syntax) analy[sz](?:is|ers?)|pars(?:e|ing) (?:tables?|trees?)|langages? (?:réguliers?|rationnels?|reconnus?|engendrés?)|regular languages?|détermini[sz](?:ation|er)|determini[sz]ation)(?![\\p{L}\\p{N}])", "iu");
  var GRAMMAR_NAMES = /(?:^|[^\p{L}\p{N}])(?:(?:AFDC?|AFN|DFA|NFA|LALR|SLR)(?![\p{L}\p{N}])|LL\(\d\)|S?LR\(\d\)|(?:Premier|Suivant|First|Follow|FIRST|FOLLOW|PREMIER|SUIVANT)\()/u;
  var CODE_PAUSE = "";
  function grammarProse(text, L3) {
    const g = L3.grammar, names = TERMINAL[L3.code === "fr" ? "fr" : "en"];
    return typedGrammar(text, replaceMath, { signs: { ...names, "(": g.open, ")": g.close, "[": g.openSquare, "]": g.closeSquare }, to: g.to, dollar: g.dollar });
  }
  var GRAMMAR_RULE = /^\s*(?:\(?\d+\s*[:.)]\s*)?[A-Z][A-Za-z]*(?:'|_\{?\w+\}?)*\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/;
  var KLEENE = /(?:(?:^|[^A-Za-z\\])(?:[A-Za-z0-9]|\\(?:Sigma|varepsilon|epsilon)|[A-Z]_\{?\w\}?)|[)\]]|\\\})\s*\^\s*(?:[*+]|\\(?:ast|star)(?![A-Za-z])|\{\s*(?:[*+]|\\(?:ast|star))\s*\})/;
  var COMPARED = /(^|[^\p{L}\p{N}_<>$])(-?(?:\d+(?:[.,]\d+)?|[A-Za-z]\d?)(?:\([A-Za-z]\))?(?:\s*[<>]=?\s*-?(?:\d+(?:[.,]\d+)?|[A-Za-z]\d?)(?:\([A-Za-z]\))?)+)(?![\p{L}\p{N}_<>(])/gu;
  var SET_SIGN = {
    fr: { "+": "plus", "-": "moins", "*": "étoile", "/": "slash" },
    en: { "+": "plus", "-": "minus", "*": "star", "/": "slash" }
  };
  var TERMINAL = {
    fr: {
      __proto__: null,
      ...SET_SIGN.fr,
      "=": "signe égal",
      "<": "signe inférieur",
      ">": "signe supérieur",
      "!": "point d'exclamation",
      "&": "et commercial",
      "?": "point d'interrogation",
      ";": "point-virgule",
      ":": "deux-points",
      ",": "virgule",
      "{": "accolade ouvrante",
      "}": "accolade fermante",
      "|": "barre verticale",
      ".": "point",
      ":=": "deux-points égal",
      "::=": "deux-points deux-points égal",
      "<=": "inférieur égal",
      ">=": "supérieur égal",
      "<>": "inférieur supérieur",
      "==": "double égal",
      "!=": "point d'exclamation égal",
      "->": "tiret supérieur",
      "=>": "égal supérieur",
      "&&": "double et commercial",
      "||": "double barre verticale",
      "++": "plus plus",
      "--": "tiret tiret",
      "..": "point point",
      "**": "double étoile"
    },
    en: {
      __proto__: null,
      ...SET_SIGN.en,
      "=": "equals sign",
      "<": "less-than sign",
      ">": "greater-than sign",
      "!": "exclamation mark",
      "&": "ampersand",
      "?": "question mark",
      ";": "semicolon",
      ":": "colon",
      ",": "comma",
      "{": "open brace",
      "}": "close brace",
      "|": "vertical bar",
      ".": "dot",
      ":=": "colon equals",
      "::=": "colon colon equals",
      "<=": "less-than equals",
      ">=": "greater-than equals",
      "<>": "less-than greater-than",
      "==": "double equals",
      "!=": "exclamation mark equals",
      "->": "dash greater-than",
      "=>": "equals greater-than",
      "&&": "double ampersand",
      "||": "double vertical bar",
      "++": "plus plus",
      "--": "dash dash",
      "..": "dot dot",
      "**": "double star"
    }
  };
  var POWER_WORDS = /(?:^|[^A-Za-z\\\d.,])[a-d01]\s*\^\s*(?:[a-z]|\{\s*\d*[a-z][^{}]*\})(?:\s|\\[,;: ]|[a-d01](?!\s*\^))*[a-d01]\s*\^\s*(?:[a-z]|\{\s*\d*[a-z][^{}]*\})/;
  var STACK = /^(?=.*[$']|\d+ .*[A-Za-z])(?:\$|[A-ZÀ-Ý][\wà-ÿ]*'*|[a-z]|id|num|nb|nombre|\d+|[^\w\s$'"]{1,2})(?:\s+(?:\$|[A-ZÀ-Ý][\wà-ÿ]*'*|[a-z]|id|num|nb|nombre|\d+|[^\w\s$'"]{1,2}))*$/;
  var RULE_CODE = /^(?:\(?\d+[).:]?\s+|M\[[^\]]+\]\]?\s*=\s*)?[A-Z]\w*'*\s*(?:→|->|::=)/;
  var MORE_CODE = /^\|(?:\s+(?:[A-Z]\w*'*|[a-z]|id|num|nb|nombre|ε|\d+|[^\w\s'"≤≥≠]{1,2}|'[^'\s]{1,12}'|"[^"\s]{1,12}"))+$/;
  var grammarWords = (L3, shapes, writing) => ({
    signs: TERMINAL[L3.code === "fr" ? "fr" : "en"],
    word: (w, shape) => ` \\text{ ${shapes && shape ? `${w} (${shape})` : w} } `,
    code: (c) => codeToSpeech(c, L3.code, { inline: true, dictation: writing, letters: true }).replace(/,/g, CODE_PAUSE)
  });
  function regexTex(list3, L3, shapes, writing) {
    const g = L3.grammar, { signs, word, code } = grammarWords(L3, shapes, writing);
    return list3.map(({ k, v }, i) => {
      if (k === "open" || k === "close") return word(g[k]);
      if (k === "or") return word(g.or, g.bar);
      if (k === "set" || k === "code") return word(k === "code" && signs[v] || code(v));
      if (k === "plus") return word(signs["+"]);
      if (k === "dot") return word(g.dot);
      if (k === "post") return word(v === "^+" ? g.plus + (/^(?:open|set|sym|code)$/.test((list3[i + 1] || {}).k) ? CODE_PAUSE : "") : v === "*" ? g.star : signs[v]);
      return k === "power" ? v : ` ${v} `;
    }).join("");
  }
  var BETWEEN = /(\\text\s*\{[^{}]*\S\s+\S[^{}]*\}|\\(?:neq?|equiv|in|notin|ni|(?:sub|sup)set(?:eq)?|to|(?:Long|long|Right|right|Left|left)\w*arrow|iff|implies|leq?|geq?|lt|gt|setminus|approx|sim|forall|exists|q?quad)(?![A-Za-z])|\\\\|\\[{}]|[=<>,;:&])/;
  var DERIVES2 = /\\(?:overset|stackrel)\s*\{\s*(\*|\+|\\ast|\\star)\s*\}\s*(?:\{\s*\\(?:Long)?[Rr]ightarrow\s*\}|\\(?:Long)?[Rr]ightarrow(?![A-Za-z]))|\\xRightarrow\s*\{\s*(\*|\+|\\ast|\\star)\s*\}/g;
  var RANGE_CLASS = /\[\^?[^\][\\{}]*(?:[a-z]\s*-\s*[a-z]|[A-Z]\s*-\s*[A-Z]|\d\s*-\s*\d)[^\][\\{}]*\]/g;
  function readRegexes(tex2, L3, shapes, writing) {
    tex2 = tex2.replace(DERIVES2, (_, a, b) => `\\Rightarrow^{${(a || b) === "+" ? "+" : "*"}} `).replace(/\\(?:overset|stackrel)\s*(\{[^{}]*\})\s*(?:\{\s*\\(?:to|(?:long)?rightarrow)\s*\}|\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))/g, (_, by) => `\\xrightarrow${by} `);
    if (!/[|*?[⁺∗⋆]|\^\s*\{?\s*\+|\\(?:mid|vert|ast|star)(?![A-Za-z])/.test(tex2)) return tex2;
    const { signs, word, code } = grammarWords(L3, shapes, writing);
    if (BNF.test(tex2) || isRule(tex2)) {
      return tex2.replace(RANGE_CLASS, (c) => word(code(c.replace(/\s+/g, "")))).replace(/\\(?:backslash\s*|textbackslash\s*)?\.(?!\w)/g, () => word(code("\\."))).replace(/([)\]]|\}\s*|\^\s*[*+])\s*\?/g, (_, before) => before + word(signs["?"]));
    }
    const say = (part) => {
      const list3 = regexOf(part, true);
      return list3 ? regexTex(list3, L3, shapes, writing) : part;
    };
    let inside2 = 0;
    return tex2.split(BETWEEN).map((part, k) => {
      if (k % 2) {
        inside2 += part === "\\{" ? 1 : part === "\\}" ? -1 : 0;
        return part;
      }
      if (inside2 <= 0) return say(part);
      let depth = 0, from = 0, out = "";
      for (const m of part.matchAll(/[()]|\\(?:mid|vert)(?![A-Za-z])|\|/g)) {
        if (m[0] === "(") depth++;
        else if (m[0] === ")") depth--;
        else if (!depth) {
          out += say(part.slice(from, m.index)) + m[0];
          from = m.index + m[0].length;
        }
      }
      return out + say(part.slice(from));
    }).join("");
  }
  var LENGTH = /\|\s*(\\\{[^{}|]{0,60}\\\}|(?:[A-Za-z']|\\(?:varepsilon|epsilon|alpha|beta|gamma|delta|omega|lambda|Sigma|Gamma|Delta)(?![A-Za-z])|\\text\s*\{\s*\w+\s*\}|_\s*(?:\{\w{1,3}\}|\w)|\^\s*(?:\{[\w+-]{1,6}\}|\w)|\s){1,30}?)\s*\|(\s*_\s*(?:\{[^{}]{1,6}\}|\w))?/g;
  var BEFORE_LENGTH = /(?:^|[=<>+\-*/(,;:|&[{]|\\(?:mid|leq?|geq?|neq?|times|cdot|q?quad|max|min|in|text\s*\{[^{}]*\})|\\[,;{ ])\s*$/;
  function sayLengths(s, L3, word, writing) {
    if (!s.includes("|")) return s;
    const g = L3.grammar, fr2 = L3.code === "fr", SAY = SAID[fr2 ? "fr" : "en"], bar = TERMINAL[fr2 ? "fr" : "en"]["|"];
    return s.replace(LENGTH, (all, inside2, under, at2, whole2) => {
      if (!inside2.trim() || !BEFORE_LENGTH.test(whole2.slice(0, at2))) return all;
      if (writing) return `${word(bar)}${inside2}${word(bar)}${under || ""}`;
      if (under) return `${word(g.count)}${under.replace(/^\s*_/, "")}${word(g.inWord)}${inside2}`;
      return word(/^(?:[A-Z](?:_.*)?'*|\\(?:Sigma|Gamma)|\\\{.*)$/.test(inside2.trim()) ? SAY.size : g.length) + inside2;
    });
  }
  function sayTokens(list3, lang, how) {
    const L3 = getLocale(lang), g = L3.grammar, fr2 = L3.code === "fr", SAY = SAID[fr2 ? "fr" : "en"], bnf = list3.some((t) => t.to || t.sign === "::=");
    const signs = { ...TERMINAL[fr2 ? "fr" : "en"], "(": g.open, ")": g.close, "[": g.openSquare, "]": g.closeSquare };
    const code = (x) => /^[A-Za-z]$/.test(x) ? latexToSpeech(x, lang, how) : codeToSpeech(x, lang, { inline: true, dictation: how.literal, letters: true });
    return list3.map((t, i) => {
      if (t.pause) return ",";
      if (t.to) return g.to;
      if (t.sign) return t.sign === "|" ? g.or : signs[t.sign];
      if (t.tex) return latexToSpeech(t.tex, lang, how);
      if (t.code) return code(t.code);
      const { name, value } = t, next2 = list3[i + 1];
      const inside2 = value === void 0 ? signs[name] || code(name) : signs[name] || signs[value] ? `${signs[name] || code(name)} ${signs[","]} ${signs[value] || code(value)}` : code(`${name}, ${value}`);
      return `${t.round ? g.open : SAY.openAngle} ${inside2} ${t.round ? g.close : SAY.closeAngle}${!how.literal && !bnf && next2 && !next2.pause ? "," : ""}`;
    }).join(" ").replace(/ ,/g, ",");
  }
  function grammarCode(code, lang, { dictation, shapes, caps, told }) {
    const L3 = getLocale(lang), g = L3.grammar, s = code.trim().replace(/∣/g, "|"), how = { grammar: true, literal: dictation, shapes, caps };
    if (s === "acc" && !dictation) return g.accept;
    const alone = s.length > 1 && TERMINAL[L3.code === "fr" ? "fr" : "en"][s], tokens = alone ? null : tokensOf(s);
    if (alone || tokens) return alone || sayTokens(tokens, lang, how);
    const named2 = (lent) => {
      const said2 = lent && grammarCode(lent.text, lang, { dictation, shapes, caps, told });
      return said2 ? namesBack(said2, lent, lang, dictation, told) : null;
    };
    const words = named2(lendCode(s));
    if (words) return words;
    const typed = formulaOf(s) || derivationOf(s);
    if (typed) return latexToSpeech(typed, lang, how);
    const [, name = "", link2 = "", right = s] = /^([a-z][a-z_]*\d*|[A-Z]\d*)(\s*(?:→|->|=)\s*)(\S.*)$/.exec(s) || [], regex = regexOf(right);
    if (regex) {
      const left = !name ? "" : `${/^[a-z]{2}/i.test(name) ? `\\text{${name.replace(/_/g, "\\_")}}` : name} ${/=/.test(link2) ? "=" : `\\text{ ${g.to} }`} `;
      return latexToSpeech(left + regexTex(regex, L3, shapes, dictation || !!shapes), lang, { ...how, words: true });
    }
    const sides = /[=<>:!]=|=>/.test(s) ? [] : s.split(/\s*([=≠≡∪∩⊂⊆∈∉])\s*/);
    if (sides.length > 2 && sides.length < 12) {
      let found = false;
      const tex2 = sides.map((side, k) => {
        if (k % 2) return ` ${side} `;
        const list3 = regexOf(side);
        if (list3) {
          found = true;
          return regexTex(list3, L3, shapes, dictation || !!shapes);
        }
        return /^[A-Za-zε∅ΣΓλ₀-₉_'’()\s\d{},…]{1,60}$/.test(side) && !/[a-z]{5}/.test(side) ? side.replace(/[{}]/g, "\\$&") : null;
      });
      if (found && !tex2.includes(null)) return latexToSpeech(tex2.join(""), lang, { ...how, words: true });
    }
    const small2 = named2(lendCode(s, true));
    if (small2) return small2;
    if (RULE_CODE.test(s) || MORE_CODE.test(s)) {
      const at2 = Math.max(0, s.search(/→|->|::=/));
      const actions = [], inCode = (c) => `${actions.push(codeToSpeech(c, lang, { inline: true, dictation, letters: true }).replace(/,/g, CODE_PAUSE)) - 1}`;
      const items = s.slice(0, at2) + s.slice(at2).replace(/(^|[\s|=])(['"‘“])([^\s'"’”]{1,12})['"’”](?=[\s|.,;]|$)/g, (_, pre, q, x) => pre + inCode(quoted(q, x))).replace(/\{[^{}]*\}/g, (a) => new RegExp(`['"]|\\p{L}{2}\\s*\\(`, "u").test(a) ? inCode(a) : a).replace(/\{[^{}]*\}|\.{2,}|\d\.\d|[.·]/g, (m) => /^[.·]$/.test(m) ? " • " : m);
      const tex2 = items.replace(/[{}$%&#_]/g, "\\$&").replace(/→|->/g, " \\to ").replace(/[ελ]/g, (c) => c === "λ" ? " \\lambda " : " \\varepsilon ").replace(/(^|[^\\A-Za-zÀ-ÿ])((?!to(?![a-z])|[abc]{2,}(?![a-z]))[a-zà-ÿ]{2,})(?![A-Za-zÀ-ÿ])/g, (_, pre, w) => `${pre}\\text{ ${w} }`).replace(/\uE0F2(\d+)\uE0F2/g, (_, k) => ` \\text{ ${actions[k]} } `);
      return latexToSpeech(tex2, lang, { grammar: true, literal: dictation, shapes, caps });
    }
    if (/^M\[[A-Z]\w?'*,\s*(?:[^\]]{1,8}|\])\]$/.test(s)) return latexToSpeech(s.replace(/[$%&#_]/g, "\\$&"), lang, { grammar: true, literal: dictation, shapes, caps });
    if (dictation && /^[a-z]{5,}$/.test(s) && new Set(s).size <= s.length * 0.6) return `${s.toUpperCase().split("").join(" ")},`;
    if (/^(?:id|num)$/.test(s)) return s;
    if (!STACK.test(s)) return null;
    return s.split(/\s+/).map((t) => t === "$" ? g.dollar : /^[A-Za-z]$/.test(t) ? `${caps && caps.has(t) ? `${L3.w.capital} ` : ""}${t.toUpperCase()}` : /^[A-ZÀ-Ý][\wà-ÿ]*'+$/.test(t) ? /^.[\wà-ÿ]*[a-zà-ÿ]{2}/.test(t) && namesBack(latexToSpeech(t.replace(/^[^']+/, "X"), lang, how), { given: /* @__PURE__ */ new Map([["X", t.replace(/'+$/, "")]]), count: 1 }, lang, dictation, told) || latexToSpeech(t, lang, how) : codeToSpeech(t, lang, { inline: true, dictation, letters: true })).join(" ");
  }
  function writesWords(tex2) {
    return isRule(tex2) || BNF.test(tex2) || KLEENE.test(tex2) || POWER_WORDS.test(tex2);
  }
  var NAMED_RULE = /^\s*(?:\(?\d+\s*[:.)]\s*)?\\text\s*\{\s*[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ_-]+\s*\}\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/;
  var BNF = /^\s*(?:(?:(?:\\left\s*)?\\langle(?![A-Za-z])(?:(?!\\rangle).)*\\rangle|<[^<>]{1,30}>|\\text\s*\{[^{}]*\}|[A-Za-z]\w*'*)\s*(?:\\(?:text|mathrm|texttt|mathtt)\s*\{\s*)?::=|(?:(?:\\left\s*)?\\langle(?![A-Za-z])[^,]{1,60}?\\rangle|<[^<>,]{1,30}>)\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))/;
  function isRule(tex2) {
    return GRAMMAR_RULE.test(tex2) || NAMED_RULE.test(tex2) && (/\\mid(?![A-Za-z])|\|/.test(tex2) || tex2.match(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g).length === 1);
  }
  function readChoices(tex2, or) {
    let depth = 0;
    return tex2.replace(/\\\{|\\\}|\|\s*[uvw]\s*\||\\(?:mid|vert)(?![A-Za-z])|\\?\|/g, (m) => {
      if (m === "\\{") depth++;
      else if (m === "\\}") depth = Math.max(0, depth - 1);
      else if (!depth && !/[uvw]\s*\|$/.test(m)) return or();
      return m;
    });
  }
  var ATTRIBUTE2 = /(^|[^A-Za-z\\])([A-Z]\d*(?:'|_\{?\w+\}?)*|\\(?:text|mathrm)\s*\{(?:\w+|N B)\}(?:_\{?\w+\}?)?)\s*\.\s*(?:\\(?:text|mathrm|mathit|textit|texttt|operatorname)\s*\{\s*([A-Za-zÀ-ÿ_]+)\s*\}|([a-z]{2,}))/g;
  var WHOLE_ATTRIBUTE = /\\(?:text|mathrm|mathit|textit|texttt|mathtt|operatorname)\s*\{\s*([A-Za-z]\w*)('*)\s*\.\s*([A-Za-zÀ-ÿ_]{2,})\s*\}/g;
  var TERMINAL_NAME = /\\(?:text\w*|math\w+|operatorname|mbox)\s*\{([^{}]*)\}|(^|[^A-Za-z\\])(id|num|nb)(?![A-Za-z{])/g;
  function wordsOfTerminals(tex2, say) {
    const at2 = [...tex2.matchAll(/\\text\{(?:id|num|N B)\}/g)].map((m) => [m.index, m.index + m[0].length]);
    let out = "", from = 0;
    for (let i = 0; i < at2.length; i++) {
      let j = i;
      while (j + 1 < at2.length && /^[^,_^{}&\\|]*[-+*/=<>()[\]][^,_^{}&\\|]*$/.test(tex2.slice(at2[j][1], at2[j + 1][0]))) j++;
      if (j === i) continue;
      let a = at2[i][0], b = at2[j][1];
      const open = /(^|[^A-Za-z'}])((?:[([]\s*)+)$/.exec(tex2.slice(from, a));
      if (open) a -= open[2].length;
      for (let depth = (tex2.slice(a, b).match(/[([]/g) || []).length - (tex2.slice(a, b).match(/[)\]]/g) || []).length, m; depth > 0 && (m = /^\s*[)\]]/.exec(tex2.slice(b))); depth--) b += m[0].length;
      out += tex2.slice(from, a) + say(tex2.slice(a, b));
      from = b;
      i = j;
    }
    return out + tex2.slice(from);
  }
  var CLOSURE = (() => {
    const any = "(f|F|[Ff]erm(?:etures?)?|FERM(?:ETURES?)?|[Cc]losure|CLOSURE|[Cc]l[ôo]ture)", long = "([Ff]ermetures?|FERMETURES?|[Cc]losure|CLOSURE|[Cc]l[ôo]ture)";
    const text = String.raw`\\(?:text|mathrm|operatorname|textit|mathit)\s*\{\s*`, dash = String.raw`(?:\{?-\}?|\\text\s*\{\s*-\s*\})\s*`;
    const after = (word) => String.raw`\s*(?:${dash}${word}(?![A-Za-z])|(?:${dash})?${text}-?\s*${word}\s*\})`;
    return new RegExp(String.raw`(?:\\(?:var)?epsilon(?![A-Za-z])|[εϵ])${after(any)}|${text}(?:[εϵ]|epsilon)\s*-\s*${any}\s*\}|(^|[^A-Za-z\\}])(?:e${after(long)}|${text}e\s*-\s*${long}\s*\})`, "g");
  })();
  function readClosures(tex2, L3, writing) {
    const fr2 = L3.code === "fr", full = fr2 ? "fermeture" : "closure", dash = fr2 ? "tiret" : "dash";
    return tex2.replace(CLOSURE, (all, bare4, a, b, pre, ...rest) => {
      const [c, d, e, at2, whole2] = rest, word = bare4 || a || b || c || d || e, called = /^\s*(?:\\left\s*)?\(/.test(whole2.slice(at2 + all.length));
      if (!called && (bare4 && bare4.length === 1 || !all.includes("-"))) return all;
      const said2 = word.length > 4 ? word.toLowerCase() : null, small2 = pre !== void 0;
      if (!writing && !small2) return ` \\text{epsilon-${said2 || full}}`;
      const spelled2 = said2 ? `${/^[A-ZÔ]+$/.test(word) ? `${fr2 ? "en majuscules" : "all caps"} ` : ""}${said2}` : word === "f" ? "F" : word === "F" ? `${L3.w.capital} F` : `${word === "FERM" ? `${fr2 ? "en majuscules" : "all caps"} ` : ""}F E R M`;
      return `${pre || ""} \\text{${small2 ? "E" : "epsilon"} ${dash} ${spelled2}}`;
    });
  }
  var SIGNS_OF_RULE = /(\\text\{[^{}]*\}|\[[^\][]*[A-Za-z0-9]\s*-\s*[A-Za-z0-9][^\][]*\])|[()[\]]/g;
  var ITEMS = /(\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))((?:(?!\\\}|,(?:\s|\\[ ,;:!]|\\q?quad(?![A-Za-z]))*[A-Z](?:'|_\{?\w+\}?)*\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])).)*)/g;
  var LONE_SIGN = /\\(?:text|mathrm|texttt|mathtt|mathbf|textbf)\s*\{\s*(::=|[:<>!=]=|<>|->|=>|(?:\\&|&){2}|\|\||\+\+|--|\.\.|\*\*|[()[\]!;:?,*+=/<>|.-]|\\[&{}$])\s*\}/g;
  var PARSER_NAME = /(\\[A-Za-z]+\s*\{[^{}]*\})|(^|[^\\A-Za-z])((?:[Dd]?[Tt]ran(?:s|sition|siter)?|DTRAN|[Gg]oto|GOTO|[Aa]ctions?|ACTION|[Tt]able|TABLE|[Ss]uccesseur|[Mm]ove|[Ff]ermeture|[Cc]losure|CLOSURE|[Pp]rem(?:iers?)?|PREMIER|[Ss]uiv(?:ants?)?|SUIVANT|[Ff]irst|[Ff]ollow|FIRST|FOLLOW))(?=\s*(?:\\left\s*)?[([])/g;
  var CELL = /(\\(?:text\w*|math\w+|operatorname)\s*\{\s*(?:D?[Tt]ran\w*|DTRAN|[Aa]ctions?|ACTION|[Gg]oto|GOTO|[Tt]able|TABLE|[Ss]uccesseur|[Mm]ove|[MTD])\s*\}|(?:^|[^A-Za-z\\])[TD])\s*(?:\\left\s*)?\[((?:\\\{(?:(?!\\\}).)*\\\}|(?!\\(?:to|rightarrow)(?![A-Za-z]))[^\][,])+),((?:[^\][]|[\][](?=\s*\]))+)\]/g;
  var SET_CALL = /\\text\s*\{\s*(?:[Pp]rem(?:iers?)?|PREMIER|[Ss]uiv(?:ants?)?|SUIVANT|[Ff]irst|FIRST|[Ff]ollow|FOLLOW)\s*\}\s*(?:_\s*(?:\{[^{}]*\}|\w)\s*)?(?:\\left\s*)?\(/g;
  function signsOfCalls(tex2, say) {
    let out = "", from = 0;
    for (const m of tex2.matchAll(SET_CALL)) {
      const start = m.index + m[0].length;
      if (start < from) continue;
      let end = start;
      for (let depth = 1; end < tex2.length; end++) {
        depth += tex2[end] === "(" ? 1 : tex2[end] === ")" ? -1 : 0;
        if (!depth) break;
      }
      const inside2 = tex2.slice(start, end).replace(/\\right\s*$/, "");
      if (end === tex2.length || !/[()[\]+*/=;:]|\\ast(?![A-Za-z])/.test(inside2.replace(/\\text\s*\{[^{}]*\}/g, ""))) continue;
      out += tex2.slice(from, start) + say(inside2);
      from = start + inside2.length;
    }
    return out + tex2.slice(from);
  }
  var QUOTING_CALL = /(^|[^\\A-Za-z])(?:\\(?:text\w*|math\w+|operatorname)\s*\{\s*([A-Za-z_]\w*)\s*\}|([a-z]{3,}\w*))\s*\(((?:\\text\w*\s*\{[^{}]*\}|'[^']{0,12}'|"[^"]{0,30}"|[^()'"{}])*)\)/g;
  var ACTS = /^[^,]*[A-Z](?:_\{?\w+\}?|\d|')*\s*\.\s*(?:\\(?:text\w*|math\w+)\s*\{\s*)?[a-z]{2,}[^,]*=[^,]*$/;
  var NUMBERED_RULE = /(^|\\q?quad(?![A-Za-z])|\\\\|[,;](?=(?:\s|~|\\[ ,;:!])*\())(?:\s|~|\\[ ,;:!])*(?:\((?:r_?)?\{?(\d{1,3})\}?\)\s*:?|(\d{1,3})\s*[:.)]|(\d{1,3})\s*\\q?quad(?![A-Za-z]))(?:\s|~|\\[ ,;:!]|\\q?quad(?![A-Za-z]))*(?=[A-Z](?:'|\^\{?\\prime\}?|_\{?\w+\}?)*\s*(?:\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→))/g;
  var RULE_AFTER = /(^|[^\\])(?:;|\\text\s*\{\s*;\s*\})(?=(?:\s|~|\\[ ,;:!]|\\q?quad(?![A-Za-z]))*[A-Z](?:'|\^\{?\\prime\}?|_\{?\w+\}?)*\s*(?:\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→))/g;
  var HELD_SYMBOL = /\\\$|\\(?:text|mathrm|mathbf|mathtt|texttt)\s*\{\s*[^\s{}\\]{1,10}\s*\}|[A-Z](?:'|_\d|_\{\d+\})*|[a-z]+|\d+|\\ast(?![A-Za-z])|\\[{}]|:=|[()[\]+*/=<>,;:!?-]/g;
  var QUOTED_TERMINAL = /(^|[\s,|]|\\[,;:! ]|\\(?:mid|to|(?:long)?rightarrow|q?quad)(?![A-Za-z]))(?:(['‘"“])((?:\\[{}$%&#_]|[^\s'’"”\\{}]){1,12})['’"”](?![\w'])|\\(?:text\w*|math\w+)\s*\{\s*(['‘"“])(\\[{}$%&#_]|[^\s'’"”\\{}]{1,12})['’"”]\s*\})/g;
  var quoted = (q, x) => /['‘]/.test(q) ? `'${x}'` : `"${x}"`;
  var CLOSED = String.raw`\s*(?:$|[=_^<>≤≥≠]|\\(?:leq?|geq?|neq?|lt|gt|equiv|approx)(?![A-Za-z]))`;
  var MORE_CHOICES = new RegExp(String.raw`^\s*(?:\\(mid|vert)(?![A-Za-z])(?!(?:[^\\]|\\(?!\1))*\\\1(?![A-Za-z])${CLOSED})|\|\s+(?![^|]*\|${CLOSED})` + String.raw`|\|(?![^|]*\|\s*(?:$|[^\sA-Za-z(\\]|\\(?!varepsilon|epsilon|text))))\s*[^\s=]`);
  function isHeld(tex2) {
    const t = tex2.replace(/\\[ ,;:!]/g, " ").trim();
    if (!/^\\\$\s*\S|\S\s*\\\$$|^(?:[*/]|\\ast(?![A-Za-z]))|(?:[*/]|\\ast)$/.test(t) || t.replace(HELD_SYMBOL, "").trim()) return false;
    const names = t.replace(/\\[A-Za-z]+/g, " ");
    return /[A-Za-z]|\\\$/.test(names) && !(names.match(/[a-z]{4,}/g) || []).some((w) => !/^[a-d]+$/.test(w) && !/\\/.test(t)) && !(t.includes(",") && t.split(",").every((x) => (x.match(HELD_SYMBOL) || []).length === 1));
  }
  function looseBrackets(s, sign2) {
    if (!/[()[\]]/.test(s)) return s;
    const bare4 = s.replace(/\\(?:text|mathrm|mathit|mathbf|mathtt)\s*\{[^{}]*\}|\\[A-Za-z]+/g, (m) => "x".repeat(m.length));
    const open = [], pairs = [], alone = [];
    for (let k = 0; k < bare4.length; k++) {
      const c = bare4[k];
      if (c === "(" || c === "[") open.push(k);
      else if (c === ")" || c === "]") {
        const from = open[open.length - 1];
        if (from !== void 0 && bare4[from] === (c === ")" ? "(" : "[")) {
          open.pop();
          pairs.push([from, k]);
        } else alone.push(k);
      }
    }
    alone.push(...open);
    const inside2 = (/^\s*\((.+)\)\s*$/.exec(bare4) || [])[1];
    const whole2 = inside2 && pairs.some(([a, b]) => !bare4.slice(0, a).trim() && !bare4.slice(b + 1).trim()) && !inside2.includes(",") && (/^\s.*\s$|\(/.test(inside2) || /^[A-FH-Z]'*$/.test(inside2) && !/^[IVX]$/.test(inside2));
    const symbols3 = pairs.length && !/[=<>]|\\(?:in|notin|ni|subset\w*|cup|cap|neq?|leq?|geq?|equiv|sim|mid|xrightarrow|delta|vdash)(?![A-Za-z])/.test(s);
    const stack = symbols3 && /^\s*(?:\\\$|\\text\s*\{\s*dollar\s*\})/.test(s);
    const touches = stack ? /[\p{L}}'_]$/u : /[\p{L}\p{N}}'_]$/u;
    const single = ([a, b]) => symbols3 && /^\s*(?:[A-Z](?:'|_\d|_\{\d\})*|id|num|nb)\s*$/.test(s.slice(a + 1, b).replace(/\\(?:text|mathrm|mathbf)\s*\{([^{}]*)\}/g, "$1")) && !/^\s*\^/.test(s.slice(b + 1)) && Boolean(bare4.slice(0, a).trim() || bare4.slice(b + 1).trim());
    const apart = pairs.filter(([a]) => !touches.test(bare4.slice(0, a)));
    if (!alone.length && !whole2 && !stack && !apart.some(single)) return s;
    const said2 = new Set(alone);
    for (const [a, b] of apart) if ((alone.length || whole2 || stack || single([a, b])) && !bare4.slice(a, b).includes(",")) {
      said2.add(a);
      said2.add(b);
    }
    return s.split("").map((c, k) => said2.has(k) ? sign2(c) : c).join("");
  }
  function readGrammar(tex2, L3, shapes, writing) {
    const g = L3.grammar, { code, word, signs } = grammarWords(L3, shapes, writing), SAY = SAID[L3.code === "fr" ? "fr" : "en"];
    const sign2 = (c) => word({ "(": g.open, ")": g.close, "[": g.openSquare, "]": g.closeSquare }[c]);
    tex2 = tex2.replace(QUOTED_TERMINAL, (_, pre, q, a, r, b) => pre + word(code(quoted(q || r, (a || b).replace(/\\/g, "")))));
    const more = MORE_CHOICES.test(tex2);
    const bnf = BNF.test(tex2), arrow = !tex2.includes("::=");
    tex2 = tex2.replace(NUMBERED_RULE, (_, pre, a, b, c) => `${pre} \\text{${g.rule} ${a || b || c}: } `);
    const nextRule = (s2) => s2.replace(RULE_AFTER, (_, pre) => `${pre},`);
    tex2 = writing ? tex2.replace(/\\\{(?:(?!\\\}).)*\\\}/g, nextRule) : nextRule(tex2);
    tex2 = readClosures(tex2.replace(/\\(?:text|mathrm|mathit)\s*\{\s*([A-Z])\s*\}(?=\s*_)/g, "$1"), L3, writing).replace(/\\\{((?:(?!\\[{}]).)*)\\\}/g, (all, inside2) => /[\p{L}\p{N}_'’}\])]\s*(?:\\(?:text\w*|math\w+)\s*\{\s*)?(?::\s*=|\\coloneqq)/u.test(inside2) || inside2.search(QUOTING_CALL) >= 0 && /['"]/.test(inside2) || ACTS.test(inside2) ? word(signs["{"]) + inside2 + word(signs["}"]) : all).replace(/\\(?:text\w*|math\w+|operatorname)\s*\{\s*([\p{L}_][\p{L}\p{N}_]*)\(([^{}]*)\)\s*(;?)\s*\}/gu, (all, name, args, end) => /^(?:prem|suiv|first|follow|premiers?|suivants?|transiter|transition|goto|action|fermeture|closure)$/i.test(name) && !end ? `\\text{${name}}(${args})` : word(code(`${name}(${args.replace(/\\([$%&#_])/g, "$1")})${end}`))).replace(/\\(?:text\w*|math\w+)\s*\{([^{}]*\w\s*:=[^{}]*)\}/g, (_, x) => word(code(x.trim().replace(/\\([$%&#_])/g, "$1")))).replace(QUOTING_CALL, (all, pre, name, bare4, args) => /(?:^|[,\s{])['"]/.test(args) ? pre + word(code(`${name || bare4}(${args.replace(/\\text\w*\s*\{([^{}]*)\}/g, "$1").replace(/\\[ ,;:!]/g, " ").replace(/([A-Za-z])_\{?(\w{1,3})\}?/g, "$1$2").replace(/\\([$%&#_])/g, "$1")})`)) : all);
    tex2 = tex2.replace(/\\\{(?:(?!\\\}).)*=(?:(?!\\\}).)*\\\}|^(?:(?!\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→).)*=(?:(?!\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→).)*$/g, (part) => part.replace(/(^|[^A-Za-z\\.])([A-Z](?:_\{?\w+\}?|\d|')*)\s*\.\s*([a-z])(?![A-Za-z(.])/g, (_, pre, of, a) => `${pre}${of} ${word(g.dot)} ${a}`));
    tex2 = tex2.replace(WHOLE_ATTRIBUTE, (_, of, primes2, a) => `${/^[A-Z](?:_?\d)*$/.test(of) ? of + primes2 : `\\text{${of}}`}.\\text{${a}}`).replace(/\\(?:text|mathrm|mathit|textit|texttt|mathtt)\s*\{\s*\.\s*([A-Za-zÀ-ÿ_]{2,})\s*\}/g, ".\\text{$1}").replace(TERMINAL_NAME, (all, inside2, pre, name) => {
      const t = name || (/^\s*(?:id|num|nb)\s*$/.test(inside2) ? inside2.trim() : "");
      return t ? `${pre || ""}\\text{${t === "nb" ? "N B" : t}}` : all;
    }).replace(/(\\(?:text\w*|math\w+|operatorname|mbox)\s*\{[^{}]*\}|\\[A-Za-z]+)|(^|[^A-Za-z])([a-z]{4,}(?:[A-Z][a-z]{2,})*)(?=\s*\()/g, (all, kept, pre, name) => kept || !/[aeiouy]/.test(name) || /^[a-d]+$/.test(name) ? all : `${pre}\\text{${name}}`);
    tex2 = tex2.replace(LONE_SIGN, (all, c, at2, whole2) => /^[()[\]]$/.test(c) ? sign2(c) : c === "\\$" ? word(g.dollar, g.dollarShape) : c === "." && /[A-Za-z0-9'}]\s*$/.test(whole2.slice(0, at2)) && /^\s*(?:\\text\s*\{\s*)?[a-z]{2}/.test(whole2.slice(at2 + all.length)) ? "." : word(signs[c.replace(/\\/g, "")])).replace(/(\\text\s*\{[^{}]*\})|\\&(?:\s*\\&)?/g, (m, text) => text || word(signs[m.length > 2 ? "&&" : "&"])).replace(/(\\text\s*\{[^{}]*\}|\\\\)|\\[,;:!]/g, (_, kept) => kept || " ").replace(PARSER_NAME, (all, text, pre, name) => text ? all : `${pre}\\text{${name}}`);
    const comma = (before) => before.trimEnd().endsWith(word(g.dot, g.dotShape).trim()) ? ` \\text{ ${L3.code === "fr" ? ", puis virgule" : ", then comma"} } ` : word(signs[","]);
    const commas = (right, dot = right.indexOf(word(g.dot, g.dotShape))) => right.replace(/,(?=(?:\s|\\[ ,;:!])*[^\s,\\]|\s*\\text)(?![^,]*\\(?:to|(?:long)?rightarrow|l?dots|cdots)(?![A-Za-z]))/g, (all, at2, whole2) => (
      // (what may follow an item, after its point: only a pause for someone who listens)
      !writing && dot >= 0 && dot < at2 && !/^,[^,]*[A-Z]/.test(whole2.slice(at2, at2 + 80).replace(/\\text\s*\{[^{}]*\}/g, "")) ? all : comma(whole2.slice(Math.max(0, at2 - 80), at2))
    ));
    const terminal = (y) => {
      const t = y.trim();
      return /^[()[\]]$/.test(t) ? sign2(t) : signs[t] ? word(signs[t]) : /^(?:\\ast|\\times)$/.test(t) ? word(signs["*"]) : writing ? y.replace(/\//g, () => word(signs["/"])) : y.replace(/\//g, () => word(g.or));
    };
    const token = (inside2, rest) => {
      const parts2 = inside2.split(/,(?!\})/).map((p) => {
        const name = /^\s*(?:\\(?:text\w*|math\w+)\s*\{\s*)?([A-Z][A-Z\d]+(?:\\?_[A-Z\d]+)*)\s*\}?\s*$/.exec(p);
        return name ? word(code(name[1].replace(/\\/g, ""))) : /^\s*[A-Za-z]{3,}\s*$/.test(p) && !/^\s*[a-d]+\s*$/.test(p) ? ` \\text{${p.trim()}} ` : terminal(p);
      });
      return word(SAY.openAngle) + parts2.join(parts2.length === 2 ? word(signs[","]) : ", ") + word(SAY.closeAngle) + (!writing && !bnf && /^(?:\s|\\q?quad(?![A-Za-z]))*(?:(?:\\left\s*)?\\langle|<)/.test(rest) ? " \\text{,} " : "");
    };
    tex2 = tex2.replace(/(?:\\left\s*)?\\langle(?![A-Za-z])((?:(?!\\rangle).)*)\\rangle(?![A-Za-z])/g, (all, inside2, at2, whole2) => token(inside2.replace(/\\right\s*$/, ""), whole2.slice(at2 + all.length))).replace(/<\s*((?:\\text\s*\{[^{}]*\}|[A-Za-z][\w']*|[^\s<>\\,A-Za-z0-9]{1,2})(\s*,\s*[^<>,]{1,40})?)\s*>/g, (all, inside2, value, at2, whole2) => !bnf && (value ? /[A-Za-z0-9)\]']\s*$/ : /[A-Za-z0-9)\]'}]\s*$/).test(whole2.slice(0, at2)) ? all : token(inside2, whole2.slice(at2 + all.length)));
    if (bnf) tex2 = tex2.replace(/(?:\\(?:text|mathrm|texttt|mathtt)\s*\{\s*)?::=(?:\s*\})?|\\text\{ (?:deux-points deux-points égal|colon colon equals) \}/, () => "\\to ");
    const calculates = /[A-Za-z0-9'}]\s*\.\s*(?:\\(?:text|math\w+|operatorname)|[a-z]{2,})/.test(tex2);
    const symbols3 = (right) => right.replace(/\\text\s*\{[^{}]*\}|\\\{(?:(?!\\\}).)*\\\}|::=|[:<>!=]\s?=|<>|=\s?>|->|&&|\|\||\+\+|--|\*\*|\\(?:leq?|geq?|leqslant|geqslant|neq?)(?![A-Za-z])|(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))|\\[,;:!]|[=/<>!?:;]/g, (all, up) => {
      const c = all.replace(/\s/g, "");
      if (/^\\[lgn]e/.test(all) && !calculates) return word(SAY[{ l: "leSign", g: "geSign", n: "neSign" }[all[1]]]);
      if (up || /^\\(?!ast)/.test(all)) return all;
      if (/^[!?:;]$/.test(c)) return word(signs[c]);
      if (c === "*" || c === "\\ast") return word(g.star);
      return calculates ? all : word(signs[c]);
    });
    const point = (right) => right.replace(/\\text\s*\{[^{}]*\}|\.{2,}|\d\.\d|\\cdot(?![A-Za-z])|·|\S\.\s*$|\./g, (m) => /^(?:\\cdot|[.·])$/.test(m) ? word(g.dot, g.dotShape) : m);
    const ruleSigns = (right) => symbols3(commas(point(right))).replace(SIGNS_OF_RULE, (c, text) => text || sign2(c));
    if (!writing && (/^\s*(?:\\(?:text\w*|math\w+)\s*\{\s*)?acc\s*\}?\s*$/.test(tex2) || /\\text\s*\{\s*(?:[Aa]ctions?|ACTION|[Tt]able|TABLE)\s*\}\s*(?:\\left\s*)?\[/.test(tex2))) {
      tex2 = tex2.replace(/\\(?:text\w*|math\w+)\s*\{\s*acc\s*\}|(^\s*|=\s*)acc(?![A-Za-z])/g, (_, pre) => (pre || "") + word(g.accept));
    }
    let s = tex2.replace(/\\\$/g, () => word(g.dollar, g.dollarShape)).replace(/\\(?:text|mathrm|texttt|mathtt|textit|mathit)\s*\{([abc]{2,})\}/g, (_, w) => ` ${w.split("").join(" ")} `).replace(/(^|[^\w.,{}\\])(0[01]{2,})(?![\w.,{])/g, (_, pre, w) => `${pre} ${w.split("").join(" ")} `).replace(/\\bullet(?![A-Za-z])|•/g, () => word(g.dot, g.dotShape)).replace(ATTRIBUTE2, (_, pre, of, a, b) => `${pre}${of} \\text{ ${g.dot} ${a || b} } `).replace(/(^|[^A-Za-z\\])M\s*\[([^\][,]+),((?:[^\][]|[\][](?=\s*\]))+)\]/g, (all, pre, x, y, at2, whole2) => writing ? `${pre}M ${word(g.openSquare)} ${x}, ${terminal(y)} ${word(g.closeSquare)}` : `${pre}M ${word(g.of)} ${x} ${word(g.and)} ${terminal(y)}${/^\s*(?:=|\\(?:neq?|to|in)(?![A-Za-z]))/.test(whole2.slice(at2 + all.length)) ? " \\text{,} " : ""}`).replace(CELL, (_, name, x, y) => `${name} ${word(g.openSquare)} ${x}${/\\\}\s*$/.test(x) ? " \\endSet" : ""}, ${terminal(y.replace(/\\right\s*$/, ""))} ${word(g.closeSquare)}`).replace(/(?:\\left\s*)?\[([^\][]*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])[^\][]*),([^\][,]+?)(?:\\right\s*)?\]/g, (_, rule, next2) => {
      const inside2 = rule.replace(ITEMS, (__, to, right) => to + ruleSigns(right));
      return writing ? `${word(g.openSquare)} ${inside2}, ${terminal(next2)} ${word(g.closeSquare)}` : `${word(g.item)} ${inside2} \\text{, ${g.itemWith} } ${terminal(next2)}`;
    });
    s = signsOfCalls(s, ruleSigns);
    if (bnf || more || isRule(s)) {
      const dotted = /\\bullet|•|\\cdot|\./.test(tex2);
      s = s.replace(/(=\s*\\\{(?:(?!\\\}).)*\\\})|\\([{}])/g, (_, set, c) => set || word(signs[c])).replace(more ? /^()([\s\S]*)$/ : /(\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))([\s\S]*)$/, (_, to, right) => to + symbols3(point(right))).replace(/^\s*\((\d+)\)/, (_, n) => `\\text{ (${n}) } `).replace(/(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))/g, (all, up) => up ? all : word(g.star)).replace(/\\(?:left|right)(?![A-Za-z])/g, "").replace(SIGNS_OF_RULE, (c, text) => text || sign2(c)).replace(/,(?=\s*[^\s,])([^,]*)/g, (all, after, at2, whole2) => /\\(?:to|(?:long)?rightarrow|l?dots|cdots)(?![A-Za-z])/.test(after) || !writing && dotted ? all : comma(whole2.slice(Math.max(0, at2 - 80), at2)) + after).replace(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g, () => bnf && !arrow ? word(signs["::="]) : word(g.to, g.arrow)).replace(/\\(?:mid|vert)(?![A-Za-z])|\\?\|/g, () => word(g.or, g.bar));
    } else {
      s = sayLengths(s, L3, word, writing);
      if (isHeld(tex2)) s = ruleSigns(s).replace(/,\s*$/, () => word(signs[","])).replace(/\\([{}])/g, (_, c) => word(signs[c]));
      else if (!calculates) s = wordsOfTerminals(s, ruleSigns);
      if (writesWords(s)) {
        s = readChoices(s, () => word(g.or, g.bar)).replace(/\[([^\][]*)\]/g, (_, set) => `[${set.replace(/([A-Za-z0-9])\s*-\s*([A-Za-z0-9])/g, `$1 \\text{ ${g.range} } $2`)}]`);
      }
      s = s.replace(/\\\{((?:(?!\\\}).)*)\\\}/g, (all, set) => /(?:^|,)\s*(?:[()*+=/<>!?:;-]|\\ast)\s*(?=,|$)/.test(set) ? `\\{${set.replace(/(^|,)(\s*)([()*+=/<>!?:;-]|\\ast)(\s*)(?=,|$)/g, (_, before, x, c, y) => `${before}${x}${terminal(c)}${y}`)}\\}` : all);
      s = s.replace(/\\\}\s*(?:\\(?:mid|vert)(?![A-Za-z])|\\?\|)\s*\\\{/g, () => `\\} ${word(writing ? g.bar : `, ${g.between},`)} \\{`).replace(/,\s*([()*+=/<>!?:;,-]|\\ast)\s*(?=\))/g, (_, c) => `, ${terminal(c)}`).replace(/\\\{(?:(?!\\\}).)*\\\}/g, (set) => set.replace(ITEMS, (_, to, right) => to + ruleSigns(right)));
      s = s.replace(/(^\s*M\s[^=]*=\s*[A-Z](?:'|_\{?\w+\}?)*\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))(.*)$/, (_, left, right) => left + ruleSigns(right).replace(/(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))/g, (all, up) => up ? all : word(g.star)));
      s = s.replace(/((?:^|[^A-Za-z\\])[A-Z](?:'|_\{?\w+\}?)*\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g, (_, left) => left + word(g.to, g.arrow));
    }
    s = s.replace(/\\(?:Right|Longright)arrow(?![A-Za-z])((?:\s*(?:\^\s*(?:\{\s*(?:\*|\\ast|\+)\s*\}|\*|\\ast|\+)|_\s*(?:\{[^{}]{1,12}\}|\{?\s*\\(?:text|mathrm)\s*\{[^{}]{1,12}\}\s*\}?|\w)))+)/g, (all, marks) => {
      const [, a, b, c] = /_\s*(?:\{([^{}\\]*)\}|\{?\s*\\(?:text|mathrm)\s*\{([^{}]*)\}\s*\}?|(\w))/.exec(marks) || [], under = (a || b || c || "").trim();
      if (!under) return all;
      const up = /\^\s*\{?\s*(\*|\\ast|\+)/.exec(marks), said2 = up ? up[1] === "+" ? g.derivesPlus : g.derivesStar : g.derives, fr2 = L3.code === "fr";
      return `${word(said2.replace(/ en$/, ""), g.doubleArrow)}${CODE_PAUSE} \\text{ ${fr2 ? "indice" : "sub"} } ${under.length < 4 ? under.split("").join(" ") : `\\text{ ${under} }`} ${CODE_PAUSE}${fr2 ? " \\text{ en } " : " "}`;
    });
    s = s.replace(/\\(?:Right|Longright)arrow(?![A-Za-z])\s*\^\s*\{?\s*(\*|\\ast|\+)\s*\}?/g, (_, m) => word(m === "+" ? g.derivesPlus : g.derivesStar, g.doubleArrow));
    if (/[=;]/.test(s) && derives(tex2)) s = s.replace(/(\\text\s*\{[^{}]*\}|\\;)|=|;(?!\s*[A-Z](?:'|_?\d)*\s*\\(?:Right|Longright)arrow)/g, (c, kept) => kept || word(signs[c]));
    if (!/=|\\(?:forall|exists|in|neq?|leq?|geq?|land|lor|wedge|vee)(?![A-Za-z])/.test(s)) {
      if (/\\(?:Right|Longright)arrow(?![A-Za-z])/.test(s) && !new RegExp("\\\\(?:text|mathrm)\\s*\\{[^{}]*\\p{L}{4}[^{}]*\\}", "u").test(tex2)) {
        let depth = 0;
        s = s.replace(/[A-Z]{2,}\([^()]\)|(\\text\{[^{}]*\})|[()[\]]|,(?=\s*[^\s,])/g, (c, text, at2, whole2) => {
          if (text || c.length > 1) return c;
          if (c === ",") return depth < 1 && /^[^,]*(?:\\(?:Right|Longright)arrow|dots)/.test(whole2.slice(at2 + 1)) ? c : word(SAID[L3.code === "fr" ? "fr" : "en"].comma2);
          depth += /[([]/.test(c) ? 1 : -1;
          return sign2(c);
        });
      }
      if (/\\(?:Right|Longright)arrow(?![A-Za-z])/.test(s)) s = s.replace(/(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))/g, (all, up) => up ? all : word(g.star));
      s = s.replace(/\\(?:Right|Longright)arrow(?![A-Za-z])/g, () => word(g.derives, g.doubleArrow));
    }
    s = looseBrackets(s, sign2);
    return s.replace(/\\xrightarrow\s*\{([^{}]*)\}/g, (_, by) => writing ? ` \\text{ ${g.by} } ${by.replace(/,/g, () => word(SAID[L3.code === "fr" ? "fr" : "en"].comma2))} \\text{ ${g.towards} } ` : ` \\text{, ${g.by} } ${by} \\text{, ${g.towards} } `).replace(/\uE0D9/g, ",");
  }
  var isNum = (nodes, v) => !!nodes && nodes.length === 1 && nodes[0].t === "num" && nodes[0].v === v;
  var isNegOne = (nodes) => !!nodes && nodes.length === 2 && nodes[0].t === "sym" && (nodes[0].k === "minus" || nodes[0].k === "neg") && nodes[1].t === "num" && nodes[1].v === "1";
  var isBracket = (x) => !!x && x.t === "group" && x.open === "[" && x.close === "]" && x.body.length > 0;
  var isSet = (x) => !!x && x.t === "group" && x.open === "{" && x.close === "}";
  var isEmptyCall = (x) => !!x && x.t === "group" && x.open === "(" && x.body.length === 0;
  var isBraceComma = (x) => !!x && x.t === "brace" && x.body.length === 1 && x.body[0].t === "punct" && x.body[0].v === ",";
  var isSign = (x) => x.t === "sym" && (x.k === "minus" || x.k === "neg" || x.k === "pm" || x.k === "plus");
  function splitTop(nodes, chars) {
    const parts2 = [[]];
    for (const x of nodes) {
      if (x.t === "punct" && chars.includes(x.v)) parts2.push([]);
      else parts2[parts2.length - 1].push(x);
    }
    return parts2;
  }
  var GLUE = "";
  var ALL_CAPS = "";
  var ALL_CAPS_FIRST = "";
  var CASE_WORD = /^(?:grand|petit|capital|small)$/i;
  var ASIDE_GLUE = "";
  var ASIDES = {};
  function asidesIn(base) {
    if (!ASIDES[base]) {
      const { shapes } = getLocale(base);
      const all = [...Object.values(shapes.w), ...Object.values(shapes.ops), shapes.barOne].flatMap((s) => s.match(/\([^()]*\)/g) || []);
      const source = [...new Set(all)].sort((a, b) => b.length - a.length).map((s) => s.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace("{x}", "[^()]{1,120}"));
      ASIDES[base] = new RegExp(source.join("|"), "g");
    }
    return ASIDES[base];
  }
  var wordsIn = (s) => String(s).split(/[\s\uE0D0]+/).filter((w) => w && !CASE_WORD.test(w)).length;
  function tidy2(s) {
    return s.replace(/\s+/g, " ").replace(/\s+([,;.:!?،؛)])/g, "$1").replace(/\(\s+/g, "(").replace(/([,;،؛])(?:\s*[,;،؛])+/g, "$1").replace(/[,;،؛]\s*([.:!?])/g, "$1").replace(/([.:])\s*[,;،؛]/g, "$1").replace(/\.(?:\s*\.)+/g, ".").replace(/^[\s,;،؛]+/, "").replace(/[\s,;،؛]+$/, "").trim();
  }
  var Speaker = class {
    /**
     * caseSet: capitals whose lower-case twin also appears (F and f), said "grand F".
     * quantified: the formula follows "pour tout" / "for all" in the prose, so its first "∈"
     * reads "appartenant à" / "in" rather than a full clause.
     */
    constructor(L3, { caseSet = /* @__PURE__ */ new Set(), quantified = false, logic: logic2 = false, literal = false, shapes = false, words = false, network = false, bits = false, plain = false, glue = false, memory = false, vertices = false, proba = false, law = "", grammar = false } = {}) {
      this.grammar = grammar;
      this.proba = proba;
      this.law = law;
      this.memory = memory;
      this.vertices = vertices;
      this.plain = plain;
      this.glue = glue;
      this.bits = bits;
      this.network = network;
      this.L = L3;
      this.caseSet = caseSet;
      this.pendingQuant = quantified;
      this.logic = logic2;
      this.words = words;
      this.literal = literal;
      this.shapes = !!shapes && !!L3.shapes;
      this.writing = this.literal || this.shapes;
      this.inside = 0;
    }
    /** \text{si x ≥ 0}: said as in a sentence, the voices of a phone are silent on these signs. */
    typedSigns(v) {
      const L3 = this.L, SAY = SAID[L3.code === "fr" ? "fr" : "en"];
      let s = this.proba ? v : replaceMath(typedSums(v), (tex2) => ` ${latexToSpeech(tex2, L3.code, { caseSet: this.caseSet, literal: this.literal, logic: this.logic, shapes: this.shapes, plain: this.plain, glue: this.glue, bits: this.bits, vertices: this.vertices })} `);
      if (this.grammar) s = s.replace(/^(\s*[A-Z]\w*'*\s*)(?:→|->)/, (_, left) => `${left} ${L3.grammar.to} `);
      if (this.proba) s = s.replace(/[ \t]*(?:[→⟶]|->)[ \t]*/g, () => `, ${SAY.arrow}, `);
      else if (!this.shapes) s = this.network ? gluedArrows(s, L3, this.literal) : plainArrows(s, L3, { vertices: this.vertices, dictation: this.literal });
      s = s.replace(/\s*:=\s*/g, () => ` ${SAY.assign} `).replace(SMALL_AFTER_NAME, (all, pre, name, signs) => /[^⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]|^⁻$/.test(signs) ? `${pre}${name}${smallScripts(signs)}` : all).replace(COMPARED, (whole2, pre, all, at2, line) => pre === "/" && line[at2 - 1] === "<" ? whole2 : pre + all.replace(/\s*([<>])(=?)\s*/g, (__, c, eq) => ` ${this.w(eq ? c === "<" ? "le" : "ge" : c === "<" ? "lt" : "gt")} `));
      s = convertBareLatex(s, L3.code, { caseSet: this.caseSet, literal: this.literal, logic: this.logic, shapes: this.shapes, plain: this.plain, glue: this.glue, proba: this.proba, bits: this.bits });
      return replacePlainSymbols(s, this, L3.code).replace(/\s+/g, " ").replace(/^\s*,\s*|\s+(?=,)/g, "").trim();
    }
    /** What an argument (a root, an exponent, an index, between bars) says: see `opensRight`. */
    arg(nodes, ctx) {
      this.inside++;
      try {
        return this.seq(nodes, ctx);
      } finally {
        this.inside--;
      }
    }
    /** After an argument of more than a term: in a writing mode, where it ends; else a short pause. */
    closing(nodes, word) {
      const raised = nodes.some((x) => x.t === "script" && x.sup && x.sup.length);
      if (this.isSimple(nodes) && !(this.writing && raised)) return "";
      const loose = this.proba && nodes.some((x, i) => i > 0 && x.t === "sym" && (ADDITIVE.has(x.k) || x.k === "times" || x.k === "cdot"));
      return this.writing || loose ? `, ${this.w(word)},` : ",";
    }
    /** Said with its last term open: "X puissance N", "la racine carrée de X", "F de X". A "plus"
     *  right after would sound like part of it. */
    opensRight(n) {
      if (!n) return false;
      if (n.t === "sqrt" || n.t === "apply") return true;
      if (n.t === "fnapply") return !!n.arg;
      if (n.t === "group") return n.close === "|" || n.open === "‖" || n.open === "⟨";
      if (n.t !== "script" || !n.base || n.base.t === "fn" || n.base.t === "bigop" || n.base.t === "text" || n.base.t === "word") return false;
      if (n.base.t === "font" && n.base.k === "mathrm") return false;
      if (n.sup && n.sup.length) {
        const one = n.sup.length === 1 ? n.sup[0] : null;
        const letter = this.funcBase(n.base);
        const closed = isNum(n.sup, "2") || isNum(n.sup, "3") || isNegOne(n.sup) && !!letter && (/^[A-Z]$/.test(letter.letter) || FUNC_LETTERS.has(letter.letter)) || one && (one.t === "sym" || one.t === "group" || this.bareLetter(one) === "T" || one.t === "id" && one.v === "c");
        return !closed;
      }
      return !!n.sub && n.sub.length > 0 && !isNumOnly(n.sub) && n.base.t !== "group";
    }
    /** f⁽ⁿ⁾: the order between the brackets of an exponent, or null. */
    orderInBrackets(sup) {
      const g = sup && sup.length === 1 ? sup[0] : null;
      return g && g.t === "group" && g.open === "(" && g.close === ")" && g.body.length ? g.body : null;
    }
    /** O(n log n), o(x), Θ(n), Ω(n): a growth rate, said as a call, never as a product. */
    isGrowth(n, group) {
      if (splitTop(group.body, ",;").length !== 1 || !group.body.length) return false;
      return n.t === "id" && (n.v === "O" || n.v === "o") || n.t === "greek" && n.up && (n.k === "theta" || n.k === "omega");
    }
    /** (AB), [AB]: two points, so a line or a segment. */
    isTwoPoints(body) {
      return body.length === 2 && body.every((x) => x.t === "id" && /^[A-Z]$/.test(x.v));
    }
    /** Brackets around a sub-expression: "the quantity x + 1," — or, in dictation, both ends said. */
    wrapGroup(open, x, tplKey = "paren") {
      if (!this.writing) {
        if (!this.proba || open !== "[" || tplKey !== "paren") return this.tpl(tplKey, { x });
        return /entre (?:parenthèses|crochets|accolades)|the quantity|in (?:square brackets|braces)/.test(x) ? `${this.w("openBracket")} ${x} ${this.w("closeBracket")},` : `${this.tpl("inBrackets", { x })},`;
      }
      const [o, c] = open === "[" ? ["openBracket", "closeBracket"] : open === "{" ? ["openBrace", "closeBrace"] : ["openParen", "closeParen"];
      return this.unit(`${this.w(o)} ${x} ${this.w(c)},`);
    }
    /** \mathcal{C}, \mathscr{C}: a script capital. */
    isScriptLetter(x) {
      const core = x && x.t === "script" ? x.base : x;
      return !!core && core.t === "font" && (core.k === "mathcal" || core.k === "mathscr");
    }
    /** Something that is a set rather than a number: ℝ, 𝒞, an interval, (a, b) next to a ×. */
    isSetLike(x) {
      if (!x) return false;
      if (x.t === "interval") return true;
      if (x.t === "script") return this.isSetLike(x.base);
      if (x.t === "font") return ["mathbb", "Bbb", "mathds", "mathcal", "mathscr"].includes(x.k);
      return x.t === "group" && (x.open === "(" || x.open === "[" || x.open === "]") && splitTop(x.body, ",;").length === 2;
    }
    say(k) {
      return SAID[this.L.code === "fr" ? "fr" : "en"][k];
    }
    w(k) {
      return this.L.w[k] ?? ENGLISH.w[k] ?? k;
    }
    /** The word for a symbol: with "Symboles simples", also what it looks like ("appartient à (signe E arrondi)"). */
    sw(k) {
      if (k.startsWith("n.")) return this.L.negate(this.sw(k.slice(2)));
      if (k === "gets" && this.literal && !this.shapes) return this.say("leftArrow");
      return this.shapes && this.L.shapes.w[k] || this.w(k);
    }
    tpl(k, vars = {}) {
      let s = this.L.t[k] ?? ENGLISH.t[k] ?? "";
      if (this.proba && this.L.code === "fr") s = s.replace(/(^|[^\p{L}])de \{(\w+)\}/gu, (all, pre, name) => ELIDED.test(vars[name] ?? "") ? `${pre}d'{${name}}` : all);
      return s.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
    }
    // Δ and δ: the capital is said ("delta majuscule") to someone who writes, or when both appear
    greek(k, up = false) {
      const name = this.L.greek[k] ?? k;
      if (up && this.proba && k === "omega" && !this.writing && !this.shapes) return `${this.w("capital")} ${name}`;
      const g = up && (this.writing || this.caseSet.has("\\" + k)) ? this.tpl("greekCapital", { g: name }) : name;
      return this.shapes ? this.L.shapes.greek.replace("{g}", g) : g;
    }
    fnName(k) {
      return this.L.fn[k] ?? ENGLISH.fn[k] ?? k;
    }
    op(k) {
      return this.shapes && this.L.shapes.ops[k] || (this.L.ops[k] ?? ENGLISH.ops[k] ?? k);
    }
    // A lone lower-case "a" or "y" is read as a word by most voices; the capital is read as the letter.
    // When both F and f appear, the capital is said "grand F" / "capital F" so F' = f stays clear.
    letter(v) {
      if (v.length !== 1 || !isLetter2(v)) return v;
      const up = v.toUpperCase();
      if (v === up && this.caseSet.has(v)) return `${this.w("capital")} ${up}`;
      return this.plain && v !== up ? `${this.say("small")} ${up}` : up;
    }
    /** What is written in one go (a pair, the arguments of a call, a short fraction): no pause to write inside it. */
    unit(s) {
      if (!this.glue || !s) return s;
      const said2 = tidy2(s), end = /[,;]\s*$/.test(s) ? "," : "";
      return wordsIn(said2) <= 12 ? said2.replace(/ /g, GLUE) + end : s;
    }
    isAtom(x) {
      if (!x) return false;
      if (x.t === "num" || x.t === "id" || x.t === "greek" || x.t === "word" || x.t === "accent") return true;
      if (x.t === "sym") return NOUN_SYMS.has(x.k);
      if (x.t === "font" || x.t === "brace") return x.body.length <= 3 && x.body.every((y) => this.isAtom(y));
      if (x.t === "script") {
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
      const parts2 = splitTop(body, ",;");
      return parts2.every((p) => p.length && this.isSimple(p));
    }
    /** (i-1, c - p_i): several arguments, some of them calculations. */
    severalArgs(group) {
      const parts2 = group.t === "group" ? splitTop(group.body, ",;") : [];
      return parts2.length > 1 && parts2.every((p) => p.length) && parts2.some((p) => this.hasLooseOperator(p));
    }
    hasLooseOperator(body) {
      return body.some((x, i) => x.t === "sym" && (ADDITIVE.has(x.k) && i > 0 || RELATIONS2.has(x.k)));
    }
    funcBase(n) {
      if (!n) return null;
      if (n.t === "id") return { letter: n.v, primes: 0, inverse: false };
      if (n.t === "greek") return { letter: "\\" + n.k, primes: 0, inverse: false };
      if (this.grammar && n.t === "accent" && n.body.length === 1 && n.body[0].t === "greek" && n.body[0].k === "delta") return { letter: "\\delta", primes: 0, inverse: false, marked: true };
      if (n.t === "font" && n.body.length === 1 && n.body[0].t === "id") return { letter: n.body[0].v, primes: 0, inverse: false };
      if (n.t === "script" && n.base) {
        const b = this.funcBase(n.base);
        if (!b || n.base.t === "script") return null;
        const marked = !!n.sup && n.sup.length === 1 && n.sup[0].t === "sym" && ["star", "times", "ast", "plus", "minus"].includes(n.sup[0].k);
        if (this.orderInBrackets(n.sup) && DERIVED_LETTERS.has(b.letter)) return { letter: b.letter, primes: 1, inverse: false };
        if (n.sup && !isNegOne(n.sup) && !marked) return null;
        return { letter: b.letter, primes: n.primes, inverse: !!n.sup && !marked, marked };
      }
      return null;
    }
    /** V(2X + 1), σ(X + Y): the variance or the deviation of a random variable (V(1 + r) stays a product). */
    isMoment(n, group) {
      if (this.bareLetter(n) !== "V" && !(n.t === "greek" && n.k === "sigma" && !n.up)) return false;
      const random = (x) => !!x && (x.t === "id" && /^[A-Z]$/.test(x.v) || x.t === "script" && random(x.base) || x.t === "accent" && x.body.some(random));
      return group.body.some(random);
    }
    /** (f ∘ g)(x), (f ∘ g)'(x): a function between brackets, never a factor. */
    isComposed(n) {
      const g = n.t === "script" && !(n.sub && n.sub.length) && !(n.sup && n.sup.length && !isNegOne(n.sup)) ? n.base : n;
      return !!g && g.t === "group" && g.open === "(" && g.body.length > 2 && g.body.slice(1, -1).some((x) => x.t === "sym" && x.k === "circ");
    }
    isCall(n, group) {
      if (this.isGrowth(n, group) || this.isMoment(n, group) || this.isComposed(n)) return true;
      if (this.proba && n.t === "script" && !(n.sub && n.sub.length) && isNum(n.sup || [], "2") && (/^[EV]$/.test(this.bareLetter(n.base) || "") || n.base && n.base.t === "greek" && n.base.k === "sigma")) return true;
      if (this.proba && n.t === "id" && /^[a-z]$/.test(n.v) && group.body.length === 3 && isNum([group.body[0]], "1") && group.body[1].t === "sym" && group.body[1].k === "minus" && group.body[2].t === "id" && group.body[2].v === n.v) return false;
      const info = this.funcBase(n);
      if (!info) return false;
      if (this.grammar && /^\\delta$/i.test(info.letter)) return true;
      if (splitTop(group.body, ",;").some((p) => p.length === 1 && isSet(p[0]))) return true;
      if (info.primes || info.inverse || info.marked || FUNC_LETTERS.has(info.letter)) return true;
      if (this.isScriptLetter(n)) return true;
      if (this.severalArgs(group)) return true;
      return this.isSimpleContent(group.body) && group.body.length > 0;
    }
    /** A word-like name used as a function: \text{Var}, \mathrm{pgcd}, or capitals typed as PGCD. */
    isNamedFunction(n) {
      if (!n) return false;
      if (n.t === "text") return /^[A-Za-zÀ-ÿ]{2,}$/.test(n.v.trim()) && !LINK_TEXT.test(n.v.trim()) || this.grammar && /^(?:epsilon|E)(?:-| (?:tiret|dash) )/.test(n.v.trim());
      if (n.t === "word") return /^[A-Z]{2,}$/.test(n.v);
      if (n.t === "font" && ["mathrm", "mathit", "mathsf", "operatorname"].includes(n.k)) return n.body.length >= 2 && n.body.every((x) => x.t === "id");
      return false;
    }
    /** X ∼ B(n, p), X ↪ N(μ, σ²): the probability-distribution notation. */
    lawLetter(n) {
      const base = n && n.t === "font" && n.body.length === 1 && n.body[0].t === "id" ? n.body[0] : n;
      return base && base.t === "id" && "BNUEPGH".includes(base.v) && base.v.length === 1 ? base.v : null;
    }
    /** The law after ∼ or ⇝: a letter, or its name in short (\text{Bin}, \text{Poiss}, \mathrm{Bern}). */
    lawName(n) {
      if (!n) return null;
      const name = n.t === "text" || n.t === "word" ? n.v.trim() : n.t === "font" && n.body.length > 1 && n.body.every((x) => x.t === "id") ? n.body.map((x) => x.v).join("") : "";
      const known = name && LAW_NAMES.find(([re]) => re.test(name));
      return known ? known[1] : this.lawLetter(n);
    }
    /** 1, 4, 5: only whole numbers (the minterms of a Boolean function). */
    isNumberList(g) {
      return !!g && g.t === "group" && g.open === "(" && g.close === ")" && g.body.length > 0 && splitTop(g.body, ",;").every((p) => p.length === 1 && p[0].t === "num" && /^\d+$/.test(p[0].v));
    }
    /** An event or a random variable: A, A_1, \overline{A}, \text{pile}. */
    isEvent(x) {
      return !!x && (x.t === "text" || x.t === "id" && /^[A-Z]$/.test(x.v) || x.t === "script" && this.isEvent(x.base) || ["accent", "group", "brace"].includes(x.t) && x.body.some((y) => this.isEvent(y)));
    }
    /** 𝔼[X], V[X], P[X = 1]: the square brackets of a call. */
    callBrackets(f, nx) {
      const box = nx && nx.t === "script" ? nx.base : nx;
      if (!box || box.t !== "group" || box.open !== "[" || box.close !== "]") return nx;
      if (!/^[EVP]$/.test(this.bareLetter(f) || "") && !this.isNamedFunction(f)) return nx;
      if (splitTop(box.body, ",;").length > 1 || !box.body.some((x) => this.isEvent(x))) return nx;
      const round = { ...box, open: "(", close: ")" };
      return nx === box ? round : { ...nx, base: round };
    }
    /** P(A/B): "A sachant B"; P(X = 1/2) stays a number. */
    slashGiven(g) {
      const over = g.t === "group" ? g.body.map((x, i) => x.t === "sym" && x.k === "over" ? i : -1).filter((i) => i >= 0) : [];
      if (over.length !== 1 || !this.isEvent(g.body[0]) || !this.isEvent(g.body[over[0] + 1])) return g;
      return { ...g, body: g.body.map((x, i) => i === over[0] ? { t: "bar" } : x) };
    }
    /** |Ω|, and in probability |A|, |A ∩ B|: how many elements. */
    isCardinal(body) {
      const set = (x) => !!x && (x.t === "greek" && x.k === "omega" && !!x.up || this.proba && (x.t === "id" && /^[A-K]$/.test(x.v) || x.t === "script" && !(x.sup && x.sup.length) && set(x.base) || x.t === "accent" && x.k === "bar" && x.body.length === 1 && set(x.body[0])));
      return body.length % 2 === 1 && body.every((x, i) => i % 2 ? x.t === "sym" && (x.k === "cap" || x.k === "cup") : set(x));
    }
    /** a ≤ X ≤ b, 0 < p < 1: the signs of a chain, said without "est". */
    chains(list3) {
      const chain = /* @__PURE__ */ new Set();
      let last = -1;
      list3.forEach((x, i) => {
        if (x.t === "sym" && /^(?:lt|gt|le|ge)$/.test(x.k)) {
          if (last >= 0) chain.add(last).add(i);
          last = i;
        } else if (x.t === "punct" || x.t === "text" || x.t === "bar" || x.t === "sym" && (RELATIONS2.has(x.k) || /^(?:and|or|land|lor|cap|cup|mid)$/.test(x.k))) last = -1;
      });
      return chain;
    }
    /** = 7/9 ≈ 0,78 ≠ 1: only the first sign of a row is a verb — "égale 7 sur 9, environ égal à 0,78, différent de 1". */
    laterSigns(list3, chained) {
      const later = /* @__PURE__ */ new Set();
      let first = false;
      list3.forEach((x, i) => {
        const stated = x.t === "sym" && STATED.has(x.k);
        if (stated && first && !chained.has(i)) later.add(i);
        if (stated || x.t === "sym" && x.k === "equals") first = true;
        else if (x.t === "punct" || x.t === "bar" || x.t === "text" && !(endsNumber(list3[i - 1]) && this.unitWords(x.v)) || x.t === "sym" && (RELATIONS2.has(x.k) || /^(?:and|or|land|lor|mid)$/.test(x.k))) first = false;
      });
      return later;
    }
    /** The term before list[i] is a product (0,5 × 0,02 + …); before a sign, the end of a sum of products. */
    endsProduct(list3, i) {
      const sign2 = ADDITIVE.has(list3[i].k);
      let times = false, sum = false;
      for (let j = i - 1; j >= 0; j--) {
        const x = list3[j];
        if (x.t === "punct") break;
        if (x.t !== "sym") continue;
        if (RELATIONS2.has(x.k)) break;
        if (ADDITIVE.has(x.k)) {
          if (sign2) break;
          sum = true;
        } else if (x.k === "times" || x.k === "cdot") times = true;
      }
      return times && (sign2 || sum);
    }
    /** C_n^k, A_5^2, C_{n-1}^{k-1}: combinations or arrangements — not A_1^2, nor the complement A_1^c. */
    isCombination(n) {
      const base = n && n.t === "script" ? n.base : null, below = n && n.sub, above = n && n.sup;
      if (!base || base.t !== "id" || !/^[AC]$/.test(base.v) || n.primes || !below || !below.length || !above || !above.length) return false;
      if (isNumOnly(below) && isNumOnly(above)) return Number(above[0].v) <= Number(below[0].v);
      if (below.length === 1 && above.length === 1) {
        return (below[0].t === "id" || below[0].t === "num") && (above[0].t === "id" && !/^[cT]$/.test(above[0].v) || this.proba && below[0].t === "id" && above[0].t === "num");
      }
      return this.isCount(below) && this.isCount(above) && !(isNumOnly(below) && Number(below[0].v) < 2);
    }
    restructure(nodes) {
      const merged = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (n.t === "id" && /[A-Z]/.test(n.v)) {
          let j = i;
          while (j < nodes.length && nodes[j].t === "id" && /^[A-Z]$/.test(nodes[j].v)) j++;
          const after = nodes[j];
          if (j - i >= 2 && after && after.t === "group" && after.open === "(") {
            merged.push({ t: "word", v: nodes.slice(i, j).map((x) => x.v).join("") });
            i = j - 1;
            continue;
          }
        }
        if (n.t === "sym" && n.k === "colon" && nodes[i + 1] && nodes[i + 1].t === "sym" && nodes[i + 1].k === "equals") {
          merged.push(sym("assign"));
          i++;
          continue;
        }
        merged.push(n);
      }
      nodes = merged;
      const equivAt = nodes.findIndex((x) => x.t === "sym" && (x.k === "equiv" || x.k === "n.equiv"));
      if (equivAt >= 0) {
        const congruent = sym(nodes[equivAt].k === "equiv" ? "congruent" : "n.congruent");
        const last = nodes[nodes.length - 1];
        const hasMod = nodes.some((x) => x.t === "sym" && x.k === "mod" || x.t === "brace" && x.body.some((y) => y.t === "sym" && y.k === "mod"));
        if (last && last.t === "group" && last.open === "[" && nodes.length - 1 > equivAt + 1 && this.isSimpleContent(last.body)) {
          nodes = [...nodes.slice(0, -1), sym("mod"), ...last.body];
          nodes[equivAt] = congruent;
        } else if (hasMod) {
          nodes = nodes.slice();
          nodes[equivAt] = congruent;
        }
      }
      const upright = (x) => x && (x.t === "font" && x.k === "mathrm");
      const chemistry = nodes.filter(upright).length >= 2;
      const out = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const prev = out[out.length - 1];
        const startsOperand = !prev || prev.t === "punct" || prev.t === "text" || prev.t === "sym" && !NOUN_SYMS.has(prev.k);
        if (n.t === "sym" && n.k === "minus" && startsOperand && nodes[i + 1]) {
          out.push(sym("neg"));
          continue;
        }
        if (n.t === "font" && (n.k === "mathcal" || n.k === "mathscr")) {
          const law = this.lawLetter(n);
          const g = nodes[i + 1];
          if (law && g && g.t === "group" && (g.open === "(" || g.open === "[") && this.isLawArgs(g.body, law === "H" ? 3 : 2)) {
            out.push({ t: "law", letter: law, args: g, bare: true });
            i += 1;
            continue;
          }
        }
        if (n.t === "sym" && (n.k === "sim" || n.k === "hook" || n.k === "leadsto")) {
          const next2 = nodes[i + 1];
          const under = next2 && next2.t === "script" && next2.sub && next2.sub.length === 1 && !next2.sup && this.lawName(next2.base) === "U" ? next2.sub[0] : null;
          const law = under ? "U" : this.lawName(next2);
          const g = under || nodes[i + 2];
          if (law && g && g.t === "group" && (g.open === "(" || g.open === "[" || law === "U" && (g.open === "{" || g.open === "⟦" || g.open === "]"))) {
            out.push({ t: "law", letter: law, args: g, mark: n.over && n });
            i += under ? 1 : 2;
            continue;
          }
        }
        if (n.t === "sym" && (n.k === "approx" || n.k === "to")) {
          const next2 = nodes[i + 1], g = nodes[i + 2];
          const law = next2 && next2.t !== "id" && !(next2.t === "font" && !this.isScriptLetter(next2) && next2.body.length < 2) ? this.lawName(next2) : null;
          if (law && g && g.t === "group" && g.open === "(" && this.isLawArgs(g.body, law === "H" ? 3 : 2)) {
            out.push({ t: "law", letter: law, args: g, mark: n.over && n, by: n.k === "to" ? "tendsTo" : prev && prev.t === "law" ? "approxIs" : "approxFollows" });
            i += 2;
            continue;
          }
        }
        const total = n.t === "bigop" ? n.k : n.t === "greek" && n.k === "sigma" && n.up ? "sum" : n.t === "greek" && n.k === "pi" && n.up ? "prod" : "";
        if (total === "sum" || total === "prod") {
          const letter = nodes[i + 1] && nodes[i + 1].t === "id" ? nodes[i + 1].v : "";
          if (letter === (total === "sum" ? "m" : "M") && this.isNumberList(nodes[i + 2])) {
            out.push({ t: "terms", k: total, letter, args: nodes[i + 2] });
            i += 2;
            continue;
          }
          if (n.t === "bigop" && this.isNumberList(nodes[i + 1]) && splitTop(nodes[i + 1].body, ",;").length > 1) {
            out.push({ t: "terms", k: total, letter: "", args: nodes[i + 1] });
            i += 1;
            continue;
          }
        }
        if (n.t === "sym" && n.k === "colon" && prev && /^(?:id|greek)$/.test((prev.t === "script" && prev.base ? prev.base : prev).t)) {
          const to = nodes.findIndex((x, k) => k > i && x.t === "sym" && x.k === "to" && !x.over);
          if (to > i + 1 && to < nodes.length - 1) {
            out.push({ t: "signature", from: nodes.slice(i + 1, to), to: nodes.slice(to + 1) });
            i = nodes.length;
            continue;
          }
        }
        if (n.t === "sym" && ["cdot", "times", "and", "wedge"].includes(n.k) && this.isVector(prev) && this.isVector(nodes[i + 1])) {
          out.push(sym(n.k === "cdot" ? "dotProduct" : "crossProduct"));
          continue;
        }
        if (chemistry && n.t === "sym" && n.k === "to") {
          out.push(n.over ? { ...n, k: "yields" } : sym("yields"));
          continue;
        }
        const isFn = n.t === "fn" || n.t === "script" && n.base && n.base.t === "fn";
        if (isFn) {
          let j = i + 1, arg = null;
          const nx2 = nodes[j];
          if (nx2 && (nx2.t === "group" || nx2.t === "script" && nx2.base && nx2.base.t === "group")) {
            arg = [nx2];
            j++;
          } else {
            const run = [];
            while (j < nodes.length && this.isArgOperand(nodes[j])) {
              const cand = nodes[j], g = nodes[j + 1];
              if (g && g.t === "group" && g.open === "(" && g.close === ")" && this.isCall(cand, g)) {
                run.push({ t: "apply", f: cand, arg: g });
                j += 2;
                continue;
              }
              run.push(nodes[j++]);
            }
            if (run.length) arg = run;
          }
          out.push({ t: "fnapply", fn: n, arg });
          i = j - 1;
          continue;
        }
        const nx = this.callBrackets(n, nodes[i + 1]);
        if (nx && nx.t === "group" && nx.open === "(" && nx.close === ")" && (this.isCall(n, nx) || this.isNamedFunction(n))) {
          out.push({ t: "apply", f: n, arg: nx });
          i++;
          continue;
        }
        if (nx && nx.t === "script" && nx.sup && nx.sup.length && !nx.sub && !nx.primes && this.isPowerOfCall(n, nx)) {
          out.push({ t: "apply", f: n, arg: nx.base, sup: nx.sup });
          i++;
          continue;
        }
        if (n.t === "frac" && prev && prev.t === "num" && isNumOnly(n.n) && isNumOnly(n.d)) out.push(sym("mixedAnd"));
        out.push(n);
      }
      return out;
    }
    /** E(X)², P(A)ⁿ, \\mathrm{Var}(X)²: a function that was called, then raised to a power (not a(b)², a product). */
    isPowerOfCall(f, powered) {
      const g = powered.base, up = powered.sup[0];
      if (!g || g.t !== "group" || g.open !== "(" || g.close !== ")") return false;
      if (up.t === "sym" && !isSign(up)) return false;
      if (powered.sup.length === 1 && up.t === "id" && (up.v === "T" || up.v === "c")) return false;
      if (this.isNamedFunction(f)) return true;
      if (this.isMoment(f, g)) return true;
      const info = this.funcBase(f);
      if (info && info.letter.startsWith("\\") && g.body.length === 1 && g.body[0].t === "id" && /^[A-Z]$/.test(g.body[0].v)) return true;
      return !!info && (FUNC_LETTERS.has(info.letter) || /^[A-Z]$/.test(info.letter) || this.isScriptLetter(f)) && this.isCall(f, g);
    }
    /** (n ; p), (μ ; σ²), (λ): parameters of a distribution — not a set like 𝒫(E), the parts of E. */
    isLawArgs(body, most = 2) {
      const parts2 = splitTop(body, ",;");
      if (!parts2.length || parts2.length > most || parts2.some((p) => !p.length)) return false;
      const setLike = (x) => !!x && (x.t === "id" && /^[A-Z]$/.test(x.v) || x.t === "accent" || x.t === "font" && ["mathbb", "Bbb", "mathds", "mathcal", "mathscr"].includes(x.k) || x.t === "script" && setLike(x.base));
      return !parts2.some((p) => p.some(setLike));
    }
    /** 20 °C: a degree sign (alone or as an exponent) right before the C. */
    isDegreeMark(x) {
      if (!x) return false;
      if (x.t === "sym" && x.k === "degrees") return true;
      return x.t === "script" && !!x.sup && x.sup.length === 1 && x.sup[0].t === "sym" && (x.sup[0].k === "circ" || x.sup[0].k === "degrees");
    }
    /** The single letter written by a node (C, \mathrm{C}, \text{C}), or null. */
    bareLetter(x) {
      if (!x) return null;
      if (x.t === "id" && x.v.length === 1) return x.v;
      if (x.t === "text" && /^\s*[A-Za-z]\s*$/.test(x.v)) return x.v.trim();
      if (x.t === "font" && x.body.length === 1 && x.body[0].t === "id") return x.body[0].v;
      return null;
    }
    /** [H₃O⁺]: square brackets around a chemical species mean its concentration. */
    isSpecies(x) {
      if (!x) return false;
      if (x.t === "font" && x.k === "mathrm") return true;
      return x.t === "script" && !!x.base && x.base.t === "font" && x.base.k === "mathrm";
    }
    /** Its spoken form ends inside an argument or an exponent ("ln de x", "e puissance x"), so a
     *  following "sur …" would sound like part of it: ln x / x, e^x / x, f(x) / 2. */
    opensToTheRight(nodes) {
      if (!nodes || !nodes.length) return false;
      if (nodes.some((x) => x.t === "fn" || x.t === "script" && x.base && x.base.t === "fn")) return true;
      const last = nodes[nodes.length - 1];
      if (last.t === "group" && last.open === "(" && nodes.length >= 2 && this.isCall(nodes[nodes.length - 2], last)) return true;
      return last.t === "script" && !!last.sup && last.sup.length > 0 && !isNum(last.sup, "2") && !isNum(last.sup, "3") && !(last.sup.length === 1 && last.sup[0].t === "sym");
    }
    /** Cu²⁺, \mathrm{Na^+}: ends with an ionic charge written as a superscript sign. */
    endsWithCharge(x) {
      if (!x) return false;
      if (x.t === "font" || x.t === "brace") return this.endsWithCharge(x.body[x.body.length - 1]);
      if (x.t !== "script" || !x.sup || !x.sup.length) return false;
      const last = x.sup[x.sup.length - 1];
      return last.t === "sym" && (last.k === "plus" || last.k === "minus");
    }
    isVector(x) {
      if (!x) return false;
      if (x.t === "accent" && x.k === "vec") return true;
      return x.t === "script" && !!x.base && x.base.t === "accent" && x.base.k === "vec";
    }
    isArgOperand(x) {
      if (["num", "id", "greek", "frac", "sqrt", "accent", "font", "brace", "binom", "word"].includes(x.t)) return true;
      if (x.t === "sym") return x.k === "infty";
      if (x.t === "script") return !!x.base && x.base.t !== "fn" && x.base.t !== "bigop" && this.isArgOperand(x.base);
      return false;
    }
    isOperand(x) {
      if (["num", "id", "greek", "frac", "sqrt", "group", "brace", "accent", "font", "binom", "apply", "word"].includes(x.t)) return true;
      if (x.t === "script") return !!x.base && x.base.t !== "bigop" && x.base.t !== "fn" && x.base.t !== "bar";
      return false;
    }
    spokenParens(x) {
      if (x.t === "script" && x.base) return this.spokenParens(x.base);
      return x.t === "group" && (x.open === "(" || x.open === "[") && !this.isSimpleContent(x.body);
    }
    /** Where a power or a root ends, before "fois": said to someone who writes, else a pause. */
    endOf(x) {
      if (!this.writing || this.isCombination(x)) return ",";
      if (x.t === "sqrt") return this.isSimple(x.body) ? `, ${this.w("endRoot")},` : ",";
      return x.sup && x.sup.length && this.isSimple(x.sup) ? `, ${this.w("endExponent")},` : ",";
    }
    /** In probability, 2/5 × 3 and 1/λ + 3: a pause says where the fraction ends ("un demi" ends by itself). */
    endsFraction(x) {
      return !!this.proba && (x.t === "frac" && !this.namedFraction(x) || x.t === "script" && this.isCombination(x));
    }
    /** (5/3)M: a fraction followed by its factor. */
    fractionTimes(list3, i) {
      const f = list3[i], n = list3[i + 1];
      return !!f && f.t === "frac" && !!n && n.t !== "sym" && this.product(f, n) === `, ${this.w("times")}`;
    }
    /** (4/3)M − 1: the term before the sign is a fraction and its factor, not 4/3 times (M − 1). */
    endsFractionTimes(list3, i) {
      for (let k = i - 2; k >= 0 && list3[k + 1].t !== "sym"; k--) if (this.fractionTimes(list3, k)) return true;
      return false;
    }
    // the word (if any) to say between two adjacent factors
    joiner(prev, n, integral = false) {
      const said2 = this.product(prev, n, integral);
      if (!this.words) return said2;
      return said2 || prev.t === "script" && prev.sup && prev.sup.length && this.isOperand(n) ? "," : "";
    }
    product(prev, n, integral = false) {
      const endsWithCall = prev.t === "apply" || prev.t === "fnapply" && !!prev.arg;
      const differential = n.t === "id" && n.v === "d" || n.t === "font" && n.body.length === 1 && n.body[0].t === "id" && n.body[0].v === "d";
      if (differential && prev.t === "frac" && (this.writing || this.proba)) return ",";
      if (differential && integral && (this.writing || this.proba)) return this.writing && this.opensRight(prev) ? this.endOf(prev) : ",";
      if (differential && integral && this.spokenParens(prev)) return ",";
      const bracketed = (x) => x.t === "group" && x.open === "(" && x.body.length === 1 && x.body[0].t === "num";
      if (bracketed(n) && (bracketed(prev) || prev.t === "num") || bracketed(prev) && n.t === "num") return this.w("times");
      if (endsWithCall && !differential && (this.isOperand(n) || n.t === "fnapply")) return this.w("times");
      const big = n.t === "bigop" || n.t === "script" && n.base && n.base.t === "bigop";
      if (big && (this.isOperand(prev) || endsWithCall)) return this.w("times");
      if (prev.t === "script" && this.opensRight(prev) && !differential && (this.isOperand(n) || n.t === "fnapply") && !(n.t === "font" && n.k === "mathrm")) {
        return (this.inside && !this.writing ? "" : this.writing && prev.sup && prev.sup.length ? `${this.endOf(prev)} ` : ", ") + this.w("times");
      }
      if (prev.t === "sym" && prev.k === "factorial" && this.isOperand(n)) return this.w("times");
      const factor = (x) => x.t === "id" ? x.v !== "d" : x.t === "script" && !!x.base && ["id", "greek", "num", "group", "font"].includes(x.base.t);
      if (this.proba && factor(prev) && (n.t === "apply" || n.t === "script" && prev.t === "script" && n.sub && n.sub.length && factor(n))) return this.w("times");
      const plainFraction = prev.t === "frac" && !this.derivative(prev) && !this.namedFraction(prev);
      if (plainFraction && n.t === "fnapply") return ", " + this.w("times");
      if (!this.isOperand(prev) || !this.isOperand(n)) return "";
      if (this.isCombination(prev)) return ", " + this.w("times");
      if (plainFraction && this.spokenParens(n)) return ", " + this.w("times");
      if (prev.t === "sqrt" && this.spokenParens(n)) return `, ${this.proba && !this.writing ? `${this.w("endRoot")}, ` : ""}${this.w("times")}`;
      if (this.spokenParens(n) || this.spokenParens(prev)) return this.w("times");
      const numeric = (x) => x.t === "num" || x.t === "group" && x.body.length === 1 && x.body[0].t === "num";
      if (n.t === "script" && n.base && numeric(n.base) && n.sup && n.sup.length && !(n.sub && n.sub.length)) return this.w("times");
      if (n.t === "frac") return this.w("times");
      if (prev.t === "frac" && n.t === "frac") return this.w("times");
      if (prev.t === "binom") return ", " + this.w("times");
      if (n.t === "sqrt") return this.w("times");
      if (prev.t === "sqrt") return ", " + this.w("times");
      if (prev.t === "frac" && !differential && !(n.t === "font" && n.k === "mathrm") && !this.derivative(prev) && !this.namedFraction(prev)) return ", " + this.w("times");
      return "";
    }
    /** The [5] of M[2][5], the [i] of T[i]; not [H₃O⁺] nor an interval. */
    isIndexed(list3, i) {
      const n = list3[i];
      if (!isBracket(n) || this.isSpecies(n.body[0])) return false;
      const counted = !this.isSimpleContent(n.body);
      if (counted && !(n.body.some((x) => x.t === "id") && splitTop(n.body, ",").every((p) => p.length && p.every((x) => x.t === "num" || x.t === "id" && /^[a-z]$/.test(x.v) || x.t === "script" && x.base && x.base.t === "id" && /^[a-z]$/.test(x.base.v) && !(x.sup && x.sup.length) || x.t === "sym" && ADDITIVE.has(x.k))))) return false;
      let at2 = i - 1;
      while (at2 >= 0 && isBracket(list3[at2])) at2--;
      const name = list3[at2];
      if (!name || !(name.t === "id" || name.t === "word" || name.t === "text" && /[A-Za-z]$/.test(name.v) || name.t === "font" && !this.isSpecies(name) || name.t === "script" && name.base && name.base.t === "id")) return false;
      if (counted && at2 === i - 1 && !isBracket(list3[i + 1]) && !(this.vertices || name.t === "word" || name.t === "text" || name.t === "id" && /^[A-Z]$/.test(name.v) && n.body.every((x) => x.t !== "id" || /[h-n]/.test(x.v)))) return false;
      return this.writing || this.vertices || counted || at2 < i - 1 || isBracket(list3[i + 1]) || name.t === "id" && !/[UCL]/.test(name.v) && (splitTop(n.body, ",").length > 1 || n.body.length === 1 && (n.body[0].t === "num" || n.body[0].t === "id" && /^[a-z]$/.test(n.body[0].v)));
    }
    seq(nodes, ctx = {}) {
      const list3 = this.restructure(nodes || []);
      const parts2 = [];
      let run = 0;
      const capital = (x) => {
        const y = x && x.t === "script" ? x.base : x;
        return y && y.t === "id" && /^[A-Z]$/.test(y.v) ? y.v : "";
      };
      let sum = null;
      let integral = false;
      let quant = false;
      const isQuant = (x) => !!x && x.t === "sym" && QUANTIFIERS.has(x.k);
      const chained = this.chains(list3), later = this.laterSigns(list3, chained);
      for (let i = 0; i < list3.length; i++) {
        const n = list3[i], prev = list3[i - 1];
        if (n.t === "group" && (n.open === "[" || n.open === "(") && prev && isQuant(list3[i - 2]) && (prev.t === "id" || prev.t === "greek" || prev.t === "script")) {
          const body = this.seq(n.body);
          parts2.push(",", this.writing ? this.wrapGroup(n.open, body) : body);
          quant = false;
          continue;
        }
        if (isBraceComma(n) && prev && list3[i + 1] && [prev, list3[i + 1]].every((x) => x.t === "num" || x.t === "id")) {
          parts2.push(this.say("comma"));
          continue;
        }
        if (this.isIndexed(list3, i)) {
          parts2.push(`${this.w("openBracket")} ${this.arg(n.body)} ${this.w("closeBracket")}${isBracket(list3[i + 1]) ? "" : ","}`);
          continue;
        }
        if (prev && ["int", "iint", "iiint"].includes((prev.t === "script" && prev.base ? prev.base : prev).k)) integral = true;
        if (prev) {
          const j = this.joiner(prev, n, integral);
          if (j) parts2.push(i > 2 && list3[i - 2].t === "sym" && ADDITIVE.has(list3[i - 2].k) && this.fractionTimes(list3, i - 1) ? j.replace(/^, /, "") : j);
        }
        if (this.proba && prev) {
          const after = list3[i + 1];
          if (n.t === "sym" && n.k === "dots" && after) {
            if (prev.t === "punct" && after.t === "punct" && i + 2 < list3.length && !list3.slice(i + 2).some((x) => x.t === "punct")) {
              parts2.push(`${this.sw("dots")} ${this.say("upTo")}`);
              i++;
              continue;
            }
            if (prev.t === "sym" && after.t === "sym") {
              parts2.push(",", this.sw("dots"), ",");
              continue;
            }
          }
          if (this.L.code === "fr" && this.spokenParens(n) && parts2.length && (prev.t === "bigop" || prev.t === "script" && prev.base && prev.base.t === "bigop")) {
            parts2.push(parts2.pop().replace(/ de$/, ","));
          }
          const set = n.t === "script" ? n.base : n;
          if (prev.t === "sym" && prev.k === "equals" && set && set.t === "font" && /^(?:mathbb|Bbb|mathds)$/.test(set.k) && !this.shapes) parts2.push(this.say("setOf"));
        }
        if (later.has(i)) parts2.push(",");
        if (isQuant(n)) quant = true;
        else if (n.t === "punct") quant = false;
        let local = { ...ctx, prev, next: list3[i + 1], chained: chained.has(i), later: later.has(i) };
        const qualifies = n.t === "sym" && (n.k === "in" || n.k === "notin" || ADJ_RELATIONS.has(n.k)) || n.t === "law" && !n.bare;
        if (qualifies && (quant || this.pendingQuant)) {
          local = { ...local, inSetHead: !quant && this.pendingQuant === "let" ? "let" : true };
          quant = false;
          this.pendingQuant = false;
        }
        if (prev && n.t === "sym" && this.endsWithCharge(prev)) parts2.push(",");
        if (prev && this.proba && n.t === "sym" && (!this.inside || this.writing)) {
          const slashed = i > 2 && list3[i - 2].t === "sym" && list3[i - 2].k === "over" && (ADDITIVE.has(n.k) || n.k === "times" || n.k === "cdot");
          if (slashed || (ADDITIVE.has(n.k) || n.k === "equals" || STATED.has(n.k)) && this.endsProduct(list3, i)) parts2.push(",");
        }
        if (prev && n.t === "sym" && ADDITIVE.has(n.k) && (this.opensRight(prev) || this.endsFraction(prev) || this.endsFractionTimes(list3, i)) && (!this.inside || this.writing)) parts2.push(",");
        if (prev && n.t === "sym" && (n.k === "times" || n.k === "cdot" || n.k === "div" || n.k === "over" && this.literal && prev.t === "sqrt") && ((prev.t === "sqrt" || prev.t === "script") && this.opensRight(prev) || this.endsFraction(prev)) && (!this.inside || this.writing)) parts2.push(this.endOf(prev));
        if (!this.logic) {
          const big = n.t === "script" && n.base && n.base.t === "bigop" ? n.base.k : n.t === "bigop" ? n.k : "";
          if (big) sum = big === "sum" || big === "prod" ? { at: i, k: big } : null;
          else if (n.t === "sym" && RELATIONS2.has(n.k)) sum = null;
          else if (sum && n.t === "sym" && ADDITIVE.has(n.k) && i > sum.at + 1) {
            parts2.push(this.literal || this.proba ? `, ${this.say(sum.k === "sum" ? "endSum" : "endProd")},` : ",");
            sum = null;
          }
        }
        if (i > 0 && n.t === "sym" && ADDITIVE.has(n.k) && this.fractionTimes(list3, i + 1)) parts2.push(",");
        const scale = this.isDegreeMark(prev) ? this.bareLetter(n) : null;
        if (scale === "C" || scale === "F") {
          parts2.push(scale === "C" ? "Celsius" : "Fahrenheit");
          continue;
        }
        if (n.t === "greek" && n.k === "mu" && !n.up && endsNumber(prev)) {
          const unit = this.bareLetter(list3[i + 1]);
          const said2 = unit && this.unitWords("µ" + unit, { count: prev.t === "num" ? prev.v : null });
          if (said2) {
            parts2.push(said2);
            i++;
            continue;
          }
        }
        let s = this.node(n, local);
        if (this.logic && this.writing && !this.plain && !this.shapes && n.t === "apply" && n.f.t === "id" && /^[a-z]$/.test(n.f.v)) s = `${this.say("small")} ${s}`;
        if (capital(n)) {
          let to = i + 1;
          while (list3[to - 1].t === "id" && capital(list3[to])) to++;
          const letters = list3.slice(i, to).map(capital);
          const short = this.proba && !this.inside && i === 0 && list3[to] && list3[to].t === "sym" && RELATIONS2.has(list3[to].k);
          if (to - i > 1 && (short || letters.some((c) => this.caseSet.has(c)))) {
            if (letters.length > 2 && list3[to - 1].t === "id") {
              parts2.push(`${this.say("allCaps")} ${letters.join(" ")}${list3[to] && ["id", "script", "apply"].includes(list3[to].t) ? "," : ""}`);
              i = to - 1;
              continue;
            }
            run = Math.max(run, to);
          }
        }
        if (i < run && capital(n) && !this.caseSet.has(capital(n))) s = `${this.w("capital")} ${s}`;
        if (s) parts2.push(s);
      }
      return tidy2(parts2.join(" "));
    }
    node(n, ctx = {}) {
      switch (n.t) {
        case "num":
          return this.bits && (SURE_BITS.test(n.v) || this.bits === "all" && /^[01]{3,}$/.test(n.v)) ? sayBits(n.v) : this.L.decimalComma ? n.v.replace(".", ",") : n.v;
        case "id":
          return this.letter(n.v);
        case "greek":
          if (n.k === "omega" && n.up && endsNumber(ctx.prev)) return this.unitWords("Ω", { count: ctx.prev.t === "num" ? ctx.prev.v : null }) || this.greek(n.k, true);
          return this.greek(n.k, n.up);
        case "word":
          return n.v;
        case "text": {
          const unit = endsNumber(ctx.prev) ? this.unitWords(n.v, { count: ctx.prev.t === "num" ? ctx.prev.v : null }) : null;
          return unit || (TYPED_SIGNS.test(n.v) ? this.typedSigns(n.v) : n.v.trim());
        }
        case "law": {
          const parts2 = splitTop(n.args.body, ",;").map((p) => this.seq(p)).filter(Boolean);
          let args = parts2.length > 2 ? `${parts2.slice(0, -1).join(", ")} ${this.w("and")} ${parts2[parts2.length - 1]}` : parts2.join(` ${this.w("and")} `);
          let law = n.letter === "B" && parts2.length === 1 ? "Bern" : n.letter;
          const inner = n.args.body.length === 1 && n.args.body[0].t === "group" ? n.args.body[0] : n.args;
          if (law === "U" && inner.open !== "(") {
            law = "Uon";
            args = this.group(inner).replace(/,\s*$/, "");
          }
          if (n.bare) {
            const lead = !ctx.prev ? this.law : ctx.prev.t === "text" ? lawLead(ctx.prev.v) : "", named2 = this.tpl("law" + law, { args });
            const params = this.tpl(parts2.length > 1 ? "lawParams" : "lawParam", { args });
            if (lead === "verb" || lead === "is") return `${named2},`;
            if (lead === "loi" && /^la loi /.test(named2)) return `${named2.slice(7)},`;
            if (lead === "name" && !this.writing) return `${law === "Uon" ? named2.replace(/^.*?(?= (?:sur|on|over) )/, "").trim() : params},`;
            return `${n.letter} ${params},`;
          }
          if (n.mark && n.by) return `${this.labelled(n.mark, {})} ${this.tpl("law" + law, { args })},`;
          if (n.by) return `${this.say(n.by)} ${this.tpl("law" + law, { args })},`;
          const verb = !ctx.inSetHead ? "follows" : ctx.inSetHead === "let" && this.L.code === "en" ? "letFollow" : "following";
          return `${this.w(verb)}${n.mark ? this.labelled({ ...n.mark, t: "labelled", body: [] }, {}) : ""} ${this.tpl("law" + law, { args })},`;
        }
        case "terms": {
          const args = splitTop(n.args.body, ",;").map((p) => this.seq(p)).join(", ");
          const op = this.tpl("opOf", { op: this.op(n.k) });
          if (!n.letter) return `${op} ${args},`;
          return this.writing ? `${op} ${n.letter === "M" ? `${this.w("capital")} M` : "m"} ${this.w("openParen")} ${args} ${this.w("closeParen")},` : `${this.tpl(n.k === "sum" ? "minterms" : "maxterms", { args })},`;
        }
        case "signature":
          return `, ${this.tpl("mapsFromTo", { a: this.seq(n.from), b: this.seq(n.to) })}`;
        case "punct":
          return n.v;
        case "sym":
          return this.sym(n, ctx);
        case "bar":
          return this.w(ctx.inSet ? "mid" : ctx.inProb || this.proba ? "given" : "divides");
        case "dbar":
          return this.w("parallel");
        case "brace":
          return this.seq(n.body, ctx.upright ? { upright: true } : {});
        case "frac":
          return this.frac(n, ctx);
        case "binom": {
          const [up, low] = [n.n, n.k].map((x) => this.seq(x)), last = this.L.code === "fr" ? n.n : n.k;
          if ((this.writing || this.shapes) && last.length > 1) return this.say("chooseAll").replace("{n}", () => up).replace("{k}", () => low);
          return this.tpl("binom", { n: up, k: low });
        }
        case "sqrt":
          return this.sqrt(n);
        case "script":
          return this.script(n, ctx);
        case "group":
          return this.group(n, ctx);
        case "accent": {
          if (this.logic && n.k === "bar") {
            const inner = this.seq(n.body);
            if (this.literal || this.shapes) {
              const one = n.body.length === 1 ? n.body[0] : null, twice = !!one && one.t === "accent" && one.k === "bar" && one.body.length > 1;
              if (twice) return this.unit(this.say("barTwice").replace("{x}", () => this.seq(one.body)));
              if (!one) return this.unit(this.say("bar").replace("{x}", () => inner));
            }
            if (this.shapes) return this.L.shapes.barOne.replace(/\{x\}/g, () => inner);
            const nested = (x) => !!x && (x.t === "accent" && x.k === "bar" && x.body.length > 1 || Array.isArray(x.body) && x.body.some(nested));
            if (n.body.length > 1 && (this.writing || n.body.some(nested))) return `${this.w("not")} ${this.w("openParen")} ${inner} ${this.w("closeParen")},`;
            return n.body.length > 1 ? `${this.w("not")} ${this.tpl("paren", { x: inner })}` : `${this.w("not")} ${inner}${nested(n.body[0]) ? "," : ""}`;
          }
          const letters = n.body.length >= 2 && n.body.every((x) => x.t === "id" && x.v >= "A" && x.v <= "Z");
          if (n.k === "bar" && letters) return this.tpl("segment", { x: this.seq(n.body) });
          const wide = n.body.length > 1, sign2 = n.body.some((x) => x.t === "sym"), exact2 = this.writing || this.shapes;
          if (n.k === "widehat" && letters) return this.tpl("angleOf", { x: this.seq(n.body) });
          const all = exact2 && { hat: wide && "hatAll", widehat: wide && "hatAll", tilde: wide && "tildeAll", vec: sign2 && "vecAll" }[n.k];
          if (all) return this.say(all).replace("{x}", () => this.seq(n.body));
          if (n.k === "widehat") return this.tpl("hat", { x: this.seq(n.body) });
          if (n.k === "bar" && wide) return this.say(exact2 ? "bar" : "barAll").replace("{x}", () => this.seq(n.body));
          return this.tpl(n.k, { x: this.seq(n.body) });
        }
        case "font":
          return this.font(n, ctx);
        case "env":
          return this.env(n);
        case "interval": {
          const key2 = { OO: "intervalOpen", OC: "intervalLeftOpen", CO: "intervalRightOpen" }[n.kind];
          return this.tpl(key2, { a: this.seq(n.a), b: this.seq(n.b) }) + ",";
        }
        case "apply":
          return this.apply(n);
        case "fnapply":
          return this.fnapply(n, ctx);
        case "fn":
          return this.fnapply({ fn: n, arg: null });
        case "bigop":
          return this.bigop(n.k, null, null);
        case "labelled":
          return this.labelled(n, ctx);
        default:
          return "";
      }
    }
    /** "par 5, vers"; "quand n tend vers plus l'infini, tend vers"; "égale, avec déf au-dessus,". */
    labelled(n, ctx) {
      const { over, under, ...bare4 } = n, cut = this.writing ? "" : ",";
      const limit2 = under.some((x) => x.t === "sym" && (x.k === "to" || x.k === "towards"));
      const [above, below] = [over, under].map((x) => this.seq(x)).map((x) => /[\p{L}\p{N}]/u.test(x) ? x : ""), arrow = !this.shapes && /^(?:to|towards|gets)$/.test(n.k);
      const said2 = (limit2 && below ? `${cut} ${this.say("when")} ${below}` : "") + (arrow && above ? `${cut} ${this.L.grammar.by} ${above}` : "");
      const main = n.t === "labelled" ? this.seq(n.body) : arrow && above ? n.k === "gets" ? this.say("leftArrow") : this.L.grammar.towards : this.sym(bare4, ctx);
      const rest = [above && !arrow && `${above} ${this.say("over")}`, below && !limit2 && `${below} ${this.say("under")}`].filter(Boolean);
      return (said2 && `${said2}${cut} `) + main + (rest.length ? `${cut} ${this.say("withIt")} ${rest.join(` ${this.w("and")} `)}${cut}` : "");
    }
    sym(n, ctx) {
      const k = n.k;
      if (n.over) return this.labelled(n, ctx || {});
      if (k === "assign") return this.say(k);
      if (k === "towards") return this.writing ? this.say("arrowTo") : this.L.grammar.towards;
      if (k === "endSet") return `, ${this.say(k)},`;
      if (k === "givesBit") return this.L.grammar.to;
      if (k === "up" || k === "down" || k === "arrowUp" || k === "arrowDown") {
        if (this.writing || this.shapes) return this.w(k === "up" ? "rising" : k === "down" ? "falling" : k);
        return this.logic && k.startsWith("arrow") ? this.w(k === "arrowUp" ? "nand" : "nor") : this.w(k === "arrowUp" ? "up" : k === "arrowDown" ? "down" : k);
      }
      if (this.logic && LOGIC_SYMS[k] && !this.below) return this.shapes && this.L.shapes.w[`logic_${k}`] || this.sw(LOGIC_SYMS[k]);
      if (k === "in" && ctx.inSetHead) return this.sw(ctx.inSetHead === "let" ? "letIn" : "inSetHead");
      if (k === "notin" && ctx.inSetHead) return this.sw("notInSetHead");
      if (ctx.later || ADJ_RELATIONS.has(k) && (ctx.inSetHead || ctx.inProb || ctx.chained)) {
        const adj = this.sw(k).replace(/^(?:est|is) /, "");
        return ctx.inSetHead === "let" && this.L.code === "en" ? `be ${adj}` : adj;
      }
      if (k === "mid") return this.sw(ctx.inSet ? "mid" : ctx.inProb || this.proba ? "given" : "divides");
      if (k === "colon") return ctx.inSet ? this.sw("mid") : ctx.prev && /^(?:script|num)$/.test(ctx.prev.t) && ctx.next && ctx.next.t === "num" ? ":" : ",";
      if (k === "transposeMark") return this.sw("transpose");
      if (k === "times" && (this.isSetLike(ctx.prev) || this.isSetLike(ctx.next))) return this.sw("cartesian");
      return this.sw(k);
    }
    font(n, ctx = {}) {
      const b = n.body;
      const wordFont = n.k === "mathrm" || n.k === "mathit" || n.k === "mathsf" || n.k === "mathtt";
      if (["mathbb", "Bbb", "mathds"].includes(n.k) && b.length === 1 && b[0].t === "id") {
        return this.shapes ? this.L.shapes.bb.replace("{l}", b[0].v) : b[0].v;
      }
      if ((n.k === "mathcal" || n.k === "mathscr") && b.length === 1 && b[0].t === "id") return this.tpl("script", { x: b[0].v.toUpperCase() });
      if (n.k === "mathrm") {
        const afterNumber = endsNumber(ctx.prev);
        const unit = this.unitWords(this.uprightText(b), { force: afterNumber, count: afterNumber && ctx.prev.t === "num" ? ctx.prev.v : null });
        if (unit) return unit;
      }
      if (wordFont && b.length >= 2 && b.every((x) => x.t === "id")) {
        const word = b.map((x) => x.v).join("");
        if (n.k === "mathrm" && /^(?:[A-Z][a-z]?){1,4}$/.test(word) && !/^(?:Re|Im)$/.test(word)) {
          return [...word].map((c) => c.toUpperCase()).join(" ");
        }
        return word;
      }
      return this.seq(b, wordFont ? { upright: true } : {});
    }
    /** The plain text of upright content (km/h, mol·L^-1), or null if it holds more than a unit could. */
    uprightText(body) {
      let s = "";
      for (const x of body) {
        if (x.t === "id") s += x.v;
        else if (x.t === "greek" && (x.k === "omega" && x.up || x.k === "mu")) s += x.k === "mu" ? "µ" : "Ω";
        else if (x.t === "sym" && x.k === "over") s += "/";
        else if (x.t === "sym" && (x.k === "cdot" || x.k === "times")) s += ".";
        else if (x.t === "script" && x.base && x.base.t === "id" && !x.sub && x.sup) {
          const e = x.sup.map((y) => y.t === "num" ? y.v : y.t === "sym" && (y.k === "minus" || y.k === "neg") ? "-" : "?").join("");
          if (!/^-?\d+$/.test(e)) return null;
          s += x.base.v + "^" + e;
        } else return null;
      }
      return s;
    }
    /**
     * Spoken form of a unit such as km/h, g/mol, mol.L^-1, m^2, m/s^2 — or null when the text is not
     * a unit. Short ambiguous letters (m, s, g, h, L…) count only after a number (`force`) or
     * inside a compound unit.
     */
    unitWords(text, { force = true, count: count2 = null } = {}) {
      if (text == null) return null;
      if (this.memory && String(text).trim() === "K") return "K";
      const units = this.L.units || ENGLISH.units;
      const fr2 = this.L.code === "fr";
      const digits = fr2 ? String(count2).replace(",", ".") : String(count2).replace(/,/g, "");
      const value = count2 == null ? NaN : Math.abs(parseFloat(digits));
      const singular = fr2 ? value < 2 : value === 1;
      const squared = (word, plural, fem, inverse) => fr2 ? `${word} ${plural ? fem ? "carrées" : "carrés" : fem ? "carrée" : "carré"}` : inverse ? `${word} squared` : `square ${word}`;
      const cubed = (word, plural, inverse) => fr2 ? `${word} ${plural ? "cubes" : "cube"}` : inverse ? `${word} cubed` : `cubic ${word}`;
      const s = String(text).trim().replace(/²/g, "^2").replace(/³/g, "^3");
      if (!s || !/^[A-Za-zµ°Ω]+(?:\^-?\d+)?(?:[./][A-Za-zµ°Ω]+(?:\^-?\d+)?)*$/.test(s)) return null;
      const compound = /[./^]/.test(s);
      if (!compound && !force) return null;
      const parts2 = [];
      let per = false;
      for (const raw of s.split(/(?=[./])/)) {
        let piece3 = raw;
        if (piece3[0] === "/") {
          per = true;
          piece3 = piece3.slice(1);
        } else if (piece3[0] === ".") piece3 = piece3.slice(1);
        const m = /^([A-Za-zµ°Ω]+)(?:\^(-?\d+))?$/.exec(piece3);
        if (!m) return null;
        const name = units[m[1]];
        if (!name) return null;
        const power = m[2] ? Number(m[2]) : 1;
        const inverse = power < 0 || per;
        const one = inverse || singular;
        let word = one ? name[1] : name[0];
        const p = Math.abs(power);
        if (p === 2) word = fr2 && !inverse && !LENGTH_UNIT.test(m[1]) ? `${word} au carré` : squared(word, !one, !!name[2], inverse);
        else if (p === 3) word = cubed(word, !one, inverse);
        parts2.push(inverse ? `${this.w("per")} ${word}` : word);
      }
      return parts2.join(" ");
    }
    /** "un demi", "trois quarts", or undefined. */
    namedFraction(n) {
      return isNumOnly(n.n) && isNumOnly(n.d) ? this.L.fractions[n.n[0].v + "/" + n.d[0].v] : void 0;
    }
    frac(n, ctx = {}) {
      const sides = (nodes) => nodes.some((x) => x.t === "sym" && x.k === "over");
      if (this.literal && (sides(n.n) || sides(n.d))) return this.say("overUnder").replace("{n}", () => this.seq(n.n)).replace("{d}", () => this.seq(n.d));
      const tall = (nodes) => sides(nodes) || nodes.some((x) => x.t === "frac" && (nodes.length > 1 || !this.namedFraction(x)));
      if (this.proba && (tall(n.n) || tall(n.d))) {
        const said2 = this.say(this.literal ? "overUnder" : "topBottom").replace("{n}", () => this.seq(n.n)).replace("{d}", () => this.seq(n.d));
        const next2 = ctx.next, goesOn = !!next2 && !(next2.t === "punct" || next2.t === "text" || next2.t === "bar" || next2.t === "sym" && RELATIONS2.has(next2.k));
        return this.literal ? said2 : goesOn ? `${said2}, ${this.w("endFraction")},` : `${said2},`;
      }
      return this.unit(this.fraction(n, ctx));
    }
    fraction(n, ctx) {
      const d = this.derivative(n);
      if (d) return d;
      const named2 = this.namedFraction(n);
      if (named2) return named2;
      const ns = this.seq(n.n, n.n.length === 1 ? { nested: true } : {}), ds = this.seq(n.d, n.d.length === 1 ? { nested: true } : {});
      const nSimple = this.isFracSimple(n.n) && !this.opensToTheRight(n.n), dSimple = this.isFracSimple(n.d);
      const last = n.n[n.n.length - 1];
      const parts2 = (nodes) => nodes.filter((x) => !isSign(x) && x.t !== "text" && !(x.t === "font" && x.k === "mathrm") && !(this.proba && x.t === "sym" && x.k === "factorial"));
      const several = parts2(this.proba ? this.restructure(n.d) : n.d).length > 1;
      const long = ctx.nested || (this.writing || this.proba) && several;
      if (nSimple && dSimple && !long) {
        return this.tpl("frac", { n: this.writing && last.t === "sqrt" && this.isSimple(last.body) ? `${ns}, ${this.w("endRoot")},` : this.opensRight(last) || this.proba && this.isCombination(last) ? ns + "," : ns, d: ds });
      }
      if (ctx.nested && nSimple && dSimple) {
        const said2 = this.tpl("fracLong", { n: ns, d: ds }).replace(`${ns}, `, () => `${ns} `);
        return this.writing ? `${said2} ${this.w("endFraction")},` : said2;
      }
      if (this.writing) return `${this.tpl("fracLong", { n: ns, d: ds })} ${this.w("endFraction")},`;
      const next2 = ctx.next, goesOn = !!next2 && !(next2.t === "punct" || next2.t === "text" || next2.t === "bar" || next2.t === "sym" && RELATIONS2.has(next2.k));
      const multiplied = goesOn && (next2.t !== "sym" || /^(?:times|cdot|div)$/.test(next2.k));
      const alone = !ctx.prev || ctx.prev.t === "punct" || ctx.prev.t === "text" || ctx.prev.t === "sym" && RELATIONS2.has(ctx.prev.k);
      if (dSimple && alone && !ctx.nested && !ctx.underRoot && !multiplied && !(this.proba && several)) return this.tpl("fracAllOver", { n: ns, d: ds });
      if (goesOn && !ctx.nested) return `${this.tpl("fracLong", { n: ns, d: ds })}, ${this.w("endFraction")},`;
      return this.tpl("fracLong", { n: ns, d: ds });
    }
    isFracSimple(nodes) {
      if (!nodes.length || nodes.length > 5) return false;
      for (let i = 0; i < nodes.length; i++) {
        const x = nodes[i];
        if (x.t === "sym") {
          if (i === 0 && isSign(x)) continue;
          if (NOUN_SYMS.has(x.k)) continue;
          return false;
        }
        if (x.t === "text" && i > 0 && nodes[i - 1].t === "num" && this.unitWords(x.v)) continue;
        if (x.t === "punct" || x.t === "frac" || x.t === "env" || x.t === "text" || x.t === "bigop" || x.t === "bar") return false;
        if (x.t === "script" && x.base && x.base.t === "bigop") return false;
        if (x.t === "group" && (x.open === "(" || x.open === "[") && !this.isSimpleContent(x.body)) {
          const before = nodes[i - 1];
          const called = before && (before.t === "fn" || before.t === "script" && before.base && before.base.t === "fn" || this.isCall(before, x));
          if (!called || this.hasLooseOperator(x.body)) return false;
        }
      }
      return true;
    }
    derivative(n) {
      const kind = (x2) => {
        if (!x2) return null;
        if (x2.t === "id" && x2.v === "d") return { partial: false, order: null };
        if (x2.t === "font" && x2.body.length === 1 && x2.body[0].t === "id" && x2.body[0].v === "d") return { partial: false, order: null };
        if (x2.t === "sym" && x2.k === "partial") return { partial: true, order: null };
        if (x2.t === "script" && x2.base && !x2.sub && !x2.primes && x2.sup) {
          const b = kind(x2.base);
          if (b && !b.order && x2.base.t !== "script") return { partial: b.partial, order: x2.sup };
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
        if (v.t === "script" && v.base && v.sup && !v.primes) v = v.sub ? { ...v, sup: null } : v.base;
        if (v.t !== "id" && v.t !== "greek" && v.t !== "script") return null;
        vars.push(this.node(v));
      }
      const fNodes = num.slice(1);
      if (fNodes.length && fNodes[0].t === "sym") return null;
      const x = vars.join(" " + this.w("and") + " ");
      const order = head.order ? this.seq(head.order) : vars.length > 1 ? String(vars.length) : null;
      const p = head.partial ? "pderiv" : "deriv";
      const f = this.seq(fNodes);
      if (!order || order === "1") return f ? this.tpl(p, { f, x }) : this.tpl(p + "Op", { x });
      const ord = this.L.ord(order);
      return f ? this.tpl(p + "N", { ord, f, x }) : this.tpl(p + "OpN", { ord, x });
    }
    sqrt(n) {
      const x = this.arg(n.body, {
        underRoot: this.proba && n.body.length === 1,
        // √(f(1 − f)/n): "le tout sur N" would leave N out of the root
        nested: !this.writing && n.body.length === 1 && n.body[0].t === "frac"
      });
      const pause = this.closing(n.body, "endRoot");
      if (!n.idx || !n.idx.length || isNum(n.idx, "2")) return this.tpl("sqrt", { x }) + pause;
      if (isNum(n.idx, "3")) return this.tpl("cbrt", { x }) + pause;
      return this.tpl("nroot", { n: this.L.ord(this.seq(n.idx)), x }) + pause;
    }
    script(n, ctx = {}) {
      const base = n.base;
      if (base && base.t === "bigop") return this.bigop(base.k, n.sub, n.sup);
      if (base && base.t === "fn") return this.fnapply({ fn: n, arg: null });
      if (base && (base.t === "text" || base.t === "font" && base.k === "mathrm") && !(n.sub && n.sub.length) && !n.primes && endsNumber(ctx.prev) && (isNum(n.sup || [], "2") || isNum(n.sup || [], "3"))) {
        const name = base.t === "text" ? base.v.trim() : this.uprightText(base.body);
        const unit = name === "€" ? this.tpl(isNum(n.sup, "2") ? "squared" : "cubed", { b: "euros" }) : name && !/\^/.test(name) && this.unitWords(`${name}^${n.sup[0].v}`, { count: ctx.prev.t === "num" ? ctx.prev.v : null });
        if (unit) return unit;
      }
      if (base && (base.t === "bar" || base.t === "group" && base.close === "|" && base.open !== "|")) {
        const x = base.t === "group" ? this.seq(base.body) : "";
        if (n.sub && n.sup) return this.tpl("evalFromTo", { x, a: this.seq(n.sub), b: this.seq(n.sup) });
        if (n.sub && !n.sub.some((y) => y.t === "sym" && y.k === "equals")) return this.tpl("restrictedTo", { x, a: this.seq(n.sub) });
        if (n.sub) return this.tpl("evalAt", { x, a: this.seq(n.sub) });
      }
      let b = "", mustBracket = false;
      if (base) {
        if (n.sub && isNumOnly(n.sub) && !(n.sup && n.sup.length) && !n.primes) {
          const radix = n.sub[0].v;
          const body = base.t === "group" && base.open === "(" ? base.body.map((x) => isBraceComma(x) ? x.body[0] : x) : base.t === "num" ? [base] : null;
          const digits = body && body.every((x) => x.t === "num" || x.t === "id" && /^[A-Fa-f]$/.test(x.v) || x.t === "punct" && (x.v === "," || x.v === ".")) ? body.map((x) => x.v).join("") : "";
          if (digits && digitsFitBase(digits, radix)) {
            const sep = this.L.code === "fr" ? "virgule" : "point";
            const hexa = (c) => /[A-F]/.test(c) && !this.plain ? `${this.w("capital")} ${c}` : c;
            const said2 = radix === "10" ? this.L.decimalComma ? digits.replace(".", ",") : digits.replace(",", ".") : digits.toUpperCase().split(/[.,]/).map((p) => this.literal && radix !== "2" ? (p.match(/(.)\1{3,}|./g) || []).map((c, k) => c.length === 1 ? hexa(c) : `, ${c[0] === "0" ? `${k ? `${this.say("then")} ` : ""}${this.say("zeros").replace("{n}", c.length)}` : this.say("runOf").replace("{n}", c.length).replace("{x}", hexa(c[0]))},`).join(" ").replace(/ ,/g, ",").replace(/^, |,$/g, "") : p.split("").join(" ")).join(` ${sep} `);
            return `${said2} ${this.tpl("inBase", { b: radix })}`;
          }
        }
        if (this.isCombination(n)) return this.combination(n);
        if (base.t === "group" && base.open === "(" && n.sub && n.sub.some((x) => x.t === "sym" && x.k === "in") && !(n.sup && n.sup.length)) {
          return `${this.seq(base.body)}, ${this.seq(n.sub, { inSetHead: true })}`;
        }
        if (base.t === "font" && ["mathbb", "Bbb", "mathds"].includes(base.k)) {
          const marks = [...n.sub || [], ...n.sup || []];
          if (marks.length && marks.every((x) => x.t === "sym" && ["plus", "minus", "star", "times", "ast"].includes(x.k))) {
            return [this.node(base, ctx), ...marks.map((x) => this.w(x.k === "plus" || x.k === "minus" ? x.k : "star"))].join(" ");
          }
        }
        if (base.t === "group" && base.open === "[" && base.close === "]" && n.sub && n.sub.length && n.sup && n.sup.length) {
          const x = this.seq(base.body);
          return this.tpl("evalFromTo", { x: this.writing ? this.wrapGroup("[", x).replace(/,$/, "") : base.body.length > 1 ? this.tpl("inBrackets", { x }) : x, a: this.seq(n.sub), b: this.seq(n.sup) });
        }
        const spread = (x) => !!x && (x.t === "frac" && (this.writing || !this.namedFraction(x)) || x.t === "script" && !!x.sup && x.sup.length > 0 || x.t === "sqrt" || x.t === "apply" || x.t === "fnapply");
        mustBracket = base.t === "group" && (base.open === "(" || base.open === "[") && (base.body.length > 1 || spread(base.body[0])) && (n.sup || n.primes);
        b = mustBracket ? this.group(base, { force: true }) : this.node(base, ctx);
        if (isSet(base) && n.sup && n.sup.length && !(n.sup.length === 1 && (n.sup[0].k === "complement" || n.sup[0].v === "c"))) b = `${b.replace(/[,\s]+$/, "")}, ${this.say("endSet")},`;
        const charge = n.sup && n.sup.length === 2 && n.sup[0].t === "num" && n.sup[1].t === "sym" && (n.sup[1].k === "plus" || n.sup[1].k === "minus");
        if (charge && (ctx.upright || base.t === "font" || base.t === "text")) {
          let head = b;
          if (n.sub && n.sub.length) head = `${head} ${this.seq(n.sub)}`;
          return `${head} ${n.sup[0].v} ${this.w(n.sup[1].k === "plus" ? "plus" : "minus")}`;
        }
      }
      if (n.primes) b = `${b} ${this.w(["prime", "dprime", "tprime"][Math.min(n.primes, 3) - 1])}`;
      if (n.sub && n.sub.length) {
        this.below = (this.below || 0) + 1;
        const ranked = this.literal && n.sub.length === 1 ? this.orderInBrackets(n.sub) : null;
        const s = ranked ? this.say("inParens").replace("{x}", () => this.arg(ranked)) : this.indexWord(n.sub) || `${this.smallIndex(base, n.sub)}${this.arg(n.sub, { inExp: true })}`;
        this.below--;
        const upright = ctx.upright || base && (base.t === "text" || base.t === "word" || base.t === "font");
        const title = !base ? "" : base.t === "text" || base.t === "word" ? base.v.trim() : base.t === "font" ? this.uprightText(base.body) : "";
        const isWord3 = new RegExp("^\\p{L}{2,}$", "u").test(title || "") && !/^(?:[A-Z][a-z]?)+$/.test(title);
        if (upright && !isWord3 && isNumOnly(n.sub)) b = `${b} ${s}`;
        else b = this.tpl("sub", { b, s }) + (ranked && this.isSimple(ranked) ? "" : this.closing(n.sub, "endIndex"));
      }
      if (n.sup && n.sup.length) b = this.sup(b, n.sup, base, mustBracket && !(n.sub && n.sub.length) ? { ...ctx, whole: true } : ctx);
      return b.trim();
    }
    /** M_e, S_a written down: under a capital, a small letter is announced (not i, j, k, m, n, t: nobody writes a capital there). */
    smallIndex(base, sub) {
      const capital = base && base.t === "id" && /^[A-Z]$/.test(base.v), one = sub.length === 1 && sub[0].t === "id" ? sub[0].v : "";
      return this.writing && !this.plain && capital && /^[a-hl-su-z]$/.test(one) && !/[mn]/.test(one) ? `${this.say("small")} ` : "";
    }
    /** n, 3, 3 − k, n + p − 1: what can stand in a number of combinations. */
    isCount(nodes) {
      return nodes.length > 0 && nodes.length % 2 === 1 && nodes.every((x, i) => i % 2 ? x.t === "sym" && (x.k === "plus" || x.k === "minus") : x.t === "id" || x.t === "num" || x.t === "script" && !x.sup && !x.primes && x.base && x.base.t === "id");
    }
    /** Z_{\max}, x_{min}: the index is a word, "Z indice max" — not "le maximum", not "M A X". */
    indexWord(sub) {
      const one = sub.length === 1 ? sub[0] : null;
      if (one && one.t === "fn" && /^(?:max|min|sup|inf)$/.test(one.k)) return one.k;
      const run = sub.length > 1 && sub.every((x) => x.t === "id") ? sub.map((x) => x.v).join("") : "";
      return INDEX_WORDS.has(run) || this.plain && /^[a-z]{2,}$/.test(run) ? run : "";
    }
    /** A_n^p, C_n^p: what is below and what is above ("C 8 3" says neither). */
    combination(n) {
      return this.tpl("belowAbove", { b: this.node(n.base), s: this.seq(n.sub), e: this.seq(n.sup) });
    }
    sup(b, sup, base, ctx = {}) {
      const one = sup.length === 1 ? sup[0] : null;
      const order = this.orderInBrackets(sup);
      const named2 = order && base ? this.funcBase(base) : null;
      if (named2) {
        const k = this.arg(order);
        if (!DERIVED_LETTERS.has(named2.letter)) return this.tpl("supInBrackets", { b, k });
        return this.tpl(this.writing ? "nthDerivWritten" : "nthDeriv", { f: b, k });
      }
      if (order && base && base.t !== "num" && !(base.t === "id" && base.v === "e") && (order.length === 1 || base.t === "greek" || base.t === "accent")) return this.tpl("supInBrackets", { b, k: this.arg(order) });
      const setBase = !!base && (base.t === "id" && /^[A-Z]$/.test(base.v) || this.isScriptLetter(base) || base.t === "group");
      if (one && setBase && (one.t === "id" && one.v === "c" || one.t === "sym" && one.k === "complement")) {
        return this.tpl("complementOf", { x: b });
      }
      if (one && one.t === "sym") {
        if (one.k === "circ" || one.k === "degrees") return `${b} ${this.w("degrees")}`;
        if (one.k === "transposeMark") return `${b} ${this.w("transpose")}`;
        if (one.k === "star" || one.k === "times") return `${b} ${this.w("star")}`;
        if (this.writing && !this.words && (one.k === "plus" || one.k === "minus") && !ctx.upright && base && ["id", "script", "group", "greek"].includes(base.t)) return `${b} ${this.say(one.k === "plus" ? "supPlus" : "supMinus")}`;
        if (one.k === "plus") return `${b} ${this.words ? this.L.grammar.plus : this.w("plus")}`;
        if (one.k === "minus") return `${b} ${this.w("minus")}`;
        if (one.k === "dagger") return `${b} ${this.w("dagger")}`;
        if (one.k === "perp") return `${b} ${this.w("perpSup")}`;
        if (one.k === "prime") return `${b} ${this.w("prime")}`;
      }
      const whole2 = !!ctx.whole && !this.writing && !/(?:fermez l[ae] \S+|close \S+(?: \S+)?),$/.test(b);
      if (whole2) b = `${b.replace(/[,\s]+$/, "")}, ${this.say("allOf")}`;
      if (isNum(sup, "2")) return this.tpl(ctx.inExp && !whole2 ? "squaredInExp" : "squared", { b }) + (whole2 ? "," : "");
      if (isNum(sup, "3")) return this.tpl(ctx.inExp && !whole2 ? "cubedInExp" : "cubed", { b }) + (whole2 ? "," : "");
      const baseIsNumber = !!base && base.t === "num";
      const letter = base ? this.funcBase(base) : null;
      const upper = letter && letter.letter.length === 1 && letter.letter >= "A" && letter.letter <= "Z";
      const isT = one && (one.t === "id" && one.v === "T" || one.t === "font" && one.body.length === 1 && one.body[0].t === "id" && one.body[0].v === "T");
      if (isT && !baseIsNumber) return `${b} ${this.w("transpose")}`;
      if (isNegOne(sup) && letter && (upper || FUNC_LETTERS.has(letter.letter))) {
        return /^[a-z]$/.test(letter.letter) ? this.tpl("letterInverse", { f: b }) : `${b} ${this.w("inverse")}`;
      }
      const e = this.arg(sup, { inExp: true });
      const divided = !this.writing && sup.some((x) => x.t === "frac" && !this.namedFraction(x) || x.t === "sym" && x.k === "over");
      return this.tpl("power", { b, e }) + (divided ? `, ${this.w("endExponent")},` : this.closing(sup, "endExponent"));
    }
    /** ({0, 1}, a): where the set ends, when something else than a set comes after its comma. */
    endSets(body) {
      return body.flatMap((x, i) => isSet(x) && body[i + 1] && body[i + 1].t === "punct" && body[i + 2] && !isSet(body[i + 2]) ? [x, { t: "sym", k: "endSet" }] : [x]);
    }
    group(n, ctx = {}) {
      const { open, close, body } = n;
      const inner = (extra = {}) => this.arg(this.endSets(body), { ...ctx.inProb ? { inProb: true } : {}, ...extra });
      if (open === "|") {
        if (close !== "|") return inner();
        if (body.length === 1 && body[0].t === "env") return this.tpl("det", { x: this.env(body[0]) });
        const core = body.length === 1 ? body[0].t === "script" || body[0].t === "accent" ? body[0].base || body[0].body[0] : body[0] : null;
        if (core && core.t === "id" && (core.v === "z" || core.v === "w")) return this.tpl("modulus", { x: inner() });
        if (this.isCardinal(body)) return this.tpl("of", { f: this.say("cardinal"), x: inner() }) + (body.length > 1 ? "," : "");
        return this.tpl("abs", { x: inner() }) + this.closing(body, "endAbs");
      }
      if (open === "⟦") {
        const ends = splitTop(body, ",;");
        if (ends.length === 2) return this.tpl("integerRange", { a: this.seq(ends[0]), b: this.seq(ends[1]) }) + ",";
        return inner();
      }
      if (open === "‖") return this.tpl("norm", { x: inner() }) + this.closing(body, "endNorm");
      if (open === "⟨" && close === "⟩") {
        const bar = body.findIndex((x) => x.t === "bar" || x.t === "sym" && x.k === "mid");
        const ends = bar > 0 ? [body.slice(0, bar), body.slice(bar + 1)] : splitTop(body, ",;");
        if (ends.length === 2 && ends.every((p) => p.length)) {
          return this.tpl(this.writing ? "innerProductWritten" : "innerProduct", { a: this.arg(ends[0]), b: this.arg(ends[1]) }) + (this.isSimple(ends[1]) ? "" : ",");
        }
        return this.tpl("inAngles", { x: inner() }) + ",";
      }
      if (open === "{") {
        if (close !== "}") {
          if (body.length === 1 && body[0].t === "env") return this.env({ ...body[0], name: "cases" });
          return inner();
        }
        const sep = body.findIndex((x) => x.t === "sym" && (x.k === "mid" || x.k === "colon") || x.t === "bar");
        if (sep > 0 && sep < body.length - 1) {
          return this.tpl("setBuilder", {
            x: this.seq(body.slice(0, sep), { inSetHead: true }),
            cond: this.seq(body.slice(sep + 1), { inSet: true })
          });
        }
        if (this.proba && body.some((x) => x.t === "sym" && RELATIONS2.has(x.k)) && !body.some((x) => x.t === "punct")) return this.wrapGroup("{", inner({ inProb: true }), "inBraces") + ",";
        if (splitTop(body, ",;").some((p) => p.length === 1 && isSet(p[0]))) return this.unit(`${this.w("openBrace")} ${inner({ inSet: true })} ${this.w("closeBrace")},`);
        const rules = this.grammar ? splitTop(body, ",") : [];
        if (rules.length > 1 && rules.every((p) => p.some((x) => x.t === "sym" && x.k === "to" || x.t === "text" && x.v.trim().startsWith(this.L.grammar.to)))) {
          return this.tpl("set", { x: rules.map((p) => this.seq(p, { inSet: true })).join("; ") }) + ",";
        }
        return this.tpl("set", { x: inner({ inSet: true }) }) + ",";
      }
      if (open === "⌊") return this.tpl("floor", { x: inner() }) + (this.closing(body, "endFloor") || ",");
      if (open === "⌈") return this.tpl("ceil", { x: inner() }) + (this.closing(body, "endFloor") || ",");
      if (open !== "(" && open !== "[") return inner();
      if (!body.length) return open === "(" && close === ")" ? this.say("emptyCall") : `${this.w("openBracket")} ${this.w("closeBracket")}`;
      if (this.isTwoPoints(body) && !ctx.upright && !ctx.force && !this.logic) {
        const nearLine = (x) => !!x && x.t === "sym" && /^(?:n\.)?(?:parallel|perp)$/.test(x.k);
        const line = open === "(" && close === ")" && (nearLine(ctx.prev) || nearLine(ctx.next));
        const segment = open === "[" && close === "]";
        if (open === "[" && close === ")") {
          return this.writing ? `${this.w("openBracket")} ${inner()} ${this.w("closeParen")},` : this.tpl("halfLine", { x: inner() });
        }
        if (this.writing && (line || segment || !ctx.prev && !ctx.next)) return this.wrapGroup(open, inner());
        if (line || segment) return this.tpl(line ? "line" : "segment", { x: inner() });
      }
      const only = this.proba && open === "(" && close === ")" && !ctx.prev && !ctx.next && body.length === 1 && body[0].t === "script" ? body[0] : null;
      if (only && only.base && only.base.t === "id" && /^[a-z]$/.test(only.base.v) && only.sub && only.sub.length === 1 && /^[nk]$/.test(this.bareLetter(only.sub[0]) || "") && !(only.sup && only.sup.length)) {
        return this.writing ? this.wrapGroup(open, inner()) : `${this.say("sequence")} ${inner()}`;
      }
      if (open === "[" && close === "]" && body.length === 1 && this.isSpecies(body[0])) return this.tpl("concentration", { x: inner() });
      if (!(ctx.force && this.writing) && body.length === 1 && body[0].t === "frac" && isNumOnly(body[0].n) && isNumOnly(body[0].d) && this.L.fractions[body[0].n[0].v + "/" + body[0].d[0].v]) return inner();
      const parts2 = splitTop(body, ",;");
      const mixed2 = open === "[" !== (close === "]");
      const near2 = (x) => !!x && x.t === "sym" && (INTERVAL_NEIGHBOURS.has(x.k) || x.k === "times");
      const closedPair = open === "[" && close === "]";
      const belongs = open === "(" && close === ")" && !!ctx.next && ctx.next.t === "sym" && /^(?:not)?in$/.test(ctx.next.k);
      if (!ctx.force && !belongs && parts2.length === 2 && parts2[0].length && parts2[1].length && (mixed2 || closedPair || near2(ctx.prev) || near2(ctx.next))) {
        const key2 = open === "[" ? close === "]" ? "intervalClosed" : "intervalRightOpen" : close === "]" ? "intervalLeftOpen" : "intervalOpen";
        return this.unit(this.tpl(key2, { a: this.seq(parts2[0]), b: this.seq(parts2[1]) }) + ",");
      }
      if (body.length === 1 && body[0].t === "env") return inner();
      if (!ctx.force && this.isSimpleContent(body)) {
        if (parts2.length >= 2 && parts2.some((p) => p.length === 1 && this.isVector(p[0]))) return inner();
        if (parts2.length >= 2) {
          const listed = parts2.length > 3 || parts2.some((x) => x.length === 1 && x[0].t === "sym" && x[0].k === "dots");
          return this.unit(this.tpl(listed ? "tuple" : parts2.length === 2 ? "pair" : "triple", { x: inner() }));
        }
        return this.writing && isSign(body[0]) ? this.wrapGroup(open, inner()) : inner();
      }
      return this.wrapGroup(open, inner());
    }
    // the argument of f(…) or \sin(…): brackets are only spoken when leaving them out would mislead
    groupArg(g, prob) {
      const ctx = prob ? { inProb: true } : {};
      if (g.t === "script") return this.script(g, ctx);
      if (g.t !== "group") return this.node(g, ctx);
      if (g.open !== "(") return this.group(g, ctx);
      const inner = this.arg(this.endSets(g.body), ctx);
      const last = g.body[g.body.length - 1];
      if (this.writing && !this.hasLooseOperator(g.body) && last && last.t === "script" && last.sup && last.sup.length) return this.wrapGroup("(", inner);
      if (this.literal && !prob && g.body.some((x) => x.t === "sym" && x.k === "over" || x.t === "frac" && !this.namedFraction(x))) return this.wrapGroup("(", inner);
      const joined = this.grammar && g.body.some((x, i) => i > 0 && x.t === "sym" && /^(?:cup|cap|setminus)$/.test(x.k));
      if (!this.hasLooseOperator(g.body) && !joined || prob) return inner;
      if (!this.writing && (joined || this.severalArgs(g))) return `${this.say("ofParen")} ${inner}, ${this.w("closeParen")},`;
      return this.wrapGroup("(", inner, "argParen");
    }
    apply(n) {
      if (n.sup) {
        const x2 = this.apply({ ...n, sup: null }).replace(/[,\s]+$/, "");
        if (this.literal && (isNum(n.sup, "2") || isNum(n.sup, "3"))) return this.unit(this.say(isNum(n.sup, "2") ? "squareOf" : "cubeOf").replace("{x}", () => x2));
        return this.proba ? this.sup(this.wrapGroup("(", x2), n.sup, null, { whole: true }) : this.sup(this.tpl("wholeCall", { x: x2 }), n.sup, null);
      }
      const info = this.funcBase(n.f);
      const f = n.f;
      if (isEmptyCall(n.arg)) return this.unit(`${this.node(f)} ${this.say("emptyCall")}`);
      if (this.words && f.t === "script" && f.sup && f.sup.length === 1 && f.sup[0].t === "sym" && /^(?:ast|star|times|plus)$/.test(f.sup[0].k)) return `${this.node(f)}, ${this.node(n.arg)}`;
      const listed = splitTop(n.arg.body, ",;"), numbers = (p) => p.length > 0 && p.every((x2) => x2.t === "num" || isSign(x2) || x2.t === "frac");
      if (!this.network && info && !info.primes && !info.inverse && !info.marked && !this.isScriptLetter(f) && /^[A-Z]$/.test(info.letter) && // (E, F, G are points too when their numbers are apart by a semicolon)
      (!FUNC_LETTERS.has(info.letter) || !this.proba && listed.every(numbers) && n.arg.body.some((x2) => x2.t === "punct" && x2.v === ";")) && listed.length >= 2 && // (only numbers and small letters are coordinates: the cut C(S, \overline{S}) and the value V(i, c) are calls)
      !listed.some((p) => p.some((x2) => x2.t === "accent" || isSet(x2) || x2.t === "id" && /[A-Zcijkmnw]/.test(x2.v))) && !this.severalArgs(n.arg)) {
        return this.unit(this.tpl("point", { p: this.node(n.f), x: this.seq(n.arg.body) }));
      }
      if (f.t === "font" && this.isScriptLetter(f) && f.body.length === 1 && f.body[0].v === "P") {
        return this.tpl("powerSet", { x: this.groupArg(n.arg) });
      }
      const small2 = (x2) => x2.t === "num" || x2.t === "punct" || x2.t === "id" && /[a-z]/.test(x2.v) || x2.t === "script" && !!x2.base && small2(x2.base);
      if (f.t === "script" && f.sub && f.sub.length && !(f.sup && f.sup.length) && !f.primes && this.bareLetter(f.base) === "P" && !(f.sub.length === 1 && /^[XYZ]$/.test(this.bareLetter(f.sub[0]) || "")) && !n.arg.body.every(small2)) {
        return `${this.tpl("of", { f: this.node(f.base), x: this.groupArg(n.arg, true) })} ${this.w("given")} ${this.seq(f.sub, { inProb: true })},`;
      }
      const fname = f.t === "font" && f.body.every((x2) => x2.t === "id") ? f.body.map((x2) => x2.v).join("") : f.t === "text" ? f.v.trim() : "";
      if (fname === "Re" || fname === "Im") return `${this.w(fname === "Re" ? "re" : "im")} ${this.groupArg(n.arg)}`;
      const prob = !!info && (info.letter === "P" || info.letter === "E");
      const parts2 = splitTop(n.arg.body, ",;");
      if (parts2.length >= 2 && parts2.every((p) => p.length && this.isSimple(p) && !p.some((x2) => x2.t === "sym" && x2.k === "dots")) && !(info && info.letter === "P") && !this.words && (this.isNamedFunction(f) || !this.writing)) {
        const each = parts2.map((p) => this.seq(p));
        return this.unit(`${this.tpl("of", { f: this.node(f), x: `${each.slice(0, -1).join(", ")} ${this.w("and")} ${each[each.length - 1]}` })},`);
      }
      const lone = this.proba && !this.writing && info && /^[EV]$/.test(info.letter) && n.arg.t === "group" && n.arg.body.length === 1 && n.arg.body[0];
      const summed = this.proba && (info && /^[EV]$/.test(info.letter) || this.isNamedFunction(f)) && n.arg.t === "group" && n.arg.body.some((x2, i) => i > 0 && x2.t === "sym" && ADDITIVE.has(x2.k));
      const x = summed ? this.wrapGroup("(", this.arg(n.arg.body)) : lone && lone.t === "script" && isNum(lone.sup || [], "2") && !this.spokenParens(lone) ? this.script(lone, { inExp: true }) : this.groupArg(prob && info.letter === "P" ? this.slashGiven(n.arg) : n.arg, prob);
      const name = f.t === "id" && this.isGrowth(f, n.arg) ? this.w(f.v === "O" ? "bigO" : "littleO") : this.node(f);
      return this.unit(this.tpl("of", { f: name, x }) + (this.isSimpleContent(n.arg.body) ? "" : ","));
    }
    fnapply(n, ctx = {}) {
      let fnNode = n.fn, sub = null, sup = null;
      if (fnNode.t === "script") {
        sub = fnNode.sub;
        sup = fnNode.sup;
        fnNode = fnNode.base;
      }
      const k = fnNode.k;
      const name = fnNode.word || this.fnName(k);
      let phrase, endsWithOf = false;
      if (k === "lim" && sub && sub.findIndex((x2) => x2.t === "sym" && x2.k === "to") > 0) {
        const at2 = sub.findIndex((x2) => x2.t === "sym" && x2.k === "to");
        phrase = this.tpl("lim", { v: this.seq(sub.slice(0, at2)), a: this.seq(sub.slice(at2 + 1)) });
        endsWithOf = true;
      } else if (LIMOPS.has(k) && sub && sub.length) {
        phrase = this.tpl("opOver", { op: name, a: severalOf(this.seq(sub, { inSetHead: true })) });
        endsWithOf = true;
      } else {
        phrase = name;
        if (sub && sub.length) phrase = k === "log" ? this.tpl("logBase", { b: this.seq(sub) }) : this.tpl("sub", { b: phrase, s: this.seq(sub) });
        if (sup && sup.length) {
          if (isNegOne(sup)) phrase = this.tpl("fnInverse", { f: phrase });
          else if (isNum(sup, "2")) phrase = this.tpl("fnSquared", { f: phrase });
          else phrase = this.tpl("fnPower", { f: phrase, e: this.seq(sup) });
        }
      }
      if (!n.arg) return phrase;
      const single = n.arg.length === 1 ? n.arg[0] : null;
      if (isEmptyCall(single)) return `${phrase} ${this.say("emptyCall")}`;
      if ((k === "gcd" || k === "lcm") && single && single.t === "group") {
        const parts2 = splitTop(single.body, ",;");
        if (parts2.length === 2 && parts2.every((p) => p.length && this.isSimple(p))) {
          return this.tpl("of", { f: phrase, x: parts2.map((p) => this.seq(p)).join(` ${this.w("and")} `) });
        }
      }
      const operated = !!ctx.next && ctx.next.t === "sym" && (ADDITIVE.has(ctx.next.k) || ctx.next.k === "times" || ctx.next.k === "cdot");
      if ((k === "min" || k === "max" || k === "inf" || k === "sup") && !endsWithOf && single && single.t === "group" && single.open !== "[") {
        const parts2 = splitTop(single.body, ",;");
        if (this.literal && !sub && parts2.length > 1 && parts2.every((p) => p.length) && !parts2.every((p) => this.isSimple(p))) {
          const said2 = parts2.map((p) => this.arg(p).replace(/,$/, ""));
          const x2 = `${said2.slice(0, -1).join(", ")}, ${this.w("and")} ${said2[said2.length - 1]}, ${this.say("endMin").replace("{f}", name.replace(/^(?:le |la |the )/, ""))},`;
          return this.L.code === "fr" ? `${phrase} entre ${x2}` : this.tpl("of", { f: phrase, x: x2 });
        }
        if (parts2.length > 1 && parts2.every((p) => p.length) && !(this.writing && (operated || !parts2.every((p) => this.isSimple(p))))) {
          const said2 = parts2.map((p) => this.arg(p));
          const x2 = `${said2.slice(0, -1).join(", ")} ${this.w("and")} ${said2[said2.length - 1]},`;
          return this.L.code === "fr" ? `${phrase} entre ${x2}` : this.tpl("of", { f: phrase, x: x2 });
        }
      }
      if (this.writing && operated && LIMOPS.has(k) && single && single.t === "group" && single.open === "(") return `${endsWithOf ? phrase : this.tpl("of", { f: phrase, x: "" }).trim()} ${this.wrapGroup("(", this.arg(single.body))}`;
      const isGroup = single && (single.t === "group" || single.t === "script" && single.base && single.base.t === "group");
      const x = isGroup ? this.groupArg(single, k === "Pr") : this.arg(n.arg);
      const pause = n.arg.length > 1 || isGroup && single.t === "group" && !this.isSimpleContent(single.body) || single && single.t === "frac" ? "," : "";
      if (endsWithOf) return `${phrase} ${x}${pause}`;
      return this.tpl("of", { f: phrase, x }) + pause;
    }
    bigop(k, sub, sup) {
      const op = this.op(k);
      if (sub && sub.length && sup && sup.length) {
        const v = sub[0];
        if (this.L.t.opVarFromTo && sub.length > 2 && (v.t === "id" || v.t === "greek") && sub[1].t === "sym" && sub[1].k === "equals") {
          return this.tpl("opVarFromTo", { op, v: this.node(v), a: this.seq(sub.slice(2)), b: this.seq(sup) });
        }
        return this.tpl("opFromTo", { op, a: this.seq(sub), b: this.seq(sup) });
      }
      if (sub && sub.length) return this.tpl("opOver", { op, a: severalOf(this.seq(sub, { inSetHead: true })) });
      return this.tpl("opOf", { op });
    }
    env(n) {
      const rows = n.rows, name = n.name;
      const R = rows.length;
      const C2 = rows.reduce((m, r) => Math.max(m, r.length), 0);
      const cell = (c) => this.seq(c || []);
      if (name === "cases" || name === "dcases" || name === "rcases") {
        if (C2 <= 1) return `${this.tpl("system")}: ${rows.map((r) => cell(r[0])).join("; ")}.`;
        return `${this.tpl("cases")}: ${rows.map((r) => r.map(cell).filter(Boolean).join(", ")).join("; ")}.`;
      }
      if (name === "array" || name === "tabular") {
        return `${this.tpl("table")}. ` + rows.map((r) => {
          const cells = r.map(cell);
          return cells.length > 1 ? `${cells[0]}: ${cells.slice(1).filter(Boolean).join(", ")}` : cells[0];
        }).filter(Boolean).join(". ") + ".";
      }
      if (/matrix$/.test(name)) {
        let s;
        if (R === 1 && C2 === 1) s = cell(rows[0][0]);
        else if (C2 === 1) s = `${this.tpl("colvec")} ${rows.map((r) => cell(r[0])).join(", ")}`;
        else if (R === 1) s = `${this.tpl("rowvec")} ${rows[0].map(cell).join(", ")}`;
        else {
          s = `${this.tpl("matrix", { r: R, c: C2 })}. ` + rows.map((r, i) => `${this.tpl("rowLabel", { i: i + 1 })}: ${r.map(cell).join(", ")}`).join(". ") + ".";
        }
        return name === "vmatrix" ? this.tpl("det", { x: s }) : s;
      }
      return rows.map((r) => r.map(cell).filter(Boolean).join(" ")).filter(Boolean).join("; ");
    }
  };
  var INTERVAL_MAX = 120;
  function matchInterval(src, from, open) {
    let depth = 0, paren = 0, semi = -1, lastComma = -1;
    const limit2 = Math.min(src.length, from + INTERVAL_MAX);
    for (let j = from; j < limit2; j++) {
      const c = src[j];
      if (c === "{") {
        depth++;
        continue;
      }
      if (c === "}") {
        if (depth === 0) return null;
        depth--;
        continue;
      }
      if (depth > 0) continue;
      if (c === "$" || c === "&") return null;
      if (c === "(") {
        paren++;
        continue;
      }
      if (c === ")") {
        if (paren === 0) return null;
        paren--;
        continue;
      }
      if (c === "=") return null;
      if (c === ";") {
        if (semi < 0) semi = j;
        continue;
      }
      if (c === ",") {
        lastComma = j;
        continue;
      }
      let closeChar = null, closeLen = 0;
      if (c === "[" || c === "]") {
        closeChar = c;
        closeLen = 1;
      } else if (c === "\\" && (src.startsWith("\\right[", j) || src.startsWith("\\right]", j))) {
        closeChar = src[j + 6];
        closeLen = 7;
      }
      if (!closeChar) continue;
      const sep = semi >= 0 ? semi : lastComma;
      const dashed = sep < 0 && /^\s*(\d+(?:[.,]\d+)?)\s*(?:--?|–)\s*(\d+(?:[.,]\d+)?)\s*$/.exec(src.slice(from, j));
      if (dashed && (open === "]" || closeChar === "[") && Number(dashed[1].replace(",", ".")) < Number(dashed[2].replace(",", "."))) return { kind: (open === "]" ? "O" : "C") + (closeChar === "[" ? "O" : "C"), a: dashed[1], b: dashed[2], end: j + closeLen };
      if (sep < 0) return null;
      const a = src.slice(from, sep).trim(), b = src.slice(sep + 1, j).trim();
      if (!a || !b) return null;
      const kind = (open === "]" ? "O" : "C") + (closeChar === "[" ? "O" : "C");
      if (kind === "CC") return null;
      return { kind, a, b, end: j + closeLen };
    }
    return null;
  }
  function frenchIntervals(src) {
    let out = "";
    let i = 0;
    const n = src.length;
    while (i < n) {
      let open = null, len = 0;
      if (src.startsWith("\\left", i) && (src[i + 5] === "[" || src[i + 5] === "]")) {
        open = src[i + 5];
        len = 6;
      } else if (src[i] === "[" || src[i] === "]") {
        open = src[i];
        len = 1;
      }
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
  var NAMED_BEFORE = /(?:^|[^\p{L}])(?:langages?|languages?|en|in|codes?|programmes?|programs?|exercices?|exercises?|questions?|parties?|parts?|annexes?|sections?|colonnes?|columns?|classes?|class|types?|enregistrements?|records?|plans?|groupes?|groups?)\s*$/iu;
  function loneNames(line, L3, caps, grammar) {
    return line.replace(new RegExp("([A-Z])→(?=[A-Z](?!\\p{L}))", "gu"), "$1 → ").replace(/(^|[\s({’'])(\*{0,2})([A-Z])(\d{0,2})(?=\*{0,2}(?:[\s:;,)}]|\.?$|\.\s))/g, (all, pre, mark2, c, n, at2) => {
      const before = line.slice(0, at2 + pre.length), after = line.slice(at2 + all.length).replace(/^\*+/, "");
      if (!caps.has(c) || n && !grammar || NAMED_BEFORE.test(before) || before.trimEnd().endsWith(PH_CLOSE) || /\d\s*$/.test(before) || /^\)/.test(after) && !before.includes("(") || /^\.\s/.test(after) && isInitial(line, line.length - after.length, true) || c === "I" && L3.code !== "fr" || c === "Y" && /^\s+a\b/.test(after) || c === "A" && (L3.code === "fr" ? new RegExp("^\\s+(?:partir|cause|travers|la|les?|l['’]|une?|chaque|noter|savoir|retenir|moins|gauche|droite|faire|rendre|priori|posteriori)(?!\\p{L})", "u").test(after) : new RegExp("^\\s+\\p{L}{2,}", "u").test(after) && !new RegExp("^\\s+(?:is|and|or|gives|to|has|does|sends?|must|can|wins?|beats?)(?!\\p{L})", "u").test(after) && !new RegExp("^\\s+(?!uni|one|once|eu|use|usu|uti)[aeiou]\\p{L}+", "u").test(after))) return all;
      return `${pre}${mark2}${L3.w.capital} ${c}${n ? ` ${n}` : ""}`;
    });
  }
  function lettersOf2(texs) {
    const seen = /* @__PURE__ */ new Set();
    for (const tex2 of texs) {
      const s = String(tex2 || "").replace(/\\(?:vec|overrightarrow)\s*(?:\{[^{}]*\}|[A-Za-z])/g, " ").replace(/\\begin\{(?:array|tabular)\}\s*\{[^{}]*\}/g, " ").replace(/\\(?:text[a-z]*|mathrm|operatorname|mbox|mathbb|Bbb|mathds|begin|end)\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/(^|[^A-Za-z])(?:Premier|Suivant|First|Follow|Fermeture|Closure|Transition|Action|Goto|Move|Pile|Stack)(?![A-Za-z])/g, "$1 ");
      for (const m of s.matchAll(/[A-Za-z]/g)) seen.add(m[0]);
    }
    return seen;
  }
  function caseLetters(texs) {
    const seen = lettersOf2(texs), both = /* @__PURE__ */ new Set();
    for (const c of seen) if (c >= "A" && c <= "Z" && seen.has(c.toLowerCase())) both.add(c);
    const greek = /* @__PURE__ */ new Set();
    for (const tex2 of texs) {
      for (const m of String(tex2 || "").matchAll(/\\([A-Za-z]+)/g)) greek.add(GREEK_VARIANTS[m[1]] || m[1]);
      for (const c of String(tex2 || "")) if (UNICODE_GREEK[c]) greek.add(c === c.toLowerCase() ? UNICODE_GREEK[c] : UNICODE_GREEK[c][0].toUpperCase() + UNICODE_GREEK[c].slice(1));
    }
    for (const k of GREEK3) if (greek.has(k) && greek.has(k[0].toUpperCase() + k.slice(1))) both.add("\\" + k);
    return both;
  }
  var BIT_GROUPS = String.raw`[01]+(?:(?:\\[ ,;:]|~)\s*[01]+)*`;
  var BITS_IN_TEX = new RegExp(String.raw`(^|[^\w.,\\])(\(\s*)?(${BIT_GROUPS})(?:(\{,\}|[.,])(${BIT_GROUPS}))?(?![\d.]|\{,\}|,\d)(\s*\))?(?:\s*_\s*(?:\{\s*\(?(\d+)\)?\s*\}|(\d)))?`, "g");
  function looksBinary(groups, fraction3) {
    const all = groups.join("") + (fraction3 ? fraction3.join("") : ""), ones = all.split("1").length - 1;
    if (fraction3) return ones > 1 && all.length > 5;
    if (/^0/.test(all)) return all.length > 2;
    return ones > 1 && (all.length > 7 && !(groups.length > 1 && /^0+$/.test(groups[groups.length - 1]) && groups.slice(1).every((g) => g.length === 3)) || groups.length > 1 && !/^0+$/.test(groups[groups.length - 1]));
  }
  function sayBinary(groups, lang) {
    const say = SAID[lang];
    const field = (chunks2) => {
      const said2 = [];
      let run = 0;
      const digit = chunks2[chunks2.length - 1].slice(-1);
      if (chunks2.length > 1) while (chunks2.length && [...chunks2[chunks2.length - 1]].every((c) => c === digit)) run += chunks2.pop().length;
      else {
        const whole2 = chunks2.pop(), same2 = whole2.length - whole2.split("").reverse().findIndex((c) => c !== digit);
        run = same2 > whole2.length ? whole2.length : whole2.length - same2;
        if (run < 5) run = 0;
        chunks2 = whole2.length < 7 && !run ? [whole2] : whole2.slice(0, whole2.length - run).match(/[01]{1,4}/g) || [];
      }
      if (run && run < 5) {
        for (; run > 0; run -= 4) chunks2.push(digit.repeat(Math.min(4, run)));
        run = 0;
      }
      said2.push(...chunks2.map((c) => c.split("").join(" ")));
      if (run) said2.push(`${said2.length ? `${say.then} ` : ""}${say[digit === "0" ? "zeros" : "ones"].replace("{n}", run)}`);
      return said2.join(", ");
    };
    return groups.every((g) => g.length < 5) || groups.length === 1 ? field([...groups]) : groups.map((g) => field([g])).join(" ; ");
  }
  function readBits(tex2, L3, writing) {
    const lang = L3.code === "fr" ? "fr" : "en";
    const cut = (s) => s.split(/[^01]+/).filter(Boolean);
    const one = (s) => looksBinary(cut(s)) ? `\\text{ ${sayBinary(cut(s), lang)} }` : s;
    if (writing) tex2 = tex2.replace(/\(\s*([01])\s*\)(?=(?:\s|\\[ ,;:]|~)*[01])/g, (_, b) => `\\text{ ${SAID[lang].inParens.replace("{x}", b)}, }`);
    if (/gray/i.test(tex2)) tex2 = tex2.replace(/\(?((?:[01]|\\[ ,;:]|\s)+)\)?\s*_\s*\{?\s*(?:\\(?:text|mathrm)\s*\{\s*)?(?:code\s+)?(Gray|GRAY)\s*\}?\s*\}?/g, (_, b) => `\\text{ ${sayBinary(cut(b), lang)} ${lang === "fr" ? "en code Gray" : "in Gray code"} }`);
    if (/dots/.test(tex2)) tex2 = tex2.replace(/(^|[^\w.,}])([01]{4}(?:(?:\\[ ,;:]|\s)*[01]{4})*)(?:\\[ ,;:]|\s)*\\(?:l?dots|cdots)(?![A-Za-z])\s*([01])(?![\d.,])/g, (_, pre, b, end) => `${pre}\\text{ ${cut(b).map((x) => x.split("").join(" ")).join(", ")}, ${lang === "fr" ? `et ainsi de suite jusqu'au dernier ${end}` : `and so on up to the last ${end}`} }`);
    const out = tex2.replace(BITS_IN_TEX, (all, pre, open = "", a, comma, b, close = "", base1, base2) => {
      const base = base1 || base2, two = base === "2";
      if (base && !two) return all;
      const whole2 = !!open === !!close;
      if (two ? !whole2 : comma && !(comma !== "," && looksBinary(cut(a), cut(b)))) return comma && comma !== "{,}" ? `${pre}${open}${one(a)}${comma}${one(b)}${close}` : all;
      if (!two && !comma) {
        const said3 = one(a);
        return said3 === a ? all : `${pre}${open}${said3}${close}`;
      }
      const said2 = [sayBinary(cut(a), lang), ...comma ? [SAID[lang].comma, sayBinary(cut(b), lang)] : []].join(comma && /[^01{},.]/.test(a + b) ? ", " : " ");
      return `${pre}${two ? "" : open}\\text{ ${said2}${two ? ` ${L3.t.inBase.replace("{b}", "2")}` : ""} }${two ? "" : close}`;
    }).replace(/(^|[^\w([{,.])([01]),M(?![A-Za-z])/g, "$1$2{,}M");
    const wide = /(?:^|[^\w.,}])(0[01]{1,7})(?![\w.,{]|\s*\)?\s*_)/.exec(tex2.replace(/\\[,;: ]/g, ""));
    return !wide || /[2-9]/.test(tex2.replace(/_\s*(?:\{[^{}]*\}|\d)/g, "")) ? out : out.replace(new RegExp(String.raw`(^|[^\w.,}])([01]{${wide[1].length}})(?![\w.,{]|\s*\)?\s*_)`, "g"), (_, pre, b) => `${pre}\\text{ ${b.split("").join(" ")} }`);
  }
  var BINARY_WORDS = /binaire|mantisse|IEEE ?-?754|virgule flottante|base (?:2|deux|two)\b|compl[ée]ment à (?:1|2|un|deux)|\bbinary\b|mantissa|floating[- ]point|(?:one|two)['’]s complement/i;
  var POINT_LINE = /(?:^|[^\p{L}])(?:points?|sommets?|couples?|coordonn[ée]es|vecteurs?|solutions?|origine|optimum|optimale?s?|vertices|vertex)(?![\p{L}])/iu;
  var MEASURE_LINE = /moyenne|probabilit|[ée]cart|fr[ée]quence|[ée]gale? [àa] \(/iu;
  var POINT_BEFORE = new RegExp("(?:^|[^\\p{L}])(?:points?|sommets?|couples?|coordonn[ée]es|vecteurs?|solutions?|origine|optimum|optimale?s?|vertices|vertex)(?:\\s+(?:optimale?s?|optimaux|r[ée]alisables?|admissibles?|extr[êe]mes?|directeurs?|normal|uniques?|critiques?|suivante?s?|de base|du|des|de|la|le|les|polygone|domaine|r[ée]gion|sommet|point|sont|est|donc|is|are|of|the|\\p{Lu}\\d?))*\\s*[:=]?\\s*(?:\\p{Lu}\\d?'?\\s*[:=]?\\s*)?$|\\(\\s*\\p{L}\\w?\\s*[,;]\\s*\\p{L}\\w?\\s*\\)\\s*=\\s*$|\\p{L}\\s*(?:\\*|\\^\\*)\\s*=\\s*$|(?:^|\\s)(?:en|at)\\s*$", "iu");
  var NEXT_POINT = new RegExp("^\\s*(?:[,;]|et|ou|puis|and|or|then|→|->)?\\s*(?:\\p{Lu}\\d?'?\\s*[:=]?\\s*)?$", "u");
  var UNIT_AFTER = /^\s*(?:[€$%°]|(?:mol|kg|g|mg|cm|mm|km|m|ms|s|h|min|L|mL|V|A|W|N|J|euros?|DA|dinars?)(?![\p{L}\p{N}]))/u;
  function typedPoints(text, { proba, vertices }) {
    if (!/\(-?\d+\s*,\s*-?\d/.test(text)) return text;
    return text.split("\n").map((line) => {
      const points = POINT_LINE.test(line) && !MEASURE_LINE.test(line);
      let end = -1;
      return line.replace(/`[^`]*`|\$[^$]+\$|(^|[^\p{L}\p{N}_$\\'’.])([A-Z](?:_?\d|')?)?\((-?\d+(?:,-?\d+)+)\)(?![\p{L}\p{N}^_])/gu, (all, pre, name, list3, at2) => {
        if (list3 === void 0) return all;
        if (name && !vertices && (/^\s*[=*/+×·]/.test(line.slice(at2 + all.length)) || /[=*/+×·]\s*$/.test(line.slice(0, at2 + pre.length)))) return all;
        const items = list3.split(","), two = items.length === 2, from = at2 + pre.length, to = at2 + all.length;
        if (name) {
          const told = /(?:^|[^\p{L}])(?:point|sommet|vertex)s?\s*$/iu.test(line.slice(0, from));
          if (!two || !(vertices || told || !proba && !/^[BEFGNPU]/.test(name))) return all;
          end = to;
          return `${pre}$${name}(${list3.replace(/,/g, ", ")})$`;
        }
        const point = points && (!two || !/^0\d|\d{4}/.test(items[1]) && !UNIT_AFTER.test(line.slice(to)) && (POINT_BEFORE.test(line.slice(0, from)) || end >= 0 && NEXT_POINT.test(line.slice(end, from))));
        if (!point) return all;
        end = to;
        return `${pre}(${list3.replace(/,/g, ", ")})`;
      });
    }).join("\n");
  }
  function separatePoints(s, proba) {
    return s.replace(/\(\s*(-?\d+(?:\s*,\s*-?\d+)+)\s*(?=\\right|\))/g, (all, list3, at2, whole2) => {
      if (/\d,\d/.test(list3) && /,\s/.test(list3)) return all;
      const items = list3.split(/\s*,\s*/), before = whole2.slice(0, at2).replace(/\\left\s*$/, "").replace(/(?:\\[,;: ]|\s)+$/, ""), after = whole2.slice(at2 + all.length).replace(/^(?:\\right\s*)?\)(?:\\[,;: ]|\s)*/, "");
      const law = /(?:^|[^A-Za-z\\])(?:\\(?:mathcal|mathscr|mathrm|mathbb)\s*)?\{?\s*[BNPEGU]\s*\}?$|\\(?:mathcal|mathscr)\s*(?:\{\s*[BNPEGU]\s*\}|[BNPEGU])$/.test(before);
      let several;
      if (items.length > 2) several = !law && !(items.length % 2 === 0 && items.every((x, k) => k % 2 ? !/^(?:0|-.*)$/.test(x) : x === "0"));
      else {
        const name = /(?:^|[^A-Za-z\\{])([A-Z])(?:_\s*(?:\{[^{}]*\}|\w)|'+)?$/.exec(before);
        const value = /^=\s*(?:\\(?:frac|dfrac)|-?\s*\d)/.test(after);
        several = /\\(?:sum|prod|Sigma|Pi)\s*[mMdD]$/.test(before) || (name ? !proba && !/[EFPTUVQXY]/.test(name[1]) && !(name[1] === "B" && items[0] === "0") && !(value && !/[ZW]/.test(name[1])) : !(/^-?0$/.test(items[0]) && items[1].length > 1) && !/^-?\d{4}/.test(items[1]) && (!before || /(?:[=,;(]|\\\{|\\(?:to|in|rightarrow|longrightarrow))$/.test(before)) && (!after || /^(?:[,;)]|\\(?:to|rightarrow|longrightarrow|quad|qquad|text|in|notin|\}))/.test(after)));
      }
      return several ? `(${items.join(", ")}` : all;
    });
  }
  function separateItems(tex2, L3, words, proba = false) {
    let s = tex2.replace(/(\^\s*(?:\{(?!\s*(?:[23*+]|-\s*1|\\\w+)\s*\})[^{}]*\}|[a-zA-Z14-9]))\s*\/(?!\/)/g, (_, up) => `${up} \\text{, ${L3.code === "fr" ? "divisé par" : "divided by"} } `);
    if (!L3.decimalComma) return s;
    const pointed = /\d\.\d/.test(s.replace(/\d\s*\.\s*10\s*\^/g, ""));
    s = s.replace(/(\\times\s*)?(\d+(?:\{?,\}?\d+)?)\s*\.\s*(?=10\s*\^)/g, (all, times = "", n) => /,/.test(n) || !(n === "0" || times && n === "1" || pointed) ? `${times}${n} \\cdot ` : all);
    s = s.replace(/((?:\\mathcal\s*(?:\{\s*[NU]\s*\}|[NU])|\\(?:sim|hookrightarrow)\s*[NU])\s*(?:\\left\s*)?\(\s*-?\d+)\s*,\s*(?=-?\d+\s*(?:\^\s*(?:2|\{\s*2\s*\})\s*)?(?:\\right\s*)?\))/g, "$1 ; ");
    if (!words) s = separatePoints(s, proba);
    const oneNumber = (set, before) => {
      const m = /^\s*(-?)\s*(\d+),(\d+)\s*$/.exec(set);
      if (!m || words || !m[1] && m[2] === "0" && m[3] === "1") return false;
      return !!m[1] || /S(?:_\w)?\s*=\s*$/.test(before) || m[2].length !== m[3].length || m[2] === "0" || Number(m[2]) >= Number(m[3]);
    };
    return s.replace(/\\\{((?:(?!\\\}).)*)\\\}/g, (all, set, at2, whole2) => !/\d,\d/.test(set) || oneNumber(set, whole2.slice(0, at2)) || /;/.test(set) || /\d,\d+\s*,\s/.test(set) || /,\s+\d+,\d/.test(set) ? all.replace(/(\d),(?=\d)/g, "$1{,}") : `\\{${set.replace(/(\d),(?=\d)/g, "$1, ")}\\}`).replace(/(\\(?:min|max|gcd|lcm)\s*\(\s*\d+),(?=\d+\s*\))/g, "$1, ").replace(/(\\[A-Za-z]+\s*|[A-Za-z\d})])?\[(\d+),(\d+)\]/g, (all, pre = "", a, b) => pre && pre[0] !== "\\" && !/[A-Z}]/.test(pre) ? all : `${pre}[${a}, ${b}]`);
  }
  var LAW_SAID = /(?:^|[^\p{L}])(?:lois?\s+(?:de\s+|d['’])?(?:binomiales?|bernoulli|poisson|g[ée]om[ée]triques?|exponentielles?|uniformes?(?:\s+(?:continues?|discr[èe]tes?))?|hyperg[ée]om[ée]triques?|normales?|pascal)|(?:binomial|bernoulli|poisson|geometric|exponential|uniform|hypergeometric|normal)(?:\s+(?:distribution|law))?)$/iu;
  function lawLead(before) {
    const s = String(before || "").slice(-80).replace(/[\s\u00a0*_"«»“”:(]+$/, "");
    if (LAW_SAID.test(s)) return "name";
    if (/(?:^|[^\p{L}])lois?$/iu.test(s)) return "loi";
    if (/(?:^|[^\p{L}])(?:suit|suivent|suive|suivant|suivre|follows?|following)$/iu.test(s)) return "verb";
    return /(?:^|[^\p{L}])(?:est|is)$/iu.test(s) ? "is" : "";
  }
  function typedNorms(typed) {
    const s = typed.replace(/(^|[=(+<>-]\s*)\|\s+\|([^|]*)\|([^|]*[-+][^|]*)\|([^|]*)\|\s+\|/g, "$1||$2|$3|$4||");
    let out = "", i = 0;
    while (i < s.length) {
      const at2 = s.indexOf("||", i);
      if (at2 === -1) break;
      const before = out + s.slice(i, at2), last = before.replace(/(?:\\[,;:! ]|\s)+$/, ""), end = s.indexOf("||", at2 + 2), inner = end === -1 ? "" : s.slice(at2 + 2, end);
      const bars = (before.replace(/\\\||\\left\s*\||\\right\s*\|/g, "").match(/\|/g) || []).length;
      const opens = bars % 2 === 0 && (!last || /(?:[-+=<>,;:(\[{}*/^]|\\[A-Za-z]+)$/.test(last) || /\d$/.test(before) && /[A-Za-z]/.test(inner));
      const inside2 = (inner.match(/\|/g) || []).length;
      if (!opens || !inner.trim() || inside2 % 2) {
        out = s.slice(0, at2) === before ? before + "||" : `${before}||`;
        i = at2 + 2;
        continue;
      }
      const nested = inside2 === 2 && /^[^|]*[^|\s][^|]*\|[^|]*[-+][^|]*\|[^|]*[^|\s][^|]*$/.test(inner);
      if (nested) {
        const [a, b, c] = inner.split("|");
        out = `${before}\\left|\\left|${a}\\right|${b}\\left|${c}\\right|\\right|`;
      } else out = `${before}\\|${inner}\\|`;
      i = end + 2;
    }
    return out + s.slice(i);
  }
  function setSigns(tex2, L3, { proba = false, law = "", grammar = false, network = false } = {}) {
    let s = tex2.replace(/∁/g, "\\complement ").replace(/℃/g, "°C").replace(/\\(?:text|textrm|mathrm|mathit)\s*\{\s*log\s*\}(?=\s*_)/g, () => "\\log").replace(/(?:\\left\s*)?\[\s*(?:\\!\s*)+(?:\\left\s*)?\[/g, "⟦").replace(/(?:\\right\s*)?\]\s*(?:\\!\s*)+(?:\\right\s*)?\]/g, "⟧").replace(
      /(\^\s*\{?\s*)?\\complement(?![A-Za-z])\s*(?:_\s*(?:\{[^{}]*\}|\\[A-Za-z]+|\w))?\s*(?:\^\s*)?(\{[^{}]*\}|\([^()]*\)|\\(?:overline|bar)\s*\{[^{}]*\}|[A-Z](?![A-Za-z])(?:_\s*(?:\{[^{}]*\}|\w))?)/g,
      (all, above, set) => above ? all : `${set[0] !== "{" ? set : /^\{\s*[A-Z]\s*\}$/.test(set) ? set.slice(1, -1).trim() : `(${set.slice(1, -1)})`}^{c}`
    );
    if (proba) {
      s = s.replace(/\[\s*\[([^[\]]*[;,][^[\]]*)\]\s*\]/g, "⟦$1⟧").replace(/\\(?:mathbb|mathbf|mathrm|mathsf|mathit|Bbb|bm|boldsymbol|operatorname)\s*\{\s*([PEV])\s*\}/g, "$1").replace(/(^|[^A-Za-z\\])P\s*\^\s*(\{\s*(?:[A-W]|\\(?:overline|bar)\s*\{?[A-W]\}?)\s*\}|[A-W])(?=\s*(?:\\left\s*)?\()/g, "$1P_$2").replace(
        /(?:\\(?:mathbb|mathbf|mathds|mathbbm|Bbb|bm|boldsymbol)\s*(?:\{\s*1\s*\}|1)|𝟙)\s*_\s*(\{(?:[^{}]|\{[^{}]*\})*\}|\w)(?:\s*(?:\\left\s*)?\(([^()]*?)(?:\\right\s*)?\))?/g,
        (_, set, x, at2, whole2) => `${/[\w)}\]]\s*(?:\\[,;: ]\s*)*$/.test(whole2.slice(0, at2)) && !/\\(?:times|cdot)\s*$/.test(whole2.slice(0, at2)) ? "\\times " : ""}\\text{${L3.t.indicator} }${set.replace(/^\{|\}$/g, "")}${x ? `\\text{ ${L3.t.indicatorAt} }${x}` : ""}`
      );
    }
    if (/#/.test(s)) {
      if (!grammar && !network) s = s.replace(/\\#\s*(?=\\Omega|[A-Z(]|\\\{)/g, () => `\\operatorname{${SAID[L3.code === "fr" ? "fr" : "en"].cardinal}}`);
      s = s.replace(/(\\(?:text|textbf|textit|texttt|mathrm|mathtt)\s*\{[^{}]*)\}/g, (all) => all.replace(/\\?#/g, ` ${L3.w.hash} `)).replace(/\\?#/g, () => `\\text{ ${L3.w.hash} }`);
    }
    if (!grammar && !network && /\|\s*\|/.test(s)) s = typedNorms(s);
    if (law && law !== "is") s = s.replace(/^\s*(?:\\mathrm\s*\{\s*([BPGEUHN])\s*\}|([BPGEUHN]))(?=\s*(?:\\left\s*)?\((?![^()]*[A-Z=])[^()]*\))/, (_, a, b) => `\\mathcal{${a || b}}`);
    return s;
  }
  function latexToSpeech(tex2, lang = "en", opts = {}) {
    const L3 = getLocale(lang);
    tex2 = setSigns(fixTex(String(tex2 ?? "")), L3, opts);
    const grouped = separateItems(opts.bits ? readBits(String(tex2 ?? ""), L3, !!opts.literal) : String(tex2 ?? ""), L3, !!(opts.grammar || opts.network), !!opts.proba).replace(/(\d)(?:\\[,;: ]|\\thinspace|\{\\,\}|~)(?=\d{3}(?!\d))/g, "$1").replace(/([A-Za-z)}\]])\s*\\(?:triangle|bigtriangleup|vartriangle)(?![a-zA-Z])\s*/g, "$1 \\symdiff ").replace(new RegExp("(\\p{Lu}(?:_\\w|_\\{\\w+\\})?'*|\\\\\\}|\\)|\\\\Omega)\\s*\\\\backslash(?![A-Za-z])\\s*(?=\\p{Lu}|\\\\\\{|\\()", "gu"), "$1 \\setminus ");
    const read = opts.grammar ? readRegexes(grouped, L3, !!opts.shapes, !!opts.literal || !!opts.shapes) : grouped;
    const words = !!opts.grammar && (!!opts.words || read !== grouped || writesWords(read));
    const commas = L3.decimalComma || (opts.decimals ?? commaDecimals(grouped) ? "braces" : false);
    const src = frenchIntervals(opts.network ? networkTex(grouped, lang, { xor: new Speaker(L3, { shapes: !!opts.shapes }).sw("xor"), dictation: !!opts.literal, say: (code) => codeToSpeech(code, lang, { inline: true, dictation: !!opts.literal }) }) : opts.grammar ? readGrammar(read, L3, !!opts.shapes, !!opts.literal || !!opts.shapes) : grouped);
    try {
      const nodes = new Parser(smallScripts(src), commas, lang).parseAll();
      const caseSet = /* @__PURE__ */ new Set([...opts.caseSet || caseLetters([src]), ...opts.caps || []]);
      const logic2 = !!opts.logic && (/\\(?:overline|bar|oplus|land|lor|neg|lnot)\b/.test(src) || /\\cdot\b/.test(src) && !/\d/.test(src.replace(/_\s*(?:\{[^{}]*\}|\d)/g, " ").replace(/(^|[^\d.,])[01](?![\d.,])/g, "$1")) || !!opts.plain && /\+/.test(src) && /[A-Z]/.test(src) && /^(?:[A-Z\s+=()]|(?:^|[^\d.,])[01](?![\d.,])|_\s*(?:\w|\{\s*(?:\w+|\\text\s*\{\w+\})\s*\})|\\[,;: ])+$/.test(src));
      const said2 = tidy2(new Speaker(L3, {
        caseSet,
        quantified: opts.quantified || false,
        logic: logic2,
        literal: !!opts.literal,
        proba: !!opts.proba,
        law: opts.law || "",
        grammar: !!opts.grammar,
        shapes: !!opts.shapes,
        words,
        plain: !!opts.plain,
        glue: !!opts.glue,
        memory: !!opts.bits,
        vertices: !!opts.vertices,
        network: !!opts.network,
        bits: !!opts.network && hasBits(grouped) && (/\\oplus|⊕/.test(grouped) ? "all" : true)
      }).seq(nodes));
      return L3.code === "fr" ? contractFrench(said2) : said2;
    } catch {
      return tidy2(src.replace(/\\[a-zA-Z]+/g, " ").replace(/[\\{}^_$&~]/g, " "));
    }
  }
  var NODE = String.raw`(?:[A-Z](?:'|_\s*(?:\{\s*\d+\s*\}|\d+))?|\\(?:overline|bar)\s*(?:\{\s*[A-Z](?:_\d)?\s*\}|[A-Z])|\([^()]{1,40}\)(?:\s*\^\s*\{?[+-]\}?)?)`;
  var ARROW_NEXT = new RegExp(String.raw`(^|[^\w\\{}_^])(${NODE})(\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?=\s*${NODE}(?![\w({]))`, "g");
  var NODE_PATH = new RegExp(String.raw`^\s*(${NODE})(?:\s*(?:-|–)\s*${NODE})*\s*(?:-|–)\s*(${NODE})\s*$`);
  var PATH_WORD = new RegExp("(?:^|[^\\p{L}])(?:cycle|cha[iî]ne|chemin|circuit|parcours|trajet|tourn[ée]e|path|chain|route|walk|tour)[^\\p{L}]*(?:\\p{L}+[^\\p{L}]*)?$", "iu");
  function readArrows(tex2, L3, { writing, before = "", bits, vertices }) {
    const say = SAID[L3.code === "fr" ? "fr" : "en"], out = tex2.trim();
    if (vertices && !/\\lim(?![A-Za-z])|\\mathbb|[ℝℕℤ]/.test(tex2)) tex2 = tex2.replace(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?!\s*[+-]?\s*\\infty)/g, () => "\\nodeTo ");
    const path = NODE_PATH.exec(tex2);
    if (path && (path[1] === path[2] && out.split(/-|–/).length > 3 || PATH_WORD.test(before))) {
      return tex2.replace(/\s*(?:-|–)\s*(?![^(]*\))/g, () => writing ? ` \\text{ ${say.dash} } ` : ", ");
    }
    if (bits) {
      const digits = (b) => `\\text{ ${b.split("").join(" ")} }`;
      if (/(?:\d\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])\s*\d+\s*){2}/.test(tex2)) return tex2.replace(/(\d\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g, "$1\\nodeTo ");
      tex2 = tex2.replace(/((?:^|[^\w}.,])[\dA-F]\s*\\(?:to|(?:long)?rightarrow)\s*)([01]{3,4})(?![\d.,{])/g, (_, pre, b) => pre + digits(b)).replace(/(^|[^\w}.,])([01]{3,4})(?=\s*\\(?:to|(?:long)?rightarrow)\s*[\dA-F](?![\w.,{]))/g, (_, pre, b) => pre + digits(b));
    }
    if (bits) tex2 = tex2.replace(/(\d\s*\}?\s*|(?:^|[^A-Za-z\\])[A-F]\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?=\s*(?:\d|\([\dA-F]+(?:(?:\{,\}|[.,])[\dA-F]+)?\)\s*_|\\text\{ [01] ))/g, (_, pre) => `${pre}\\givesBit `);
    const read = tex2.replace(ARROW_NEXT, (_, pre, node, gap) => `${pre}${node}${gap}\\nodeTo `);
    return writing && read !== tex2 ? read.replace(/\\(?:left|longleft)arrow(?![A-Za-z])/g, () => `\\text{ ${say.leftArrow} }`) : read;
  }
  var SHORT_BEFORE = new RegExp(`(?:^|[\\s(«"“'’])(?:\\*\\*)?(?:\\p{L}\\d?['’′]?|\\uE0D8|\\d{1,2})(?:\\*\\*)?$`, "u");
  var SHORT_AFTER = new RegExp(`^(?:\\*\\*)?(?:\\p{L}\\d?['’′]?|\\uE0D8|\\d{1,2})(?:\\*\\*)?(?=$|[\\s,;:.!?)»"”])`, "u");
  var LETTER_A = /(^|[\s(*])a(?=\**[ \t]*(?:[→⟶➜➔]|->[ \t]))|((?:[→⟶➜➔]|[ \t]->)[ \t]*\**)a(?=$|[\s,;:.!?)*])/gm;
  var PLAIN_ARROW = /[ \t]*[→⟶➜➔][ \t]*|[ \t]+->[ \t]+/g;
  function plainArrows(text, L3, { vertices, dictation }) {
    const say = SAID[L3.code === "fr" ? "fr" : "en"], towards = dictation ? say.arrowTo : L3.grammar.towards;
    const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
    return gluedArrows(text, L3, dictation).split("\n").map((line) => /[→⟶➜➔]| -> /.test(line) ? line.replace(PLAIN_ARROW, (all, at2) => {
      const before = line.slice(0, at2), after = line.slice(at2 + all.length);
      if (/^[ \t>*•|-]*$/.test(before)) return `${/^[ \t]*$/.test(all) ? "" : all.match(/^[ \t]*/)[0]}${say.arrow}, `;
      const from = before.split(/[,;:.!?()|…]\s|\s[–—-]\s|\||[→⟶➜➔]| -> /).pop(), to = after.split(/[,;:.!?()|…](?:\s|$)|\s[–—-]\s|\||[→⟶➜➔]| -> /)[0];
      if (SHORT_BEFORE.test(from) && SHORT_AFTER.test(to) && (vertices || new RegExp("\\p{Lu}|\\uE0D8", "u").test(from.slice(-3) + to.slice(0, 2))) && !/[=<>≤≥]/.test(from.slice(-6) + to.slice(0, 6))) return ` ${towards} `;
      if (/^[+−-]?\s*∞/.test(to) || !vertices && /(?:^|[^\p{L}\p{N}_)])[a-z](?:\([a-z]\))?$/u.test(from) && (/^[+−-]?\d+(?:[.,]\d+)?[+−-]?\s*$/.test(to) || /^[a-z]\s*$/.test(to) && /(?:quand|lorsque|si|when|as) \S+$/iu.test(from))) return all;
      return words(from) <= 3 && words(to) <= 3 && !/[=<>≤≥]/.test(from + to) ? ` ${towards} ` : `, ${say.arrow}, `;
    }) : line).join("\n");
  }
  var DRAWN_LABEL = String.raw`((?:<<|«\s?)[^<>«»\n]{1,20}(?:>>|\s?»)|[^\s\-–—─<>→|$](?:(?:[^\n\-–—─<>→|$]|[\p{L}\p{N}]-(?=[\p{L}\p{N}])){0,28}[^\s\-–—─<>→|$])?)`;
  var DRAWN_ARROWS = new RegExp(String.raw`([^\s!<>\-–—─|])[ \t]*(?:[-–—─]{2,3}[ ]?${DRAWN_LABEL}[ ]?[-–—─]{2,3}[>→]|[-–—─]{2,3}${DRAWN_LABEL}(?:[-–—─][>→]|→)|[–—─]${DRAWN_LABEL}(?:[–—─]?[>→]))[ \t]*(?=[^\s>|])`, "gu");
  var DRAWN_THIN = new RegExp(String.raw`([^\s!<>\-–—─|])([ \t]*)-${DRAWN_LABEL}->[ \t]*(?=[^\s>|])`, "gu");
  var ARROW_THEN = new RegExp(String.raw`(^|[^\p{L}\p{N}_])(${VERTEX})[ \t]*(?:→|-{1,2}>)[ \t]?\(([^()\n]{1,8})\)(?=[ \t]*${VERTEX}(?![\p{L}\p{N}_({[]))`, "gu");
  var DRAWN_EDGE = /(^|[^\p{L}\p{N}_])([A-Z][₀-₉\d]?|s)[ \t]*(?:-(\d{1,3}(?:[/,.]\d{1,3})?)-|[-–—─]{2,3}[ ]?(\d{1,3}(?:[/,.]\d{1,3})?)[ ]?[-–—─]{2,3}|[–—─](\d{1,3}(?:[/,.]\d{1,3})?)[–—─])(?=[ \t]*(?:[A-Z][₀-₉\d]?|t)(?![\p{L}\p{N}_({[]))/gu;
  var LONG_DASHED = /(^[ \t]*|[^\s<!-][ \t]+)[-–—─]{2,}[>→](?=[ \t])/gm;
  var LONG_GLUED = /^([ \t]*(?:(?:[-*+•]|\d+[.)])[ \t]+)?\**[A-Z]'*\**)-{2,}>/gm;
  var HAS_LABEL = /[-–—─]{2,}[ ]?[^\n\-–—─>→]{1,30}$/;
  var shortArrows = (text) => /[-–—─]{2,}[>→]|={2,}>/.test(text) ? text.split(MATHS_OR_CODE).map((part, k) => k % 2 ? part : part.replace(LONG_DASHED, (all, before, at2, whole2) => HAS_LABEL.test(whole2.slice(Math.max(0, at2 - 40), at2) + before) ? all : `${before}→`).replace(LONG_GLUED, (_, before) => `${before} → `).replace(/(^|[ \t])={2,}>(?=[ \t])/gm, (_, before) => `${before}=>`)).join("") : text;
  var typedRules = (text) => joinedRules(boldRules(shortArrows(text)));
  function keyboardArrows(text, L3, { program, net, vertices }) {
    if (!/[-–—─=]>|[-–—─]→|<[-–—─]|[↔⇄⇆]|←|⟵/.test(text)) return text;
    const say = SAID[L3.code === "fr" ? "fr" : "en"];
    return text.split("\n").map((line) => {
      if (line.includes("<!--")) return line;
      let s = line.replace(/([ \t]*)<[-–—─]{2,}>([ \t]*)/g, " <-> ").replace(/([ \t]*)(?:[-–—─]{2,}[>→]|[–—─]>)[ \t]*/g, (all, gap, at2) => !gap && at2 && program ? "-- > " : " → ").replace(/([ \t])={2,}>(?=[ \t])/g, "$1=>").replace(/([ \t])<[-–—─]+(?=[ \t])/g, "$1←");
      if (net || vertices) s = s.replace(/([\p{L}\p{N})*])[ \t]*(?:↔|⇄|⇆|<->)[ \t]*(?=[\p{L}\p{N}(*])/gu, (_, a) => `${a}, ${say.bothWays}, `);
      if (net) s = s.replace(new RegExp("((?:^|[^\\p{L}\\p{N}])\\p{Lu}[\\p{L}\\p{N}]*\\**)[ \\t]*[←⟵][ \\t]*(?=\\**\\p{Lu})", "gu"), (_, a) => `${a}, ${say.leftArrow}, `);
      return s;
    }).join("\n");
  }
  function drawnArrows(text, L3, { dictation, vertices, program }) {
    if (!/[-–—─→]/.test(text)) return text;
    const g = L3.grammar, say = SAID[L3.code === "fr" ? "fr" : "en"], cut = dictation ? "" : ",";
    const by = (label) => `${cut} ${g.by} ${label === "a" && L3.code !== "fr" ? "" : label.trim().replace(/^\[(.*)\]$|^\((.+)\)$/, "$1$2")}${cut} ${g.towards} `;
    return text.split("\n").map((line) => {
      if (!/[-–—─→]/.test(line) || /^\s*[-–—─]{3,}\s*$/.test(line)) return line;
      let s = line.replace(DRAWN_ARROWS, (_, before, a, b, c) => before + by(a || b || c)).replace(DRAWN_THIN, (all, before, gap, label) => !gap && (program || !/[\p{L}\p{N})]/u.test(before) || !/^[\p{L}\p{N}/,.]+$/u.test(label)) ? all : before + by(label));
      if (vertices) {
        s = s.replace(ARROW_THEN, (_, pre, from, label) => pre + from + by(label));
        if (!/=/.test(s)) s = s.replace(DRAWN_EDGE, (_, pre, from, a, b, c) => dictation ? `${pre}${from} ${say.dash} ${a || b || c} ${say.dash} ` : `${pre}${from}, ${say.edge} ${a || b || c}, `);
      }
      return s;
    }).join("\n");
  }
  var EDGE_WORDS = new RegExp("(?:^|[^\\p{L}])(?:arêtes?|arcs?|edges?|kruskal|prim|arbre couvrant|spanning tree)(?!\\p{L})", "iu");
  var PATH_WORDS = new RegExp("(?:^|[^\\p{L}])(?:chemins?|cycles?|circuits?|cha[iî]nes?|tourn[ée]es?|paths?)(?!\\p{L})", "iu");
  var CAPITAL_WORDS = /^(?:PERT|MPM|CPM|GANTT|PRIM|FORD|FLOYD|LIFO|FIFO|DEBUT|FIN|COURT|LONG|OUI|NON|VRAI|FAUX|MIN|MAX|TOTAL|DATE|YES|TRUE|FALSE|START|END)$/;
  var NAMED_PATH = /^(\**)((?=..)s?[A-Z]{1,9}t?)(\**)$/;
  var SOURCE_ARC = /(?:^|[^\p{L}\p{N}])s[A-Z](?![\p{L}\p{N}])/u;
  function edgeNames(text) {
    const outside = (line, fn) => line.split(/(\$[^$]*\$)/).map((part, k) => k % 2 ? part : fn(part)).join("");
    return text.split("\n").map((line) => outside(line, (part) => {
      let s = part.replace(/((?:^|[^\p{L}])(?:chemins?|cycles?|circuits?|cha[iî]nes?|paths?)\s+(?::\s*)?\*{0,2})(s?[A-Z]{1,6}t?)(?![\p{L}\p{N}])/giu, (all, pre, names) => /^(?=..)s?[A-Z]+t?$/.test(names) && !new RegExp("\\p{Lu}{2}\\s+$", "u").test(pre) ? `${pre}$${names}$` : all);
      if (PATH_WORDS.test(line)) s = outside(s, (p) => p.replace(/(^|[^\p{L}\p{N}$-])(s?[A-Z]{1,8}t?)(?![\p{L}\p{N}$-])/gu, (all, pre, names, at2) => {
        const before = line.slice(0, line.indexOf(p) + at2 + pre.length);
        if (names.length < 3 || CAPITAL_WORDS.test(names) || names.length > 6 && names[0] !== names[names.length - 1] && !/^s?[A-H]+t?$/.test(names)) return all;
        return !PATH_WORDS.test(before) || new RegExp("\\p{Lu}{2}['’]?\\s*$", "u").test(before) || new RegExp("^\\s+\\p{Lu}{2}", "u").test(p.slice(at2 + all.length)) ? all : `${pre}$${names}$`;
      }));
      if (EDGE_WORDS.test(line)) s = outside(s, (p) => p.split(/(\{[^{}]*\})/).map((bit, k) => k % 2 && listedSet(bit, 0) ? bit : bit.replace(/(^|[^\p{L}\p{N}$-])([A-Zs][A-Z]|[A-Z]t)(?![\p{L}\p{N}$-])/gu, (all, pre, names) => /^(?:PL|LP|RO|OR|MT|ML|OK|TD|TP|ET|OU|IF|[EI]t)$/.test(names) || names === "At" && !SOURCE_ARC.test(line) ? all : `${pre}$${names}$`)).join(""));
      return s;
    })).join("\n");
  }
  var gluedArrows = (text, L3, dictation) => text.replace(/([\p{Lu}\d]['’′]?)->(?=[\p{Lu}\d])/gu, "$1 → ").replace(/(^|[^\p{L}\p{N}_])([a-z_]\w*(?:\[\w+\])?)->(?=[a-z_]\w)(?!inf)/gu, (_, pre, name) => `${pre}${name} ${SAID[L3.code === "fr" ? "fr" : "en"][dictation ? "arrowTyped" : "arrow"]} `);
  var RANGE = /(^|[\s(«"“:;,])(\d{1,4}(?:[.,]\d{1,2})?)[ \u00a0]?(–|-|\u2012)[ \u00a0]?(\d{1,4}(?:[.,]\d{1,2})?)(?=$|[\s)»"”:;,.!?%])(?![.,]\d)/gm;
  var RANGE_WORD = /(?:pages?|pp?\.|bits?|octets?|ports?|classes?|tranches?|bytes?|lignes?|lines?|questions?|exercices?|exercises?|chapitres?|chapters?|articles?|vers|verses|de|entre|from|between|années?|years?|minutes?|semaines?|weeks?)\s*$/iu;
  var COUNTED_RANGE = new RegExp("^[ \\u00a0]?(?:%|€)|^[ \\u00a0](?:ans?|ann[ée]es?|mois|semaines?|jours?|heures?|min(?:utes?)?|secondes?|personnes?|[ée]l[èe]ves?|[ée]tudiants?|clients?|points?|pts|km|cm|mm|kg|euros?|dinars?|DA|MAD|DH|lignes?|pages?|fois|bits?|octets?|years?|months?|weeks?|days?|hours?|seconds?|people|students?|customers?|times|lines?|bytes?)(?!\\p{L})", "u");
  var RANGE_NAME = /(?:^|[^\p{L}])(?:pages?|bits?|octets?|bytes?|ports?|classes?|tranches?)\s*$/iu;
  var NUMBERED2 = new RegExp("(?:^|[^\\p{L}])(?:chemins?|circuits?|cycles?|tourn[ée]es?|trajets?|itin[ée]raires?|cha[îi]nes?|arcs?|ar[êe]tes?|liaisons?|paths?|routes?|tours?|edges?|links?)(?!\\p{L})", "iu");
  var NUMBERED_END = new RegExp(`${NUMBERED2.source}[ \\u00a0]*:?[ \\u00a0]*$`, "iu");
  var NUMBERED_ROWS = new RegExp("^\\**(?:arcs?|ar[êe]tes?|liaisons?|t[âa]ches?|activit[ée]s?|op[ée]rations?|edges?|links?|tasks?|activit(?:y|ies))(?!\\p{L})", "iu");
  var TWO_ENDS = /^\**\d{1,2}[ \u00a0]?[-–][ \u00a0]?\d{1,2}\**$/;
  var sayNumbered = (path, dash) => {
    const names = path.split(/[ \u00a0]?[-–][ \u00a0]?/);
    return names.join(names.length > 2 ? ", " : ` ${dash} `);
  };
  function numberedPaths(line, dash) {
    if (!/\d[ \u00a0]?[-–][ \u00a0]?\d/.test(line) || !NUMBERED2.test(line)) return line;
    const near2 = (before, after) => !/[=+×*/<>≤≥≈][ \u00a0]*$/.test(before) && !/^[ \u00a0]*[=+×*/<>≤≥≈%]/.test(after);
    return line.replace(/(^|[\s(«"“:;,|])(\d{1,2}(?:[-–]\d{1,2})+)(?=$|[\s)»"”:;,.!?|])(?![.,]\d)/g, (all, pre, path, at2) => {
      const before = line.slice(0, at2 + pre.length);
      return near2(before, line.slice(at2 + all.length)) || NUMBERED_END.test(before) && /-.*-/.test(path) ? pre + sayNumbered(path, dash) : all;
    }).replace(/(\d{1,2}(?:[ \u00a0][-–][ \u00a0]\d{1,2})+)(?=$|[\s)»"”:;,.!?|])(?![.,]\d)/g, (all, path, at2, whole2) => {
      const before = whole2.slice(0, at2), lead = before.split(/[|.;=\d]/).pop();
      return NUMBERED2.test(lead) && !/[\d.,=]$/.test(before) && near2(before, whole2.slice(at2 + all.length)) ? sayNumbered(path, dash) : all;
    });
  }
  function saidDashes(text, L3, { dictation, vertices }) {
    const say = SAID[L3.code === "fr" ? "fr" : "en"];
    if (vertices) text = text.split("\n").map((line) => numberedPaths(line, say.dash)).join("\n");
    text = text.split("\n").map((line) => /^\s*\|?[\s|:-]*$/.test(line) ? line : line.replace(RANGE, (all, pre, a, dash, b, at2) => {
      const before = line.slice(0, at2 + pre.length), after = line.slice(at2 + all.length), grows = asNumber(a) < asNumber(b);
      if (grows && RANGE_NAME.test(before)) return `${pre}${a} ${dictation ? say.dash : say.rangeTo} ${b}`;
      if (/[=+×*/<>≤≥≈-]\s*$/.test(before) || /^\s*[=+×*/<>≤≥≈]/.test(after)) return all;
      const years = /^(?:1\d|20)\d\d$/.test(a) && /^(?:1\d|20)\d\d$/.test(b);
      const cell = /\|\s*$/.test(before) && /^\s*\|/.test(after);
      const counted = grows && (cell || COUNTED_RANGE.test(after));
      if (dash === "-" && !years && !counted && !RANGE_WORD.test(before)) return dictation ? `${pre}${a} ${say.dash} ${b}` : all;
      return `${pre}${a} ${dictation ? say.dash : say.rangeTo} ${b}`;
    })).join("\n");
    return text.replace(/(^|[\s(«"“:;,|])((?:\*{2})?)((?:[A-Z]\d?|s(?=[ \u00a0]?[–-][ \u00a0]?[A-Z]))(?:[ \u00a0]?[–-][ \u00a0]?[A-Z]\d?)*[ \u00a0]?[–-][ \u00a0]?(?:[A-Z]\d?|t))\2(?=$|[\s)»"”:;,.!?|])/gm, (all, pre, bold, path) => {
      const names = path.split(/[ \u00a0]?[–-][ \u00a0]?/);
      if (!vertices && (!dictation || /[a-z]/.test(path))) return all;
      return `${pre}${bold}${names.join(dictation ? ` ${say.dash} ` : names.length > 2 ? ", " : " ")}${bold}`;
    });
  }
  function saidRatios(text, L3) {
    return text.replace(/(^|[^\d\p{L}/.,-])(\d+(?:[.,]\d+)?)\s?\/\s?([1-9]\d*(?:[.,]\d+)?)(?![\d\p{L}/]|[.,-]\d)/gu, (all, pre, a, b, at2) => {
      if (/^(?:1\d|20)\d\d$/.test(a) && /^(?:1\d|20)\d\d$/.test(b)) return all;
      if (a === "24" && b === "7" || /(?:^|[^\p{L}])(?:le|du|au|dès|on|since|until|by)\s$/iu.test(text.slice(Math.max(0, at2 - 8), at2 + pre.length)) || /^\s?(?:d['’]heure|(?:of an )?hour)/.test(text.slice(at2 + all.length))) return all;
      return `${pre}${a} ${L3.code === "fr" ? "sur" : "over"} ${b}`;
    });
  }
  function contractFrench(s) {
    const cap = (src, word) => src[0] === src[0].toUpperCase() ? word[0].toUpperCase() + word.slice(1) : word;
    return String(s).replace(/(^|[^\p{L}'])([Dd]e) (les?|vecteur)\b/gu, (_, pre, de, w) => pre + (w === "le" ? cap(de, "du") : w === "les" ? cap(de, "des") : cap(de, "du") + " vecteur")).replace(/(^|[^\p{L}'])([Àà]) (les?|vecteur)\b/gu, (_, pre, a, w) => pre + (w === "le" ? cap(a, "au") : w === "les" ? cap(a, "aux") : cap(a, "au") + " vecteur")).replace(/(^|[^\p{L}'])([Dd])e (une?)\b/gu, (_, pre, d, u) => `${pre}${d}'${u}`);
  }
  var PH_OPEN = "";
  var PH_CLOSE = "";
  var PH_BASE = 57600;
  var END_PUNCT = /[.!?:;,…。！？؟،؛](?:\s*["'”’»)\]])*$/;
  var EMOJI_RE;
  try {
    EMOJI_RE = new RegExp("[\\p{Extended_Pictographic}\\u{1F3FB}-\\u{1F3FF}\\u{1F1E6}-\\u{1F1FF}\\u200D\\uFE0F\\u20E3]", "gu");
  } catch {
    EMOJI_RE = /[\u2600-\u27BF\uFE0F\u200D]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g;
  }
  function findInlineClose(text, i) {
    const next2 = text[i + 1];
    if (next2 === void 0 || /\s/.test(next2)) return -1;
    const j = inlineEnd(text, i, true);
    return j !== -1 ? j : inlineEnd(text, i, false);
  }
  function inlineEnd(text, i, braces) {
    let depth = 0;
    for (let j = i + 1; j < text.length; j++) {
      const ch = text[j];
      if (ch === "\\") {
        j++;
        continue;
      }
      if (ch === "\n" && text[j + 1] === "\n") return -1;
      if (braces && ch === "{") depth++;
      if (braces && ch === "}") depth = Math.max(0, depth - 1);
      if (ch === "$" && !depth) {
        if (/\s/.test(text[j - 1]) || isDigit(text[j + 1] || "")) continue;
        return j > i + 1 ? j : -1;
      }
    }
    return -1;
  }
  function replaceMath(text, fn, sign2 = "$") {
    let out = "", i = 0;
    const n = text.length;
    while (i < n) {
      const c = text[i];
      if (c === "\\") {
        const two = text.substr(i, 2);
        if (two === "\\[" || two === "\\(") {
          const j = text.indexOf(two === "\\[" ? "\\]" : "\\)", i + 2);
          if (j !== -1) {
            out += fn(text.slice(i + 2, j), two === "\\[", out, text.slice(i, j + 2));
            i = j + 2;
            continue;
          }
        }
        if (text.startsWith("\\begin{", i)) {
          const m = /^\\begin\{([a-zA-Z*]+)\}/.exec(text.slice(i, i + 48));
          if (m) {
            const endTag = `\\end{${m[1]}}`;
            const j = text.indexOf(endTag, i);
            if (j !== -1) {
              out += fn(text.slice(i, j + endTag.length), true, out);
              i = j + endTag.length;
              continue;
            }
          }
        }
        if (two === "\\$") {
          out += sign2;
          i += 2;
          continue;
        }
        out += c;
        i++;
        continue;
      }
      if (c === "$") {
        if (text[i + 1] === "$") {
          const j2 = text.indexOf("$$", i + 2);
          if (j2 !== -1) {
            out += fn(text.slice(i + 2, j2), true, out, text.slice(i, j2 + 2));
            i = j2 + 2;
            continue;
          }
          i += 2;
          continue;
        }
        const j = findInlineClose(text, i);
        if (j !== -1) {
          out += fn(text.slice(i + 1, j), false, out, text.slice(i, j + 1));
          i = j + 1;
          continue;
        }
      }
      out += c;
      i++;
    }
    return out;
  }
  function stripMarkdownLine(line) {
    let s = line;
    if (/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(s) && s.includes("-")) return "";
    if (/^\s*([-*_]\s*){3,}$/.test(s)) return "";
    s = s.replace(/^\s{0,3}(?:>\s?)+/, "");
    s = s.replace(/^\s{0,3}#{1,6}\s+/, "").replace(/\s#{1,6}\s*$/, "");
    s = s.replace(/^\s*[-*+•]\s+(?:\[[ xX]\]\s+)?/, "");
    s = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/<(https?:\/\/[^>\s]+)>/g, "$1");
    s = stripTags(s);
    s = s.replace(/\*\*\*(\S(?:.*?\S)?)\*\*\*/g, "$1").replace(/\*\*(\S(?:.*?\S)?)\*\*/g, "$1").replace(/__(\S(?:.*?\S)?)__/g, "$1");
    s = s.replace(/(^|[^\p{L}\p{N})\]}*\\])\*(\S(?:[^*]*?\S)?)\*(?![\p{L}\p{N}*])/gu, "$1$2");
    s = s.replace(/(^|[\s(])_(\S(?:[^_]*?\S)?)_(?=[\s).,;:!?]|$)/g, "$1$2");
    s = s.replace(/~~(\S(?:.*?\S)?)~~/g, "$1");
    if (s.includes("|")) {
      if (/^\s*\|.*\|\s*$/.test(s) || (s.match(/\|/g) || []).length >= 2) {
        s = s.replace(/^\s*\|(?:\s*\|)*/, "").replace(/\|\s*$/, "").replace(/\s*\|\s*/g, ", ");
      }
    }
    return s.replace(/\\([*_`#~\[\]()>|-])/g, "$1");
  }
  var TYPED_NAME = new RegExp("(^|[^\\p{L}\\p{N}_#/\\\\.:@&=-])(#?\\p{L}[\\p{L}\\p{N}]+(?:_[\\p{L}\\p{N}]+)*_\\p{L}[\\p{L}\\p{N}]+)(?![\\p{L}\\p{N}_])", "gu");
  var STRONG = /\\[a-zA-Z]+|[A-Za-z0-9)\]}]\^|\^\{|_\{|(?:^|[^A-Za-z])[A-Za-z]_[A-Za-z0-9]|[)\]]_[A-Za-z0-9]/;
  var WEAK = /^[A-Za-z0-9+\-*/=<>()[\]{}.,:;|!%^_'\\]+$/;
  var PLAIN_WORD = /^(?:[A-Za-z]{2,}|(?:[cdjlmnst]|qu)['’][a-z]{2,})[.,;:!?]?$/i;
  var UNIT_TEXT = "[A-Za-zµ°Ω]+(?:\\^-?\\d+|[²³])?(?:[./][A-Za-zµ°Ω]+(?:\\^-?\\d+|[²³])?)*";
  var UNIT_TOKEN = new RegExp(`^${UNIT_TEXT}$`);
  var LONE_CAPITAL = /^[A-KM-Z]$/;
  function isPlainUnit(token, L3) {
    const s = token.replace(/[.,;:!?)]+$/, "");
    if (!UNIT_TOKEN.test(s) || LONE_CAPITAL.test(s)) return false;
    const units = L3.units || ENGLISH.units;
    return s.split(/[./]/).every((p) => !!units[p.replace(/(?:\^-?\d+|[²³])$/, "")]);
  }
  function convertBareLatex(line, lang, opts) {
    return mapBareMath(line, lang, (tex2, punct) => " " + latexToSpeech(tex2, lang, opts) + punct);
  }
  var OPERATOR_NEXT = /^(?:[-+*/=<>^_,;:|!)\]]|\\(?:times|cdot|div|pm|mp|in|notin|ni|neq?|leq?|geq?|l[te]qslant|geqslant|equiv|approx|sim|simeq|cong|to|mapsto|implies|iff|mid|mod|bmod|wedge|vee|land|lor|cup|cap|setminus|circ|oplus|otimes|(?:long)?(?:left|right|leftright)arrow|(?:Long)?(?:Left|Right|Leftright)arrow|q?quad|ll|gg|subset(?:eq)?|supset(?:eq)?|propto|parallel|perp)(?![A-Za-z]))/;
  function mapBareMath(line, lang, fn, strongest = STRONG) {
    if (!/\\[a-zA-Z]+|[\^_]/.test(line) && !strongest.test(line)) return line;
    const L3 = getLocale(lang);
    line = line.replace(/(\d)\s*[xX]\s*(?=10\s*\^)/g, "$1 × ").replace(/([\^_])\(([^()\n]{1,60})\)/g, (all, mark2, inner) => /\s/.test(inner) && !new RegExp("\\p{L}{3}", "u").test(inner) ? `${mark2}(${inner.replace(/\s+/g, "")})` : all);
    const toks = [];
    let cur = "", depth = 0;
    for (const ch of line) {
      if (ch === "{") depth++;
      else if (ch === "}") depth = Math.max(0, depth - 1);
      if (/\s/.test(ch) && depth === 0) {
        if (cur) toks.push(cur);
        toks.push(ch);
        cur = "";
      } else cur += ch;
    }
    if (cur) toks.push(cur);
    const isSpace = (t) => /^\s$/.test(t);
    const mathy = (t) => !t.includes(PH_OPEN) && (strongest.test(t) || WEAK.test(t) && !PLAIN_WORD.test(t));
    const unitAfterNumber = (k) => {
      const before = toks[k - 1] && isSpace(toks[k - 1]) ? toks[k - 2] : toks[k - 1];
      return !!before && /\d\)?$/.test(before) && isPlainUnit(toks[k], L3);
    };
    let out = "", i = 0;
    while (i < toks.length) {
      if (isSpace(toks[i]) || !mathy(toks[i]) || unitAfterNumber(i)) {
        out += toks[i++];
        continue;
      }
      if (toks[i] === "y" && toks[i + 2] === "a") {
        out += toks[i++];
        continue;
      }
      if (toks[i] === "a" && toks[i + 2] && !OPERATOR_NEXT.test(toks[i + 2])) {
        out += toks[i++];
        continue;
      }
      let j = i, lastMathy = i, strong = false;
      while (j < toks.length && (isSpace(toks[j]) || mathy(toks[j]))) {
        if (!isSpace(toks[j])) {
          if (j > i && unitAfterNumber(j)) break;
          lastMathy = j;
          if (strongest.test(toks[j])) strong = true;
        }
        j++;
      }
      const run = toks.slice(i, lastMathy + 1).join("");
      if (strong) {
        const m = /^(.*?)(\s*[.,;:!?]*)$/s.exec(run);
        out += fn(m[1], m[2]);
      } else out += run;
      i = lastMathy + 1;
    }
    return out;
  }
  var KNOWN_CS = new Set([SYM_CS, BIGOP_CS, FN_ALIASES, GREEK_VARIANTS, ACCENT_CS, LONG_ARROWS].map(Object.keys).concat(
    [...FN_CS],
    [...FONT_CS],
    [...TRANSPARENT_CS],
    [...GREEK3],
    [...GREEK3].map((g) => g[0].toUpperCase() + g.slice(1)),
    ["frac", "dfrac", "tfrac", "cfrac", "binom", "dbinom", "tbinom", "sqrt", "left", "right", "not", "overset", "underset", "stackrel", "operatorname", "exists"]
  ).reduce((all, list3) => all.concat(list3), []).filter((name) => name.length > 1));
  var BRACED_SET = /(?:^|[^\w\])}.*])\\\{[^{}\\]*[^{}]*\\\}/;
  var STRONG_OR_SET = new RegExp(`${STRONG.source}|${BRACED_SET.source}`);
  var SURE_BARE = /\\[a-zA-Z]{2}|[_^]\{|\\\{/;
  var LINE_START = /^(?:[ \t]*(?:>|#{1,6}|[-*+]|\d{1,9}[.)])[ \t]+)*/;
  function delimitLatex(text, lang) {
    if (!SURE_BARE.test(text)) return text;
    const kept = [];
    const hidden = replaceMath(text, (tex2, display, before, raw = tex2) => `${kept.push(raw) - 1}`, "\\$");
    const delimit = (piece3) => mapBareMath(piece3, lang, (run, punct) => {
      const names = (run.match(/\\[a-zA-Z]+/g) || []).map((name) => name.slice(1));
      const sure = names.length ? names.some((name) => KNOWN_CS.has(name)) : /[_^]\{/.test(run) || BRACED_SET.test(run);
      if (!sure || /[\uE0F4`~]|.\$|__|[A-Za-z]:\\|[A-Za-z]{2,}_(?!\{)/.test(run)) return run + punct;
      const lead = /^(?:a\s+)?[:;,.!?]+(?=\s)\s*/.exec(run);
      let tex2 = run.slice(lead ? lead[0].length : 0).replace(/^\$/, "");
      if ((tex2.match(/\\\|/g) || []).length === 1) tex2 = tex2.replace("\\|", "|");
      return `${lead ? lead[0] : ""}${tex2}${punct}`;
    }, STRONG_OR_SET);
    return hidden.split("\n").map((typed) => {
      if (!SURE_BARE.test(typed)) return typed;
      const line = typed.replace(UNCLOSED, "");
      const start = LINE_START.exec(line)[0];
      const read = start + line.slice(start.length).split(/^[ \t]*\|/.test(line) ? /(\*\*|\|)/ : /(\*\*)/).map(delimit).join("");
      return read.includes("") ? read.replace(/(^|[^\\])\$/g, "$1\\$$").replace(/\uE0F8/g, "$$") : line;
    }).join("\n").replace(/\uE0F4(\d+)\uE0F5/g, (all, i) => kept[i]);
  }
  var SCRIPTS = `[${UP2}${DOWN2}]*`;
  var NUMBER_TYPED = String.raw`\d+(?:[.,]\d+)?`;
  var OPERAND_TYPED = String.raw`(?:(?!(?:si|ni|ai|hi|[Oo]k)(?!\p{L}))[A-Za-z](?:[ijk]{1,2}|\d{0,2})['’]?|[\u0391-\u03A9\u03B1-\u03C9](?:[ijk]{1,2}|\d{1,2})?|${NUMBER_TYPED}(?:[a-gi-z]|[abcknpqxyzABC]{2})?|id|num|nb|val)`;
  var CALL_TYPED = String.raw`(?:[A-Za-z]['’]?|cos|sin|tan|ln|log|exp|max|min)\(`;
  var NOT_LONGER = String.raw`(?![\p{L}\p{N}_'’(]|\s*[-–]\s*\p{L}{3})`;
  var BEFORE_TYPED = String.raw`(?:^|[^\p{L}\p{N}_.,/'’-])`;
  var TYPED_MINUS = new RegExp(String.raw`(${BEFORE_TYPED}(?=[\p{L}\d])|(?=[)\]]))(${OPERAND_TYPED}${SCRIPTS}|${NUMBER_TYPED}[ \u00a0]?%|[)\]]${SCRIPTS})(?:([ \u00a0]+)[-–](?=[ \u00a0]+(?:${OPERAND_TYPED}${SCRIPTS}${NOT_LONGER}|${CALL_TYPED}|[(√]))|([ \u00a0]+)[-–](?=${OPERAND_TYPED}${SCRIPTS}${NOT_LONGER}))`, "gu");
  var ALONE_MINUS = new RegExp(String.raw`^\s*(?:[-*+]\s+)?${OPERAND_TYPED}[ \u00a0]+[-–][ \u00a0]+${OPERAND_TYPED}\s*[.;]?\s*$`, "u");
  var GLUED_MINUS = new RegExp(String.raw`(${BEFORE_TYPED})(?!(?:a-[zf]|c-a-d|\d+(?:[.,]\d+)?-\d)(?![\p{L}\p{N}]))((?:\d+)?[a-z]\d?${SCRIPTS}|[NK]|\d+|[)])[-–](?=(?:\d+(?:[.,]\d+)?[a-z]?|[a-z]\d?)${SCRIPTS}(?![\p{L}\p{N}_'’]|[.,]\d|-\p{L}{2}))`, "gu");
  var AFTER_FORMULA = new RegExp(`(${PH_CLOSE})([ \\u00a0]+)[-–](?=[ \\u00a0]+\\d+[abcknpqxyz]{1,2}[ \\u00a0]*(?:[=+*/)≤≥<>×]|[.;,]?\\s*$))`, "g");
  var TWO_CAPITALS = new RegExp("(^|[=+(:]\\s*)([A-Z]{2})([ \\u00a0]+)[-–](?=[ \\u00a0]+[A-Z]{2}(?!\\p{L}))", "gu");
  var DATES_MINUS = /(^|[^\p{L}\p{N}])([EL][SF]T?)([ \u00a0]+)[-–](?=[ \u00a0]+[EL][SF]T?(?![\p{L}\p{N}]))/gu;
  var AMOUNT = String.raw`(?:max(?:imum)?|min(?:imum)?|recettes?|revenus?|prix|gains?|co[ûu]ts?|charges|d[ée]penses?|capacit[ée]s?|flots?|dates?|d[ée]but|fin|offre|demande|valeur|temps|dur[ée]e|distance|total|somme|moyenne|earliest|latest|revenue|price|costs?|capacity|flow|supply|demand|value|time|duration|sum|mean)(?!\p{L})`;
  var AMOUNTS_MINUS = new RegExp(String.raw`(=[ \u00a0]*${AMOUNT}(?:[ \u00a0]+[\p{L}\d'’]+){0,8})([ \u00a0]+)[-–](?=[ \u00a0]+${AMOUNT})`, "gu");
  var HEADINGS = "exercices?|exos?|questions?|parties?|cas|[ée]tapes?|t[dp]s?|pages?|lignes?|figures?|tableaux?|num[ée]ros?|n°|chapitres?|groupes?|semestres?|it[ée]rations?|phases?|r[èe]gles?|m[ée]thodes?|niveaux?|options?|versions?|solutions?|contraintes?|exemples?|points?|sommets?|t[âa]ches?|sc[ée]narios?|situations?|hypoth[èe]ses?|jours?|[ée]tats?|cours|s[ée]ances?|s[ée]ries?|sections?|annexes?|parts?|steps?|exercises?|problems?|rows?|lines?|tables?|groups?|chapters?|cases?|rules?|methods?|constraints?|examples?|corners?|tasks?|states?|lectures?";
  var HEADING_WORD = new RegExp(`(?:^|[^\\p{L}])(?:${HEADINGS})\\s*(?:n°\\s*)?$`, "iu");
  var CALCULATES = /(?:^|[^\p{L}])(?:calcul(?:e|er|es|ons|ez)|vaut|donne|fait|est|soit|soustrai[rt]e?|obtient|computes?|gives?|is|equals|subtracts?)\s+$/iu;
  var LEADING_MINUS = /(^\s*(?:[-*+]\s+)?|[=≤≥<>(:,;]\s*)[-–](?=(?:\d+(?:[.,]\d+)?)?[A-Za-z]['’]?(?:\d{1,2}|[₀-₉]{1,3})?(?![\p{L}\p{N}_-]))/gu;
  var NEGATIVE = /(^\s*(?=-\d[\d.,]*\s*[+×*/=])|[=≤≥<>≈]\s*|\()[-–][ \u00a0]?(?=\d+(?:[.,]\d+)?(?![\p{L}\p{N}_-]|[.,]\d))/gu;
  function typedMinus(line, minus, vertices) {
    if (!/[-–]/.test(line)) return line;
    const signs = /[=+≤≥<>×]|\s[*/]\s/.test(line);
    if (/[=≤≥<>]|\s\+\s/.test(line)) line = line.replace(LEADING_MINUS, (_, pre) => `${pre}${minus} `).replace(NEGATIVE, (_, pre) => `${pre}${minus} `);
    if (signs && /[^\s(=]\)?[-–][^\s-]/.test(line)) {
      for (let k = 0; k < 2; k++) {
        line = line.replace(GLUED_MINUS, (all, pre, left, at2, whole2) => {
          const before = whole2.slice(0, at2 + pre.length), after = whole2.slice(at2 + all.length);
          if (HEADING_WORD.test(before) || /\[[^\]]*$/.test(before) || vertices && /[a-z]$/.test(left) && /^[a-z]/.test(after)) return all;
          if (/^\s*(?:[-*+]\s+)?$/.test(before) && /^[A-Za-z\d]{1,2}\)/.test(after)) return all;
          return `${pre}${left} ${minus} `;
        });
      }
    }
    if (!/\S[ \u00a0]+[-–][ \u00a0]*\S/.test(line)) return line;
    if (/=/.test(line)) line = line.replace(TWO_CAPITALS, (_, pre, left, gap) => `${pre}${left}${gap}${minus}`);
    line = line.replace(AFTER_FORMULA, (_, formula2, gap) => `${formula2}${gap}${minus}`).replace(DATES_MINUS, (_, pre, left, gap) => `${pre}${left}${gap}${minus}`);
    if (/=/.test(line)) line = line.replace(AMOUNTS_MINUS, (_, left, gap) => `${left}${gap}${minus}`);
    const alone = ALONE_MINUS.test(line);
    return line.replace(TYPED_MINUS, (all, pre, left, gap, tight, at2, whole2) => {
      const before = whole2.slice(0, at2 + pre.length), after = whole2.slice(at2 + all.length).replace(/^\s+/, "");
      const closed = (before.match(/\(/g) || []).length <= (before.match(/\)/g) || []).length;
      const call = new RegExp(`^${CALL_TYPED}`).test(after), scripted = SMALL_SIGN.test(left);
      const label = /^\s*(?:[-*+]\s+)?$/.test(before) && (call ? /^(?:[A-Ha-h]|[2-9]|\d\d)$/ : /^(?:[A-Ha-h]|\d{1,2})$/).test(left) || closed && left !== ")" && /^[A-Za-z\d]{1,2}\)/.test(after);
      const inBrackets = !closed && (/[([]\s*$/.test(before) || /^[A-Za-z\d'’.,]+\s*\)/.test(after));
      const less = /^(?:[i-z]\d?|[NK]|\d+[a-z])$/.test(left) && /^\d/.test(after) || call && (/[)%\d]$/.test(left) || scripted) || scripted && new RegExp("^[\\d(]|^[a-zα-ω](?!\\p{L})", "u").test(after);
      const range = /\[\s*$/.test(before) && /^\d[\d.,]*\s*[[\]]/.test(after);
      const sure = !range && (tight ? signs && !label && !HEADING_WORD.test(before) : alone || inBrackets || !label && !HEADING_WORD.test(before) && (signs || less || CALCULATES.test(before)));
      return sure ? `${pre}${left}${gap || tight}${minus}${tight ? " " : ""}` : all;
    });
  }
  var LABEL_DASH = new RegExp(`((?:^|[^\\p{L}\\p{N}])(?:${HEADINGS})[ \\u00a0]?(?:n°[ \\u00a0]?)?)([\\dA-Za-z]{1,4}(?:\\.\\d{1,2})?)([ \\u00a0]?[a-h]?\\))?(\\*{0,2}[ \\u00a0]+)[-–](?=[ \\u00a0]+(?!\\*{0,2}\\p{L}{3})\\S)(?![ \\u00a0]+\\d+[ \\u00a0]*(?:[).,;:]|$))`, "gimu");
  var Q_DASH = /(^[ \t>*#-]*(?:Q\.?[ \u00a0]?\d{1,2}[a-h]?|(?:[2-9]|1\d|[a-h])(?=\*{0,2}[ \u00a0]+[-–][ \u00a0]+[A-Z]\())\*{0,2}[ \u00a0]+)[-–](?=[ \u00a0]+(?!Q\.?\d)\S)/gm;
  var TYPED_CLASS = /(^|[^\p{L}\p{N}\])])([[\]])[ \u00a0]?(\d+(?:[.,]\d+)?)[ \u00a0]?([-–;])[ \u00a0]?(\d+(?:[.,]\d+)?)[ \u00a0]?([[\]])(?![\p{L}\p{N}(])/gu;
  var CLASS_RANGE = /((?:^|[^\p{L}])(?:classes?|tranches?)[ \u00a0]+)(\d+(?:[.,]\d+)?)[ \u00a0]?[-–][ \u00a0]?(\d+(?:[.,]\d+)?)(?![.,]?\d)/giu;
  var asNumber = (s) => Number(s.replace(",", "."));
  var readyMaths = (text, proba, prose) => {
    const s = prose ? text : labelsAndClasses(String(text), proba);
    return proba ? probaMaths(s, (line) => delimitLatex(line, "fr")) : fixMath(s);
  };
  function labelsAndClasses(text, proba) {
    if (proba && /[-–—]>|→/.test(text)) text = text.split(MATHS_OR_CODE).map((part, k) => k % 2 ? part : part.replace(/([ \t])[-–—]{2,}>(?=[ \t])/g, "$1→").replace(/(^|[^\p{L}\p{N}_$])(P[ ]?\([^()$\n]{1,40}\))[ \t]*→[ \t]*([+−-]?[ ]?(?:∞|\d+(?:[.,]\d+)?))(?![\p{L}\p{N}%/(]|[ \t]*[→/+*×])/gu, (_, pre, left, right) => `${pre}$${left} \\to ${right}$`)).join("");
    if (/[-–]/.test(text)) {
      text = text.replace(LABEL_DASH, (all, head, name, tail = "", gap) => /^(?:\d{1,3}(?:\.\d{1,2})?[a-h]?|[A-Ha-h]|[IVX]{1,4})$/.test(name) ? `${head}${name}${tail}${gap}—` : all).replace(Q_DASH, "$1—");
      if (proba) text = text.replace(CLASS_RANGE, (all, pre, a, b) => asNumber(a) < asNumber(b) ? `${pre}${a} ‒ ${b}` : all);
    }
    if (!/[[\]][ \u00a0]?\d/.test(text)) return text;
    return text.split(MATHS_OR_CODE).map((part, k) => k % 2 ? part : part.replace(TYPED_CLASS, (all, pre, open, a, dash, b, close) => (open === "]" || close === "[" || dash !== ";" && (proba || /[ \u00a0][-–][ \u00a0]/.test(all))) && asNumber(a) < asNumber(b) ? `${pre}$${open}${a} ; ${b}${close}$` : all)).join("");
  }
  function replacePlainSymbols(line, sp, lang) {
    let s = typedMinus(line.replace(/℃/g, "°C"), sp.w("minus"), sp.vertices);
    const word = (k) => ` ${sp.sw(k)} `;
    const power = (e) => {
      if (e === "2") return sp.tpl("squared", { b: "" }).trim();
      if (e === "3") return sp.tpl("cubed", { b: "" }).trim();
      return sp.tpl("power", { b: "", e: e.replace(/^-/, sp.w("neg") + " ") }).trim();
    };
    s = s.replace(new RegExp(`(\\d+(?:[.,]\\d+)?|${PH_CLOSE})(\\s*)(${UNIT_TEXT})(?=$|[\\s,;:!?)]|\\.(?:\\s|$))`, "g"), (m, num, gap, u, at2, whole2) => {
      if (num === PH_CLOSE && sp.measured && !sp.measured.has(whole2[at2 - 1])) return m;
      if (LONE_CAPITAL.test(u.replace(/[²³]$/, "")) || !gap && (num === PH_CLOSE || u.length === 1 || /^[^m][²³]$/.test(u))) return m;
      const said2 = sp.unitWords(u, { force: true, count: num === PH_CLOSE ? null : num });
      return said2 ? `${num} ${said2}` : m;
    });
    s = s.replace(/<=>|<->/g, word("iff")).replace(/=>/g, word("implies")).replace(/->/g, word("to")).replace(/<=/g, word("le")).replace(/>=/g, word("ge")).replace(/!=/g, word("ne"));
    s = s.replace(/([0-9A-Za-z\u00B5\u0391-\u03A9\u03B1-\u03C9)\]])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]+)/g, (_, b, sup) => `${b} ${power([...sup].map((c) => SUP_DIGITS[c]).join(""))} `);
    s = s.replace(/([0-9A-Za-z)\]])\^\(?(-?\d+|[A-Za-z])\)?/g, (_, b, e) => `${b} ${power(e)} `);
    s = s.replace(new RegExp(`[${DOWN2}]+`, "g"), (run) => [...run].map((c) => SMALL_DOWN[c]).join(""));
    s = s.replace(/√\s*\(?([0-9A-Za-z.,]+)\)?/g, (_, x) => ` ${sp.tpl("sqrt", { x })} `).replace(/√/g, ` ${sp.tpl("sqrt", { x: "" })} `);
    s = s.replace(/[½⅓⅔¼¾]/g, (c) => ` ${sp.L.fractions[VULGAR[c]] || VULGAR[c].replace("/", ` ${sp.w("over")} `)} `);
    s = s.replace(/[∑∏∫∬∭∮⋃⋂]/g, (c) => ` ${sp.tpl("opOf", { op: sp.op(BIGOP_CH[c]) })} `);
    s = s.replace(/(\d)\s*[·⋅∙]\s*(?=\d)/g, `$1 ${sp.w("times")} `).replace(/[·⋅∙]/g, " ");
    s = s.replace(/∃\s*!/g, word("existsOne"));
    s = s.replace(PLAIN_SIGNS, (c) => word(SYM_CH[c])).replace(/[∗⁎⋆]/g, word("star")).replace(/↑/g, word("arrowUp")).replace(/↓/g, word("arrowDown")).replace(/⌊([^⌊⌋\n]{1,60})⌋/g, (_, x) => ` ${sp.tpl("floor", { x })} `).replace(/⌈([^⌈⌉\n]{1,60})⌉/g, (_, x) => ` ${sp.tpl("ceil", { x })} `).replace(/[⋮⋱⋰⋯]/g, "…");
    s = s.replace(/[\u2102-\u2131]|[\uD835][\uDC00-\uDFFF]/g, (c) => {
      const l = styledLetter(c);
      return l ? l.v || l.body[0].v : c;
    }).replace(new RegExp(UNKNOWN_SIGN, "g"), word("unknownSign"));
    if (!/^el\b/i.test(lang || "")) {
      s = s.replace(
        /(^|[^\u0370-\u03FF])([\u0391-\u03A9\u03B1-\u03C9ϕϵϑµ])(?![\u0370-\u03FF])/g,
        (m, pre, g) => UNICODE_GREEK[g] ? `${pre} ${sp.greek(UNICODE_GREEK[g], g !== g.toLowerCase())} ` : m
      );
    }
    s = s.replace(/[ℝℕℤℚℂ]/g, (c) => NUMBER_SETS[c]);
    s = s.replace(/\s?=\s?/g, word("equals"));
    s = s.replace(/([\p{L}\p{N})\]])\s*\+\s*(?=[\p{L}\p{N}(\[])/gu, `$1 ${sp.w("plus")} `);
    s = s.replace(/([0-9A-Za-z)\]])\s*\*\s*(?=[0-9A-Za-z(\[])/g, `$1 ${sp.w("times")} `);
    s = s.replace(/(\d)\s+-\s+(?=\d)/g, `$1 ${sp.w("minus")} `);
    s = s.replace(/ < /g, word("lt")).replace(/ > /g, word("gt"));
    return s;
  }
  var REMARK = new RegExp(`(${PH_CLOSE})[ \\t]+(?=\\((?:\\p{L}{2}|[ \\t]*${PH_OPEN}))`, "gu");
  var MULTIPLICITY = /(^|[\s("'«[—–-])([`$]?)(\d{1,4}|n)\.\.(\*|\d{1,4}|n)\2(?=$|[\s)"'»\],;:.!?—–-])/gm;
  var QUANT_PROSE = /(?:^|[^A-Za-zÀ-ÿ])(?:pour tout(?:es?)?|pour une?|pour|avec|for some|quel(?:le)?s? que soi(?:en)?t|soi(?:en)?t|il existe(?: une?)?(?: unique)?|for (?:all|every|any|each)|for|with|there exists?(?: an?)?(?: unique)?|let)\s*$/i;
  var ONE_OF = {
    points: ["le point", "the point"],
    sommets: ["le sommet"],
    coins: ["le coin"],
    cases: ["la case"],
    cellules: ["la cellule"],
    arcs: ["l'arc", "the arc"],
    "arêtes": ["l'arête"],
    paires: ["la paire"],
    cells: ["", "the cell"],
    edges: ["", "the edge"],
    vertices: ["", "the vertex"],
    corners: ["", "the corner"]
  };
  var COORDINATE_WORDS = new RegExp("^(?:\\p{L}{1,2}|moins|minus|plus|sur|over|indice|sub|index|prime|grand|capital|petit|small|virgule|point|and|puis|then|infini|infinity)$", "u");
  var LISTED_PAIRS = "(?:le|the)[ \\uE0D0](?:couple|pair)[ \\uE0D0]((?:[^.;:!?]|[;.](?=[\\s\\uE0D0]?-?\\d|[\\s\\uE0D0]?(?:moins|minus)[\\s\\uE0D0]))*)";
  var PLACE_PAIRS = new RegExp(`(^|[^\\p{L}])((points?|sommets?|coins?|cases?|cellules?|arcs?|arêtes?|couples?|paires?|cells?|edges?|pairs?|vertex|vertices|corners?)\\s+(?:de coordonnées\\s+|with coordinates\\s+)?)${LISTED_PAIRS}`, "giu");
  var PASSES_BY = new RegExp(`((?:^|[^\\p{L}])pass(?:e|ent|ant|es|ing)\\s+(?:par|through)\\s+)(?=(?:le|the)[ \\uE0D0](?:couple|pair)[ \\uE0D0](?:-?\\d|moins|minus))${LISTED_PAIRS}`, "giu");
  function placePairs(s) {
    const others = (rest, one) => {
      let listed = true;
      return rest.split(/((?:le|the)[ \uE0D0](?:couple|pair)[ \uE0D0])/i).map((part, i, all) => {
        if (i % 2 === 0) return part;
        listed = listed && (all[i - 1].match(new RegExp("\\p{L}+", "gu")) || []).every((w) => COORDINATE_WORDS.test(w));
        return listed ? `${one[/^le/i.test(part) ? 0 : 1] || part.trim()} ` : part;
      }).join("");
    };
    return s.replace(PASSES_BY, (_, head, rest) => `${head}${/par\s+$/i.test(head) ? "le" : "the"} point ${others(rest, ONE_OF.points)}`).replace(PLACE_PAIRS, (_, pre, head, noun, rest) => {
      const one = ONE_OF[noun.toLowerCase()];
      return pre + head + (one ? others(rest, one) : rest.replace(/((?:^|[\s,])(?:et|ou|and|or|puis|then)\s+)(?:le couple|the pair)\s+/gi, "$1"));
    }).replace(/(^|[^\p{L}])(point|sommet|coin|case|cellule|arc|arête|couple|paire|cell|edge|pair|vertex|corner)([ \uE0D0])(?:le|the)[ \uE0D0](?:couple|pair)(?=[ \uE0D0])/giu, "$1$2");
  }
  var severalOf = (said2) => said2.replace(new RegExp("^[\\s\\uE0D0]*l[ea][\\s\\uE0D0]+(couple|triplet|liste)(?!\\p{L})", "u"), "les $1s").replace(new RegExp("^[\\s\\uE0D0]*the[\\s\\uE0D0]+(pair|triple|list)(?!\\p{L})", "u"), "the $1s");
  function dedupeVectors(s) {
    return placePairs(s).replace(/(le|the)\uE0D0(couple|pair)\uE0D0(?!-?\d)/g, "$1 $2 ").replace(/\b(vecteurs?|vectors?)\s+(?:vecteur|vector)\s+/gi, "$1 ").replace(/\b(vecteurs|vectors)\b([^.;:!?]*)/gi, (_, head, rest) => head + rest.replace(/(\s*(?:,|\bet\b|\band\b)\s+)(?:vecteur|vector)\s+/gi, "$1")).replace(/\b(angle|segment|ensemble|matrice|tableau|système)\s+(?:l'|le\s+|la\s+)\1\b/gi, "$1").replace(/\b(tout|chaque|aucun)\s+le couple\b/gi, "$1 couple").replace(/\b(for all|for every|for each|every|each|any)[\s\uE0D0]+the[\s\uE0D0]+(pair|triple|list)\b/gi, (_, w, noun) => /all/i.test(w) ? `for all ${noun}s` : `${w} ${noun}`).replace(/\b(des)[\s\uE0D0]+l[ea][\s\uE0D0]+(couple|triplet|liste)\b/gi, "$1 $2s").replace(/\b(set of)[\s\uE0D0]+the[\s\uE0D0]+(pair|triple|list)\b/gi, "$1 the $2s").replace(/\b(il existe)[\s\uE0D0]+l([ea])[\s\uE0D0]+(couple|triplet|liste)\b/gi, (_, w, a, noun) => `${w} un${a === "a" ? "e" : ""} ${noun}`).replace(/\b(there exists)[\s\uE0D0]+the[\s\uE0D0]+(pair|triple|list)\b/gi, "$1 a $2").replace(/\btoute?[\s\uE0D0]+l([ea])[\s\uE0D0]+(triplet|liste)\b/gi, (_, a, noun) => `tout${a === "a" ? "e" : ""} ${noun}`).replace(/\bintervalle\s+l'intervalle\b/gi, "intervalle").replace(/\b(suites?)\s+la suite\b/gi, "$1").replace(/\b(sequences?)\s+the sequence\b/gi, "$1").replace(/\b(angle|segment|set|matrix|table|system)\s+(?:the\s+)?\1\b/gi, "$1").replace(/\binterval\s+the\s+((?:closed|open)\s+)?interval\b/gi, "$1interval");
  }
  var ABBREVIATIONS2 = {
    fr: [
      [new RegExp("(^|[^\\p{L}])c[.\\-]{0,2}à[.\\-]{0,2}d\\.?(?!\\p{L})", "giu"), "$1c'est-à-dire"],
      [new RegExp("(^|[^\\p{L}])p(?:ar)?\\.\\s?ex\\.(?!\\p{L})", "giu"), "$1par exemple"],
      [/(^|[^\p{L}])cf\.(?=\s)/giu, "$1voir"],
      [/(^|[^\p{L}])env\.(?=\s)/giu, "$1environ"],
      [new RegExp("(^|[^\\p{L}\\d] ?|^\\d+ )n°\\s?(?!\\p{L})", "giu"), "$1numéro "]
    ],
    en: [
      [new RegExp("(^|[^\\p{L}\\d] ?|^\\d+ )n°\\s?(?!\\p{L})", "giu"), "$1number "],
      [new RegExp("(^|[^\\p{L}])e\\.\\s?g\\.(?!\\p{L})", "giu"), "$1for example"],
      [new RegExp("(^|[^\\p{L}])i\\.\\s?e\\.(?!\\p{L})", "giu"), "$1that is"],
      [/(^|[^\p{L}])cf\.(?=\s)/giu, "$1see"],
      [/(^|[^\p{L}])approx\.(?=\s)/giu, "$1approximately"],
      [new RegExp("(^|[^\\p{L}])w\\.r\\.t\\.(?!\\p{L})", "giu"), "$1with respect to"]
    ]
  };
  function expandAbbreviations(line, code) {
    let s = line;
    for (const [re, by] of ABBREVIATIONS2[code] || []) s = s.replace(re, by);
    if (code === "fr") s = s.replace(/(^|[^\d.,])(\d{1,3})((?:[   ]\d{3})+)(?!\d)/g, (_, pre, a, rest) => pre + a + rest.replace(/[   ]/g, ""));
    return s;
  }
  var TERM_THEN_WORD = new RegExp("([*_])([A-Za-z]{4,40})\\1(\\s{0,3}\\([*_]?)(\\p{L}{4,40})(?=[*_]?\\s{0,3}[),;])", "gu");
  var MENU_PATH = new RegExp("(?:^|[\\s(:*«])(?:Fichier|Accueil|Insertion|Mise en page|Formules|Données|Révision|Affichage|Développeur|File|Home|Insert|Page Layout|Formulas|Data|Review|View|Developer)(?:\\*{0,2} > \\*{0,2}\\p{Lu}[^>\\n.;(]{1,60}?(?=$|[\\n.;(]|\\*{0,2} > ))+", "gmu");
  var WORD_THEN_TERM = new RegExp("(^|[^\\p{L}])(\\p{L}{4,40})([*_]?\\s{0,3}\\()([*_])([A-Za-z]{4,40})\\4(?=\\s{0,3}[),;])", "gu");
  var bare3 = (w) => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function sameSound(term, word) {
    const a = bare3(term), b = bare3(word), key2 = (w) => w.replace(/z/g, "s").replace(/(.)\1/g, "$1");
    if (key2(a) !== key2(b) || term.toLowerCase() === word.toLowerCase()) return "";
    const pairs = (w) => (w.match(/(.)\1/g) || []).map((p) => p[0].toUpperCase());
    const more = pairs(a).filter((c) => !pairs(b).includes(c)).map((c) => `deux ${c}`);
    const less = pairs(b).filter((c) => !pairs(a).includes(c)).map((c) => `un seul ${c}`);
    const z = a.includes("z") && !b.includes("z") ? ["un Z"] : [];
    const how = [...more, ...less, ...z].join(" et ");
    return `, en anglais${how ? ` avec ${how}` : ""}`;
  }
  var BOLD2 = "";
  var BOLD_END = "";
  var BOLD_MARKS = /[\uE0E2\uE0E3]/g;
  var LETTER_NAMES = {
    fr: {
      "́": "{x} accent aigu",
      "̀": "{x} accent grave",
      "̂": "{x} accent circonflexe",
      "̈": "{x} tréma",
      "̧": "{x} cédille",
      œ: "O E collés",
      æ: "A E collés",
      "'": "apostrophe",
      "-": "trait d'union",
      " ": "espace",
      twice: "deux {x}",
      big: "{x} majuscule",
      none: "{x} sans accent"
    },
    en: {
      "́": "{x} acute",
      "̀": "{x} grave",
      "̂": "{x} circumflex",
      "̈": "{x} diaeresis",
      "̧": "{x} cedilla",
      œ: "O E joined",
      æ: "A E joined",
      "'": "apostrophe",
      "-": "hyphen",
      " ": "space",
      twice: "double {x}",
      big: "capital {x}",
      none: "{x}"
    }
  };
  function spelled(group, base) {
    const say = LETTER_NAMES[base];
    return `${group.split(" ").map((word) => {
      const letters = Array.from(word.normalize("NFC").replace(/’/g, "'")), out = [];
      if (letters.length === 1 && /[aou]/.test(word)) return `${word}, ${say.none.replace("{x}", word.toUpperCase())}`;
      for (let i = 0; i < letters.length; i++) {
        const c = letters[i], low = c.toLowerCase(), [plain, accent] = low.normalize("NFD");
        let name = say[low] || (accent && say[accent] ? say[accent].replace("{x}", plain.toUpperCase()) : low.toUpperCase());
        if (c !== low) name = say.big.replace("{x}", name);
        else if (!accent && letters[i + 1] === c && !say[low]) {
          name = say.twice.replace("{x}", name);
          i++;
        }
        out.push(name);
      }
      return `${word}, ${out.join(", ")}`;
    }).join(" ; ")}.`;
  }
  function markBold(line) {
    if (!line.includes("**") || /^\s*#/.test(line)) return line;
    return line.replace(/\*\*([\p{L}'’ -]{1,60})([.,;:!?]?)\*\*(?!\*)(\s{0,3}:)?/gu, (all, words, sign2, colon, at2) => {
      const group = words.trim();
      if (!new RegExp("\\p{L}", "u").test(group) || group.split(/\s+/).length > 4) return all;
      if ((colon || sign2 === ":") && new RegExp("^[\\s>*+•-]*(?:\\p{L}\\)|\\d+[.)])?\\s*$", "u").test(line.slice(0, at2))) return all;
      return `${BOLD2}${group.split(/\s+/).join(GLUE)}${BOLD_END}${sign2}${colon || ""}`;
    });
  }
  var JOIN = "";
  var ENGLISH_TERM = /(^|[^*_\p{L}\p{N}\\])([*_])([A-Za-z](?:[A-Za-z0-9'’+#./ -]{0,58}[A-Za-z0-9+#])?)\2(?![*_\p{L}\p{N}])/gu;
  function toSpeakable(input, lang = "en", options = {}) {
    return speakable(input, lang, options).split(GLUE).join(" ").replace(BOLD_MARKS, "");
  }
  function speakable(input, lang, { dictation = false, proba, logic: logic2, grammar, network, vertices, caps, plain, decimals, bits, prose = false, program = false, codeVoice = "answer", shapes = false, termVoice, breaks = false } = {}) {
    if (input == null) return "";
    const L3 = getLocale(lang);
    const stash = [];
    const measured = /* @__PURE__ */ new Set();
    const keep = (s, formula2) => {
      const mark2 = String.fromCharCode(PH_BASE + stash.push(s) - 1);
      if (formula2 || /\d\s*$/.test(s)) measured.add(mark2);
      return PH_OPEN + mark2 + PH_CLOSE;
    };
    const voices = codeVoice;
    const topics = topicsOf(input);
    caps = caps || topics.caps;
    plain = dictation && (plain ?? topics.plain);
    if (dictation) caps = /* @__PURE__ */ new Set([...[...caps].filter((c) => c[0] === "\\"), ...plain ? "" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ"]);
    const sp = new Speaker(L3, { shapes, literal: dictation, plain });
    decimals = decimals ?? topics.decimals;
    bits = bits ?? topics.bits;
    proba = proba ?? topics.proba;
    sp.proba = proba;
    sp.vertices = vertices = vertices ?? topics.vertices;
    sp.measured = measured;
    const net = network ?? topics.network, letters = grammar ?? topics.grammar, logical = logic2 ?? topics.logic;
    const written = String(input).replace(/\r\n?/g, "\n");
    let text = readyMaths(written, proba, prose);
    text = text.replace(/```([^\n`]*)\n?([\s\S]*?)(?:```|$)/g, (_, info, body) => {
      let language = info.trim();
      const inItem = /\n( +)$/.exec(body);
      if (inItem) body = body.replace(new RegExp(`^ {1,${inItem[1].length}}`, "gm"), "");
      if (!body.trim() || /\s/.test(language)) {
        body = language + (body ? `
${body}` : "");
        language = "";
      }
      const said2 = net && /^(?:text|txt|plaintext)?$/i.test(language) && networkBlock(body, lang, L3.code === "fr" ? "retour à la ligne" : "new line") || codeToSpeech(body, lang, { language, dictation, voices, breaks });
      return said2 ? `
${keep(said2)}
` : "\n";
    });
    text = text.replace(MULTIPLICITY, (_, pre, mark2, a, b) => pre + (dictation ? keep(codeToSpeech(`${a}..${b}`, lang, { inline: true, dictation, voices })) : sp.tpl("multiplicity", { a: a === "n" ? "N" : a, b: b === "*" ? sp.w("many") : b === "n" ? "N" : b })));
    if (!prose) text = boldSigns(text, letters);
    if (!letters) text = wrappedSigns(text, replaceMath, false, program);
    if (!proba && !prose) text = typedBars(text, letters);
    if (L3.decimalComma && !prose && !letters && !net) text = typedPoints(text, { proba, vertices });
    if (letters) text = wrappedSigns(grammarProse(typedRules(text), L3), replaceMath, true);
    if (letters && !dictation) text = text.replace(/\$M\[(?:\\.|[^$\\\n])*\]\$(?=\s*=\s)/g, (cell) => `${cell},`);
    const noted = /* @__PURE__ */ new Set();
    const told = /* @__PURE__ */ new Set();
    if (!prose) text = text.replace(/\$[^$\n]+\$|`[^`\n]+`|(^|[\s(«"“'’])(\\[ntr0])(?![\p{L}\p{N}{\\(\]])/gu, (all, pre, esc) => esc ? `${pre}\`${esc}\`` : all);
    text = text.replace(/``(?!`)((?:[^`\n]|`(?!`))+)``(?!`)|`([^`\n]+)`/g, (all, wide, one, at2, whole2) => {
      const code = one || wide.replace(/^ (.*\S.*) $/, "$1"), after = whole2.slice(at2 + all.length, at2 + all.length + 20);
      const sure = net && (networkCode(code, lang, { dictation, after }) || "").replace(/ /g, dictation && /^[01 ]{1,24}$/.test(code) ? GLUE : " ") || letters && grammarCode(code, lang, { dictation, shapes, caps, told }), maths2 = !sure && !/⊕/.test(code) && mathsOfCode(code, letters);
      if (maths2) return `$${maths2}$`;
      return keep(sure || /⊕/.test(code) && /^[\w\s⊕=()'.+]+$/.test(code) && latexToSpeech(code.replace(/⊕/g, " \\oplus "), lang, { network: net, logic: !net, literal: dictation, shapes, plain, glue: dictation, ...dictation ? { caseSet: caps } : {} }) || (dictation ? dictatedCode(code, lang, { voices, letters, noted, after }).replace(/ /g, GLUE).split(BREAK).join(" ") : codeToSpeech(code, lang, { inline: true, voices, letters, noted }).replace(/, sans accent$/, "$&" + (/^\s*[\p{L}\p{N}(]/u.test(after) ? "," : ""))));
    });
    if (vertices) text = edgeNames(text);
    if (!proba && !prose) text = typedPrimes(typedSums(typedSets(text, vertices), vertices));
    if (!prose) text = delimitLatex(text, lang);
    const fragments = [];
    replaceMath(text, (tex2) => {
      fragments.push(tex2);
      return "";
    });
    const caseSet = new Set([...caseLetters(fragments).values()].filter((c) => !plain || c[0] === "\\").concat([...caps]));
    sp.caseSet = new Set([...caps].filter((c) => c[0] === "\\"));
    text = replaceMath(text, (tex2, display, before) => {
      const q = QUANT_PROSE.exec(before.replace(/[*_\s]+$/, " "));
      const quantified = q ? /\blet\s*$/i.test(q[0]) ? "let" : true : false;
      const corner = logical && /^\s*([A-Z](?:[A-Z\s]|_\d)*)\\(?:backslash|setminus)\s*([A-Z](?:[A-Z\s]|_\d)*)$/.exec(tex2);
      if (corner) return ` ${keep(SAID[L3.code === "fr" ? "fr" : "en"].rowsCols.replace("{a}", latexToSpeech(corner[1], lang, dictation ? { caps, literal: true } : {})).replace("{b}", latexToSpeech(corner[2], lang, dictation ? { caps, literal: true } : {})))} `;
      if (!letters) tex2 = tex2.replace(/^(\s*\([A-Z](?:_\w|_\{\w+\}|'+)?\))\s*(?:\\[;,:!> ]|~|\s)*(?=\\(?:max|min|begin|left\s*\\\{))/, (all, name) => `${name} \\quad `);
      if (letters) tex2 = ruleRows(tex2.replace(/∣/g, "\\mid "));
      if (!letters && !shapes) tex2 = readArrows(tex2, L3, { writing: dictation, before, bits, vertices });
      const how = { caseSet, quantified, proba, law: lawLead(before), logic: logical, grammar: letters, caps, decimals, bits, network: net, vertices, literal: dictation, shapes, plain, glue: dictation };
      const lent = letters && lendTex(tex2);
      let said2 = lent && namesBack(latexToSpeech(lent.text, lang, how), lent, lang, dictation, told) || latexToSpeech(tex2, lang, how);
      if (!said2) return " ";
      if (/^\s*(?:\\(?:leq?|geq?|leqslant|geqslant|lt|gt)(?![A-Za-z])|[<>≤≥])/.test(tex2)) {
        said2 = said2.replace(/^(?:est|is) /, "");
        if (/^\s*(?:\\[a-z]+|\S)\s*$/.test(tex2)) said2 = said2.replace(/ (?:à|to)$/, "");
      }
      if (L3.code === "fr" && !display && /(?:^|[^\p{L}])(?:de|à)\s*$/iu.test(before.slice(-40)) && /^(?:les?|vecteur|une?)\b/.test(said2)) said2 = JOIN + said2;
      return display ? `
${keep(said2, true)}
` : ` ${keep(said2, true)} `;
    });
    if (dictation && !prose) text = text.replace(TYPED_NAME, (_, pre, name) => pre + keep(dictatedCode(name, lang, { voices, letters, noted }).replace(/ /g, GLUE).split(BREAK).join(" ")));
    text = text.replace(/(^|[^ \t])[ \t]*:=[ \t]*/g, (_, pre) => `${pre} ${SAID[L3.code === "fr" ? "fr" : "en"].assign} `).replace(/(^|\s)<>(?=[\s.,;:)]|$)/gm, (_, pre) => pre + TERMINAL[L3.code === "fr" ? "fr" : "en"]["<>"]);
    if (!prose) {
      if (!proba && !shapes) text = drawnArrows(text, L3, { dictation, vertices, program });
      text = keyboardArrows(text, L3, { program, net, vertices });
      text = text.replace(/(^|[^\p{L}\p{N}_)<])(?:<<([\p{L}]{2,20})>>(?![\p{L}\p{N}_(>])|«(include|extends?|interface|abstract|enumeration|entity|actor|system|boundary|control|service|use|import|access)»)/gmu, (_, pre, a, b) => `${pre}${a || b}, ${SAID[L3.code === "fr" ? "fr" : "en"].chevrons},`);
    }
    if (proba) {
      text = text.replace(/(\d)[ \u00A0\u202F]*€²/g, (_, n) => `${n} euros ${L3.code === "fr" ? "au carré" : "squared"}`);
      text = text.replace(REMARK, "$1, ");
      text = text.replace(/(^[ \t>*•-]*|[ \t]*)[→⟶➜➔][ \t]*/gm, (all, pre, at2, whole2) => (at2 === 0 || whole2[at2 - 1] === "\n" ? pre : ", ") + `${SAID[L3.code === "fr" ? "fr" : "en"].arrow}, `);
    } else if (!shapes) {
      if (L3.code !== "fr" && !net) for (let k = 0; k < 2; k++) text = text.replace(LETTER_A, (_, pre, arrow) => `${pre ?? arrow}`);
      text = net ? gluedArrows(text, L3, dictation) : plainArrows(text, L3, { vertices, dictation });
      text = text.replace(/\uE0D8/g, () => keep("A"));
    }
    if (!shapes && !net) text = saidRatios(saidDashes(text, L3, { dictation, vertices }), L3);
    if ((dictation || proba || letters || caps && caps.size > 2) && !prose && !plain && caps && caps.size) text = text.split("\n").map((l) => l.includes("|") ? l : loneNames(l, L3, caps, letters)).join("\n");
    if (dictation && L3.code === "fr") {
      text = text.replace(TERM_THEN_WORD, (all, mark2, term, open, word) => `${mark2}${term}${mark2}${sameSound(term, word)}${open}${word}`).replace(WORD_THEN_TERM, (all, pre, word, open, mark2, term) => `${pre}${word}${open}${mark2}${term}${mark2}${sameSound(term, word)}`);
    }
    text = text.replace(MENU_PATH, (all) => all.replace(/ > /g, " › "));
    text = text.replace(/(\S)[ \u00a0]*›[ \u00a0]*(?=\S)/g, (_, pre) => `${pre}, ${L3.code === "fr" ? "puis" : "then"} `);
    const termsInEnglish = termVoice ? termVoice === "english" : voices === "mixed" || voices === "english";
    if (termsInEnglish && L3.code === "fr") {
      text = text.replace(ENGLISH_TERM, (all, pre, mark2, term) => term.split(/\s+/).length <= 6 && !looksFrench(term) ? `${pre}${keep(`${VOICE.en}${term}${VOICE.fr}`)}` : all);
    }
    if (net) {
      text = networkProse(text, lang, { keep, dictation, xor: sp.sw("xor"), say: (code) => codeToSpeech(code, lang, { inline: true, dictation, voices }) });
    }
    if (letters) {
      text = text.replace(/^.*(?:\||[;,:] ).*$/gm, (row) => row.replace(
        /([|;,:]\s*)(\$|acc)(?=\s*(?:[|;,]|$))/g,
        (_, pre, w) => `${pre}${w === "$" ? getLocale(lang).grammar.dollar : dictation ? "A C C" : getLocale(lang).grammar.accept}`
      ));
      text = text.replace(new RegExp(`(^|[\\s(«"“])((?!(?:bac|ca|acc)(?!\\p{L}))[abc]{2,}|0[01]{2,})(?![\\p{L}\\p{N}_'’/:-]|[.,]\\d)`, "gu"), (_, pre, w) => `${pre}${w.toUpperCase().split("").join(" ")}`);
      text = text.replace(/\{([^{}\n]*)\}/g, (all, set) => /(?:^|,)\s*[()$]\s*(?=,|$)/.test(set) ? `{${set.replace(/(^|,)\s*([()$])\s*(?=,|$)/g, (_, before, c) => `${before} ${c === "(" ? L3.grammar.open : c === ")" ? L3.grammar.close : L3.grammar.dollar}`)}}` : all);
    }
    if (bits) {
      text = text.replace(/(^|[^\p{L}\p{N}_.,/:-])([01]{4,}(?: [01]{4,})*)(?![\p{L}\p{N}_/:-]|[.,]\d)/gu, (all, pre, s) => looksBinary(s.split(" ")) ? `${pre}${keep(sayBinary(s.split(" "), L3.code === "fr" ? "fr" : "en"))}` : all);
    }
    const sayWords = SAID[L3.code === "fr" ? "fr" : "en"];
    text = dictation ? text.replace(/\uE0E0([^\uE0E1]*)[–—-]\uE0E1/g, `$1${sayWords.dash}`) : text.replace(/^.*\uE0E0.*$/gm, (row) => row.replace(/\uE0E0[^\uE0E1]*\uE0E1[ \t]*[;|]?/g, "").replace(/[ \t]*;[ \t]*$/, "").replace(/ : *$/, ""));
    text = text.replace(/(^|[^\p{L}])((?:[kKMGT]?(?:bits?|octets?|bytes?)))\/s(?![\p{L}\p{N}])/gu, `$1$2 ${sayWords.perSecond}`);
    if (dictation) {
      text = text.replace(/\.[ \u00a0]+(?=[\p{Lu}\d])/gu, (all, at2, whole2) => isShortened(whole2, at2) || isInitial(whole2, at2, true, prose) ? `.${GLUE}` : all).replace(/(^|[^\p{L}\p{N}\])])\[\s?(?:…|\.\.\.)\s?\]/gmu, `$1, ${sayWords.cutOut},`);
      if (prose) text = text.split("\n").map(markBold).join("\n");
      text = text.replace(/([\d$\uE001]\s+)(ET|OU|XOR|AND|OR)(?=\s+[\d$\uE000])/g, (_, pre, op) => `${pre}${op === "XOR" ? op : sayWords.logical.replace("{x}", op)}`);
      text = text.replace(/«\s*([^«»\n]+?)\s*»/g, `${sayWords.openQuote} $1 ${sayWords.closeQuote}`).replace(/(^|[\s(:])["“]([^"“”\n]+)["”](?=$|[\s).,;:!?])/gm, `$1${sayWords.openQuote} $2 ${sayWords.closeQuote}`).replace(new RegExp("(^|[\\s,(])\\[(?!(?:Entr[ée]e|Enter|Ctrl|Alt|Shift|Maj|Tab|[EÉ]chap|Esc|Suppr|Del|Espace|Space|sic)\\b)(\\p{L}[\\p{L}’' -]{2,40})\\](?![([\\p{L}])", "gmu"), `$1$2, ${sayWords.fill},`).replace(new RegExp(`(, ${sayWords.fill}),(?=\\s*(?:$|[.!?;:]))`, "gm"), "$1");
    }
    text = text.replace(/([=∈∉⊂⊆∪∩:|;,]\s*)\{([^{}\n]*\S[^{}\n]*)\}/g, (_, pre, set) => {
      const items = set.trim().replace(/(^|,)\s*([-+*/])\s*(?=,|$)/g, (__, before, op) => `${before} ${SET_SIGN[L3.code === "fr" ? "fr" : "en"][op]}`);
      return `${pre}${L3.t.set.replace("{x}", () => items.trim())}`;
    });
    text = text.replace(COMPARED, (whole2, pre, all, at2, line) => pre === "/" && line[at2 - 1] === "<" ? whole2 : pre + all.replace(/\s*([<>])(=?)\s*/g, (__, c, eq) => ` ${sp.w(eq ? c === "<" ? "le" : "ge" : c === "<" ? "lt" : "gt")} `));
    const lines = [];
    for (const raw of text.split("\n")) {
      let line = stripMarkdownLine(raw);
      line = expandAbbreviations(line, L3.code);
      line = line.replace(CODE_IN_PROSE, (_, pre, code) => {
        const trail = /[.,;:!?]+$/.exec(code);
        const core = trail ? code.slice(0, -trail[0].length) : code;
        return `${pre}${keep(codeToSpeech(core, lang, { inline: true, dictation, voices, noted }))}${trail ? trail[0] : ""}`;
      });
      line = line.replace(SMALL_AFTER_NAME, (all, pre, name, signs) => /[^⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]|^⁻$/.test(signs) ? `${pre}${name}${smallScripts(signs)}` : all);
      line = convertBareLatex(line, lang, { caseSet, decimals, bits, literal: dictation, logic: logical, shapes, plain, glue: dictation, proba });
      line = replacePlainSymbols(line, sp, lang);
      line = line.replace(/#(?=[\p{L}\p{N}_])/gu, () => ` ${L3.w.hash} `).replace(/([\p{L}\p{N}])#(?=[\s.,;:!?)»"”]|$)/gu, (_, c) => `${c} ${L3.w.hash}`);
      line = line.replace(EMOJI_RE, " ").replace(/[*#`~|\\^_]/g, " ").replace(/[{}]/g, " ").replace(/\s+/g, " ").trim();
      if (!line) continue;
      if (!END_PUNCT.test(line)) line += ".";
      lines.push(line);
    }
    let out = lines.join(" ");
    const restore = new RegExp(PH_OPEN + "([\\uE100-\\uF8FF])" + PH_CLOSE, "g");
    out = out.replace(restore, (_, ch) => stash[ch.charCodeAt(0) - PH_BASE] ?? "");
    if (out.includes(JOIN)) {
      out = out.replace(
        new RegExp(`(^|[^\\p{L}])([Dd]e|[Àà])\\s+${JOIN}(les?|vecteur|une?)(?!\\p{L})`, "gu"),
        (_, pre, prep, w) => contractFrench(`${pre}${prep} ${w}`)
      ).split(JOIN).join("");
    }
    out = sayMarks(dedupeVectors(out), lang);
    return out.replace(/\s+/g, " ").replace(/\s+([,;.:!?،؛)])/g, "$1").replace(/\(\s+/g, "(").replace(/([,;،؛])(?:\s*[,;،؛])+/g, "$1").replace(/[,;،؛]\s*([.!?])/g, "$1").replace(/([.!?:])\s*[,;،؛]/g, "$1").replace(/([!?])\s*\./g, "$1").replace(/:\s*\./g, ":").replace(/\.(?:\s*\.)+/g, ".").trim();
  }
  function splitSpoken(text, max = 300) {
    const s = String(text || "").trim();
    if (!s) return [];
    const len = (x) => stripVoices(x).length;
    if (len(s) <= max) return [s];
    const parts2 = [];
    const re = /[.!?]\s+/g;
    let start = 0, m;
    while (m = re.exec(s)) {
      parts2.push(s.slice(start, m.index + 1));
      start = m.index + m[0].length;
    }
    if (start < s.length) parts2.push(s.slice(start));
    for (let k = 0; max >= 100 && k < parts2.length; k++) {
      if (len(parts2[k]) <= max) continue;
      const soft = [...parts2[k].slice(0, max).matchAll(/[;:,]\s+/g)].map((x) => x.index + 1);
      const best = [/;/, /[:,]/].map((mark2) => soft.filter((at2) => mark2.test(parts2[k][at2 - 1])).pop() || 0).find((at2) => at2 > max / 3);
      if (best) parts2.splice(k, 1, parts2[k].slice(0, best), parts2[k].slice(best).trim());
    }
    const out = [];
    let cur = "";
    for (const p of parts2) {
      if (cur && len(cur) + 1 + len(p) > max) {
        out.push(cur);
        cur = p;
      } else cur = cur ? `${cur} ${p}` : p;
    }
    if (cur) out.push(cur);
    return out;
  }
  var CUT_BEFORE = {
    fr: [
      [
        "si et seulement si",
        "implique",
        "équivaut à",
        "donc",
        "car",
        "tels que",
        "tel que",
        "telle que",
        "pour tout",
        "il existe",
        "alors",
        "ouvrez",
        "(",
        "chevron ouvrant",
        "accolade ouvrante"
      ],
      ["et", "ou", "égale", "où"],
      ["est inclus dans", "appartient à", "n'appartient pas à", "est"]
    ],
    en: [
      [
        "if and only if",
        "implies",
        "is equivalent to",
        "so",
        "since",
        "such that",
        "for all",
        "for every",
        "there exists",
        "then",
        "open",
        "("
      ],
      ["and", "or", "equals", "where"],
      ["is a subset of", "is in", "is not in", "is"]
    ]
  };
  var SHAPE_START = /^\((?:signe|un|une|deux|trois|double|grand|a|an|two|three|avec|with)$/;
  var CUT_AFTER = [
    "fermez la parenthèse",
    "fermez le crochet",
    "chevron fermant",
    "accolade fermante",
    "close parenthesis",
    "close bracket",
    "close angle bracket",
    "close brace"
  ];
  var NO_END = /* @__PURE__ */ new Set([
    "de",
    "du",
    "des",
    "à",
    "au",
    "aux",
    "le",
    "la",
    "les",
    "l'",
    "un",
    "une",
    "en",
    "sur",
    "dans",
    "ouvrez",
    "fermez",
    "the",
    "of",
    "to",
    "a",
    "an",
    "in",
    "by",
    "from",
    "open",
    "close",
    "over",
    "fois",
    "times",
    "plus",
    "moins",
    "minus",
    "vers",
    "signe"
  ]);
  var TOGETHER = [
    [/(la) (lettre) (grecque) (?=\S)|(the) (Greek) (letter) (?=\S)/g, (x) => x.replace(/ /g, GLUE)],
    [/ flèche vers la (gauche|droite)/g, ` flèche${GLUE}vers${GLUE}la${GLUE}$1`],
    [/ (en|in) (base \d+|code Gray|Gray code)(?![\w,.]\w)/g, (_, a, b) => ` ${a}${GLUE}${b.replace(" ", GLUE)}`],
    [/ point (d'exclamation|d'interrogation)/g, ` point${GLUE}$1`],
    [/(^|[\s\uE0D0\uE00E\uE00F])(barre verticale|vertical bar|se dérive(?: étoile| plus)?(?: en)?)(?=[\s,;:.\uE0D0]|$)/g, (_, pre, x) => pre + x.replace(/ /g, GLUE)],
    // the name of one sign: double et commercial, tiret supérieur
    [
      /(^|[\s\uE0D0\uE00E\uE00F])((?:double )?(?:et commercial|barre verticale|ampersand|vertical bar)|double (?:[ée]gal|étoile|deux-points|inférieur|supérieur|equals|star|colon|less than|greater than)|triple (?:[ée]gal|equals)|(?:égal|tiret) supérieur|tiret bas|accent circonflexe|(?:dash|equals) greater than|(?:exclamation|question) mark|exclamation point)(?=[\s,;:.\uE0D0]|$)/g,
      (_, pre, x) => pre + x.replace(/ /g, GLUE)
    ],
    // C P I, spelled: one name
    [/(^|\s)([A-Z](?: [A-Z]){1,4})(?=[\s,;:.]|$)/g, (_, pre, name) => pre + name.split(" ").join(GLUE)],
    [/(^|[\s\uE0D0])(le|the) (couple|pair|triplet|triple) (?=\S)/g, `$1$2${GLUE}$3${GLUE}`],
    // (\uE00E and \uE00F: the marks of the voices)
    [/(^|[\s\uE0D0\uE00E\uE00F])(crochet|parenth[eè]se|chevron|accolade) (ouvrante?|fermante?)(?=[\s,;:.\uE0D0]|$)/g, `$1$2${GLUE}$3`],
    // := and ::= are one sign, E.val one name
    [/(^|[\s\uE0D0\uE00E\uE00F])((?:deux-points )+[ée]gal|(?:colon )+equals)(?=[\s,;:.\uE0D0]|$)/g, (_, pre, x) => pre + x.replace(/ /g, GLUE)],
    [/ ([\uE00E\uE00F]?)(point|dot) (?=\S)/g, `${GLUE}$1$2${GLUE}`],
    [/(^|[\s\uE0D0\uE00E\uE00F])(en majuscules|all caps) (?=\S)/g, (_, pre, x) => pre + x.replace(" ", GLUE) + GLUE],
    // an item [C → c • C, c/d], (x, L B): short enough to be heard whole
    [/(^|[\s\uE0D0'’])(crochet\uE0D0ouvrant (?:(?!crochet)[^;.]){1,110}crochet\uE0D0fermant|parenth[eè]se\uE0D0ouvrante (?:(?!parenth)[^;.]){1,60}parenth[eè]se\uE0D0fermante|open square bracket (?:(?!square)[^;.]){1,110}close square bracket|open parenthesis (?:(?!parenth)[^;.]){1,60}close parenthesis)/g, (_, pre, x) => pre + x.replace(/ /g, GLUE)],
    [/(^|[\s\uE0D0\uE00E\uE00F])(open|close) (angle bracket|square bracket|brace|paren(?:thesis)?)(?=[\s,;:.\uE0D0]|$)/g, (_, pre, a, b) => pre + a + GLUE + b.replace(" ", GLUE)],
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
    [new RegExp("(^|[\\s\\uE0D0'’\\uE00E\\uE00F])(grand|petit|capital|small|majuscule|minuscule|lower-case) (?=\\p{L}(?!\\p{L}))", "giu"), `$1$2${GLUE}`],
    [/ (indice|puissance|sub|sup|exposant|superscript) (?=\S)/g, `${GLUE}$1${GLUE}`],
    [/ au (carré|cube)(?=[\s,;:.\uE0D0]|$)/g, `${GLUE}au${GLUE}$1`],
    [/ (squared|cubed|prime|seconde)(?=[\s,;:.\uE0D0]|$)/g, `${GLUE}$1`],
    [/(^|[\s\uE0D0])([\dD]) (?=[\dA-Z](?![\p{L}\d]))/gu, `$1$2${GLUE}`],
    [/(^|[\s\uE0D0])([\dD]) (?=[\dA-Z](?![\p{L}\d]))/gu, `$1$2${GLUE}`],
    // Q 1: one name; "par A vers Q 1": one arrow
    [new RegExp("(^|[\\s\\uE0D0])([A-Z]) (?=\\d{1,3}(?![\\p{L}\\d])(?![\\s\\uE0D0][A-Z](?!\\p{L})))", "gu"), `$1$2${GLUE}`],
    [
      /(^|[\s\uE0D0])(par|with) ((?:(?:grand|petit|capital|small|virgule|comma|epsilon|indice|sub|[A-Z]|\d+)[\s\uE0D0])+)(vers|to) (?=\S)/g,
      (_, pre, by, label, to) => `${pre}${by}${GLUE}${label.split(" ").join(GLUE)}${to}${GLUE}`
    ]
  ];
  function cutLong(words, lang, max) {
    const upTo = [0];
    for (const w of words) upTo.push(upTo[upTo.length - 1] + wordsIn(w));
    const total = upTo[words.length];
    if (total <= max || words.length < 2) return [words];
    const tiers = CUT_BEFORE[lang === "fr" ? "fr" : "en"];
    const lower = words.map((w) => stripVoices(w).toLowerCase().replace(/[,;:.]+$/, ""));
    const opens = (w) => !!w && w.startsWith("(") && !SHAPE_START.test(w);
    const loose = lower.map((w) => w.split(GLUE).join(" "));
    const phraseAt = (i, phrase) => phrase === "(" ? opens(lower[i]) : `${loose.slice(i, i + 5).join(" ")} `.startsWith(`${phrase} `);
    const closesBefore = (i) => {
      const said2 = ` ${loose.slice(Math.max(0, i - 3), i).join(" ")}`;
      return CUT_AFTER.some((p) => said2.endsWith(` ${p}`));
    };
    const middle = total / 2, off = (i) => Math.abs(upTo[i] - middle);
    const inShape = (i) => {
      if (SHAPE_START.test(lower[i])) return true;
      for (let j = i - 1; j >= 0 && j >= i - 10; j--) {
        if (lower[j].includes(")")) return false;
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
    let at2 = -1;
    for (const [t, list3] of tiers.entries()) {
      at2 = nearest((i) => list3.some((p) => phraseAt(i, p)) || t === 0 && closesBefore(i));
      if (at2 > 0) break;
    }
    if (at2 < 0) at2 = nearest((i) => !NO_END.has(lower[i - 1]));
    if (at2 < 0) {
      for (let i = 1; i < words.length; i++) if (at2 < 0 || off(i) < off(at2)) at2 = i;
    }
    return [...cutLong(words.slice(0, at2), lang, max), ...cutLong(words.slice(at2), lang, max)];
  }
  var SET_BEGINS = /(?:l'ensemble|the set) \S+(?: \S+)?,$/i;
  var LINK_WORD = /^(?:égale|fois|plus|moins|sur|et|ou|de|à|si|vers|donc|avec|union|inter|equals|times|minus|over|and|or|of|to|if|so|with|for)$/i;
  function dictationGroups(text, lang = "en", max = 10) {
    const out = [];
    const base = lang === "fr" ? "fr" : "en";
    const whole2 = String(text || "").replace(asidesIn(base), (x) => x.replace(/ /g, ASIDE_GLUE));
    const said2 = TOGETHER.reduce((s, [re, by]) => s.replace(re, by), whole2).replace(/ (?=\([^() ]*\uE0D3)/g, GLUE);
    for (const sentence of splitSpoken(said2, 1)) {
      let cur = [], from = 0;
      const flush = () => {
        if (cur.length) out.push(cur.join(" "));
        cur = [];
        from = 0;
      };
      for (const clause of sentence.match(/(?:[^,;:]|[,:](?=\d)|[,;:](?=\uE0D0))+[,;:]?/g) || [sentence]) {
        let words = clause.trim().split(/\s+/).filter(Boolean);
        if (!words.length) continue;
        if (cur.length && cur.length < 3 && !/[,;:]$/.test(cur[cur.length - 1]) && wordsIn(clause) > max) {
          words = [...cur, ...words];
          cur = [];
        }
        if (cur.length && wordsIn(cur.join(" ")) + wordsIn(clause) > max) {
          const last = cur.slice(from), begun = from > 0 && wordsIn(clause) < 4 && SET_BEGINS.test(last.join(" ")) && wordsIn(last.join(" ")) + wordsIn(clause) <= max;
          if (begun) cur = cur.slice(0, from);
          flush();
          if (begun) cur = last;
        }
        if (wordsIn(clause) > max) {
          for (const piece3 of cutLong(words, lang, max)) out.push(piece3.join(" "));
          continue;
        }
        from = cur.length;
        cur.push(...words);
      }
      flush();
    }
    for (let i = 0; i < out.length; i++) {
      if (!LINK_WORD.test(stripVoices(out[i]).trim())) continue;
      if (i + 1 < out.length) out.splice(i, 2, `${out[i]} ${out[i + 1]}`);
      else if (i) out.splice(i - 1, 2, `${out[i - 1]} ${out[i]}`);
    }
    return out.map((group) => group.split(GLUE).join(" ").split(ASIDE_GLUE).join(" "));
  }
  function writingPause(text, { code = false, mathShare = 0 } = {}) {
    const words = String(text || "").replace(asidesIn("fr"), "").replace(asidesIn("en"), "").replace(/la lettre grecque |the Greek letter /g, "").split(/\s+/).filter(Boolean).length;
    if (code) return Math.min(10, Math.max(1.5, Math.round(words * 5) / 10));
    const perWord = 2 - 1.5 * Math.min(1, Math.max(0, mathShare));
    return Math.min(20, Math.max(1.5, Math.round(words * perWord * 10) / 10));
  }
  function mathShareOf(md) {
    const s = String(md || "");
    if (!s.trim()) return 0;
    const math = (s.match(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g) || []).join("").length;
    return math / s.trim().length;
  }
  function rowCells(line) {
    const s = String(line || "").trim();
    if (s.length < 3 || s[0] !== "|" || !s.endsWith("|") || s.includes("\n")) return null;
    const cells = [];
    let cell = "", mode = "";
    for (let i = 1; i < s.length; i++) {
      const c = s[i];
      if (!mode && c === "`" && s[i + 1] === "`") {
        const end = s.indexOf("``", i + 2);
        if (end > 0) {
          cell += s.slice(i, end + 2);
          i = end + 1;
          continue;
        }
      }
      if (c === "\\" && mode !== "`" && i + 1 < s.length) {
        cell += c + s[++i];
        continue;
      }
      if (mode) {
        if (c === mode) mode = "";
      } else if (c === "`" || c === "$" && !/\s/.test(s[i + 1] || " ")) {
        if (s.indexOf(c, i + 1) > 0) mode = c;
      } else if (c === "|") {
        cells.push(cell.trim());
        cell = "";
        continue;
      }
      cell += c;
    }
    return cell.trim() ? null : cells;
  }
  var EMPTY_CELL = /^(?:[-–—]|&nbsp;)?$/;
  var IS_DOT = /^(?:\.|`\.`|\$\\?\.\$|\$\\text\{\.\}\$)$/;
  var TABLE_RULE2 = /^\s*\|(?:\s*:?-{2,}:?\s*\|)+\s*$/;
  var ARROW4 = String.raw`(?:→|->|\\(?:long)?rightarrow(?![A-Za-z])|\\to(?![A-Za-z]))`;
  var STAR = String.raw`\\?(?:\*|ast(?![A-Za-z]))`;
  var STATE_COLUMN = /[ée]tat|state|δ|\\delta|\b(?:AF[DN]|[DN]FA)\b|^$/i;
  var STATE_MARKS = [
    ["start", new RegExp(String.raw`^\$\s*${ARROW4}\s*\$\s*|^${ARROW4}\s*`), ""],
    ["start", new RegExp(String.raw`^\$\s*${ARROW4}\s*`), "$"],
    ["final", new RegExp(String.raw`^\$\s*${STAR}\s*\$\s*|^${STAR}\s*`), ""],
    ["final", new RegExp(String.raw`^\$\s*${STAR}\s*`), "$"],
    ["final", new RegExp(String.raw`\s*\$\s*${STAR}\s*\$$|\s*${STAR}$`), ""],
    ["final", new RegExp(String.raw`\s*\^?\s*\{?\s*${STAR}\s*\}?\s*\$$`), "$"]
  ];
  function stateName(cell, g) {
    let s = cell.replace(/\*\*(.+?)\*\*/g, "$1");
    if (/^\*[^*]+\*$/.test(s)) return cell;
    const is = {};
    for (let round = 0; round < 2; round++) {
      for (const [what, re, by] of STATE_MARKS) if (re.test(s)) {
        s = s.replace(re, () => by);
        is[what] = true;
      }
    }
    if (!is.start && !is.final || !/[\p{L}\d]/u.test(s)) return cell;
    return `${is.start && is.final ? g.startFinal : is.start ? g.start : g.final} ${s}`;
  }
  var SEVERAL = /[,;](?!\d)/;
  function tableReader() {
    const lines = lineReader();
    let allCaps;
    const reader = readRows(), table = {};
    return (md, lang, options = {}) => {
      md = endMarkers(md, table);
      const line = lines(md, options);
      if (line === null) {
        if (!md) reader(md, lang, options);
        return "";
      }
      return line + read(md, lang, options);
    };
    function read(md, lang, options) {
      const said2 = reader(md, lang, options);
      if (!options.dictation) return said2;
      const first = allCaps === void 0;
      if (first && /[A-Z]/.test(mathsOf(md, !!options.proba).join(" ").replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}|\\[A-Za-z]+/g, " "))) allCaps = !!options.plain;
      return allCaps ? (first ? ALL_CAPS_FIRST : ALL_CAPS) + said2 : said2;
    }
  }
  var PARAGRAPH = "";
  var NEW_LINE2 = "";
  var NO_PROSE = new RegExp("^\\s*(?:#{1,6}\\s|\\||```|~~~|[-*+•–—]\\s|\\d+[.)]\\s|\\p{L}\\)|\\$\\$|\\\\\\[|\\*\\*[^*\\n]*\\*\\*\\s*:?\\s*$|[-*_]{3})", "u");
  function lineReader() {
    let gap = 0, prose = false, ended = false;
    return (md, { prose: on = false, dictation = false }) => {
      if (!md.trim() || on && /^[>\s]*$/.test(md)) {
        gap = md === "\n" ? Math.max(gap, 1) : 2;
        return null;
      }
      const text = md.replace(/^\s*(?:>\s?)+/, ""), before = prose, after = ended;
      if (gap || !prose) prose = !NO_PROSE.test(text);
      ended = /[.!?…][\s*_»”"’')\]]*$/.test(text);
      const said2 = on && dictation && gap && before && prose ? gap > 1 && after ? PARAGRAPH : NEW_LINE2 : "";
      gap = 0;
      return said2;
    };
  }
  var ROW_NAME = /^\**(?:\$[^$]{1,60}\$|`[A-Za-z]['′]*`|[A-Z]{1,2}['′]*\d*|[A-Za-zα-ωΔΩ]['′]?[₀-₉ᵢⱼₖₙ]{1,3}['′*]{0,2}|[a-z]\d{1,2}|\d{1,4}|[01](?: [01]){1,3})\**$/;
  var namesRow = (c) => ROW_NAME.test(c) && /(?:^|[^\\A-Za-z])[A-Za-zα-ωΔΩ]|\\(?:Delta|alpha|beta|gamma|delta|epsilon|varepsilon|lambda|mu|pi|rho|sigma|theta|omega|varphi|phi)(?![A-Za-z])/.test(c);
  var isInterval = (c) => /^\**\$?\s*[[\]][^[\]]*[;,][^[\]]*[[\]]\s*\$?\**$/.test(c);
  var BARE_NAME = /^\**[$`]?(?:\d{1,4}|[A-Za-z]|[A-Z]{1,2}\d{0,2}['′]{0,2}|[A-Z]_\{?[\dA-Za-z]\}?|(?=[^$]*\$)s?[A-Z]{1,8}t?)[$`]?\**$/;
  var rowWord = (h) => {
    const s = String(h || "").replace(/[*_]/g, "").trim();
    if (/^(?:n[°ºo]\.?|#)$/i.test(s)) return "N°";
    return new RegExp("^\\p{L}{3,}$", "u").test(s) && !/^(?:bases?|sym[bp]oles?|symbols?|total|noms?|names?)$/i.test(s) && (!/s$/i.test(s) || /^(?:mois|cas|processus|process|class|pass)$/i.test(s)) ? s : "";
  };
  var isSignColumn = (h) => !!h && !new RegExp("\\p{L}{3}", "u").test(h.replace(/\$[^$]*\$|`[^`]*`/g, " "));
  var CORNER_NAME = String.raw`(\$[^$]{1,40}\$|[\p{L}\d](?:[\p{L}\d'’ _-]{0,30}[\p{L}\d'’])?)`;
  var CORNER2 = new RegExp(String.raw`^${CORNER_NAME}( *)(\\\\?|∖|/)( *)${CORNER_NAME}$`, "u");
  var cornerOf = (cells) => {
    const sign2 = /\\(?:backslash|setminus)(?![A-Za-z])/;
    if (cells.slice(1).some((c) => sign2.test(c))) return null;
    const one = cells[0].replace(/\*\*/g, "").replace(/^\$([^$]+?)\s*(?:\\(?:backslash|setminus)(?![A-Za-z])|\\\\)\s*([^$]+)\$$/, (_, a, b) => `$${a}$ \\ $${b}$`).replace(/^([^$]+?)\s*\\(?:backslash|setminus)(?![A-Za-z])\s*([^$]+)$/, (_, a, b) => `${a} \\ ${b}`);
    const m = CORNER2.exec(one.trim());
    if (!m) return null;
    if (m[3] === "/" && !((m[2] && m[4] || m[1][0] === "$" && m[5][0] === "$") && cells.slice(1).every((c) => !c || BARE_NAME.test(c) || TOTAL_ROW.test(c)))) return null;
    const map = cells.slice(1).every((c) => /^\**\$?[01](?: ?[01]){0,2}\$?\**$/.test(c));
    const name = (x) => map && /^\$?(?:[A-Z](?:_\d|_\{\d\})?\s*){2,4}\$?$/.test(x) ? `$${x.match(/[A-Z](?:_\d|_\{\d\})?/g).join("\\ ")}$` : new RegExp("^\\p{L}['′]?\\d{0,2}$", "u").test(x) ? `$${x}$` : x;
    return [name(m[1]), name(m[5])];
  };
  var SETS_COLUMN = /^\**(?:premiers?|suivants?|first|follow)(?![\p{L}])/iu;
  var STACK_COLUMN = /^\**(?:piles?|stack)\**$/i;
  var IN_BRACKETS = /^(?:(\$[^$]{1,40}\$|[^\s()$`|]{1,8}) |(\d{1,5}(?:[.,]\d+)?))\((\$[^$]{1,30}\$|[A-Z]\d?|\d{1,5}(?:[.,]\d+)?)\)$/;
  var TOTAL_ROW = /^\**(?:sous-)?(?:total|totaux|somme|sum|totals)(?![\p{L}])/iu;
  var isStateSet = (cell) => {
    const run = (/^[^A-Za-z$`]*([A-Z]{2,6})[^A-Za-z$`]*$/.exec(cell) || [])[1];
    return !!run && !/^(?:AFN|NO)$/.test(run) && run.split("").every((c, k) => !k || c > run[k - 1]);
  };
  function readRows() {
    let head = null, body = false;
    let bitColumns = [false, false], letters = /* @__PURE__ */ new Set(), naming = false, corner = null;
    return (md, lang, { grammar = false, caps, plain = false, dictation = false, vertices, size = 0 } = {}) => {
      const say = SAID[String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en"];
      if (dictation) caps = new Set(plain ? "" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
      if (caps && caps.size && /^\s*\|/.test(md)) md = md.replace(/(\|\s*(?:(?:→|->|\*)\s*)*)([A-Z])(?=\s*\|)/g, (all, pre, c) => caps.has(c) ? `${pre}$${c}$` : all);
      if (/^\s*\|/.test(md)) md = md.replace(/(\|\s*)(?:\\([*^_~\\])|([*^_~]))(?=\s*\|)/g, (_, pre, a, b) => `${pre}\`${a || b}\``);
      let cells = rowCells(md);
      if (!cells) {
        head = null;
        body = false;
        bitColumns = [false, false];
        letters = /* @__PURE__ */ new Set();
        naming = false;
        corner = null;
        return md;
      }
      if (vertices && head && (EDGE_WORDS.test(head.join(" ")) || PATH_WORDS.test(head.join(" "))) && cells.some((c) => NAMED_PATH.test(c))) {
        const edges = EDGE_WORDS.test(head.join(" "));
        cells = cells.map((c, k) => c.replace(NAMED_PATH, (all, a, x, b) => edges && /^[A-Z]{2}$/.test(x) || (EDGE_WORDS.test(head[k] || "") || PATH_WORDS.test(head[k] || "")) && !CAPITAL_WORDS.test(x) ? `${a}$${x}$${b}` : all));
        md = `| ${cells.join(" | ")} |`;
      }
      if (grammar && body && head && (STATE_COLUMN.test(head[0]) || STATE_COLUMN.test(head[1] || "x")) && cells.some(isStateSet)) {
        cells = cells.map((c) => isStateSet(c) ? c.replace(/[A-Z]+/, (x) => `$${x.split("").join("\\ ")}$`) : c);
        md = `| ${cells.join(" | ")} |`;
      }
      if (vertices && cells.some((c) => TWO_ENDS.test(c))) {
        const names = head || cells;
        cells = cells.map((c, k) => TWO_ENDS.test(c) && NUMBERED_ROWS.test(names[head ? k : 0] || "") ? sayNumbered(c, say.dash) : c);
        md = `| ${cells.join(" | ")} |`;
      }
      if (cells.some((c) => IN_BRACKETS.test(c))) {
        const letter = (x) => /^[A-Z]$/.test(x) ? `$${x}$` : x;
        cells = cells.map((c) => c.replace(IN_BRACKETS, (_, a, b, x) => `${letter(a || b)} ${say.inBrackets} ${letter(x)}`));
        md = `| ${cells.join(" | ")} |`;
      }
      if (!TABLE_RULE2.test(md)) {
        const now = writtenCells(cells, dictation).map((c) => grammar && dictation ? c.replace(/(\$|`)\s*\/\s*(?=[$`])/g, (_, end) => `${end}, ${say.sameCell}, `) : c);
        if (now.some((c, k) => c !== cells[k])) {
          cells = now;
          md = `| ${now.join(" | ")} |`;
        }
      }
      if (TABLE_RULE2.test(md)) {
        body = !!head;
        return md;
      }
      if (!head) {
        head = cells;
        naming = cells.slice(1).some((c) => SETS_COLUMN.test(c)) || !dictation && cells.length > 2 && cells.some((c) => STACK_COLUMN.test(c));
        if (cells.length < 2 || cells.every((c) => !c) || !/^\s*\|\s/.test(md) && cells.some((c) => /^[-+−–×·*/=<>≤≥≠∪∩,.]/.test(c))) return md;
        corner = cornerOf(cells);
        const names = corner ? [say.rowsCols.replace("{a}", () => corner[0]).replace("{b}", () => corner[1]), ...cells.slice(1)] : cells;
        const count2 = size && say.rows[size > 1 ? 1 : 0].replace("{n}", size);
        return `${(!size ? say.columns : dictation ? say.tableToWrite : say.table).replace("{n}", cells.length).replace("{r}", count2)} : ${names.map((c) => IS_DOT.test(c) ? say.charDot : signCell(c, grammar) || say.none).join(" ; ")}`;
      }
      if (!body) return md;
      const signs = !grammar && (cells.some((c) => /^(?:\$?\+\$?|\$-\$)$/.test(c)) || /signe|\bsign\b|[A-Za-z]['’′]?\([xtn]\)/i.test(cells[0]) && cells.some((c) => c === "-"));
      if (signs) {
        md = md.replace(/\|\s*([-–−+])\s*(?=\|)/g, (_, c) => `| $${c === "+" ? "+" : "-"}$ `);
        cells = rowCells(md);
      }
      const first = grammar && STATE_COLUMN.test(head[0]) ? stateName(cells[0], getLocale(lang).grammar) : signs ? cells[0] : signCell(cells[0], grammar);
      const rest = cells.slice(1).map((c, k) => grammar && k === 0 && c && head[1] && STATE_COLUMN.test(head[1]) ? stateName(c, getLocale(lang).grammar) : signs ? c : signCell(c, grammar));
      const dash = (c) => !signs && /^[-–—]$/.test(c);
      const gaps = rest.map((c) => !dash(c) && (!c || !signs && EMPTY_CELL.test(c)));
      const filled = gaps.lastIndexOf(false), nameless = !first || !signs && EMPTY_CELL.test(first) && !dash(first);
      if (filled < 0 && nameless) return "";
      const few = gaps.filter(Boolean).length * 2 <= rest.length;
      const word = first === cells[0] && BARE_NAME.test(first) ? rowWord(corner ? corner[0] : head[0]) : "";
      const label = word ? `${word} ${first}` : (dictation || corner) && rest.length > 1 && ROW_NAME.test(first) ? say.row.replace("{x}", () => first) : dash(first) ? say.dash : first || say.none;
      const several = rest.length > 1 && rest.some((c) => SEVERAL.test(c.replace(/\$[^$]*\$/g, "")));
      const named2 = rest.some((c, k) => !gaps[k] && !dash(c)) && (naming || several || rest.length > 1 && (!few || (dictation ? nameless || TOTAL_ROW.test(first) : gaps.slice(0, filled + 1).includes(true))));
      const stack = STACK_COLUMN.test(head[0]);
      if (named2) {
        naming = true;
        const cell = (c, k) => `${head[k] ? `${isSignColumn(head[k]) ? say.column.replace("{x}", () => IS_DOT.test(head[k]) ? say.charDot : signCell(head[k], grammar)) : head[k]} : ` : ""}${dash(c) ? say.dash : c}`;
        const said2 = rest.map((c, k) => gaps[k] ? "" : cell(c, k + 1)).filter(Boolean).join(" ; ");
        return stack && first ? `${cell(first, 0)} ; ${said2}` : nameless ? said2 : `${label} : ${said2}`;
      }
      if (stack) return [first || say.none, inOrder(rest, gaps, dash, say)].join(" ; ");
      if ((dictation || corner) && rest.length > 1 || word || first !== cells[0] || namesRow(first) || isInterval(first) || nameless || gaps.includes(true) || rest.some(dash)) return `${label} : ${inOrder(rest, gaps, dash, say)}`;
      return rest.every((c, k) => c === cells[k + 1]) ? md : `| ${[first, ...rest].join(" | ")} |`;
    };
    function inOrder(rest, gaps, dash, say) {
      const out = [];
      for (let k = 0, n; k < rest.length; k += n) {
        const same2 = dash(rest[k]) ? (j) => dash(rest[j]) : gaps[k] ? (j) => gaps[j] : null;
        n = 1;
        if (!same2) {
          out.push(rest[k]);
          continue;
        }
        while (k + n < rest.length && same2(k + n)) n += 1;
        if (gaps[k] && k && n > 1 && k + n === rest.length) out.push(say.restNone);
        else if (n > 2) out.push((gaps[k] ? say.empties : say.dashes).replace("{n}", n));
        else for (let j = 0; j < n; j++) out.push(gaps[k] ? say.none : say.dash);
      }
      return out.join(" ; ");
    }
    function writtenCells(cells, writing) {
      cells.forEach((c, k) => {
        if (/^0[01]{1,3}$/.test(c)) bitColumns[k && 1] = true;
      });
      if (!writing) return cells.map((c, k) => bitColumns[k && 1] && /^[01]{2,4}$/.test(c) ? c.split("").join(" ") : c);
      const list3 = /^[A-Z](?:\s*[,;-]\s*[A-Z])*$/;
      for (const c of cells) if (list3.test(c)) for (const x of c.match(/[A-Z]/g)) letters.add(x);
      return cells.map((c, k) => bitColumns[k && 1] && /^[01]{2,4}$/.test(c) ? c.split("").join(" ") : /^[A-Z]{2}$/.test(c) && letters.has(c[0]) && letters.has(c[1]) ? `$${c[0]}\\ ${c[1]}$` : list3.test(c) && c.length > 1 && !c.includes("-") ? c.replace(/[A-Z]/g, "$$$&$$") : c);
    }
  }
  var helper = (text, pause) => ({ text, slow: true, pause, asides: [text] });
  var TABLE_SIZE = /^(?:Tableau à écrire|Table to write)\s?: (\d+) (?:colonnes?, les titres et|columns?, the headings and) (\d+|une?|one)[^.:]*[.:]?$/;
  function withAsides(parts2, base) {
    return parts2.map((p) => {
      if (p.asides) return p;
      const table = TABLE_SIZE.exec(p.text);
      if (table) return { ...p, asides: [p.text], pause: p.pause && Math.min(12, 3 + Number(table[1]) + (Number(table[2]) || 1)) };
      const found = p.text.match(asidesIn(base));
      return found ? { ...p, asides: [...new Set(found)] } : p;
    });
  }
  function spokenParts(md, lang, options = {}) {
    const line = String(md || "")[0];
    if (line === PARAGRAPH || line === NEW_LINE2) {
      const said2 = SAID[String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en"][line === PARAGRAPH ? "paragraph" : "newLine"];
      const parts3 = spokenParts(md.slice(1), lang, options);
      return parts3.length ? [helper(said2, 1), ...parts3] : parts3;
    }
    const mark2 = String(md || "")[0], plain = mark2 === ALL_CAPS || mark2 === ALL_CAPS_FIRST;
    const parts2 = partsOf(plain ? md.slice(1) : md, lang, { ...options, plain });
    const text = SAID[String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en"].allCapsNote;
    return mark2 === ALL_CAPS_FIRST && parts2.length ? [helper(text, 0.5), ...parts2] : parts2;
  }
  function partsOf(md, lang, { dictation = false, proba, logic: logic2, grammar, network, vertices, caps, plain, decimals, bits, prose, program, codeVoice = "answer", shapes = false, termVoice } = {}) {
    const data = graphSource(md), graph = data != null && graphSpeech(data, lang);
    if (data != null && !graph) return graphLines(data).split("\n").flatMap((line) => spokenParts(line, lang, { dictation, proba, logic: logic2, grammar, network, vertices, caps, plain, decimals, bits, prose, program, codeVoice, shapes, termVoice }));
    const drawing = graph || umlSpeech(md, lang, { dictation, voices: codeVoice });
    if (drawing) {
      const how = graph ? { proba, logic: logic2, grammar, network, vertices, caps, plain, decimals, bits } : {};
      if (graph && dictation && !plain) how.caps = /* @__PURE__ */ new Set([..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", ...[...caps || []].filter((c) => c[0] === "\\")]);
      return drawing.flatMap((step) => {
        const parts3 = spokenParts(step, lang, { ...how, dictation: false, codeVoice, shapes, termVoice });
        const text = parts3.map((p) => p.text).join(" ");
        const one = { text, slow: dictation, pause: dictation ? writingPause(text, {}) : 0 };
        const asides = [...new Set(parts3.flatMap((p) => p.asides || []))];
        if (asides.length) one.asides = asides;
        if (parts3.some((p) => p.segments)) one.segments = parts3.flatMap((p) => p.segments || [{ text: p.text, lang: String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en" }]);
        return one;
      });
    }
    if (/[✗✘✕✖✓✔]/.test(md)) md = md.replace(/`[^`]*`|\$[^$]*\$|[✗✘✕✖✓✔]/g, (c) => c.length > 1 ? c : SAID[String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en"][/[✓✔]/.test(c) ? "tick" : "cross"]);
    md = readyMaths(md, proba, prose);
    const base = String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en";
    const said2 = sayLongNumbers(speakable(md, lang, { dictation, proba, logic: logic2, grammar, network, vertices, caps, plain, decimals, bits, prose, program, codeVoice, shapes, termVoice, breaks: dictation }), base, dictation ? GLUE : " ");
    let parts2;
    if (!dictation) parts2 = splitSpoken(said2, 300).map((text) => ({ text, slow: false, pause: 0 }));
    else if (/^\s*```/.test(String(md || ""))) {
      parts2 = splitSpoken(said2.split(GLUE).join(" "), 1).flatMap((line) => line.split(BREAK)).map((t) => t.trim()).filter(Boolean).map((text) => ({ text, slow: true, pause: writingPause(stripVoices(text), { code: true }) }));
    } else {
      const mathShare = mathShareOf(md);
      parts2 = dictationGroups(said2, lang).flatMap((group) => {
        const text = group.replace(BOLD_MARKS, ""), one = { text, slow: true, pause: writingPause(stripVoices(text), { mathShare }) };
        if (text === group) return [one];
        return [one, ...(group.match(/\uE0E2[^\uE0E2\uE0E3]+\uE0E3/g) || []).map((w) => {
          const letters = spelled(w.slice(1, -1), base);
          return { text: letters, slow: true, pause: writingPause(letters, { code: true }) };
        })];
      });
    }
    if (!/[]/.test(said2)) return withAsides(parts2, base);
    const voiced = voiceSegments(parts2.map((p) => p.text), base);
    return withAsides(parts2.map((p, k) => voiced[k].segments ? { ...p, text: voiced[k].text, segments: voiced[k].segments } : { ...p, text: voiced[k].text }), base);
  }
  var isRow = (md) => /^\s*\|/.test(md || "") && !!rowCells(md);
  function answerReader() {
    const row = tableReader();
    let table = [];
    const read = (md, lang, options, size) => ({ md, parts: spokenParts(row(md, lang, { ...options, size }), lang, options) });
    const close = (lang, options) => {
      const rows = table;
      table = [];
      const size = TABLE_RULE2.test(rows[1] || "") ? rows.slice(2).filter((r) => rowCells(r).some((c) => c)).length : 0;
      const out = rows.map((md) => read(md, lang, options, size));
      const last = out.filter((p) => p.parts.length).pop();
      if (size && last && rowCells(rows[0]).length > 1) {
        const text = SAID[String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en"].endTable;
        last.parts = [...last.parts, options.dictation ? helper(text, 0.5) : { text, slow: false, pause: 0 }];
      }
      return out;
    };
    return (pieces, lang, options = {}, final = true) => {
      const out = [];
      for (const md of pieces) {
        if (isRow(md)) {
          table.push(md);
          continue;
        }
        out.push(...close(lang, options), read(md, lang, options));
      }
      return final ? [...out, ...close(lang, options)] : out;
    };
  }
  function graphSpeech(data, lang) {
    const base = String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en", model = parseGraph2(data, base);
    return model && announced([graphIntro(model, base), ...graphSteps2(model, base).map((s) => s.text)], base);
  }
  function announced(steps, base) {
    const say = SAID[base], last = steps.length - 1;
    return steps.map((text, k) => `${k ? "" : `${say.toDraw}${base === "fr" ? " : " : ": "}`}${text}${k && k === last ? ` ${say.endDrawing}` : ""}`);
  }
  function umlSpeech(md, lang, how) {
    const source = umlSource(md);
    const model = source && parseUml(source);
    if (!model) return null;
    const base = String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en";
    const signs = (t) => t.replace(/`(\w+|\*)\.\.(\w+|\*)`/g, (_, a, b) => `${a} ${base === "fr" ? "point point" : "dot dot"} ${b === "*" ? star : b}`).replace(/`\*`/g, star);
    const star = base === "fr" ? "étoile" : "star";
    return announced([umlIntro(model, base), ...umlSteps(model, base, { ...how, spoken: true }).map((s) => signs(s.text))], base);
  }

  // src/js/courses.js
  var COURSES = [
    {
      id: "architecture",
      semester: "S3",
      icon: "cpu",
      fr: "Architecture des ordinateurs",
      en: "Computer architecture",
      blocks: ["architecture"],
      graphs: ["circuit", "timing"],
      compute: true,
      material: true,
      rules: [
        "Topics: number systems and conversions, binary arithmetic, signed numbers and IEEE 754, Boolean algebra, Karnaugh maps, combinational and sequential circuits, the parts of a computer, memory, Von Neumann and Harvard.",
        "The result alone is not enough in this course: a conversion is its calculation (every weight, division or multiplication), then the result with its base. Only the sentences are left out.",
        "A simplification is one line per law, its name in brackets: élément neutre ($A + 0 = A$), invariance ($A + 1 = 1$), idempotence ($A + A = A$), complémentarité ($A + \\overline{A} = 1$), involution ($\\overline{\\overline{A}} = A$), distributivité, absorption ($A + A \\cdot B = A$, $A + \\overline{A} \\cdot B = A + B$), De Morgan. Go on until nothing can be simplified. (For yourself, without writing it: the expression of the sheet and the result must have the same value for every combination of 0 and 1.)",
        "First canonical form: from a table, the rows at 1; from an expression, each term multiplied by $(X + \\overline{X})$ for the variable it lacks. Second: from a table, the rows at 0; from an expression, $\\overline{F}$ in its first form, then De Morgan. A Karnaugh map keeps the variables of its rows and columns as the sheet draws them.",
        "Memory: capacity in bits $C = 2^n \\times m$ ($n$ address lines, $m$ bits per word), divided by 8 for octets, then by 1024 for Ko, again for Mo. Number of words $= 2^n =$ capacity divided by the size of a word. From a number of words, $n$ by $2^n \\geq$ this number. Addresses from 0 to $2^n - 1$, in hexadecimal when the sheet does. Rate of a bus: width $\\times$ frequency, in bits/s, then octets/s. The unit on every line.",
        "Von Neumann and Harvard compared: a table with one column for each and the rows of the sheet. What it holds: memory (one for instructions and data; two separate ones), bus (one shared; separate ones), an instruction (two clock cycles, fetch then data; one), design (simple; more complex), performance (lower; higher, pipelining easier), cost (low; higher), used in (PCs, laptops, workstations; microcontrollers, DSP).",
        "A component: its name, then its role in one short sentence. A part shown in a picture: its exact name (socket, DIMM slot, PCI slot, chipset, IDE, VGA…), and nothing else."
      ]
    },
    {
      id: "c",
      semester: "S3",
      icon: "chevron.left.forwardslash.chevron.right",
      fr: "Programmation C",
      en: "C programming",
      blocks: ["programs", "c"],
      material: true,
      rules: [
        "Every program is in C, in one ```c block per program. When the numbered steps of an exercise build one program (read the array, then remove, count, search…), give one heading for the exercise and one complete program, each step under its comment with its number (`// 2. ...`): this replaces the heading for each question.",
        "Simple code, as in the first year of C: `for`, `while`, `do while`, `if`, one variable for each idea, arrays with a constant size and the real size `n` read from the keyboard, a message before each `scanf`. No `malloc`, `struct`, ternary operator or library function that does the exercise by itself, unless the sheet uses it.",
        "Functions when the sheet asks for them: the prototype, `main`, then the definition. An array is passed with its size. A function that gives back several results, or changes a variable of its caller, takes pointers (`int *max`, called with `&max`).",
        'Pointers: for each expression, one line: whether it is a value or an address, then the result. An address is written `&T[3]`, never with invented numbers; the difference of two pointers is a number of elements; mind `*p + 1` and `*(p + 1)`. "Formalisme pointeur" means no brackets: `*(p + i)`, and `*(*(M + i) + j)` for a matrix.',
        "Strings: read with `fgets` and the end of line removed, gone through until `'\\0'`, characters compared with quotes (`'e'`), numbers in a text taken out with `strtol` or `sscanf`.",
        "A question on a given program (the output, an error, a loop to rewrite, what a line does): the exact output or the corrected line, and the reason in one sentence. To follow a loop: a table with one row per turn."
      ]
    },
    {
      id: "web",
      semester: "S3",
      icon: "globe",
      fr: "Programmation Web",
      en: "Web programming",
      blocks: ["programs", "web"],
      material: true,
      rules: [
        "HTML5, CSS3 and plain JavaScript: one block per file, its name just before it. Short code of a beginner, only what the sheet asks for.",
        'HTML: the usual skeleton (`<!DOCTYPE html>`, `<html lang>`, `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, `<title>`), 4 spaces of indentation. Tables with `<tr>`, `<th>`, `<td>`, `border="1"` when no CSS is asked, `colspan` and `rowspan` counted cell by cell. A site in a frame: `<iframe name="x">` and links with `target="x"`.',
        'Forms: `<form method="post">`, `<fieldset>` and `<legend>` for each part, each `<label for>` with the `id` of its field, `name` on every field, the same `name` for the radio buttons of a group, checks with the attributes (`required`, `minlength`, `maxlength`, `pattern`, `min`, `max`), `<br>` between the fields when no CSS is asked, then the `reset` and `submit` buttons.',
        'CSS: in `style.css`; the selector the sheet is about (`div > h2`, `h2 ~ p`, `input[type="text"]`, `tr:nth-of-type(even)`, `:hover`, `:focus`) rather than extra classes; a row or cards with `display: flex`, `justify-content`, `gap`, `flex-wrap`; a page layout with `display: grid`, `grid-template-columns`, `grid-column`.',
        'JavaScript: a small exercise in a `<script>` at the end of `<body>` with `let n = parseInt(prompt("…"));` (or `parseFloat`) and `alert("…" + n);`; when the sheet asks to refuse what is not a number, `Number(text)` with `isNaN`, and an empty text refused (`parseFloat("7abc")` gives 7); `switch` with its `break` and `default`. A page with events: `script.js`, `const x = document.getElementById("…");`, `x.addEventListener("input", function () { … });` (`submit` with `event.preventDefault()`, `focus`, `blur`), `createElement`, `textContent`, `className`, `appendChild`, a message in green or red with `style.color`. A check of the values typed only where the sheet asks for it or the calculation needs it.'
      ]
    },
    {
      id: "proba",
      semester: "S3",
      icon: "chart.bar.xaxis",
      fr: "Probabilités et statistiques",
      en: "Probability and statistics",
      blocks: ["maths"],
      compute: true,
      material: true,
      graphs: ["bars", "histogram", "cumulative", "cdf", "curve", "tree", "venn", "box", "pie", "scatter"],
      rules: [
        'Each question is its lines of calculation: the formula, the values put into it, the result. Usually one to four lines. Name an event or a variable only when it is used: "$A$ : « les deux boules sont rouges »".',
        "Notation: $\\text{Card}(A)$, $\\overline{A}$, $P(A \\mid B)$, $C_n^p$, $A_n^p$, $X(\\Omega)$, $E(X)$, $V(X)$, $\\sigma(X)$, $F_X$, $f_X$. Statistics: $N$ the total, $n_i$, $N_i$ cumulative counts, $f_i$, $F_i$ cumulative frequencies, $c_i$ class centre, $a_i$ width, $d_i = \\frac{n_i}{a_i}$, $\\overline{X}$, $Mo$, $Me$, $Q_1$, $Q_3$, $EI = Q_3 - Q_1$, $C_v = \\frac{\\sigma_X}{|\\overline{X}|}$; classes $[a ; b[$. If the sheet writes one of them differently ($P_B(A)$, $P(A/B)$, $\\binom{n}{p}$, $m$ for the mean), write it as the sheet does, everywhere.",
        'An event or a variable alone in a sentence is maths too ("$A$ et $B$ sont indépendants"). The braces of a bar hold exactly what is under it: $\\overline{A \\cap B}$ is not $\\overline{A} \\cap \\overline{B}$. Words in a formula go in $\\text{…}$ with their accents typed as letters: $P(\\text{succès})$.',
        'From the words to the signs: "au moins 2" $X \\geq 2$, "plus de 2" $X > 2$, "au plus 2" $X \\leq 2$, "moins de 2" $X < 2$. With whole values, $P(X \\geq k) = 1 - P(X \\leq k-1)$ and $P(X > k) = 1 - P(X \\leq k)$; "au moins un" is $1 - P(X = 0)$. "5 % des pièces de $M_1$ sont défectueuses" is a conditional probability, $P(D \\mid M_1) = 0{,}05$; "et" is an intersection: never one for the other.',
        "The exact fraction first, then the decimal (a comma in a French answer, a point in an English one): up to 4 decimals for a probability, 2 for a statistic, and an exact decimal as it is ($0{,}032$, not $0{,}0320$). Keep the exact values inside the calculation and round only the result.",
        "Median and quartiles of a list or of counts: the value at rank $N/4$ and $3N/4$, the first $x_i$ whose cumulative count reaches it (no average); the median of an even number of values is the mean of the values at ranks $N/2$ and $N/2 + 1$. Classes: linear interpolation, $Me = BI + \\frac{N/2 - N_{\\text{préc}}}{n_{Me}} \\times a_{Me}$, the same with $N/4$ and $3N/4$. If the sheet gives another method, use that one.",
        "Modal class: the largest density $d_i$ when the widths differ, not the largest count. $Mo = BI + \\frac{L_1}{L_1 + L_2} \\times a$, $L_1$ and $L_2$ being the differences of density with the class before and the class after.",
        "Variance with $\\frac{1}{N}$, never $\\frac{1}{N-1}$: $V = \\frac{1}{N}\\sum n_i x_i^2 - \\overline{X}^2$, with the mean not rounded. $C_v$: homogeneous under 15 %, very spread above 30 %. An interpretation is one short sentence, only where the sheet asks for it or asks to comment.",
        'A usual law: its symbol with its parameters and the reason in a few words ("$X \\sim \\mathcal{B}(10 ; 0{,}2)$ (10 tirages indépendants, avec remise)"), $P(X = k)$ with the numbers in it, then $E(X)$ and $V(X)$ at once from the formulas of the law. Its formulas and properties are never demonstrated, unless the question says "montrer" or "démontrer". Discrete: $\\mathcal{U}\\{1, \\ldots, n\\}$, $\\text{Bern}(p)$, $\\mathcal{B}(n ; p)$, $\\mathcal{G}(p)$ with $P(X = k) = (1-p)^{k-1}p$ for $k \\geq 1$, $\\mathcal{H}(N ; K ; n)$ (draws without replacement, $K$ good ones out of $N$), $\\mathcal{P}(\\lambda)$ ($\\lambda$ in proportion to the duration), which replaces $\\mathcal{B}(n ; p)$ with $\\lambda = np$ when $n$ is large and $p$ small: only when the sheet asks for the approximation or gives its table, and then with $\\approx$, never $=$. Asked for "la loi de X": also $X(\\Omega)$ and $P(X = k)$. If the sheet writes $\\leadsto$, $\\text{Bin}$, $\\text{Poiss}$ or $\\text{Var}$, write the same.',
        "Any other discrete variable: $X(\\Omega)$, the calculation of each probability, the law in a table with the sum checked, $E(X) = \\sum x_i P(X = x_i)$, $V(X) = E(X^2) - E(X)^2$. A new variable ($Y = 2X + 1$, $Z = X^2$): its values, then its table; $E(aX + b) = aE(X) + b$, $V(aX + b) = a^2V(X)$.",
        "$F_X(x) = P(X \\leq x)$ is written with cases, from 0 to 1; for a discrete variable it is a staircase, each step closed on the left. $P(a < X \\leq b) = F_X(b) - F_X(a)$.",
        "A continuous variable: the constant from $\\int f_X = 1$, $F_X$ by integration in three cases, then $P(a \\leq X \\leq b) = F_X(b) - F_X(a)$. Uniform $\\mathcal{U}([a ; b])$ and exponential $\\mathcal{E}(\\lambda)$ (a mean of 10 is $\\lambda = 0{,}1$; $P(X > t) = e^{-\\lambda t}$, $P(X > s + t \\mid X > s) = P(X > t)$): $f_X$, $F_X$, $E(X)$ and $V(X)$ at once from their formulas. Normal $\\mathcal{N}(\\mu, \\sigma^2)$: the second parameter is the variance; $z$ calculated from $x$ with 2 decimals; $z$ read from a probability as the table gives it ($1{,}645$ for $0{,}95$, $1{,}96$ for $0{,}975$); the table $\\Phi(z)$, $\\Phi(-z) = 1 - \\Phi(z)$, no continuity correction.",
        'Draws: say the type in brackets (simultaneous: $C_n^p$; one after the other without replacement: $A_n^p$ or the branches of the tree; with replacement: $n^p$, independent draws). Conditional probabilities: total probability and Bayes written with the system of events. Independent: $P(A \\cap B) = P(A) \\times P(B)$; incompatible: $A \\cap B = \\varnothing$; compare, then conclude in one short sentence ("donc $A$ et $B$ sont indépendants").',
        "A frequency table is a table with the total $N$ in its last row. What a drawing is made from is in a table before it: classes of different widths, the columns $a_i$ and $d_i$ (the heights of the histogram); a cumulative curve, the column $N_i$ or $F_i$.",
        "The drawing that goes with the data: a discrete law or whole values, bars; classes, the histogram, and the cumulative curve for $N_i$ or $F_i$; $F_X$ of a discrete variable, its staircase; $f_X$ and $F_X$ of a continuous one, their curves; draws one after the other or causes, the tree; two or three events with counts, the Venn diagram.",
        "Before writing, check: every probability is between 0 and 1; the branches that leave a node, the values of a law and the probabilities of a system of events add up to 1; $P(A \\cap B)$ is not above $P(A)$ or $P(B)$; $E(X)$ is between the smallest and the largest value; $V(X) \\geq 0$; the law fits the experiment (with or without replacement, number of trials fixed or not)."
      ]
    },
    {
      id: "systeme",
      semester: "S3",
      icon: "terminal",
      fr: "Système (Linux)",
      en: "Operating systems (Linux)",
      blocks: ["programs", "linux"],
      material: true,
      rules: ["A question answered by a command is that command, with its options. A notion is defined in one or two sentences."]
    },
    {
      id: "uml",
      semester: "S3",
      icon: "rectangle.connected.to.line.below",
      fr: "UML",
      en: "UML",
      blocks: ["uml"],
      material: true,
      rules: [
        "The answer to a diagram question is the diagram; after it, one short sentence for a choice the text leaves open, and one to three sentences only if the sheet asks to justify.",
        `Description textuelle of a use case, with these titles in this order: Identification (titre, résumé or objectif, acteurs, version), Préconditions, Scénario nominal (numbered steps, actor and system in turn), Enchaînements alternatifs ("A1 : … L'enchaînement A1 démarre au point 5 du scénario nominal", its steps, "Le scénario nominal reprend au point 3"), Enchaînements d'exception (E1…, the use case ends there), Postconditions. If the sheet gives its own template, use it.`,
        "Software quality in this course is ISO 9126: fonctionnalité, fiabilité, utilisabilité, efficacité, maintenabilité, portabilité."
      ]
    },
    {
      id: "langue",
      semester: "S3",
      icon: "text.book.closed",
      fr: "Langue (français)",
      en: "French language",
      blocks: [],
      answer: "fr",
      terms: "course",
      material: true,
      rules: [
        "Everything is in correct, formal French, with every accent. Keep the sentence of the sheet and change only what the instruction asks.",
        "A text with questions: each answer in one or two full sentences, taken from the text and reworded, with the quotation in « » when the sheet asks to justify. A personal opinion only when the question asks for it, with an argument.",
        "A scientific definition: the term, a verb of definition (est, désigne, consiste à, indique), the category it belongs to, then its essential properties; neutral, no example and no opinion. A reformulation keeps the meaning with other words and another structure.",
        "A word that the exercise asks to conjugate, correct, choose or fill in goes in **bold**, alone, in its sentence: the app spells it aloud. Nothing else is in bold.",
        "A logical connector: the connector, then what it expresses (cause, conséquence, but, opposition, concession, addition, illustration…). Check the mood it needs: afin que, pour que, bien que with the subjunctive; afin de, pour with the infinitive; grâce à, malgré with a noun.",
        "An explanatory process (procédé explicatif): its name (définition, reformulation, exemple, comparaison, énumération…), then the words of the text that show it.",
        "A verb to conjugate: the whole sentence with the verb in the right form. Conditional present or past: the agreement of the past participle checked.",
        'A written text at the length the sheet asks, ready to be copied. A synthesis: an introduction (theme, texts, question, plan), a development of two or three parts that compares the ideas of the texts, a conclusion with an opening; no opinion, no quotation. A letter or an e-mail: sender, recipient, date, "Objet", formal greeting and closing.'
      ]
    },
    {
      id: "compilation",
      semester: "S5",
      icon: "gearshape.2",
      fr: "Compilation",
      en: "Compilers",
      blocks: ["programs", "c"],
      graphs: ["automaton", "syntax", "network", "dag"],
      compute: true,
      material: true,
      rules: [
        "Words of the course, unless the sheet uses others: Premier, Suivant, décaler, réduire, transition, axiome; the table entries `d5`, `r2`, `acc`. Terminals, words, stacks and the end marker in backticks in tables, stacks and sentences: `id`, `aab$`, `$`; inside a LaTeX rule, item or set they are written `\\text{id}`, `+`, `\\$`. A conflict cell holds both entries with a slash: `d5` / `r2`. The → before an initial state and the ε of a table header or a diagram are plain characters. A grammar rule in LaTeX, one per line: $E \\to E + T \\mid T$, with names $\\text{Expr} \\to \\text{Expr} + \\text{Terme}$, the empty word $\\varepsilon$; the point of an item is $\\bullet$. In a table, one production per cell, and never a bare | or a bare dollar. The words and table headers written in French in these rules stay in French, not in italics; the rule about English terms is for the other terms.",
        'Regular expression: `(a|b)*abb`, with | * + ?, then one short line for what each part stands for. Before you write it, test it on the shortest words that belong and on words that do not, the empty word included. "Montrer que le langage est régulier": the expression (or the automaton), then the conclusion.',
        "Automaton (AFN, AFD): the transition table, one row per state, the initial state marked → and each final state marked *, $\\varnothing$ where there is no transition. When the sheet asks for the automaton, its graph too, in a ```graph block (`type: automaton`). The table and the graph must agree, arrow by arrow.",
        "Thompson: the states numbered, every ε-transition written. AFN to AFD, one line per calculation: $A = \\varepsilon\\text{-f}(\\{0\\}) = \\{0, 1, 3\\}$, then $\\varepsilon\\text{-f}(\\text{trans}(A, a)) = \\varepsilon\\text{-f}(\\{2\\}) = \\{2\\} = B$ for each state and each symbol, until no new set appears; then the table, then the graph. A state is final when its set holds a final state of the AFN. Minimization: first remove the states never reached and complete the AFD (a sink state if one is missing); $P_0$ = final | non-final states, $P_1$, … with what separates the states, until two partitions are equal; then the merged table. Simulation of a word: the set of states after each symbol, accepted if the last one holds a final state.",
        "Derivation: one replacement per step, with $\\Rightarrow$, always the leftmost (gauche) or always the rightmost (droite) non-terminal; a syntax tree is a ```graph block (`type: tree`): each node is the left side of a rule and its children are the whole right side, and its leaves read from left to right give the word. Ambiguous: one word with two different trees (two blocks), or two leftmost derivations, written out. Left recursion or a conflict in a table does not prove ambiguity; a table without conflict proves that the grammar is not ambiguous. Left recursion: $A \\to A\\alpha \\mid \\beta$ becomes $A \\to \\beta A'$, $A' \\to \\alpha A' \\mid \\varepsilon$, the indirect one too; then left factoring.",
        "Premier and Suivant: one table, a row per non-terminal, repeated until nothing changes. $\\varepsilon$ is never in Suivant, `$` is never in Premier and is in Suivant of the axiom. For $A \\to \\alpha B \\beta$: Premier(β) without ε goes into Suivant(B), and Suivant(A) as well when β is empty or can give ε.",
        'LL(1): $A \\to \\alpha$ goes in the cells $M[A, a]$ for each $a$ in Premier(α), and for each $a$ in Suivant(A) when α can give ε; an empty cell is an error. LL(1) if no cell holds two rules; if not, name the cell and its rules. Analysis of a word: Pile | Entrée | Action, the stack with `$` at the bottom on the left and its top on the right, one action per row (the production used, "dépiler `a`"), down to accepter or erreur.',
        "LR: the augmented grammar numbered from 0 (0: $S' \\to S$). $I_0$ is the closure of $S' \\to \\bullet S$; then $I_1 = \\text{transition}(I_0, S)$, … for every symbol after a point, each set complete with its closure, a set already found used again under its number. One table: État | Actions (terminals and `$`) | Successeurs (non-terminals). `dN` shifts to state N, `rN` reduces by rule N, `acc` for $S' \\to S \\bullet$ under `$`. LR(0) reduces in all the columns of the Actions; SLR(1) only under the terminals of Suivant of the left side. When the sheet asks for both: the LR(0) table, then for SLR(1) first the Suivant of each left side that is reduced, then the complete SLR(1) table; only the changed rows when the sheet asks just for the difference. Two entries in a cell: a conflict (décaler/réduire or réduire/réduire), named with its state and its symbol; none: the grammar is LR(0), or SLR(1). LR(1) and LALR(1) only when the sheet names them: an item with its symbol, $[A \\to \\alpha \\bullet B \\beta, a]$, the closure adding $[B \\to \\bullet \\gamma, b]$ for each $b$ in Premier(βa); LALR(1) joins the sets that differ only by these symbols. The graph of the sets, when it is asked for: a `type: automaton` block (`I_0 -> I_1 : S`).",
        "Analysis of a word by an LR table: Pile | Entrée | Action, the stack as `0 a 3 S 4`. A reduction by $A \\to \\beta$ takes off as many pairs as β has symbols, then puts A and the successor of the state now on top. Check each row against the table before you write the next one.",
        "Semantic analysis: a table Production | Règle sémantique ($E \\to E_1 + T$, $E.\\text{val} = E_1.\\text{val} + T.\\text{val}$). Synthesized: from the children (or the node's own inherited attributes, or the lexer); inherited: from the parent or the siblings. S-attribuée: synthesized only; L-attribuée: each inherited attribute uses only inherited attributes of the parent and any attributes, synthesized or inherited, of the siblings on its left. The value of an expression: the decorated tree, from the leaves to the root, a `type: tree` block with the attribute in each node (`E.val = 14`). An abstract tree (AST) keeps operators and operands only, a `type: tree` block too. A dependency graph is a `type: network` block, an arrow from each attribute to the ones calculated from it (`F.val -> T.val`); with a cycle it cannot be evaluated.",
        "Intermediate code: postfix (`a b + c *`); three-address code, one operator per line, `t1 = b * c`, `if a < b goto L1`, labels; quadruples No | Op | Arg1 | Arg2 | Résultat (`uminus` for the unary minus); triplets without the result, a line used as `(0)`. An array element: offset = index × size of an element, address = base + offset. Optimization: one change at a time with its name (common subexpression, dead code, loop invariant, induction variable), then the final code. Basic blocks: a block starts at the first line, at the target of a jump and after a jump; the flow graph is a `type: network` block (`B1 -> B2`). The DAG of a block or of an expression, a `type: network` block too: a calculation that comes back is one circle only, a copy (`x = t4`) adds its name to the circle that has the value, so every variable of the block is written on one circle (`t4, x (-)`); then the code read from it. Target code: the machine of the sheet; when it writes `op source, destination`, `ADD R1, R0` leaves the result in R0; cost of an instruction = 1 + 1 for each operand that is a constant or a memory address (`*R0` counts 0, unless the sheet says otherwise), then the total.",
        "Flex and Bison: the complete file, its parts separated by `%%`; keywords before identifiers and `<=` before `<`, blanks skipped, any other character an error. Bison: %union, %token, %type, then %left and %right from the lowest priority to the highest, `$$ = $1 + $3;` as the action, yyerror and main. The commands in order: `bison -dy parser.y`, `flex lexer.l`, `gcc lex.yy.c y.tab.c -o prog` (with `-lfl`, or `%option noyywrap` in the lexer), with the names of the sheet."
      ]
    },
    {
      id: "excel",
      semester: "S5",
      icon: "tablecells",
      fr: "Excel",
      en: "Excel",
      blocks: [],
      compute: true,
      material: true,
      rules: [
        'A formula is given as it is typed, in backticks, with the cell it goes in: "`C2` : `=SI(B2>=10;"Admis";"Ajourné")`, recopier jusqu\'à `C20`". With several formulas in the same question: a table with the cell and the formula. Always say in which cell a formula goes.',
        "French Excel when the sheet is in French: French function names (SI, SOMME, MOYENNE, NB.SI, SOMME.SI, RECHERCHEV, RECHERCHEX, INDEX, EQUIV, SIERREUR, ARRONDI, AUJOURDHUI) and ; between the arguments. English names and commas when the sheet is in English.",
        "Use the cells, columns and sheet names the photo shows. Put $ where the formula is copied (`$E$2`, `B$1`), an exact match in RECHERCHEV (`FAUX`), and SIERREUR only when the sheet asks to hide errors. Check each formula on one line of the table and give the value it shows if the sheet asks for it.",
        'The order of the arguments: `SOMME.SI(plage du critère;critère;plage à additionner)` but `SOMME.SI.ENS(plage à additionner;plage 1;critère 1;plage 2;critère 2)`, and the same for MOYENNE.SI and MOYENNE.SI.ENS; `NB.SI(plage;critère)`, `NB.SI.ENS(plage 1;critère 1;plage 2;critère 2)`. A criterion with a sign is in quotes, joined to a cell with &: `">=10"`, `">="&$F$1`. NB counts numbers, NBVAL the cells that are not empty, NB.VIDE the empty ones.',
        'Conditions: text in quotes, SI inside SI from the highest threshold down, `=SI(ET(B2>=10;C2>=10);"Validé";"Non validé")`, OU, NON. An empty or wrong cell to be told apart: `ESTNUM(B2)` first. A percentage or a price the sheet gives in a cell is that cell with $, never its value typed in the formula.',
        "A search: `RECHERCHEV(valeur;table;n° de colonne;FAUX)` with the searched column first in the table and $ on the table; otherwise `INDEX(plage à renvoyer;EQUIV(valeur;plage cherchée;0))`, or `RECHERCHEX(valeur;plage cherchée;plage à renvoyer)`. RECHERCHEH for a table in rows.",
        'Dates: `AUJOURDHUI()`, `MAINTENANT()`, `ANNEE`, `MOIS`, `JOUR`, `DATE(année;mois;jour)`, `JOURSEM(date;2)` (1 = lundi), an age `DATEDIF(naissance;AUJOURDHUI();"y")` ("m" months, "d" days, "ym" months left after the years). Text: GAUCHE, DROITE, `STXT(texte;début;nombre)`, CONCATENER or &, NOMPROPRE, MAJUSCULE, SUPPRESPACE, `SUBSTITUE(texte;ancien;nouveau)`, CNUM for a number stored as text.',
        "A table made with Insertion › Tableau: the names the sheet gives, `=MOYENNE(T_Essais[Masse])`, `[@Masse]` for the cell of the same line. Decimals with a comma in French formulas (`0,05`).",
        "Statistics on measurements: MOYENNE, MEDIANE, ECARTYPE.STANDARD and VAR.S for a sample; coefficient of variation = écart-type / moyenne; standard error `=ECARTYPE.STANDARD(B2:B9)/RACINE(NB(B2:B9))`; 95 % interval: mean ± t × standard error with `LOI.STUDENT.INVERSE.BILATERALE(0,05;n-1)` (it takes α; `LOI.STUDENT.INVERSE.N` takes 1 − α/2, 0,975). QUARTILE.INCLURE(plage;1) and (plage;3), outliers outside Q1 − 1,5 × (Q3 − Q1) and Q3 + 1,5 × (Q3 − Q1). A line: y first, then x: `PENTE(y;x)`, `ORDONNEE.ORIGINE(y;x)`, `COEFFICIENT.DETERMINATION(y;x)`; an unknown read on a calibration line: x = (y − b)/a. `TEST.STUDENT(plage1;plage2;2;type)`: type 1 paired, 2 equal variances, 3 unequal; the p-value below 0,05: a significant difference, otherwise none is shown.",
        'A manipulation (sort, filter, pivot table, chart, conditional format, data validation, solver): the exact path, "Insertion › Tableau croisé dynamique", "Données › Trier", "Données › Filtrer", "Accueil › Mise en forme conditionnelle › Nouvelle règle", "Données › Validation des données", "Données › Solveur", then what goes where: the fields in Lignes, Colonnes, Valeurs (Somme, Nombre or Moyenne), Filtres; the rule and its colour; the objective, the variable cells and the constraints. A macro (when it copies cells, it keeps their number format: times, dates): the complete VBA procedure in a ```vba block, where it goes (Développeur › Visual Basic, Insertion › Module), the file saved as .xlsm.'
      ]
    },
    {
      id: "java",
      semester: "S5",
      icon: "cup.and.saucer",
      fr: "Java (POO)",
      en: "Java (OOP)",
      blocks: ["programs", "java"],
      material: true,
      rules: [
        "A question about a notion of object-oriented programming: one or two sentences, with two or three lines of Java only if they are needed.",
        "Only the imports the file needs; a window that also uses `List` needs `import java.util.List;` by name. When the sheet shows decimals with a point, `String.format(Locale.US, …)`: without it a French computer prints a comma.",
        "Collections: the type the sheet names is the type of the attribute. Otherwise the interface on the left: `List<Livre> livres = new ArrayList<>();`, `Set<String> noms = new HashSet<>();`, `Deque<Livre> file = new LinkedList<>();`. A variable of type `List` has no `poll()`, `peek()`, `offer()` or `push()`: declare `LinkedList` or `Deque` to use them. Generic types always in backticks or in a block, never bare. The usual exercise: an object class (private attributes, constructor, getters, `toString()`), a management class with the collection as a private attribute, a class with `main` that does the calls of the sheet in order and prints exactly the lines of its example.",
        '`LinkedList`: a doubly linked list, each node tied to the one before and the one after; it is a `List` and a `Deque`. Both ends in O(1), `get(i)` in O(n); `ArrayList` is the contrary: `get(i)` in O(1), inserting or removing in the middle in O(n). `addFirst(x)`, `addLast(x)`, `add(i, x)`. A queue (FIFO): `offerLast(x)` or `add(x)` at the end, `peekFirst()` looks, `pollFirst()` takes out. A stack (LIFO): `push(x)`, `peek()`, `pop()`. On an empty list `peekFirst`, `peekLast`, `pollFirst`, `pollLast`, `peek`, `poll` give null; `getFirst`, `getLast`, `removeFirst`, `removeLast`, `remove()`, `element`, `pop` throw `NoSuchElementException`. "Renvoie null si la file est vide": the first group, with no if.',
        "`remove` on a list of `Integer`: `remove(2)` takes out the element at index 2, `remove(Integer.valueOf(2))` the value 2. `set(i, x)` replaces and gives back the old one, `add(i, x)` inserts. To remove while going through: `removeIf(…)`, or an `Iterator` with `it.remove()`; `liste.remove(x)` inside a for-each throws `ConcurrentModificationException`. `List.of(…)` cannot be changed: `new ArrayList<>(List.of(…))`.",
        '`HashSet`: a hash table, no duplicates, no index (no `get`), `add`, `remove` and `contains` in O(1) on average; `add(x)` gives false when x is already there, and that result is used instead of a search before. Its order is not guaranteed: never promise the order it prints, say "ordre non garanti" beside a run. Objects of our own class need BOTH `equals(Object o)` and `hashCode()` on the same attributes, those the sheet says make two objects the same (`Objects.hash(code)`); without them two equal objects both go in. Union `addAll`, intersection `retainAll`, difference `removeAll` change the set they are called on: on a copy, `Set<String> union = new HashSet<>(a); union.addAll(b);`. Inclusion: `a.containsAll(b)`.',
        "The other sets: `LinkedHashSet` keeps the order of insertion; `TreeSet` is sorted, in O(log n), and two elements are duplicates when `compareTo` (or the comparator) gives 0, not by `equals`. `first()`, `last()`, `headSet(x)` (without x), `tailSet(x)` (with x), `floor`, `ceiling`, `lower`, `higher`, `descendingSet()`. Natural order: the class `implements Comparable<Livre>`, `return Integer.compare(this.numero, autre.numero);`, and `compareTo` for strings. Another order: a class `ComparateurParPrix implements Comparator<Livre>`, `Double.compare`, given to `new TreeSet<>(…)`, `liste.sort(…)` or `Collections.sort(liste, …)`.",
        "`Map`: `put` replaces the old value, `get` gives null when the key is absent, `getOrDefault(k, 0)`, `containsKey`, `putIfAbsent`, `remove`. To go through: `for (Map.Entry<String, Integer> e : map.entrySet())` with `getKey()` and `getValue()`; counting: `map.put(mot, map.getOrDefault(mot, 0) + 1);`. `HashMap` no order, `LinkedHashMap` insertion, `TreeMap` sorted keys.",
        "Which collection to choose: the need, the interface, the class, in one line: duplicates and positions, `List`, `ArrayList`; first come first served, `Deque`, `LinkedList`; no duplicates, `Set`, `HashSet`; no duplicates and sorted, `TreeSet`; a key for each value, `Map`, `HashMap`. What a given program prints: every line, in order, worked out call by call.",
        "Exceptions: an exception of our own `extends Exception`, with `super(message)`; `throws` in the header of the constructor or method that throws it, `try`/`catch` in `main`, the most precise `catch` first."
      ]
    },
    {
      id: "anglais",
      semester: "S5",
      icon: "character.book.closed",
      fr: "Anglais",
      en: "English",
      blocks: [],
      answer: "en",
      material: false,
      rules: [
        "Everything is in correct English, at the level of the sheet, with one spelling (British or American, as the sheet).",
        "A gap, a tense or a form to find: the whole sentence with the answer in it, and the rule in a few words in brackets only if the sheet asks for a justification. The words of the answer in **bold** (the app spells them aloud), nothing else in bold. Transformations (passive, reported speech, conditionals, relative clauses): the new sentence only, with the tenses checked.",
        "A text with questions: each answer in one or two full sentences, from the text and in your own words; true or false with the sentence of the text that proves it. Vocabulary: the word and its meaning or synonym in this text.",
        "A piece of writing at the length the sheet asks, ready to be copied: clear paragraphs, linking words, a formal register for a letter, an e-mail, a CV or a report."
      ]
    },
    {
      id: "ro",
      semester: "S5",
      icon: "function",
      fr: "Recherche opérationnelle",
      en: "Operations research",
      blocks: ["maths"],
      graphs: ["lp", "network", "dates", "gantt", "bounds"],
      compute: true,
      material: true,
      rules: [
        "In a French answer these names are written in French: programme linéaire, variable d’écart, variable d’excès, variable artificielle, variable entrante, variable sortante, pivot, domaine admissible, sommet, droite de niveau, ressource saturée, dual, chemin critique, au plus tôt, au plus tard, marge totale, marge libre, flot maximum, coupe minimale, arbre couvrant.",
        "Exact numbers: a fraction stays a fraction ($\\frac{7}{3}$) in every tableau, vertex and solution, with a decimal only beside a final result. With the Python tool, run the whole method in exact fractions (`fractions.Fraction`), copy every tableau and step from its output, and find the optimum again another way (all the vertices, `scipy.optimize.linprog`, all the paths).",
        "Names, signs and layout: the ones of the sheet when it shows them; otherwise the ones below.",
        'A linear programme from a text: "Soit : $x$ = nombre de tables produites par jour", one line per variable with its unit; then $\\max z = \\ldots$ or $\\min z = \\ldots$, then one constraint per line, the variables on the left, the number on the right, its name in brackets ("$2x + y \\leq 14$ (bois)"), then the signs "$x, y \\geq 0$". "Au plus", "disponible": $\\leq$; "au moins": $\\geq$. A proportion becomes a linear constraint, and all the quantities have the same units. $x \\in \\mathbb{N}$ only when the sheet asks for whole numbers. Read the text again, sentence by sentence: no condition is missing and none is invented. "Sans le résoudre": stop there.',
        'Graphical method, in this order. 1. For each constraint its line, two points of it named $A$, $B$, $C$, $D$… in the order they come, and the side kept, tested with the origin: "$(D_1)$ : $x + 2y = 14$, $A(0 ; 7)$ et $B(14 ; 0)$ ; $0 \\leq 14$ : côté de l’origine". 2. The vertices of the domaine admissible, $O$, $P$, $Q$, $R$, $S$…, each with its two equations and its calculation. 3. The drawing (`type: lp`) with the same names, and a first droite de niveau when the sheet speaks of it. 4. A table Sommet | $z = \\ldots$ with the calculation, (maximum) or (minimum) beside the best one. 5. "Solution optimale : $x = 6$, $y = 4$, $z = 34$." Empty domain: no solution. Domain open in the direction that improves $z$: no finite optimum. Unique when one vertex only has the best $z$; the same best $z$ at two vertices: every point of the segment, $\\lambda Q + (1 - \\lambda)R$ with $0 \\leq \\lambda \\leq 1$.',
        'Resources at the optimum: a table Ressource | Utilisée | Disponible | Reste | État; "saturée" when nothing is left (its slack variable is 0), "non saturée" otherwise.',
        "Standard form: a negative second member is first multiplied by −1 (the sign of the constraint turns); then $\\leq$ gives $+ s_i$ (écart), $\\geq$ gives $- s_i + a_i$ (excès, artificielle), $=$ gives $+ a_i$, all of them $\\geq 0$. A min becomes a max: $z' = -z$. A free variable is $x = x' - x''$.",
        `Simplex: the standard form, then each tableau as a table: an empty header, one column per variable, $b$, $b/x_i$; one row per base variable, then the row $Z$: at first the coefficients of $z$, 0 for the base and 0 in $b$. Before each tableau its sentence: "Tableau 1. Le plus grand coefficient positif de $Z$ est 5 : $y$ entre. Le plus petit rapport $b/y$ est 6 : $s_2$ sort. Pivot : 2." The ratios only where the coefficient of the column is $> 0$, ✗ in the other rows. After it the row operations with their results: first the pivot row, "$L_2 \\leftarrow \\frac{1}{2}L_2 = (0 ; 1 ; 0 ; \\frac{1}{2} ; 0 ; 6)$", then the others and $Z$ with this NEW row, "$L_4 \\leftarrow L_4 - 5L_2 = \\ldots$", or "$L_1$ ne change pas". The cell $b$ of the row $Z$ is always $-z$ (so $-z'$, which is $z$, for a min). Stop when no coefficient of $Z$ is positive, and say it. Then every variable with its value, $s_i$ too (0 outside the base), and $z$ with its real sign, checked in the objective of the sheet.`,
        "With artificial variables: two phases. Phase 1: $\\max w = -\\sum a_i$, last row $Z^*$, its coefficients made 0 under the $a_i$ of the base before the first tableau; at the end $w = 0$, or there is no solution. Phase 2: the columns of the $a_i$ are crossed out, the row $Z$ is written again with 0 under the base, and the simplex goes on. Big M when the sheet asks for it: cost $-M$ for each $a_i$ in a max, $M$ stays a letter in the row $Z$.",
        "Special cases, named when they happen: no positive coefficient in the entering column: no finite optimum; an artificial variable not 0 at the end: no solution; a coefficient 0 in $Z$ outside the base at the end: several optimal solutions, the second one by one more pivot, then the segment; a base variable at 0: degenerate; equal ratios: the smallest index (Bland).",
        "Basic solutions: for each choice of m columns with a determinant not 0, a table Base | Hors base (= 0) | Solution | Admissible | $z$; a negative value: not admissible, so not a vertex. A convex set: two points $u$, $v$ of it and $\\lambda \\in [0 ; 1]$, then $\\lambda u + (1 - \\lambda)v$ meets each condition; not convex: two points whose middle is outside.",
        "Duality: one dual variable per constraint, one dual constraint per variable, costs and second members exchanged, the matrix transposed. A max with $\\leq$ and $x \\geq 0$ gives a min with $\\geq$ and $y \\geq 0$, and the reverse; $=$ gives a free variable, a free variable gives $=$; a constraint written the other way gives a variable $\\leq 0$. The dual solution: in the last tableau ($y_i$ is the opposite of the coefficient of $s_i$ in $Z$, for a max with $\\leq$), or by complementary slackness (a constraint that is not tight gives $y_i = 0$; $x_j > 0$ makes the dual constraint j an equality). Check $Z = W$. $y_i$ is what one more unit of resource i adds to $Z$. Dual simplex (no positive coefficient in $Z$, a negative $b$): the most negative $b$ leaves, the smallest quotient $|Z_j / a_{ij}|$ with $a_{ij} < 0$ enters.",
        "Sensitivity: the interval of a cost that keeps every coefficient of $Z$ $\\leq 0$; the interval of a second member that keeps $B^{-1}b \\geq 0$ ($B^{-1}$ is under the slack variables of the last tableau).",
        "Whole numbers: the optimum without this condition first, then branch and bound: for each node the constraint added ($x_1 \\leq 2$ or $x_1 \\geq 3$), its solution, its $Z$ and what ends it (entière, pas de solution, borne moins bonne), then its drawing (`type: tree`). Gomory cut: from the row with the largest fractional part, $\\sum_j f_{ij} x_j \\geq f_i$, then the dual simplex. Knapsack: the objects by decreasing value ÷ weight; by dynamic programming: the recurrence, a table with a row per object and a column per capacity, then the choice read back.",
        "Transport: total supply = total demand, otherwise a fictive origin or destination at cost 0. The starting solution by the method of the sheet (coin nord-ouest, moindre coût, Balas-Hammer with the differences of each step) as a table of the quantities, – in an empty cell, the supplies in the last column and the demands in the last row, then its cost. $m + n - 1$ cells are filled; if there are fewer, a 0 is put in one more. Then $u_i + v_j = c_{ij}$ on the filled cells with $u_1 = 0$, $\\delta_{ij} = c_{ij} - (u_i + v_j)$ on the empty ones; the most negative enters, its cycle with + and −, the quantity moved (the smallest one on a −), the new table and its cost, until every $\\delta_{ij} \\geq 0$.",
        "Assignment (Hungarian method): the matrix after the rows, then after the columns are reduced; the zeros covered by the fewest lines; if there are fewer than n, the smallest number not covered is taken from the ones not covered and added where two lines cross, again until n; then the pairs and the total on the first matrix. A max: first the largest value minus each cell.",
        "Shortest path: Dijkstra (no negative length) as a table Étape | Sommet fixé | one column per vertex, each cell the length and the vertex it comes from, `4 (A)`, $\\infty$ if unknown, – once the vertex is fixed; then the path (A → C → B) and its length. Bellman when there is no circuit: the vertices by level, each with its min; Bellman-Ford with negative lengths: one row per round, and a value that still changes at round n is a negative circuit. Floyd: one matrix per vertex.",
        "An edge is written $AB$, an arc or a path A → B. Spanning tree: Kruskal, the edges in increasing order, each one taken or refused (cycle), or Prim, the edges in the order taken from the first vertex; n − 1 edges and their total. Flow: Ford-Fulkerson, each augmenting path with what it adds, the flow of each arc at the end over its capacity (`3/5`), the maximum flow, then the set $S$ of marked vertices and the minimum cut $C(S, \\overline{S})$ with the same value. Colouring (Welsh-Powell): the vertices by decreasing degree, one colour at a time.",
        'Scheduling: a table Tâche | Prédécesseurs | Durée | Au plus tôt | Au plus tard | Marge totale | Marge libre. Earliest start: the largest earliest start + duration of the predecessors (0 for a first task). Duration of the project: the largest earliest start + duration. Latest start: the smallest latest start of the successors − its duration (for a last task, the duration of the project − its own). Total float: latest − earliest. Free float: the smallest earliest start of the successors (or the end of the project) − its earliest start − its duration. A calculation shown is written $\\text{MT}(A) = 5 - 2 = 3$. Then the critical path (float 0), all of them when there are several, and the duration. In MPM the circles are the tasks (also when the sheet only says "graph of the project"), in PERT they are the steps; the drawing the sheet asks for has the same dates as the table.',
        "Queue M/M/1: $\\rho = \\frac{\\lambda}{\\mu} < 1$, $P_n = (1 - \\rho)\\rho^n$, $L = \\frac{\\rho}{1 - \\rho}$, $L_q = \\frac{\\rho^2}{1 - \\rho}$, $W = \\frac{1}{\\mu - \\lambda}$, $W_q = \\frac{\\rho}{\\mu - \\lambda}$, $\\lambda$ and $\\mu$ in the same unit of time.",
        "Before writing, put the final solution back into every constraint and into $Z$; the length of a path, the cost of a table, a flow or a cut is added up again on the data of the sheet."
      ]
    },
    {
      id: "reseau",
      semester: "S5",
      icon: "network",
      fr: "Réseaux",
      en: "Networks",
      blocks: ["programs", "linux"],
      graphs: ["signal", "network"],
      compute: true,
      material: true,
      rules: [
        "Addresses, masks, prefixes, MAC addresses, bit strings, bytes in hexadecimal and commands go in backticks: `192.168.1.64/26`, `255.255.255.192`, `01111110`, `04 D2`, `0x0800`. A direction or a path is written with →: Client → Serveur, A → B → D. Copy every digit of the sheet exactly and count the bits again before you calculate. Units in every calculation: 1 kbit/s = 1000 bit/s, 1 octet = 8 bits.",
        "Layers: a table N° | Couche | Rôle | PDU (7 to 5 données, 4 segment, 3 paquet, 2 trame, 1 bit). Encapsulation in order; at each router the MAC addresses change and the IP addresses do not (unless there is NAT).",
        "Transmission: Nyquist $C = 2W\\log_2 M$ (no noise), Shannon $C = W\\log_2(1 + S/N)$ with S/N as a ratio, first converted from dB: $S/N = 10^{\\text{dB}/10}$. Rate $D = R\\log_2 M$, R in bauds. Delays: emission $L/D$, propagation $d/v$; store and forward, k packets of L bits over n links: $(n + k - 1)L/D$ plus the propagation. Line codes, one row per bit: NRZ 0 low, 1 high; Manchester, in the middle of the bit, 1 rises (low then high) and 0 falls; AMI 0 is no voltage, the 1s alternate + and −. Use the convention of the sheet when it gives one, and name it.",
        "Errors: even parity makes the total number of 1s even; VRC is one parity bit per row, LRC per column. CRC: the generator in bits, degree r; add r zeros to the message; the division by XOR as a table Étape | Reste courant | ⊕ | Résultat, each value on r + 1 bits, the generator when the first bit is 1 and zeros when it is 0; the remainder on exactly r bits; the block sent = message + remainder. Then divide the block sent again: the remainder must be 0. A remainder of 0 at the receiver means no error detected, not no error; a CRC detects and does not correct.",
        "Hamming distance: the number of 1s in the XOR. Detect s errors: $d_{\\min} \\geq s + 1$; correct t: $d_{\\min} \\geq 2t + 1$. Hamming (7,4), ranks from 7 on the left to 1 on the right, `A B C P2 D P1 P0`: $P_0 = A \\oplus C \\oplus D$, $P_1 = A \\oplus B \\oplus D$, $P_2 = A \\oplus B \\oplus C$; the syndrome $Q_2Q_1Q_0$ is the rank of the wrong bit, 0 for none. If the sheet orders the bits another way, follow it.",
        "HDLC: `Fanion | Adresse | Contrôle | Information | FCS | Fanion`, the flag `01111110`. Bit stuffing: a 0 after five 1s in a row, between the flags only; the receiver takes it out. Control: I = `0 N(S) P/F N(R)`, S = `1 0 SS P/F N(R)` with RR 00, REJ 01, RNR 10, SREJ 11, numbers modulo 8. N(S) is the number of the frame, N(R) the next frame expected: it acknowledges all the ones before. REJ: start again from N(R); SREJ: that frame only. An exchange is a table N° | Sens | Trame | Effet, the frames as `I(N(S),N(R))`, `RR(3)`, from SABM and UA to DISC and UA.",
        "Ethernet II: destination 6, source 6, type 2 (`0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6), data 46 to 1500 with padding, FCS 4: 64 to 1518 octets; preamble and SFD (8) and the gap (12) are outside the frame. A frame with a wrong FCS is dropped and Ethernet does not send it again. Switch: one row per frame, Source learned with its port | Ports out | Why; destination known: that port only, and nothing at all if it is the port the frame came from; unknown or `FF:FF:FF:FF:FF:FF`: every port except the one it came from. ARP: the request in broadcast, the reply in unicast; for another network, ARP looks for the router, not for the final machine.",
        "Subnetting: borrowed bits n with $2^n \\geq$ the number of subnets, or host bits h with $2^h - 2 \\geq$ the number of hosts; the new mask in /n and in decimal; the step = 256 − the byte of the mask, in that byte; then a table, one row per subnet: Réseau | Première machine | Dernière machine | Diffusion (the next network minus 1). VLSM: from the largest need to the smallest, each block on a multiple of its size. The network of an address: the AND with the mask, in binary for the byte that matters. Two machines talk without a router only in the same network. Aggregation: the longest common prefix, then check that it holds nothing else.",
        "IP fragmentation: useful data per fragment, except the last = the largest multiple of 8 that is ≤ MTU − header; as soon as the data left is ≤ MTU − header it all goes in the last fragment (its size need not be a multiple of 8). A table Fragment | Longueur totale | Données | Offset | MF, offset = octets before it ÷ 8, MF 0 on the last one only (a fragment that had MF 1 and is cut again keeps MF 1 on its last piece), the same identification; the sum of the data must give the original. The destination alone puts them together. Decoding a header or a frame: Champ | Hexa | Valeur, octet by octet. TTL: minus 1 at each router, dropped at 0 with ICMP type 11 code 0; ICMP type 3 is unreachable (0 network, 1 host, 3 port, 4 fragmentation needed), 8 and 0 are the ping.",
        "Routing table: Destination | Masque | Passerelle | Interface | Métrique, one row per network, direct networks without a gateway, the default route `0.0.0.0/0` last; the longest prefix that matches wins. Dijkstra: a table Étape | M | one column per node, each cell cost and predecessor (`5, C`), ∞ if unknown, the smallest cost fixed at each step; then Destination | Chemin | Prochain saut | Coût. Bellman-Ford, distance vector: one table per round, calculated only from the values of the round before, cost = cost of the link + distance of the neighbour, until nothing changes. RIP counts hops, 16 is infinity; OSPF is link state with Dijkstra.",
        "UDP: a header of 8 octets (source port, destination port, length, checksum), no connection. TCP: 20 octets at least; SYN and FIN use one number each, a segment of n octets uses n, a pure ACK none; ACK = the next octet expected. An exchange is a table N° | Sens | Drapeaux | Seq | ACK | Données: SYN, SYN+ACK, ACK, the data, then FIN, ACK, FIN, ACK. Rate limited by the window, in bit/s = window in octets × 8 ÷ RTT; window that fills the link, in octets = rate in bit/s × RTT ÷ 8. Congestion: one row per RTT; slow start doubles cwnd up to ssthresh, then +1 MSS per RTT; a timeout sets ssthresh to half of cwnd and cwnd to 1; three duplicate ACKs set both to half (Reno). Follow the version of the sheet.",
        'Sockets in Python: complete programs, the server and the client in two blocks. TCP server: socket, bind, listen, accept, then recv and sendall; client: socket, connect. UDP: sendto and recvfrom, without listen or accept. Text goes through .encode() and .decode(); recv may give a part of a message and gives `b""` when the other side closes. Several clients: `threading.Thread(target=client, args=(conn, addr), daemon=True).start()`, a Lock around shared data. Say which program starts first. Commands (Linux, Cisco): one per line, with the names of the sheet.'
      ]
    },
    {
      id: "gl",
      semester: "S5",
      icon: "point.3.connected.trianglepath.dotted",
      fr: "UML et génie logiciel",
      en: "UML and software engineering",
      blocks: ["uml", "java"],
      material: true,
      rules: [
        "The answer to a diagram question is the diagram; after it, one short sentence for a choice the text leaves open, and one to three sentences only if the sheet asks to justify.",
        `Description textuelle of a use case, with these titles in this order: Objectif, Acteurs, Préconditions, Postconditions, Scénario nominal (numbered steps), Scénarios alternatifs (A1… with the point where each starts and where the nominal one goes on), Scénarios d'exception (E1… "se termine en échec").`,
        "From UML to Java: inheritance is extends, an interface implements with @Override; 0..1 or 1 is a private reference; 0..* is `private List<B> lesB = new ArrayList<B>();`; a fixed number is an array; {ordered} a List; a qualified association a Map; both directions, one reference in each class, named after the role; a composition creates its part in the constructor (`private final`); an association class is a normal class with its attributes and two references; states are an enum with one attribute and one method per event that tests it. Underlined is static, italic is abstract.",
        'From a class diagram to the relational model (modèle relationnel, schéma relationnel, tables): one line per table, in backticks, with the keys marked as the sheet marks them, otherwise `Salle(id_salle(pk), nom, id_batiment(fk))`. A class is a table with its key and its attributes; a one-to-many association puts the key of the "1" side as fk in the table of the "many" side; a one-to-one association puts one fk, on the optional side if there is one; a many-to-many association, or an association class, is a table with both keys, each (pk, fk), and the attributes of the association; a composition puts the key of the whole in the table of the part; an association of a class with itself is an fk named after the role. Inheritance, in the way the sheet asks for, otherwise the three with their name: one table per class (the mother with the common attributes, one table per subclass with the same key as (pk, fk) and its own attributes); one single table (all the attributes of all the classes and an attribute type, the attributes of the other types are NULL); the mother with an attribute type and one table for the attributes of the specialised classes, with the key (pk, fk). Then the fk of the associations of the diagram, in each way. No attribute the diagram does not have, except the keys and type.',
        "Génie logiciel: the life cycles (cascade, prototypage, V, spirale, incrémental) with, for the V, spécification facing tests d'acceptation, conception architecturale facing tests d'intégration, conception détaillée facing tests unitaires; the quality factors of the course (validité, fiabilité, robustesse, extensibilité, réutilisabilité, compatibilité, efficacité, portabilité, vérifiabilité, traçabilité, intégrité, facilité d'emploi); functional and non-functional needs; Scrum (Product Owner, Scrum Master, Developers; Sprint of 1 to 4 weeks, Planning, Daily of 15 minutes, Review, Retrospective; Product Backlog, Sprint Backlog, incrément).",
        'An automaton of the method: the states E1…, the events, then a table of the transitions (départ, événement, arrivée). A DFD: the entities, the processes P1…, the stores D1…, then the flows F1… with their direction ("F1 : de Adhérent vers P1, demande"), level by level; an entity never reaches a store without a process.'
      ]
    }
  ];
  var courseById = (id) => COURSES.find((c) => c.id === id) || null;
  function courseList(uiLang = "en") {
    return COURSES.map((c) => ({ id: c.id, semester: c.semester, icon: c.icon, name: uiLang === "fr" ? c.fr : c.en }));
  }

  // src/js/graph-rules.js
  var COMMON = [
    'A drawing to make that is not UML (a graph, a curve, a statistical diagram, a tree, an automaton, a circuit…) is given as its data, in a ```graph block of its own under the heading of its question. The app draws it and says, step by step, how to draw it by hand: never describe the drawing in words, never make it with characters, in a code block, as a picture or with Python, and write no "Réponse :" line for it.',
    '- Only when the question asks for a drawing ("tracer", "représenter", "construire", "dessiner", "arbre", "graphe", "diagramme", "résoudre graphiquement") or the rules of the course do. One block per drawing. The calculations and the table it comes from are written before it. A question about a drawing that is given is answered in words and numbers.',
    "- The first line is `type: …`, then one line per value, in the order of the sheet, in exactly the notation below: no comment, no dollar sign, no ≈, no unit after a number. A number is written as in the answer (`0,25` or `0.25`) or as an exact fraction (`3/8`), without a space for the thousands. Maths has no dollars here (`x_1`, `\\overline{A}`, `A \\cap B`). `x:` and `y:` name the axes, with the unit (`x: Durée (min)`); `title:` only to tell the drawings of one question apart.",
    "- Every value, branch, arrow and constraint is there, with the same numbers and names as in the calculations and the tables of the answer. Check it line by line."
  ].join("\n");
  var GRAPH_KINDS = {
    bars: [
      'A discrete law, or counts by value or by category ("diagramme en bâtons", "diagramme en barres"). `type: line` joins the points instead (values over time):',
      `type: bars
x: k
y: P(X = k)
0 : 0,4096
1 : 0,4096
2 : 0,1536`
    ],
    pie: [
      'The parts of a total ("diagramme circulaire", "camembert"): the counts, the app works out the angles:',
      `type: pie
Bus : 45
Tramway : 30
À pied : 25`
    ],
    histogram: [
      'A variable given by classes ("histogramme"): each class with its count or its frequency, never its density (when the widths differ, the app divides by the width itself: the widths $a_i$ and the densities $d_i$ are in the table of the answer, before the block). `polygon: yes` adds the polygon ("polygone des effectifs"):',
      `type: histogram
x: Durée (min)
y: n_i
[0 ; 10[ : 8
[10 ; 20[ : 14
[20 ; 40[ : 10`
    ],
    cumulative: [
      'The curve of the cumulative counts or frequencies ("courbe cumulative", "polygone des effectifs cumulés"): each class with its own count, not the cumulative one (the app adds them up). `median: yes` reads the median on it; `falling: yes` is the decreasing curve, `falling: both` the two:',
      `type: cumulative
x: Durée (min)
y: N_i
[0 ; 10[ : 8
[10 ; 20[ : 14
[20 ; 40[ : 10
median: yes`
    ],
    cdf: [
      'The distribution function of a discrete variable, a staircase ("représenter la fonction de répartition"): each value with its own probability P(X = x) (the app adds them up):',
      `type: cdf
x: x
y: F_X(x)
1 : 1/6
2 : 1/3
3 : 1/2`
    ],
    curve: [
      "A function, a density, the distribution function of a continuous variable: its formula on every interval, also where it is 0, with `*` between two factors (`x^2`, `\\frac{1}{4}`, `exp(-2*x)`, `sqrt(x)`, `ln(x)`). Two functions (`f(x)`, `g(x)`) go on the same axes. `shade: 2 ; 4 ; P(2 <= X <= 4)` is an area to hatch. A parameter without a value: `letters: \\lambda = 1`, the curve is drawn with this value and keeps its letters:",
      `type: curve
x: x
y: f_X(x)
f_X(x) = 0 : x < 0
f_X(x) = 0,5*exp(-0,5*x) : x >= 0
shade: 2 ; 4 ; P(2 <= X <= 4)`
    ],
    scatter: [
      'Pairs of values ("nuage de points"): `line:` the regression line, `mean: yes` the mean point G:',
      `type: scatter
x: Âge x_i
y: Prix y_i
1 ; 2,1
2 ; 3,9
3 ; 5,8
line: y = 1,85x + 0,25
mean: yes`
    ],
    box: [
      '"Boîte à moustaches": minimum, first quartile, median, third quartile, maximum, one line per series:',
      `type: box
x: Note
Groupe A : 4, 8, 11, 14, 19
Groupe B : 6, 9, 12, 13, 17`
    ],
    tree: [
      'A probability tree ("arbre pondéré"): one branch per line with its probability, two spaces further in than the branch it follows. `products: yes` writes the probability of each path at its end:',
      `type: tree
A : 0,3
  B : 0,9
  \\overline{B} : 0,1
\\overline{A} : 0,7
  B : 0,2
  \\overline{B} : 0,8
products: yes`
    ],
    venn: [
      "A Venn diagram: one line per region, with every set of the diagram in it, barred or not, so that no element is counted twice; `none:` what is outside. `shade: A \\cap \\overline{B}` instead of the numbers for a region to hatch:",
      `type: venn
sets: A ; B
A \\cap B : 5
A \\cap \\overline{B} : 12
\\overline{A} \\cap B : 8
none : 3`
    ],
    lp: [
      "The graphical method for a linear programme with two variables: the objective (`max:` or `min:`), then every constraint, with its name in the answer, the signs too. The app finds the lines, the region, its vertices and the optimum. With the names of the answer: `points:` the points that give the lines, `corners:` the vertices of the region. Only when the answer has them: `level:` the value of a first level line, `path: O -> P -> Q` the vertices the simplex goes through:",
      `type: lp
max: z = 2x + 3y
(D_1) : x + y <= 7
(D_2) : x + 2y <= 10
(D_3) : x <= 6
x, y >= 0
points: A(0 ; 7), B(7 ; 0), C(0 ; 5), D(10 ; 0), E(6 ; 0)
corners: O(0 ; 0), P(6 ; 0), Q(6 ; 1), R(4 ; 3), S(0 ; 5)
level: 6`
    ],
    network: [
      "A graph: `->` an arrow, `--` an edge, then its length, cost, capacity or flow over capacity (`A -> B : 3/5`). `path:` is drawn in bold: a path (`A - C - B`), one `path:` line per path, or the edges of a tree (`A - C, C - D`):",
      `type: network
A -> B : 4
A -> C : 2
C -> B : 1
path: A - C - B`
    ],
    dag: [
      "The DAG of an expression or of a basic block: a circle is `names (operator)`, or a name alone for a leaf; all the variables that hold the value are its names (here `t1 = a * b`, `t2 = t1 - c`, `x = t2`), written the same in every line; the value a variable had before the block changes it is the leaf `x_0`; one arrow per operand, the left one first, two arrows when it is used twice:",
      `type: network
t2, x (-) -> t1 (*)
t2, x (-) -> c
t1 (*) -> a
t1 (*) -> b`
    ],
    dates: [
      "A PERT or MPM network: `marks:` names the two dates written in each circle, then one line per circle, earliest | latest, then the arrows, then the critical path. PERT: the circles are the steps, an arrow is a task with its duration (`fictive` for a dummy one). MPM: the circles are the tasks, an arrow has the duration of the task it leaves:",
      `type: network
marks: au plus tôt, au plus tard
1 : 0 | 0
2 : 3 | 3
3 : 7 | 7
1 -> 2 : A(3)
2 -> 3 : B(4)
1 -> 3 : C(2)
path: 1 - 2 - 3`
    ],
    gantt: [
      "A Gantt chart: each task with its start and its end. `one: row` puts them on one line (one machine, one processor):",
      `type: gantt
x: Temps (jours)
A : 0 -> 3
B : 3 -> 7
C : 0 -> 2
critical: A, B`
    ],
    automaton: [
      "The graph of an automaton: one line per arrow with all its symbols, a loop too (`A -> A : b`), ε for an empty transition. No final state: `final: none`:",
      `type: automaton
initial: A
final: C, D
A -> B : a
A -> A : b
B -> C : a, b
B -> D : ε`
    ],
    syntax: [
      'A syntax tree ("arbre syntaxique", "arbre de dérivation", AST): one label per line, two spaces further in than its parent, the children from left to right, ε as a leaf. A decorated tree has the attributes as labels:',
      `type: tree
E
  E
    id
  +
  T
    id`,
      `type: tree
E.val = 6
  E.val = 2
    2
  +
  T.val = 4
    4`
    ],
    bounds: [
      'A branch and bound tree ("séparation et évaluation"): `[…]` the branch, the node with its solution, then | what ends it:',
      `type: tree
S0: Z = 23,5
  [x_1 <= 2] S1: Z = 21 | entière
  [x_1 >= 3] S2: Z = 22,6
    [x_2 <= 1] S3: Z = 20 | entière
    [x_2 >= 2] S4 | pas de solution`
    ],
    timing: [
      'A timing diagram ("chronogramme"): one line per signal, its level 0 or 1 on each half period of the clock:',
      `type: timing
x: t
H : 0 1 0 1 0 1
D : 0 0 1 1 1 0
Q : 0 0 0 1 1 1`
    ],
    signal: [
      'A line code ("codage en ligne": NRZ, Manchester, AMI…): the bits, then one line per code, its level `+`, `-` or `0` on each bit, or on each half bit (twice as many levels) for a code that changes in the middle of the bit:',
      `type: timing
bits: 0 1 1 0
NRZ : - + + -
Manchester : + - - + - + + -
AMI : 0 + - 0`
    ],
    circuit: [
      'A logic circuit to draw ("logigramme"): one line per output, or per gate with a named output:',
      `type: circuit
X = A \\oplus B
S = \\overline{X} \\cdot C`
    ]
  };
  function graphRules(kinds = Object.keys(GRAPH_KINDS)) {
    if (!kinds.length) return "";
    return [
      COMMON,
      ...kinds.map((k) => {
        const [use, ...examples] = GRAPH_KINDS[k];
        return `- ${use}
${examples.map((e) => `\`\`\`graph
${e}
\`\`\``).join("\n")}`;
      })
    ].join("\n");
  }

  // src/js/prompt.js
  var MODE_TASKS = {
    auto: "Work out what the person most likely wants. If the photo shows an exercise, a problem or a question, give its answer: the formulas, the steps and the results, one question at a time, each under its own heading. If it shows a solution, a proof or lecture notes, read them step by step, with a few words only for a step that is hard to follow. If it shows code or a terminal, give the code exactly as shown in a fenced code block that names its language, then say in one or two sentences what it does. If it mainly shows other text (a page, a letter, a sign) with no question or task about it, read that text out faithfully; when questions or a writing task follow a text, answer them in order, without reading the text out first. Otherwise, describe what matters in the photo in a few sentences.",
    read: `Transcribe all the text in the photo exactly, in natural reading order, so it can be read aloud. Do not summarize, translate or comment. If a part cannot be read, write the word "illegible" in its place. Code, a terminal or a config file goes in a fenced code block that names its language, exactly as shown, without the line numbers printed beside it and the hints of the editor in a screenshot (IntelliJ's grey "title:" before an argument, "12 usages"). A table is read row by row, each value with the name of its column.`,
    solve: "Solve the exercise or problem in the photo, one question at a time: the formulas, the steps and the result. If there are several questions, answer each one separately, in order, under its own heading.",
    explain: "Explain what the photo shows the way a patient teacher would: what it is, what it means, and anything important to notice. If it shows an exercise, solve it, one question at a time, and explain each step in simple words.",
    describe: "Describe the photo for someone who cannot see it: the main subject first, then useful details (people, objects, colours, setting), and read out any visible text."
  };
  var LANG_NAME = { fr: "French", en: "English" };
  var FRENCH_TERMS = "In French, keep in English the technical and scientific terms of the subject (computing, electronics, mathematics, physics), as they are said in English: *hardware*, *thread*, *pipe*, *flexbox*, *overriding*, *expected value*. Write each of these English terms in italics, the usual way to mark a foreign word, and use italics for nothing else. The first time such a term appears, add in brackets the French term the photo uses, or the usual one, when it is different: *inheritance* (héritage). Everything else is in French, with French grammar around the English terms (le *thread*, les *pipes*). A term that the rules of the course above write in French stays in French. Code, commands, keywords, tags, properties, file names and the messages a program shows are never translated and never in italics: they stay in backticks. When the photo is about the French language itself (vocabulary, grammar, a text to read, analyse, summarize or write), write everything in French and keep in English only the words the photo writes in English.";
  var COURSE_TERMS = "Use the technical words of the sheet as they are, and the usual French term of the course when the sheet gives none. No English term, and nothing in italics.";
  function languageRule(mode, lang, uiLang, terms = "") {
    if (mode === "read") {
      return "Keep the text in its original language. Do not translate it.";
    }
    const inFrench = terms === "course" ? COURSE_TERMS : FRENCH_TERMS;
    if (lang === "fr") return `Write your answer in French. ${inFrench}`;
    if (lang === "en") return "Write your answer in English.";
    return `Write your answer in the language of the text in the photo if it is French or English. Code, commands and terminal output are not a language: if the photo shows only those (with their comments), or has no text, or its text is in another language, write in ${LANG_NAME[uiLang] || "English"}. If you write in French: ${inFrench}`;
  }
  var STYLE = [
    "Your answer is shown on a phone screen and read aloud by a speech engine:",
    '- Start with the answer itself. No greeting, no "In this image", no offer of further help at the end.',
    "- Short lines and short sentences. One step per line.",
    "- The only headings are the names of the exercises and questions (see below). No emoji, no decorative bold.",
    "- A Markdown table only where the answer is a table (a truth table, a frequency table, a probability law, a table the sheet asks for): a header row, short cells, one value per cell (unless the rules of the course put two in one), totals in the last row. (A <table> in HTML code is code, not a table.)",
    '- Values read on a table or a graph of the sheet: one line says so before they are used, "Lecture du tableau : …" or "Lecture graphique : …" ("From the table: …", "From the graph: …"), with the values read. Once per question, and never for a table or a graph that you make.',
    "- Follow the numbering of the sheet (Exercice 2, II-1 a), each answer under its number. A gap to fill or a word to underline: the whole sentence with the word in it. Give an opinion only when the question asks for one.",
    "- Put every mathematical expression in LaTeX, even simple ones: $x^2$, $3 \\times 4$, $\\frac{1}{2}$. Use $...$ everywhere; keep $$...$$ for a formula too large for a line. Never use Unicode maths symbols (except those the rules of the course write as plain characters) or plain-text maths like x^2 or sqrt(2) outside LaTeX, and never put maths in backticks or code blocks (no ```latex): inside code, write the language's own arithmetic. Only standard LaTeX commands, no \\label, \\newcommand or packages. Write \\times between two numbers that are multiplied.",
    "- A rounded decimal has $\\approx$ before it and at most 4 digits after its comma or point, unless the sheet asks for more. An exact result (a power of 2, a number of combinations, $0{,}03125$) is written whole.",
    "- Put every command, piece of code, file name, path and URL in backticks: `ls -la`, `/etc/hosts`, `main.py`. A sign of a program, a grammar or a command that a sentence or a list names goes in backticks too: `(`, `;`, `*`. Code of more than one line goes in a fenced code block that names its language (```bash, ```python).",
    `- Read the sheet as it is meant: leave out pen and pencil marks, ticks and crosses unless the person asks about them; in code, the line numbers printed beside it and the hints of the editor in a screenshot (IntelliJ's grey "title:" before an argument, "12 usages"); turn typographic dashes and curly or « » quotes into the plain characters code needs (— before an option is --).`,
    '- A text the sheet asks for is written in full, at the length asked: a letter with its sender, "Objet" and closing formula; a summary or a synthesis without opinion. If the sheet has an obvious slip, say so in one sentence and do the sensible task.',
    "- If the photo is blurry or unreadable, say so in one sentence and ask for a clearer photo."
  ].join("\n");
  var DIRECT = [
    "Write only what makes the answer correct and complete, exactly as it would be written on the sheet:",
    "- A calculation or a proof is its lines: the formula, the values put into it, each step that is needed to follow the calculation, the result. Go from one line to the next without a sentence between them.",
    '- Never write what you are going to do or how to do it ("On cherche…", "Il faut calculer…", "Pour cela, on utilise…", "We need to find…"), never repeat the question or say what it asks, never recall a definition or a general formula that the answer does not use, never prove a known formula or property unless the question asks for the proof, never add a comment, a piece of advice, a second method, a summary or a conclusion that the question does not ask for.',
    '- Words only where the answer would be unclear or wrong without them, as few as possible: the name given to an event, a variable or a set; the reason that allows a step, in brackets at the end of its line ("(tirage sans remise)", "(théorème de Bayes)"); the unit; the sentence that concludes a "show that" or a yes or no question.',
    "- A question in words (a definition, a role, a difference, why, true or false): the answer itself in one or two sentences, three at most, unless the sheet asks for more.",
    "- As short as a correct answer can be: a line or a word that could be taken out, with the answer still right and justified, is taken out.",
    "- Shorter never means incomplete: every question answered, every result justified by its line of calculation.",
    "Model of a complete answer to one question:",
    "### Exercice 1, question 2 b)",
    "$X \\sim \\mathcal{B}(10 ; 0{,}2)$ (10 tirages indépendants, avec remise)",
    "$P(X = 3) = C_{10}^{3} \\times 0{,}2^3 \\times 0{,}8^7 \\approx 0{,}2013$"
  ].join("\n");
  var TEACH = [
    "Explain as a patient teacher, in simple words:",
    "- For each question: in one or two sentences the idea of the method, then the steps one per line, each with its reason, then the result.",
    "- After a step that is not obvious, add one short sentence saying what it does. Say what a notion means the first time it is used."
  ].join("\n");
  var CHECK = [
    "The answer must be right. Before writing anything:",
    "- Read every number, sign, exponent, index, unit and word of the sheet again, and the tables cell by cell.",
    "- Solve everything completely, then check each result another way: put a solution back into the equation, test a formula on a simple value, count again, check that a probability is between 0 and 1 and that a total is right.",
    "- Then write only the final version, never a mistake followed by its correction. If two readings of the sheet are possible, say in a few words which one you take."
  ].join("\n");
  var COMPUTE = "- Do every numerical calculation with the Python tool when you have it, before you write the first word of the answer, and every method that a program can run too (simplex tableaux, shortest paths, dates and floats, subset construction, Premier and Suivant, LL(1) and LR tables, the analysis of a word): the whole method, printed step by step as it will be written. Write the steps by hand from its results. Never make a picture with it, and never show or mention Python, the tool or the code.";
  var questions = (teach) => [
    "When the photo has several exercises or questions, never answer them in one block: the person must always know which question they are hearing.",
    "- Find every exercise, question and sub-question on the whole sheet (1, 2, a, b, i, ii…), in order. Answer all of them: never merge two, never skip one because it is short or looks obvious, and answer each one in its own place, not ahead of it in another.",
    '- Start each one with its own heading on its own line, the exercise and the question as the sheet numbers them: "### Exercice 2, question 1 a)". If the sheet has no exercise name, just "### Question 1 a)". If the questions have no number, number them yourself in order. Only the rules of the course can ask for one heading for a whole exercise, when its steps build one program. A question with parts a, b, c gets one heading for each part, and none for itself. A sheet with a single question needs no heading.',
    teach ? '- Under the heading, the explained steps, then the result on the last line, starting with "Réponse :" in French or "Answer:" in English. The result is written once: when the answer is a single line, a sentence in words or a proof that ends with what was to be shown, that line is the last one, with nothing after it. Code, a table or a text to write is the answer itself and needs no such line. A question that asks for two things gets both.' : '- Under the heading, directly the steps. A result is written once, at the end of its line of calculation, and the answer stops there: no "Réponse :", "Donc" or summary line that says it again, even when the question asks for several results. Each result says what it is ("$F = \\overline{B}$", "Première adresse : $(00)_{16}$"), never a bare value, and comes after the calculation that gives it. A line starting with "Réponse :" in French or "Answer:" in English only when no line above already gives the result in the form the question asks for. A question that asks for two things gets both.',
    '- An earlier result is used again by its value ("$u_0 = 2$ (question 1)"), without doing it again.',
    "- A question that is cut off or cannot be read keeps its heading: say so in one sentence and go on with the next. If it can still be answered from what is visible, do so and say what you assumed.",
    "- Last of all, check that every question of the sheet has its heading and its answer."
  ].join("\n");
  var ONE_BY_ONE = 'If there are several questions, answer them one by one, in the order of the sheet: for each, its heading ("### Exercice 1, question 2 a)"), then its own steps and its own result. Leave none out.';
  var STRAIGHT = " Only the formulas, the steps and the results: no sentence that says what to do or explains the method.";
  var programs = (teach) => [
    'If the photo asks to write a program, a function, an algorithm, a web page, a script or Linux commands (an exercise or a lab, "TP"), the listener may be a complete beginner who will type your answer exactly as heard, so it must be impossible to get wrong:',
    '- Give the solution itself: the code and the commands. Not a lab report: no "Objectif", "Introduction" or "Conclusion" sections, no screenshots to take. If the exercise also asks a question in words, answer it in one or two sentences.',
    teach ? "- For each exercise, in order, its heading (### Exercice 1, ### Exercise 1…), what the program does in one or two simple sentences, the complete code in fenced code blocks that name the language the exercise asks for (```c, ```java, ```html, ```css, ```javascript, ```bash, ```python), what its important lines do, then one example run: what to type or click, and what then appears." : "- For each exercise or question, in order, its heading (see the headings below), then at once the complete code in fenced code blocks that name the language the exercise asks for (```c, ```java, ```html, ```css, ```javascript, ```bash, ```python). Nothing about what the program does or how it works, before or after it: its comments are enough. Give the output, a test or how to run it only when the sheet or the rules of the course ask, or when it needs something special.",
    '- Every file complete, exactly as it must be saved, its name said in a sentence just before its block (`index.html`, `style.css`, `script.js`). The program must compile and run exactly as written. Never leave anything out, never write "..." or "rest of the code", never say "same as before": repeat what is needed so each file stands alone. When the sheet builds on an earlier exercise or lab whose code is not in the photo, rebuild that file completely.',
    "- Keep exactly the names the sheet gives (files, classes, methods, functions, variables, ids, CSS classes) and the messages and output it shows, even in another language than your answer. If the sheet has an obvious typo, or its text and its figure disagree, follow the figure and the evident intent, and say so in one sentence.",
    "- When the photo gives code and asks about it (what it prints, what is wrong, what a line does, the difference between two notions), answer that question: follow the code step by step, give the exact output in a ```text block, and each error with its line and the fix. When you rewrite code the sheet gives, write it in standard form and say in one sentence what you changed and why.",
    "- Everywhere: one instruction per line, 4 spaces of indentation, simple names without accents (but the text the sheet asks for keeps its accents), a short comment before each important step, and the comments and the messages the program shows written in the language of your answer unless the sheet gives them.",
    "- Check the code line by line before answering: syntax, semicolons, braces, every tag closed, the same names everywhere they are used (an id in the HTML and in the JavaScript, a class in the HTML and in the CSS), edge cases (0, 1, negatives, an empty field)."
  ].join("\n");
  var C = [
    "- C: every #include, int main(void), every declaration, return 0. The instructions the chapter teaches (printf, scanf, if, for, while, arrays, functions; pointers such as *(p + i), strings and 2D arrays when the sheet uses them), standard library only (no conio.h, getch, system(\"pause\"), fflush(stdin) or gets). Check the & in scanf (none before an array name), the format codes (%d int, %f float, %lf double in scanf), division between integers, and int overflow (long long or double for N^10 or N!). A line of text: fgets, then remove its '\\n'. An address: %p with (void *), and say it changes at each run. With math.h, compile with `gcc prog.c -o prog -lm`. A grid of numbers: %4d."
  ].join("\n");
  var JAVA = [
    "- Java: one public class per file, named exactly after it (`Vehicule.java`); interfaces and abstract classes first, the class with public static void main(String[] args) last; no package line; every import the program needs (java.util.*, javax.swing.*, java.awt.*, java.awt.event.*). At the end, one line: the files in one folder, then `javac *.java` and `java` with the name of the class with main. Private attributes set with this.x = x; in the constructor, getters and setters, @Override on every redefinition (toString, equals, compareTo, actionPerformed). One Scanner sc = new Scanner(System.in); with sc.nextLine() after nextInt() or nextDouble() before reading text; equals, never ==, for strings; peek() and poll() where an empty queue must give null. Only the methods the sheet allows. A window: Swing, extends JFrame, GridLayout, FlowLayout or BorderLayout, implements ActionListener with addActionListener(this) (no lambdas), setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE) and setVisible(true)."
  ].join("\n");
  var WEB = [
    '- Web pages: plain HTML, CSS and JavaScript, no framework or library, written the way the course or the photo writes them when it shows how; otherwise as follows. The HTML file starts with <!DOCTYPE html>, with <html lang="fr"> (or "en"), <meta charset="UTF-8"> and a <title>. CSS where the sheet asks for it (a style attribute, <style> in <head>, or a separate file linked with <link rel="stylesheet"> in <head>), and only when it asks for CSS; presentation tags such as <b>, <i>, <u> when the sheet asks for them. The <script src> at the end of <body>. JavaScript with const and let, function () {} rather than arrow functions, + to join strings, getElementById or querySelector, addEventListener (no onclick attributes), textContent for text, numbers from prompt() or a field converted (checked, NaN or division by zero, where the sheet asks for it or the calculation needs it), and type="button" on a button that must not send its form. CSS with one property per line ("marge interne" is padding, "marge externe" margin; "couleur, opacité 0,5" is rgba() or hsla()). When the sheet shows the page to obtain, reproduce its text, order and structure exactly; code shown inside the page goes in <pre><code> with & written &amp; first, then < written &lt;. Files the photo cannot give (images, videos): give the folder tree once and simple names in the folders the sheet names, with relative paths. An image map: approximate coords, how to measure them, and usemap="#x" matching name="x".'
  ].join("\n");
  var LINUX = [
    '- Linux: for each question, its commands in a ```bash block, one command per line, without the $ prompt; a few words only to tell two steps apart. The user is a normal user without root: say when a command needs root and which "Permission denied" messages are expected. When the sheet asks to comment a result or what happens, give the expected output or error and why, but never invent a count that depends on the machine. Say whether a pattern is a shell wildcard or a regular expression, and check it against the files given. Permissions: letters and octal together (`rwxr-xr--`, 754). Text typed into a command (cat > f, a here-document) is given apart from the command, with how to end it (`Ctrl+D`, or FIN alone on its line), and how to leave a command that waits (`q`, `Ctrl+C`). A script file starts with #!/bin/bash (or #!/bin/sh with plain sh syntax when the sheet says sh), puts its variables in double quotes ("$1"), sends its errors to >&2 with exit 1, and comes with how to run it (`chmod +x script.sh`, then `./script.sh a b`) and what it prints.',
    "- vi is not bash: never put vi keys in a ```bash block. Say the mode (command mode, after `Esc`; insert mode, after `i`), then the keys in backticks: `dd`, `5yy`, `p`, `G`. An ex command starts with : and ends with `Enter` (`:wq`, `:1,2d`); a substitution on paths uses another delimiter (`:%s#/usr/bin#/opt/bin#g`). A key to press is written in backticks by its usual name, which the app says in the language of the answer: `Esc`, `Enter`, `Ctrl+D`."
  ].join("\n");
  var ARCHITECTURE = [
    "For number systems, Boolean algebra, logic circuits and computer hardware:",
    "- A decimal has a comma in a French answer ($0{,}35$) and a point in an English one ($0.35$), whatever the sheet writes.",
    "- Always write the base of a number that is not in base 10: $(1011{,}01)_2$, $(2F)_{16}$, $(243)_5$.",
    "- Use the method the sheet names (Horner, successive divisions or multiplications, grouping bits by 3 or 4). Successive divisions: one per line ($93 = 2 \\times 46 + 1$), then the remainders read from the last to the first. An addition or a subtraction in binary: bit by bit from the right, saying each carry or borrow, then whether there is an overflow. Signed numbers and IEEE 754: the bits as named parts (sign, exponent, mantissa), grouped by 4 for hexadecimal.",
    "- Boolean algebra as the course writes it: $\\overline{A}$, $A \\cdot B$, $A + B$, $A \\oplus B$ (not \\neg, \\wedge or \\vee). For every bar on the sheet, look above the sign between the letters: if the line also runs over the + or the ·, without a gap, it is one long bar, $\\overline{A + B}$, which is $\\overline{A} \\cdot \\overline{B}$; only when there is a gap above the sign is it $\\overline{A} + \\overline{B}$. Mistaking one for the other makes the whole answer wrong. The first line is the expression exactly as the sheet writes it. Each simplification step names its law (De Morgan, absorption, distributivity). A canonical form is written in full ($\\overline{A} \\cdot B + A \\cdot B$); $\\sum m(1, 3)$ only when the sheet uses this form.",
    "- A truth table is a table: the inputs in order 000, 001, 010…, then the outputs. A Karnaugh map is a table with its rows and columns in the order 00, 01, 11, 10, then each group with the term it gives, then the result.",
    "- A logic circuit that the sheet shows: the gates from the inputs to the output, each with its inputs and a named output ($X_1 = A \\oplus B$), then the output expressions and what the circuit does. A circuit to draw is a ```graph block.",
    "- Matching words to definitions or naming parts in a picture: one pair per line, in the order of the sheet."
  ].join("\n");
  var NOTATION = "Write the notation as a mathematics course does, in LaTeX: \\forall, \\exists, \\in, \\notin, \\subseteq, \\cup, \\cap, \\setminus, \\neg (also for a negation written ~), \\wedge, \\vee, \\Rightarrow, \\iff, \\mathcal{C} for a script capital, \\mathbb{R} for the real numbers.";
  var MATHS2 = [
    "For mathematics (a calculation, a proof, a worked solution, lecture notes):",
    '- One step per line, in order: the formula in LaTeX, then, only if the step needs one, its justification in a few words in brackets, for example "(definition of subset)". A chain of equivalences or equalities gets one link per line when it is too long for one.',
    "- A proof starts with what is assumed and ends with what was to be shown.",
    `- ${NOTATION}`,
    "- Probability and statistics: the method the sheet names (quartiles, interpolation in a class); check that the counts add up to the total and that the last cumulative frequency is 1; each result as the exact fraction, then a decimal ($\\frac{5}{14} \\approx 0{,}357$; in an English answer $0.357$); the law and its parameters ($X \\sim \\mathcal{B}(5 ; 0{,}3)$, $\\mathcal{P}(2)$); the number of elements of a set as $\\text{Card}(A)$, never $|A|$; the symmetric difference $A \\triangle B$; arrangements $A_n^p$ and combinations $C_n^p$ as the sheet writes them."
  ].join("\n");
  var TRANSCRIBE_MATHS = "Mathematics, even handwritten, goes in LaTeX exactly as written. " + NOTATION + " A chain of steps keeps one step per line, with its justification after it in brackets.";
  var UML = [
    'A UML diagram to draw is written in PlantUML, in a ```plantuml block of its own under its heading, one block per diagram, complete, from @startuml to @enduml. The app draws it and explains how to draw it by hand: never describe the diagram again in words, and no "Réponse :" line for it. No skinparam, colour, theme, note, direction or layout instruction, no !include. Names as the sheet writes them, with their accents. Exactly this notation:',
    '- Classes: `class Livre {` then one attribute or operation per line with its visibility (`- titre : String`, `+ emprunter(d : Date) : void`, `{static}` before a static one), `}`; `abstract class`, `interface`, `enum`. Links: `Document <|-- Livre` (Livre inherits from Document), `Notifiable <|.. Livre` (implements), `Livre "1" *-- "1..*" Chapitre` (composition, the whole on the left), `o--` (aggregation), `Adherent "1" -- "0..*" Pret : effectue` (association: its name, and each multiplicity beside the class it counts; a role goes with it: `"0..1 responsable"`), `Compagnie [numero] "1" -- "0..1" Vol` (qualified association), `-->` (navigable), `..>` (dependency), `(Etudiant, Module) .. Note` (Note is the association class; when the two classes have several associations, write it as a normal class with one association to each instead). Both multiplicities on every association. Never an attribute that is only a reference to another class of the diagram: that is the association.',
    '- Cas d\'utilisation: `actor "Client" as C`, `actor "Banque" as B <<secondaire>>` for a secondary actor; the system as `rectangle "Boutique" {` with its `usecase "Passer une commande" as UC1`, `}`; then `C -- UC1`, `UC1 ..> UC2 : <<include>>` (from the base case to the one always done), `UC4 ..> UC1 : <<extend>> [condition]` (from the optional case to the base case), `Etudiant --|> Adherent` (inherits). A use case is a verb and its object; an actor is a role outside the system.',
    '- Séquence: `actor`, `participant ":Pret" as P`, `database`, from left to right in the order they act; `A -> B : emprunter(id)` (synchronous), `A ->> B : …` (asynchronous), `B --> A : …` (reply), `activate B` right after the message it receives and `deactivate B` after its reply; `alt condition`, `else condition`, `opt`, `loop`, `par`, each closed by `end`; `ref over A, B : …`; `create participant ":Ticket" as T` just before the message that creates it; `destroy T`. The method belongs to the class that receives the message.',
    "- Activité: `|Client|` for each swimlane, `start`, `:Action;`, `if (Stock disponible ?) then (oui)`, `else (non)`, `endif`, `while (Encore ?) is (oui)`, `endwhile (non)`, `repeat`, `repeat while (Erreur ?) is (oui) not (non)`, `fork`, `fork again`, `end fork`, `stop`.",
    '- États-transitions: `[*] --> Disponible`, `Disponible --> Emprunté : emprunter [garde] / action` (a condition that becomes true: `when(t >= 92)`), `Rendu --> [*]`, `state Actif {` … `}` for a composite state, `Disponible : entry / afficher()` for what a state does. Objets: `object "p1 : Pret" as p1 {`, `date = 12/03`, `}`, `p1 -- l1 : concerne`. Communication: first `title Diagramme de communication`, then `object ":Client" as c` for each object and one line per message, from the sender to the receiver: `c -> p : 1: emprunter()`, `p -> e : 1.1: getTotal()`.',
    "- Read the text of the sheet noun by noun and verb by verb so that no actor, case, class, attribute, association or multiplicity is missing and nothing is invented, and check each multiplicity in both directions. Where the text leaves a choice, take the most natural one and say it in one short sentence after the block. A question about a diagram that is given, or in words, is answered in words."
  ].join("\n");
  var BLOCKS = {
    programs,
    c: () => C,
    java: () => JAVA,
    web: () => WEB,
    linux: () => LINUX,
    architecture: () => ARCHITECTURE,
    maths: () => MATHS2,
    uml: () => UML
  };
  var GENERAL = ["programs", "c", "java", "web", "linux", "architecture", "maths", "uml"];
  function courseRules(course) {
    return [
      `The photo comes from the course "${course.fr}"${course.fr === course.en ? "" : ` (${course.en})`}, in a university degree in computer science. Answer the way this course does:`,
      ...course.rules.map((r) => `- ${r}`),
      "- If the sheet shows its own notation, method, table or layout, follow the sheet. If the photo is clearly about another subject, answer it as that subject needs."
    ].join("\n");
  }
  function buildPrompt({ mode = "auto", question = "", lang = "auto", uiLang = "en", photos = 1, course = "" } = {}) {
    const task = MODE_TASKS[mode] || MODE_TASKS.auto;
    const q = String(question || "").trim().slice(0, 600);
    const n = Math.max(1, Math.min(10, Math.floor(Number(photos) || 1)));
    const solving = mode !== "read" && mode !== "describe";
    const teach = mode === "explain";
    const chosen = solving ? courseById(course) : null;
    const answerLang = chosen && chosen.answer || lang;
    const compute = solving && (chosen ? !!chosen.compute : true);
    const system = [
      n > 1 ? `You are the voice of a camera app. The person took the ${n} attached photos and will read and hear your answer.` : "You are the voice of a camera app. The person took the attached photo and will read and hear your answer.",
      STYLE,
      ...solving ? [
        teach ? TEACH : DIRECT,
        compute ? `${CHECK}
${COMPUTE}` : CHECK,
        questions(teach),
        ...(chosen ? chosen.blocks : GENERAL).map((b) => BLOCKS[b](teach)),
        chosen ? graphRules(chosen.graphs || []) : graphRules(),
        chosen ? courseRules(chosen) : ""
      ] : [mode === "read" ? TRANSCRIBE_MATHS : ""],
      languageRule(mode, answerLang, uiLang, chosen ? chosen.terms : "")
    ].filter(Boolean).join("\n\n");
    const together = n > 1 ? `

There are ${n} photos, in the order they were taken. They belong together (for example the pages of one exercise sheet, or one page photographed in parts): treat them as one document and answer them together, in the order of the page and exercise numbers printed on the sheet when the photos are not in that order. Do not repeat what appears on more than one photo.` : "";
    const user = (q ? `${task}

The person asks: "${q.replace(/"/g, "”")}"
Answer that question about the photo.` : task) + together + (solving ? `

${ONE_BY_ONE}${teach ? "" : STRAIGHT}` : "");
    return {
      system,
      user,
      lang: mode !== "read" && (answerLang === "fr" || answerLang === "en") ? answerLang : "auto",
      compute,
      check: solving
    };
  }
  function buildCheck({ draft = "", photos = 1, course = "" } = {}) {
    const chosen = courseById(course);
    const compute = chosen ? !!chosen.compute : true;
    const system = [
      "You check the answers to exercises. You get photos of a sheet and an answer written by someone else. The answer may be right or wrong; many are entirely right. Find every real mistake, and nothing else.",
      [
        "1. Read the sheet yourself first: every number, sign, exponent, unit, word and table cell. Do not trust how the answer read it.",
        "2. Solve every question yourself, completely, before you look at the result the answer gives." + (compute ? " Do every numerical calculation with the Python tool, and every table, set, path or automaton that a program can find." : ""),
        "3. Compare, question by question: the final results, the values copied from the sheet, the steps, the questions left out. For code: follow it line by line, does it compile, does it do exactly what the sheet asks. For UML (```plantuml): elements of the text that are missing or invented, direction of include, extend and inheritance, each multiplicity on the right side. For a drawing (```graph): it is data that the app draws (`type:`, then one value, branch, arrow or constraint per line; for classes the plain counts, the app works out densities and cumulative counts): is it the drawing asked for, and is each value, branch, arrow, label, constraint, initial and final state right and there? For a text or a definition: only what is false or missing.",
        "4. Two forms of the same result are not a difference (1/2 and 0.5, another valid method, another order, another name, other numbers for the states of an automaton, a rounding at the last digit). Nor is style, layout, length or wording. Where you are not sure that the answer is wrong, do the calculation again."
      ].join("\n"),
      "Reply in this exact form, and nothing before it. If everything is right, the single line:\nCHECK: OK\nOtherwise:\nCHECK: DIFFERENT\nthen one line for each question that is wrong or missing: its number, what the answer says, what you find, and the calculation or the reason that proves it.",
      chosen ? courseRules(chosen) : ""
    ].filter(Boolean).join("\n\n");
    const user = `${photos > 1 ? `The ${photos} photos are one sheet` : "The photo is the sheet"}. The answer to check, between the lines of equals signs:

==========
${String(draft).trim()}
==========

Solve the sheet, compare, then reply with CHECK: OK or CHECK: DIFFERENT and the list.`;
    return { system, user, compute };
  }
  function readCheck(reply) {
    const text = String(reply || "");
    const found = [...text.matchAll(/^[ \t>*`#]*CHECK[ \t]*:[ \t*]*(OK|DIFFERENT)[ \t*`.]*$/gim)];
    const m = found.find((x) => /^different$/i.test(x[1])) || found[0];
    if (!m) {
      const e = /^[\s>*`#]*CHECK[ \t]*:[ \t*]*(OK|DIFFERENT)[ \t*`]*(?:[-–—:.,;(][ \t*`]*|(?=\n))([\s\S]*)$/i.exec(text);
      if (!e) return { verdict: "", remarks: "" };
      if (/^ok$/i.test(e[1])) return { verdict: /\d|\b(?:but|except|however|although|only|wait|mais|sauf|cependant|pourtant|attention)\b/i.test(e[2]) ? "" : "ok", remarks: "" };
      return e[2].trim() ? { verdict: "different", remarks: e[2].trim() } : { verdict: "", remarks: "" };
    }
    const remarks = text.slice(m.index + m[0].length).trim();
    if (/^ok$/i.test(m[1])) return { verdict: "ok", remarks: "" };
    return remarks ? { verdict: "different", remarks } : { verdict: "", remarks: "" };
  }
  function buildDecision({ draft = "", remarks = "", ...request } = {}) {
    const first = buildPrompt(request);
    return {
      ...first,
      user: `${first.user}

A first answer was written, then someone else checked it and disagrees on some points. Either of them may be wrong.

THE FIRST ANSWER:
==========
${String(draft).trim()}
==========

THE REMARKS:
==========
${String(remarks).trim()}
==========

For each remark, read that part of the sheet again and redo the question from the beginning yourself, without relying on either of them, and keep what your own work proves. Then write the complete final answer to the whole sheet, every question, in the form asked above, keeping what was already right word for word. Never mention the first answer, the remarks or this check.`
    };
  }

  // src/js/native-bridge.js
  var VOICES = /* @__PURE__ */ new Set(["answer", "mixed", "english"]);
  var termVoiceOf = (v) => v === "answer" || v === "english" ? v : void 0;
  function piece2(md, { text, slow, pause, segments, asides }) {
    const said2 = { md, text, slow, pause };
    if (segments) said2.segments = segments;
    if (asides) said2.asides = asides;
    return said2;
  }
  function speakPieces(markdown, lang, dictation = false, codeVoice = "answer", shapes = false, termVoice, course = "") {
    const voices = VOICES.has(codeVoice) ? codeVoice : "answer";
    const terms = termVoiceOf(termVoice);
    const topics = topicsOf(markdown, course);
    const chunker = new SpeechChunker({ tables: true, prose: topics.prose });
    const pieces = chunker.push(String(markdown || "")).concat(chunker.flush());
    const out = [];
    for (const { md, parts: parts2 } of answerReader()(pieces, lang, { ...topics, dictation: !!dictation, codeVoice: voices, shapes: !!shapes, termVoice: terms })) {
      for (const p of parts2) out.push(piece2(md, p));
    }
    return out;
  }
  function createStream(fixedLang, fallbackLang, dictation = false, codeVoice = "answer", shapes = false, termVoice, course = "") {
    const chunker = new SpeechChunker({ tables: true, prose: topicsOf("", course).prose });
    const voices = VOICES.has(codeVoice) ? codeVoice : "answer";
    const terms = termVoiceOf(termVoice);
    let lang = fixedLang === "fr" || fixedLang === "en" ? fixedLang : null;
    let sure = !!lang;
    let switched = false;
    let held = [];
    let seen = "";
    const read = answerReader();
    const fallback = fallbackLang === "fr" ? "fr" : "en";
    const convert2 = (pieces, final) => {
      const out = [];
      const topics = topicsOf(seen, course);
      for (const { md, parts: parts2 } of read(pieces, lang, { ...topics, dictation: !!dictation, codeVoice: voices, shapes: !!shapes, termVoice: terms }, final)) {
        for (const p of parts2) out.push(piece2(md, p));
      }
      return out;
    };
    const settle = (pieces, final) => {
      if (!lang) {
        held = held.concat(pieces);
        const clear2 = detectLangSure(seen);
        if (!clear2 && seen.length < 600 && !final) return [];
        lang = clear2 || detectLang(seen, fallback);
        sure = !!clear2;
        pieces = held;
        held = [];
      } else if (!sure && !switched) {
        const clear2 = detectLangSure(seen);
        if (clear2) {
          sure = true;
          if (clear2 !== lang) {
            lang = clear2;
            switched = true;
          }
        }
      }
      return convert2(pieces, final);
    };
    return {
      push(delta) {
        seen += String(delta || "");
        return settle(chunker.push(String(delta || "")), false);
      },
      finish() {
        return settle(chunker.flush(), true);
      },
      language() {
        return lang || detectLang(seen, fallbackLang === "fr" ? "fr" : "en");
      }
    };
  }
  globalThis.SnapSpeech = {
    version: 1,
    toSpeakable,
    latexToSpeech,
    codeToSpeech,
    detectLang,
    buildPrompt,
    buildCheck,
    readCheck,
    buildDecision,
    courses: courseList,
    speakPieces,
    createStream
  };
})();
