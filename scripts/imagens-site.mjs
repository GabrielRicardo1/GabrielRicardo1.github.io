// Gera as imagens de compartilhamento (Open Graph, 1200x630) e os ícones em PNG.
//
//   npm run imagens-site
//
// Usa o Edge ou o Chrome já instalados na máquina, pelo playwright-core.
// Rode de novo quando mudar o título ou a capa de um projeto principal.
//
// Saída:
//   public/og.png                 página inicial e páginas sem imagem própria
//   public/og/<projeto>.png       um por projeto principal (nivel: estrategico)
//   public/favicon-32.png
//   public/apple-touch-icon.png

import { readFileSync, readdirSync, mkdirSync, existsSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';
import { chromium } from 'playwright-core';

const raiz = resolve(import.meta.dirname, '..');
const url = (p) => pathToFileURL(join(raiz, p)).href;

const fontes = `
  @font-face { font-family: 'Newsreader'; font-style: normal; font-weight: 200 800;
    src: url(${url('node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2')}) format('woff2'); }
  @font-face { font-family: 'Newsreader'; font-style: italic; font-weight: 200 800;
    src: url(${url('node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2')}) format('woff2'); }
  @font-face { font-family: 'Geist'; font-weight: 100 900;
    src: url(${url('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')}) format('woff2'); }
  @font-face { font-family: 'Geist Mono'; font-weight: 100 900;
    src: url(${url('node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')}) format('woff2'); }
`;

const base = `
  ${fontes}
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #f4f1ea; color: #12161e;
    font-family: 'Geist', sans-serif; -webkit-font-smoothing: antialiased; }
  .mono { font-family: 'Geist Mono', monospace; letter-spacing: 0.08em; text-transform: uppercase; }
  .rotulo { display: flex; align-items: center; gap: 14px; font-size: 17px; color: #7a5a1a; }
  .rotulo::before { content: ''; width: 30px; height: 1.5px; background: currentColor; }
  h1 { font-family: 'Newsreader', serif; font-weight: 400; letter-spacing: -0.025em; line-height: 0.98; }
  em { font-style: italic; color: #7a5a1a; }
  .rodape { position: absolute; left: 72px; right: 72px; bottom: 56px; display: flex;
    justify-content: space-between; align-items: center; padding-top: 22px;
    border-top: 1.5px solid #12161e; font-size: 16px; color: #4a515c; }
  .mono-gr { display: inline-flex; align-items: center; justify-content: center; width: 46px; height: 46px;
    border: 1.5px solid #12161e; border-radius: 50%; font-family: 'Newsreader', serif; font-size: 20px;
    letter-spacing: -0.04em; text-transform: none; color: #12161e; }
  .mono-gr i { color: #7a5a1a; }
  .assina { display: flex; align-items: center; gap: 14px; font-size: 18px; font-weight: 550; color: #12161e; }
`;

const assinatura = `<span class="assina"><span class="mono-gr">G<i>R</i></span>Gabriel Couto Ricardo</span>`;

function paginaInicial() {
  return `<style>${base}
    .tudo { position: absolute; inset: 72px 72px 0; }
    h1 { font-size: 86px; margin-top: 34px; max-width: 1000px; }
  </style>
  <div class="tudo">
    <p class="rotulo mono">Engenharia de dados · Analytics · Mercado financeiro</p>
    <h1>Construo o caminho do dado bruto até a decisão, <em>e desconfio de todo número bonito.</em></h1>
  </div>
  <div class="rodape">${assinatura}<span class="mono">gabrielricardo1.github.io</span></div>`;
}

function projeto(d, capa) {
  const destaques = (d.destaques ?? []).slice(0, 2);
  return `<style>${base}
    .texto { position: absolute; left: 72px; top: 72px; width: 520px; }
    h1 { font-size: ${d.titulo.length > 14 ? 62 : 96}px; margin: 26px 0 20px; }
    .sub { font-family: 'Newsreader', serif; font-size: ${d.titulo.length > 14 ? 24 : 27}px; line-height: 1.3; color: #2b313b; }
    .nums { display: flex; gap: 34px; margin-top: 26px; }
    .nums b { display: block; font-family: 'Newsreader', serif; font-weight: 400; font-size: 46px; line-height: 1; }
    .nums span { display: block; margin-top: 6px; font-size: 14px; line-height: 1.35; color: #4a515c; max-width: 210px; }
    .janela { position: absolute; left: 650px; top: 70px; width: 640px; border-radius: 12px; overflow: hidden;
      background: #0f141c; box-shadow: 0 40px 70px -30px rgba(18,22,30,.55), 0 0 0 1px rgba(18,22,30,.12); }
    .barra { display: flex; gap: 7px; align-items: center; height: 34px; padding: 0 14px; background: #171e29; }
    .barra i { width: 9px; height: 9px; border-radius: 50%; background: #2c3644; }
    .barra span { margin-left: 10px; font-family: 'Geist Mono', monospace; font-size: 12px; color: #a3a9b4; }
    .janela img { display: block; width: 100%; height: 352px; object-fit: cover; object-position: top left; }
    .rodape { left: 72px; right: 72px; }
  </style>
  <div class="texto">
    <p class="rotulo mono">${d.contexto_tipo} · ${d.ano}</p>
    <h1>${d.titulo}</h1>
    <p class="sub">${d.subtitulo}</p>
    <div class="nums">${destaques.map((x) => `<div><b>${x.valor}</b><span>${x.rotulo}</span></div>`).join('')}</div>
  </div>
  <div class="janela"><div class="barra"><i></i><i></i><i></i><span>${(d.demo ?? '').replace(/^https?:\/\//, '').replace(/\/$/, '')}</span></div>
    <img src="${capa}"></div>
  <div class="rodape">${assinatura}<span class="mono">gabrielricardo1.github.io/projetos</span></div>`;
}

// O monograma desenhado em SVG, no tamanho final de cada ícone.
const icone = (quadrado, lado) => `<style>
  ${fontes}
  html, body { margin: 0; width: ${lado}px; height: ${lado}px; background: transparent; }
  svg { display: block; }
</style>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${lado}" height="${lado}">
  ${quadrado ? '<rect width="64" height="64" fill="#12161e"/>' : '<circle cx="32" cy="32" r="32" fill="#12161e"/>'}
  <circle cx="32" cy="32" r="${quadrado ? 24 : 27}" fill="none" stroke="#d4b06a" stroke-width="${lado < 64 ? 2.4 : 1.5}"/>
  <text x="32" y="${quadrado ? 40 : 41.5}" text-anchor="middle" font-family="Newsreader" font-size="${quadrado ? 22 : 26}" letter-spacing="-1" fill="#f4f1ea">G<tspan fill="#d4b06a">R</tspan></text>
</svg>`;

async function abrir() {
  for (const channel of ['msedge', 'chrome']) {
    try {
      return await chromium.launch({ channel });
    } catch {}
  }
  throw new Error('Precisa do Microsoft Edge ou do Google Chrome instalado.');
}

const browser = await abrir();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

// a página precisa vir de um arquivo para poder carregar fontes e imagens locais
const temp = mkdtempSync(join(tmpdir(), 'og-'));
async function foto(html, saida, opcoes = {}) {
  const arq = join(temp, 'pagina.html');
  writeFileSync(arq, `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"></head><body>${html}</body></html>`);
  await page.goto(pathToFileURL(arq).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(raiz, saida), ...opcoes });
  console.log('  ', saida);
}

mkdirSync(join(raiz, 'public/og'), { recursive: true });
await foto(paginaInicial(), 'public/og.png');

const pasta = join(raiz, 'src/content/projetos');
for (const arq of readdirSync(pasta).filter((f) => f.endsWith('.yaml'))) {
  const d = parse(readFileSync(join(pasta, arq), 'utf8'));
  if (d.nivel !== 'estrategico') continue;
  const capa = join(raiz, `public/img/projetos/${d.capa}-1600.webp`);
  if (!existsSync(capa)) throw new Error(`Capa não encontrada: ${capa}`);
  await foto(projeto(d, pathToFileURL(capa).href), `public/og/${arq.replace('.yaml', '')}.png`);
}

for (const [quadrado, lado, saida] of [
  [false, 32, 'public/favicon-32.png'],
  [true, 180, 'public/apple-touch-icon.png'],
]) {
  await page.setViewportSize({ width: lado, height: lado });
  await foto(icone(quadrado, lado), saida, { omitBackground: true });
}
await browser.close();
rmSync(temp, { recursive: true, force: true });
