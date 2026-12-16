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

const nf = (v: number, casas: number) =>
  v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

export function formatar(v: number, f: Formato, curto = false): string {
  switch (f) {
    case 'multiplo':
      return `R$ ${nf(v, 2)}`;
    case 'pct':
      return `${nf(v * 100, curto ? 0 : 1)}%`;
    case 'inteiro':
      return nf(v, 0);
    case 'moeda-mil':
      return curto ? `R$ ${nf(v / 1e6, 1)} mi` : `R$ ${nf(v / 1e3, 0)} mil`;
    case 'nota':
      return nf(v, 2);
  }
}

export const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

export function rotuloData(iso: string) {
  const [a, m, d] = iso.split('-').map(Number);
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
