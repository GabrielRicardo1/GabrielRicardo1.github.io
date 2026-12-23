import { getCollection, type CollectionEntry } from 'astro:content';
import github from '../data/github.json';
import imagens from '../data/imagens.json';
import { textos, ingles, type Par } from '../i18n';

export type Projeto = CollectionEntry<'projetos'>;

export async function projetos(): Promise<Projeto[]> {
  const todos = await getCollection('projetos');
  return todos.sort((a, b) => a.data.ordem - b.data.ordem);
}

export const temPagina = (p: Projeto) => p.data.nivel !== 'arquivo';
// os dados do projeto em inglês (o bloco en do YAML por cima do português)
export const emIngles = (p: Projeto) => ingles(p.data as Projeto['data'] & { en?: unknown });
export const urlProjeto = (p: Projeto) =>
  temPagina(p) ? `/projetos/${p.id}/` : `https://github.com/GabrielRicardo1/${p.data.repos[0]}`;

// ---------- GitHub ----------

export type Commit = { mensagem: string; data: string; sha: string; url: string };
export type ItemAtividade = Commit & { repo: string; push: string };

export type Repo = {
  url: string;
  descricao: string;
  homepage: string | null;
  criado: string;
  atualizado: string;
  estrelas: number;
  topicos: string[];
  licenca: string | null;
  linguagens: Record<string, number>;
  commits: number;
  ultimo_commit?: Commit | null;
};

const repos = github.repos as Record<string, Repo>;
export const GITHUB = {
  gerado_em: github.gerado_em,
  usuario: github.usuario,
  atividade: ((github as { atividade?: ItemAtividade[] }).atividade ?? []) as ItemAtividade[],
};

// repositório -> página do projeto no site, para a atividade recente apontar para a história
export async function projetosPorRepo() {
  const mapa: Record<string, { titulo: Par; href: string }> = {};
  for (const p of await projetos()) for (const r of p.data.repos) mapa[r] ??= { titulo: { pt: p.data.titulo, en: emIngles(p).titulo }, href: urlProjeto(p) };
  mapa['GabrielRicardo1.github.io'] ??= { titulo: textos('atividade').esteSite, href: '/' };
  return mapa;
}

export function repo(nome: string): Repo | undefined {
  return repos[nome];
}

// cores próximas das usadas pelo GitHub, puxadas para a paleta do site
const CORES_LINGUAGEM: Record<string, string> = {
  TypeScript: '#3a6ea5',
  JavaScript: '#c9a227',
  Python: '#2f5d8a',
  'Jupyter Notebook': '#d0743c',
  HTML: '#c4553a',
  CSS: '#6b5ba8',
  C: '#6e7781',
  'C#': '#3f8a4a',
  Dockerfile: '#384d54',
  PLpgSQL: '#336791',
  Shell: '#5a8a3c',
  PowerShell: '#3d5a80',
};
export const corLinguagem = (l: string) => CORES_LINGUAGEM[l] ?? '#9a9486';

export const OUTRAS = 'Outras';

export function linguagens(nomes: string[], limite = 4) {
  const soma: Record<string, number> = {};
  for (const n of nomes) for (const [l, b] of Object.entries(repo(n)?.linguagens ?? {})) soma[l] = (soma[l] ?? 0) + b;
  const total = Object.values(soma).reduce((a, b) => a + b, 0) || 1;
  const lista = Object.entries(soma)
    .map(([nome, bytes]) => ({ nome, pct: bytes / total, cor: corLinguagem(nome) }))
    .sort((a, b) => b.pct - a.pct);
  // linguagens abaixo de 1% só poluem a legenda: entram em "Outras" ou somem
  const principais = lista.slice(0, limite).filter((l) => l.pct >= 0.01);
  const resto = 1 - principais.reduce((a, l) => a + l.pct, 0);
  if (resto >= 0.01) principais.push({ nome: OUTRAS, pct: resto, cor: '#c9c3b5' });
  return principais;
}

// ---------- imagens ----------

const META = imagens as Record<string, { w: number; h: number }>;

export function imagem(chave: string) {
  const m = META[chave];
  if (!m) throw new Error(`Imagem não encontrada em imagens.json: ${chave}`);
  const base = `/img/projetos/${chave}`;
  return {
    src: `${base}-1600.webp`,
    srcset: `${base}-800.webp 800w, ${base}-1600.webp ${m.w}w`,
    width: m.w,
    height: m.h,
  };
}

// ---------- formatos ----------

// cada formato devolve as duas línguas: { pt, en }
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MESES_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function mesAno(iso: string): Par {
  const d = new Date(iso);
  return { pt: `${MESES[d.getUTCMonth()]}/${d.getUTCFullYear()}`, en: `${MESES_EN[d.getUTCMonth()]} ${d.getUTCFullYear()}` };
}

const data = (iso: string, month: 'short' | 'long'): Par => {
  const o: Intl.DateTimeFormatOptions = { day: 'numeric', month, year: 'numeric', timeZone: 'America/Sao_Paulo' };
  return { pt: new Date(iso).toLocaleDateString('pt-BR', o).replace(/\./g, ''), en: new Date(iso).toLocaleDateString('en-US', o) };
};
export const dataCurta = (iso: string) => data(iso, 'short');
export const dataLonga = (iso: string) => data(iso, 'long');

export const pct = (v: number, casas = 0): Par => {
  const o = { minimumFractionDigits: casas, maximumFractionDigits: casas };
  return { pt: `${(v * 100).toLocaleString('pt-BR', o)}%`, en: `${(v * 100).toLocaleString('en-US', o)}%` };
};
