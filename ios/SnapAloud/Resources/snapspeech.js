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
      gets: "comes from",
      leftrightarrow: "corresponds to",
      implies: "implies",
      impliedby: "is implied by",
      iff: "if and only if",
      mapsto: "maps to",
      up: "increases",
      down: "decreases",
      in: "is in",
      notin: "is not in",
      ni: "contains",
      subset: "is a subset of",
      subseteq: "is a subset of",
      supset: "contains",
      supseteq: "contains",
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
    /** "is a subset of" → "is not a subset of", "contains (a backwards C)" → "does not contain (a backwards C, crossed out)" */
    negate(s) {
      return s.replace(/^is /, "is not ").replace(/^contains/, "does not contain").replace(/^implies/, "does not imply").replace(/^(goes|tends) to/, "does not go to").replace(/^if and only if/, "is not equivalent to").replace(/\)$/, ", crossed out)");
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
    grammar: { to: "gives", arrow: "an arrow to the right", or: "or", bar: "a vertical bar", derives: "derives", derivesStar: "derives star", derivesPlus: "derives plus", doubleArrow: "a double arrow to the right", by: "with", towards: "to", dollar: "dollar", dollarShape: "an S with a vertical bar", item: "the item", itemWith: "with", open: "open parenthesis", close: "close parenthesis", star: "star", plus: "to the plus", range: "to", length: "the length of", count: "the number of", inWord: "in", start: "start state", final: "final state", startFinal: "start and final state", dot: "dot", dotShape: "a big dot", closure: "epsilon-closure of", dashF: "dash F", of: "of", and: "and", openSquare: "open square bracket", closeSquare: "close square bracket", accept: "accept" },
    shapes: {
      w: {
        in: "is in (a rounded E sign)",
        notin: "is not in (a rounded E crossed out)",
        ni: "contains (a backwards rounded E)",
        subset: "is a subset of (a C-shaped sign)",
        subseteq: "is a subset of (a C with a line under it)",
        supset: "contains (a backwards C)",
        supseteq: "contains (a backwards C with a line under it)",
        cup: "union (a U sign)",
        cap: "intersection (an upside-down U)",
        setminus: "minus (a backslash)",
        emptyset: "the empty set (a zero with a slash)",
        forall: "for all (an upside-down A)",
        exists: "there exists (a backwards E)",
        nexists: "there is no (a backwards E crossed out)",
        existsOne: "there exists a unique (a backwards E, then an exclamation mark)",
        not: "not (a dash with a small hook down)",
        xor: "exclusive or (a plus in a circle)",
        oplus: "direct sum (a plus in a circle)",
        otimes: "tensor product (a cross in a circle)",
        implies: "implies (a double arrow to the right)",
        impliedby: "is implied by (a double arrow to the left)",
        iff: "if and only if (a double arrow both ways)",
        to: "tends to (an arrow to the right)",
        gets: "comes from (an arrow to the left)",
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
      barOne: "not {x} ({x} with a bar over it)",
      barMany: "not, the quantity {x} (with a bar over all of it)"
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
      gets: "provient de",
      leftrightarrow: "correspond à",
      implies: "implique",
      impliedby: "est impliqué par",
      iff: "si et seulement si",
      mapsto: "a pour image",
      up: "augmente",
      down: "diminue",
      in: "appartient à",
      notin: "n'appartient pas à",
      ni: "contient",
      subset: "est inclus dans",
      subseteq: "est inclus dans",
      supset: "contient",
      supseteq: "contient",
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
    /** "est inclus dans" → "n'est pas inclus dans", "contient (signe C à l'envers)" → "ne contient pas (signe C à l'envers, barré)" */
    negate(s) {
      return s.replace(/^est /, "n'est pas ").replace(/^contient/, "ne contient pas").replace(/^implique/, "n'implique pas").replace(/^tend vers/, "ne tend pas vers").replace(/^si et seulement si/, "n'est pas équivalent à").replace(/\)$/, ", barré)");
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
    grammar: { to: "donne", arrow: "une flèche vers la droite", or: "ou", bar: "une barre verticale", derives: "se dérive en", derivesStar: "se dérive étoile en", derivesPlus: "se dérive plus en", doubleArrow: "une double flèche vers la droite", by: "par", towards: "vers", dollar: "dollar", dollarShape: "un S barré", item: "l'item", itemWith: "avec", open: "parenthèse ouvrante", close: "parenthèse fermante", star: "étoile", plus: "exposant plus", range: "à", length: "la longueur de", count: "le nombre de", inWord: "dans", start: "état initial", final: "état final", startFinal: "état initial et final", dot: "point", dotShape: "un gros point", closure: "epsilon-fermeture de", dashF: "tiret F", of: "de", and: "et", openSquare: "crochet ouvrant", closeSquare: "crochet fermant", accept: "accepter" },
    shapes: {
      w: {
        in: "appartient à (signe E arrondi)",
        notin: "n'appartient pas à (signe E arrondi barré)",
        ni: "contient (signe E arrondi à l'envers)",
        subset: "est inclus dans (signe en forme de C)",
        subseteq: "est inclus dans (signe C avec un trait dessous)",
        supset: "contient (signe C à l'envers)",
        supseteq: "contient (signe C à l'envers avec un trait dessous)",
        cup: "union (signe U)",
        cap: "inter (signe U à l'envers)",
        setminus: "privé de (une barre oblique inversée)",
        emptyset: "l'ensemble vide (un zéro barré)",
        forall: "pour tout (signe A à l'envers)",
        exists: "il existe (signe E à l'envers)",
        nexists: "il n'existe pas (signe E à l'envers barré)",
        existsOne: "il existe un unique (signe E à l'envers, puis un point d'exclamation)",
        not: "non (un trait avec un petit crochet vers le bas)",
        xor: "ou exclusif (signe plus dans un cercle)",
        oplus: "somme directe (signe plus dans un cercle)",
        otimes: "produit tensoriel (signe croix dans un cercle)",
        implies: "implique (double flèche vers la droite)",
        impliedby: "est impliqué par (double flèche vers la gauche)",
        iff: "si et seulement si (double flèche dans les deux sens)",
        to: "tend vers (flèche vers la droite)",
        gets: "provient de (flèche vers la gauche)",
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
      barOne: "non {x} ({x} avec une barre au-dessus)",
      barMany: "non, entre parenthèses {x} (avec une barre au-dessus de tout)"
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
  var FR_MORE = new Set("exemple exemples langue langues texte textes mot mots cours".split(" "));
  var FR_ENDING = /(?:iques?|eux|euses?|eurs?|aires?|oires?|elles?|ettes?|ismes?|istes?|tifs?)$/;
  function looksFrench(term) {
    return String(term || "").toLowerCase().split(/[\s'’-]+/).filter(Boolean).some((w) => FR_WORDS.has(w) && !EN_WORDS.has(w) || FR_MORE.has(w) || FR_ENDING.test(w));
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
  var MATHS_INSIDE = /\\[a-zA-Z]+|[A-Za-z0-9)\]}]\s*[\^_=<>+]|^\s*[A-Za-z]\s*$|^\s+-?\d+(?:[.,]\d+)?\s+$/;
  function fixMath(markdown) {
    let s = String(markdown ?? "");
    if (s.includes("~~~")) s = s.replace(/^([ \t]*)~~~+([^\n~]*)\n([\s\S]*?\n)[ \t]*~~~+[ \t]*$/gm, "$1```$2\n$3$1```");
    if (!/[`$]/.test(s)) return s;
    const code = [];
    const keep = (m) => {
      code.push(m);
      return `${code.length - 1}`;
    };
    s = s.replace(/```([^\n`]*)\n([\s\S]*?)```/g, (m, info, body) => {
      const maths = fencedFormulas(info, body);
      return maths == null ? keep(m) : maths;
    });
    s = s.replace(/```[\s\S]*$/, keep);
    s = s.replace(/`([^`\n]+)`/g, (m, c) => {
      const tex = inlineFormula(c);
      return tex == null ? keep(m) : `$${tex}$`;
    });
    s = s.replace(/(^|[^\\$])\$(?!\$)([^$\n]+)\$(?!\$)/g, (m, pre, inner) => inner !== inner.trim() && MATHS_INSIDE.test(inner) ? `${pre}$${inner.trim()}$` : m);
    return s.replace(/\uE0F0(\d+)\uE0F1/g, (_, i) => code[Number(i)]);
  }

  // src/js/html-tags.js
  var KNOWN = "br|strong|em|b|i|u|del|s|sup|sub";
  var TAG = new RegExp(`<(/?)(${KNOWN})(\\s*/?|(?:\\s+[a-z-]+\\s*=\\s*(?:"[^"<>]*"|'[^'<>]*'|[^\\s"'<>]+))+\\s*/?)>`, "gi");
  function eachTag(text, tag, other) {
    let out = "", at = 0;
    const lower = text.toLowerCase();
    for (const m of text.matchAll(TAG)) {
      const name = m[2].toLowerCase();
      if (name !== "br" && !(m[1] ? new RegExp(`<${name}[\\s>]`).test(lower) : lower.includes(`</${name}>`))) continue;
      out += other(text.slice(at, m.index)) + tag(m[0]);
      at = m.index + m[0].length;
    }
    return out + other(text.slice(at));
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
  var COUNTED = /^\s*(?:bits?|octets?|bytes?|bauds?|[kMG]?(?:bit|bps|o|B|Hz)(?:\/s)?|[mµn]?s|m|km|stations?|h[ôo]tes?|hosts?|paquets?|packets?|trames?|frames?|segments?)(?![\p{L}\p{N}])|^\s*[%€×÷]/u;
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
    if (/^[01]+$/.test(s)) return s.length > 2 && (s[0] === "0" || !COUNTED.test(after)) ? sayBits(s) : null;
    if (/^[01]+(?: [01]+)+$/.test(s)) return s.split(" ").map(sayBits).join(dictation ? w.apart : ", ");
    if (/^[01]{4,8}(?:\.[01]{4,8}){1,3}(?:\/\d{1,2})?$/.test(s)) return sayBinaryAddress(s, w);
    if (/^[0-9A-Fa-f]{4}(?: [0-9A-Fa-f]{4})+$/.test(s)) return s.split(" ").map(spell).join(", ");
    if (HEX_PAIRS.test(s)) return s.split(" ").map(spell).join(", ");
    if (/^(?=.*\d)(?=.*[A-F])[0-9A-F]{4,}$/.test(s)) return s.match(/.{1,2}/g).map(spell).join(", ");
    if (/[A-Za-z]/.test(s) && FIELDS.test(s)) return sayFields(s, w, dictation);
    return null;
  }
  function networkBlock(body, lang, newLine) {
    const w = wordsOf(lang), said = [];
    for (const raw of body.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (/^[-─—=_\s|+]{2,}$/.test(line)) {
        said.push(w.rule);
        continue;
      }
      const parts = /[01]/.test(line) && /^(?:[01]+|⊕|XOR|[|=]|\s+)+$/i.test(line) ? line.match(/[01]+|⊕|XOR|[|=]/gi) : null;
      if (parts) said.push(parts.map((p) => /^[01]/.test(p) ? sayBits(p) : p === "|" ? w.bar : p === "=" ? w.equals : w.xor).join(", ").replace(new RegExp(`${w.xor}, `, "g"), `${w.xor} `));
      else if (HEX_PAIRS.test(line.replace(/\s+/g, " "))) said.push(line.split(/\s+/).map(spell).join(", "));
      else return null;
    }
    return said.length ? `${said.join(`, ${newLine}. `)}.` : null;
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
    let s = text.replace(/([01]+)\*\*([01])\*\*([01]*)|\*\*([01])\*\*([01]{2,})/g, (_, a, b, c, d, e) => d ? d + e : a + b + c).replace(/(^|[^\p{L}\p{N}_])~(?=0?[01]{4,}(?!\d))/gu, `$1${w.not} `).replace(/(\d{1,3}(?:\.\d{1,3}){3}) ?[-–] ?(?=\d{1,3}(?:\.\d{1,3}){3})/g, `$1 ${w.until} `).replace(/(^|[^\p{L}\p{N}_.,^])([A-Za-z]|\d+)( ?)([-−–])\3(\d+)(?![\p{L}\p{N}]|\.\d|[–-]\d)/gu, (all, pre, a, space, dash, b, at, whole) => {
      const after = whole.slice(at + all.length), before = whole.slice(0, at + pre.length);
      if (dash !== "–" && !space) return all;
      if (dash === "−" || /^\s*=/.test(after)) return `${pre}${a} ${w.minus} ${b}`;
      if (new RegExp("^\\s*(?:points?|pts|marks?)(?!\\p{L})", "iu").test(after) || /(?:exercices?|exo|questions?|parties?|exercises?|parts?|chapitres?|chapters?|td|tp|q)\s*(?:n°\s*)?$/iu.test(before)) return all;
      if (/[A-Za-z]/.test(a)) return `${pre}${a} ${w.minus} ${b}`;
      return Number(a) < Number(b) ? `${pre}${a} ${w.until} ${b}` : dash === "-" ? `${pre}${a} ${w.minus} ${b}` : all;
    }).replace(/([01]{3,})\*\*(?=[01]{3,})/g, "$1**, ").replace(/ ?⊕ ?/g, ` ${xor} `).replace(BINARY_ADDRESS, (_, pre, a) => pre + keep(sayBinaryAddress(a, w))).replace(ADDRESS, (_, pre, a) => pre + keep(say(a))).replace(PAIRS_IN_PROSE, (_, pre, bytes) => pre + keep(bytes.split(" ").map(spell).join(", ")));
    s = s.split("\n").map((line) => {
      let sure = false;
      const isNumber = (all, pre, d, at) => !/^[01]+$/.test(d) || /[.,]/.test(pre) && /\d$/.test(line.slice(0, at)) || d[0] !== "0" && (COUNTED.test(line.slice(at + all.length)) || /[×÷]\s*$/.test(line.slice(0, at + pre.length)));
      line.replace(THOUSANDS_OR_BITS, (all, pre, d, at) => {
        if (SURE_BITS.test(d) && !isNumber(all, pre, d, at)) sure = true;
        return "";
      });
      const last = line.match(/(?:^|[\s(,;])\.\d{1,3}(?![\d.])/g) || [];
      return line.replace(THOUSANDS_OR_BITS, (all, pre, d, at) => !isNumber(all, pre, d, at) && (sure || SURE_BITS.test(d)) ? pre + keep(sayBits(d)) : all).replace(/(^|[\s(,;])\.(\d{1,3})(?![\d.])/g, (all, pre, d) => last.length > 1 ? `${pre}${w.point} ${d}` : all).replace(/(^|[^\p{L}\p{N}_$\\])(N\([SR]\)|V\([SRA]\)|(?:I|RR|RNR|REJ|SREJ)\(\d(?:\s*,\s*\d)?\))/gu, (_, pre, f) => pre + keep(sayFields(f, w, dictation))).replace(/(^|[^\p{L}\p{N}_-])([A-Z]\d?(?:[–-][A-Z]\d?){2,})(?![\p{L}\p{N}_-])/gu, (_, pre, path) => pre + keep(path.split(/[–-]/).join(dictation ? ` ${w.dash} ` : ", "))).replace(new RegExp(" ?→ *(?=\\d+ \\p{Ll})", "gu"), dictation ? ` ${w.arrow} ` : ", ").replace(/ ?→ ?/g, ` ${dictation ? w.arrow : w.to} `);
    }).join("\n");
    return s;
  }
  function networkTex(tex, lang, { xor, say, dictation = false }) {
    const w = wordsOf(lang);
    return tex.replace(/(^|[^\d.,])(\d{1,3}(?:\.\d{1,3}){3}(?:\s*\/\s*\d{1,2})?)(?![\d.])/g, (_, pre, a) => `${pre} \\text{ ${say(a.replace(/\s/g, ""))} } `).replace(/(^|[=,(;]\s*|\\(?:to|rightarrow)\s*)\/\s*(\d{1,2})(?![\d.])/g, (_, pre, n) => `${pre} \\text{ ${w.slash} ${n} } `).replace(/\\(?:text|mathtt|texttt|mathrm)\s*\{\s*([01]{3,}(?: [01]+)*)\s*\}/g, (_, d) => ` \\text{ ${d.split(" ").map(sayBits).join(", ")} } `).replace(/\\oplus(?![A-Za-z])|⊕/g, () => ` \\text{ ${xor} } `).replace(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])|→/g, (arrow, at, whole) => {
      const before = whole.slice(0, at), after = whole.slice(at + arrow.length);
      return /_\s*\{[^{}]*$/.test(before) || /^\s*[+-]?\s*\\infty/.test(after) || /[A-Za-z)}]\s*$/.test(before) && /^\s*0(?![\d.,])/.test(after) || /(?:^|[^A-Za-z\\}])[a-z]\s*(?::|\\colon(?![A-Za-z]))[^:,]*$/.test(before) ? arrow : ` \\text{ ${dictation ? w.arrow : w.to} } `;
    });
  }
  function hasBits(tex) {
    if (!/\\(?:times|cdot|div|d?frac|approx|l?ceil|lfloor|%)|[/×÷]/.test(tex)) return true;
    return !/[2-9]/.test(tex.replace(/\d+\s*[\^_]\s*(?:\{[^{}]*\}|\w)/g, " ").replace(/[\^_]\s*(?:\{[^{}]*\}|\d)/g, " "));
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
    const next = after[1];
    if (!next) return false;
    if (new RegExp("^\\p{Lu}h?\\.$", "u").test(next) || new RegExp("^(?:\\p{Lu}h?\\.-)", "u").test(text.slice(i + 1).trimStart().slice(0, 4))) return true;
    const word = next.replace(/\.$/, "").toLowerCase();
    return word.length > 1 && (prose || before.trim() || !/(?:ons|ez)$/.test(word)) && !STARTERS.has(word) && !/^(?:[cdjlmnst]|qu)['’]/.test(word);
  }
  function isListMarker(text, i) {
    let j = i;
    while (j > 0 && /\d/.test(text[j - 1])) j--;
    if (j === i) return false;
    const lineStart = text.lastIndexOf("\n", j - 1) + 1;
    return /^\s*$/.test(text.slice(lineStart, j));
  }
  function findCut(text, final = false, { minLen = 24, maxLen = 320, prose = false } = {}) {
    const n = text.length;
    let mode = null;
    let lastSoft = -1, lastSpace = -1;
    const row = /^\s*\|/.test(text);
    for (let i = 0; i < n; i++) {
      const c = text[i];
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
          const nx = text[i + 1];
          if (nx !== void 0 && !/\s/.test(nx)) mode = "$";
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
        const raw = this.buffer.slice(0, cut), piece2 = raw.trim();
        if (this.tables && /^[ \t]*\n\s*\|/.test(this.buffer)) out.push("");
        else if (this.options.prose && piece2) {
          const gap = this.breaks + breaksIn(raw.slice(0, raw.length - raw.trimStart().length));
          if (gap) out.push(gap > 1 ? "" : "\n");
        }
        this.breaks = piece2 ? breaksIn(raw.slice(raw.trimEnd().length)) : this.breaks + breaksIn(raw);
        this.buffer = this.buffer.slice(cut);
        if (piece2) out.push(piece2);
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
        "¡": "point d'exclamation inversé"
      },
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
        "¡": "inverted exclamation mark"
      },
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
      sheet: /^(?:excel|xlsx?|calc)$/.test(lang) || !lang && /^\s*=\s*[-+(]*[A-Z$\d"]/.test(firstLine),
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
  var spellCase = (w, L, mark) => w.split("").map((ch) => mark && /[A-Z]/.test(ch) ? `${L.capital} ${ch}` : ch.toUpperCase()).join(" ");
  function rawParts(word) {
    return word.split(/_+/).filter(Boolean).flatMap((p) => p.replace(/([a-z\u00E0-\u00FF])([A-Z\u00C0-\u00DE])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/([A-Za-z])(\d)/g, "$1 $2").replace(/(\d)([A-Za-z])/g, "$1 $2").split(" ").filter(Boolean));
  }
  var pronIsWord = (said) => /(?:^|\s)[a-z]{2,}(?:\s|$)/.test(said);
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
  var nameWords = (word, L, typed = false) => identifier(word, typed).replace(/\u0001/g, L.under).replace(/\u0002/g, L.dunder);
  var list = (items, L) => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${L.and} ${items[items.length - 1]}`;
  var BARE_ACCENT = /(?:^|[^aeiouyq])e(?:[bcdfgjklmnpqrstvz]|[bcdfgptv][lr]|[cpt]h|qu)[aeiouy]|(?:i[etr]|ti|ri|li|ni|ai)te$|(?:oe|ee|iere)$/;
  var NO_BARE_ACCENT = /^(?:premier|recette|mesure|petite?|demand|semaine|menu|second|jeton|devis|devoir|devenir|devant|retour|retard|retir|recherch|recharg|remise|remarqu|relation|relev|relat|regard|revenu|revenir|revoir|repos|redimension|mercredi|venir|tenir|cela|celui|cheval|chemin|chemise|besoin|genou|leçon|lecon|melon|niveau|autre|suite|limite|visite|site|traite|droite|ecrite|cette|vite|unite$|w?here|there|tee$|t?h?ree$|free|see$|employee)/;
  var ACCENT = /[À-ÖØ-öø-ÿŒœ]/;
  var accentsIn = (text, L, ctx) => ctx.dictation && ctx.block && !ctx.told && !(ctx.accents && (ctx.page || ctx.text)) && ACCENT.test(text) ? /\s/.test(text.trim()) ? L.accentedAll : L.accented : "";
  function accentNote(word, L, ctx) {
    if (!ctx.dictation) return "";
    if (ctx.block && !(ctx.accents && (ctx.page || ctx.text))) return ACCENT.test(word) && !ctx.told ? L.accented : "";
    if (!ctx.noted || L !== WORDS2.fr || ACCENT.test(word)) return "";
    let note = "";
    if (langOfName(word, ctx) === "en") return note;
    for (const part of rawParts(word)) {
      const low = part.toLowerCase().replace(/s$/, "");
      if (!(NO_ACCENT.test(low) || !ctx.prose && !ctx.text && !ctx.phrase && !new RegExp("^\\p{Lu}{2,}$", "u").test(part) && BARE_ACCENT.test(low) && !NO_BARE_ACCENT.test(low)) || ctx.noted.has(low)) continue;
      ctx.noted.add(low);
      note = L.noAccent;
    }
    return note;
  }
  function nameTokens(word, L, ctx) {
    const spelled2 = ctx.dictation && TYPED_SPELL.has(word.toLowerCase());
    const lang = spelled2 ? null : ctx.prose && !isCodeLike(word) ? ctx.prose : langOfName(word, ctx);
    let name = nameWords(word, L, !!ctx.dictation), letters = "";
    if (ctx.dictation && rawParts(word).some(isOdd)) {
      if (rawParts(word).length > 1) name = word.split(/(_+)/).filter(Boolean).map((p) => p[0] === "_" ? nameWords(p, L) : rawParts(p).map((x) => isOdd(x) ? spell2(x) : wordPart(x, true)).join(" ")).join(" ");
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
    if (allCaps) tokens.push({ s: L.allCaps, lang: null });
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
      if (letters2 === 1 && new RegExp("^\\p{Lu}", "u").test(word)) tokens.push({ s: L.capital, lang: null });
      else if (caps.length) hint = (letters2 === 1 ? L.capsOne : L.capsMany).replace("{x}", list(caps, L));
    }
    const pieces = name.split(" ").filter((p) => new RegExp("\\p{L}", "u").test(p));
    const oneWord = !word.includes("_") && pieces.length > 1 && pieces.some((p) => p.length > 1);
    let after = [letters, oneWord ? L.oneWord : "", hint, accentNote(word, L, ctx)].filter(Boolean).join(", ");
    if (after && ctx.names && !ctx.names.twins.has(word.toLowerCase())) {
      if (ctx.names.said.has(word)) after = "";
      else ctx.names.said.add(word);
    }
    if (L.finalS && lang !== "en" && ctx.names && /[^s]s$/i.test(word) && word.length > 2) {
      const key = `s ${word}`;
      if (ctx.names.plurals.has(word.toLowerCase()) || ctx.loneString === word && word.length > 4 && nameKind(word) !== "en" && !ctx.names.said.has(key)) {
        ctx.names.said.add(key);
        after = [after, L.finalS].filter(Boolean).join(", ");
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
  function hexAddress(text, L) {
    const [address, prefix] = text.split("/");
    const said = address.split(/(::|:|-)/).filter(Boolean).map((p) => p === "::" ? L.ops["::"] : p === ":" ? L.sym[":"] : p === "-" ? L.dash : spell2(p)).join(" ");
    return prefix ? `${said} ${L.sym["/"]} ${prefix}` : said;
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
  function fraction(digits, L, typed) {
    const run = /0{4,}/.exec(digits);
    if (run) {
      const after = digits.slice(run.index + run[0].length);
      return [digits.slice(0, run.index), L.zeros.replace("{n}", String(run[0].length)), after && fraction(after, L, typed)].filter(Boolean).join(`, ${L.then} `);
    }
    return typed && digits.length > 6 ? digits.match(/.{1,3}/g).map(spell2).join(", ") : digits;
  }
  function number(text, L, typed = false) {
    if (/^0[xbo][0-9a-f]+$/i.test(text)) return `0 ${spell2(text.slice(1))}`;
    if (typed && /^(?:0\d{3,}|\d{10,})$/.test(text)) return text.match(/.{1,3}/g).map(spell2).join(", ");
    const parts = text.split(".");
    if (parts.length === 2) return `${parts[0]} ${L.point} ${fraction(parts[1], L, typed)}`;
    return parts.join(` ${L.point} `);
  }
  function url(text, L, ctx, out) {
    if (ctx.dictation) {
      const [, scheme, rest2] = /^([^:]*):\/\/(.*)$/.exec(text);
      out.push({ s: `${scheme.length > 5 ? scheme : spell2(scheme)} ${L.sym[":"]} ${L.sym["/"]} ${L.sym["/"]}`, lang: null });
      return speakLine(rest2, L, { ...ctx, shell: true, inUrl: true }, out);
    }
    const rest = text.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, "");
    return speakLine(rest, L, { ...ctx, shell: true, inUrl: true }, out);
  }
  var isWordChar = (c) => !!c && /[\p{L}\p{N}_]/u.test(c);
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
  function proseNatural(text, L, ctx) {
    const plain = { ...ctx, voice: null, prose: null };
    return String(text).replace(/&(#?\w+);/g, (_, e) => ` ${L.entities[e.toLowerCase()] || ""} `).replace(/<(\/?)([a-z][a-z0-9]*)\s*\/?>/gi, (_, end, name) => ` ${end ? L.endTag : L.tag} ${nameWords(name, L)} `).replace(CODE_IN_PROSE, (_, pre, code) => `${pre}${render(speakLine(code, L, { ...plain, program: false, markup: false }, []), plain)}`).replace(/\s+/g, " ").trim();
  }
  var openAt = (left, mark, close) => {
    const at = left.lastIndexOf(mark);
    return at >= 0 && left.indexOf(close, at) < 0;
  };
  var saidWhole = (w, ctx) => /^[aày]$/.test(w) && (ctx.text || ctx.prose) || ctx.str && w === "du" ? true : w.length > 1 && !isSpelled(w) && !has(TYPED_PRON, w.toLowerCase()) && !(has(PRON, w.toLowerCase()) && !pronIsWord(PRON[w.toLowerCase()]));
  function spaceCounts(left, rest, ctx) {
    const a = new RegExp("(?:^|[^\\p{L}\\p{N}_])(\\p{L}+)$", "u").exec(left.slice(-60)), b = new RegExp("^(\\p{L}+)(?![\\p{N}_])", "u").exec(rest.slice(0, 60));
    return !(a && b && saidWhole(a[1], ctx) && saidWhole(b[1], ctx));
  }
  function saySpaces(line, i, k, L, ctx) {
    const run = line.slice(i, k), a = line[i - 1] || "", b = line[k] || "", rest = line.slice(k, k + 200), left = line.slice(Math.max(0, i - 400), i);
    const tabs = run.split("	").length - 1;
    const counted = tabs === 1 && run.length === 1 ? L.tabGap : tabs === run.length ? L.tabs.replace("{n}", String(tabs)) : run.length === 1 ? L.gap : [tabs ? L[tabs === 1 ? "tabs1" : "tabs"].replace("{n}", String(tabs)) : "", L[run.length - tabs === 1 ? "spaces1" : "spaces"].replace("{n}", String(run.length - tabs))].filter(Boolean).join(` ${L.and} `);
    if (ctx.str) return openAt(left, "${", "}") ? null : run.length > 1 || tabs || ctx.classes || spaceCounts(left, rest, ctx) ? counted : null;
    if (!a || !b) return null;
    if (ctx.page) return /[:;!?»]/.test(b) || a === "«" || [a, b].some((c) => has(L.sym, c) && !/[,.;:!?'’"«»]/.test(c)) ? L.gap : null;
    if (ctx.prose) return null;
    if (ctx.markup) return !ctx.state.inTag && (a === ">" || b === "<") ? L.gap : null;
    if (ctx.shell) return shellSpace(left, a, b, rest, L, ctx);
    if (ctx.css) {
      const brace = line.indexOf("{");
      const selector = ctx.selector || !/^\s*@/.test(line) && (brace >= 0 ? i < brace : /,\s*$/.test(line) && !line.includes(":"));
      return selector && !/[>+~,{(]/.test(a + b) ? L.gap : null;
    }
    if (ctx.text) {
      if (run.length > 1 || tabs) return counted;
      if (ctx.steps && !(isWordChar(a) && isWordChar(b))) return null;
      return spaceCounts(left, rest, ctx) ? L.gap : null;
    }
    if ((ctx.program || ctx.dictation && (/[-+]{2}$/.test(left) || /^[-+]{2}/.test(rest))) && a === b && /[-+&]/.test(a)) return L.gap;
    if (ctx.vb && /^_\s*$/.test(rest)) return L.gap;
    return null;
  }
  function shellSpace(left, a, b, rest, L, ctx) {
    if (ctx.ini || openAt(left, "((", "))")) return null;
    const token = /\S*$/.exec(left)[0];
    if (/[\w,]=$/.test(token)) return `${L.nothing}, ${L.gap},`;
    return spaceCounts(left, rest, ctx) ? L.gap : null;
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
    if (ctx.program || isWordChar(before) || before === ")") return null;
    if (/(?:^|[^\p{L}\p{N}])(?:[a-z]-[a-z]|[A-Z]-[A-Z]|\d-\d)(?![\p{L}\p{N}])/u.test(body)) return m[0];
    if (/\\[tnrswd]/.test(body)) return m[0];
    for (const ch of body) if (/[a-z]/.test(ch) && body.includes(ch.toUpperCase()) && body.length <= 4) return m[0];
    if (/^\^./.test(body) && !/\s/.test(body)) return m[0];
    return /^[+*?{]/.test(line.slice(i + m[0].length)) && !/[\s,]|^\w+$/.test(body) ? m[0] : null;
  }
  function charName(ch, L, mixed) {
    if (new RegExp("\\p{L}", "u").test(ch)) {
      const low = ch.toLowerCase(), split = low.normalize("NFD");
      const said = has(L.ligatures, low) ? L.ligatures[low] : [split[0].toUpperCase(), ...split.slice(1).split("").map((x) => L.accents[x] || "")].filter(Boolean).join(" ");
      return ch !== low ? `${L.capital} ${said}` : mixed ? `${L.small} ${said}` : said;
    }
    return ch === " " ? L.gap : ch === "	" ? L.tabGap : L.sym[ch] || L.open[ch] || L.close[ch] || ch;
  }
  function sayClass(text, L) {
    const body = text.slice(1, -1), mixed = new RegExp("\\p{Ll}", "u").test(body.replace(/\\./g, "")) && new RegExp("\\p{Lu}", "u").test(body.replace(/\\./g, ""));
    const items = (body.match(/\\.|[\s\S]/gu) || []).map((x) => x.length > 1 && x[0] === "\\" ? `${L.sym["\\"]} ${charName(x.slice(1), L, false)}` : charName(x, L, mixed));
    let said = "";
    for (let k = 0; k < items.length; k++) {
      if (items[k + 1] === L.dash && k + 2 < items.length) {
        said += `${said && !said.endsWith(",") ? "," : ""} ${items[k]} ${L.dash} ${items[k + 2]}${k + 3 < items.length ? "," : ""}`;
        k += 2;
      } else said += ` ${items[k]}`;
    }
    return `${L.open["["]}${said} ${L.close["]"]}`;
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
  function speakLine(line, L, ctx, out = []) {
    const n = line.length;
    const st = ctx.state || (ctx.state = {});
    let i = 0;
    let spaced = true;
    let prev = "";
    let prevWord = "";
    const cut = () => {
      if (ctx.dictation && out.length) out[out.length - 1].cut = true;
    };
    const say = (s, kind = "op", lang = null) => {
      if (s) out.push({ s, lang });
      prev = kind;
      spaced = false;
    };
    const typed = !!ctx.dictation && (!ctx.prose || !!ctx.str || !!ctx.page) && !ctx.inUrl;
    const first = out.length;
    const gaps = [];
    const exLine = !!ctx.vim || /^\s*:/.test(line) && !ctx.markup && !/[{};]/.test(line);
    let capsAt = -1;
    let capsOpen = false;
    const sayName = (w) => {
      if (ctx.dictation) {
        const letters = new RegExp("^(?:\\p{L}|\\d+)(?: (?:\\p{L}|\\d+))*$", "u").test(nameWords(w, L, true));
        if (/^[a-z][a-z\d]*$/.test(w) && (capsAt === out.length && w.length === 1 || capsOpen && letters)) out.push({ s: w.replace(/\d/g, "").length === 1 ? L.small : L.allSmall, lang: null });
        capsOpen = letters && !ctx.sql && !ctx.sheet && /^[A-Z][A-Z\d]+$/.test(w);
      }
      for (const t of nameTokens(w, L, ctx)) out.push(t);
      prev = "word";
      spaced = false;
      prevWord = w.toLowerCase();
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
      } else say(proseNatural(text, WORDS2[lang], ctx), "word", lang);
    };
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
          say(L.marks[st.block]);
        }
        i += end + st.block.length;
        st.block = null;
        spaced = true;
        continue;
      }
      if (st.embedded && !new RegExp(`^<\\/${st.embedded}\\b`, "i").test(rest)) {
        const close = rest.search(new RegExp(`<\\/${st.embedded}\\b`, "i"));
        const code = close < 0 ? rest : rest.slice(0, close);
        if (code.trim()) {
          const inner = st.inner || (st.inner = { ...context(st.embedded === "script" ? "javascript" : "css", ""), state: {} });
          speakLine(code, L, { ...ctx, ...inner, prose: null, state: inner.state }, out);
        }
        i += code.length;
        spaced = true;
        if (close < 0) break;
        continue;
      }
      if (ctx.lex && i === 0 && !ctx.str && !ctx.prose && !st.inC) {
        if (/^%%\s*$/.test(line)) st.rules = (st.rules || 0) + 1;
        if (/^%\{/.test(line)) st.inC = true;
        const def = !st.rules && ctx.sections ? /^[A-Za-z_]\w*(?=[ \t]+\S)/.exec(line) : null;
        const end = def ? def[0].length : /^[^\s%]/.test(line) && (ctx.sections ? st.rules === 1 : /^\S.*\s\{/.test(line)) ? patternEnd(line, 0) : 0;
        if (end) {
          const regex = (t) => speakLine(t, L, { ...ctx, lex: false, regex: true, program: false, slash: false, state: {} }, out);
          if (def) sayName(def[0]);
          else regex(line.slice(0, end));
          i = end;
          while (i < n && /\s/.test(line[i])) i++;
          if (i < n && ctx.dictation) say(L.gap);
          else if (i < n) say(",");
          if (def) {
            regex(line.slice(i).trim());
            i = n;
          }
          spaced = true;
          continue;
        }
      }
      if (ctx.lex && i === 0 && /^%\}/.test(line)) st.inC = false;
      if (/\s/.test(c)) {
        let k = i + 1;
        while (k < n && /\s/.test(line[k])) k++;
        if (typed && (i > 0 || ctx.str)) {
          const said = saySpaces(line, i, k, L, ctx);
          if (said) out.push({ s: said, lang: null });
          else if (out.length > first && !(ctx.str && line[i - 2] === "%" && new RegExp("^[cdjlmnst]['’]\\p{L}{2}", "iu").test(line.slice(k, k + 4)))) gaps.push(out.length);
        }
        cut();
        spaced = true;
        i = k;
        continue;
      }
      if (ctx.markup && !st.inTag && c !== "<") {
        const end = rest.indexOf("<");
        const text = (end < 0 ? rest : rest.slice(0, end)).trim();
        if (text) {
          say(",", "op");
          proseOf(text);
          if (ctx.dictation && end >= 0 && /\s$/.test(rest.slice(0, end))) say(L.gap);
          say(",", "op");
          prev = "word";
        }
        i += end < 0 ? rest.length : end;
        continue;
      }
      let m = null;
      if (c === "[" && (m = classAt(line, i, ctx))) {
        say(sayClass(m, L), "close");
        if (!/^[+*?{]/.test(line.slice(i + m.length, i + m.length + 1))) cut();
        i += m.length;
        continue;
      }
      if (c === "/" && (ctx.script || ctx.lone) && !ctx.str && !ctx.regex && prev !== "num" && prev !== "close" && (prev !== "word" || prevWord === "return") && (m = REGEX_LITERAL.exec(rest)) && (ctx.script || m[0].length === rest.length && /[[\\^$+*?(|]/.test(m[1]))) {
        say(L.sym["/"]);
        speakLine(m[1], L, { ...ctx, regex: true, program: false, slash: false, script: false, state: {} }, out);
        say(L.sym["/"], "word");
        if (m[2]) say(spell2(m[2]), "word");
        i += m[0].length;
        continue;
      }
      if (c === "\\" && i + 1 < n) {
        const e = line[i + 1];
        if (/["'`]/.test(e)) {
          say(`${L.sym["\\"]} ${L.sym[e]}`);
          i += 2;
          continue;
        }
        if ((ctx.str || ctx.regex) && /[A-Za-z]/.test(e) && !/^[A-Za-z]:\\/.test(line) && (ctx.escapes || ctx.regex || !/[a-z]/.test(line[i + 2] || ""))) {
          say(`${L.sym["\\"]} ${charName(e, L, false)}`);
          i += 2;
          continue;
        }
      }
      if (ctx.vb && c === "'" || ctx.asm && rest.startsWith(ctx.asm) && (spaced || i === 0) || ctx.hash && c === "#" && spaced && line[i + 1] !== "!" && !ctx.inUrl || ctx.slash && rest.startsWith("//") && (spaced || i === 0) || ctx.dash && rest.startsWith("--") && spaced) {
        const mark = (/^(?:\/\/|--|#|;|@|')/.exec(rest) || [""])[0];
        const text = rest.replace(/^(?:#+|\/\/+|--+|;+|@+|')\s*/, "").trim();
        if (ctx.dictation) {
          say(`${L.marks[mark] || ""},`);
          const note = accentsIn(text, L, { ...ctx, text: false });
          if (text) speakLine(text, L, { ...proseCtx(ctx, proseLang(text, ctx.base)), told: !!note || ctx.told }, out);
          if (note) say(`, ${note}`);
        } else if (text) {
          const lang = proseLang(text, ctx.base);
          say(`${L.comment}:`);
          say(proseNatural(text, WORDS2[lang], ctx), "word", lang);
        }
        break;
      }
      if (!ctx.str && !ctx.regex && (rest.startsWith("/*") && !ctx.shell && (ctx.program || ctx.css || spaced) || rest.startsWith("<!--"))) {
        const html = rest.startsWith("<!--");
        const end = html ? rest.indexOf("-->", 4) : rest.indexOf("*/", 2);
        const body = rest.slice(html ? 4 : 2, end < 0 ? void 0 : end).replace(/^\s*\*+\s?/gm, "").trim();
        if (ctx.dictation) say(`${L.marks[html ? "<!--" : "/*"]},`);
        else if (body) say(`${L.comment}:`);
        if (body) proseOf(body);
        if (ctx.dictation && end >= 0) say(`, ${L.marks[html ? "-->" : "*/"]}`);
        if (end < 0) {
          st.block = html ? "-->" : "*/";
          break;
        }
        i += end + (html ? 3 : 2);
        spaced = true;
        continue;
      }
      if (i === 0 && rest.startsWith("#!")) {
        say(ctx.dictation ? L.marks["#!"] : L.shebang);
        i += 2;
        spaced = true;
        continue;
      }
      if (rest.startsWith('"""') || rest.startsWith("'''")) {
        const fence = rest.slice(0, 3);
        const end = rest.indexOf(fence, 3);
        const body = rest.slice(3, end < 0 ? void 0 : end).trim();
        if (end < 0) st.doc = fence;
        if (ctx.dictation) say([L.triple, body, accentsIn(body, L, ctx), end < 0 ? "" : L.triple].filter(Boolean).join(", "), "word", body ? proseLang(body, ctx.base) : null);
        else say(body ? `${L.doc}: ${body}` : L.doc, "word", body ? proseLang(body, ctx.base) : null);
        i = end < 0 ? n : i + end + 3;
        continue;
      }
      if (m = /^[a-z][a-z0-9+.-]*:\/\/[^\s'"<>()`]+/i.exec(rest)) {
        url(m[0], L, ctx, out);
        prev = "word";
        spaced = false;
        i += m[0].length;
        continue;
      }
      if (!ctx.dictation && (m = /^\$\{(\w+)\}/.exec(rest))) {
        say(L.sym.$);
        sayName(m[1]);
        i += m[0].length;
        continue;
      }
      if (c === "'" && isWordChar(line[i - 1]) && (isWordChar(line[i + 1]) || ctx.prose)) {
        say(L.sym["'"]);
        i++;
        continue;
      }
      if (c === '"' || c === "'" || c === "`") {
        let j = i + 1;
        while (j < n && line[j] !== c) j += line[j] === "\\" ? 2 : 1;
        if (ctx.str && j >= n) {
          say(L.sym[c]);
          i++;
          continue;
        }
        if (c === "'" && isWordChar(line[i - 1]) && j >= n) {
          say(L.sym["'"]);
          i++;
          continue;
        }
        stringLiteral(line.slice(i + 1, Math.min(j, n)), c, L, ctx.markup && /\bclass\s*=\s*$/i.test(line.slice(Math.max(0, i - 20), i)) ? { ...ctx, classes: true } : ctx, out);
        cut();
        prev = "word";
        spaced = false;
        i = Math.min(j + 1, n);
        continue;
      }
      if (m = /^<!(doctype)\s+([\w-]+)\s*>/i.exec(rest)) {
        if (ctx.dictation) {
          say(`${L.lt} ${L.sym["!"]}`);
          sayName(m[1]);
          if (/^[A-Z]+$/.test(m[1]) && /^[a-z]+$/.test(m[2])) say(L.allSmall);
          sayName(m[2]);
          say(L.gt);
        } else {
          say("doctype", "word", "en");
          sayName(m[2]);
        }
        i += m[0].length;
        continue;
      }
      if (c === "<" && (m = /^<([\w./+-]+\.h(?:pp)?)>/.exec(rest))) {
        say(L.chevronOpen);
        speakLine(m[1], L, { ...ctx, program: false }, out);
        say(L.chevronClose, "word");
        i += m[0].length;
        continue;
      }
      if (c === "<" && (m = /^<(\/?)([A-Za-z][\w:-]*)/.exec(rest)) && (ctx.markup || !ctx.program && /^<\/?[a-z][a-z0-9-]*(\s[^<>]*)?\/?>/.test(rest))) {
        const closing = !!m[1];
        if (ctx.dictation) say(closing ? `${L.lt} ${L.sym["/"]}` : L.lt);
        else say(closing ? L.endTag : L.tag);
        sayName(m[2]);
        i += m[0].length;
        if (!closing && /^\s+[^\s/>]/.test(line.slice(i))) say(",");
        if (closing) {
          const close = line.indexOf(">", i);
          if (ctx.dictation) say(`${L.gt},`);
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
        say(ctx.dictation ? `${L.sym["/"]} ${L.gt},` : `${L.tagSelf},`);
        st.inTag = false;
        i += 2;
        spaced = true;
        continue;
      }
      if (st.inTag && c === ">") {
        if (ctx.dictation) {
          say(`${L.gt},`);
          cut();
        }
        st.inTag = false;
        if (ctx.markup && (st.opening === "script" || st.opening === "style")) st.embedded = st.opening;
        i++;
        spaced = true;
        continue;
      }
      if (c === "&" && !ctx.dictation && (m = /^&(#?\w+);/.exec(rest)) && L.entities[m[1].toLowerCase()]) {
        say(L.entities[m[1].toLowerCase()], "word");
        i += m[0].length;
        continue;
      }
      if (c === "#" && (m = /^#([0-9a-f]{3,8})(?![\w-])/i.exec(rest)) && [3, 4, 6, 8].includes(m[1].length)) {
        say(`${L.sym["#"]} ${spell2(m[1])}`, "word");
        i += m[0].length;
        continue;
      }
      if (/[0-9A-Fa-f:]/.test(c) && !isWordChar(line[i - 1]) && !/[[\]:.]/.test(line[i - 1] || "") && (m = HEX_ADDRESS.exec(rest)) && /\d|^[A-F:-]+$/i.test(m[0]) && !(m[0].startsWith("::") && line[i - 1])) {
        say(`${/\d\s$/.test(line.slice(0, i)) ? ", " : ""}${hexAddress(m[0], L)}`, "word");
        i += m[0].length;
        continue;
      }
      if (ctx.letters && !isWordChar(line[i - 1]) && !/\d[.,]$/.test(line.slice(0, i)) && (m = LANGUAGE_WORD.exec(rest) || ctx.dictation && line.length < 80 && REGULAR.test(line) && /[*|()+]/.test(line) && /^[01]+/.exec(rest))) {
        say(spell2(m[0]), "word");
        i += m[0].length;
        continue;
      }
      if (ctx.letters && !ctx.dictation && c === "|" && REGULAR.test(line)) {
        say(L.or);
        i++;
        continue;
      }
      if (c === "%" && !/\d/.test(line[i - 1] || "") && (m = /^%([-+#0]*)(\d*)(?:(\.)(\d*|\*))?((?:hh?|ll?|[Lzjt])?[A-Za-z])/.exec(rest)) && (m[1] || m[2] || m[3] && (m[4] || !/[A-Za-z]/.test(rest[m[0].length] || "")))) {
        say([L.sym["%"], ...m[1].split("").map((f) => L.sym[f] || f), m[2], m[3] ? L.point : "", m[4] === "*" ? L.star : m[4], spellCase(m[5], L, true)].filter(Boolean).join(" "), "word");
        i += m[0].length;
        continue;
      }
      if ((m = /^(?:0x[0-9a-f]+|0b[01]+|0o[0-7]+|\d+(?:\.\d+)*)/i.exec(rest)) && !isWordChar(line[i - 1])) {
        const modes = ctx.shell && /^[0-7]{3,4}$/.test(m[0]) && (prevWord === "chmod" || prevWord === "umask");
        if (!ctx.dictation && prev === "num" && spaced && /\.\d+\./.test(m[0])) say(",");
        say(modes ? m[0].split("").join(" ") : number(m[0], L, !!ctx.dictation), "num", ctx.prose || null);
        i += m[0].length;
        const unit = !exLine && !ctx.dictation && /^[a-z%]+(?![\w-])/i.exec(line.slice(i));
        const key = unit && unit[0].toLowerCase();
        const word = key && has(L.units, key) && (L.singular(parseFloat(m[0])) && has(L.units1, key) ? L.units1[key] : L.units[key]);
        if (word) {
          say(word, "word");
          i += unit[0].length;
        }
        continue;
      }
      if (spaced && (m = /^[-dlcbps]?[-r][-w][-xsStT][-r][-w][-xsStT][-r][-w][-xtT](?![\w-])/.exec(rest)) && /[rwx]/.test(m[0])) {
        say(m[0].split("").map((ch) => ch === "-" ? L.dash : /[ST]/.test(ch) ? `${L.capital} ${ch}` : ch.toUpperCase()).join(" "), "word");
        i += m[0].length;
        continue;
      }
      if (c === "%" && (m = /^%([A-Za-z])(?![A-Za-z])/.exec(rest)) && /[A-Z]/.test(m[1])) {
        say(`${L.sym["%"]} ${L.capital} ${m[1]}`, "word");
        i += m[0].length;
        continue;
      }
      if (c === "-" && spaced && (ctx.shell || prev === "word") && !ctx.program && !ctx.asm && !ctx.prose && (m = /^(--?)([A-Za-z][\w-]*|\d+(?![\w.]))/.exec(rest))) {
        const dashes = m[1].length === 2 ? `${L.dash} ${L.dash}` : L.dash;
        say(dashes);
        const parts = m[2].split("-");
        parts.forEach((p, k) => {
          if (k) say(L.dash);
          if (!p) return;
          if (m[1].length === 2 || p.length >= 4 && VOWEL.test(p)) sayName(p);
          else say(spellCase(p, L, true), "word");
        });
        prev = "word";
        i += m[0].length;
        continue;
      }
      if (m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(rest)) {
        if (ctx.sheet && has(SHEET_WORDS, m[0])) {
          let said = SHEET_WORDS[m[0]];
          if (ctx.dictation && m[0] === "AUJOURDHUI") {
            say(`aujourdhui, ${L.noApostrophe},`, "word");
            i += m[0].length;
            continue;
          }
          if (ctx.dictation && /^(?:ET|OU|AND|OR)$/.test(m[0])) {
            say(`${L.fn} ${said}`, "word");
            i += m[0].length;
            continue;
          }
          say(ctx.dictation && new RegExp("\\p{L}{2,}", "u").test(said) && said.includes(" ") ? `${said}, ${L.oneWord},` : said, "word");
          i += m[0].length;
          continue;
        }
        const asmSpell = ctx.asm && (REGISTER.test(m[0]) || ASM_SPELL.has(m[0].toLowerCase()));
        if (asmSpell) say(spell2(m[0]), "word");
        else if (ctx.prose && !isCodeLike(m[0])) {
          if (ctx.dictation && new RegExp("^\\p{Lu}", "u").test(m[0])) say(L.capital);
          const note = accentNote(m[0], L, ctx);
          const low = m[0].toLowerCase();
          say(!VOWEL.test(m[0]) && m[0].length <= 5 || ctx.dictation && /^([a-z])\1{1,3}$/.test(low) ? spell2(m[0]) : ctx.dictation && has(TYPED_PRON, low) ? TYPED_PRON[low] : m[0], "word", ctx.prose);
          if (note) say(`, ${note},`, "word");
        } else sayName(m[0]);
        i += m[0].length;
        continue;
      }
      if ((c === "(" || c === "[" || c === "{") && L.pair[c + line[i + 1]]) {
        say((ctx.dictation ? L.pairLit : L.pair)[c + line[i + 1]], "close");
        i += 2;
        continue;
      }
      if (L.open[c]) {
        say(L.open[c]);
        i++;
        continue;
      }
      if (L.close[c]) {
        say(L.close[c], "close");
        if ((ctx.regex || ctx.sheet) && !/[+*?{]/.test(line[i + 1] || "")) cut();
        i++;
        continue;
      }
      if (c === "\\" && line.slice(i + 1).trim() === "" && !ctx.prose && !ctx.str && !ctx.regex && !ctx.dictation) break;
      const before = spaced;
      const operand = prev === "word" || prev === "num" || prev === "close";
      if (rest.startsWith("--")) {
        say(ctx.program ? L.ops["--"] : `${L.dash} ${L.dash}`);
        i += 2;
        continue;
      }
      if (c === "-" && !rest.startsWith("->") && !rest.startsWith("-=")) {
        const hyphen = ctx.prose || ctx.regex || ctx.sheet && ctx.str && ctx.dictation || ctx.shell && !ctx.program || !before && operand && isWordChar(line[i + 1]) && !ctx.program && !ctx.sheet;
        say(hyphen ? L.dash : operand ? L.minus : L.unaryMinus);
        i++;
        continue;
      }
      if (c === "/" && !rest.startsWith("//") && !rest.startsWith("/=")) {
        say(ctx.program && before && spaceAfter(i + 1) && operand ? L.div : L.sym["/"]);
        i++;
        continue;
      }
      if (c === "*" && !rest.startsWith("**") && !rest.startsWith("*=")) {
        say(ctx.program && !ctx.yacc && !ctx.lex && before && spaceAfter(i + 1) && operand ? L.times : ctx.letters && ctx.dictation && /\w/.test(line[i - 1] || "") && /[\w(]/.test(line[i + 1] || "") && line.length < 80 && REGULAR.test(line) ? `${L.star},` : L.star);
        i++;
        continue;
      }
      if (c === "%" && !rest.startsWith("%=")) {
        say(ctx.program && before && spaceAfter(i + 1) && operand ? L.modulo : L.percent);
        i++;
        continue;
      }
      if (rest.startsWith("//")) {
        say(L.slash2);
        i += 2;
        continue;
      }
      const op = OP_LIST.find((o) => rest.startsWith(o));
      if (op) {
        say(ctx.dictation && ((ctx.str || ctx.text || ctx.sheet) && /^[<>]=$/.test(op) ? `${L.sym[op[0]]} ${L.sym["="]}` : L.lit[op]) || L.ops[op]);
        i += op.length;
        continue;
      }
      if ((c === "<" || c === ">") && ctx.program && before && spaceAfter(i + 1) && operand) {
        say(L.cmp[c]);
        i++;
        continue;
      }
      if ((c === "<" || c === ">") && !ctx.shell && /(?:^|[^\w.$-])[A-Za-z]\s*$/.test(line.slice(0, i)) && /^\s*(?:-?\d+(?:[.,]\d+)?|[A-Za-z])(?![\w./])/.test(line.slice(i + 1))) {
        say(L.cmp[c]);
        i++;
        continue;
      }
      if (c === "|" && ctx.shell) {
        say(L.shellPipe);
        i++;
        continue;
      }
      if (c === "=" && typed && ctx.shell && !ctx.ini && ctx.noted && !ctx.noted.has("=") && /^\s*(?:export\s+|local\s+)?[A-Za-z_]\w*$/.test(line.slice(0, i)) && !spaceAfter(i + 1)) {
        ctx.noted.add("=");
        say(`${L.sym[c]}, ${L.noGap},`);
        i++;
        continue;
      }
      if (ctx.dictation && L.typedSym[c]) {
        say(L.typedSym[c]);
        i++;
        continue;
      }
      if (L.sym[c]) {
        say(ctx.dictation && ctx.str && c === "→" ? L.arrowRight : L.sym[c]);
        if (c === "," || c === ";" || c === "&" && ctx.sheet) cut();
        i++;
        continue;
      }
      if (ctx.onDrop && !/[\p{Extended_Pictographic}\u200d\ufe0f]/u.test(c)) ctx.onDrop(c);
      i++;
    }
    for (const at of gaps.reverse()) {
      if (at >= out.length) continue;
      const next = out[at].s === L.allCaps && at + 1 < out.length ? out[at + 1].s : out[at].s;
      if (new RegExp("(?:^|\\s)(?:\\p{Lu}|\\d+)$", "u").test(out[at - 1].s) && new RegExp("^(?:\\p{Lu}|\\d+|(?:majuscule|capital|minuscule|lower-case) \\p{Lu})(?:\\s|$)", "u").test(next)) {
        out.splice(at, 0, { s: L.gap, lang: null, cut: true });
        out[at - 1].cut = false;
      }
    }
    return out;
  }
  function stringLiteral(body, quote, L, ctx, out) {
    ctx = { ...ctx, str: true, page: false, escapes: ctx.program || ctx.shell || ctx.escapes || ctx.script };
    const inner = { ...ctx, css: false, script: false, program: false, hash: false, slash: false, dash: false, asm: null, markup: false, state: {} };
    const tail = ctx.dictation ? null : /(?:\\[ntr0])+$/.exec(body);
    const core = tail ? body.slice(0, -tail[0].length) : body;
    const plain = /^[\p{L}\p{N}\s,.!?'’:;-]*$/u.test(core) && new RegExp("\\p{L}{2,}", "u").test(core) && /\s/.test(core.trim());
    const sentence = plain || new RegExp("\\p{L}{2,}\\S*\\s+\\S*\\p{L}{2,}", "u").test(core) && !/[=<>{}()[\];]/.test(core);
    const lang = proseLang(core, ctx.base);
    const blank = /^ +$/.test(body) ? body.length === 1 ? L.blank1 || L.spaces1 : L.spaces.replace("{n}", String(body.length)) : "";
    if (ctx.dictation) {
      out.push({ s: L.quoteOpen[quote], lang: null });
      if (blank) out.push({ s: blank, lang: null });
      const note = accentsIn(body, L, ctx);
      if (!blank && body) speakLine(body, L, { ...sentence ? proseCtx(ctx, lang) : { ...inner, textLang: lang }, told: !!note || ctx.told, loneString: new RegExp("^\\p{L}+$", "u").test(body) ? body : "" }, out);
      out.push({ s: `${L.quoteClose[quote]},${note ? ` ${note},` : ""}`, lang: null });
      return;
    }
    if (!body) {
      out.push({ s: L.empty, lang: null });
      return;
    }
    out.push({ s: quote === '"' ? L.quoted : quote === "'" ? L.single : L.backtick, lang: null });
    if (blank) out.push({ s: blank, lang: null });
    else if (core) {
      if (/^\s/.test(core)) out.push({ s: L.gap, lang: null });
      if (plain) out.push({ s: core.trim(), lang });
      else speakLine(core, L, sentence ? proseCtx(ctx, lang) : { ...inner, textLang: lang }, out);
      if (/\s$/.test(core)) out.push({ s: L.gap, lang: null });
    }
    if (tail) out.push({ s: tail[0].match(/\\./g).map((e) => `${L.sym["\\"]} ${e[1].toUpperCase()}`).join(" "), lang: null });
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
  function indentation(ws, L) {
    const tabs = (ws.match(/\t/g) || []).length;
    const spaces = ws.length - tabs;
    const count = (k, n) => n === 1 ? L[k + "1"] : L[k].replace("{n}", String(n));
    const what = [tabs ? count("tabs", tabs) : "", spaces ? count("spaces", spaces) : ""].filter(Boolean).join(` ${L.and} `);
    if (!what) return "";
    return L.indentElided && /^une?\b/.test(what) ? `${L.indentElided}${what}` : `${L.indent} ${what}`;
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
  function keyName(code, L) {
    const s = String(code).trim();
    const caret = /^\^([A-Z])$/.exec(s);
    if (caret) return `${L.keys.ctrl} ${caret[1]}`;
    const angle = /^<([^<>\s]+)>$/.exec(s);
    const parts = (angle ? angle[1] : s).split(angle ? /-(?=.)/ : /\s*\+\s*|-(?=.)/);
    const last = parts.pop();
    const low = last.toLowerCase();
    const mods = parts.map((p) => angle && VIM_MODS[p.toLowerCase()] || KEY_MODS[p.toLowerCase()]);
    if (mods.some((x) => !x)) return null;
    let key;
    if (has(KEY_NAMES, low)) key = L.keys[KEY_NAMES[low]];
    else if (mods.length && /^(?:[A-Za-z0-9]|F\d{1,2})$/.test(last)) key = last.toUpperCase();
    else return null;
    if (!mods.length && (angle ? low === "del" : !LONE_KEYS.has(low))) return null;
    return [...mods.map((k) => L.keys[k]), key].join(" ");
  }
  function capitalKey(code, L) {
    const m = /^(\d*)([A-Z])(\2?)$/.exec(String(code).trim());
    if (!m) return null;
    const said = m[3] ? `${m[2]} ${m[2]} ${L.allCaps}` : `${L.capital} ${m[2]}`;
    return m[1] ? `${m[1]} ${said}` : said;
  }
  var VI_OBJECT = /^[cdyv][ia][wpbts]$/;
  var MAX_LINES = 400;
  function smallLetters(code, L) {
    let count = 0;
    for (const m of code.matchAll(/(^|[^\p{L}\p{N}_])([\p{L}\p{N}_]+)/gu)) {
      const w = m[2].replace(/^\d+(?=[a-z]$)/, "");
      if (!/^[a-z][a-z\d]*$/.test(w) || /[%\\]/.test(m[1]) || m[1] === "." && (w.length > 1 || /[\w)]/.test(code[m.index - 1] || ""))) continue;
      const letters = w.replace(/\d/g, "");
      if (/^[rwxst]{2,}$/.test(w) || VI_OBJECT.test(w) || new RegExp("^(?:\\p{L}|\\d+)(?: (?:\\p{L}|\\d+))*$", "u").test(nameWords(w, L, true)) || m[1] === "-" && w.length < 4) count += letters.length;
    }
    return count;
  }
  function dictatedCode(code, lang, { after = "", noted = /* @__PURE__ */ new Set(), ...options } = {}) {
    let said = codeToSpeech(code, lang, { ...options, inline: true, dictation: true, breaks: true, noted }).replace(new RegExp(` *${BREAK} *`, "g"), BREAK);
    const L = WORDS2[String(lang).toLowerCase().startsWith("fr") ? "fr" : "en"], src = String(code).trim();
    const goesOn = /^\s*,?\s*[\p{L}\p{N}(]/u.test(after);
    const kind = context("", src);
    const short = /^\S+$/.test(src) && src.length <= 12, key = short ? `*small ${src}` : "*small";
    const small = options.letters || kind.sheet || noted.has("*small") || noted.has(key) || new RegExp(`(?:^|[\\s${BREAK}])(?:${L.small}|${L.allSmall})(?:[\\s${BREAK},]|$)`).test(said) ? 0 : smallLetters(src, L);
    if (small && new RegExp(`(?:^|[\\s${BREAK}])\\p{Lu}(?=[\\s${BREAK},]|$)`, "u").test(said)) {
      noted.add(key);
      const word = small === 1 ? L.small : L.allSmall;
      said = short ? `${said.replace(/,$/, "")} ${word}` : said.startsWith(L.allCaps) ? said : `${L.allSmall}, ${said}`;
    }
    if (!goesOn) return said;
    if (/\s/.test(src) && kind.shell && !/^\w+\s*\(/.test(src)) return `${said.replace(/,$/, "")}, ${L.endCommand}${/^\s*,/.test(after) ? "" : ","}`;
    return new RegExp(`, (?:${L.noAccent}|${L.oneWord}|(?:avec|with) [^,]+(?:, [^,]+)*|[A-Z](?: [A-Z])+)$`).test(said) && !/^\s*,/.test(after) ? `${said},` : said;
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
        const at = m.index + m[0].length;
        if (m.index > 0 && body.some((l) => /[├└]/.test(l[at] || "")) && body.every((l) => !(l[at - 1] || "").trim())) cols.push(at);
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
  function sayTrees(text, L, ctx) {
    const items = readTrees(text);
    if (!items) return null;
    const T = L.tree, total = items.filter((x) => x.root).length, said = [];
    const code = (label) => label.length === 1 && has(L.sym, label) ? L.sym[label] : render(speakLine(label, L, { ...ctx, text: false, hash: true, state: { doc: null } }, []), ctx).replace(/[,.;]+$/, "");
    const fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
    let count = 0;
    for (const it of items) {
      if (it.line) {
        said.push(code(it.line));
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
      count++;
      if (total > 1) said.push(fill(T.of, { i: count, n: total }));
      if (Object.keys(numbers).length && !said.includes(T.note)) said.push(T.note);
      if (it.root.name !== it.root.label && it.root.label) said.push(code(it.root.label));
      for (const x of all) {
        if (!x.kids.length) continue;
        const y = x.kids.map((k) => called(k, k.label)).join("; "), n = x.kids.length;
        said.push(fill(!x.name ? T.top : folder ? n === 1 ? T.folder1 : T.folder : n === 1 && T.node1 || T.node, { x: x.name && called(x, x.name), n, y }));
      }
    }
    return `${said.join(". ")}.`;
  }
  function codeToSpeech(code, lang = "en", { language = "", inline = false, dictation = false, voices = "answer", onDrop = null, letters = false, noted = /* @__PURE__ */ new Set(), breaks = false } = {}) {
    const base = String(lang).toLowerCase().startsWith("fr") ? "fr" : "en";
    const mode = voices === "mixed" || voices === "english" ? voices : "answer";
    const L = WORDS2[mode === "english" ? "en" : base];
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
    const intro = ctx.accents ? L.textIntro : ACCENT.test(String(code)) ? L.codeAccents : L.codeIntro;
    ctx.sections = ctx.lex && /^%%\s*$/m.test(String(code));
    if (ctx.lex || ctx.yacc) ctx.program = ctx.slash = true;
    if (inline) {
      ctx.text = false;
      ctx.lone = !language;
      ctx.phrase = new RegExp("^\\p{L}+(?:[ ,]+\\p{L}+)+[.!?]?$", "u").test(String(code).trim());
      const only = String(code || "").trim();
      if (!only && code) return render([{ s: code.length === 1 ? L.gap : L.spaces.replace("{n}", String(code.length)), lang: null }], ctx);
      if (/^[^\p{L}\p{N}\s]$/u.test(only) && (has(L.sym, only) || L.open[only] || L.close[only])) return render([{ s: charName(only, L, false), lang: null }], ctx);
      if (!language && /^[.#][A-Za-z][\w-]*[ .:>](?:[^=;(]|:[a-z-]+\()*$/.test(only)) ctx.css = ctx.selector = true;
      if (dictation && !letters && !language && /^\d*([a-z])\1$/.test(only)) return render([{ s: `${/\d/.test(only) ? `${parseInt(only, 10)} ` : ""}${spell2(only.replace(/\d/g, ""))} ${L.allSmall}`, lang: null }], ctx);
      if (dictation && !language && VI_OBJECT.test(only)) return render([{ s: spell2(only), lang: null }], ctx);
      const key = keyName(code, L) || capitalKey(code, L);
      if (key) return render([{ s: key, lang: null }], ctx);
      if (/^--?[A-Za-z][\w-]*$/.test(String(code).trim())) ctx.shell = true;
    }
    if (!inline) {
      const trees = sayTrees(String(code || "").replace(/\r\n?/g, "\n"), L, ctx);
      if (trees) return `${dictation ? `${intro} ` : ""}${trees}`;
    }
    const lines = String(code || "").replace(/\r\n?/g, "\n").split("\n");
    const said = [];
    let count = 0;
    let blank = false;
    for (const raw of lines) {
      let { text } = stripPrompt(raw);
      if (!text.trim()) {
        blank = said.length > 0;
        continue;
      }
      count++;
      if (count > MAX_LINES) continue;
      if (blank && dictation && !inline) said.push([{ s: L.blank, lang: null }]);
      blank = false;
      const toks = [];
      const indent = dictation && !inline ? indentation(/^[ \t]*/.exec(text)[0], L) : "";
      if (indent) toks.push({ s: `${indent},`, lang: null });
      if (ctx.state.doc) {
        const end = text.indexOf(ctx.state.doc);
        const prefix = (end < 0 ? text : text.slice(0, end)).trim();
        if (prefix) toks.push({ s: [prefix, accentsIn(prefix, L, ctx)].filter(Boolean).join(", "), lang: proseLang(prefix, base) });
        if (end < 0) {
          if (prefix) said.push(toks);
          continue;
        }
        ctx.state.doc = null;
        text = text.slice(end + 3);
        if (dictation) toks.push({ s: `, ${L.triple}`, lang: null });
      }
      speakLine(text, L, ctx, toks);
      if (toks.some((t) => /[\p{L}\p{N}]/u.test(t.s))) said.push(toks);
    }
    if (count > MAX_LINES) said.push([{ s: L.more.replace("{n}", String(count - MAX_LINES)), lang: null }]);
    if (inline) return render(said.flatMap((toks, k) => {
      const line = breaks ? withBreaks(toks) : toks;
      return k ? [{ s: ",", lang: null }, ...line] : line;
    }), ctx).replace(/,$/, "");
    const body = said.map((toks, k) => {
      const isBlank = toks.length === 1 && toks[0].s === L.blank;
      const last = [...toks].reverse().find((t) => /[\p{L}\p{N}]/u.test(t.s));
      toks = toks.slice(0, toks.lastIndexOf(last) + 1);
      if (last) toks[toks.length - 1] = { ...last, s: last.s.replace(/[\s,.;:!?]+$/, "") };
      const end = k < said.length - 1 && !isBlank ? [{ s: ",", lang: null }, { s: `${L.newLine}.`, lang: null }] : [{ s: ".", lang: null }];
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
  var NAME = String.raw`"[^"]+"|\([^()]+\)|:[^:]+:|\[\*\]|\[[^\]]+\]|[\p{L}\p{N}_.$@]+(?:['’-][\p{L}\p{N}_]+)*(?:<[^<>]*>)?`;
  var ARROW = String.raw`(?:<\||[<*o+#x^}])?[-.=]+(?:\[[^\]]*\])?(?:left|right|up|down|le|ri|do|[lrud])?[-.=]*(?:\|>|[>*o+#x^{])?`;
  var LINK = new RegExp(`^(${NAME})\\s*("[^"]*")?\\s*(${ARROW})\\s*("[^"]*")?\\s*(${NAME})\\s*(<<[^>]+>>)?\\s*(?::\\s*(.*))?$`, "u");
  var PAIR = String.raw`\(\s*([\p{L}\p{N}_."]+)\s*,\s*([\p{L}\p{N}_."]+)\s*\)`;
  var ASSOC_CLASS = [new RegExp(`^${PAIR}\\s*[.-]+>?\\s*(${NAME})`, "u"), new RegExp(`^(${NAME})\\s*<?[.-]+\\s*${PAIR}`, "u")];
  var QUALIFIED = [new RegExp(`^(${NAME})\\s*\\[([^\\][*]+)\\]\\s*(?=["\\-.<o*+#x^}=])`, "u"), new RegExp(`\\[([^\\][*]+)\\]\\s*(${NAME})(?=\\s*(?::|$))`, "u")];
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
    if (has2(new RegExp(`^(?:${NAME})\\s*<?-{1,2}>{0,2}\\s*(?:${NAME})\\s*:`, "u"))) return "sequence";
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
      const symbols = e.label.split(/\s*,\s*/).filter(Boolean);
      if (!symbols.length && e.label.trim()) symbols.push(e.label.trim());
      if (!known) links.push({ ...e, from, to, symbols });
      else known.symbols.push(...symbols.filter((s) => !known.symbols.includes(s)));
    }
    return { automaton: true, nodes: out, edges: links.map(({ symbols, ...e }) => ({ ...e, label: symbols.join(", ") })), groups, notes: notes.map((n) => ({ ...n, on: ids.get(n.on) || "" })), skipped };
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
      const label = clean(unquote(name));
      const known = byKey.get(same(id || label));
      if (known) {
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
      byKey.set(same(id || label), node);
      if (!byKey.has(same(label))) byKey.set(same(label), node);
      return node;
    };
    const end = (raw, side) => {
      const s = raw.trim();
      if (s === "[*]") {
        const g = group();
        const key = `[*]${side}${g}`;
        if (byKey.has(key)) return byKey.get(key);
        const node = { id: `${nodes.length}`, label: "", kind: side === "from" ? "initial" : "final", stereo: "", group: g, fields: [], methods: [] };
        nodes.push(node);
        byKey.set(key, node);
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
        const quoted = /^note\s+"([^"]*)"/i.exec(line);
        const one = { text: clean(quoted ? quoted[1] : m && m[2] || ""), on: m && m[1] ? same(unquote(m[1])) : "" };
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
        rest = rest.replace(new RegExp(`^(${NAME}(?:\\s+as\\s+\\S+)?)\\s*:\\s*(.+)$`, "u"), (_, a, b) => {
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
      let pair = null;
      m = ASSOC_CLASS[0].exec(line);
      if (m) pair = [m[1], m[2], m[3]];
      else if (m = ASSOC_CLASS[1].exec(line)) pair = [m[2], m[3], m[1]];
      if (pair && (type === "class" || type === "object")) {
        edges.push({ kind: "assocclass", pair: [end(pair[0]).id, end(pair[1]).id], from: "", to: end(pair[2]).id, label: "", multFrom: "", multTo: "", dashed: true });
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
      m = new RegExp(`^(${NAME})\\s*:\\s*(.+)$`, "u").exec(line);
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
      const mark = /^\s*([<>])\s|\s([<>])\s*$/.exec(line);
      const text = clean(line.replace(/^\s*[<>]\s+|\s+[<>]\s*$/g, ""));
      if (!NUMBERED.test(text)) {
        if (!out.length) return null;
        if (text) out[out.length - 1].text += ` ${text}`;
        continue;
      }
      const way = mark && (mark[1] || mark[2]);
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
      const key = same(unquote(id) || label);
      if (byKey.has(key)) return byKey.get(key);
      const k = heads.length;
      heads.push({ label, kind, created: -1 });
      byKey.set(key, k);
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
    const labelled = (b) => {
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
        push(labelled({ t: "start", s: shape("start") }));
        continue;
      }
      if (m = /^(stop|end|kill|detach)$/i.exec(line)) {
        push(labelled({ t: "stop", s: shape(/^(?:kill|detach)$/i.test(m[1]) ? "flowend" : "stop") }));
        continue;
      }
      if ((m = /^:([\s\S]*?)[;|<>/\]}]?$/.exec(line)) && line.startsWith(":")) {
        push(labelled({ t: "action", s: shape("action", m[1]) }));
        continue;
      }
      if (m = /^->\s*(.*?);?$/.exec(line)) {
        label = clean(m[1]);
        continue;
      }
      if (m = /^if\s*\((.*?)\)\s*(?:then|is|equals)?\s*(\(.*\))?\s*(?:then)?$/i.exec(line)) {
        const b = labelled({ t: "if", s: shape("decision", m[1]), branches: [{ guard: par(m[2]), list: [] }] });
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
        const b = labelled({ t: "if", s: shape("decision", m[1]), branches: [] });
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
        const b = labelled({ t: "while", s: shape("decision", m[1]), guard: par(m[2]), out: "", list: [] });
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
        const b = labelled({ t: "repeat", first: shape("merge"), list: [], s: null, guard: "", out: "" });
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
        const b = labelled({ t: "fork", s: shape("fork"), branches: [{ list: [] }], join: null });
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
    const walk = (list2, exits) => {
      for (const b of list2) {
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
  var chunks = (list2, n) => {
    const out = [];
    for (let k = 0; k < list2.length; k += n) out.push(list2.slice(k, k + n));
    return out;
  };
  var JOINED = new RegExp("\\p{Ll}\\p{Lu}", "u");
  var piecesOf = (word) => word.split("_").flatMap((p) => p.replace(new RegExp("(\\p{Ll})(\\p{Lu})", "gu"), "$1 $2").replace(new RegExp("(\\p{Lu})(\\p{Lu}\\p{Ll})", "gu"), "$1 $2").replace(new RegExp("(\\p{L})(\\d)", "gu"), "$1 $2").replace(new RegExp("(\\d)(\\p{L})", "gu"), "$1 $2").split(" ")).filter(Boolean);
  var isCaps = (word) => new RegExp("\\p{Lu}[\\d_]*\\p{Lu}", "u").test(word) && word === word.toUpperCase();
  var ACCENTED = new Set("abonne abonnes abonnee acces role activite adherent adherents adhesion aeroport agregation annee annulee arret arreter arrivee beneficiaire bibliotheque caracteristique categorie cle cles completer controle controler cout creation creee creer creneau credite crediter debiter debut declarer declencher decrementer delai demarrer departement depense deposer depot desactiver deselectionner detail details deverrouille deverrouiller duree echeance echec ecole ecran ecrire ecriture editer editeur edition electrique element elements eleve eleves employe employes energie entete entree envoyee epreuve equipage equipages equipe equipes etage etape etapes etat etats etudiant etudiants evaluation evaluer evenement evenements expediee expedier fermee generateur generer genere hopital identite incrementer intitule libelle liberer livree materiel medecin medecins memoire methode metier modele modifiee negocier numero numeros operateur operation operations payee periode prefere prenom prenoms preparation preparer preparee presence presenter prevenir probleme propriete quantite reception recuperer reduction reference referentiel pret prets prete pretes refusee region reglement regler remuneration reparation reparer repertoire reponse repondre reseau reservation reservations reserver resultat resultats reussi salarie salaries scenario seance seances securite siege sieges selection selectionner serie societe specialite supprimee systeme telecharger telephone temperature terminee tete theme unite universite validee vehicule vehicules velo velos verification verifier videotheque".split(" "));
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
    const isSpecial = (word) => new RegExp("\\p{L}", "u").test(word) && (JOINED.test(word) || word.includes("_") || isCaps(word) || new RegExp("\\p{L}{2}\\d|\\d\\p{L}{2}", "u").test(word) || dictation && lang === "fr" && ACCENTED.has(word.toLowerCase()));
    const isLetter2 = (word) => new RegExp("^\\p{L}\\d*$", "u").test(word);
    const spelled2 = (piece2, name) => new RegExp("^\\p{Ll}{2,4}$", "u").test(piece2) && ` ${name} `.includes(` ${piece2.toUpperCase().split("").join(" ")} `);
    const small = /* @__PURE__ */ new Map();
    const isSmall = (word) => {
      if (!dictation || !new RegExp("^\\p{Ll}{2,4}\\d*$", "u").test(word)) return false;
      if (!small.has(word)) small.set(word, /\d/.test(word) || spelled2(word, codeToSpeech(word, lang, { inline: true, voices }).trim()));
      return small.get(word);
    };
    const hint = (word, name, write, inCaps) => {
      if (!dictation || here.has(word)) return "";
      const again = known.has(word);
      if (again && !write) return "";
      here.add(word);
      known.add(word);
      const pieces = piecesOf(word);
      const joined = !word.includes("_") && pieces.length > 1 && (JOINED.test(word) || name.split(" ").some((p) => new RegExp("\\p{L}{2}", "u").test(p))) && !isSmall(word);
      if (again) return joined ? w.oneWord : "";
      const capitals = pieces.filter((p) => new RegExp("^\\p{Lu}", "u").test(p)).map((p) => p.length > 1 && isCaps(p) ? p.length <= 3 ? p.split("").join(" ") : p.toLowerCase() : p[0]);
      const inside = capitals.length > (new RegExp("^\\p{Lu}", "u").test(word) ? 1 : 0);
      const said = capitals.length && inWords(capitals, w), some = said && (said.length === 1 ? w.cap(said) : w.caps(said));
      return [
        joined && w.oneWord,
        isSmall(word) ? w.allSmall : isCaps(word) ? !inCaps && w.allCaps : inside && (pieces.some((p) => spelled2(p, name)) ? w.only(some) : some),
        lang === "fr" && pieces.some((p) => ACCENTED.has(p.toLowerCase())) && w.noAccent
      ].filter(Boolean).join(", ");
    };
    const nameOf = (word, write, inCaps) => {
      if (isLetter2(word)) return `${write ? `${new RegExp("^\\p{Ll}", "u").test(word) ? w.small : w.big} ` : ""}${word[0].toUpperCase()}${word.length > 1 ? ` ${word.slice(1)}` : ""}`;
      let name = codeToSpeech(word, lang, { inline: true, voices }).trim();
      if (JOINED.test(word) && !name.includes(" ")) name = piecesOf(word).join(" ");
      const how = hint(word, name.replace(/[^\p{L}\p{N}\s]/gu, ""), write, inCaps);
      return how ? `${name}, ${how},` : name;
    };
    const tidy2 = (s) => s.replace(/\s+/g, " ").replace(/ ([,.])/g, "$1").replace(/,(?:\s*,)+/g, ",").trim();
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
        if (/^[\p{L}_$]/u.test(t)) return isSpecial(t) || dictation && write && isLetter2(t) && alone(all, k) ? nameOf(t, write) : t;
        if (t === "(") calls.push(/^[\p{L}_$]/u.test(before));
        const inCall = calls[calls.length - 1];
        if (t === ")") calls.pop();
        if (t === ",") return inCall ? ` ${w.signs[t]} ` : t;
        if (t === "-") return /^\s/.test(all[k + 1] || "") && /^\s/.test(before) ? w.signs[t] : t;
        return Object.prototype.hasOwnProperty.call(w.signs, t) ? ` ${w.signs[t]} ` : t;
      }).join("");
      return tidy2(out);
    };
    const code = (s, write = true, inCaps = false) => {
      const names = [];
      const src = String(s).replace(/[\p{L}_$][\p{L}\p{N}_$]*/gu, (word) => {
        if (!isSpecial(word) && !(dictation && !isCaps(word) && (isLetter2(word) && !(word === s && new RegExp("^\\p{Lu}", "u").test(word)) || isSmall(word)))) return word;
        names.push(word);
        const n = names.length - 1;
        return `zouav${String.fromCharCode(97 + Math.floor(n / 26) % 26, 97 + n % 26)}`;
      });
      if (names.length > 600) return codeToSpeech(s, lang, { inline: true, voices });
      let said = codeToSpeech(src, lang, { inline: true, dictation, voices });
      said = said.replace(lang === "fr" ? new RegExp("majuscule (?=[^\\p{L}\\s]?\\p{Lu})", "gu") : new RegExp("capital (?=[^\\p{L}\\s]?\\p{Lu})", "gu"), "");
      said = lang === "fr" ? said.replace(/parenthèse ouvrante parenthèse fermante/g, w.signs["()"]) : said.replace(/open parenthesis close parenthesis/g, w.signs["()"]);
      if (dictation) said = said.replace(lang === "fr" ? / espace (?=ouvrez les guillemets)/g : / space (?=open quote)/g, " ");
      return tidy2(said.replace(/zouav([a-z])([a-z])/g, (_, a, b) => nameOf(names[(a.charCodeAt(0) - 97) * 26 + b.charCodeAt(0) - 97], write, inCaps)));
    };
    const quoted = (s, write) => {
      const guard = /^\s*\[([^\][]*)\]\s*$/.exec(s);
      const said = text(guard ? guard[1] : s, write).replace(/,$/, "");
      return guard ? `${w.quote(said)} ${w.square}` : w.quote(said);
    };
    return {
      ...w,
      dictation,
      next: () => here.clear(),
      raw: w.quote,
      quote: (s) => quoted(s, true),
      code: (s) => code(s),
      values: (s) => code(s, true, true),
      stereo: (s) => {
        const first = dictation && !known.has(`«${s}`);
        known.add(`«${s}`);
        return first ? `${w.quote(text(s, true))} ${w.guillemets}` : `«${s}»`;
      },
      ref: (s, isCode) => isCode ? code(s, false) : quoted(s, false),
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
    const all = (list2) => inWords(list2.map((n) => w.raw(n.label)), w);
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
        const list2 = actors.filter((a) => sides.get(a.id) === side);
        if (!list2.length) continue;
        const many = list2.length > 1;
        const where = fr2 ? side === "left" ? "À gauche" : "À droite" : side === "left" ? "On the left" : "On the right";
        step(
          fr2 ? `${where}, hors du rectangle, dessinez ${many ? `${list2.length} bonshommes, un sous l'autre, avec leur nom dessous` : "un bonhomme, avec son nom dessous"} : ${inWords(list2.map(labelOf), w)}.` : `${where}, outside the rectangle, draw ${many ? `${list2.length} stick figures, one below the other, each with its name underneath` : "a stick figure with its name underneath"}: ${inWords(list2.map(labelOf), w)}.`,
          list2.map((a) => `n:${a.id}`)
        );
      }
      const cases = of("usecase");
      for (const at of groups.length ? [...groups.keys(), -1] : [-1]) {
        for (const part of chunks(cases.filter((n) => n.group === at), 5)) {
          const where = at >= 0 ? groups.length > 1 ? fr2 ? `Dans le rectangle ${frame(at)}` : `Inside the rectangle ${frame(at)}` : fr2 ? "Dans le rectangle" : "Inside the rectangle" : groups.length ? fr2 ? "Hors du rectangle" : "Outside the rectangle" : fr2 ? "Au milieu" : "In the middle";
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
        const parts = n.fields.length && n.methods.length ? 3 : n.fields.length || n.methods.length ? 2 : 1;
        const list2 = (ms) => ms.map((m) => (n.kind === "enum" && caps(ms) ? w.values : code)(`${m.visibility ? `${m.visibility} ` : ""}${m.text}`)).join(", ");
        const caps = (ms) => ms.every((m) => m.text === m.text.toUpperCase());
        const under = [...n.fields, ...n.methods].filter((m) => m.isStatic);
        step(fr2 ? `Classe ${code(n.label)} : un rectangle${parts > 1 ? ` coupé en ${parts} parties` : ""}. En haut, le nom ${code(n.label)}${what}${also}.` : `Class ${code(n.label)}: a rectangle${parts > 1 ? ` cut into ${parts} parts` : ""}. At the top, the name ${code(n.label)}${what}${also}.`, [`n:${n.id}`]);
        chunks(n.fields, 4).forEach((ms, k) => step(n.kind === "enum" ? fr2 ? `Dans ${code(n.label)}, les valeurs${caps(ms) ? ", en majuscules" : ""} : ${list2(ms)}.` : `In ${code(n.label)}, the values${caps(ms) ? ", in capitals" : ""}: ${list2(ms)}.` : fr2 ? `Dans ${code(n.label)}, ${k ? "les attributs suivants" : n.methods.length ? "au milieu, les attributs" : "en bas, les attributs"} : ${list2(ms)}.` : `In ${code(n.label)}, ${k ? "the next attributes" : n.methods.length ? "in the middle, the attributes" : "at the bottom, the attributes"}: ${list2(ms)}.`, [`n:${n.id}`]));
        chunks(n.methods, 4).forEach((ms, k) => step(fr2 ? `Dans ${code(n.label)}, ${k ? "les opérations suivantes" : "en bas, les opérations"} : ${list2(ms)}.` : `In ${code(n.label)}, ${k ? "the next operations" : "at the bottom, the operations"}: ${list2(ms)}.`, [`n:${n.id}`]));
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
          const list2 = mine(kind);
          if (list2.length === 1) step(first(`${one}.`), [`n:${list2[0].id}`]);
          else if (list2.length) step(first(fr2 ? `${list2.length} ${many} : ${inWords(list2.map((n) => name(n.id)), w)} (n'écrivez pas ces numéros).` : `${list2.length} ${many}: ${inWords(list2.map((n) => name(n.id)), w)} (do not write these numbers).`), list2.map((n) => `n:${n.id}`));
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
    const hung = associationLinks(edges);
    const inOrder = edges.map((e, k) => ({ e, k, at: hung.has(k) ? Math.max(k, hung.get(k).on) : k })).sort((x, y) => x.at - y.at || (hung.has(x.k) ? 1 : 0) - (hung.has(y.k) ? 1 : 0) || x.k - y.k);
    inOrder.forEach(({ e, k }) => {
      if (done.has(k)) return;
      const show = [`e:${k}`];
      if (e.kind === "assocclass") {
        const [a, b] = e.pair;
        const { on, links } = hung.get(k), its = on >= 0 && links.length > 1 ? edges[on].label : "";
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
      const near = [
        [e.multFrom, e.roleFrom, A, itself && (diamond ? fr2 ? "du côté du losange" : "on the side of the diamond" : e.kind === "assoc" ? fr2 ? "à un bout" : "at one end" : fr2 ? "au départ de la flèche" : "where the arrow starts")],
        [e.multTo, e.roleTo, B, itself && (e.kind === "assoc" || diamond ? fr2 ? "à l'autre bout" : "at the other end" : fr2 ? "à la pointe" : "at its head")]
      ].filter(([m, r]) => m || r).map(([m, r, x, at]) => `${[m && w.mult(m), r && `${fr2 ? "le rôle" : "the role"} ${w.quote(r)}`].filter(Boolean).join(` ${w.and} `)} ${at || (fr2 ? `à côté de ${x}` : `next to ${x}`)}`);
      const small = [[e.qualFrom, itself ? fr2 ? "À un bout" : "At one end" : fr2 ? `Du côté de ${A}` : `On the side of ${A}`], [e.qualTo, itself ? fr2 ? "À l'autre bout" : "At the other end" : fr2 ? `Du côté de ${B}` : `On the side of ${B}`]].filter(([q]) => q).map(([q, at]) => fr2 ? ` ${at}, le trait part d'un petit rectangle collé à la classe, avec ${w.quote(q)} écrit dedans : association qualifiée.` : ` ${at}, the line starts from a small rectangle against the class, with ${w.quote(q)} written in it: a qualified association.`).join("");
      const mults = small + (near.length ? fr2 ? ` Écrivez ${near.join(e.roleFrom || e.roleTo || itself ? ", et " : " et ")}.` : ` Write ${near.join(e.roleFrom || e.roleTo || itself ? ", and " : " and ")}.` : "");
      const ab = howMany(e.multTo, fr2), ba = howMany(e.multFrom, fr2);
      const read = ab && ba && type === "class" && !itself && !w.dictation && !small ? fr2 ? ` Cela veut dire : pour un ${A}, ${ab} ${B} ; pour un ${B}, ${ba} ${A}.` : ` It means: for one ${A}, ${ab} ${B}; for one ${B}, ${ba} ${A}.` : "";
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
        const next = (ops[ops.length - 1] || {}).op === "par" ? fr2 ? "ce qui se fait en même temps" : "what happens at the same time" : fr2 ? "l'autre cas" : "the other case";
        step(fr2 ? `Dans le cadre, une ligne horizontale en pointillés, puis ${next}${e.guard ? ` : ${w.quote(e.guard)}` : ""}.` : `Inside the frame, a horizontal dashed line, then ${next}${e.guard ? `: ${w.quote(e.guard)}` : ""}.`, show);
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
      const mark = (precise || alike(s) && s.k !== latest) && about.get(s.k);
      if (!mark) return words[s.kind];
      const x = texted(shapes[mark.k]);
      const at = { above: fr2 ? "au-dessus de" : "above", under: fr2 ? "sous" : "under", of: fr2 ? "de la décision" : "of the decision" }[mark.where];
      return `${words[s.kind]} ${fr2 && at.endsWith(" de") ? `${at.slice(0, -3)} ${from_(x)}` : at === "de la décision" ? x.startsWith("le ") ? `du ${x.slice(3).replace(/ /, " losange ")}` : `${at} ${x}` : `${at} ${x}`}${mark.where === "above" && lanes.length > 1 ? lane(s) : ""}`;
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
    const walk = (list2) => {
      for (const b of list2) {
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
    const walk = (list2) => {
      for (const b of list2) {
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

  // src/js/speechmath.js
  var GREEK2 = /* @__PURE__ */ new Set([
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
    uparrow: "up",
    nearrow: "up",
    downarrow: "down",
    searrow: "down",
    in: "in",
    notin: "notin",
    ni: "ni",
    subset: "subset",
    subseteq: "subseteq",
    subsetneq: "subset",
    supset: "supset",
    supseteq: "supseteq",
    supsetneq: "supset",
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
    mod: "mod"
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
    "↑": "up",
    "↓": "down",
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
    "∣": "mid",
    "∤": "ndivides",
    "ℏ": "hbar",
    "ℓ": "ell",
    "∘": "circ",
    "†": "dagger",
    "⊤": "transposeMark"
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
  var BIGOP_CH = { "∑": "sum", "∏": "prod", "∫": "int", "∬": "iint", "∭": "iiint", "∮": "oint", "⋃": "bigcup", "⋂": "bigcap" };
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
    "backslash",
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
  var VULGAR = { "½": "1/2", "⅓": "1/3", "⅔": "2/3", "¼": "1/4", "¾": "3/4" };
  var NEGATED = { equals: "ne", in: "notin", exists: "nexists", mid: "ndivides", divides: "ndivides" };
  for (const k of [
    "subset",
    "subseteq",
    "supset",
    "supseteq",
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
  var RELATIONS = /* @__PURE__ */ new Set([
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
    "assign",
    "towards",
    "givesBit",
    "in",
    "notin",
    "ni",
    "subset",
    "subseteq",
    "supset",
    "supseteq"
  ]);
  for (const k of [...RELATIONS]) if (NEGATED[k]) RELATIONS.add(NEGATED[k]);
  var QUANTIFIERS = /* @__PURE__ */ new Set(["forall", "exists", "nexists", "existsOne"]);
  var INTERVAL_NEIGHBOURS = /* @__PURE__ */ new Set(["in", "notin", "cup", "cap", "subset", "subseteq", "setminus"]);
  var FUNC_LETTERS = /* @__PURE__ */ new Set(["f", "g", "h", "F", "G", "H", "P", "E", "\\phi", "\\psi"]);
  var INDEX_WORDS = /* @__PURE__ */ new Set(["max", "min", "tot", "moy", "obs", "sup", "inf", "ref", "init", "abs", "rel"]);
  var ADJ_RELATIONS = /* @__PURE__ */ new Set(["lt", "gt", "le", "ge", "ne"]);
  var DERIVED_LETTERS = /* @__PURE__ */ new Set([...FUNC_LETTERS, "u", "v", "w", "y", "z"]);
  var SAID = {
    fr: { cutOut: "points de suspension entre crochets", paragraph: "Nouveau paragraphe.", newLine: "À la ligne.", allCapsNote: "Lettres en majuscules.", row: "ligne {x}", none: "vide", restNone: "le reste vide", endMin: "fin du {f}", leftArrow: "flèche vers la gauche", sameCell: "et aussi", logical: "{x} logique", runOf: "{n} fois le chiffre {x}", barTwice: "double barre sur {x}, fin de la barre,", squareOf: "le carré de {x}", cubeOf: "le cube de {x}", inParens: "{x} entre parenthèses", overUnder: "la fraction, numérateur {n}, dénominateur {d}, fin de la fraction,", endSum: "fin de la somme", endProd: "fin du produit", allCaps: "en majuscules", small: "petit", comma2: "virgule", dash: "tiret", bar: "barre sur {x}, fin de la barre,", barAll: "{x}, le tout barre,", rowsCols: "lignes {a}, colonnes {b}", perSecond: "par seconde", fill: "à compléter", openQuote: "ouvrez les guillemets", closeQuote: "fermez les guillemets", supPlus: "exposant plus", supMinus: "exposant moins", zeros: "{n} zéros", ones: "{n} fois 1", then: "puis", comma: "virgule", assign: "deux-points égal", approxFollows: "suit à peu près", approxIs: "est à peu près", tendsTo: "tend vers" },
    en: { cutOut: "an ellipsis in square brackets", paragraph: "New paragraph.", newLine: "New line.", allCapsNote: "Letters in capitals.", row: "row {x}", none: "empty", restNone: "the rest empty", endMin: "end of the {f}", leftArrow: "an arrow to the left", sameCell: "and also", logical: "logical {x}", runOf: "{n} times the digit {x}", barTwice: "double bar over {x}, end of bar,", squareOf: "the square of {x}", cubeOf: "the cube of {x}", inParens: "{x} in parentheses", overUnder: "the fraction, numerator {n}, denominator {d}, end of fraction,", endSum: "end of the sum", endProd: "end of the product", allCaps: "in capitals", small: "small", comma2: "comma", dash: "dash", bar: "bar over {x}, end of bar,", barAll: "{x}, all under a bar,", rowsCols: "rows {a}, columns {b}", perSecond: "per second", fill: "to fill in", openQuote: "open quote", closeQuote: "close quote", supPlus: "superscript plus", supMinus: "superscript minus", zeros: "{n} zeros", ones: "{n} ones", then: "then", comma: "point", assign: "colon equals", approxFollows: "approximately follows", approxIs: "is approximately", tendsTo: "tends to" }
  };
  function endsNumber(x) {
    return !!x && (x.t === "num" || x.t === "script" && !!x.base && x.base.t === "num" && !(x.sub && x.sub.length));
  }
  var isLetter = (c) => c >= "a" && c <= "z" || c >= "A" && c <= "Z";
  var isDigit = (c) => c >= "0" && c <= "9";
  var commaDecimals = (text) => /(?:^|[^\d,}])0\{,\}\d/.test(text) || /\d\{,\}(?:\d{1,2}|\d{4,})(?!\d)/.test(text);
  function readNumber(rest, decimalComma) {
    let m;
    if (decimalComma !== true) {
      m = decimalComma === "braces" ? /^\d+\{,\}\d+(?!\d|\{,\}\d|\.\d)/.exec(rest) : /^0,0\d+(?![\d,])/.exec(rest);
      if (m) return [m[0].length, m[0].replace(/,|\{,\}/, ".")];
      m = /^(?!0)\d{1,3}(?:(?:,|\{,\})\d{3})+(?!\d)(?:\.\d+)?/.exec(rest);
      if (m) return [m[0].length, m[0].replace(/,|\{,\}/g, "")];
      m = /^\d+\{,\}\d+/.exec(rest);
      if (m) return [m[0].length, m[0].replace("{,}", ".")];
    } else {
      m = /^\d+(?:\{,\}\d+|,\d+(?![\d,]))/.exec(rest);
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
        if (isLetter(d)) {
          let j = i + 1;
          while (j < n && isLetter(src[j])) j++;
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
      const dotStartsNumber = c === "." && isDigit(src[i + 1] || "") && !(last && (last.t === "num" || last.t === "ch" && (isLetter(last.v) || last.v === ")" || last.v === "}")));
      if (isDigit(c) || dotStartsNumber) {
        const [len, value] = readNumber(src.slice(i), decimalComma);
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
      let sub = null, sup = null, primes = 0, any = false;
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
          primes++;
          any = true;
        } else if (tok.v === "″") {
          this.i++;
          primes += 2;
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
        primes += sup.length;
        sup = null;
      }
      return { t: "script", base, sub, sup, primes };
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
      if (isLetter(c)) {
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
      if (new RegExp("\\p{L}", "u").test(c)) return { t: "id", v: c };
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
        const key = FN_ALIASES[word] || word;
        return FN_CS.has(key) ? { t: "fn", k: key } : { t: "fn", k: null, word };
      }
      if (FONT_CS.has(name)) return { t: "font", k: name, body: this.parseArg() };
      if (ACCENT_CS[name]) return { t: "accent", k: ACCENT_CS[name], body: this.parseArg() };
      if (TRANSPARENT_CS.has(name)) return { t: "brace", body: this.parseArg() };
      if (DROP_ARG_CS.has(name)) {
        this.readRawGroup();
        return null;
      }
      if (name === "textcolor" || name === "colorbox" || name === "stackrel" || name === "overset" || name === "href") {
        this.readRawGroup();
        return { t: "brace", body: this.parseArg() };
      }
      if (name === "underset") {
        const under = this.parseArg(), main = this.parseArg();
        if (main.length === 1 && (main[0].t === "fn" || main[0].t === "bigop")) return { t: "script", base: main[0], sub: under, sup: null, primes: 0 };
        return { t: "brace", body: main };
      }
      if (name === "xrightarrow" || name === "xleftarrow") {
        if (isCh(this.peek(), "[")) {
          while (!this.eof() && !isCh(this.toks[this.i], "]")) this.i++;
          this.i++;
        }
        this.readRawGroup();
        return sym(name === "xrightarrow" ? "to" : "gets");
      }
      if (name === "pmod") return { t: "brace", body: [sym("mod"), ...this.parseArg()] };
      if (name === "not") {
        const start = this.i;
        const tokNext = this.peek();
        if (!tokNext || this.isStop(tokNext, o)) return sym("not");
        const next = this.parseAtom(o);
        if (this.i === start) this.i++;
        if (next && !Array.isArray(next) && next.t === "sym" && NEGATED[next.k]) return sym(NEGATED[next.k]);
        return [sym("not"), ...Array.isArray(next) ? next : next ? [next] : []];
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
      if (GREEK2.has(lower)) return { t: "greek", k: lower, up: lower !== name };
      if (GREEK_VARIANTS[name]) return { t: "greek", k: GREEK_VARIANTS[name] };
      if (/^[RNZQC]$/.test(name)) return { t: "id", v: name };
      if (name.length === 1) return null;
      return { t: "word", v: name };
    }
  };
  function cleanTextArg(raw, lang) {
    let s = raw.replace(/\$([^$]*)\$/g, (_, m) => " " + latexToSpeech(m, lang) + " ");
    for (let k = 0; k < 4; k++) s = s.replace(/\\[a-zA-Z]+\s*\{([^{}]*)\}/g, "$1");
    return s.replace(/\\([%&#_$ {}])/g, "$1").replace(/~/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/[{}]/g, "");
  }
  var isNumOnly = (nodes) => nodes.length === 1 && nodes[0].t === "num" && /^\d+$/.test(nodes[0].v);
  var LOGIC_SYMS = { plus: "or", cdot: "and", oplus: "xor", times: "and" };
  function digitsFitBase(digits, radix) {
    const r = Number(radix);
    if (!Number.isInteger(r) || r < 2 || r > 16) return false;
    const parts = String(digits).split(/[.,]/);
    if (parts.length > 2 || parts.some((p) => !p)) return false;
    return parts.every((p) => [...p.toUpperCase()].every((ch) => {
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
    return GRAMMAR_WORDS.test(s) || GRAMMAR_NAMES.test(s);
  }
  function twins(text) {
    const seen = /* @__PURE__ */ new Set();
    const marked = outsideCode(text.replace(/```[\s\S]*?(?:```|$)/g, " "), (part, line) => markRules(part, /^\s*\|/.test(line)));
    for (const [part] of marked.matchAll(/\$[^$\n]+\$|`[^`\n]+`|^\s*\|.*$/gm)) {
      const bare2 = part.replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}|\\[A-Za-z]+/g, " ");
      for (const [w] of bare2.matchAll(/[A-Za-zÀ-ÿ]+(?![A-Za-zÀ-ÿ0-9.])/g)) {
        if (w.length === 1 || w.length < 5 && /^[A-Za-z]+$/.test(w) && /[a-z]/.test(w) && /[A-Z]/.test(w.slice(1))) for (const c of w) seen.add(c);
      }
    }
    const capitals = [...seen].filter((c) => c >= "A" && c <= "Z"), both = capitals.filter((c) => seen.has(c.toLowerCase()));
    return new Set(both.length > 2 ? capitals : both);
  }
  function mathsOf(text) {
    const all = [];
    replaceMath(fixMath(String(text || "")).replace(/```[\s\S]*?(?:```|$)|`[^`\n]+`/g, " "), (tex) => {
      all.push(tex);
      return "";
    });
    return all;
  }
  function answerCaps(formulas, pairs, logic) {
    const caps = caseLetters(formulas.map((t) => t.replace(/(^|[^A-Za-z\\])e\s*\^/g, "$1 ^").replace(/(\\[,;:! ]|\\frac\s*\{|[\s{})])d(?=\s*[a-z](?![a-z]))/g, "$1 ")));
    if (pairs) for (const c of pairs) caps.add(c);
    for (const t of logic ? [] : formulas) {
      for (const m of t.matchAll(/\\(?:overline|bar)\s*\{?\s*([X-Z])\s*\}?(?![\w']*\s*[A-Z])|\\(?:max|min)\s*(?:\{\s*\})?\s*(Z)(?![A-Za-z])/g)) caps.add(m[1] || m[2]);
    }
    return caps;
  }
  function allCapitals(text, formulas, grammar, logic) {
    const small = /* @__PURE__ */ new Set(), big = /* @__PURE__ */ new Set();
    let capitals = 0;
    const cells = [...text.replace(/```[\s\S]*?(?:```|$)/g, " ").matchAll(/\|\s*([A-Za-z])\s*(?=\|)/g)].map((m) => m[1]);
    const rules = grammar ? [...text.matchAll(/`([^`\n]+)`|^.*(?:→|->).*$/gm)].map((m) => m[1] || m[0].replace(/\$[^$]*\$/g, " ")) : [];
    for (const tex of [...formulas, ...cells, ...rules]) {
      const bare2 = tex.replace(/\\begin\{(?:array|tabular)\}\s*\{[^{}]*\}/g, " ").replace(/\\(?:text[a-z]*|mathrm|operatorname|mbox|mathbb|begin|end)\s*\{[^{}]*\}|\\[A-Za-z]+/g, " ");
      for (const [w] of bare2.matchAll(/[A-Za-zÀ-ÿ]+/g)) {
        if (/^[A-Z]+$/.test(w) && w.length < 5) {
          capitals += w.length;
          for (const c of w) big.add(c);
        } else if (w.length === 1 || !(grammar || /^[a-z]{3,}$/.test(w))) {
          for (const c of w) if (c >= "a" && c <= "z") small.add(c);
        }
      }
    }
    return capitals > 3 && small.size <= (logic ? Math.floor(big.size / 2) : 0);
  }
  function topicsOf(text, course = "") {
    let grammar = isGrammarTopic(text), network = isNetworkTopic(text);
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
    const formulas = mathsOf(text), logic = course === "architecture" ? true : network || course === "reseau" ? STRONG_LOGIC.test(String(text || "")) : isLogicTopic(text);
    return {
      grammar,
      network,
      caps: answerCaps(formulas, grammar ? twins(String(text)) : null, course === "architecture"),
      plain: allCapitals(String(text || ""), formulas, grammar, logic),
      decimals: formulas.some(commaDecimals),
      bits: !network && !grammar && (course === "architecture" || BINARY_WORDS.test(String(text || ""))),
      logic,
      prose: course === "langue" || course === "anglais"
    };
  }
  var GRAMMAR_WORDS = new RegExp("(?:^|[^\\p{L}\\p{N}])(?:grammaires?|grammars?|non[- ]?termina(?:l|ux|ls)|automat(?:es?|on|a)|analyses? (?:lexicales?|syntaxiques?|descendantes?|ascendantes?)|analyseurs? (?:lexica(?:l|ux)|syntaxiques?)|(?:lexical|syntax) analy[sz](?:is|ers?)|pars(?:e|ing) (?:tables?|trees?)|langages? (?:réguliers?|rationnels?|reconnus?|engendrés?)|regular languages?|détermini[sz](?:ation|er)|determini[sz]ation)(?![\\p{L}\\p{N}])", "iu");
  var GRAMMAR_NAMES = /(?:^|[^\p{L}\p{N}])(?:(?:AFDC?|AFN|DFA|NFA|LALR|SLR)(?![\p{L}\p{N}])|LL\(\d\)|S?LR\(\d\)|(?:Premier|Suivant|First|Follow|FIRST|FOLLOW|PREMIER|SUIVANT)\()/u;
  var PLAIN_RULE = /(^\s*(?:[-*+]\s+|\d+[.)]\s+)?|[|:;,(]\s*|\s)([A-Z]'*\s*(?:→|->)\s*)([^;\n`$]{1,120})/;
  var isRuleWord = (t) => /^[A-Za-z0-9'α-ω•·.()[\]+*/=<>|,-]{1,12}$/.test(t) && !/\.\.|\d\.\d/.test(t) && !/[a-z]{3,}/.test(t.replace(/num|then|else|[a-d]{3}/g, "")) && !/^(?:et|ou|le|la|de|du|si|on|en|un|in|to|is|or|of|by|if[a-z]|il|au|ne|se|ce|at|as|we|it)$/.test(t) && !/^\(?(?:\([rR]?\d+\)|S?L[LR]\(\d\))/.test(t);
  function outsideCode(text, fn) {
    return text.split("\n").map((line) => /[→>]/.test(line) ? line.split(/(\$[^$]*\$|`[^`]*`)/).map((part, k) => k % 2 ? part : fn(part, line)).join("") : line).join("\n");
  }
  function markRules(text, inTable) {
    const m = PLAIN_RULE.exec(text);
    if (!m) return text;
    const from = m.index + m[1].length;
    let end = from + m[2].length, tail = "";
    for (const [all, word, space] of m[3].matchAll(/(\S+)(\s*)/g)) {
      const bare2 = word.length > 1 ? word.replace(/[.,:]$/, "") : word;
      if (inTable && bare2.includes("|") || !isRuleWord(bare2)) break;
      tail += bare2 === word ? all : bare2;
      if (bare2 !== word) break;
    }
    tail = tail.trimEnd();
    end += tail.length;
    const rule = tail ? `\`${m[2]}${tail}\`` : text.slice(from, end);
    return text.slice(0, from) + rule + markRules(text.slice(end), inTable);
  }
  function grammarProse(text, L) {
    const g = L.grammar, signs = { "(": g.open, ")": g.close, "[": g.openSquare, "]": g.closeSquare, ...TERMINAL[L.code === "fr" ? "fr" : "en"] };
    const cells = text.replace(/(^|[^\w`$\\])(M\[[A-Z]\w?'*,\s*(?:[^\]\n`]{1,8}|\])\])/gm, (all, pre, cell, at, whole) => {
      const before = whole.slice(whole.lastIndexOf("\n", at) + 1, at).replace(/\\\$|M\[[^\]]*\]/g, "");
      return (before.match(/\$/g) || []).length % 2 || (before.match(/`/g) || []).length % 2 ? all : `${pre}\`${cell}\``;
    });
    return cells.split("\n").map((line) => /^\s*\|?[\s|:-]*$/.test(line) ? line : line.split(/(\$[^$]*\$|`[^`]*`)/).map((part, k, all) => {
      if (k % 2) return part;
      const before = k ? "" : "", after = k < all.length - 1 ? "" : "";
      return markRules(`${before}${part}${after}`, /^\s*\|/.test(line)).replace(/((?:^|[|,:;])\s*)([()[\]*+/])(?=\s*(?:[|,;]|$))/g, (_, pre, c) => pre + signs[c]).replace(/(^|[^\w`])([A-Z]'*)\s*(?:→|->)\s*(?![^`]*`)/g, (_, pre, left) => `${pre}${left} ${g.to} `).replace(/\u0001/g, "");
    }).join("")).join("\n");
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
      ...SET_SIGN.fr,
      "/": "barre oblique",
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
      "}": "accolade fermante"
    },
    en: {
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
      "}": "close brace"
    }
  };
  var POWER_WORDS = /(?:^|[^A-Za-z\\\d.,])[a-d01]\s*\^\s*(?:[a-z]|\{\s*\d*[a-z][^{}]*\})\s*[a-d01]\s*\^\s*(?:[a-z]|\{\s*\d*[a-z][^{}]*\})/;
  var STACK = /^(?=.*[$']|\d+ .*[A-Za-z])(?:\$|[A-Z]\w*'*|[a-z]|id|num|nb|nombre|\d+|[^\w\s$'"]{1,2})(?:\s+(?:\$|[A-Z]\w*'*|[a-z]|id|num|nb|nombre|\d+|[^\w\s$'"]{1,2}))*$/;
  var RULE_CODE = /^(?:\(?\d+[).:]?\s+)?[A-Z]\w*'*\s*(?:→|->)/;
  function grammarCode(code, lang, { dictation, shapes, caps }) {
    const L = getLocale(lang), g = L.grammar, s = code.trim();
    if (s === "acc" && !dictation) return g.accept;
    if (RULE_CODE.test(s)) {
      const at = s.search(/→|->/);
      const items = s.slice(0, at) + s.slice(at).replace(/\{[^{}]*\}|\.{2,}|\d\.\d|[.·]/g, (m) => /^[.·]$/.test(m) ? " • " : m);
      const tex = items.replace(/[{}$%&#_]/g, "\\$&").replace(/→|->/g, " \\to ").replace(/[ελ]/g, (c) => c === "λ" ? " \\lambda " : " \\varepsilon ").replace(/(^|[^\\A-Za-z])((?!to(?![a-z])|[abc]{2,}(?![a-z]))[a-z]{2,})(?![A-Za-z])/g, (_, pre, w) => `${pre}\\text{ ${w} }`);
      return latexToSpeech(tex, lang, { grammar: true, literal: dictation, shapes, caps });
    }
    if (/^M\[[A-Z]\w?'*,\s*(?:[^\]]{1,8}|\])\]$/.test(s)) return latexToSpeech(s.replace(/[$%&#_]/g, "\\$&"), lang, { grammar: true, literal: dictation, shapes, caps });
    if (dictation && /^[a-z]{5,}$/.test(s) && new Set(s).size <= s.length * 0.6) return `${s.toUpperCase().split("").join(" ")},`;
    if (!STACK.test(s)) return null;
    return s.split(/\s+/).map((t) => t === "$" ? g.dollar : /^[A-Za-z]$/.test(t) ? `${caps && caps.has(t) ? `${L.w.capital} ` : ""}${t.toUpperCase()}` : /^[A-Z]\w*'+$/.test(t) ? latexToSpeech(t, lang, { grammar: true, literal: dictation, shapes, caps }) : codeToSpeech(t, lang, { inline: true, dictation, letters: true })).join(" ");
  }
  function writesWords(tex) {
    return GRAMMAR_RULE.test(tex) || KLEENE.test(tex) || POWER_WORDS.test(tex);
  }
  function readChoices(tex, or) {
    let depth = 0;
    return tex.replace(/\\\{|\\\}|\|\s*[uvw]\s*\||\\(?:mid|vert)(?![A-Za-z])|\\?\|/g, (m) => {
      if (m === "\\{") depth++;
      else if (m === "\\}") depth = Math.max(0, depth - 1);
      else if (!depth && !/[uvw]\s*\|$/.test(m)) return or();
      return m;
    });
  }
  var ATTRIBUTE = /(^|[^A-Za-z\\])([A-Z](?:'|_\{?\w+\}?)*|\\(?:text|mathrm)\s*\{\w+\})\s*\.\s*(?:\\(?:text|mathrm|mathit|textit|texttt|operatorname)\s*\{\s*([A-Za-z_]+)\s*\}|([a-z]{2,}))/g;
  var CLOSURE = /(?:\\(?:var)?epsilon(?![A-Za-z])\s*(?:-\s*f|(?:-\s*)?\\(?:text|mathrm|operatorname)\s*\{\s*-?\s*(?:f|fermeture|closure)\s*\})|\\(?:text|mathrm|operatorname)\s*\{\s*ε-(?:f|fermeture|closure)\s*\})\s*\(/;
  function readClosures(tex, name) {
    for (let m; m = CLOSURE.exec(tex); ) {
      let end = m.index + m[0].length, depth = 1;
      for (; end < tex.length && depth; end++) depth += tex[end] === "(" ? 1 : tex[end] === ")" ? -1 : 0;
      if (depth) return tex;
      tex = `${tex.slice(0, m.index)}${name}${tex.slice(m.index + m[0].length, end - 1)}${tex.slice(end)}`;
    }
    return tex;
  }
  var SIGNS_OF_RULE = /(\\text\{[^{}]*\}|\[[^\][]*[A-Za-z0-9]\s*-\s*[A-Za-z0-9][^\][]*\])|[()[\]]/g;
  var ITEMS = /(\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))((?:(?!\\\}|,(?:\s|\\[ ,;:!]|\\q?quad(?![A-Za-z]))*[A-Z](?:'|_\{?\w+\}?)*\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])).)*)/g;
  var LONE_SIGN = /\\(?:text|mathrm|texttt|mathtt|mathbf|textbf)\s*\{\s*([()[\]!;:?,*+=/<>]|\\[&{}$])\s*\}/g;
  var PARSER_NAME = /(\\[A-Za-z]+\s*\{[^{}]*\})|(^|[^\\A-Za-z])((?:[Tt]ransition|[Gg]oto|GOTO|[Aa]ction|ACTION|[Ff]ermeture|[Cc]losure|CLOSURE|[Pp]remier|[Ss]uivant|[Ff]irst|[Ff]ollow|FIRST|FOLLOW))(?=\s*(?:\\left\s*)?[([])/g;
  function readGrammar(tex, L, shapes, writing) {
    const g = L.grammar;
    const word = (w, shape) => ` \\text{ ${shapes && shape ? `${w} (${shape})` : w} } `;
    const sign = (c) => word({ "(": g.open, ")": g.close, "[": g.openSquare, "]": g.closeSquare }[c]);
    const signs = TERMINAL[L.code === "fr" ? "fr" : "en"];
    tex = tex.replace(LONE_SIGN, (_, c) => /^[()[\]]$/.test(c) ? sign(c) : c === "\\$" ? word(g.dollar, g.dollarShape) : word(signs[c.slice(-1)])).replace(/(\\text\s*\{[^{}]*\})|\\&/g, (_, text) => text || word(signs["&"])).replace(PARSER_NAME, (all, text, pre, name) => text ? all : `${pre}\\text{${name}}`);
    const comma = (before) => before.trimEnd().endsWith(word(g.dot, g.dotShape).trim()) ? ` \\text{ ${L.code === "fr" ? ", puis virgule" : ", then comma"} } ` : word(signs[","]);
    const commas = (right, dot = right.indexOf(word(g.dot, g.dotShape))) => right.replace(/,(?=(?:\s|\\[ ,;:!])*[^\s,\\]|\s*\\text)(?![^,]*\\(?:to|(?:long)?rightarrow|l?dots|cdots)(?![A-Za-z]))/g, (all, at, whole) => (
      // (what may follow an item, after its point: only a pause for someone who listens)
      !writing && dot >= 0 && dot < at && !/^,[^,]*[A-Z]/.test(whole.slice(at, at + 80).replace(/\\text\s*\{[^{}]*\}/g, "")) ? all : comma(whole.slice(Math.max(0, at - 80), at))
    ));
    const terminal = (y) => {
      const t = y.trim();
      return /^[()[\]]$/.test(t) ? sign(t) : signs[t] ? word(signs[t]) : /^(?:\\ast|\\times)$/.test(t) ? word(signs["*"]) : writing ? y.replace(/\//g, () => word(signs["/"])) : y.replace(/\//g, () => word(g.or));
    };
    const calculates = /[A-Za-z0-9'}]\s*\.\s*(?:\\(?:text|math\w+|operatorname)|[a-z]{2,})/.test(tex);
    const symbols = (right) => right.replace(/\\text\s*\{[^{}]*\}|\\\{(?:(?!\\\}).)*\\\}|(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))|[:<>!]\s*=|\\[,;:!]|[=/<>!?:;]/g, (all, up) => /^(?:\\|[:<>!]\s*=)/.test(all) && !/^\\ast/.test(all) || up ? all : /^[!?:;]$/.test(all) ? word(signs[all]) : /^[=/<>]$/.test(all) ? calculates ? all : word(signs[all]) : word(g.star));
    const point = (right) => right.replace(/\\text\s*\{[^{}]*\}|\.{2,}|\d\.\d|\\cdot(?![A-Za-z])|·|\S\.\s*$|\./g, (m) => /^(?:\\cdot|[.·])$/.test(m) ? word(g.dot, g.dotShape) : m);
    const ruleSigns = (right) => symbols(commas(point(right))).replace(SIGNS_OF_RULE, (c, text) => text || sign(c));
    let s = tex.replace(/\\\$/g, () => word(g.dollar, g.dollarShape)).replace(/\\(?:text|mathrm|texttt|mathtt|textit|mathit)\s*\{([abc]{2,})\}/g, (_, w) => ` ${w.split("").join(" ")} `).replace(/(^|[^\w.,{}\\])(0[01]{2,})(?![\w.,{])/g, (_, pre, w) => `${pre} ${w.split("").join(" ")} `).replace(/\\bullet(?![A-Za-z])|•/g, () => word(g.dot, g.dotShape)).replace(ATTRIBUTE, (_, pre, of, a, b) => `${pre}${of} \\text{ ${g.dot} ${a || b} } `).replace(/(^|[^A-Za-z\\])M\s*\[([^\][,]+),((?:[^\][]|[\][](?=\s*\]))+)\]/g, (_, pre, x, y) => writing ? `${pre}M ${word(g.openSquare)} ${x}, ${terminal(y)} ${word(g.closeSquare)}` : `${pre}M ${word(g.of)} ${x} ${word(g.and)} ${terminal(y)}`).replace(/(?:\\left\s*)?\[([^\][]*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])[^\][]*),([^\][,]+?)(?:\\right\s*)?\]/g, (_, rule, next) => {
      const inside = rule.replace(ITEMS, (__, to, right) => to + ruleSigns(right));
      return writing ? `${word(g.openSquare)} ${inside}, ${terminal(next)} ${word(g.closeSquare)}` : `${word(g.item)} ${inside} \\text{, ${g.itemWith} } ${terminal(next)}`;
    });
    s = writing ? s.replace(/\\(?:text|mathrm)\s*\{\s*-\s*f\s*\}/g, () => word(g.dashF)) : readClosures(s, word(g.closure));
    if (GRAMMAR_RULE.test(s)) {
      const dotted = /\\bullet|•|\\cdot|\./.test(tex);
      s = s.replace(/(=\s*\\\{(?:(?!\\\}).)*\\\})|\\([{}])/g, (_, set, c) => set || word(signs[c])).replace(/(\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))([\s\S]*)$/, (_, to, right) => to + symbols(point(right))).replace(/^\s*\((\d+)\)/, (_, n) => `\\text{ (${n}) } `).replace(/(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))/g, (all, up) => up ? all : word(g.star)).replace(/\\(?:left|right)(?![A-Za-z])/g, "").replace(SIGNS_OF_RULE, (c, text) => text || sign(c)).replace(/,(?=\s*[^\s,])([^,]*)/g, (all, after, at, whole) => /\\(?:to|(?:long)?rightarrow|l?dots|cdots)(?![A-Za-z])/.test(after) || !writing && dotted ? all : comma(whole.slice(Math.max(0, at - 80), at)) + after).replace(/\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g, () => word(g.to, g.arrow)).replace(/\\(?:mid|vert)(?![A-Za-z])|\\?\|/g, () => word(g.or, g.bar));
    } else {
      if (writesWords(s)) {
        s = readChoices(s, () => word(g.or, g.bar)).replace(/\[([^\][]*)\]/g, (_, set) => `[${set.replace(/([A-Za-z0-9])\s*-\s*([A-Za-z0-9])/g, `$1 \\text{ ${g.range} } $2`)}]`);
      }
      s = s.replace(/\\\{((?:(?!\\\}).)*)\\\}/g, (all, set) => /(?:^|,)\s*(?:[()*+=/<>!?:;-]|\\ast)\s*(?=,|$)/.test(set) ? `\\{${set.replace(/(^|,)(\s*)([()*+=/<>!?:;-]|\\ast)(\s*)(?=,|$)/g, (_, before, x, c, y) => `${before}${x}${terminal(c)}${y}`)}\\}` : all);
      s = s.replace(/\\\}\s*(?:\\(?:mid|vert)(?![A-Za-z])|\\?\|)\s*\\\{/g, () => `\\} ${writing ? word(g.bar) : ","} \\{`).replace(/,\s*([()*+=/<>!?:;,-]|\\ast)\s*(?=\))/g, (_, c) => `, ${terminal(c)}`).replace(/\\\{(?:(?!\\\}).)*\\\}/g, (set) => set.replace(ITEMS, (_, to, right) => to + ruleSigns(right)));
      s = s.replace(/(^\s*M\s[^=]*=\s*[A-Z](?:'|_\{?\w+\}?)*\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z]))(.*)$/, (_, left, right) => left + ruleSigns(right).replace(/(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))/g, (all, up) => up ? all : word(g.star)));
      s = s.replace(/((?:^|[^A-Za-z\\])[A-Z](?:'|_\{?\w+\}?)*\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g, (_, left) => left + word(g.to, g.arrow));
      if (writing) s = s.replace(/\|\s*([uvw])\s*\|/g, (_, w) => `\\text{ ${g.bar} ${w.toUpperCase()} ${g.bar} }`);
      else {
        s = s.replace(/\|\s*([uvw])\s*\|\s*_\s*\{?\s*([A-Za-z0-9])\s*\}?/g, (_, w, a) => word(g.count) + a + word(g.inWord) + w).replace(/\|\s*([uvw])\s*\|/g, (_, w) => word(g.length) + w);
      }
    }
    s = s.replace(/\\(?:Right|Longright)arrow(?![A-Za-z])\s*\^\s*\{?\s*(\*|\\ast|\+)\s*\}?/g, (_, m) => word(m === "+" ? g.derivesPlus : g.derivesStar, g.doubleArrow));
    if (!/=|\\(?:forall|exists|in|neq?|leq?|geq?|land|lor|wedge|vee)(?![A-Za-z])/.test(s)) {
      if (/\\(?:Right|Longright)arrow(?![A-Za-z])/.test(s) && !new RegExp("\\\\(?:text|mathrm)\\s*\\{[^{}]*\\p{L}{4}[^{}]*\\}", "u").test(tex)) {
        s = s.replace(/[A-Z]{2,}\([^()]\)|(\\text\{[^{}]*\})|[()[\]]/g, (c, text) => text || c.length > 1 ? c : sign(c)).replace(/,(?=\s*[^\s,])([^,]*)/g, (all, after) => /\\(?:Right|Longright)arrow|dots/.test(after) ? all : word(SAID[L.code === "fr" ? "fr" : "en"].comma2) + after);
      }
      if (/\\(?:Right|Longright)arrow(?![A-Za-z])/.test(s)) s = s.replace(/(\^\s*\{?\s*)?(?:\*|\\ast(?![A-Za-z]))/g, (all, up) => up ? all : word(g.star));
      s = s.replace(/\\(?:Right|Longright)arrow(?![A-Za-z])/g, () => word(g.derives, g.doubleArrow));
    }
    return s.replace(/\\xrightarrow\s*\{([^{}]*)\}/g, (_, by) => writing ? ` \\text{ ${g.by} } ${by.replace(/,/g, () => word(SAID[L.code === "fr" ? "fr" : "en"].comma2))} \\text{ ${g.towards} } ` : ` \\text{, ${g.by} } ${by} \\text{, ${g.towards} } `);
  }
  var isNum = (nodes, v) => !!nodes && nodes.length === 1 && nodes[0].t === "num" && nodes[0].v === v;
  var isNegOne = (nodes) => !!nodes && nodes.length === 2 && nodes[0].t === "sym" && (nodes[0].k === "minus" || nodes[0].k === "neg") && nodes[1].t === "num" && nodes[1].v === "1";
  var isBracket = (x) => !!x && x.t === "group" && x.open === "[" && x.close === "]" && x.body.length > 0;
  var isBraceComma = (x) => !!x && x.t === "brace" && x.body.length === 1 && x.body[0].t === "punct" && x.body[0].v === ",";
  var isSign = (x) => x.t === "sym" && (x.k === "minus" || x.k === "neg" || x.k === "pm" || x.k === "plus");
  function splitTop(nodes, chars) {
    const parts = [[]];
    for (const x of nodes) {
      if (x.t === "punct" && chars.includes(x.v)) parts.push([]);
      else parts[parts.length - 1].push(x);
    }
    return parts;
  }
  var GLUE = "";
  var ALL_CAPS = "";
  var ALL_CAPS_FIRST = "";
  var CASE_WORD = /^(?:grand|petit|capital|small)$/i;
  var wordsIn = (s) => String(s).split(/[\s\uE0D0]+/).filter((w) => w && !CASE_WORD.test(w)).length;
  function tidy(s) {
    return s.replace(/\s+/g, " ").replace(/\s+([,;.:!?،؛)])/g, "$1").replace(/\(\s+/g, "(").replace(/([,;،؛])(?:\s*[,;،؛])+/g, "$1").replace(/[,;،؛]\s*([.:!?])/g, "$1").replace(/([.:])\s*[,;،؛]/g, "$1").replace(/\.(?:\s*\.)+/g, ".").replace(/^[\s,;،؛]+/, "").replace(/[\s,;،؛]+$/, "").trim();
  }
  var Speaker = class {
    /**
     * caseSet: capitals whose lower-case twin also appears (F and f), said "grand F".
     * quantified: the formula follows "pour tout" / "for all" in the prose, so its first "∈"
     * reads "appartenant à" / "in" rather than a full clause.
     */
    constructor(L, { caseSet = /* @__PURE__ */ new Set(), quantified = false, logic = false, literal = false, shapes = false, words = false, network = false, bits = false, plain = false, glue = false, memory = false } = {}) {
      this.memory = memory;
      this.plain = plain;
      this.glue = glue;
      this.bits = bits;
      this.network = network;
      this.L = L;
      this.caseSet = caseSet;
      this.pendingQuant = quantified;
      this.logic = logic;
      this.words = words;
      this.literal = literal;
      this.shapes = !!shapes && !!L.shapes;
      this.writing = this.literal || this.shapes;
      this.inside = 0;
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
      return this.writing ? `, ${this.w(word)},` : ",";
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
        const closed = isNum(n.sup, "2") || isNum(n.sup, "3") || isNegOne(n.sup) || one && (one.t === "sym" || one.t === "group" || this.bareLetter(one) === "T" || one.t === "id" && one.v === "c");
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
      if (!this.writing) return this.tpl(tplKey, { x });
      const [o, c] = open === "[" ? ["openBracket", "closeBracket"] : ["openParen", "closeParen"];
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
      return this.shapes && this.L.shapes.w[k] || this.w(k);
    }
    tpl(k, vars = {}) {
      const s = this.L.t[k] ?? ENGLISH.t[k] ?? "";
      return s.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
    }
    // Δ and δ: the capital is said ("delta majuscule") to someone who writes, or when both appear
    greek(k, up = false) {
      const name = this.L.greek[k] ?? k;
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
      if (v.length !== 1 || !isLetter(v)) return v;
      const up = v.toUpperCase();
      if (v === up && this.caseSet.has(v)) return `${this.w("capital")} ${up}`;
      return this.plain && v !== up ? `${this.say("small")} ${up}` : up;
    }
    /** What is written in one go (a pair, the arguments of a call, a short fraction): no pause to write inside it. */
    unit(s) {
      if (!this.glue || !s) return s;
      const said = tidy(s), end = /[,;]\s*$/.test(s) ? "," : "";
      return wordsIn(said) <= 12 ? said.replace(/ /g, GLUE) + end : s;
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
      const parts = splitTop(body, ",;");
      return parts.every((p) => p.length && this.isSimple(p));
    }
    hasLooseOperator(body) {
      return body.some((x, i) => x.t === "sym" && (ADDITIVE.has(x.k) && i > 0 || RELATIONS.has(x.k)));
    }
    funcBase(n) {
      if (!n) return null;
      if (n.t === "id") return { letter: n.v, primes: 0, inverse: false };
      if (n.t === "greek") return { letter: "\\" + n.k, primes: 0, inverse: false };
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
      if (!(n.t === "id" && n.v === "V") && !(n.t === "greek" && n.k === "sigma" && !n.up)) return false;
      const random = (x) => !!x && (x.t === "id" && /^[A-Z]$/.test(x.v) || x.t === "script" && random(x.base) || x.t === "accent" && x.body.some(random));
      return group.body.some(random);
    }
    isCall(n, group) {
      if (this.isGrowth(n, group) || this.isMoment(n, group)) return true;
      const info = this.funcBase(n);
      if (!info) return false;
      if (info.primes || info.inverse || info.marked || FUNC_LETTERS.has(info.letter)) return true;
      if (this.isScriptLetter(n)) return true;
      return this.isSimpleContent(group.body) && group.body.length > 0;
    }
    /** A word-like name used as a function: \text{Var}, \mathrm{pgcd}, or capitals typed as PGCD. */
    isNamedFunction(n) {
      if (!n) return false;
      if (n.t === "text") return /^[A-Za-zÀ-ÿ]{2,}$/.test(n.v.trim());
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
          const next = nodes[i + 1];
          const under = next && next.t === "script" && next.sub && next.sub.length === 1 && !next.sup && this.lawName(next.base) === "U" ? next.sub[0] : null;
          const law = under ? "U" : this.lawName(next);
          const g = under || nodes[i + 2];
          if (law && g && g.t === "group" && (g.open === "(" || g.open === "[" || law === "U" && (g.open === "{" || g.open === "⟦" || g.open === "]"))) {
            out.push({ t: "law", letter: law, args: g });
            i += under ? 1 : 2;
            continue;
          }
        }
        if (n.t === "sym" && (n.k === "approx" || n.k === "to")) {
          const next = nodes[i + 1], g = nodes[i + 2];
          const law = next && next.t !== "id" && !(next.t === "font" && !this.isScriptLetter(next) && next.body.length < 2) ? this.lawName(next) : null;
          if (law && g && g.t === "group" && g.open === "(" && this.isLawArgs(g.body, law === "H" ? 3 : 2)) {
            out.push({ t: "law", letter: law, args: g, by: n.k === "to" ? "tendsTo" : prev && prev.t === "law" ? "approxIs" : "approxFollows" });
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
        if (n.t === "sym" && n.k === "colon" && prev && (prev.t === "id" || prev.t === "greek")) {
          const to = nodes.findIndex((x, k) => k > i && x.t === "sym" && x.k === "to");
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
          out.push(sym("yields"));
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
        const nx = nodes[i + 1];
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
      const parts = splitTop(body, ",;");
      if (!parts.length || parts.length > most || parts.some((p) => !p.length)) return false;
      const setLike = (x) => !!x && (x.t === "id" && /^[A-Z]$/.test(x.v) || x.t === "accent" || x.t === "font" && ["mathbb", "Bbb", "mathds", "mathcal", "mathscr"].includes(x.k) || x.t === "script" && setLike(x.base));
      return !parts.some((p) => p.some(setLike));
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
      if (!this.writing) return ",";
      if (x.t === "sqrt") return this.isSimple(x.body) ? `, ${this.w("endRoot")},` : ",";
      return x.sup && x.sup.length && this.isSimple(x.sup) ? `, ${this.w("endExponent")},` : ",";
    }
    /** (5/3)M: a fraction followed by its factor. */
    fractionTimes(list2, i) {
      const f = list2[i], n = list2[i + 1];
      return !!f && f.t === "frac" && !!n && n.t !== "sym" && this.product(f, n) === `, ${this.w("times")}`;
    }
    // the word (if any) to say between two adjacent factors
    joiner(prev, n) {
      const said = this.product(prev, n);
      if (!this.words) return said;
      return said || prev.t === "script" && prev.sup && prev.sup.length && this.isOperand(n) ? "," : "";
    }
    product(prev, n) {
      const endsWithCall = prev.t === "apply" || prev.t === "fnapply" && !!prev.arg;
      const differential = n.t === "id" && n.v === "d" || n.t === "font" && n.body.length === 1 && n.body[0].t === "id" && n.body[0].v === "d";
      if (differential && prev.t === "frac" && this.writing) return ",";
      const bracketed = (x) => x.t === "group" && x.open === "(" && x.body.length === 1 && x.body[0].t === "num";
      if (bracketed(n) && (bracketed(prev) || prev.t === "num") || bracketed(prev) && n.t === "num") return this.w("times");
      if (endsWithCall && !differential && (this.isOperand(n) || n.t === "fnapply")) return this.w("times");
      const big = n.t === "bigop" || n.t === "script" && n.base && n.base.t === "bigop";
      if (big && (this.isOperand(prev) || endsWithCall)) return this.w("times");
      if (prev.t === "script" && this.opensRight(prev) && !differential && (this.isOperand(n) || n.t === "fnapply") && !(n.t === "font" && n.k === "mathrm")) {
        return (this.inside && !this.writing ? "" : this.writing && prev.sup && prev.sup.length ? `${this.endOf(prev)} ` : ", ") + this.w("times");
      }
      if (prev.t === "sym" && prev.k === "factorial" && this.isOperand(n)) return this.w("times");
      if (!this.isOperand(prev) || !this.isOperand(n)) return "";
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
    /** The [5] of M[2][5] or, for someone who writes, of T[i]; not [H₃O⁺] nor an interval. */
    isIndexed(list2, i) {
      const n = list2[i];
      if (!isBracket(n) || !this.isSimpleContent(n.body) || this.isSpecies(n.body[0])) return false;
      let at = i - 1;
      while (at >= 0 && isBracket(list2[at])) at--;
      const name = list2[at];
      if (!name || !(name.t === "id" || name.t === "word" || name.t === "text" && /[A-Za-z]$/.test(name.v) || name.t === "font" && !this.isSpecies(name) || name.t === "script" && name.base && name.base.t === "id")) return false;
      return this.writing || at < i - 1 || isBracket(list2[i + 1]) || name.t === "id" && !/[UCL]/.test(name.v) && splitTop(n.body, ",").length > 1;
    }
    seq(nodes, ctx = {}) {
      const list2 = this.restructure(nodes || []);
      const parts = [];
      let run = 0;
      const capital = (x) => {
        const y = x && x.t === "script" ? x.base : x;
        return y && y.t === "id" && /^[A-Z]$/.test(y.v) ? y.v : "";
      };
      let sum = null;
      let quant = false;
      const isQuant = (x) => !!x && x.t === "sym" && QUANTIFIERS.has(x.k);
      for (let i = 0; i < list2.length; i++) {
        const n = list2[i], prev = list2[i - 1];
        if (n.t === "group" && (n.open === "[" || n.open === "(") && prev && isQuant(list2[i - 2]) && (prev.t === "id" || prev.t === "greek" || prev.t === "script")) {
          const body = this.seq(n.body);
          parts.push(",", this.writing ? this.wrapGroup(n.open, body) : body);
          quant = false;
          continue;
        }
        if (isBraceComma(n) && prev && list2[i + 1] && [prev, list2[i + 1]].every((x) => x.t === "num" || x.t === "id")) {
          parts.push(this.say("comma"));
          continue;
        }
        if (this.isIndexed(list2, i)) {
          parts.push(`${this.w("openBracket")} ${this.arg(n.body)} ${this.w("closeBracket")}${isBracket(list2[i + 1]) ? "" : ","}`);
          continue;
        }
        if (prev) {
          const j = this.joiner(prev, n);
          if (j) parts.push(i > 2 && list2[i - 2].t === "sym" && ADDITIVE.has(list2[i - 2].k) && this.fractionTimes(list2, i - 1) ? j.replace(/^, /, "") : j);
        }
        if (isQuant(n)) quant = true;
        else if (n.t === "punct") quant = false;
        let local = { ...ctx, prev, next: list2[i + 1] };
        const qualifies = n.t === "sym" && (n.k === "in" || n.k === "notin" || ADJ_RELATIONS.has(n.k)) || n.t === "law" && !n.bare;
        if (qualifies && (quant || this.pendingQuant)) {
          local = { ...local, inSetHead: !quant && this.pendingQuant === "let" ? "let" : true };
          quant = false;
          this.pendingQuant = false;
        }
        if (prev && n.t === "sym" && this.endsWithCharge(prev)) parts.push(",");
        if (prev && n.t === "sym" && ADDITIVE.has(n.k) && this.opensRight(prev) && (!this.inside || this.writing)) parts.push(",");
        if (prev && n.t === "sym" && (n.k === "times" || n.k === "cdot" || n.k === "div" || n.k === "over" && this.literal && prev.t === "sqrt") && (prev.t === "sqrt" || prev.t === "script") && this.opensRight(prev) && (!this.inside || this.writing)) parts.push(this.endOf(prev));
        if (this.literal && !this.logic) {
          const big = n.t === "script" && n.base && n.base.t === "bigop" ? n.base.k : n.t === "bigop" ? n.k : "";
          if (big) sum = big === "sum" || big === "prod" ? { at: i, k: big } : null;
          else if (n.t === "sym" && RELATIONS.has(n.k)) sum = null;
          else if (sum && n.t === "sym" && ADDITIVE.has(n.k) && i > sum.at + 1) {
            parts.push(`, ${this.say(sum.k === "sum" ? "endSum" : "endProd")},`);
            sum = null;
          }
        }
        if (i > 0 && n.t === "sym" && ADDITIVE.has(n.k) && this.fractionTimes(list2, i + 1)) parts.push(",");
        const scale = this.isDegreeMark(prev) ? this.bareLetter(n) : null;
        if (scale === "C" || scale === "F") {
          parts.push(scale === "C" ? "Celsius" : "Fahrenheit");
          continue;
        }
        if (n.t === "greek" && n.k === "mu" && !n.up && endsNumber(prev)) {
          const unit = this.bareLetter(list2[i + 1]);
          const said = unit && this.unitWords("µ" + unit, { count: prev.t === "num" ? prev.v : null });
          if (said) {
            parts.push(said);
            i++;
            continue;
          }
        }
        let s = this.node(n, local);
        if (this.logic && this.writing && !this.plain && !this.shapes && n.t === "apply" && n.f.t === "id" && /^[a-z]$/.test(n.f.v)) s = `${this.say("small")} ${s}`;
        if (capital(n)) {
          let to = i + 1;
          while (list2[to - 1].t === "id" && capital(list2[to])) to++;
          const letters = list2.slice(i, to).map(capital);
          if (to - i > 1 && letters.some((c) => this.caseSet.has(c))) {
            if (letters.length > 2 && list2[to - 1].t === "id") {
              parts.push(`${this.say("allCaps")} ${letters.join(" ")}${list2[to] && ["id", "script", "apply"].includes(list2[to].t) ? "," : ""}`);
              i = to - 1;
              continue;
            }
            run = Math.max(run, to);
          }
        }
        if (i < run && capital(n) && !this.caseSet.has(capital(n))) s = `${this.w("capital")} ${s}`;
        if (s) parts.push(s);
      }
      return tidy(parts.join(" "));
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
          return unit || n.v.trim();
        }
        case "law": {
          const parts = splitTop(n.args.body, ",;").map((p) => this.seq(p)).filter(Boolean);
          let args = parts.length > 2 ? `${parts.slice(0, -1).join(", ")} ${this.w("and")} ${parts[parts.length - 1]}` : parts.join(` ${this.w("and")} `);
          let law = n.letter === "B" && parts.length === 1 ? "Bern" : n.letter;
          const inner = n.args.body.length === 1 && n.args.body[0].t === "group" ? n.args.body[0] : n.args;
          if (law === "U" && inner.open !== "(") {
            law = "Uon";
            args = this.group(inner).replace(/,\s*$/, "");
          }
          if (n.bare) return `${n.letter} ${this.tpl(parts.length > 1 ? "lawParams" : "lawParam", { args })},`;
          if (n.by) return `${this.say(n.by)} ${this.tpl("law" + law, { args })},`;
          const verb = !ctx.inSetHead ? "follows" : ctx.inSetHead === "let" && this.L.code === "en" ? "letFollow" : "following";
          return `${this.w(verb)} ${this.tpl("law" + law, { args })},`;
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
          return this.w(ctx.inSet ? "mid" : ctx.inProb ? "given" : "divides");
        case "dbar":
          return this.w("parallel");
        case "brace":
          return this.seq(n.body, ctx.upright ? { upright: true } : {});
        case "frac":
          return this.frac(n, ctx);
        case "binom":
          return this.tpl("binom", { n: this.seq(n.n), k: this.seq(n.k) });
        case "sqrt":
          return this.sqrt(n);
        case "script":
          return this.script(n, ctx);
        case "group":
          return this.group(n, ctx);
        case "accent": {
          if (this.logic && n.k === "bar") {
            const inner = this.seq(n.body);
            if (this.shapes) return (n.body.length > 1 ? this.L.shapes.barMany : this.L.shapes.barOne).replace(/\{x\}/g, inner);
            if (this.literal) {
              const one = n.body.length === 1 ? n.body[0] : null, twice = !!one && one.t === "accent" && one.k === "bar" && one.body.length > 1;
              if (twice) return this.unit(this.say("barTwice").replace("{x}", () => this.seq(one.body)));
              if (!one) return this.unit(this.say("bar").replace("{x}", () => inner));
            }
            const nested = (x) => !!x && (x.t === "accent" && x.k === "bar" && x.body.length > 1 || Array.isArray(x.body) && x.body.some(nested));
            if (n.body.length > 1 && (this.writing || n.body.some(nested))) return `${this.w("not")} ${this.w("openParen")} ${inner} ${this.w("closeParen")},`;
            return n.body.length > 1 ? `${this.w("not")} ${this.tpl("paren", { x: inner })}` : `${this.w("not")} ${inner}${nested(n.body[0]) ? "," : ""}`;
          }
          const letters = n.body.length >= 2 && n.body.every((x) => x.t === "id" && x.v >= "A" && x.v <= "Z");
          if (n.k === "bar" && letters) return this.tpl("segment", { x: this.seq(n.body) });
          if (n.k === "widehat") return letters ? this.tpl("angleOf", { x: this.seq(n.body) }) : this.tpl("hat", { x: this.seq(n.body) });
          if (n.k === "bar" && !this.shapes && n.body.length > 2 && n.body.some((x) => x.t === "sym")) return this.say(this.writing ? "bar" : "barAll").replace("{x}", () => this.seq(n.body));
          return this.tpl(n.k, { x: this.seq(n.body) });
        }
        case "font":
          return this.font(n, ctx);
        case "env":
          return this.env(n);
        case "interval": {
          const key = { OO: "intervalOpen", OC: "intervalLeftOpen", CO: "intervalRightOpen" }[n.kind];
          return this.tpl(key, { a: this.seq(n.a), b: this.seq(n.b) }) + ",";
        }
        case "apply":
          return this.apply(n);
        case "fnapply":
          return this.fnapply(n, ctx);
        case "fn":
          return this.fnapply({ fn: n, arg: null });
        case "bigop":
          return this.bigop(n.k, null, null);
        default:
          return "";
      }
    }
    sym(n, ctx) {
      const k = n.k;
      if (k === "assign") return this.say(k);
      if (k === "towards") return this.L.grammar.towards;
      if (k === "givesBit") return this.L.grammar.to;
      if (this.logic && LOGIC_SYMS[k] && !this.below) return this.shapes && this.L.shapes.w[`logic_${k}`] || this.sw(LOGIC_SYMS[k]);
      if (k === "in" && ctx.inSetHead) return this.sw(ctx.inSetHead === "let" ? "letIn" : "inSetHead");
      if (k === "notin" && ctx.inSetHead) return this.sw("notInSetHead");
      if (ADJ_RELATIONS.has(k) && (ctx.inSetHead || ctx.inProb)) {
        const adj = this.sw(k).replace(/^(?:est|is) /, "");
        return ctx.inSetHead === "let" && this.L.code === "en" ? `be ${adj}` : adj;
      }
      if (k === "mid") return this.sw(ctx.inSet ? "mid" : ctx.inProb ? "given" : "divides");
      if (k === "colon") return ctx.inSet ? this.sw("mid") : ",";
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
    unitWords(text, { force = true, count = null } = {}) {
      if (text == null) return null;
      if (this.memory && String(text).trim() === "K") return "K";
      const units = this.L.units || ENGLISH.units;
      const fr2 = this.L.code === "fr";
      const digits = fr2 ? String(count).replace(",", ".") : String(count).replace(/,/g, "");
      const value = count == null ? NaN : Math.abs(parseFloat(digits));
      const singular = fr2 ? value < 2 : value === 1;
      const squared = (word, plural, fem, inverse) => fr2 ? `${word} ${plural ? fem ? "carrées" : "carrés" : fem ? "carrée" : "carré"}` : inverse ? `${word} squared` : `square ${word}`;
      const cubed = (word, plural, inverse) => fr2 ? `${word} ${plural ? "cubes" : "cube"}` : inverse ? `${word} cubed` : `cubic ${word}`;
      const s = String(text).trim();
      if (!s || !/^[A-Za-zµ°Ω]+(?:\^-?\d+)?(?:[./][A-Za-zµ°Ω]+(?:\^-?\d+)?)*$/.test(s)) return null;
      const compound = /[./^]/.test(s);
      if (!compound && !force) return null;
      const parts = [];
      let per = false;
      for (const raw of s.split(/(?=[./])/)) {
        let piece2 = raw;
        if (piece2[0] === "/") {
          per = true;
          piece2 = piece2.slice(1);
        } else if (piece2[0] === ".") piece2 = piece2.slice(1);
        const m = /^([A-Za-zµ°Ω]+)(?:\^(-?\d+))?$/.exec(piece2);
        if (!m) return null;
        const name = units[m[1]];
        if (!name) return null;
        const power = m[2] ? Number(m[2]) : 1;
        const inverse = power < 0 || per;
        const one = inverse || singular;
        let word = one ? name[1] : name[0];
        const p = Math.abs(power);
        if (p === 2) word = squared(word, !one, !!name[2], inverse);
        else if (p === 3) word = cubed(word, !one, inverse);
        parts.push(inverse ? `${this.w("per")} ${word}` : word);
      }
      return parts.join(" ");
    }
    /** "un demi", "trois quarts", or undefined. */
    namedFraction(n) {
      return isNumOnly(n.n) && isNumOnly(n.d) ? this.L.fractions[n.n[0].v + "/" + n.d[0].v] : void 0;
    }
    frac(n, ctx = {}) {
      const sides = (nodes) => nodes.some((x) => x.t === "sym" && x.k === "over");
      if (this.literal && (sides(n.n) || sides(n.d))) return this.say("overUnder").replace("{n}", () => this.seq(n.n)).replace("{d}", () => this.seq(n.d));
      return this.unit(this.fraction(n, ctx));
    }
    fraction(n, ctx) {
      const d = this.derivative(n);
      if (d) return d;
      const named = this.namedFraction(n);
      if (named) return named;
      const ns = this.seq(n.n, n.n.length === 1 ? { nested: true } : {}), ds = this.seq(n.d, n.d.length === 1 ? { nested: true } : {});
      const nSimple = this.isFracSimple(n.n) && !this.opensToTheRight(n.n), dSimple = this.isFracSimple(n.d);
      const last = n.n[n.n.length - 1];
      const long = ctx.nested || this.writing && n.d.filter((x) => !isSign(x) && x.t !== "text" && !(x.t === "font" && x.k === "mathrm")).length > 1;
      if (nSimple && dSimple && !long) {
        return this.tpl("frac", { n: this.writing && last.t === "sqrt" && this.isSimple(last.body) ? `${ns}, ${this.w("endRoot")},` : this.opensRight(last) ? ns + "," : ns, d: ds });
      }
      if (ctx.nested && nSimple && dSimple) {
        const said = this.tpl("fracLong", { n: ns, d: ds }).replace(`${ns}, `, () => `${ns} `);
        return this.writing ? `${said} ${this.w("endFraction")},` : said;
      }
      if (this.writing) return `${this.tpl("fracLong", { n: ns, d: ds })} ${this.w("endFraction")},`;
      const alone = !ctx.prev || ctx.prev.t === "punct" || ctx.prev.t === "text" || ctx.prev.t === "sym" && RELATIONS.has(ctx.prev.k);
      if (dSimple && alone && !ctx.nested) return this.tpl("fracAllOver", { n: ns, d: ds });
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
      const x = this.arg(n.body);
      const pause = this.closing(n.body, "endRoot");
      if (!n.idx || !n.idx.length || isNum(n.idx, "2")) return this.tpl("sqrt", { x }) + pause;
      if (isNum(n.idx, "3")) return this.tpl("cbrt", { x }) + pause;
      return this.tpl("nroot", { n: this.L.ord(this.seq(n.idx)), x }) + pause;
    }
    script(n, ctx = {}) {
      const base = n.base;
      if (base && base.t === "bigop") return this.bigop(base.k, n.sub, n.sup);
      if (base && base.t === "fn") return this.fnapply({ fn: n, arg: null });
      if (base && (base.t === "bar" || base.t === "group" && base.close === "|" && base.open !== "|")) {
        const x = base.t === "group" ? this.seq(base.body) : "";
        if (n.sub && n.sup) return this.tpl("evalFromTo", { x, a: this.seq(n.sub), b: this.seq(n.sup) });
        if (n.sub && !n.sub.some((y) => y.t === "sym" && y.k === "equals")) return this.tpl("restrictedTo", { x, a: this.seq(n.sub) });
        if (n.sub) return this.tpl("evalAt", { x, a: this.seq(n.sub) });
      }
      let b = "";
      if (base) {
        if (n.sub && isNumOnly(n.sub) && !(n.sup && n.sup.length) && !n.primes) {
          const radix = n.sub[0].v;
          const body = base.t === "group" && base.open === "(" ? base.body.map((x) => isBraceComma(x) ? x.body[0] : x) : base.t === "num" ? [base] : null;
          const digits = body && body.every((x) => x.t === "num" || x.t === "id" && /^[A-Fa-f]$/.test(x.v) || x.t === "punct" && (x.v === "," || x.v === ".")) ? body.map((x) => x.v).join("") : "";
          if (digits && digitsFitBase(digits, radix)) {
            const sep = this.L.code === "fr" ? "virgule" : "point";
            const hexa = (c) => /[A-F]/.test(c) && !this.plain ? `${this.w("capital")} ${c}` : c;
            const said = radix === "10" ? this.L.decimalComma ? digits.replace(".", ",") : digits.replace(",", ".") : digits.toUpperCase().split(/[.,]/).map((p) => this.literal && radix !== "2" ? (p.match(/(.)\1{3,}|./g) || []).map((c, k) => c.length === 1 ? hexa(c) : `, ${c[0] === "0" ? `${k ? `${this.say("then")} ` : ""}${this.say("zeros").replace("{n}", c.length)}` : this.say("runOf").replace("{n}", c.length).replace("{x}", hexa(c[0]))},`).join(" ").replace(/ ,/g, ",").replace(/^, |,$/g, "") : p.split("").join(" ")).join(` ${sep} `);
            return `${said} ${this.tpl("inBase", { b: radix })}`;
          }
        }
        if (base.t === "id" && /^[AC]$/.test(base.v) && n.sub && n.sub.length === 1 && n.sup && n.sup.length === 1 && n.sup[0].t === "id" && (n.sub[0].t === "id" || n.sub[0].t === "num") && !n.primes) {
          return this.combination(n);
        }
        if (base.t === "id" && /^[AC]$/.test(base.v) && n.sub && n.sup && isNumOnly(n.sub) && isNumOnly(n.sup) && !n.primes && Number(n.sup[0].v) <= Number(n.sub[0].v)) {
          return this.combination(n);
        }
        if (base.t === "id" && /^[AC]$/.test(base.v) && n.sub && n.sup && !n.primes && this.isCount(n.sub) && this.isCount(n.sup) && (n.sub.length > 1 || n.sup.length > 1) && !(isNumOnly(n.sub) && Number(n.sub[0].v) < 2)) {
          return this.tpl("belowAbove", { b: this.node(base), s: this.seq(n.sub), e: this.seq(n.sup) });
        }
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
          return this.tpl("evalFromTo", { x: this.writing ? this.wrapGroup("[", x).replace(/,$/, "") : x, a: this.seq(n.sub), b: this.seq(n.sup) });
        }
        const spread = (x) => !!x && (x.t === "frac" && (this.writing || !this.namedFraction(x)) || x.t === "script" && !!x.sup && x.sup.length > 0 || x.t === "sqrt" || x.t === "apply" || x.t === "fnapply");
        const mustBracket = base.t === "group" && (base.open === "(" || base.open === "[") && (base.body.length > 1 || spread(base.body[0])) && (n.sup || n.primes);
        b = mustBracket ? this.group(base, { force: true }) : this.node(base, ctx);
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
        const s = ranked ? this.say("inParens").replace("{x}", () => this.arg(ranked)) : this.indexWord(n.sub) || this.arg(n.sub, { inExp: true });
        this.below--;
        const upright = ctx.upright || base && (base.t === "text" || base.t === "word" || base.t === "font");
        if (upright && isNumOnly(n.sub)) b = `${b} ${s}`;
        else b = this.tpl("sub", { b, s }) + (ranked && this.isSimple(ranked) ? "" : this.closing(n.sub, "endIndex"));
      }
      if (n.sup && n.sup.length) b = this.sup(b, n.sup, base, ctx);
      return b.trim();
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
    /** A_n^p, C_n^p: "C N P" — or, to write it, what is below and what is above. */
    combination(n) {
      const b = this.seq([n.base]), s = this.seq(n.sub), e = this.seq(n.sup);
      return this.writing ? this.tpl("belowAbove", { b, s, e }) : `${b} ${s} ${e}`;
    }
    sup(b, sup, base, ctx = {}) {
      const one = sup.length === 1 ? sup[0] : null;
      const order = this.orderInBrackets(sup);
      const named = order && base ? this.funcBase(base) : null;
      if (named) {
        const k = this.arg(order);
        if (!DERIVED_LETTERS.has(named.letter)) return this.tpl("supInBrackets", { b, k });
        return this.tpl(this.writing ? "nthDerivWritten" : "nthDeriv", { f: b, k });
      }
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
      if (isNum(sup, "2")) return this.tpl(ctx.inExp ? "squaredInExp" : "squared", { b });
      if (isNum(sup, "3")) return this.tpl(ctx.inExp ? "cubedInExp" : "cubed", { b });
      const baseIsNumber = !!base && base.t === "num";
      const letter = base ? this.funcBase(base) : null;
      const upper = letter && letter.letter.length === 1 && letter.letter >= "A" && letter.letter <= "Z";
      const isT = one && (one.t === "id" && one.v === "T" || one.t === "font" && one.body.length === 1 && one.body[0].t === "id" && one.body[0].v === "T");
      if (isT && !baseIsNumber) return `${b} ${this.w("transpose")}`;
      if (isNegOne(sup) && letter && (upper || FUNC_LETTERS.has(letter.letter))) {
        return /^[a-z]$/.test(letter.letter) ? this.tpl("letterInverse", { f: b }) : `${b} ${this.w("inverse")}`;
      }
      const e = this.arg(sup, { inExp: true });
      return this.tpl("power", { b, e }) + this.closing(sup, "endExponent");
    }
    group(n, ctx = {}) {
      const { open, close, body } = n;
      const inner = (extra = {}) => this.arg(body, { ...ctx.inProb ? { inProb: true } : {}, ...extra });
      if (open === "|") {
        if (close !== "|") return inner();
        if (body.length === 1 && body[0].t === "env") return this.tpl("det", { x: this.env(body[0]) });
        const core = body.length === 1 ? body[0].t === "script" || body[0].t === "accent" ? body[0].base || body[0].body[0] : body[0] : null;
        if (core && core.t === "id" && (core.v === "z" || core.v === "w")) return this.tpl("modulus", { x: inner() });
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
        return this.tpl("set", { x: inner({ inSet: true }) }) + ",";
      }
      if (open === "⌊") return this.tpl("floor", { x: inner() }) + (this.closing(body, "endFloor") || ",");
      if (open === "⌈") return this.tpl("ceil", { x: inner() }) + (this.closing(body, "endFloor") || ",");
      if (open !== "(" && open !== "[") return inner();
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
      if (open === "[" && close === "]" && body.length === 1 && this.isSpecies(body[0])) return this.tpl("concentration", { x: inner() });
      if (!(ctx.force && this.writing) && body.length === 1 && body[0].t === "frac" && isNumOnly(body[0].n) && isNumOnly(body[0].d) && this.L.fractions[body[0].n[0].v + "/" + body[0].d[0].v]) return inner();
      const parts = splitTop(body, ",;");
      const mixed = open === "[" !== (close === "]");
      const near = (x) => !!x && x.t === "sym" && (INTERVAL_NEIGHBOURS.has(x.k) || x.k === "times");
      const closedPair = open === "[" && close === "]";
      if (!ctx.force && parts.length === 2 && parts[0].length && parts[1].length && (mixed || closedPair || near(ctx.prev) || near(ctx.next))) {
        const key = open === "[" ? close === "]" ? "intervalClosed" : "intervalRightOpen" : close === "]" ? "intervalLeftOpen" : "intervalOpen";
        return this.unit(this.tpl(key, { a: this.seq(parts[0]), b: this.seq(parts[1]) }) + ",");
      }
      if (body.length === 1 && body[0].t === "env") return inner();
      if (!ctx.force && this.isSimpleContent(body)) {
        if (parts.length >= 2 && parts.some((p) => p.length === 1 && this.isVector(p[0]))) return inner();
        if (parts.length >= 2) {
          return this.unit(this.tpl(parts.length === 2 ? "pair" : parts.length === 3 ? "triple" : "tuple", { x: inner() }));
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
      const inner = this.arg(g.body, ctx);
      const last = g.body[g.body.length - 1];
      if (this.writing && !this.hasLooseOperator(g.body) && last && last.t === "script" && last.sup && last.sup.length) return this.wrapGroup("(", inner);
      if (this.literal && !prob && g.body.some((x) => x.t === "sym" && x.k === "over" || x.t === "frac" && !this.namedFraction(x))) return this.wrapGroup("(", inner);
      if (!this.hasLooseOperator(g.body) || prob) return inner;
      return this.wrapGroup("(", inner, "argParen");
    }
    apply(n) {
      if (n.sup) {
        const x2 = this.apply({ ...n, sup: null }).replace(/[,\s]+$/, "");
        if (this.literal && (isNum(n.sup, "2") || isNum(n.sup, "3"))) return this.unit(this.say(isNum(n.sup, "2") ? "squareOf" : "cubeOf").replace("{x}", () => x2));
        return this.sup(this.tpl("wholeCall", { x: x2 }), n.sup, null);
      }
      const info = this.funcBase(n.f);
      const f = n.f;
      if (this.words && f.t === "script" && f.sup && f.sup.length === 1 && f.sup[0].t === "sym" && /^(?:ast|star|times|plus)$/.test(f.sup[0].k)) return `${this.node(f)}, ${this.node(n.arg)}`;
      if (!this.network && info && !info.primes && !info.inverse && !info.marked && !this.isScriptLetter(f) && /^[A-Z]$/.test(info.letter) && !FUNC_LETTERS.has(info.letter) && splitTop(n.arg.body, ",;").length >= 2 && // (to write it, only numbers are coordinates: C(X, \overline{X}) is a call)
      !(this.literal && splitTop(n.arg.body, ",;").some((p) => p.some((x2) => x2.t === "accent" || x2.t === "id" && /[A-Z]/.test(x2.v))))) {
        return this.unit(this.tpl("point", { p: this.node(n.f), x: this.seq(n.arg.body) }));
      }
      if (f.t === "font" && this.isScriptLetter(f) && f.body.length === 1 && f.body[0].v === "P") {
        return this.tpl("powerSet", { x: this.groupArg(n.arg) });
      }
      if (f.t === "script" && f.sub && f.sub.length && !(f.sup && f.sup.length) && !f.primes && this.bareLetter(f.base) === "P") {
        return `${this.tpl("of", { f: this.node(f.base), x: this.groupArg(n.arg, true) })} ${this.w("given")} ${this.seq(f.sub)},`;
      }
      const fname = f.t === "font" && f.body.every((x2) => x2.t === "id") ? f.body.map((x2) => x2.v).join("") : f.t === "text" ? f.v.trim() : "";
      if (fname === "Re" || fname === "Im") return `${this.w(fname === "Re" ? "re" : "im")} ${this.groupArg(n.arg)}`;
      const prob = !!info && (info.letter === "P" || info.letter === "E");
      const parts = splitTop(n.arg.body, ",;");
      if (this.isNamedFunction(f) && parts.length === 2 && parts.every((p) => p.length && this.isSimple(p))) {
        return this.tpl("of", { f: this.node(f), x: parts.map((p) => this.seq(p)).join(` ${this.w("and")} `) });
      }
      const x = this.groupArg(n.arg, prob);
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
        const at = sub.findIndex((x2) => x2.t === "sym" && x2.k === "to");
        phrase = this.tpl("lim", { v: this.seq(sub.slice(0, at)), a: this.seq(sub.slice(at + 1)) });
        endsWithOf = true;
      } else if (LIMOPS.has(k) && sub && sub.length) {
        phrase = this.tpl("opOver", { op: name, a: this.seq(sub, this.literal ? { inSetHead: true } : {}) });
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
      if ((k === "gcd" || k === "lcm") && single && single.t === "group") {
        const parts = splitTop(single.body, ",;");
        if (parts.length === 2 && parts.every((p) => p.length && this.isSimple(p))) {
          return this.tpl("of", { f: phrase, x: parts.map((p) => this.seq(p)).join(` ${this.w("and")} `) });
        }
      }
      const operated = !!ctx.next && ctx.next.t === "sym" && (ADDITIVE.has(ctx.next.k) || ctx.next.k === "times" || ctx.next.k === "cdot");
      if ((k === "min" || k === "max" || k === "inf" || k === "sup") && !endsWithOf && single && single.t === "group" && single.open !== "[") {
        const parts = splitTop(single.body, ",;");
        if (this.literal && !sub && parts.length > 1 && parts.every((p) => p.length) && !parts.every((p) => this.isSimple(p))) {
          const said = parts.map((p) => this.arg(p).replace(/,$/, ""));
          const x2 = `${said.slice(0, -1).join(", ")}, ${this.w("and")} ${said[said.length - 1]}, ${this.say("endMin").replace("{f}", name.replace(/^(?:le |la |the )/, ""))},`;
          return this.L.code === "fr" ? `${phrase} entre ${x2}` : this.tpl("of", { f: phrase, x: x2 });
        }
        if (parts.length > 1 && parts.every((p) => p.length) && !(this.writing && (operated || !parts.every((p) => this.isSimple(p))))) {
          const said = parts.map((p) => this.arg(p));
          const x2 = `${said.slice(0, -1).join(", ")} ${this.w("and")} ${said[said.length - 1]},`;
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
      if (sub && sub.length) return this.tpl("opOver", { op, a: this.seq(sub, { inSetHead: true }) });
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
    const limit = Math.min(src.length, from + INTERVAL_MAX);
    for (let j = from; j < limit; j++) {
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
  function loneNames(line, L, caps, grammar) {
    return line.replace(new RegExp("([A-Z])→(?=[A-Z](?!\\p{L}))", "gu"), "$1 → ").replace(/(^|[\s({’'])(\*{0,2})([A-Z])(\d{0,2})(?=\*{0,2}(?:[\s:;,)}]|\.?$|\.\s))/g, (all, pre, mark, c, n, at) => {
      const before = line.slice(0, at + pre.length), after = line.slice(at + all.length).replace(/^\*+/, "");
      if (!caps.has(c) || n && !grammar || NAMED_BEFORE.test(before) || before.trimEnd().endsWith(PH_CLOSE) || /\d\s*$/.test(before) || /^\)/.test(after) && !before.includes("(") || /^\.\s/.test(after) && isInitial(line, line.length - after.length, true) || c === "I" && L.code !== "fr" || c === "Y" && /^\s+a\b/.test(after) || c === "A" && (L.code === "fr" ? new RegExp("^\\s+(?:partir|cause|travers|la|les?|l['’]|une?|chaque|noter|savoir|retenir|moins|gauche|droite|faire|rendre|priori|posteriori)(?!\\p{L})", "u").test(after) : new RegExp("^\\s+\\p{L}{2,}", "u").test(after) && !new RegExp("^\\s+(?:is|and|or|gives|to|has|does|sends?|must|can|wins?|beats?)(?!\\p{L})", "u").test(after))) return all;
      return `${pre}${mark}${L.w.capital} ${c}${n ? ` ${n}` : ""}`;
    });
  }
  function caseLetters(texs) {
    const seen = /* @__PURE__ */ new Set();
    for (const tex of texs) {
      const s = String(tex || "").replace(/\\(?:vec|overrightarrow)\s*(?:\{[^{}]*\}|[A-Za-z])/g, " ").replace(/\\begin\{(?:array|tabular)\}\s*\{[^{}]*\}/g, " ").replace(/\\(?:text[a-z]*|mathrm|operatorname|mbox|mathbb|Bbb|mathds|begin|end)\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, " ").replace(/\\[a-zA-Z]+/g, " ");
      for (const m of s.matchAll(/[A-Za-z]/g)) seen.add(m[0]);
    }
    const both = /* @__PURE__ */ new Set();
    for (const c of seen) if (c >= "A" && c <= "Z" && seen.has(c.toLowerCase())) both.add(c);
    const greek = /* @__PURE__ */ new Set();
    for (const tex of texs) {
      for (const m of String(tex || "").matchAll(/\\([A-Za-z]+)/g)) greek.add(GREEK_VARIANTS[m[1]] || m[1]);
      for (const c of String(tex || "")) if (UNICODE_GREEK[c]) greek.add(c === c.toLowerCase() ? UNICODE_GREEK[c] : UNICODE_GREEK[c][0].toUpperCase() + UNICODE_GREEK[c].slice(1));
    }
    for (const k of GREEK2) if (greek.has(k) && greek.has(k[0].toUpperCase() + k.slice(1))) both.add("\\" + k);
    return both;
  }
  var BIT_GROUPS = String.raw`[01]+(?:(?:\\[ ,;:]|~)\s*[01]+)*`;
  var BITS_IN_TEX = new RegExp(String.raw`(^|[^\w.,\\])(\(\s*)?(${BIT_GROUPS})(?:(\{,\}|[.,])(${BIT_GROUPS}))?(?![\d.]|\{,\}|,\d)(\s*\))?(?:\s*_\s*(?:\{\s*\(?(\d+)\)?\s*\}|(\d)))?`, "g");
  function looksBinary(groups, fraction2) {
    const all = groups.join("") + (fraction2 ? fraction2.join("") : ""), ones = all.split("1").length - 1;
    if (fraction2) return ones > 1 && all.length > 5;
    if (/^0/.test(all)) return all.length > 2;
    return ones > 1 && (all.length > 7 && !(groups.length > 1 && /^0+$/.test(groups[groups.length - 1]) && groups.slice(1).every((g) => g.length === 3)) || groups.length > 1 && !/^0+$/.test(groups[groups.length - 1]));
  }
  function sayBinary(groups, lang) {
    const say = SAID[lang];
    const field = (chunks2) => {
      const said = [];
      let run = 0;
      const digit = chunks2[chunks2.length - 1].slice(-1);
      if (chunks2.length > 1) while (chunks2.length && [...chunks2[chunks2.length - 1]].every((c) => c === digit)) run += chunks2.pop().length;
      else {
        const whole = chunks2.pop(), same2 = whole.length - whole.split("").reverse().findIndex((c) => c !== digit);
        run = same2 > whole.length ? whole.length : whole.length - same2;
        if (run < 5) run = 0;
        chunks2 = whole.length < 7 && !run ? [whole] : whole.slice(0, whole.length - run).match(/[01]{1,4}/g) || [];
      }
      if (run && run < 5) {
        for (; run > 0; run -= 4) chunks2.push(digit.repeat(Math.min(4, run)));
        run = 0;
      }
      said.push(...chunks2.map((c) => c.split("").join(" ")));
      if (run) said.push(`${said.length ? `${say.then} ` : ""}${say[digit === "0" ? "zeros" : "ones"].replace("{n}", run)}`);
      return said.join(", ");
    };
    return groups.every((g) => g.length < 5) || groups.length === 1 ? field([...groups]) : groups.map((g) => field([g])).join(" ; ");
  }
  function readBits(tex, L, writing) {
    const lang = L.code === "fr" ? "fr" : "en";
    const cut = (s) => s.split(/[^01]+/).filter(Boolean);
    const one = (s) => looksBinary(cut(s)) ? `\\text{ ${sayBinary(cut(s), lang)} }` : s;
    if (writing) tex = tex.replace(/\(\s*([01])\s*\)(?=(?:\s|\\[ ,;:]|~)*[01])/g, (_, b) => `\\text{ ${SAID[lang].inParens.replace("{x}", b)}, }`);
    if (/gray/i.test(tex)) tex = tex.replace(/\(?((?:[01]|\\[ ,;:]|\s)+)\)?\s*_\s*\{?\s*(?:\\(?:text|mathrm)\s*\{\s*)?(?:code\s+)?(Gray|GRAY)\s*\}?\s*\}?/g, (_, b) => `\\text{ ${sayBinary(cut(b), lang)} ${lang === "fr" ? "en code Gray" : "in Gray code"} }`);
    if (/dots/.test(tex)) tex = tex.replace(/(^|[^\w.,}])([01]{4}(?:(?:\\[ ,;:]|\s)*[01]{4})*)(?:\\[ ,;:]|\s)*\\(?:l?dots|cdots)(?![A-Za-z])\s*([01])(?![\d.,])/g, (_, pre, b, end) => `${pre}\\text{ ${cut(b).map((x) => x.split("").join(" ")).join(", ")}, ${lang === "fr" ? `et ainsi de suite jusqu'au dernier ${end}` : `and so on up to the last ${end}`} }`);
    const out = tex.replace(BITS_IN_TEX, (all, pre, open = "", a, comma, b, close = "", base1, base2) => {
      const base = base1 || base2, two = base === "2";
      if (base && !two) return all;
      const whole = !!open === !!close;
      if (two ? !whole : comma && !(comma !== "," && looksBinary(cut(a), cut(b)))) return comma && comma !== "{,}" ? `${pre}${open}${one(a)}${comma}${one(b)}${close}` : all;
      if (!two && !comma) {
        const said2 = one(a);
        return said2 === a ? all : `${pre}${open}${said2}${close}`;
      }
      const said = [sayBinary(cut(a), lang), ...comma ? [SAID[lang].comma, sayBinary(cut(b), lang)] : []].join(comma && /[^01{},.]/.test(a + b) ? ", " : " ");
      return `${pre}${two ? "" : open}\\text{ ${said}${two ? ` ${L.t.inBase.replace("{b}", "2")}` : ""} }${two ? "" : close}`;
    }).replace(/(^|[^\w([{,.])([01]),M(?![A-Za-z])/g, "$1$2{,}M");
    const wide = /(?:^|[^\w.,}])(0[01]{1,7})(?![\w.,{]|\s*\)?\s*_)/.exec(tex.replace(/\\[,;: ]/g, ""));
    return !wide || /[2-9]/.test(tex.replace(/_\s*(?:\{[^{}]*\}|\d)/g, "")) ? out : out.replace(new RegExp(String.raw`(^|[^\w.,}])([01]{${wide[1].length}})(?![\w.,{]|\s*\)?\s*_)`, "g"), (_, pre, b) => `${pre}\\text{ ${b.split("").join(" ")} }`);
  }
  var BINARY_WORDS = /binaire|mantisse|IEEE ?-?754|virgule flottante|base (?:2|deux|two)\b|compl[ée]ment à (?:1|2|un|deux)|\bbinary\b|mantissa|floating[- ]point|(?:one|two)['’]s complement/i;
  function separateItems(tex, L, words) {
    let s = tex.replace(/(\^\s*(?:\{(?!\s*(?:[23*+]|-\s*1|\\\w+)\s*\})[^{}]*\}|[a-zA-Z14-9]))\s*\/(?!\/)/g, (_, up) => `${up} \\text{, ${L.code === "fr" ? "divisé par" : "divided by"} } `);
    if (!L.decimalComma) return s;
    s = s.replace(/((?:\\mathcal\s*(?:\{\s*N\s*\}|N)|\\sim\s*N)\s*(?:\\left\s*)?\(\s*0)\s*,\s*(?=1\s*(?:\\right\s*)?\))/g, "$1 ; ");
    const oneNumber = (set, before) => {
      const m = /^\s*(-?)\s*(\d+),(\d+)\s*$/.exec(set);
      if (!m || words || !m[1] && m[2] === "0" && m[3] === "1") return false;
      return !!m[1] || /S(?:_\w)?\s*=\s*$/.test(before) || m[2].length !== m[3].length || m[2] === "0" || Number(m[2]) >= Number(m[3]);
    };
    return s.replace(/\\\{((?:(?!\\\}).)*)\\\}/g, (all, set, at, whole) => !/\d,\d/.test(set) || oneNumber(set, whole.slice(0, at)) || /;/.test(set) || /\d,\d+\s*,\s/.test(set) || /,\s+\d+,\d/.test(set) ? all.replace(/(\d),(?=\d)/g, "$1{,}") : `\\{${set.replace(/(\d),(?=\d)/g, "$1, ")}\\}`).replace(/(\\(?:min|max|gcd|lcm)\s*\(\s*\d+),(?=\d+\s*\))/g, "$1, ").replace(/(\\[A-Za-z]+\s*|[A-Za-z\d})])?\[(\d+),(\d+)\]/g, (all, pre = "", a, b) => pre && pre[0] !== "\\" && !/[A-Z}]/.test(pre) ? all : `${pre}[${a}, ${b}]`);
  }
  function latexToSpeech(tex, lang = "en", opts = {}) {
    const L = getLocale(lang);
    const grouped = separateItems(opts.bits ? readBits(String(tex ?? ""), L, !!opts.literal) : String(tex ?? ""), L, !!(opts.grammar || opts.network)).replace(/(\d)(?:\\[,;: ]|\\thinspace|\{\\,\}|~)(?=\d{3}(?!\d))/g, "$1").replace(/([A-Za-z)}\]])\s*\\(?:triangle|bigtriangleup|vartriangle)(?![a-zA-Z])\s*/g, "$1 \\symdiff ");
    const words = !!opts.grammar && writesWords(grouped);
    const commas = L.decimalComma || (opts.decimals ?? commaDecimals(grouped) ? "braces" : false);
    const src = frenchIntervals(opts.network ? networkTex(grouped, lang, { xor: new Speaker(L, { shapes: !!opts.shapes }).sw("xor"), dictation: !!opts.literal, say: (code) => codeToSpeech(code, lang, { inline: true, dictation: !!opts.literal }) }) : opts.grammar ? readGrammar(grouped, L, !!opts.shapes, !!opts.literal || !!opts.shapes) : grouped);
    try {
      const nodes = new Parser(src, commas, lang).parseAll();
      const caseSet = /* @__PURE__ */ new Set([...opts.caseSet || caseLetters([src]), ...opts.caps || []]);
      const logic = !!opts.logic && (/\\(?:overline|bar|oplus|land|lor|neg|lnot)\b/.test(src) || /\\cdot\b/.test(src) && !/\d/.test(src.replace(/_\s*(?:\{[^{}]*\}|\d)/g, " ").replace(/(^|[^\d.,])[01](?![\d.,])/g, "$1")) || !!opts.plain && /\+/.test(src) && /[A-Z]/.test(src) && /^(?:[A-Z\s+=()]|(?:^|[^\d.,])[01](?![\d.,])|_\s*(?:\w|\{\s*(?:\w+|\\text\s*\{\w+\})\s*\})|\\[,;: ])+$/.test(src));
      const said = tidy(new Speaker(L, {
        caseSet,
        quantified: opts.quantified || false,
        logic,
        literal: !!opts.literal,
        shapes: !!opts.shapes,
        words,
        plain: !!opts.plain,
        glue: !!opts.glue,
        memory: !!opts.bits,
        network: !!opts.network,
        bits: !!opts.network && hasBits(grouped) && (/\\oplus|⊕/.test(grouped) ? "all" : true)
      }).seq(nodes));
      return L.code === "fr" ? contractFrench(said) : said;
    } catch {
      return tidy(src.replace(/\\[a-zA-Z]+/g, " ").replace(/[\\{}^_$&~]/g, " "));
    }
  }
  var NODE = String.raw`(?:[A-Z](?:'|_\s*(?:\{\s*\d+\s*\}|\d+))?|\\(?:overline|bar)\s*(?:\{\s*[A-Z](?:_\d)?\s*\}|[A-Z])|\([^()]{1,40}\)(?:\s*\^\s*\{?[+-]\}?)?)`;
  var ARROW_NEXT = new RegExp(String.raw`(^|[^\w\\{}_^])(${NODE})(\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?=\s*${NODE}(?![\w({]))`, "g");
  var NODE_PATH = new RegExp(String.raw`^\s*(${NODE})(?:\s*(?:-|–)\s*${NODE})*\s*(?:-|–)\s*(${NODE})\s*$`);
  var PATH_WORD = new RegExp("(?:^|[^\\p{L}])(?:cycle|cha[iî]ne|chemin|circuit|parcours|trajet|tourn[ée]e|path|chain|route|walk|tour)[^\\p{L}]*(?:\\p{L}+[^\\p{L}]*)?$", "iu");
  function readArrows(tex, L, { writing, before = "", bits }) {
    const say = SAID[L.code === "fr" ? "fr" : "en"], out = tex.trim();
    const path = NODE_PATH.exec(tex);
    if (path && (path[1] === path[2] && out.split(/-|–/).length > 3 || PATH_WORD.test(before))) {
      return tex.replace(/\s*(?:-|–)\s*(?![^(]*\))/g, () => writing ? ` \\text{ ${say.dash} } ` : ", ");
    }
    if (bits) {
      const digits = (b) => `\\text{ ${b.split("").join(" ")} }`;
      if (/(?:\d\s*\\(?:to|(?:long)?rightarrow)(?![A-Za-z])\s*\d+\s*){2}/.test(tex)) return tex.replace(/(\d\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])/g, "$1\\nodeTo ");
      tex = tex.replace(/((?:^|[^\w}.,])[\dA-F]\s*\\(?:to|(?:long)?rightarrow)\s*)([01]{3,4})(?![\d.,{])/g, (_, pre, b) => pre + digits(b)).replace(/(^|[^\w}.,])([01]{3,4})(?=\s*\\(?:to|(?:long)?rightarrow)\s*[\dA-F](?![\w.,{]))/g, (_, pre, b) => pre + digits(b));
    }
    if (bits) tex = tex.replace(/(\d\s*\}?\s*|(?:^|[^A-Za-z\\])[A-F]\s*)\\(?:to|(?:long)?rightarrow)(?![A-Za-z])(?=\s*(?:\d|\([\dA-F]+(?:(?:\{,\}|[.,])[\dA-F]+)?\)\s*_|\\text\{ [01] ))/g, (_, pre) => `${pre}\\givesBit `);
    const read = tex.replace(ARROW_NEXT, (_, pre, node, gap) => `${pre}${node}${gap}\\nodeTo `);
    return writing && read !== tex ? read.replace(/\\(?:left|longleft)arrow(?![A-Za-z])/g, () => `\\text{ ${say.leftArrow} }`) : read;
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
    const next = text[i + 1];
    if (next === void 0 || /\s/.test(next)) return -1;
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
  function replaceMath(text, fn) {
    let out = "", i = 0;
    const n = text.length;
    while (i < n) {
      const c = text[i];
      if (c === "\\") {
        const two = text.substr(i, 2);
        if (two === "\\[" || two === "\\(") {
          const j = text.indexOf(two === "\\[" ? "\\]" : "\\)", i + 2);
          if (j !== -1) {
            out += fn(text.slice(i + 2, j), two === "\\[", out);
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
          out += "$";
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
            out += fn(text.slice(i + 2, j2), true, out);
            i = j2 + 2;
            continue;
          }
          i += 2;
          continue;
        }
        const j = findInlineClose(text, i);
        if (j !== -1) {
          out += fn(text.slice(i + 1, j), false, out);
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
    s = s.replace(/\*(\S(?:[^*]*?\S)?)\*/g, "$1");
    s = s.replace(/(^|[\s(])_(\S(?:[^_]*?\S)?)_(?=[\s).,;:!?]|$)/g, "$1$2");
    s = s.replace(/~~(\S(?:.*?\S)?)~~/g, "$1");
    if (s.includes("|")) {
      if (/^\s*\|.*\|\s*$/.test(s) || (s.match(/\|/g) || []).length >= 2) {
        s = s.replace(/^\s*\|(?:\s*\|)*/, "").replace(/\|\s*$/, "").replace(/\s*\|\s*/g, ", ");
      }
    }
    return s.replace(/\\([*_`#~\[\]()>|-])/g, "$1");
  }
  var STRONG = /\\[a-zA-Z]+|[A-Za-z0-9)\]}]\^|\^\{|_\{|(?:^|[^A-Za-z])[A-Za-z]_[A-Za-z0-9]|[)\]]_[A-Za-z0-9]/;
  var WEAK = /^[A-Za-z0-9+\-*/=<>()[\]{}.,:;|!%^_'\\]+$/;
  var PLAIN_WORD = /^[A-Za-z]{2,}[.,;:!?]?$/;
  var UNIT_TEXT = "[A-Za-zµ°Ω]+(?:\\^-?\\d+)?(?:[./][A-Za-zµ°Ω]+(?:\\^-?\\d+)?)*";
  var UNIT_TOKEN = new RegExp(`^${UNIT_TEXT}$`);
  var LONE_CAPITAL = /^[A-KM-Z]$/;
  function isPlainUnit(token, L) {
    const s = token.replace(/[.,;:!?)]+$/, "");
    if (!UNIT_TOKEN.test(s) || LONE_CAPITAL.test(s)) return false;
    const units = L.units || ENGLISH.units;
    return s.split(/[./]/).every((p) => !!units[p.replace(/\^-?\d+$/, "")]);
  }
  function convertBareLatex(line, lang, opts) {
    return mapBareMath(line, lang, (tex, punct) => " " + latexToSpeech(tex, lang, opts) + punct);
  }
  var OPERATOR_NEXT = /^(?:[-+*/=<>^_,;:|!)\]]|\\(?:times|cdot|div|pm|mp|in|notin|ni|neq?|leq?|geq?|l[te]qslant|geqslant|equiv|approx|sim|simeq|cong|to|mapsto|implies|iff|mid|mod|bmod|wedge|vee|land|lor|cup|cap|setminus|circ|oplus|otimes|(?:long)?(?:left|right|leftright)arrow|(?:Long)?(?:Left|Right|Leftright)arrow|q?quad|ll|gg|subset(?:eq)?|supset(?:eq)?|propto|parallel|perp)(?![A-Za-z]))/;
  function mapBareMath(line, lang, fn) {
    if (!/\\[a-zA-Z]+|[\^_]/.test(line)) return line;
    const L = getLocale(lang);
    line = line.replace(/(\d)\s*[xX]\s*(?=10\s*\^)/g, "$1 × ");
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
    const mathy = (t) => !t.includes(PH_OPEN) && (STRONG.test(t) || WEAK.test(t) && !PLAIN_WORD.test(t));
    const unitAfterNumber = (k) => {
      const before = toks[k - 1] && isSpace(toks[k - 1]) ? toks[k - 2] : toks[k - 1];
      return !!before && /\d\)?$/.test(before) && isPlainUnit(toks[k], L);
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
          if (STRONG.test(toks[j])) strong = true;
        }
        j++;
      }
      const run = toks.slice(i, lastMathy + 1).join("");
      if (strong) {
        const m = /^(.*?)([.,;:!?]*)$/s.exec(run);
        out += fn(m[1], m[2]);
      } else out += run;
      i = lastMathy + 1;
    }
    return out;
  }
  function replacePlainSymbols(line, sp, lang) {
    let s = line;
    const word = (k) => ` ${sp.sw(k)} `;
    const power = (e) => {
      if (e === "2") return sp.tpl("squared", { b: "" }).trim();
      if (e === "3") return sp.tpl("cubed", { b: "" }).trim();
      return sp.tpl("power", { b: "", e: e.replace(/^-/, sp.w("neg") + " ") }).trim();
    };
    s = s.replace(new RegExp(`(\\d+(?:[.,]\\d+)?|${PH_CLOSE})(\\s*)(${UNIT_TEXT})(?=$|[\\s,;:!?)]|\\.(?:\\s|$))`, "g"), (m, num, gap, u) => {
      if (LONE_CAPITAL.test(u) || !gap && (num === PH_CLOSE || u.length === 1)) return m;
      const said = sp.unitWords(u, { force: true, count: num === PH_CLOSE ? null : num });
      return said ? `${num} ${said}` : m;
    });
    s = s.replace(/<=>|<->/g, word("iff")).replace(/=>/g, word("implies")).replace(/->/g, word("to")).replace(/<=/g, word("le")).replace(/>=/g, word("ge")).replace(/!=/g, word("ne"));
    s = s.replace(/([0-9A-Za-z)\]])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]+)/g, (_, b, sup) => `${b} ${power([...sup].map((c) => SUP_DIGITS[c]).join(""))} `);
    s = s.replace(/([0-9A-Za-z)\]])\^\(?(-?\d+|[A-Za-z])\)?/g, (_, b, e) => `${b} ${power(e)} `);
    s = s.replace(/√\s*\(?([0-9A-Za-z.,]+)\)?/g, (_, x) => ` ${sp.tpl("sqrt", { x })} `).replace(/√/g, ` ${sp.tpl("sqrt", { x: "" })} `);
    s = s.replace(/[½⅓⅔¼¾]/g, (c) => ` ${sp.L.fractions[VULGAR[c]] || VULGAR[c].replace("/", ` ${sp.w("over")} `)} `);
    s = s.replace(/[∑∏∫∬∭∮⋃⋂]/g, (c) => ` ${sp.tpl("opOf", { op: sp.op(BIGOP_CH[c]) })} `);
    s = s.replace(/(\d)\s*[·⋅∙]\s*(?=\d)/g, `$1 ${sp.w("times")} `).replace(/[·⋅∙]/g, " ");
    s = s.replace(/∃\s*!/g, word("existsOne"));
    s = s.replace(/[×÷±∓≤≥⩽⩾≠≈≃≡∼≅∝≪≫→⟶←⟵↔⇒⟹⇐⇔⟺↦∈∉∋⊂⊆⊃⊇∪∩∖∅∀∃∄¬∧∨⊕⊗∞∂∇∴∵∠△∥⊥∣∤ℏℓ∘−°]/g, (c) => word(SYM_CH[c]));
    if (!/^el\b/i.test(lang || "")) {
      s = s.replace(
        /(^|[^\u0370-\u03FF])([\u0391-\u03A9\u03B1-\u03C9ϕϵϑµ])(?![\u0370-\u03FF])/g,
        (m, pre, g) => UNICODE_GREEK[g] ? `${pre} ${sp.greek(UNICODE_GREEK[g], g !== g.toLowerCase())} ` : m
      );
    }
    s = s.replace(/[ℝℕℤℚℂ]/g, (c) => NUMBER_SETS[c]);
    s = s.replace(/\s?=\s?/g, word("equals"));
    s = s.replace(/([0-9A-Za-z)\]])\s*\+\s*(?=[0-9A-Za-z(\[])/g, `$1 ${sp.w("plus")} `);
    s = s.replace(/([0-9A-Za-z)\]])\s*\*\s*(?=[0-9A-Za-z(\[])/g, `$1 ${sp.w("times")} `);
    s = s.replace(/(\d)\s+-\s+(?=\d)/g, `$1 ${sp.w("minus")} `);
    s = s.replace(/ < /g, word("lt")).replace(/ > /g, word("gt"));
    return s;
  }
  var MULTIPLICITY = /(^|[\s("'«[—–-])([`$]?)(\d{1,4}|n)\.\.(\*|\d{1,4}|n)\2(?=$|[\s)"'»\],;:.!?—–-])/gm;
  var QUANT_PROSE = /(?:^|[^A-Za-zÀ-ÿ])(?:pour tout(?:es?)?|pour une?|pour|avec|for some|quel(?:le)?s? que soi(?:en)?t|soi(?:en)?t|il existe(?: une?)?(?: unique)?|for (?:all|every|any|each)|for|with|there exists?(?: an?)?(?: unique)?|let)\s*$/i;
  function dedupeVectors(s) {
    return s.replace(/(^|[^\p{L}])((?:case|cellule|arc|arête|couple|paire|point|cell|edge|pair)\s+)(?:le\uE0D0couple|the\uE0D0pair)\uE0D0(?=-?\d)/giu, "$1$2").replace(/(le|the)\uE0D0(couple|pair)\uE0D0(?!-?\d)/g, "$1 $2 ").replace(/\b(vecteurs?|vectors?)\s+(?:vecteur|vector)\s+/gi, "$1 ").replace(/\b(vecteurs|vectors)\b([^.;:!?]*)/gi, (_, head, rest) => head + rest.replace(/(\s*(?:,|\bet\b|\band\b)\s+)(?:vecteur|vector)\s+/gi, "$1")).replace(/\b(angle|segment|ensemble|matrice|tableau|système)\s+(?:l'|le\s+|la\s+)\1\b/gi, "$1").replace(/(^|[^\p{L}])((?:cases?|cellules?|arcs?|arêtes?|couples?|paires?|points?|cells?|edges?|pairs?)\s+)(?:le couple|the pair)\s+([^.;:!?]*)/giu, (_, pre, head, rest) => pre + head + rest.replace(/((?:^|[\s,])(?:et|ou|and|or|puis|then)\s+)(?:le couple|the pair)\s+/gi, "$1")).replace(/\b(tout|chaque|aucun)\s+le couple\b/gi, "$1 couple").replace(/\b(for all|for every|for each|every|each|any)\s+the pair\b/gi, (_, w) => /all/i.test(w) ? "for all pairs" : `${w} pair`).replace(/\bintervalle\s+l'intervalle\b/gi, "intervalle").replace(/\b(angle|segment|set|matrix|table|system)\s+(?:the\s+)?\1\b/gi, "$1").replace(/\binterval\s+the\s+((?:closed|open)\s+)?interval\b/gi, "$1interval");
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
  var WORD_THEN_TERM = new RegExp("(^|[^\\p{L}])(\\p{L}{4,40})([*_]?\\s{0,3}\\()([*_])([A-Za-z]{4,40})\\4(?=\\s{0,3}[),;])", "gu");
  var bare = (w) => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function sameSound(term, word) {
    const a = bare(term), b = bare(word), key = (w) => w.replace(/z/g, "s").replace(/(.)\1/g, "$1");
    if (key(a) !== key(b) || term.toLowerCase() === word.toLowerCase()) return "";
    const pairs = (w) => (w.match(/(.)\1/g) || []).map((p) => p[0].toUpperCase());
    const more = pairs(a).filter((c) => !pairs(b).includes(c)).map((c) => `deux ${c}`);
    const less = pairs(b).filter((c) => !pairs(a).includes(c)).map((c) => `un seul ${c}`);
    const z = a.includes("z") && !b.includes("z") ? ["un Z"] : [];
    const how = [...more, ...less, ...z].join(" et ");
    return `, en anglais${how ? ` avec ${how}` : ""}`;
  }
  var BOLD = "";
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
    return line.replace(/\*\*([\p{L}'’ -]{1,60})([.,;:!?]?)\*\*(?!\*)(\s{0,3}:)?/gu, (all, words, sign, colon, at) => {
      const group = words.trim();
      if (!new RegExp("\\p{L}", "u").test(group) || group.split(/\s+/).length > 4) return all;
      if ((colon || sign === ":") && new RegExp("^[\\s>*+•-]*(?:\\p{L}\\)|\\d+[.)])?\\s*$", "u").test(line.slice(0, at))) return all;
      return `${BOLD}${group.split(/\s+/).join(GLUE)}${BOLD_END}${sign}${colon || ""}`;
    });
  }
  var JOIN = "";
  var ENGLISH_TERM = /(^|[^*_\p{L}\p{N}\\])([*_])([A-Za-z](?:[A-Za-z0-9'’+#./ -]{0,58}[A-Za-z0-9+#])?)\2(?![*_\p{L}\p{N}])/gu;
  function toSpeakable(input, lang = "en", options = {}) {
    return speakable(input, lang, options).split(GLUE).join(" ").replace(BOLD_MARKS, "");
  }
  function speakable(input, lang, { dictation = false, logic, grammar, network, caps, plain, decimals, bits, prose = false, codeVoice = "answer", shapes = false, termVoice, breaks = false } = {}) {
    if (input == null) return "";
    const L = getLocale(lang);
    const stash = [];
    const keep = (s) => {
      stash.push(s);
      return PH_OPEN + String.fromCharCode(PH_BASE + stash.length - 1) + PH_CLOSE;
    };
    const voices = codeVoice;
    const topics = topicsOf(input);
    caps = caps || topics.caps;
    plain = dictation && (plain ?? topics.plain);
    if (dictation) caps = /* @__PURE__ */ new Set([...[...caps].filter((c) => c[0] === "\\"), ...plain ? "" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ"]);
    const sp = new Speaker(L, { shapes, literal: dictation, plain });
    decimals = decimals ?? topics.decimals;
    bits = bits ?? topics.bits;
    const net = network ?? topics.network, letters = grammar ?? topics.grammar, logical = logic ?? topics.logic;
    let text = fixMath(String(input).replace(/\r\n?/g, "\n"));
    text = text.replace(/```([^\n`]*)\n?([\s\S]*?)(?:```|$)/g, (_, info, body) => {
      let language = info.trim();
      if (!body.trim() || /\s/.test(language)) {
        body = language + (body ? `
${body}` : "");
        language = "";
      }
      const said = net && /^(?:text|txt|plaintext)?$/i.test(language) && networkBlock(body, lang, L.code === "fr" ? "retour à la ligne" : "new line") || codeToSpeech(body, lang, { language, dictation, voices, breaks });
      return said ? `
${keep(said)}
` : "\n";
    });
    text = text.replace(MULTIPLICITY, (_, pre, mark, a, b) => pre + (dictation ? keep(codeToSpeech(`${a}..${b}`, lang, { inline: true, dictation, voices })) : sp.tpl("multiplicity", { a: a === "n" ? "N" : a, b: b === "*" ? sp.w("many") : b === "n" ? "N" : b })));
    if (letters) text = grammarProse(text, L);
    const noted = /* @__PURE__ */ new Set();
    text = text.replace(/``(?!`)((?:[^`\n]|`(?!`))+)``(?!`)|`([^`\n]+)`/g, (all, wide, one, at, whole) => {
      const code = one || wide.replace(/^ (.*\S.*) $/, "$1"), after = whole.slice(at + all.length, at + all.length + 20);
      return keep(net && (networkCode(code, lang, { dictation, after }) || "").replace(/ /g, dictation && /^[01 ]{1,24}$/.test(code) ? GLUE : " ") || letters && grammarCode(code, lang, { dictation, shapes, caps }) || /⊕/.test(code) && /^[\w\s⊕=()'.+]+$/.test(code) && latexToSpeech(code.replace(/⊕/g, " \\oplus "), lang, { network: net, logic: !net, literal: dictation, shapes, plain, glue: dictation, ...dictation ? { caseSet: caps } : {} }) || (dictation ? dictatedCode(code, lang, { voices, letters, noted, after }).replace(/ /g, GLUE).split(BREAK).join(" ") : codeToSpeech(code, lang, { inline: true, voices, letters, noted }).replace(/, sans accent$/, "$&" + (/^\s*[\p{L}\p{N}(]/u.test(after) ? "," : ""))));
    });
    const fragments = [];
    replaceMath(text, (tex) => {
      fragments.push(tex);
      return "";
    });
    const caseSet = new Set([...caseLetters(fragments).values()].filter((c) => !plain || c[0] === "\\").concat([...caps]));
    text = replaceMath(text, (tex, display, before) => {
      const q = QUANT_PROSE.exec(before.replace(/[*_\s]+$/, " "));
      const quantified = q ? /\blet\s*$/i.test(q[0]) ? "let" : true : false;
      const corner = logical && /^\s*([A-Z](?:[A-Z\s]|_\d)*)\\(?:backslash|setminus)\s*([A-Z](?:[A-Z\s]|_\d)*)$/.exec(tex);
      if (corner) return ` ${keep(SAID[L.code === "fr" ? "fr" : "en"].rowsCols.replace("{a}", latexToSpeech(corner[1], lang, dictation ? { caps, literal: true } : {})).replace("{b}", latexToSpeech(corner[2], lang, dictation ? { caps, literal: true } : {})))} `;
      if (!letters && !shapes) tex = readArrows(tex, L, { writing: dictation, before, bits });
      let said = latexToSpeech(tex, lang, { caseSet, quantified, logic: logical, grammar: letters, caps, decimals, bits, network: net, literal: dictation, shapes, plain, glue: dictation });
      if (!said) return " ";
      if (/^\s*(?:\\(?:leq?|geq?|leqslant|geqslant|lt|gt)(?![A-Za-z])|[<>≤≥])/.test(tex)) {
        said = said.replace(/^(?:est|is) /, "");
        if (/^\s*(?:\\[a-z]+|\S)\s*$/.test(tex)) said = said.replace(/ (?:à|to)$/, "");
      }
      if (L.code === "fr" && !display && /(?:^|[^\p{L}])(?:de|à)\s*$/iu.test(before.slice(-40)) && /^(?:les?|vecteur|une?)\b/.test(said)) said = JOIN + said;
      return display ? `
${keep(said)}
` : ` ${keep(said)} `;
    });
    if (dictation && !prose && !plain && caps && caps.size) text = text.split("\n").map((l) => l.includes("|") ? l : loneNames(l, L, caps, letters)).join("\n");
    if (dictation && L.code === "fr") {
      text = text.replace(TERM_THEN_WORD, (all, mark, term, open, word) => `${mark}${term}${mark}${sameSound(term, word)}${open}${word}`).replace(WORD_THEN_TERM, (all, pre, word, open, mark, term) => `${pre}${word}${open}${mark}${term}${mark}${sameSound(term, word)}`);
    }
    text = text.replace(/(\S)[ \u00a0]*›[ \u00a0]*(?=\S)/g, (_, pre) => `${pre}, ${L.code === "fr" ? "puis" : "then"} `);
    const termsInEnglish = termVoice ? termVoice === "english" : voices === "mixed" || voices === "english";
    if (termsInEnglish && L.code === "fr") {
      text = text.replace(ENGLISH_TERM, (all, pre, mark, term) => term.split(/\s+/).length <= 6 && !looksFrench(term) ? `${pre}${keep(`${VOICE.en}${term}${VOICE.fr}`)}` : all);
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
      text = text.replace(/\{([^{}\n]*)\}/g, (all, set) => /(?:^|,)\s*[()$]\s*(?=,|$)/.test(set) ? `{${set.replace(/(^|,)\s*([()$])\s*(?=,|$)/g, (_, before, c) => `${before} ${c === "(" ? L.grammar.open : c === ")" ? L.grammar.close : L.grammar.dollar}`)}}` : all);
    }
    if (bits) {
      text = text.replace(/(^|[^\p{L}\p{N}_.,/:-])([01]{4,}(?: [01]{4,})*)(?![\p{L}\p{N}_/:-]|[.,]\d)/gu, (all, pre, s) => looksBinary(s.split(" ")) ? `${pre}${keep(sayBinary(s.split(" "), L.code === "fr" ? "fr" : "en"))}` : all);
    }
    const sayWords = SAID[L.code === "fr" ? "fr" : "en"];
    text = dictation ? text.replace(/\uE0E0([^\uE0E1]*)[–—-]\uE0E1/g, `$1${sayWords.dash}`) : text.replace(/^.*\uE0E0.*$/gm, (row) => row.replace(/\uE0E0[^\uE0E1]*\uE0E1[ \t]*[;|]?/g, "").replace(/ : *$/, ""));
    text = text.replace(/(^|[^\p{L}])((?:[kKMGT]?(?:bits?|octets?|bytes?)))\/s(?![\p{L}\p{N}])/gu, `$1$2 ${sayWords.perSecond}`);
    if (dictation) {
      text = text.replace(/\.[ \u00a0]+(?=[\p{Lu}\d])/gu, (all, at, whole) => isShortened(whole, at) || isInitial(whole, at, true, prose) ? `.${GLUE}` : all).replace(/(^|[^\p{L}\p{N}\])])\[\s?(?:…|\.\.\.)\s?\]/gmu, `$1, ${sayWords.cutOut},`);
      if (prose) text = text.split("\n").map(markBold).join("\n");
      text = text.replace(/([\d$\uE001]\s+)(ET|OU|XOR|AND|OR)(?=\s+[\d$\uE000])/g, (_, pre, op) => `${pre}${op === "XOR" ? op : sayWords.logical.replace("{x}", op)}`);
      text = text.replace(/«\s*([^«»\n]+?)\s*»/g, `${sayWords.openQuote} $1 ${sayWords.closeQuote}`).replace(/(^|[\s(:])["“]([^"“”\n]+)["”](?=$|[\s).,;:!?])/gm, `$1${sayWords.openQuote} $2 ${sayWords.closeQuote}`).replace(new RegExp("(^|[\\s,(])\\[(?!(?:Entr[ée]e|Enter|Ctrl|Alt|Shift|Maj|Tab|[EÉ]chap|Esc|Suppr|Del|Espace|Space|sic)\\b)(\\p{L}[\\p{L}’' -]{2,40})\\](?![([\\p{L}])", "gmu"), `$1$2, ${sayWords.fill},`).replace(new RegExp(`(, ${sayWords.fill}),(?=\\s*(?:$|[.!?;:]))`, "gm"), "$1");
    }
    text = text.replace(/([=∈∉⊂⊆∪∩:|;,]\s*)\{([^{}\n]*\S[^{}\n]*)\}/g, (_, pre, set) => {
      const items = set.trim().replace(/(^|,)\s*([-+*/])\s*(?=,|$)/g, (__, before, op) => `${before} ${SET_SIGN[L.code === "fr" ? "fr" : "en"][op]}`);
      return `${pre}${L.t.set.replace("{x}", () => items.trim())}`;
    });
    text = text.replace(COMPARED, (_, pre, all) => pre + all.replace(/\s*([<>])(=?)\s*/g, (__, c, eq) => ` ${sp.w(eq ? c === "<" ? "le" : "ge" : c === "<" ? "lt" : "gt")} `));
    const lines = [];
    for (const raw of text.split("\n")) {
      let line = stripMarkdownLine(raw);
      line = expandAbbreviations(line, L.code);
      line = line.replace(CODE_IN_PROSE, (_, pre, code) => {
        const trail = /[.,;:!?]+$/.exec(code);
        const core = trail ? code.slice(0, -trail[0].length) : code;
        return `${pre}${keep(codeToSpeech(core, lang, { inline: true, dictation, voices, noted }))}${trail ? trail[0] : ""}`;
      });
      line = convertBareLatex(line, lang, { caseSet, decimals, bits, literal: dictation, logic: logical, shapes, plain, glue: dictation });
      line = replacePlainSymbols(line, sp, lang);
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
    out = dedupeVectors(out);
    return out.replace(/\s+/g, " ").replace(/\s+([,;.:!?،؛)])/g, "$1").replace(/\(\s+/g, "(").replace(/([,;،؛])(?:\s*[,;،؛])+/g, "$1").replace(/[,;،؛]\s*([.!?])/g, "$1").replace(/([.!?:])\s*[,;،؛]/g, "$1").replace(/([!?])\s*\./g, "$1").replace(/:\s*\./g, ":").replace(/\.(?:\s*\.)+/g, ".").trim();
  }
  function splitSpoken(text, max = 300) {
    const s = String(text || "").trim();
    if (!s) return [];
    const len = (x) => stripVoices(x).length;
    if (len(s) <= max) return [s];
    const parts = [];
    const re = /[.!?]\s+/g;
    let start = 0, m;
    while (m = re.exec(s)) {
      parts.push(s.slice(start, m.index + 1));
      start = m.index + m[0].length;
    }
    if (start < s.length) parts.push(s.slice(start));
    for (let k = 0; max >= 100 && k < parts.length; k++) {
      if (len(parts[k]) <= max) continue;
      const soft = [...parts[k].slice(0, max).matchAll(/[;:,]\s+/g)].map((x) => x.index + 1);
      const best = [/;/, /[:,]/].map((mark) => soft.filter((at) => mark.test(parts[k][at - 1])).pop() || 0).find((at) => at > max / 3);
      if (best) parts.splice(k, 1, parts[k].slice(0, best), parts[k].slice(best).trim());
    }
    const out = [];
    let cur = "";
    for (const p of parts) {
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
        "("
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
  var CUT_AFTER = ["fermez la parenthèse", "fermez le crochet", "close parenthesis", "close bracket"];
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
    [/ flèche vers la (gauche|droite)/g, ` flèche${GLUE}vers${GLUE}la${GLUE}$1`],
    [/ (en|in) (base \d+|code Gray|Gray code)(?![\w,.]\w)/g, (_, a, b) => ` ${a}${GLUE}${b.replace(" ", GLUE)}`],
    [/ point (d'exclamation|d'interrogation)/g, ` point${GLUE}$1`],
    // C P I, spelled: one name
    [/(^|\s)([A-Z](?: [A-Z]){1,4})(?=[\s,;:.]|$)/g, (_, pre, name) => pre + name.split(" ").join(GLUE)],
    [/(^|[\s\uE0D0])(le|the) (couple|pair|triplet|triple) (?=\S)/g, `$1$2${GLUE}$3${GLUE}`],
    [/(^|[\s\uE0D0])(crochet|parenth[eè]se) (ouvrante?|fermante?)(?=[\s,;:.\uE0D0]|$)/g, `$1$2${GLUE}$3`],
    // an item [C → c • C, c/d], (x, L B): short enough to be heard whole
    [/(^|[\s\uE0D0'’])(crochet\uE0D0ouvrant (?:(?!crochet)[^;.]){1,110}crochet\uE0D0fermant|parenth[eè]se\uE0D0ouvrante (?:(?!parenth)[^;.]){1,60}parenth[eè]se\uE0D0fermante|open square bracket (?:(?!square)[^;.]){1,110}close square bracket|open parenthesis (?:(?!parenth)[^;.]){1,60}close parenthesis)/g, (_, pre, x) => pre + x.replace(/ /g, GLUE)],
    [/(^|\s)(signe) (?=[ée]gal|inf|sup)/g, `$1$2${GLUE}`],
    [/ (vers|to) (?=\d(?:[\s\uE0D0]\d)+)/g, ` $1${GLUE}`],
    [/ (supérieur|inférieur) ou égal à (?=\S)/g, `${GLUE}$1${GLUE}ou${GLUE}égal${GLUE}à${GLUE}`],
    [/ (greater|less) than or equal to (?=\S)/g, `${GLUE}$1${GLUE}than${GLUE}or${GLUE}equal${GLUE}to${GLUE}`],
    [/ to the power of (?=\S)/g, `${GLUE}to${GLUE}the${GLUE}power${GLUE}of${GLUE}`],
    [/ (de|from) (\d+|[A-Z]) (à|to) (?=(?:\d+|[A-Z])(?![\p{L}\d]))/gu, ` $1${GLUE}$2${GLUE}$3${GLUE}`],
    [/ (sur|over) (?=(?:(?:grand|capital) [A-Z]|\d+|[A-Z])(?![\p{L}\d]))/gu, `${GLUE}$1${GLUE}`],
    [/ (moins|minus|negative) (?=\d)/g, ` $1${GLUE}`],
    [new RegExp("(^|[\\s\\uE0D0'’])(grand|petit|capital|small) (?=\\p{L}(?!\\p{L}))", "giu"), `$1$2${GLUE}`],
    [/ (indice|puissance|sub|sup|exposant|superscript) (?=\S)/g, `${GLUE}$1${GLUE}`],
    [/ au (carré|cube)(?=[\s,;:.\uE0D0]|$)/g, `${GLUE}au${GLUE}$1`],
    [/ (squared|cubed|prime|seconde)(?=[\s,;:.\uE0D0]|$)/g, `${GLUE}$1`],
    [/(^|[\s\uE0D0])([\dD]) (?=[\dA-Z](?![\p{L}\d]))/gu, `$1$2${GLUE}`],
    [/(^|[\s\uE0D0])([\dD]) (?=[\dA-Z](?![\p{L}\d]))/gu, `$1$2${GLUE}`]
  ];
  function cutLong(words, lang, max) {
    const upTo = [0];
    for (const w of words) upTo.push(upTo[upTo.length - 1] + wordsIn(w));
    const total = upTo[words.length];
    if (total <= max || words.length < 2) return [words];
    const tiers = CUT_BEFORE[lang === "fr" ? "fr" : "en"];
    const lower = words.map((w) => stripVoices(w).toLowerCase().replace(/[,;:.]+$/, ""));
    const opens = (w) => !!w && w.startsWith("(") && !SHAPE_START.test(w);
    const phraseAt = (i, phrase) => phrase.split(" ").every((x, k) => x === "(" ? opens(lower[i + k]) : lower[i + k] === x);
    const closesBefore = (i) => CUT_AFTER.some((p) => {
      const n = p.split(" ").length;
      return i - n >= 0 && phraseAt(i - n, p);
    });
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
    let at = -1;
    for (const [t, list2] of tiers.entries()) {
      at = nearest((i) => list2.some((p) => phraseAt(i, p)) || t === 0 && closesBefore(i));
      if (at > 0) break;
    }
    if (at < 0) at = nearest((i) => !NO_END.has(lower[i - 1]));
    if (at < 0) {
      for (let i = 1; i < words.length; i++) if (at < 0 || off(i) < off(at)) at = i;
    }
    return [...cutLong(words.slice(0, at), lang, max), ...cutLong(words.slice(at), lang, max)];
  }
  function dictationGroups(text, lang = "en", max = 10) {
    const out = [];
    const said = TOGETHER.reduce((s, [re, by]) => s.replace(re, by), String(text || ""));
    for (const sentence of splitSpoken(said, 1)) {
      let cur = [];
      const flush = () => {
        if (cur.length) out.push(cur.join(" "));
        cur = [];
      };
      for (const clause of sentence.match(/(?:[^,;:]|[,:](?=\d)|[,;:](?=\uE0D0))+[,;:]?/g) || [sentence]) {
        let words = clause.trim().split(/\s+/).filter(Boolean);
        if (!words.length) continue;
        if (cur.length && cur.length < 3 && !/[,;:]$/.test(cur[cur.length - 1]) && wordsIn(clause) > max) {
          words = [...cur, ...words];
          cur = [];
        }
        if (cur.length && wordsIn(cur.join(" ")) + wordsIn(clause) > max) flush();
        if (wordsIn(clause) > max) {
          for (const piece2 of cutLong(words, lang, max)) out.push(piece2.join(" "));
          continue;
        }
        cur.push(...words);
      }
      flush();
    }
    return out.map((group) => group.split(GLUE).join(" "));
  }
  function writingPause(text, { code = false, mathShare = 0 } = {}) {
    const words = String(text || "").split(/\s+/).filter(Boolean).length;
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
  var TABLE_RULE = /^\s*\|(?:\s*:?-{2,}:?\s*\|)+\s*$/;
  var ARROW2 = String.raw`(?:→|->|\\(?:long)?rightarrow(?![A-Za-z])|\\to(?![A-Za-z]))`;
  var STAR = String.raw`\\?(?:\*|ast(?![A-Za-z]))`;
  var STATE_COLUMN = /[ée]tat|state|δ|\\delta|\b(?:AF[DN]|[DN]FA)\b|^$/i;
  var STATE_MARKS = [
    ["start", new RegExp(String.raw`^\$\s*${ARROW2}\s*\$\s*|^${ARROW2}\s*`), ""],
    ["start", new RegExp(String.raw`^\$\s*${ARROW2}\s*`), "$"],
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
    const reader = readRows();
    return (md, lang, options = {}) => {
      const line = lines(md, options);
      if (line === null) {
        if (!md) reader(md, lang, options);
        return "";
      }
      return line + read(md, lang, options);
    };
    function read(md, lang, options) {
      const said = reader(md, lang, options);
      if (!options.dictation) return said;
      const first = allCaps === void 0;
      if (first && /[A-Z]/.test(mathsOf(md).join(" ").replace(/\\(?:text[a-z]*|mathrm|operatorname)\s*\{[^{}]*\}|\\[A-Za-z]+/g, " "))) allCaps = !!options.plain;
      return allCaps ? (first ? ALL_CAPS_FIRST : ALL_CAPS) + said : said;
    }
  }
  var PARAGRAPH = "";
  var NEW_LINE = "";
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
      const said = on && dictation && gap && before && prose ? gap > 1 && after ? PARAGRAPH : NEW_LINE : "";
      gap = 0;
      return said;
    };
  }
  var ROW_NAME = /^\**(?:\$[^$]{1,60}\$|`[A-Za-z]['′]*`|[A-Z]{1,2}['′]*\d*|\d{1,4}|[01](?: [01]){1,3})\**$/;
  var TOTAL_ROW = /^\**(?:sous-)?(?:total|totaux|somme|sum|totals)(?![\p{L}])/iu;
  function readRows() {
    let head = null, body = false;
    let bitColumns = [false, false], letters = /* @__PURE__ */ new Set();
    return (md, lang, { grammar = false, caps, plain = false, dictation = false } = {}) => {
      const say = SAID[String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en"];
      if (dictation) caps = new Set(plain ? "" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
      if (caps && caps.size && /^\s*\|/.test(md)) md = md.replace(/(\|\s*)([A-Z])(?=\s*\|)/g, (all, pre, c) => caps.has(c) ? `${pre}$${c}$` : all);
      if (/^\s*\|/.test(md)) md = md.replace(/(\|\s*)(?:\\([*^_~\\])|([*^_~]))(?=\s*\|)/g, (_, pre, a, b) => `${pre}\`${a || b}\``);
      let cells = rowCells(md);
      if (!cells) {
        head = null;
        body = false;
        bitColumns = [false, false];
        letters = /* @__PURE__ */ new Set();
        return md;
      }
      if (dictation && !TABLE_RULE.test(md)) {
        const now = writtenCells(cells).map((c) => grammar ? c.replace(/(\$|`)\s*\/\s*(?=[$`])/g, (_, end) => `${end}, ${say.sameCell}, `) : c);
        if (now.some((c, k) => c !== cells[k])) {
          cells = now;
          md = `| ${now.join(" | ")} |`;
        }
      }
      if (TABLE_RULE.test(md)) {
        body = !!head;
        return md;
      }
      if (!head && dictation && cells.length > 2) {
        head = cells;
        return cells.map((c) => c || say.none).join(" ; ");
      }
      if (!head) {
        head = cells;
        return cells.some((c) => /\\(?:backslash|setminus)/.test(c) || /[,\s]/.test(c.replace(/\$[^$]*\$/g, "x"))) ? cells.filter(Boolean).join(" ; ") : md;
      }
      if (!body) return md;
      const signs = !grammar && (cells.some((c) => /^(?:\$?\+\$?|\$-\$)$/.test(c)) || /signe|\bsign\b|[A-Za-z]['’′]?\([xtn]\)/i.test(cells[0]) && cells.some((c) => c === "-"));
      if (signs) {
        md = md.replace(/\|\s*([-–−+])\s*(?=\|)/g, (_, c) => `| $${c === "+" ? "+" : "-"}$ `);
        cells = rowCells(md);
      }
      const first = grammar && STATE_COLUMN.test(head[0]) ? stateName(cells[0], getLocale(lang).grammar) : cells[0];
      const rest = cells.slice(1).map((c, k) => grammar && k === 0 && c && head[1] && STATE_COLUMN.test(head[1]) ? stateName(c, getLocale(lang).grammar) : c);
      const dash = (c) => !signs && /^[-–—]$/.test(c);
      const empty = (c) => !c || !signs && EMPTY_CELL.test(c);
      const gaps = rest.map(empty);
      const filled = gaps.lastIndexOf(false);
      const few = gaps.filter(Boolean).length * 2 <= rest.length;
      const label = (x) => dictation && rest.length > 1 && ROW_NAME.test(x) ? say.row.replace("{x}", () => x) : x;
      if (dictation && rest.length > 1 && few && filled >= 0 && !empty(first) && !TOTAL_ROW.test(first) && !rest.some((c) => SEVERAL.test(c.replace(/\$[^$]*\$/g, "")))) {
        const last = rest.length - 1 - filled;
        return `${label(first)} : ${[...rest.slice(0, filled + 1).map((c, k) => dash(c) ? `${c}` : gaps[k] ? say.none : c), ...last ? [last > 1 ? say.restNone : say.none] : []].join(" ; ")}`;
      }
      const named = dictation && rest.length > 1 && TOTAL_ROW.test(first) || gaps.slice(0, filled + 1).includes(true) || gaps.filter(Boolean).length * 2 > rest.length || rest.length > 1 && rest.some((c) => SEVERAL.test(c.replace(/\$[^$]*\$/g, "")));
      if (!named) return first === cells[0] && rest[0] === cells[1] && !gaps.includes(true) ? md : `| ${[first, ...rest.map((c, k) => dash(c) ? `${c}` : gaps[k] ? "" : c).filter(Boolean)].join(" | ")} |`;
      const said = rest.map((c, k) => dash(c) ? `${head[k + 1] ? `${head[k + 1]}, ` : ""}${c}` : gaps[k] ? "" : head[k + 1] ? `${head[k + 1]}, ${c}` : c).filter(Boolean).join(" ; ");
      return empty(first) ? said : said ? `${label(first)} : ${said}` : first;
    };
    function writtenCells(cells) {
      cells.forEach((c, k) => {
        if (/^0[01]{1,3}$/.test(c)) bitColumns[k && 1] = true;
      });
      const list2 = /^[A-Z](?:\s*[,;-]\s*[A-Z])*$/;
      for (const c of cells) if (list2.test(c)) for (const x of c.match(/[A-Z]/g)) letters.add(x);
      return cells.map((c, k) => !k && bitColumns[1] && /^[A-Z]{1,3}\s*\\\\?\s*[A-Z]{1,3}$/.test(c) ? `$${c.replace(/\s*\\\\?\s*/, " \\backslash ")}$` : bitColumns[k && 1] && /^[01]{2,4}$/.test(c) ? c.split("").join(" ") : /^[A-Z]{2}$/.test(c) && letters.has(c[0]) && letters.has(c[1]) ? `$${c[0]}\\ ${c[1]}$` : list2.test(c) && c.length > 1 && !c.includes("-") ? c.replace(/[A-Z]/g, "$$$&$$") : c);
    }
  }
  function spokenParts(md, lang, options = {}) {
    const line = String(md || "")[0];
    if (line === PARAGRAPH || line === NEW_LINE) {
      const said = SAID[String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en"][line === PARAGRAPH ? "paragraph" : "newLine"];
      const parts2 = spokenParts(md.slice(1), lang, options);
      return parts2.length ? [{ text: said, slow: true, pause: 1 }, ...parts2] : parts2;
    }
    const mark = String(md || "")[0], plain = mark === ALL_CAPS || mark === ALL_CAPS_FIRST;
    const parts = partsOf(plain ? md.slice(1) : md, lang, { ...options, plain });
    const text = SAID[String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en"].allCapsNote;
    return mark === ALL_CAPS_FIRST && parts.length ? [{ text, slow: true, pause: 1.5 }, ...parts] : parts;
  }
  function partsOf(md, lang, { dictation = false, logic, grammar, network, caps, plain, decimals, bits, prose, codeVoice = "answer", shapes = false, termVoice } = {}) {
    const drawing = umlSpeech(md, lang, { dictation, voices: codeVoice });
    if (drawing) {
      return drawing.flatMap((step) => {
        const parts2 = spokenParts(step, lang, { dictation: false, codeVoice, shapes, termVoice });
        const text = parts2.map((p) => p.text).join(" ");
        const one = { text, slow: dictation, pause: dictation ? writingPause(text, {}) : 0 };
        if (parts2.some((p) => p.segments)) one.segments = parts2.flatMap((p) => p.segments || [{ text: p.text, lang: String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en" }]);
        return one;
      });
    }
    md = fixMath(md);
    const said = speakable(md, lang, { dictation, logic, grammar, network, caps, plain, decimals, bits, prose, codeVoice, shapes, termVoice, breaks: dictation });
    const base = String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en";
    let parts;
    if (!dictation) parts = splitSpoken(said, 300).map((text) => ({ text, slow: false, pause: 0 }));
    else if (/^\s*```/.test(String(md || ""))) {
      parts = splitSpoken(said.split(GLUE).join(" "), 1).flatMap((line) => line.split(BREAK)).map((t) => t.trim()).filter(Boolean).map((text) => ({ text, slow: true, pause: writingPause(stripVoices(text), { code: true }) }));
    } else {
      const mathShare = mathShareOf(md);
      parts = dictationGroups(said, lang).flatMap((group) => {
        const text = group.replace(BOLD_MARKS, ""), one = { text, slow: true, pause: writingPause(stripVoices(text), { mathShare }) };
        if (text === group) return [one];
        return [one, ...(group.match(/\uE0E2[^\uE0E2\uE0E3]+\uE0E3/g) || []).map((w) => {
          const letters = spelled(w.slice(1, -1), base);
          return { text: letters, slow: true, pause: writingPause(letters, { code: true }) };
        })];
      });
    }
    if (!/[]/.test(said)) return parts;
    const voiced = voiceSegments(parts.map((p) => p.text), base);
    return parts.map((p, k) => voiced[k].segments ? { ...p, text: voiced[k].text, segments: voiced[k].segments } : { ...p, text: voiced[k].text });
  }
  function umlSpeech(md, lang, how) {
    const source = umlSource(md);
    const model = source && parseUml(source);
    if (!model) return null;
    const base = String(lang || "").toLowerCase().startsWith("fr") ? "fr" : "en";
    const signs = (t) => t.replace(/`(\w+|\*)\.\.(\w+|\*)`/g, (_, a, b) => `${a} ${base === "fr" ? "point point" : "dot dot"} ${b === "*" ? star : b}`).replace(/`\*`/g, star);
    const star = base === "fr" ? "étoile" : "star";
    return [umlIntro(model, base), ...umlSteps(model, base, { ...how, spoken: true }).map((s) => signs(s.text))];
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
      rules: [
        'Each question is its lines of calculation: the formula, the values put into it, the result. Usually one to four lines. Name an event or a variable only when it is used: "$A$ : « les deux boules sont rouges »".',
        "Notation: $\\text{Card}(A)$, $\\overline{A}$, $P(A \\mid B)$ (never $P_B(A)$), $C_n^p$, $A_n^p$, $X(\\Omega)$, $E(X)$, $V(X)$, $\\sigma(X)$, $F_X$, $f_X$. Statistics: $N$ the total, $n_i$, $N_i$ cumulative counts, $f_i$, $F_i$ cumulative frequencies, $c_i$ class centre, $a_i$ width, $d_i = \\frac{n_i}{a_i}$, $\\overline{X}$, $Mo$, $Me$, $Q_1$, $Q_3$, $EI = Q_3 - Q_1$, $C_v = \\frac{\\sigma_X}{|\\overline{X}|}$; classes $[a ; b[$. If the sheet writes one of them differently, write it as the sheet does.",
        "The exact fraction first, then the decimal (a comma in a French answer, a point in an English one): up to 4 decimals for a probability, 2 for a statistic, and an exact decimal as it is ($0{,}032$, not $0{,}0320$). Keep the exact values inside the calculation and round only the result.",
        "Median and quartiles of a list or of counts: the value at rank $N/4$ and $3N/4$, the first $x_i$ whose cumulative count reaches it (no average); the median of an even number of values is the mean of the values at ranks $N/2$ and $N/2 + 1$. Classes: linear interpolation, $Me = BI + \\frac{N/2 - N_{\\text{préc}}}{n_{Me}} \\times a_{Me}$, the same with $N/4$ and $3N/4$. If the sheet gives another method, use that one.",
        "Modal class: the largest density $d_i$ when the widths differ, not the largest count. $Mo = BI + \\frac{L_1}{L_1 + L_2} \\times a$, $L_1$ and $L_2$ being the differences of density with the class before and the class after.",
        "Variance with $\\frac{1}{N}$, never $\\frac{1}{N-1}$: $V = \\frac{1}{N}\\sum n_i x_i^2 - \\overline{X}^2$, with the mean not rounded. $C_v$: homogeneous under 15 %, very spread above 30 %. An interpretation is one short sentence, only where the sheet asks for it or asks to comment.",
        'A usual law: its name with its parameters and the reason in a few words ("$X \\sim \\mathcal{B}(10 ; 0{,}2)$ (10 tirages indépendants, avec remise)"), $P(X = k)$ with the numbers in it, then $E(X)$ and $V(X)$ at once from the formulas of the law. Its formulas and properties are never demonstrated, unless the question says "montrer" or "démontrer". Discrete: $\\mathcal{U}\\{1, \\ldots, n\\}$, $\\text{Bern}(p)$, $\\mathcal{B}(n ; p)$, $\\mathcal{G}(p)$ with $P(X = k) = (1-p)^{k-1}p$ for $k \\geq 1$, $\\mathcal{H}(N ; K ; n)$ (draws without replacement, $K$ good ones out of $N$), $\\mathcal{P}(\\lambda)$ ($\\lambda$ in proportion to the duration), which replaces $\\mathcal{B}(n ; p)$ with $\\lambda = np$ when $n$ is large and $p$ small: only when the sheet asks for the approximation or gives its table, and then with $\\approx$, never $=$. Asked for "la loi de X": also $X(\\Omega)$ and $P(X = k)$. If the sheet writes $\\leadsto$, $\\text{Bin}$, $\\text{Poiss}$ or $\\text{Var}$, write the same.',
        "Any other discrete variable: $X(\\Omega)$, the calculation of each probability, the law in a table with the sum checked, $E(X) = \\sum x_i P(X = x_i)$, $V(X) = E(X^2) - E(X)^2$. A new variable ($Y = 2X + 1$, $Z = X^2$): its values, then its table; $E(aX + b) = aE(X) + b$, $V(aX + b) = a^2V(X)$.",
        "$F_X(x) = P(X \\leq x)$ is written with cases, from 0 to 1; for a discrete variable it is a staircase, each step closed on the left. $P(a < X \\leq b) = F_X(b) - F_X(a)$.",
        "A continuous variable: the constant from $\\int f_X = 1$, $F_X$ by integration in three cases, then $P(a \\leq X \\leq b) = F_X(b) - F_X(a)$. Uniform $\\mathcal{U}([a ; b])$ and exponential $\\mathcal{E}(\\lambda)$ (a mean of 10 is $\\lambda = 0{,}1$): $f_X$, $F_X$, $E(X)$ and $V(X)$ at once from their formulas. Normal $\\mathcal{N}(\\mu, \\sigma^2)$: the second parameter is the variance; $z$ calculated from $x$ with 2 decimals; $z$ read from a probability as the table gives it ($1{,}645$ for $0{,}95$, $1{,}96$ for $0{,}975$); the table $\\Phi(z)$, $\\Phi(-z) = 1 - \\Phi(z)$, no continuity correction.",
        'Draws: say the type in brackets (simultaneous: $C_n^p$; one after the other without replacement: $A_n^p$ or the branches of the tree; with replacement: $n^p$, independent draws). Conditional probabilities: total probability and Bayes written with the system of events. Independent: $P(A \\cap B) = P(A) \\times P(B)$; incompatible: $A \\cap B = \\varnothing$; compare, then conclude in one short sentence ("donc $A$ et $B$ sont indépendants").',
        "A frequency table is a table with the total $N$ in its last row."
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
      compute: true,
      material: true,
      rules: [
        "Words of the course, unless the sheet uses others: Premier, Suivant, décaler, réduire, transition, axiome; the table entries `d5`, `r2`, `acc`. Terminals, words, stacks and the end marker in backticks in tables, stacks and sentences: `id`, `aab$`, `$`; inside a LaTeX rule, item or set they are written `\\text{id}`, `+`, `\\$`. A conflict cell holds both entries with a slash: `d5` / `r2`. The → before an initial state and the ε of a table header or a diagram are plain characters. A grammar rule in LaTeX, one per line: $E \\to E + T \\mid T$, the empty word $\\varepsilon$; the point of an item is $\\bullet$. In a table, one production per cell, and never a bare | or a bare dollar. The words and table headers written in French in these rules stay in French, not in italics; the rule about English terms is for the other terms.",
        'Regular expression: `(a|b)*abb`, with | * + ?, then one short line for what each part stands for. Before you write it, test it on the shortest words that belong and on words that do not, the empty word included. "Montrer que le langage est régulier": the expression (or the automaton), then the conclusion.',
        "Automaton (AFN, AFD): the transition table, one row per state, the initial state marked → and each final state marked *, $\\varnothing$ where there is no transition. When the sheet asks for the automaton, its graph too, in a ```plantuml block: @startuml, `[*] --> A` for the initial state, `state C <<final>>` for each final state, `A --> B : a, b` for an arrow, `A --> A : a` for a loop, @enduml. The table and the graph must agree.",
        "Thompson: the states numbered, every ε-transition written. AFN to AFD, one line per calculation: $A = \\varepsilon\\text{-f}(\\{0\\}) = \\{0, 1, 3\\}$, then $\\varepsilon\\text{-f}(\\text{trans}(A, a)) = \\varepsilon\\text{-f}(\\{2\\}) = \\{2\\} = B$ for each state and each symbol, until no new set appears; then the table, then the graph. A state is final when its set holds a final state of the AFN. Minimization: first remove the states never reached and complete the AFD (a sink state if one is missing); $P_0$ = final | non-final states, $P_1$, … with what separates the states, until two partitions are equal; then the merged table. Simulation of a word: the set of states after each symbol, accepted if the last one holds a final state.",
        "Derivation: one replacement per step, with $\\Rightarrow$, always the leftmost (gauche) or always the rightmost (droite) non-terminal; a syntax tree is an indented text tree in a code block. Ambiguous: one word with two different trees, or two leftmost derivations, written out. Left recursion or a conflict in a table does not prove ambiguity; a table without conflict proves that the grammar is not ambiguous. Left recursion: $A \\to A\\alpha \\mid \\beta$ becomes $A \\to \\beta A'$, $A' \\to \\alpha A' \\mid \\varepsilon$, the indirect one too; then left factoring.",
        "Premier and Suivant: one table, a row per non-terminal, repeated until nothing changes. $\\varepsilon$ is never in Suivant, `$` is never in Premier and is in Suivant of the axiom. For $A \\to \\alpha B \\beta$: Premier(β) without ε goes into Suivant(B), and Suivant(A) as well when β is empty or can give ε.",
        'LL(1): $A \\to \\alpha$ goes in the cells $M[A, a]$ for each $a$ in Premier(α), and for each $a$ in Suivant(A) when α can give ε; an empty cell is an error. LL(1) if no cell holds two rules; if not, name the cell and its rules. Analysis of a word: Pile | Entrée | Action, the stack with `$` at the bottom on the left and its top on the right, one action per row (the production used, "dépiler `a`"), down to accepter or erreur.',
        "LR: the augmented grammar numbered from 0 (0: $S' \\to S$). $I_0$ is the closure of $S' \\to \\bullet S$; then $I_1 = \\text{transition}(I_0, S)$, … for every symbol after a point, each set complete with its closure, a set already found used again under its number. One table: État | Actions (terminals and `$`) | Successeurs (non-terminals). `dN` shifts to state N, `rN` reduces by rule N, `acc` for $S' \\to S \\bullet$ under `$`. LR(0) reduces in all the columns of the Actions; SLR(1) only under the terminals of Suivant of the left side. When the sheet asks for both: the LR(0) table, then for SLR(1) first the Suivant of each left side that is reduced, then the complete SLR(1) table; only the changed rows when the sheet asks just for the difference. Two entries in a cell: a conflict (décaler/réduire or réduire/réduire), named with its state and its symbol; none: the grammar is LR(0), or SLR(1). LR(1) and LALR(1) only when the sheet names them.",
        "Analysis of a word by an LR table: Pile | Entrée | Action, the stack as `0 a 3 S 4`. A reduction by $A \\to \\beta$ takes off as many pairs as β has symbols, then puts A and the successor of the state now on top. Check each row against the table before you write the next one.",
        "Semantic analysis: a table Production | Règle sémantique ($E \\to E_1 + T$, $E.\\text{val} = E_1.\\text{val} + T.\\text{val}$). Synthesized: from the children (or the node's own inherited attributes, or the lexer); inherited: from the parent or the siblings. S-attribuée: synthesized only; L-attribuée: each inherited attribute uses only inherited attributes of the parent and any attributes, synthesized or inherited, of the siblings on its left. The value of an expression: the decorated tree, from the leaves to the root. An abstract tree (AST) keeps operators and operands only. A dependency graph with a cycle cannot be evaluated.",
        "Intermediate code: postfix (`a b + c *`); three-address code, one operator per line, `t1 = b * c`, `if a < b goto L1`, labels; quadruples No | Op | Arg1 | Arg2 | Résultat (`uminus` for the unary minus); triplets without the result, a line used as `(0)`. An array element: offset = index × size of an element, address = base + offset. Optimization: one change at a time with its name (common subexpression, dead code, loop invariant, induction variable), then the final code. Target code: the machine of the sheet; when it writes `op source, destination`, `ADD R1, R0` leaves the result in R0; cost of an instruction = 1 + 1 for each operand that is a constant or a memory address (`*R0` counts 0, unless the sheet says otherwise), then the total.",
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
      material: false,
      rules: [
        'A formula is given as it is typed, in backticks, with the cell it goes in: "`C2` : `=SI(B2>=10;"Admis";"Ajourné")`, recopier jusqu\'à `C20`". With several formulas in the same question: a table with the cell and the formula. Always say in which cell a formula goes.',
        "French Excel when the sheet is in French: French function names (SI, SOMME, MOYENNE, NB.SI, SOMME.SI, RECHERCHEV, RECHERCHEX, INDEX, EQUIV, SIERREUR, ARRONDI, AUJOURDHUI) and ; between the arguments. English names and commas when the sheet is in English.",
        "Use the cells, columns and sheet names the photo shows. Put $ where the formula is copied (`$E$2`, `B$1`), an exact match in RECHERCHEV (`FAUX`), and SIERREUR only when the sheet asks to hide errors. Check each formula on one line of the table and give the value it shows if the sheet asks for it.",
        'A manipulation (pivot table, chart, filter, conditional format, data validation): the exact path, "Insertion › Tableau croisé dynamique", then which field goes where (Lignes, Colonnes, Valeurs, Filtres). A macro (when it copies cells, it keeps their number format: times, dates): the complete VBA procedure in a ```vba block.'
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
        "Only the imports the file needs; a window that also uses `List` needs `import java.util.List;` by name. When the sheet shows decimals with a point, `String.format(Locale.US, …)`: without it a French computer prints a comma."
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
      compute: true,
      material: false,
      rules: [
        "In a French answer these names are written in French: variables d’écart, variable entrante, variable sortante, pivot, région réalisable, dual, chemin critique, marge totale, marge libre, flot maximum, coupe minimale.",
        "A linear programme: the decision variables with their meaning and unit, then $\\max Z = \\ldots$ or $\\min Z = \\ldots$, then one constraint per line, then the signs of the variables.",
        "Graphical method: the axes and their scale, for each constraint its line, two points of it and the side to keep, then the feasible region by its vertices, in a table with $Z$ at each one, then the optimum.",
        "Simplex: the standard form with the slack variables $e_1, e_2, \\ldots$ (and the artificial variables $a_1, \\ldots$ with big M or two phases when the origin is not feasible), then each tableau as a table (base, one column per variable, second member, ratio) with the line of $\\Delta_j$ last; under each tableau one line: entering variable, leaving variable, pivot. Stop when no $\\Delta_j$ can improve $Z$. Then the solution, $Z$, and the values of the slack variables. Use the sign convention and the layout of the sheet when it shows one.",
        "Duality: the dual written in full, each sign and each constraint matched with the primal; the dual solution read in the last tableau or by complementary slackness; strong duality to check $Z = W$.",
        "Transport and assignment: the starting solution by the method the sheet names (coin nord-ouest, moindre coût, Balas-Hammer) as a table, its cost, then the potentials $u_i + v_j$ and each improvement until no marginal cost is negative. Assignment: the Hungarian method, each reduced matrix.",
        "Graphs: Dijkstra or Bellman as a table, one row per step, then the path and its length; Kruskal or Prim, the edges in the order they are taken and the total; Ford-Fulkerson, each augmenting path with its flow, then the maximum flow and the minimum cut that proves it.",
        "Scheduling (MPM, PERT): a table with each task, its predecessors, earliest and latest dates, total float and free float, then the critical path and the duration.",
        "Put the final solution back into every constraint and into $Z$ before giving it."
      ]
    },
    {
      id: "reseau",
      semester: "S5",
      icon: "network",
      fr: "Réseaux",
      en: "Networks",
      blocks: ["programs", "linux"],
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
        "Génie logiciel: the life cycles (cascade, prototypage, V, spirale, incrémental) with, for the V, spécification facing tests d'acceptation, conception architecturale facing tests d'intégration, conception détaillée facing tests unitaires; the quality factors of the course (validité, fiabilité, robustesse, extensibilité, réutilisabilité, compatibilité, efficacité, portabilité, vérifiabilité, traçabilité, intégrité, facilité d'emploi); functional and non-functional needs; Scrum (Product Owner, Scrum Master, Developers; Sprint of 1 to 4 weeks, Planning, Daily of 15 minutes, Review, Retrospective; Product Backlog, Sprint Backlog, incrément).",
        'An automaton of the method: the states E1…, the events, then a table of the transitions (départ, événement, arrivée). A DFD: the entities, the processes P1…, the stores D1…, then the flows F1… with their direction ("F1 : de Adhérent vers P1, demande"), level by level; an entity never reaches a store without a process.'
      ]
    }
  ];
  var courseById = (id) => COURSES.find((c) => c.id === id) || null;
  function courseList(uiLang = "en") {
    return COURSES.map((c) => ({ id: c.id, semester: c.semester, icon: c.icon, name: uiLang === "fr" ? c.fr : c.en }));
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
    "- A graph to draw (not UML: histogram, curve, bar chart, tree, Venn diagram): the axes and their scale, then the points or the heights of the bars; a tree path by path, with the probability of each branch and of each path.",
    "- Follow the numbering of the sheet (Exercice 2, II-1 a), each answer under its number. A gap to fill or a word to underline: the whole sentence with the word in it. Give an opinion only when the question asks for one.",
    "- Put every mathematical expression in LaTeX, even simple ones: $x^2$, $3 \\times 4$, $\\frac{1}{2}$. Use $...$ everywhere; keep $$...$$ for a formula too large for a line. Never use Unicode maths symbols (except those the rules of the course write as plain characters) or plain-text maths like x^2 or sqrt(2) outside LaTeX, and never put maths in backticks or code blocks (no ```latex): inside code, write the language's own arithmetic. Only standard LaTeX commands, no \\label, \\newcommand or packages. Write \\times between two numbers that are multiplied.",
    "- Put every command, piece of code, file name, path and URL in backticks: `ls -la`, `/etc/hosts`, `main.py`. Code of more than one line goes in a fenced code block that names its language (```bash, ```python).",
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
  var COMPUTE = "- Do every numerical calculation with the Python tool when you have it, before you write the first word of the answer, and write the steps by hand from its results. Never show or mention Python, the tool or the code.";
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
    "- A logic circuit: the gates from the inputs to the output, each with its inputs and a named output ($X_1 = A \\oplus B$), then the output expressions and what the circuit does.",
    "- Matching words to definitions or naming parts in a picture: one pair per line, in the order of the sheet."
  ].join("\n");
  var NOTATION = "Write the notation as a mathematics course does, in LaTeX: \\forall, \\exists, \\in, \\notin, \\subseteq, \\cup, \\cap, \\setminus, \\neg (also for a negation written ~), \\wedge, \\vee, \\Rightarrow, \\iff, \\mathcal{C} for a script capital, \\mathbb{R} for the real numbers.";
  var MATHS = [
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
    maths: () => MATHS,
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
        "2. Solve every question yourself, completely, before you look at the result the answer gives." + (compute ? " Do every numerical calculation with the Python tool." : ""),
        "3. Compare, question by question: the final results, the values copied from the sheet, the steps, the questions left out. For code: follow it line by line, does it compile, does it do exactly what the sheet asks. For UML (```plantuml): elements of the text that are missing or invented, direction of include, extend and inheritance, each multiplicity on the right side. For a text or a definition: only what is false or missing.",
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
    if (!m) return { verdict: "", remarks: "" };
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
  function piece(md, { text, slow, pause, segments }) {
    return segments ? { md, text, slow, pause, segments } : { md, text, slow, pause };
  }
  function speakPieces(markdown, lang, dictation = false, codeVoice = "answer", shapes = false, termVoice, course = "") {
    const voices = VOICES.has(codeVoice) ? codeVoice : "answer";
    const terms = termVoiceOf(termVoice);
    const topics = topicsOf(markdown, course);
    const chunker = new SpeechChunker({ tables: true, prose: topics.prose });
    const pieces = chunker.push(String(markdown || "")).concat(chunker.flush());
    const out = [];
    const row = tableReader();
    for (const md of pieces) {
      for (const p of spokenParts(row(md, lang, { ...topics, dictation: !!dictation }), lang, { ...topics, dictation: !!dictation, codeVoice: voices, shapes: !!shapes, termVoice: terms })) {
        out.push(piece(md, p));
      }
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
    const row = tableReader();
    const fallback = fallbackLang === "fr" ? "fr" : "en";
    const convert = (pieces) => {
      const out = [];
      const topics = topicsOf(seen, course);
      for (const md of pieces) {
        for (const p of spokenParts(row(md, lang, { ...topics, dictation: !!dictation }), lang, { ...topics, dictation: !!dictation, codeVoice: voices, shapes: !!shapes, termVoice: terms })) {
          out.push(piece(md, p));
        }
      }
      return out;
    };
    const settle = (pieces, final) => {
      if (!lang) {
        held = held.concat(pieces);
        const clear = detectLangSure(seen);
        if (!clear && seen.length < 600 && !final) return [];
        lang = clear || detectLang(seen, fallback);
        sure = !!clear;
        pieces = held;
        held = [];
      } else if (!sure && !switched) {
        const clear = detectLangSure(seen);
        if (clear) {
          sure = true;
          if (clear !== lang) {
            lang = clear;
            switched = true;
          }
        }
      }
      return convert(pieces);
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
