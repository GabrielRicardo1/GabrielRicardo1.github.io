// Confere os links do site gerado em dist/.
//
//   npm run build && npm run links            só links internos e âncoras
//   npm run links -- --externos               também abre os links externos
//
// Sai com código 1 se achar algum quebrado, para o deploy parar antes de publicar.

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, resolve, relative, sep } from 'node:path';

const dist = resolve(import.meta.dirname, '..', 'dist');
const site = 'https://gabrielricardo1.github.io';
const externos = process.argv.includes('--externos');

if (!existsSync(dist)) {
  console.error('Não achei dist/. Rode npm run build antes.');
  process.exit(1);
}

const paginas = [];
(function andar(pasta) {
  for (const nome of readdirSync(pasta)) {
    const p = join(pasta, nome);
    if (statSync(p).isDirectory()) andar(p);
    else if (nome.endsWith('.html')) paginas.push(p);
  }
})(dist);

const html = new Map(paginas.map((p) => [p, readFileSync(p, 'utf8')]));
const ids = new Map([...html].map(([p, h]) => [p, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

// caminho do site (/projetos/lastro/) para o arquivo em dist/
function arquivo(caminho) {
  const limpo = decodeURIComponent(caminho.split(/[?#]/)[0]);
  const alvo = join(dist, limpo);
  if (limpo.endsWith('/')) return join(alvo, 'index.html');
  if (existsSync(alvo) && statSync(alvo).isFile()) return alvo;
  if (existsSync(join(alvo, 'index.html'))) return join(alvo, 'index.html');
  return alvo;
}

const quebrados = [];
const lista = new Set();

for (const [pagina, h] of html) {
  const deOnde = '/' + relative(dist, pagina).split(sep).join('/').replace(/index\.html$/, '');
  const refs = [...h.matchAll(/\s(?:href|src)="([^"]+)"/g), ...h.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) =>
    m[0].includes('srcset') ? m[1].split(',').map((s) => s.trim().split(/\s+/)[0]) : [m[1]],
  );

  for (let ref of refs) {
    if (/^(mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    // endereços completos do domínio podem ser de outro repositório (as demos em /lastro/, por exemplo)
    const absoluto = ref.startsWith(site);
    if (absoluto) ref = ref.slice(site.length) || '/';

    if (/^https?:\/\//.test(ref)) {
      lista.add(ref);
      continue;
    }

    if (ref.startsWith('#')) {
      const id = ref.slice(1);
      if (id && !ids.get(pagina).has(id)) quebrados.push(`${deOnde}: âncora ${ref} não existe na página`);
      continue;
    }

    const caminho = ref.startsWith('/') ? ref : new URL(ref, site + deOnde).pathname;
    const alvo = arquivo(caminho);
    if (!existsSync(alvo)) {
      if (absoluto) {
        lista.add(site + ref);
        continue;
      }
      quebrados.push(`${deOnde}: ${ref} não existe`);
      continue;
    }
    const ancora = ref.split('#')[1];
    if (ancora && alvo.endsWith('.html') && !ids.get(alvo)?.has(ancora)) quebrados.push(`${deOnde}: ${ref} aponta para uma âncora que não existe`);
  }
}

if (externos) {
  console.log(`Conferindo ${lista.size} links externos...`);
  for (const url of lista) {
    try {
      let r = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (r.status === 405 || r.status === 403) r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000) });
      // o LinkedIn responde 999 para quem não é navegador; não é link quebrado
      if (r.status >= 400 && r.status !== 999) quebrados.push(`externo ${r.status}: ${url}`);
    } catch (e) {
      quebrados.push(`externo sem resposta: ${url} (${e.message})`);
    }
  }
}

console.log(`${paginas.length} páginas conferidas${externos ? `, ${lista.size} links externos` : ` (${lista.size} links externos não abertos; use --externos)`}.`);
if (quebrados.length) {
  const unicos = [...new Set(quebrados)];
  console.error(`\n${unicos.length} problema(s):\n  ` + unicos.join('\n  '));
  process.exit(1);
}
console.log('Nenhum link quebrado.');
