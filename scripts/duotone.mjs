// Fabrique les versions duotone (bleu enseigne → vermillon) des photos Pexels, recadrées serré.
// Usage : node scripts/duotone.mjs   (après scripts/prepare-photos.mjs ; les originaux restent intacts)
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
sharp.cache(false);
const dir = 'src/assets/';
const dark = [0x14, 0x2f, 0x66];   // ombres : bleu enseigne assombri
const light = [0xf4, 0x6a, 0x4b];  // lumières : vermillon éclairci
const jobs = [
  { src: 'atelier.jpg', out: 'duo-atelier.jpg', crop: { left: 230, top: 130, width: 820, height: 900 } },
  { src: 'hero-fondatrices.jpg', out: 'duo-fondatrices.jpg', crop: { left: 270, top: 200, width: 1120, height: 820 } },
  { src: 'demo-day.jpg', out: 'duo-demo-day.jpg', crop: { left: 120, top: 0, width: 1480, height: 760 } },
];
for (const j of jobs) {
  const { data, info } = await sharp(await readFile(dir + j.src)).extract(j.crop).greyscale().normalise().raw().toBuffer({ resolveWithObject: true });
  const rgb = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < info.width * info.height; i++) {
    const l = data[i * info.channels] / 255;
    for (let c = 0; c < 3; c++) rgb[i * 3 + c] = Math.round(dark[c] + (light[c] - dark[c]) * l);
  }
  const jpg = await sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } }).jpeg({ quality: 85 }).toBuffer();
  await writeFile(dir + j.out, jpg);
  console.log(j.out, info.width + '×' + info.height, Math.round(jpg.length / 1024) + ' Ko');
}
