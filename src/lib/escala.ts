// Escalas e formatos dos gráficos (renderizados no build, em SVG).

export function marcas(min: number, max: number, alvo = 5): number[] {
  const bruto = (max - min) / Math.max(1, alvo - 1);
  const pot = 10 ** Math.floor(Math.log10(bruto));
  const passo = [1, 2, 2.5, 5, 10].map((m) => m * pot).find((p) => p >= bruto) ?? bruto;
  const ini = Math.floor(min / passo) * passo;
  const fim = Math.ceil(max / passo) * passo;
  const out: number[] = [];
  for (let v = ini; v <= fim + passo / 2; v += passo) out.push(Number(v.toFixed(10)));
  return out;
}

export type Formato = 'multiplo' | 'pct' | 'inteiro' | 'moeda-mil' | 'nota';
type Idioma = 'pt-BR' | 'en';

// a moeda continua em reais nas duas línguas; muda só a pontuação (R$ 1,25 / R$ 1.25)
const nf = (v: number, casas: number, l: Idioma) =>
  v.toLocaleString(l === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

export function formatar(v: number, f: Formato, curto = false, l: Idioma = 'pt-BR'): string {
  const en = l === 'en';
  switch (f) {
    case 'multiplo':
      return `R$ ${nf(v, 2, l)}`;
    case 'pct':
      return `${nf(v * 100, curto ? 0 : 1, l)}%`;
    case 'inteiro':
      return nf(v, 0, l);
    case 'moeda-mil':
      if (curto) return en ? `R$ ${nf(v / 1e6, 1, l)}M` : `R$ ${nf(v / 1e6, 1, l)} mi`;
      return en ? `R$ ${nf(v / 1e3, 0, l)}k` : `R$ ${nf(v / 1e3, 0, l)} mil`;
    case 'nota':
      return nf(v, 2, l);
  }
}

// as duas línguas de uma vez, para o que é desenhado no build
export const formatarPar = (v: number, f: Formato, curto = false) => ({ pt: formatar(v, f, curto, 'pt-BR'), en: formatar(v, f, curto, 'en') });

export const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const MESES_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function rotuloData(iso: string, l: Idioma = 'pt-BR') {
  const [a, m, d] = iso.split('-').map(Number);
  if (l === 'en') return d ? `${MESES_EN[m - 1]} ${d}, ${a}` : `${MESES_EN[m - 1]} ${a}`;
  return d ? `${d} ${MESES[m - 1]} ${a}` : `${MESES[m - 1]}/${a}`;
}

// afasta rótulos verticais que se sobrepõem
export function espalhar(ys: number[], gap: number, min: number, max: number): number[] {
  const ordem = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y);
  for (let k = 1; k < ordem.length; k++) ordem[k].y = Math.max(ordem[k].y, ordem[k - 1].y + gap);
  const excesso = ordem.length ? ordem[ordem.length - 1].y - max : 0;
  if (excesso > 0) for (const o of ordem) o.y -= excesso;
  for (let k = ordem.length - 2; k >= 0; k--) ordem[k].y = Math.min(ordem[k].y, ordem[k + 1].y - gap);
  for (const o of ordem) o.y = Math.max(o.y, min);
  const out = new Array(ys.length);
  for (const o of ordem) out[o.i] = o.y;
  return out;
}
