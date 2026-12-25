// Gera o currículo em PDF, em português e em inglês, a partir da página /curriculo/ já construída.
//
//   npm run build && npm run curriculo
//
// Sobe um servidor estático em dist/, abre a página no Edge ou no Chrome
// (playwright-core) e imprime em A4 nas duas línguas (?lang=pt e ?lang=en). Os PDFs vão para public/, para entrar nos
// próximos builds, e também para dist/, para o build atual.
// Rode de novo sempre que mudar experiência, formação ou projetos principais.

import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';
import { chromium } from 'playwright-core';

const raiz = resolve(import.meta.dirname, '..');
const dist = join(raiz, 'dist');
const VERSOES = [
  { lang: 'pt', nome: 'curriculo-gabriel-couto-ricardo.pdf' },
  { lang: 'en', nome: 'resume-gabriel-couto-ricardo.pdf' },
];

if (!existsSync(join(dist, 'curriculo', 'index.html'))) {
  console.error('dist/curriculo/ não existe. Rode "npm run build" antes.');
  process.exit(1);
}

const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };
const servidor = createServer((req, res) => {
  let caminho = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(caminho) && statSync(caminho).isDirectory()) caminho = join(caminho, 'index.html');
  if (!caminho.startsWith(dist) || !existsSync(caminho)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': tipos[extname(caminho)] ?? 'application/octet-stream' }).end(readFileSync(caminho));
});
await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
const porta = servidor.address().port;

let navegador;
for (const channel of ['msedge', 'chrome']) {
  try {
    navegador = await chromium.launch({ channel });
    break;
  } catch {}
}
if (!navegador) {
  servidor.close();
  console.error('Não achei Edge nem Chrome instalados.');
  process.exit(1);
}

let passou = false;
for (const { lang, nome } of VERSOES) {
  // contexto novo a cada língua, para a escolha guardada no localStorage não vazar de uma para a outra
  const contexto = await navegador.newContext();
  const pagina = await contexto.newPage();
  await pagina.goto(`http://127.0.0.1:${porta}/curriculo/?lang=${lang}`, { waitUntil: 'networkidle' });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.emulateMedia({ media: 'print' });
  const pdf = await pagina.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
  const paginas = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  writeFileSync(join(raiz, 'public', nome), pdf);
  writeFileSync(join(dist, nome), pdf);
  await contexto.close();
  console.log(`${nome}: ${(pdf.length / 1024).toFixed(0)} KB, ${paginas} página(s)`);
  if (paginas > 1) passou = true;
}
await navegador.close();
servidor.close();

if (passou) console.warn('Aviso: passou de uma página. Enxugue o texto ou ajuste o CSS de impressão.');
