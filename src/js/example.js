// The answer shown before the first photo, so the screen shows what the app does and the
// ▶ button demonstrates how maths is read aloud.

export const EXAMPLE = {
  en: 'Divide both sides by 2: $x^2 - 4x + 3 = 0$.\n\n' +
    'The discriminant is $\\Delta = 16 - 12 = 4$, so\n\n' +
    '$$x = \\frac{4 \\pm \\sqrt{4}}{2}$$\n\n' +
    'The solutions are $x = 1$ and $x = 3$.',
  fr: 'On divise par 2 : $x^2 - 4x + 3 = 0$.\n\n' +
    'Le discriminant vaut $\\Delta = 16 - 12 = 4$, donc\n\n' +
    '$$x = \\frac{4 \\pm \\sqrt{4}}{2}$$\n\n' +
    'Les solutions sont $x = 1$ et $x = 3$.',
};

/** A notebook page with the exercise, standing in for a photo. */
export function examplePhoto() {
  const lines = Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${22 + i * 15}" x2="160" y2="${22 + i * 15}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
<rect width="160" height="160" fill="#fbfaf5"/>
<g stroke="#cdd8ef" stroke-width="1">${lines}</g>
<line x1="18" y1="0" x2="18" y2="160" stroke="#efb0ad" stroke-width="1.2"/>
<text x="24" y="47" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="12" fill="#5b6787">Ex. 4</text>
<text x="24" y="78" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="15" fill="#24315c">2x² − 8x + 6 = 0</text>
</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
