// Confere se a versão em inglês de um conteúdo tem a mesma forma da versão em
// português: cada texto traduzível precisa existir e não pode estar vazio, as listas
// têm o mesmo tamanho e nada sobra do lado do inglês. Usado pelo schema dos projetos
// (falha o build) e por scripts/checar-i18n.mjs.

// campos que não se traduzem: classificação, links, caminhos de imagem, números do mapa
export const NAO_TRADUZ = new Set([
  'categorias',
  'nivel',
  'ordem',
  'ano',
  'status',
  'repos',
  'demo',
  'docs',
  'capa',
  'mapa',
  'src',
  'simulado',
  'demo_embutida',
  'graficos',
  'linguagem',
  'en',
]);

// campos que podem ficar só em português (código, por exemplo)
export const OPCIONAL = new Set(['conteudo']);

export function paridade(pt: unknown, en: unknown, caminho = 'en'): string[] {
  const erros: string[] = [];

  if (typeof pt === 'string') {
    if (typeof en !== 'string' || !en.trim()) erros.push(`${caminho}: tradução faltando`);
    return erros;
  }

  if (Array.isArray(pt)) {
    const lista = en === undefined && pt.length === 0 ? [] : en;
    if (!Array.isArray(lista)) return [`${caminho}: esperava uma lista com ${pt.length} itens`];
    if (lista.length !== pt.length) erros.push(`${caminho}: ${lista.length} itens em inglês, ${pt.length} em português`);
    pt.forEach((v, i) => erros.push(...paridade(v, lista[i], `${caminho}[${i}]`)));
    return erros;
  }

  if (pt && typeof pt === 'object') {
    if (!en || typeof en !== 'object' || Array.isArray(en)) return [`${caminho}: tradução faltando`];
    const o = pt as Record<string, unknown>;
    const e = en as Record<string, unknown>;
    for (const [k, v] of Object.entries(o)) {
      if (NAO_TRADUZ.has(k) || v === undefined || typeof v === 'number' || typeof v === 'boolean') continue;
      if (OPCIONAL.has(k) && e[k] === undefined) continue;
      erros.push(...paridade(v, e[k], `${caminho}.${k}`));
    }
    for (const k of Object.keys(e)) {
      if (!(k in o) || NAO_TRADUZ.has(k)) erros.push(`${caminho}.${k}: não existe em português`);
    }
    return erros;
  }

  return erros;
}

// junta a tradução ao original: textos trocados, o resto (links, números, imagens) igual
export function mesclar<T>(pt: T, en: unknown): T {
  if (en === undefined || en === null) return pt;
  if (typeof pt === 'string') return (typeof en === 'string' ? en : pt) as T;
  if (Array.isArray(pt)) return pt.map((v, i) => mesclar(v, (en as unknown[])[i])) as T;
  if (pt && typeof pt === 'object') {
    const saida: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(pt as Record<string, unknown>)) {
      if (k === 'en') continue;
      saida[k] = NAO_TRADUZ.has(k) ? v : mesclar(v, (en as Record<string, unknown>)[k]);
    }
    return saida as T;
  }
  return pt;
}
