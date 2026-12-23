// Competências por área. Cada uma aponta para onde foi usada de verdade:
// um projeto (página no site) ou uma experiência (linha do tempo).

export type Prova = { rotulo: string; href: string };

// colunas da matriz de evidências: onde cada área foi aplicada
export const FONTES = [
  { id: 'lastro', nome: 'Lastro', href: '/projetos/lastro/' },
  { id: 'trava', nome: 'Trava', href: '/projetos/trava/' },
  { id: 'olist', nome: 'Olist', href: '/projetos/olist/' },
  { id: 'eqi', nome: 'EQI', href: '/sobre/#eqi' },
  { id: 'brf', nome: 'MBRF', href: '/sobre/#brf' },
  { id: 'ensino', nome: 'Ensino', href: '/projetos/tutoriais-web/' },
  { id: 'faculdade', nome: 'Formação e certificações', href: '/sobre/#formacao' },
] as const;

export type Area = {
  id: string;
  nome: string;
  frase: string;
  onde: (typeof FONTES)[number]['id'][];
  ferramentas: { nome: string; como: string }[];
  provas: Prova[];
};

export const AREAS: Area[] = [
  {
    id: 'engenharia',
    nome: 'Engenharia de dados',
    frase: 'Buscar o dado na fonte, organizar em camadas e travar o processo quando um número não fecha.',
    onde: ['lastro', 'eqi', 'brf'],
    ferramentas: [
      { nome: 'ETL e integração de sistemas', como: 'na EQI, pipelines em Python e APIs REST com Jira, Salesforce e Marketing Cloud; na MBRF, ETL em C# e SQL Server ligado ao SAP' },
      { nome: 'Python', como: 'ingestão de arquivos da B3, CVM, Banco Central e Tesouro no Lastro, com cache e registro de cada execução' },
      { nome: 'SQL e modelagem', como: 'warehouse do Lastro em PostgreSQL; na EQI, a modelagem por trás dos KPIs executivos' },
      { nome: 'dbt e qualidade de dados', como: '60 modelos em staging, intermediate, core e consumo, com 99 testes que travam o pipeline' },
      { nome: 'AWS, Docker e GitHub Actions', como: 'na EQI, a plataforma de indicadores roda na AWS com deploy automatizado; no Lastro, ambiente reproduzível e CI com lint, testes, dbt parse e deploy' },
    ],
    provas: [
      { rotulo: 'Lastro', href: '/projetos/lastro/' },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi' },
      { rotulo: 'MBRF', href: '/sobre/#brf' },
    ],
  },
  {
    id: 'analise',
    nome: 'Análise de dados e BI',
    frase: 'Transformar uma base grande em poucas respostas que a área de negócio consegue usar.',
    onde: ['olist', 'lastro', 'eqi'],
    ferramentas: [
      { nome: 'pandas', como: 'tratamento de 116 mil linhas da Olist sem contar pedido ou pagamento duas vezes' },
      { nome: 'matplotlib e seaborn', como: 'gráficos com título que já diz a conclusão, uma cor de destaque e rótulo direto no dado' },
      { nome: 'Power BI', como: 'dashboards executivos e acompanhamento de KPIs na EQI' },
      { nome: 'python-pptx', como: 'as apresentações executivas mensais na EQI e os 24 slides da Olist, gerados direto dos dados' },
      { nome: 'Storytelling com dados', como: 'curso de 72 h da Data Science Academy, com 98% de aproveitamento, e a narrativa em cenas da Olist' },
    ],
    provas: [
      { rotulo: 'Olist: do pedido à bolsa', href: '/projetos/olist/' },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi' },
    ],
  },
  {
    id: 'automacao',
    nome: 'Automação e RPA',
    frase: 'Tirar trabalho manual e repetitivo de processos, com integração entre sistemas.',
    onde: ['brf', 'eqi'],
    ferramentas: [
      { nome: 'C#, SQL Server e SAP ECC/GRC', como: 'automação de processos financeiros na MBRF, com ETL, VBScript e SAP Script' },
      { nome: 'Python e Playwright', como: 'automação de processos internos na EQI' },
      { nome: 'APIs REST', como: 'integrações com Jira, Salesforce e Marketing Cloud' },
      { nome: 'BPMN e Power Automate', como: 'mapeamento de processos em BPMN na MBRF; certificação Microsoft em Power Automate for Desktop' },
    ],
    provas: [
      { rotulo: 'MBRF', href: '/sobre/#brf' },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi' },
    ],
  },
  {
    id: 'mercado',
    nome: 'Mercado financeiro',
    frase: 'Renda variável, risco e gestão de patrimônio, medidos com o cuidado que um gestor exigiria.',
    onde: ['lastro', 'trava', 'olist', 'faculdade'],
    ferramentas: [
      { nome: 'Certificação CPA', como: 'ANBIMA, dez/2026: produtos de investimento, perfil do investidor e suitability' },
      { nome: 'Opções e estruturadas', como: 'no Trava, sete estruturas com ações da B3, do collar à venda coberta, com preço, gregas, teste histórico e adequação ao perfil' },
      { nome: 'Risco', como: 'VaR histórico, EWMA e FHS com backtest de Kupiec, drawdown, beta e correlação' },
      { nome: 'Carteiras e fatores', como: 'carteiras rebalanceadas fora da amostra e fatores no estilo do NEFIN' },
      { nome: 'Renda fixa e macro', como: 'curva de juros nominal e real, inflação implícita e expectativas do Focus' },
      { nome: 'Wealth', como: 'AUC, captação líquida, efeito mercado e ROA por equipe, numa operação simulada' },
    ],
    provas: [
      { rotulo: 'Lastro', href: '/projetos/lastro/' },
      { rotulo: 'Trava', href: '/projetos/trava/' },
      { rotulo: 'Olist, parte 2', href: '/projetos/olist/#solucao' },
      { rotulo: 'Certificação CPA', href: '/sobre/#formacao' },
    ],
  },
  {
    id: 'ml',
    nome: 'Machine learning e estatística',
    frase: 'Modelos testados contra uma referência simples, com validação que não deixa o futuro vazar.',
    onde: ['lastro', 'olist', 'faculdade'],
    ferramentas: [
      { nome: 'scikit-learn e XGBoost', como: 'classificadores de sinais de mercado, de random forest a XGBoost e CatBoost' },
      { nome: 'Validação', como: 'walk-forward e k-fold purgado com embargo, comparados ao k-fold embaralhado' },
      { nome: 'SHAP e seleção de variáveis', como: 'o que cada indicador pesou no modelo e quanto se perde ao cortar variáveis' },
      { nome: 'Estatística', como: 'Deflated Sharpe Ratio para separar resultado de sorte entre várias tentativas' },
      { nome: 'Inferência e diagnóstico', como: 'suposições da regressão testadas na ordem certa, erro-padrão robusto no beta de 81 ações e a cauda do Ibovespa contra a normal e a t' },
      { nome: 'Teste A/B', como: 'intervalo de confiança, poder e efeito mínimo detectável, e o falso positivo de olhar o resultado todo dia' },
      { nome: 'Análise multivariada', como: 'MANOVA, LDA, PCA, análise fatorial e clustering escritos com NumPy, e validação por grupo que expôs atalhos nos dados de fraude e de expectativa de vida' },
    ],
    provas: [
      { rotulo: 'Laboratório do Lastro', href: '/projetos/lastro/#resultados' },
      { rotulo: 'Olist, cena 7', href: '/projetos/olist/#resultados' },
      { rotulo: 'Matemática e estatística', href: '/projetos/matematica-estatistica/' },
      { rotulo: 'Análise multivariada', href: '/projetos/analise-multivariada/' },
    ],
  },
  {
    id: 'software',
    nome: 'Desenvolvimento de software',
    frase: 'Entregar o resultado numa interface que alguém de fora da área consegue usar.',
    onde: ['lastro', 'eqi', 'ensino', 'faculdade'],
    ferramentas: [
      { nome: 'Django', como: 'plataforma interna de indicadores na EQI, com PostgreSQL, login corporativo pelo Entra ID e acesso por perfil' },
      { nome: 'React e TypeScript', como: 'front do Lastro: 10 telas, gráficos em SVG próprio e carteira salva no navegador' },
      { nome: 'FastAPI', como: 'API que serve os mesmos pacotes de dados do site' },
      { nome: 'Express e Flask', como: 'APIs e CRUDs usados nos tutoriais para alunos e em exercícios' },
      { nome: 'C', como: 'base de algoritmos e estruturas de dados da faculdade' },
    ],
    provas: [
      { rotulo: 'Lastro', href: '/projetos/lastro/' },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi' },
      { rotulo: 'Tutoriais de aplicações web', href: '/projetos/tutoriais-web/' },
    ],
  },
];
