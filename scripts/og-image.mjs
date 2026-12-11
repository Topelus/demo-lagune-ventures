// Génère public/og-default.png (1200 × 630) : aplat vermillon et cadre à double filet (DESIGN.md).
// Usage : npm run og
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#c8321a"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#fff" stroke-width="8"/>
  <rect x="58" y="58" width="1084" height="514" fill="none" stroke="#fff" stroke-width="3"/>
  <text x="110" y="200" font-family="Arial Narrow, Arial, sans-serif" font-size="34" font-weight="700" fill="#fff">LAGUNE VENTURES · COTONOU</text>
  <text x="104" y="330" font-family="Arial Narrow, Arial, sans-serif" font-size="104" font-weight="700" fill="#fff">DE L’IDÉE À</text>
  <text x="104" y="440" font-family="Arial Narrow, Arial, sans-serif" font-size="104" font-weight="700" fill="#fff">L’INVESTISSEMENT.</text>
  <rect x="110" y="480" width="380" height="54" fill="#f2c230"/>
  <text x="130" y="517" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#17140f">Candidatures cohorte 2027</text>
</svg>`;
await writeFile('public/og-default.png', await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer());
console.log('public/og-default.png généré');
