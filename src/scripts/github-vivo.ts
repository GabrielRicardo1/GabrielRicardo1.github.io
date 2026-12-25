// Dados do GitHub ao vivo.
//
// O HTML já sai do build com a última leitura da API (scripts/github.mjs), então a
// página funciona sem isso. No navegador, depois que a página carrega, buscamos a
// versão atual na API pública, guardamos por 15 minutos no localStorage e trocamos
// só os trechos marcados com data-gh-*. Se a API falhar ou bater no limite de
// requisições, fica o que já estava na tela e o aviso de sincronização diz de quando
// são os dados.

import type { ItemAtividade } from '../lib/dados';
import { aoMudarIdioma, locale, txt } from './idioma';

type Estado = {
  em: number;
  publicos: number;
  push: Record<string, string>;
  descricao: Record<string, string>;
  atividade: ItemAtividade[];
};

type Base = { gerado_em: string; atividade: ItemAtividade[] };

const USUARIO = 'GabrielRicardo1';
const API = 'https://api.github.com/';
const CHAVE = 'github-vivo:v1';
const PAUSA = 'github-vivo:pausa';
const VALIDADE = 15 * 60_000;
const ITENS = 6;

const ouvintes: ((e: Estado) => void)[] = [];
let atual: Estado | null = null;

export function aoAtualizar(fn: (e: Estado) => void) {
  ouvintes.push(fn);
  if (atual) fn(atual);
}

// ---------- datas ----------

// um formatador por língua, criado na primeira vez que é usado
const rtfs = new Map<string, Intl.RelativeTimeFormat>();
const rtf = () => {
  const l = locale();
  if (!rtfs.has(l)) rtfs.set(l, new Intl.RelativeTimeFormat(l, { numeric: 'auto' }));
  return rtfs.get(l)!;
};
const PASSOS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 864e5],
  ['month', 30 * 864e5],
  ['week', 7 * 864e5],
  ['day', 864e5],
  ['hour', 36e5],
  ['minute', 6e4],
];

export function relativo(iso: string | number) {
  // data no futuro (relógio do visitante atrasado) conta como agora
  const diff = Math.min(0, new Date(iso).getTime() - Date.now());
  if (Math.abs(diff) < 6e4) return txt('agoraHaPouco');
  for (const [unidade, ms] of PASSOS) if (Math.abs(diff) >= ms) return rtf().format(Math.round(diff / ms), unidade);
  return txt('agoraHaPouco');
}

function atualizarTempos() {
  document.querySelectorAll<HTMLTimeElement>('time[data-relativo]').forEach((t) => {
    t.textContent = relativo(t.dateTime);
    t.title = new Date(t.dateTime).toLocaleString(locale(), { dateStyle: 'long', timeStyle: 'short' });
  });
}

// ---------- API ----------

async function json<T>(caminho: string): Promise<T> {
  const r = await fetch(API + caminho, { headers: { Accept: 'application/vnd.github+json' } });
  if (r.status === 403 || r.status === 429) {
    // sem requisições até o reset informado pela API
    const reset = Number(r.headers.get('x-ratelimit-reset')) * 1000 || Date.now() + 10 * 60_000;
    guardar(PAUSA, reset);
    throw new Error(`limite da API até ${new Date(reset).toISOString()}`);
  }
  if (!r.ok) throw new Error(`${r.status} em ${caminho}`);
  return r.json() as Promise<T>;
}

