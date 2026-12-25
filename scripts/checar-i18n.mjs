// Confere as traduções do site.
//
//   npm run i18n                 tudo
//   npm run i18n -- lastro.yaml  só os projetos indicados
//
// Erros (saída 1): chave faltando ou sobrando entre src/i18n/pt-BR.ts e src/i18n/en.ts,
// texto vazio, campo do projeto sem a versão em inglês, travessão ou palavra proibida
// no inglês, texto em português escrito direto nos componentes.
// Avisos (não falham): números diferentes entre o português e o inglês de um mesmo
// texto, letras acentuadas no inglês fora de NOMES_PROPRIOS. Servem para revisar à mão.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, relative } from 'node:path';
import { parse } from 'yaml';
import { paridade, NAO_TRADUZ } from '../src/i18n/paridade.ts';

const raiz = resolve(import.meta.dirname, '..');
const pastaProjetos = join(raiz, 'src', 'content', 'projetos');
const filtro = process.argv.slice(2).filter((a) => a.endsWith('.yaml'));
const so = filtro.length > 0;

const erros = [];
const avisos = [];

// ---------- números ----------

const MULT_PT = { mil: 1e3, mi: 1e6, milhão: 1e6, milhões: 1e6, bi: 1e9, bilhão: 1e9, bilhões: 1e9 };
const MULT_EN = { thousand: 1e3, k: 1e3, million: 1e6, m: 1e6, mn: 1e6, billion: 1e9, bn: 1e9 };

const MESES_PT = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const MESES_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ABREV_PT = MESES_PT.map((m) => m.slice(0, 3));
const ABREV_EN = MESES_EN.map((m) => m.slice(0, 3));
const dois = (n) => String(n).padStart(2, '0');

// Formatos que mudam de uma língua para a outra sem mudar o valor:
// - parâmetros colados num nome, como SARIMA(0,1,1) ou NUMERIC(10,2), são iguais nas duas
//   línguas e viram um marcador (sem isso, "0,1" vira 0.1 no português);
// - horas: 13h no português, 1 p.m. ou 13:00 no inglês viram o mesmo marcador 13:00;
// - nome de mês vira o número do mês, para "12/03/2020" bater com "March 12, 2020",
//   "1 a 7 de novembro de 2026" com "November 1 to 7, 2026" e "mai a ago/2026" com
//   "May to Aug 2026". No inglês só com maiúscula, para "may" de verbo não contar; no
//   português a abreviação só antes de "/ano" (ou de "a mês/ano"), porque "dez" e "mar"
//   também são palavras.
function marcadores(texto, idioma) {
  const saida = [];
  const tirar = (re, fn) => {
    texto = texto.replace(re, (...m) => {
      saida.push(fn(...m));
      return ' ';
    });
  };
  tirar(/(?<=[\p{L}\d_)])\((\d+(?:,\d+)+)\)/gu, (_, p) => `(${p})`);
  if (idioma === 'pt') {
    tirar(/\b(\d{1,2})h(\d{2})?\b/g, (_, h, min) => `${dois(h)}:${min ?? '00'}`);
    texto = texto.replace(new RegExp(`(?<!\\p{L})(${MESES_PT.join('|')})(?!\\p{L})`, 'gu'), (m) => ` ${MESES_PT.indexOf(m) + 1} `);
    const abrev = ABREV_PT.join('|');
    texto = texto.replace(new RegExp(`\\b(${abrev})(?=\\/\\d|\\s+a\\s+(?:${abrev})\\/\\d)`, 'g'), (m) => ` ${ABREV_PT.indexOf(m) + 1} `);
  } else {
    tirar(/\b(\d{1,2})(?::(\d{2}))?\s*([ap])\.m\.(?!\w)/gi, (_, h, min, ap) => {
      const h24 = (Number(h) % 12) + (ap.toLowerCase() === 'p' ? 12 : 0);
      return `${dois(h24)}:${min ?? '00'}`;
    });
    texto = texto.replace(new RegExp(`\\b(${MESES_EN.join('|')}|${ABREV_EN.join('|')})\\b`, 'g'), (m) => ` ${ABREV_EN.indexOf(m.slice(0, 3)) + 1} `);
  }
  tirar(/\b(\d{1,2}):(\d{2})\b/g, (_, h, min) => `${dois(h)}:${min}`);
  return { texto, saida };
}

