// Markdown mínimo para os textos do conteúdo: parágrafos, listas, blocos de código,
// **negrito**, *itálico*, `código` e [link](url). Tudo é escapado antes.

const escapar = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inline(s: string): string {
  const codigos: string[] = [];
  let t = escapar(s).replace(/`([^`]+)`/g, (_, c) => {
    codigos.push(c);
    return `\u0000${codigos.length - 1}\u0000`;
  });
  t = t
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, (_, txt, url) => {
      const externo = url.startsWith('http');
      return `<a href="${url}"${externo ? ' target="_blank" rel="noopener"' : ''}>${txt}</a>`;
    });
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codigos[Number(i)]}</code>`);
}

export function md(s: string | undefined): string {
  if (!s) return '';
  const linhas = s.replace(/\r/g, '').split('\n');
  const html: string[] = [];
  let paragrafo: string[] = [];
  let lista: string[] = [];

  const fecharParagrafo = () => {
    if (paragrafo.length) html.push(`<p>${inline(paragrafo.join(' '))}</p>`);
    paragrafo = [];
  };
  const fecharLista = () => {
    if (lista.length) html.push(`<ul>${lista.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`);
    lista = [];
  };

  for (let i = 0; i < linhas.length; i++) {
    const linha = linhas[i];
    if (linha.trim().startsWith('```')) {
      fecharParagrafo();
      fecharLista();
      const bloco: string[] = [];
      i++;
      while (i < linhas.length && !linhas[i].trim().startsWith('```')) bloco.push(linhas[i++]);
      html.push(`<pre class="codigo"><code>${escapar(bloco.join('\n'))}</code></pre>`);
      continue;
    }
    if (/^\s*-\s+/.test(linha)) {
      fecharParagrafo();
      lista.push(linha.replace(/^\s*-\s+/, ''));
      continue;
    }
    if (!linha.trim()) {
      fecharParagrafo();
      fecharLista();
      continue;
    }
    fecharLista();
    paragrafo.push(linha.trim());
  }
  fecharParagrafo();
  fecharLista();
  return html.join('\n');
}
