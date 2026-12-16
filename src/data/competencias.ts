// Competências por área. Cada uma aponta para onde foi usada de verdade:
// um projeto (página no site) ou uma experiência (linha do tempo).

export type Prova = { rotulo: string; href: string };

// colunas da matriz de evidências: onde cada área foi aplicada
export const FONTES = [
  { id: 'lastro', nome: 'Lastro', href: '/projetos/lastro/' },
  { id: 'olist', nome: 'Olist', href: '/projetos/olist/' },
  { id: 'eqi', nome: 'EQI', href: '/sobre/#eqi' },
  { id: 'brf', nome: 'BRF', href: '/sobre/#brf' },
  { id: 'ensino', nome: 'Ensino', href: '/projetos/tutoriais-web/' },
  { id: 'faculdade', nome: 'Faculdade e cursos', href: '/projetos/#arquivo' },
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
    onde: ['lastro', 'eqi'],
    ferramentas: [
      { nome: 'Python', como: 'ingestão de arquivos da B3, CVM, Banco Central e Tesouro, com cache e registro de cada execução' },
      { nome: 'SQL e PostgreSQL', como: 'modelagem do warehouse e consultas para as telas; no estágio, modelagem em PostgreSQL' },
      { nome: 'dbt', como: '60 modelos em staging, intermediate, core e consumo, com 99 testes de dados' },
      { nome: 'Docker e GitHub Actions', como: 'ambiente reproduzível e CI com lint, testes, dbt parse e deploy' },
    ],
    provas: [
      { rotulo: 'Lastro', href: '/projetos/lastro/' },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi' },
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
      { nome: 'Power BI', como: 'dashboards de KPI no estágio de Data Analytics' },
      { nome: 'python-pptx', como: 'apresentação de 24 slides gerada direto dos dados' },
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
      { nome: 'C#, SQL Server e SAP ECC/GRC', como: 'automação de processos financeiros no estágio de RPA' },
      { nome: 'Python e Playwright', como: 'automações no estágio de Data Analytics e Automação' },
      { nome: 'APIs REST', como: 'integrações com Jira, Salesforce e Marketing Cloud' },
      { nome: 'Power Automate', como: 'certificação Power Automate for Desktop, da Microsoft' },
    ],
    provas: [
      { rotulo: 'BRF', href: '/sobre/#brf' },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi' },
    ],
  },
  {
    id: 'mercado',
    nome: 'Mercado financeiro',
    frase: 'Renda variável, risco e gestão de patrimônio, medidos com o cuidado que um gestor exigiria.',
    onde: ['lastro', 'olist'],
    ferramentas: [
      { nome: 'Risco', como: 'VaR histórico, EWMA e FHS com backtest de Kupiec, drawdown, beta e correlação' },
      { nome: 'Carteiras e fatores', como: 'carteiras rebalanceadas fora da amostra e fatores no estilo do NEFIN' },
      { nome: 'Renda fixa e macro', como: 'curva de juros nominal e real, inflação implícita e expectativas do Focus' },
      { nome: 'Wealth', como: 'AUC, captação líquida, efeito mercado e ROA por equipe, numa operação simulada' },
    ],
    provas: [
      { rotulo: 'Lastro', href: '/projetos/lastro/' },
      { rotulo: 'Olist, parte 2', href: '/projetos/olist/#solucao' },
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
    ],
    provas: [
      { rotulo: 'Laboratório do Lastro', href: '/projetos/lastro/#resultados' },
      { rotulo: 'Olist, cena 7', href: '/projetos/olist/#resultados' },
    ],
  },
  {
    id: 'software',
    nome: 'Desenvolvimento de software',
    frase: 'Entregar o resultado numa interface que alguém de fora da área consegue usar.',
    onde: ['lastro', 'ensino', 'faculdade'],
    ferramentas: [
      { nome: 'React e TypeScript', como: 'front do Lastro: 10 telas, gráficos em SVG próprio e carteira salva no navegador' },
      { nome: 'FastAPI', como: 'API que serve os mesmos pacotes de dados do site' },
      { nome: 'Express e Flask', como: 'APIs e CRUDs usados nos tutoriais para alunos e em exercícios' },
      { nome: 'C', como: 'base de algoritmos e estruturas de dados da faculdade' },
    ],
    provas: [
      { rotulo: 'Lastro', href: '/projetos/lastro/' },
      { rotulo: 'Tutoriais de aplicações web', href: '/projetos/tutoriais-web/' },
    ],
  },
];
