// Troca de idioma no navegador. O script inline do <head> (layouts/Base.astro) já põe
// o <html lang> certo antes da primeira pintura; aqui ficam o seletor, os atributos
// (alt, title, aria-label…) e o aviso para quem desenha texto em JS.

import type { Dicionario } from '../i18n/pt-BR';

export type Idioma = 'pt-BR' | 'en';

const CHAVE = 'lang';

export const idioma = (): Idioma => (document.documentElement.lang === 'en' ? 'en' : 'pt-BR');
export const locale = () => (idioma() === 'en' ? 'en-US' : 'pt-BR');
export const escolher = <T>(pt: T, en: T): T => (idioma() === 'en' ? en : pt);

// textos que os scripts escrevem: vêm do dicionário, gravados na página pelo Base.astro
type ChaveCliente = keyof Dicionario['cliente'];
let cliente: Record<ChaveCliente, { pt: string; en: string }> | null = null;

export function txt(chave: ChaveCliente, valores: Record<string, string | number> = {}) {
  cliente ??= JSON.parse(document.getElementById('i18n-cliente')?.textContent ?? '{}');
  const par = cliente![chave];
  const s = par ? (idioma() === 'en' ? par.en : par.pt) : chave;
  return s.replace(/\{(\w+)\}/g, (_, k: string) => {
    const v = valores[k];
    return typeof v === 'number' ? v.toLocaleString(locale()) : String(v ?? '');
  });
}

export function aoMudarIdioma(fn: (l: Idioma) => void) {
  document.addEventListener('idioma', (e) => fn((e as CustomEvent<Idioma>).detail));
}

function lerEscolha(): Idioma {
  try {
    return localStorage.getItem(CHAVE) === 'en' ? 'en' : 'pt-BR';
  } catch {
    return 'pt-BR';
  }
}

// cada elemento com data-i18n="alt title" tem o inglês em data-en-alt, data-en-title;
// o português é guardado em data-pt-* na primeira troca. "texto" é o próprio conteúdo.
function trocarAtributos(l: Idioma, raiz: ParentNode = document) {
  raiz.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    for (const nome of el.dataset.i18n!.split(' ')) {
      const pt = `data-pt-${nome}`;
      if (!el.hasAttribute(pt)) el.setAttribute(pt, (nome === 'texto' ? el.textContent : el.getAttribute(nome)) ?? '');
      const valor = el.getAttribute(l === 'en' ? `data-en-${nome}` : pt) ?? '';
      if (nome === 'texto') el.textContent = valor;
      else el.setAttribute(nome, valor);
    }
  });
}

export function aplicarIdioma(l: Idioma, salvar = false) {
  const html = document.documentElement;
  const mudou = html.lang !== l;
  html.lang = l;
  trocarAtributos(l);
  document.querySelectorAll<HTMLButtonElement>('[data-idioma]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.idioma === l)));
  if (salvar) {
    try {
      localStorage.setItem(CHAVE, l);
    } catch {
      // modo privado: vale só para esta página
    }
  }
  if (mudou) document.dispatchEvent(new CustomEvent<Idioma>('idioma', { detail: l }));
}

export function iniciarIdioma() {
  // o <head> já decidiu o lang; aqui só alinha atributos e botões
  if (idioma() === 'en') trocarAtributos('en');
  document.querySelectorAll<HTMLButtonElement>('[data-idioma]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.idioma === idioma()));
    b.addEventListener('click', () => aplicarIdioma(b.dataset.idioma === 'en' ? 'en' : 'pt-BR', true));
  });
  // voltar pelo histórico (bfcache) ou trocar em outra aba: segue a última escolha
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) aplicarIdioma(lerEscolha());
  });
  window.addEventListener('storage', (e) => {
    if (e.key === CHAVE) aplicarIdioma(lerEscolha());
  });
}
