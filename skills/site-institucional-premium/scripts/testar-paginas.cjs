#!/usr/bin/env node
// Rola cada página em navegador real e aponta item invisível, imagem quebrada, rolagem lateral, H1 errado e erros.
// Uso: node testar-paginas.cjs http://127.0.0.1:4321 / /sobre/ /contato/
// Playwright vem da pasta atual. A versão precisa casar com os navegadores em ~/Library/Caches/ms-playwright.
const { createRequire } = require('module');
const path = require('path');
const [, , base, ...pages] = process.argv;
if (!base || !pages.length) { console.error('Uso: testar-paginas.cjs URL /pagina/ ...'); process.exit(1); }
let playwright;
try { playwright = createRequire(path.join(process.cwd(), 'x.js'))('playwright'); } catch {
  console.error('Playwright não encontrado nesta pasta. Instale numa pasta temporária, na versão que casa com ~/Library/Caches/ms-playwright, e rode de lá.');
  process.exit(1);
}
const { chromium, webkit } = playwright;
const sizes = [[375, 812], [768, 1024], [1440, 900]];
const inPage = async () => {
  let y = 0;
  const height = () => document.documentElement.scrollHeight;
  while (y < height()) { scrollTo(0, y); y += Math.round(innerHeight * .5); await new Promise(r => setTimeout(r, 220)); }
  scrollTo(0, height());
  await new Promise(r => setTimeout(r, 1600));
  const hidden = [...document.querySelectorAll('main *, footer *')]
    .filter(e => e.getBoundingClientRect().height > 0 && +getComputedStyle(e).opacity < .05 && !e.closest('[hidden]') && !e.closest('canvas') && !e.closest('[data-decorativo]'))
    .map(e => `${e.tagName}:${(e.innerText || e.alt || '').slice(0, 24)}`);
  const broken = [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.src.split('/').pop());
  return { hidden, broken, overflow: document.documentElement.scrollWidth > innerWidth, h1: document.querySelectorAll('h1').length };
};
(async () => {
  let failures = 0;
  for (const [name, type] of [['chromium', chromium], ['webkit', webkit]]) {
    const browser = await type.launch().catch(e => { console.log(`${name}: não abriu (${e.message.split('\n')[0]})`); failures++; });
    if (!browser) continue;
    for (const [width, height] of sizes) {
      const context = await browser.newContext({ viewport: { width, height } });
      const page = await context.newPage();
      const errors = [];
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 100)); });
      page.on('pageerror', e => errors.push(`JS ${e.message.slice(0, 100)}`));
      page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
      for (const url of pages) {
        await page.goto(base + url, { waitUntil: 'load' });
        await page.waitForTimeout(1900);
        const r = await page.evaluate(inPage);
        if (r.hidden.length || r.broken.length || r.overflow || r.h1 !== 1) { failures++; console.log(`PROBLEMA ${name} ${width} ${url} ${JSON.stringify(r)}`); }
      }
      if (errors.length) { failures++; console.log(`ERROS ${name} ${width}`, [...new Set(errors)].slice(0, 6)); }
      await context.close();
    }
    await browser.close();
    console.log(`${name} concluído`);
  }
  console.log(failures ? `${failures} problema(s)` : 'Tudo certo');
  process.exit(failures ? 1 : 0);
})();
