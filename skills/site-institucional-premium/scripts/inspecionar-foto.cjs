#!/usr/bin/env node
// Amplia uma foto em blocos, normal e com contraste forçado, para achar marcas de terceiros.
// Uso, na pasta de um projeto com sharp instalado: node inspecionar-foto.cjs foto.jpg saida/ [colunas] [linhas]
const { createRequire } = require('module');
const path = require('path');
const fs = require('fs');
const sharp = createRequire(path.join(process.cwd(), 'x.js'))('sharp');
const [, , file, out, cols = '3', rows = '2'] = process.argv;
if (!file || !out) { console.error('Uso: inspecionar-foto.cjs foto saida/ [colunas] [linhas]'); process.exit(1); }
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const { width, height } = await sharp(file).metadata();
  const c = +cols, r = +rows, w = Math.floor(width / c), h = Math.floor(height / r);
  const base = path.basename(file).replace(/\.\w+$/, '');
  for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) {
    const piece = await sharp(file).extract({ left: x * w, top: y * h, width: w, height: h }).resize(1600).toBuffer();
    await sharp(piece).sharpen().jpeg({ quality: 88 }).toFile(`${out}/${base}-${y}${x}.jpg`);
    await sharp(piece).linear(3.2, 6).jpeg({ quality: 85 }).toFile(`${out}/${base}-${y}${x}-sombras.jpg`);
    await sharp(piece).linear(1.9, -90).jpeg({ quality: 85 }).toFile(`${out}/${base}-${y}${x}-luzes.jpg`);
  }
  console.log(`${c * r * 3} imagens em ${out} (${width}x${height}). Ler todas antes de aprovar a foto.`);
})().catch(e => { console.error(e.message); process.exit(1); });