function numeros(original, idioma) {
  const { texto, saida } = marcadores(original, idioma);
  const re =
    idioma === 'pt'
      ? // milhar com ponto, depois versão (4.0, 1.2.3), depois decimal com vírgula
        /(\d{1,3}(?:\.\d{3})+(?![.\d])(?:,\d+)?|\d+(?:\.\d+)+|\d+(?:,\d+)?)(\s*(?:mil|mi|milhão|milhões|bi|bilhão|bilhões)\b)?/giu
      : /(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)+|\d+)(\s*(?:thousand|million|billion|mn|bn)\b|(?:k|M)\b)?/gu;
  for (const m of texto.matchAll(re)) {
    const pontoDeMilhar = /^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(m[1]);
    const versao = /^\d+(?:\.\d+){2,}$/.test(m[1]);
    if (versao) {
      saida.push(m[1]);
      continue;
    }
    const bruto = idioma === 'pt' ? (pontoDeMilhar ? m[1].replace(/\./g, '').replace(',', '.') : m[1].replace(',', '.')) : m[1].replace(/,/g, '');
    const mult = m[2] ? (idioma === 'pt' ? MULT_PT : MULT_EN)[m[2].trim().toLowerCase()] ?? 1 : 1;
    saida.push(Number((Number(bruto) * mult).toPrecision(12)));
  }
  return saida.map(String).sort();
}

// ---------- estilo do inglês ----------

const PROIBIDAS = /\b(seamless(ly)?|robust|leverag(e|es|ed|ing)|unlock(s|ed|ing)?|delve|cutting-edge)\b/i;
const EMOJI = /\p{Extended_Pictographic}/u;

// Nomes próprios que ficam com acento no inglês. A lista é curta de propósito: um nome
// novo entra aqui só depois de conferido, para o aviso de acento continuar apontando
// palavra em português que escapou da tradução.
const NOMES_PROPRIOS = [
  'São Paulo',
  'Paraná',
  'Vigenère',
  'Formação Cientista de Dados', // programa da Data Science Academy
  'Data Science para Análise Multivariada de Dados', // nome do curso
];

