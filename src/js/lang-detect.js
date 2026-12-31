// Tells French from English in a short answer, so the right voice reads it.

// "on" is left out: it is just as common in English ("depends on", "increasing on").
const FR_WORDS = new Set(('le la les un une des du de et est sont pour dans avec sur pas que qui ce cette ces au aux il elle ' +
  'nous vous ils elles ne mais ou donc si son sa ses leur leurs été être avoir fait comme aussi très tout tous toute ' +
  'toutes alors ainsi entre sans sous chez où quand voici voilà égale vaut donne soit puis ensuite enfin réponse solution ' +
  'calcul calculer nombre peut faut y par vers selon chaque car puisque lorsque fonction fonctions équation équations ' +
  'droite courbe suite suites dérivée intégrale limite limites réel réels entier entiers vecteur vecteurs ' +
  'milieu longueur masse vitesse quantité matière valeur valeurs vérifie mesure commande commandes fichier fichiers ' +
  'dossier dossiers répertoire ligne lignes tapez exécutez ouvrez affiche permet erreur').split(' '));
const FR_PHRASES = /\bon (?:a|peut|obtient|trouve|cherche|calcule|divise|pose|note|sait|remarque|utilise|en déduit|factorise|résout)\b/g;
const EN_WORDS = new Set(('the and is are was were be been of to in that it for with this these those at by from but not ' +
  'then so we you they he she his her their our your its which what when where who how there here can will would ' +
  'should could has have had do does did equals gives answer solution step first next finally let find ' +
  'function functions equation equations derivative therefore because since each every value values solve using ' +
  'real integer integers number numbers line curve limit sum area length speed mass command commands file files ' +
  'folder directory run open error shows prints').split(' '));

// A word a French answer may put in italics without it being English (French emphasis, a term
// being defined): in the list above, a few more, or a French ending (pragmatique, rédactionnelle
// once written without its accents). Endings English shares (-ion, -ment, -el, -ive) are left out.
const FR_MORE = new Set(('exemple exemples langue langues texte textes mot mots cours langage langages automate automates ' +
  'jeton jetons axiome axiomes arbre arbres sommet sommets graphe graphes flot flots coupe coupes contrainte contraintes ' +
  'chemin chemins marge marges gauche lexicale ambigu forme formes ordonnancement couvrant minimale maximale loi lois ' +
  'uniforme classe abstraite attribut attributs processus noyau tampon tas pile piles liste listes tableau tableaux ' +
  'boucle boucles trame trames paquet paquets routage adresse adresses masque passerelle').split(' '));
const FR_ENDING = /(?:iques?|eux|euses?|eurs?|aires?|oires?|elles?|ettes?|ismes?|istes?|tifs?)$/;
export function looksFrench(term) {
  return String(term || '').toLowerCase().split(/[\s'’-]+/).filter(Boolean)
    .some((w) => (FR_WORDS.has(w) && !EN_WORDS.has(w)) || FR_MORE.has(w) || FR_ENDING.test(w) || /[àâçéèêëîôùûœ]/.test(w));
}

/**
 * Returns 'fr' or 'en'. Maths, LaTeX and code are ignored. With too little text to judge,
 * returns `fallback`.
 */
export function detectLang(text, fallback = 'en') {
  const { fr, en } = scores(text);
  // One-sided evidence is enough ("Par croissance comparée, …" has one French word and no English).
  if (en === 0 && fr >= 1) return 'fr';
  if (fr === 0 && en >= 1) return 'en';
  if (fr + en < 2) return fallback;
  if (fr === en) return fallback;
  return fr > en ? 'fr' : 'en';
}

/**
 * 'fr' or 'en' when the text already says so clearly, else null — the caller then waits for
 * more text instead of guessing (a guess falls back to the phone's language, which reads a
 * French answer with an English voice on an iPhone set to English).
 */
export function detectLangSure(text) {
  const { fr, en } = scores(text);
  const hi = Math.max(fr, en), lo = Math.min(fr, en);
  if (hi >= 3 && hi >= 2 * lo) return fr > en ? 'fr' : 'en';
  return null;
}

function scores(text) {
  const plain = String(text || '')
    .replace(/```[\s\S]*?(```|$)/g, ' ')
    .replace(/`[^`\n]*`?/g, ' ')                                   // inline code: `for i in range` is not English prose
    .replace(/\$\$[\s\S]*?(\$\$|$)|\$[^$\n]*\$|\\\[[\s\S]*?(\\\]|$)|\\\([\s\S]*?(\\\)|$)/g, ' ')
    .replace(/[a-z][a-z0-9+.-]*:\/\/\S+/gi, ' ')                    // URLs
    .replace(/(^|\s)(?:~|\.{1,2})?\/\S*/g, ' ')                     // paths
    .replace(/\\[a-zA-Z]+/g, ' ')
    .toLowerCase();
  let fr = 0, en = 0;
  const elisions = plain.match(/\b(?:l|d|qu|j|n|s|c|m|t)['’][a-zàâäçéèêëîïôöùûüÿœ]/g);
  if (elisions) fr += elisions.length * 1.5;
  const accents = plain.match(/[àâçéèêëîïôûùüÿœ]/g);
  if (accents) fr += Math.min(accents.length * 0.5, 6);
  const phrases = plain.match(FR_PHRASES);
  if (phrases) fr += phrases.length * 2;
  for (const w of plain.match(/[a-zàâäçéèêëîïôöùûüÿœ]+/g) || []) {
    if (FR_WORDS.has(w)) fr++;
    if (EN_WORDS.has(w)) en++;
  }
  return { fr, en };
}
