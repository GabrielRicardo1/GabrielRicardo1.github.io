// Português (padrão) e inglês. O site sai do build com as duas línguas no HTML:
// <T> escreve cada texto duas vezes (<t-pt> e <t-en>) e o CSS mostra só a do
// <html lang>. A troca no navegador é instantânea e não recarrega a página
// (src/scripts/idioma.ts). Os textos da interface ficam em pt-BR.ts e en.ts; os dos
// projetos, no bloco en de cada YAML; os do perfil, no campo en de cada item.

import { ptBR } from './pt-BR';
import { en } from './en';
import { mesclar } from './paridade';

export type Idioma = 'pt-BR' | 'en';
export const IDIOMAS: Idioma[] = ['pt-BR', 'en'];
export const LOCALE: Record<Idioma, string> = { 'pt-BR': 'pt-BR', en: 'en-US' };

export type Par = { pt: string; en: string };
// texto simples vale igual nas duas línguas (nomes próprios, siglas, números inteiros)
export type Texto = string | Par;

export function par(pt: string, en: string | undefined, onde = ''): Par {
  if (typeof en !== 'string' || !en.trim()) throw new Error(`Tradução faltando${onde ? ` em ${onde}` : ''}: "${pt.slice(0, 80)}"`);
  return { pt, en };
}

export const comoPar = (t: Texto): Par => (typeof t === 'string' ? { pt: t, en: t } : t);
export const em = (t: Texto, l: Idioma) => (typeof t === 'string' ? t : l === 'en' ? t.en : t.pt);

// aplica a mesma transformação nas duas versões (markdown, maiúsculas, recortes)
export function mapa(t: Texto, fn: (s: string, l: Idioma) => string): Par {
  const p = comoPar(t);
  return { pt: fn(p.pt, 'pt-BR'), en: fn(p.en, 'en') };
}

// junta vários textos, cada língua com a sua versão
export function juntar(partes: Texto[], sep: Texto = ''): Par {
  const s = comoPar(sep);
  return { pt: partes.map((p) => em(p, 'pt-BR')).join(s.pt), en: partes.map((p) => em(p, 'en')).join(s.en) };
}

// troca {chave} pelo valor; número é formatado na convenção de cada língua
export function preencher(t: Texto, valores: Record<string, string | number | Par>): Par {
  return mapa(t, (s, l) =>
    s.replace(/\{(\w+)\}/g, (_, k: string) => {
      const v = valores[k];
      if (v === undefined) throw new Error(`Valor faltando para {${k}} em "${s}"`);
      if (typeof v === 'number') return v.toLocaleString(LOCALE[l]);
      return em(v, l);
    }),
  );
}

export function numero(v: number, opcoes: Intl.NumberFormatOptions = {}): Par {
  return { pt: v.toLocaleString('pt-BR', opcoes), en: v.toLocaleString('en-US', opcoes) };
}

// ---------- dicionário ----------

type Pares<T> = T extends string ? Par : T extends readonly (infer U)[] ? Pares<U>[] : { [K in keyof T]: Pares<T[K]> };

function zip(a: unknown, b: unknown, caminho: string): unknown {
  if (typeof a === 'string') return par(a, b as string, caminho);
  if (Array.isArray(a)) return a.map((v, i) => zip(v, (b as unknown[] | undefined)?.[i], `${caminho}[${i}]`));
  return Object.fromEntries(Object.entries(a as object).map(([k, v]) => [k, zip(v, (b as Record<string, unknown> | undefined)?.[k], `${caminho}.${k}`)]));
}

export type Secao = keyof typeof ptBR;
export function textos<S extends Secao>(secao: S): Pares<(typeof ptBR)[S]> {
  return zip(ptBR[secao], en[secao], secao) as Pares<(typeof ptBR)[S]>;
}

// ---------- dados com campo en (projetos, perfil, competências) ----------

// a versão em inglês de um item: os textos do en por cima do original
export function ingles<T extends object>(item: T & { en?: unknown }): T {
  return mesclar(item, item.en);
}

// um campo nas duas línguas, a partir do item original
export function campo<T extends object, K extends keyof T>(item: T & { en?: Partial<Record<K, unknown>> }, k: K): Par {
  const pt = item[k] as unknown as string;
  return par(pt, item.en?.[k] as string | undefined, String(k));
}

// ---------- atributos ----------

// alt, title, aria-label etc.: o português no atributo, o inglês em data-en-*, e o
// script de idioma troca. Com a mesma versão nas duas línguas, só o atributo.
export function atributos(attrs: Record<string, Texto | undefined>): Record<string, string> {
  const saida: Record<string, string> = {};
  const trocar: string[] = [];
  for (const [nome, t] of Object.entries(attrs)) {
    if (t === undefined) continue;
    const p = comoPar(t);
    saida[nome] = p.pt;
    if (p.en !== p.pt) {
      saida[`data-en-${nome}`] = p.en;
      trocar.push(nome);
    }
  }
  if (trocar.length) saida['data-i18n'] = trocar.join(' ');
  return saida;
}
