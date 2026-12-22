#!/usr/bin/env node
/*
 * Verifica um design system sem instalar nada (Node 18+).
 *
 *   node verificar-sistema.mjs tokens.css [pasta-ou-arquivo ...] [--pares pares.json]
 *
 * 1. Contraste dos pares de cor em claro, escuro, automático e alto contraste.
 * 2. Placeholders sem resolver e var() que aponta para token inexistente.
 * 3. Nas pastas passadas: cor solta (erro) e medida solta em px (aviso).
 *
 * --pares: [["--texto", "--fundo", 4.5], ...] para sistemas com outros nomes.
 * Exceção numa linha do código: comentário com "token-ok: motivo".
 * Sai com código 1 se houver erro ou se nenhum par puder ser medido.
 *
 * Limites: lê seletores de tema em :root/html (data-theme, .dark, .light) e não
 * considera a ordem entre várias @layer. Cor com alfa ou color-mix() não é medida.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const args = process.argv.slice(2);
let paresExtras = null;
const iPares = args.indexOf('--pares');
if (iPares >= 0) paresExtras = JSON.parse(readFileSync(args.splice(iPares, 2)[1], 'utf8'));
const [arquivoTokens, ...alvos] = args;
if (!arquivoTokens) {
  console.error('Uso: node verificar-sistema.mjs tokens.css [pasta ...] [--pares pares.json]');
  process.exit(2);
}

const erros = [];
const avisos = [];
// Troca comentário por espaços, preservando as linhas.
const apagar = (t) => t.replace(/[^\n]/g, ' ');
const semComentario = (t) => t.replace(/\/\*[\s\S]*?\*\//g, apagar);

/* ── CSS ─────────────────────────────────────────────────────────────── */

function lerRegras(css, contexto = [], saida = []) {
  let i = 0;
  let inicio = 0;
  while (i < css.length) {
    if (css[i] === ';') inicio = i + 1;
    if (css[i] === '{') {
      const cabeca = css.slice(inicio, i).trim();
      let nivel = 1;
      let j = i + 1;
      for (; j < css.length && nivel; j++) {
        if (css[j] === '{') nivel++;
        if (css[j] === '}') nivel--;
      }
      const corpo = css.slice(i + 1, j - 1);
      if (cabeca.startsWith('@')) lerRegras(corpo, [...contexto, cabeca], saida);
      else {
        const props = {};
        for (const m of corpo.matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g)) props[m[1]] = m[2].trim();
        saida.push({ seletor: cabeca, contexto, props });
      }
      i = inicio = j;
      continue;
    }
    i++;
  }
  return saida;
}

function separar(texto) {
  const partes = [''];
  let nivel = 0;
  for (const c of texto) {
    if (c === '(') nivel++;
    if (c === ')') nivel--;
    if (c === ',' && !nivel) partes.push('');
    else partes[partes.length - 1] += c;
  }
  return partes.map((p) => p.trim());
}

