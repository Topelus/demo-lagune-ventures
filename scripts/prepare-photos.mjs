// Prépare les photos Pexels : masque les marques visibles (règle CLAUDE.md) et recadre.
// Usage : node scripts/prepare-photos.mjs   (à relancer seulement si on retélécharge les originaux)
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
sharp.cache(false);
const dir = 'src/assets/';

// Héros : floute le logo du portable (zone ~70 px autour de x=712, y=838).
{
  const buf = await readFile(dir + 'hero-fondatrices.jpg');
  const src = sharp(buf);
  const patch = await sharp(buf).extract({ left: 660, top: 790, width: 110, height: 100 }).blur(18).toBuffer();
  const out = await src.composite([{ input: patch, left: 660, top: 790 }]).jpeg({ quality: 86 }).toBuffer();
  await writeFile(dir + 'hero-fondatrices.jpg', out);
}
// Demo Day : garde le haut de l'image, sans les emballages de marque.
{
  const out = await sharp(await readFile(dir + 'demo-day.jpg')).extract({ left: 0, top: 0, width: 1600, height: 760 }).jpeg({ quality: 86 }).toBuffer();
  await writeFile(dir + 'demo-day.jpg', out);
}
console.log('Photos préparées');
