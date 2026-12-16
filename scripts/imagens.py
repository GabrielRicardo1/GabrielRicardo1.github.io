"""Converte prints e gráficos dos projetos em WebP para o site.

Uso:
    python scripts/imagens.py --lastro ../lastro --olist ../olist-storytelling

Cada imagem sai em duas larguras (800 e 1600) em public/img/projetos/<projeto>/.
Também grava src/data/imagens.json com largura e altura, usados no HTML para evitar salto de layout.
"""
import argparse
import json
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
DESTINO = RAIZ / 'public' / 'img' / 'projetos'
LARGURAS = (800, 1600)

LASTRO = ['visao', 'mercado', 'ativo', 'comparar', 'carteira', 'wealth', 'lab', 'macro', 'linhagem']
OLIST = {
    'figuras': ['c1-5-linha-do-tempo', 'c2-4-prazo-estimado', 'c4-1-atraso-nota', 'c3-2-parcelas',
                'c6-1-desdobramento', 'c7-1-alvo', 'c7-10-backtest', 'c8-2-caudas', 'c8-8-carteiras',
                'c5-1-metricas-horizontais'],
    'apresentacao/slides': ['slide-01', 'slide-05', 'slide-12'],
}


def converter(origem: Path, projeto: str, nome: str, meta: dict):
    img = Image.open(origem).convert('RGB')
    pasta = DESTINO / projeto
    pasta.mkdir(parents=True, exist_ok=True)
    for w in LARGURAS:
        copia = img if img.width <= w else img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
        copia.save(pasta / f'{nome}-{w}.webp', 'WEBP', quality=82, method=6)
    meta[f'{projeto}/{nome}'] = {'w': min(img.width, LARGURAS[-1]),
                                 'h': round(img.height * min(img.width, LARGURAS[-1]) / img.width)}


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--lastro')
    p.add_argument('--olist')
    p.add_argument('--extras', help='pasta com imagens soltas: <projeto>__<nome>.<ext>')
    a = p.parse_args()

    arq_meta = RAIZ / 'src' / 'data' / 'imagens.json'
    meta = json.loads(arq_meta.read_text(encoding='utf-8')) if arq_meta.exists() else {}

    if a.lastro:
        for n in LASTRO:
            converter(Path(a.lastro) / 'docs' / 'img' / f'{n}.png', 'lastro', n, meta)
    if a.olist:
        for pasta, nomes in OLIST.items():
            for n in nomes:
                arq = Path(a.olist) / pasta / f'{n}.png'
                if arq.exists():
                    converter(arq, 'olist', n, meta)
                else:
                    print('faltando:', arq)
    if a.extras:
        for arq in sorted(Path(a.extras).iterdir()):
            if '__' in arq.stem:
                projeto, nome = arq.stem.split('__', 1)
                converter(arq, projeto, nome, meta)

    arq_meta.parent.mkdir(parents=True, exist_ok=True)
    arq_meta.write_text(json.dumps(dict(sorted(meta.items())), indent=1), encoding='utf-8')
    print(len(meta), 'imagens')


if __name__ == '__main__':
    main()