type RepoApi = { name: string; private: boolean; fork: boolean; archived: boolean; pushed_at: string; description: string | null };
const MANUTENCAO = /^(translate|ci\b|ci:|bump|merge|chore|build\(deps)|dependabot|actions versions|permissions/i;
type CommitApi = { sha: string; html_url: string; commit: { message: string; author?: { date: string }; committer?: { date: string } } };

async function buscar(base: Base, anterior: Estado | null): Promise<Estado> {
  const [usuario, repos] = await Promise.all([
    json<{ public_repos: number }>(`users/${USUARIO}`),
    json<RepoApi[]>(`users/${USUARIO}/repos?per_page=100&sort=pushed`),
  ]);
  const publicos = repos.filter((r) => !r.private);
  const recentes = publicos.filter((r) => !r.fork && !r.archived && r.name !== USUARIO).slice(0, ITENS);

  // commit só é buscado de novo quando o repositório recebeu push depois da última leitura
  const conhecidos = new Map([...base.atividade, ...(anterior?.atividade ?? [])].map((a) => [a.repo, a]));
  const atividade = await Promise.all(
    recentes.map(async (r): Promise<ItemAtividade> => {
      const k = conhecidos.get(r.name);
      if (k && k.push === r.pushed_at) return k;
      try {
        // commits de manutenção (tradução, CI, dependências) dão lugar ao último commit de conteúdo
        const lista = await json<CommitApi[]>(`repos/${USUARIO}/${r.name}/commits?per_page=15`);
        const c = lista.find((x) => !MANUTENCAO.test(x.commit.message)) ?? lista[0];
        return {
          repo: r.name,
          push: r.pushed_at,
          mensagem: c.commit.message.split('\n')[0].slice(0, 140),
          data: c.commit.committer?.date ?? c.commit.author?.date ?? r.pushed_at,
          sha: c.sha.slice(0, 7),
          url: c.html_url,
        };
      } catch {
        return { repo: r.name, push: r.pushed_at, mensagem: '', data: r.pushed_at, sha: '', url: `https://github.com/${USUARIO}/${r.name}` };
      }
    }),
  );

  return {
    em: Date.now(),
    publicos: usuario.public_repos,
    push: Object.fromEntries(publicos.map((r) => [r.name, r.pushed_at])),
    descricao: Object.fromEntries(publicos.filter((r) => r.description).map((r) => [r.name, r.description!])),
    atividade,
  };
}

// ---------- armazenamento ----------

function ler<T>(chave: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(chave) ?? 'null') as T | null;
  } catch {
    return null;
  }
}

function guardar(chave: string, valor: unknown) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // modo privado ou cota cheia: segue sem cache
  }
}

// ---------- tela ----------

function aplicar(e: Estado) {
  atual = e;
  document.querySelectorAll<HTMLElement>('[data-gh-publicos]').forEach((el) => (el.textContent = String(e.publicos)));
  document.querySelectorAll<HTMLTimeElement>('time[data-gh-push]').forEach((t) => {
    const iso = e.push[t.dataset.ghPush!];
    if (iso) t.dateTime = iso;
  });
  document.querySelectorAll<HTMLElement>('[data-gh-descricao]').forEach((el) => {
    const d = e.descricao[el.dataset.ghDescricao!];
    if (d) el.textContent = d;
  });
  atualizarTempos();
  ouvintes.forEach((fn) => fn(e));
}

type Sinal = 'buscando' | 'ok' | 'antigo' | 'base';

let ultimoSinal: [Sinal, string | number] | null = null;

function sinalizar(sinal: Sinal, quando: string | number) {
  ultimoSinal = [sinal, quando];
  const textos: Record<Sinal, string> = {
    buscando: txt('buscando'),
    ok: txt('sincronizado', { quando: relativo(quando) }),
    antigo: txt('indisponivel', { quando: relativo(quando) }),
    base: txt('lidos', { quando: relativo(quando) }),
  };
  document.querySelectorAll<HTMLElement>('[data-gh-sync]').forEach((el) => {
    el.dataset.estado = sinal;
    const alvo = el.querySelector<HTMLElement>('[data-gh-sync-texto]') ?? el;
    alvo.textContent = textos[sinal];
  });
}

async function sincronizar(base: Base) {
  const cache = ler<Estado>(CHAVE);
  if (cache) aplicar(cache);

  const fresco = cache && Date.now() - cache.em < VALIDADE;
  const pausa = ler<number>(PAUSA) ?? 0;
  const economia = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (fresco || Date.now() < pausa || economia || !navigator.onLine) {
    sinalizar(fresco ? 'ok' : cache ? 'antigo' : 'base', cache?.em ?? base.gerado_em);
    return;
  }

  if (!cache) sinalizar('buscando', base.gerado_em);
  try {
    const novo = await buscar(base, cache);
    guardar(CHAVE, novo);
    aplicar(novo);
    sinalizar('ok', novo.em);
  } catch {
    sinalizar(cache ? 'antigo' : 'base', cache?.em ?? base.gerado_em);
  }
}

export function iniciar() {
  const el = document.getElementById('github-base');
  if (!el) return;
  const base = JSON.parse(el.textContent!) as Base;
  atualizarTempos();
  const rodar = () => void sincronizar(base);
  // depois que a página terminou de carregar, para não disputar com o conteúdo
  if ('requestIdleCallback' in window) requestIdleCallback(rodar, { timeout: 2500 });
  else setTimeout(rodar, 300);
  // volta para a aba depois de um tempo: confere de novo se o cache venceu
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') rodar();
  });
  const redesenhar = () => {
    atualizarTempos();
    if (ultimoSinal) sinalizar(...ultimoSinal);
  };
  setInterval(redesenhar, 60_000);
  // troca de idioma: datas relativas, aviso de sincronização e lista de commits
  aoMudarIdioma(() => {
    redesenhar();
    if (atual) ouvintes.forEach((fn) => fn(atual!));
  });
}
