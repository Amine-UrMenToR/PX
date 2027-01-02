// The words that open and close a table (hear-frames.test.js checks them) taken out of what is said, for the
// tests about its cells: "Tableau à écrire: 3 colonnes, les titres et 2 lignes." then "Titres: A; B" → "Tableau de 3 colonnes: A; B".
const SEP = '\u0001';
export const cellsOnly = (texts) => texts.join(SEP)
  .replace(/(Tableau de|Table with) (\d+) (colonnes|columns) (?:et|and) (?:\d+|une|one) (?:lignes?|rows?)/g, '$1 $2 $3')
  .replace(/(?:Tableau à écrire|Table to write): (\d+) (colonnes|columns), (?:les titres et|the headings and) (?:\d+|une|one) (?:lignes?|rows?)\.[\u0001 ](?:Titres|Headings):/g,
    (_, n, word) => `${word === 'columns' ? 'Table with' : 'Tableau de'} ${n} ${word}:`)
  .split(SEP).filter((t) => !/^(?:Fin du tableau|End of the table)\.$/.test(t));
