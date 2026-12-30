# Portfolio — Eloísa Bosch
1. `npm install` y `npm run dev` → http://localhost:3000
2. Textos y proyectos: `data/portfolioData.js` (inglés) y `data/translations.js` (español). En los textos, `*palabra*` va en itálica serif.
3. Imágenes: los originales van en `public/images/`. El sitio usa versiones livianas en `public/img/` (webp, máx. 2000 px).
   Después de agregar imágenes: `node scripts/optimize-images.mjs` (también actualiza `data/imageSizes.json`).
4. Nuevo proyecto: copiar un objeto de `projects` en portfolioData.js y su traducción en translations.js (mismo `slug`).

## Caso SOMA (/work/soma)
- Textos ES/EN y piezas de cada sección: `data/soma.js`. Ficha (año, contexto, disciplinas, equipo, rol): `portfolioData.js` y `translations.js`.
- Archivos en `public/img/soma/` con los nombres de `data/soma.js` (WebP, 1600–2400 px el lado largo; videos en loop MP4 < 4 MB).
  Si un archivo falta, la página muestra un recuadro gris con su nombre.
- Después de agregar archivos: `node scripts/image-sizes.mjs` (registra tamaños y qué archivos existen).
- Páginas numeradas (`06-mapa-a-01.webp`, `05-catalogo-p01.webp`…): el visor las cuenta solo.
- Video en loop liviano: `ffmpeg -i in.mp4 -an -vf scale=1600:-2 -c:v libx264 -preset veryfast -crf 28 -movflags +faststart out.mp4`
- Componentes: `components/soma/` (giros, planta, visor de páginas, tapa, acordeón). Estilos: `app/work/soma.css`.

## Caso Arké (/work/arke)
- Textos ES/EN y piezas: `data/arke.js`. Archivos: `public/img/arke/`. Usa los mismos componentes que SOMA y Thx!.
- 01 = punto de partida, trabajo para la marca en 2025. 02 a 09 = rebranding propio de 2026 (Figma "Arke"): concepto, dirección, voz, ejecución y piezas.
- No sumar piezas con fotos marcadas "a reemplazar" en el Figma.