// Devolve a especificidade (classes, elementos) se o seletor casa com a raiz; senão, null.
function casar(seletor, modo) {
  let resto = seletor.trim();
  let classes = 0;
  let elementos = 0;
  while (resto) {
    let m;
    if ((m = resto.match(/^:root/))) classes++;
    else if ((m = resto.match(/^html/))) elementos++;
    else if ((m = resto.match(/^\[data-theme(?:\s*=\s*["']?([\w-]+)["']?)?\]/))) {
      if (m[1] ? modo.attr !== m[1] : !modo.attr) return null;
      classes++;
    } else if ((m = resto.match(/^\.(dark|light)\b/))) {
      if (modo.attr !== m[1]) return null;
      classes++;
    } else if ((m = resto.match(/^:(not|where|is)\(((?:[^()]|\([^()]*\))*)\)/))) {
      const internas = separar(m[2]).map((s) => casar(s, modo));
      const casou = internas.some(Boolean);
      if (m[1] === 'not' ? casou : !casou) return null;
      if (m[1] === 'not') classes += (m[2].match(/\[|\.|:root/g) || []).length;
      if (m[1] === 'is') classes += Math.max(...internas.filter(Boolean).map((e) => e[0]));
    } else return null;
    resto = resto.slice(m[0].length);
  }
  return [classes, elementos];
}

function contextoVale(contexto, modo) {
  return contexto.every((c) => {
    if (c.startsWith('@layer')) return true;
    if (!c.startsWith('@media')) return false;
    return c.slice(6).split(/\band\b/).every((cond) => {
      const m = cond.match(/\(\s*(prefers-color-scheme|prefers-contrast)\s*:\s*([\w-]+)\s*\)/);
      if (!m) return false;
      return m[1] === 'prefers-contrast' ? m[2] === 'more' && modo.contraste : m[2] === modo.sistema;
    });
  });
}

function valoresDoModo(regras, modo) {
  const valores = {};
  const peso = {};
  for (const r of regras) {
    if (!contextoVale(r.contexto, modo)) continue;
    const pesos = separar(r.seletor).map((s) => casar(s, modo)).filter(Boolean);
    if (!pesos.length) continue;
    const p = Math.max(...pesos.map(([c, e]) => c * 1000 + e));
    for (const [nome, valor] of Object.entries(r.props)) {
      if (p >= (peso[nome] ?? -1)) {
        valores[nome] = valor;
        peso[nome] = p;
      }
    }
  }
  return valores;
}

function resolver(valor, valores, visitados = new Set()) {
  const m = valor?.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/s);
  if (!m) return valor;
  if (visitados.has(m[1])) return undefined;
  visitados.add(m[1]);
  return resolver(valores[m[1]] ?? m[2], valores, visitados);
}

/* ── Cor ─────────────────────────────────────────────────────────────── */

const numero = (t, base = 1) => (t.endsWith('%') ? (parseFloat(t) / 100) * base : parseFloat(t));

// Devolve [r, g, b] linear em sRGB, ou null quando não dá para medir.
function lerCor(texto) {
  if (!texto) return null;
  const t = texto.trim().toLowerCase();
  const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const limitar = (c) => Math.min(1, Math.max(0, c));
  if (t === 'white') return [1, 1, 1];
  if (t === 'black') return [0, 0, 0];
  let m = t.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let h = m[1];
    if (h.length === 5 || h.length === 7) return null;
    if (h.length < 5) h = [...h].map((c) => c + c).join('');
    if (h.length === 8 && h.slice(6) !== 'ff') return null;
    return [0, 2, 4].map((i) => linear(parseInt(h.slice(i, i + 2), 16) / 255));
  }
  m = t.match(/^(rgba?|hsla?|oklch)\(([^()]+)\)$/);
  if (!m) return null;
  const p = m[2].split(/[\s,/]+/).filter(Boolean);
  if (p.length < 3 || (p[3] && numero(p[3]) < 1)) return null;
  if (m[1].startsWith('rgb')) {
    const rgb = p.slice(0, 3).map((x) => limitar(numero(x, 255) / 255));
    return rgb.some(Number.isNaN) ? null : rgb.map(linear);
  }
  if (m[1].startsWith('hsl')) {
    const [h, s, l] = [parseFloat(p[0]), parseFloat(p[1]) / 100, parseFloat(p[2]) / 100];
    if ([h, s, l].some(Number.isNaN)) return null;
    const f = (n) => {
      const k = (((n + h / 30) % 12) + 12) % 12;
      return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    };
    return [f(0), f(8), f(4)].map(linear);
  }
  const [L, C, H] = [numero(p[0]), numero(p[1], 0.4), p[2] === 'none' ? 0 : parseFloat(p[2])];
  if ([L, C, H].some(Number.isNaN)) return null;
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s,
  ].map(limitar);
}

function contraste(a, b) {
  const lum = ([r, g, bl]) => 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

/* ── 1 e 2. Tokens ───────────────────────────────────────────────────── */

const css = semComentario(readFileSync(arquivoTokens, 'utf8'));
const regras = lerRegras(css);
const declarados = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));

function paresPadrao() {
  const tem = (n) => declarados.has(n);
  const fundos = [...declarados].filter((n) => /^--color-bg(-surface-\d+)?$/.test(n));
  const pares = [];
  for (const f of fundos) {
    pares.push(['--color-text', f, 4.5], ['--color-text-subtle', f, 4.5]);
    pares.push(['--color-border-control', f, 3], ['--color-border-focus', f, 3]);
  }
  for (const n of declarados) {
    if (n.startsWith('--color-on-')) pares.push([n, n.replace('-on-', '-'), 4.5]);
    const s = n.match(/^(--color-status-.+)-text$/);
    if (s) pares.push([n, `${s[1]}-bg`, 4.5]);
    if (/^--color-data-\d+$/.test(n)) pares.push([n, '--color-bg', 3]);
  }
  if (tem('--color-action')) pares.push(['--color-action', '--color-bg', 3]);
  return pares;
}

css.split('\n').forEach((linha, i) => {
  if (/--[\w-]+\s*:[^;]*\[[^\]]+\]/.test(linha)) {
    erros.push(`${arquivoTokens}:${i + 1} placeholder sem resolver: ${linha.trim()}`);
  }
});

const modos = [
  { nome: 'claro', attr: null, sistema: 'light' },
  { nome: 'claro forçado', attr: 'light', sistema: 'dark' },
  { nome: 'escuro', attr: 'dark', sistema: 'light' },
  { nome: 'escuro automático', attr: null, sistema: 'dark' },
].flatMap((m) => [m, { ...m, nome: `${m.nome} + alto contraste`, contraste: true }]);

const pares = paresExtras ?? paresPadrao();
let medidos = 0;
let aprovados = 0;
const naoMedidos = new Set();
for (const modo of modos) {
  const valores = valoresDoModo(regras, modo);
  for (const [frente, fundo, minimo] of pares) {
    const cores = [frente, fundo].map((n) => lerCor(resolver(valores[n], valores)));
    if (cores.some((c) => !c)) {
      naoMedidos.add(`${frente} sobre ${fundo}`);
      continue;
    }
    medidos++;
    const razao = contraste(...cores);
    if (razao >= minimo) aprovados++;
    else erros.push(`contraste [${modo.nome}] ${frente} sobre ${fundo}: ${(Math.floor(razao * 100) / 100).toFixed(2)}:1, mínimo ${minimo}:1`);
  }
}
if (!medidos) erros.push('nenhum par de contraste pôde ser medido; confira os nomes ou use --pares');
for (const p of naoMedidos) avisos.push(`contraste não medido: ${p}`);

/* ── 3. Código que consome os tokens ─────────────────────────────────── */

const EXT = new Set(['.css', '.scss', '.less', '.html', '.js', '.jsx', '.ts', '.tsx', '.vue', '.svelte', '.astro']);
const PULAR = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage']);
function listar(caminho) {
  if (statSync(caminho).isFile()) return [caminho];
  return readdirSync(caminho, { withFileTypes: true }).flatMap((e) => {
    if (PULAR.has(e.name)) return [];
    const p = join(caminho, e.name);
    if (e.isDirectory()) return listar(p);
    return e.isFile() && EXT.has(extname(e.name)) ? [p] : [];
  });
}
const arquivos = [...new Set(alvos.flatMap(listar).map((a) => resolve(a)))]
  .filter((a) => a !== resolve(arquivoTokens))
  .map((nome) => ({ nome, original: readFileSync(nome, 'utf8') }));

const COR = /(?<=[:\s"'`[(,])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|\b(?:rgba?|hsla?|oklch)\(\s*[\d.]/gi;
const MEDIDA = /(?:^|[\s;{"'])(?:padding|margin|gap|row-gap|column-gap|font-size|border-radius)[\w-]*\s*:[^;}]*?\b(?:[3-9]|\d{2,})(?:\.\d+)?px/i;
const conhecidos = new Set(declarados);
for (const { original } of arquivos) {
  for (const m of original.matchAll(/(--[\w-]+)["'`\]]*\s*:/g)) conhecidos.add(m[1]);
}
const usosDeVar = (texto, onde) => {
  for (const m of texto.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)) {
    if (!conhecidos.has(m[1])) erros.push(`${onde} token inexistente: ${m[1]}`);
  }
};
css.split('\n').forEach((l, i) => usosDeVar(l, `${arquivoTokens}:${i + 1}`));
for (const { nome, original } of arquivos) {
  const linhasOriginais = original.split('\n');
  const limpo = semComentario(original).replace(/<!--[\s\S]*?-->/g, apagar);
  const ehCss = ['.css', '.scss', '.less'].includes(extname(nome));
  limpo.split('\n').forEach((linha, i) => {
    if (linhasOriginais[i].includes('token-ok:')) return;
    const onde = `${nome}:${i + 1}`;
    usosDeVar(linha, onde);
    // Âncoras e seletores de id não são cor.
    let alvo = linha.replace(/(?:href|xlink:href|to|id|for)\s*=\s*["'{`]*#[\w-]*/gi, ' ').replace(/url\([^)]*\)/gi, ' ');
    if (ehCss) alvo = alvo.replace(/[^;{}]*\{/g, ' ').replace(/^[^:;]*,\s*$/, ' ');
    for (const m of alvo.matchAll(COR)) erros.push(`${onde} cor solta: ${m[0]}`);
    if (MEDIDA.test(linha)) avisos.push(`${onde} medida solta: ${linha.trim().slice(0, 90)}`);
  });
}

/* ── Relatório ───────────────────────────────────────────────────────── */

console.log(`Contraste: ${aprovados}/${medidos} verificações aprovadas em ${modos.length} modos.`);
console.log(alvos.length ? `Código: ${arquivos.length} arquivo(s) lido(s).` : 'Código: não verificado (nenhuma pasta informada).');
if (erros.length) console.log(`\nErros (${erros.length})\n- ${erros.join('\n- ')}`);
if (avisos.length) console.log(`\nAvisos (${avisos.length})\n- ${avisos.join('\n- ')}`);
if (!erros.length) console.log('\nSem erros.');
process.exit(erros.length ? 1 : 0);
