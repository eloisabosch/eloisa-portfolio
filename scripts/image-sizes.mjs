// Guarda el tamaño de cada imagen liviana de public/img (también subcarpetas, como img/soma)
// y la lista de videos .mp4. Sirve para ordenar galerías, evitar saltos al cargar y saber
// qué piezas ya existen (las que faltan se muestran como un recuadro con su nombre).
// Uso: node scripts/image-sizes.mjs  (también lo corre optimize-images.mjs al final)
import sharp from 'sharp'; import fs from 'fs'; import path from 'path';

const out = 'public/img';
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

const sizes = {};
for (const f of walk(out).sort()) {
  const url = '/' + path.relative('public', f).split(path.sep).join('/');
  if (f.endsWith('.webp')) { const m = await sharp(f).metadata(); sizes[url] = [m.width, m.height]; }
  else if (f.endsWith('.mp4')) sizes[url] = [0, 0];
}
fs.writeFileSync('data/imageSizes.json', JSON.stringify(sizes, null, 0).replace(/\],/g, '],\n'));
console.log('sizes:', Object.keys(sizes).length);