function estilo(en, onde) {
  if (/[\u2013\u2014]/.test(en)) erros.push(`${onde}: travessão no inglês`);
  if (EMOJI.test(en)) erros.push(`${onde}: emoji no inglês`);
  const p = en.match(PROIBIDAS);
  if (p) erros.push(`${onde}: palavra proibida "${p[0]}"`);
  if (/\bnot\s+(just|only)\s+\w+[^.]*,\s+(but|it'?s)\b/i.test(en)) avisos.push(`${onde}: construção "not X, but Y"`);
  const semNomes = NOMES_PROPRIOS.reduce((t, nome) => t.replaceAll(nome, ' '), en);
  const acento = semNomes.match(/[^\x00-\x7F\u0370-\u03FF\u2070-\u209F¹“”‘’…·−→×≈≤≥²³√∑σμβαΔ]/gu);
  if (acento) avisos.push(`${onde}: caracteres acentuados no inglês (${[...new Set(acento)].join('')})`);
}

function comparar(pt, en, onde) {
  if (typeof pt !== 'string' || typeof en !== 'string') return;
  estilo(en, onde);
  const a = numeros(pt, 'pt').join(' ');
  const b = numeros(en, 'en').join(' ');
  if (a !== b) avisos.push(`${onde}: números diferentes\n      pt: ${a || '(nenhum)'}\n      en: ${b || '(nenhum)'}`);
}

function percorrer(pt, en, caminho, fn) {
  if (typeof pt === 'string') return fn(pt, en, caminho);
  if (Array.isArray(pt)) return pt.forEach((v, i) => percorrer(v, en?.[i], `${caminho}[${i}]`, fn));
  if (pt && typeof pt === 'object') {
    for (const [k, v] of Object.entries(pt)) if (!NAO_TRADUZ.has(k)) percorrer(v, en?.[k], `${caminho}.${k}`, fn);
  }
}

// ---------- projetos ----------

for (const arquivo of readdirSync(pastaProjetos).filter((f) => f.endsWith('.yaml'))) {
  if (so && !filtro.includes(arquivo)) continue;
  const dados = parse(readFileSync(join(pastaProjetos, arquivo), 'utf8'));
  const { en, ...pt } = dados;
  if (!en) {
    erros.push(`${arquivo}: sem o bloco en`);
    continue;
  }
  for (const e of paridade(pt, en)) erros.push(`${arquivo}: ${e}`);
  percorrer(pt, en, `${arquivo}: en`, comparar);
}

// ---------- dicionários ----------

if (!so) {
  const { ptBR } = await import('../src/i18n/pt-BR.ts');
  const { en } = await import('../src/i18n/en.ts');

  const chaves = (a, b, caminho) => {
    if (typeof a === 'string') {
      if (!a.trim()) erros.push(`${caminho}: vazio em pt-BR`);
      if (typeof b !== 'string') erros.push(`${caminho}: falta em en`);
      else if (!b.trim()) erros.push(`${caminho}: vazio em en`);
      else comparar(a, b, caminho);
      return;
    }
    if (Array.isArray(a)) {
      if (!Array.isArray(b) || a.length !== b.length) erros.push(`${caminho}: listas de tamanhos diferentes`);
      a.forEach((v, i) => chaves(v, b?.[i], `${caminho}[${i}]`));
      return;
    }
    if (a && typeof a === 'object') {
      for (const k of Object.keys(a)) chaves(a[k], b?.[k], `${caminho}.${k}`);
      for (const k of Object.keys(b ?? {})) if (!(k in a)) erros.push(`${caminho}.${k}: sobra em en`);
    }
  };
  chaves(ptBR, en, 'dicionario');

  // dados de perfil e competências: cada item com texto tem a versão en
  const perfil = await import('../src/data/perfil.ts');
  const competencias = await import('../src/data/competencias.ts');
  const categorias = await import('../src/data/categorias.ts');
  const conferirEn = (obj, caminho) => {
    if (Array.isArray(obj)) return obj.forEach((v, i) => conferirEn(v, `${caminho}[${i}]`));
    if (!obj || typeof obj !== 'object') return;
    if ('en' in obj) {
      const { en: e, ...resto } = obj;
      for (const [k, v] of Object.entries(e)) {
        if (typeof v === 'string') {
          if (!v.trim()) erros.push(`${caminho}.en.${k}: vazio`);
          if (typeof resto[k] === 'string') comparar(resto[k], v, `${caminho}.en.${k}`);
          else if (resto[k] === undefined) erros.push(`${caminho}.en.${k}: não existe em português`);
        }
      }
    }
    for (const [k, v] of Object.entries(obj)) if (k !== 'en' && typeof v === 'object') conferirEn(v, `${caminho}.${k}`);
  };
  for (const [nome, mod] of Object.entries({ perfil, competencias, categorias })) {
    for (const [k, v] of Object.entries(mod)) conferirEn(v, `${nome}.${k}`);
  }

  // texto em português direto nos componentes e páginas: tudo deveria vir do dicionário
  const arquivos = [];
  const andar = (dir) => {
    for (const f of readdirSync(dir)) {
      const c = join(dir, f);
      if (statSync(c).isDirectory()) andar(c);
      else if (f.endsWith('.astro')) arquivos.push(c);
    }
  };
  andar(join(raiz, 'src'));
  const PT = /[áàâãéêíóôõúç]|\b(de|da|do|das|dos|para|com|sem|em|no|na|nos|nas|um|uma|os|as|que|não|ao|por)\b/i;
  for (const c of arquivos) {
    let fonte = readFileSync(c, 'utf8');
    fonte = fonte
      .replace(/^---[\s\S]*?\n---/, '')
      .replace(/<style[\s\S]*?<\/style>/g, '')
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<!--[\s\S]*?-->/g, '');
    // tira expressões {…}, com chaves aninhadas
    let semExpr = '';
    let nivel = 0;
    for (const ch of fonte) {
      if (ch === '{') nivel++;
      else if (ch === '}') nivel = Math.max(0, nivel - 1);
      else if (nivel === 0) semExpr += ch;
    }
    const textos = semExpr
      .replace(/<[^>]*>/g, '\n')
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => /\p{L}{2,}/u.test(s));
    // endereços (github.com/…) não são texto
    const endereco = /^[\w.-]+\.[a-z]{2,}(\/\S*)?$/i;
    for (const s of textos) if (PT.test(s) && !endereco.test(s)) erros.push(`${relative(raiz, c)}: texto fora do dicionário: "${s.slice(0, 80)}"`);
    // atributos com texto em português escritos à mão
    // uma tag com lang próprio (o nome de cada idioma no seletor) fica de fora
    const semLang = fonte.replace(/<[^>]*\slang="[^"]*"[^>]*>/g, '');
    for (const m of semLang.matchAll(/\s(alt|title|aria-label|placeholder)="([^"{]*\p{L}[^"]*)"/gu)) {
      if (PT.test(m[2])) erros.push(`${relative(raiz, c)}: atributo ${m[1]} fora do dicionário: "${m[2]}"`);
    }
  }
}

for (const a of avisos) console.log(`aviso  ${a}`);
for (const e of erros) console.log(`erro   ${e}`);
console.log(`\n${erros.length} erro(s), ${avisos.length} aviso(s)`);
process.exit(erros.length ? 1 : 0);
