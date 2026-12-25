"""Gera as séries usadas nos gráficos do site a partir dos repositórios dos projetos.

Uso:
    python scripts/dados_projetos.py --lastro ../lastro --olist ../olist-storytelling

Saída em src/data/series/. Rode de novo quando os projetos forem atualizados.
"""
import argparse
import json
from collections import Counter
from pathlib import Path

import pandas as pd

SAIDA = Path(__file__).resolve().parent.parent / 'src' / 'data' / 'series'


def gravar(nome, obj):
    SAIDA.mkdir(parents=True, exist_ok=True)
    caminho = SAIDA / f'{nome}.json'
    caminho.write_text(json.dumps(obj, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'{caminho.name}: {caminho.stat().st_size / 1024:.1f} KB')


def ler(caminho):
    return json.loads(Path(caminho).read_text(encoding='utf-8'))


def lastro(raiz):
    dados = Path(raiz) / 'web' / 'public' / 'data'

    # curvas do backtest, uma amostra por semana
    c = ler(dados / 'quant' / 'curvas.json')
    df = pd.DataFrame(c['dados'], columns=c['colunas'])
    df['data'] = pd.to_datetime(df['data'])
    largo = df.pivot(index='data', columns=df.columns[1], values=df.columns[2]).sort_index()
    escolhidas = {
        'meta_h10_p055': 'Meta-modelo (melhor variante)',
        'cruzamento_10_60': 'Regra do notebook (10/60)',
        'ibovespa': 'Ibovespa',
        'ibovespa_cdi_mesma_vol': 'Ibovespa + CDI com a mesma vol',
        'cdi': 'CDI',
    }
    e = ler(dados / 'quant' / 'estrategias.json')
    est = pd.DataFrame(e['dados'], columns=e['colunas']).set_index('estrategia')
    if 'meta_h10_p055' not in largo.columns:
        # a curva da melhor variante não é exportada; usa a principal
        escolhidas.pop('meta_h10_p055')
        escolhidas = {'meta_h20_p050': 'Meta-modelo (configuração principal)', **escolhidas}
    semanal = largo[list(escolhidas)].resample('W-FRI').last().dropna()
    gravar('lastro-backtest', {
        'fonte': 'Lastro, laboratório quant: backtest fora da amostra, 0,10% de custo por lado',
        'datas': [d.strftime('%Y-%m-%d') for d in semanal.index],
        'series': [
            {
                'id': k,
                'nome': v,
                'valores': [round(float(x), 4) for x in semanal[k]],
                'cagr': round(float(est.loc[k, 'cagr']), 4),
                'vol': round(float(est.loc[k, 'volatilidade']), 4),
                'drawdown': round(float(est.loc[k, 'max_drawdown']), 4),
                'dsr': None if pd.isna(est.loc[k, 'dsr']) else round(float(est.loc[k, 'dsr']), 3),
            }
            for k, v in escolhidas.items()
        ],
    })

    # todas as estratégias para o gráfico de risco e retorno
    gravar('lastro-estrategias', [
        {
            'id': k,
            'cagr': round(float(r['cagr']), 4),
            'vol': round(float(r['volatilidade']), 4),
            'drawdown': round(float(r['max_drawdown']), 4),
            'sharpe': None if pd.isna(r['sharpe']) else round(float(r['sharpe']), 3),
            'dsr': None if pd.isna(r['dsr']) else round(float(r['dsr']), 3),
        }
        for k, r in est.iterrows()
    ])

    # tamanho de cada camada da linhagem do dbt
    lin = ler(dados / 'metodo' / 'linhagem_dbt.json')
    camadas = Counter(n['camada'] for n in lin['nos'])
    gravar('lastro-linhagem', {
        'camadas': dict(camadas),
        'modelos': sum(1 for n in lin['nos'] if n['tipo'] == 'model'),
        'fontes': sum(1 for n in lin['nos'] if n['tipo'] == 'source'),
        'arestas': len(lin['arestas']),
        'testes': lin['total_testes'],
    })


def olist(raiz):
    raiz = Path(raiz)
    datas = ['order_purchase_timestamp', 'order_delivered_customer_date', 'order_estimated_delivery_date']
    df = pd.read_csv(raiz / 'data' / 'dataset1.csv', parse_dates=datas,
                     usecols=['order_id', 'order_status', 'payment_sequential', 'payment_value',
                              'review_score', *datas])
    df = df[~df['order_status'].isin(['canceled', 'unavailable'])]

    receita = (df.drop_duplicates(['order_id', 'payment_sequential'])
               .groupby('order_id')['payment_value'].sum())
    ped = df.drop_duplicates('order_id').set_index('order_id')
    ped['receita'] = receita
    ped['mes'] = ped['order_purchase_timestamp'].dt.to_period('M')
    ped = ped[(ped['mes'] >= pd.Period('2017-01', 'M')) & (ped['mes'] <= pd.Period('2018-08', 'M'))]

    mensal = ped.groupby('mes').agg(pedidos=('receita', 'size'), receita=('receita', 'sum'))
    gravar('olist-mensal', {
        'fonte': 'Base pública da Olist, pedidos sem cancelados ou indisponíveis, receita sem repetição de pagamento',
        'meses': [str(m) for m in mensal.index],
        'pedidos': [int(x) for x in mensal['pedidos']],
        'receita': [round(float(x), 2) for x in mensal['receita']],
    })

    # mesma definição da cena 4 (prep.py): folga em dias de calendário entre o prazo prometido e a entrega;
    # quem recebe à tarde no dia prometido está no prazo
    dia = pd.Timedelta(days=1)
    folga = (ped['order_estimated_delivery_date'].dt.normalize() - ped['order_delivered_customer_date'].dt.normalize()) / dia
    faixas = pd.cut(-folga, [-float('inf'), -7, 0, 3, 7, float('inf')],
                    labels=['7+ dias antes', 'Até 7 dias antes', '1 a 3 dias de atraso',
                            '4 a 7 dias de atraso', '8+ dias de atraso'])
    grupo = ped.groupby(faixas, observed=True)['review_score']
    total = int(grupo.size().sum())
    atrasado = folga < 0
    nota1 = ped.groupby(atrasado)['review_score'].apply(lambda s: (s == 1).mean())
    gravar('olist-atraso', {
        'faixas': [
            {'faixa': str(k), 'nota': round(float(g.mean()), 2), 'pedidos': int(g.size),
             'participacao': round(g.size / total, 4), 'atraso': i >= 2}
            for i, (k, g) in enumerate(grupo)
        ],
        'nota1_no_prazo': round(float(nota1[False]), 3),
        'nota1_atrasado': round(float(nota1[True]), 3),
        'pct_atrasados': round(float(atrasado.mean()), 3),
    })


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--lastro')
    p.add_argument('--olist')
    a = p.parse_args()
    if a.lastro:
        lastro(a.lastro)
    if a.olist:
        olist(a.olist)
