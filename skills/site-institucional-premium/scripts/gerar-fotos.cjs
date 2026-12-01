#!/usr/bin/env node
// Gera as versões 3:2 em WebP e imprime o registro de proveniência para docs/ASSETS-DO-SITE.json.
// Uso, na pasta de um projeto com sharp: node gerar-fotos.cjs foto.jpg public/images nome [qualidade] [x,y,largura,altura]
const { createRequire } = require('module');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const sharp = createRequire(path.join(process.cwd(), 'x.js'))('sharp');
const [, , file, out, name, quality, cropArg] = process.argv;
if (!file || !out || !name) { console.error('Uso: gerar-fotos.cjs foto saida nome [qualidade] [x,y,largura,altura]'); process.exit(1); }
const crop = cropArg ? (([left, top, width, height]) => ({ left, top, width, height }))(cropArg.split(',').map(Number)) : null;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const original = await sharp(file).metadata();
  const records = [];
  for (const width of [480, 960, 1600, 2400]) {
    const q = +quality || (width >= 1600 ? 76 : 80);
    const target = path.join(out, `${name}-${width}.webp`);
    let image = sharp(file).rotate();
    if (crop) image = image.extract(crop);
    await image.resize(width, Math.round(width / 1.5), { fit: 'cover' }).webp({ quality: q, effort: 6 }).toFile(target);
    const bytes = fs.readFileSync(target);
    records.push({
      file: target, source: 'PREENCHER', source_page: 'PREENCHER', author: 'PREENCHER', license: 'PREENCHER',
      original_width: original.width, original_height: original.height, width, height: Math.round(width / 1.5),
      bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex'),
      operation: `${crop ? `Crop ${crop.width}x${crop.height} at x=${crop.left}, y=${crop.top}` : 'Center crop to 3:2'}; resize; WebP quality ${q}`,
      illustrative: true,
    });
    console.error(`${path.basename(target)}: ${Math.round(bytes.length / 1024)} KB`);
  }
  console.log(JSON.stringify(records, null, 2));
})().catch(e => { console.error(e.message); process.exit(1); });
