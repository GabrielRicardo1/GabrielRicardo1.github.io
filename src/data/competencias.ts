// Competências por área. Cada uma aponta para onde foi usada de verdade:
// um projeto (página no site) ou uma experiência (linha do tempo).

// cada texto tem a versão em inglês no campo en, ao lado
export type Prova = { rotulo: string; href: string; en: { rotulo: string } };

// colunas da matriz de evidências: onde cada área foi aplicada
export const FONTES = [
  { id: 'lastro', nome: 'Lastro', href: '/projetos/lastro/' },
  { id: 'trava', nome: 'Trava', href: '/projetos/trava/' },
  { id: 'olist', nome: 'Olist', href: '/projetos/olist/' },
  { id: 'estudos', nome: 'Estudos', href: '/projetos/#estudos', en: { nome: 'Studies' } },
  { id: 'eqi', nome: 'EQI', href: '/sobre/#eqi' },
  { id: 'brf', nome: 'MBRF', href: '/sobre/#brf' },
  { id: 'ensino', nome: 'Ensino', href: '/projetos/tutoriais-web/', en: { nome: 'Teaching' } },
  { id: 'faculdade', nome: 'Formação e certificações', href: '/sobre/#formacao', en: { nome: 'Education and certifications' } },
] as const;

export type Area = {
  id: string;
  nome: string;
  frase: string;
  onde: (typeof FONTES)[number]['id'][];
  ferramentas: { nome: string; como: string; en: { nome?: string; como: string } }[];
  provas: Prova[];
  en: { nome: string; frase: string };
};

export const AREAS: Area[] = [
  {
    id: 'engenharia',
    nome: 'Engenharia de dados',
    frase: 'Buscar o dado na fonte, organizar em camadas e travar o processo quando um número não fecha.',
    en: { nome: 'Data engineering', frase: 'Getting data at the source, organizing it in layers and stopping the process when a number does not add up.' },
    onde: ['lastro', 'estudos', 'eqi', 'brf'],
    ferramentas: [
      { nome: 'ETL e integração de sistemas', como: 'na EQI, pipelines em Python e APIs REST com Jira, Salesforce e Marketing Cloud; na MBRF, ETL em C# e SQL Server ligado ao SAP', en: { nome: 'ETL and systems integration', como: 'at EQI, pipelines in Python and REST APIs with Jira, Salesforce and Marketing Cloud; at MBRF, ETL in C# and SQL Server connected to SAP' } },
      { nome: 'Python', como: 'ingestão de arquivos da B3, CVM, Banco Central e Tesouro no Lastro, com cache e registro de cada execução', en: { como: 'ingestion of B3, CVM, Central Bank and National Treasury files in Lastro, with caching and a log of every run' } },
      { nome: 'SQL e modelagem', como: 'warehouse do Lastro em PostgreSQL; na EQI, a modelagem por trás dos KPIs executivos', en: { nome: 'SQL and modeling', como: 'the Lastro warehouse in PostgreSQL; at EQI, the modeling behind the executive KPIs' } },
      { nome: 'dbt e qualidade de dados', como: '60 modelos em staging, intermediate, core e consumo, com modelagem dimensional (fatos e dimensões) e 99 testes que travam o pipeline', en: { nome: 'dbt and data quality', como: '60 models in staging, intermediate, core and consumption, with dimensional modeling (facts and dimensions) and 99 tests that stop the pipeline' } },
      { nome: 'Spark e Databricks', como: 'PySpark com applyInPandas e mapInPandas para rodar em paralelo as 22 séries de energia por estado e os 870 pares de ações do Dow 30, Structured Streaming com foreachBatch, jobs num cluster Docker com dois workers no CI e o pipeline do PostgreSQL ao Databricks com Airbyte, do curso de Spark e Databricks', en: { nome: 'Spark and Databricks', como: 'PySpark with applyInPandas and mapInPandas to run the 22 state energy series and the 870 Dow 30 stock pairs in parallel, Structured Streaming with foreachBatch, jobs on a two-worker Docker cluster in CI, and the PostgreSQL to Databricks pipeline with Airbyte from the Spark and Databricks course' } },
      { nome: 'Lakehouse e formatos abertos', como: 'feature store com Iceberg e junção no tempo em DuckDB, e um pipeline medalhão com MERGE em Delta que não repete dados a cada execução', en: { nome: 'Lakehouse and open table formats', como: 'a feature store on Iceberg with point-in-time joins in DuckDB, and a medallion pipeline with Delta MERGE that does not duplicate data on every run' } },
      { nome: 'AWS, Docker e GitHub Actions', como: 'na EQI, a plataforma de indicadores roda na AWS com deploy automatizado; no Lastro, ambiente reproduzível e CI com lint, testes, dbt parse e deploy', en: { nome: 'AWS, Docker and GitHub Actions', como: 'at EQI, the metrics platform runs on AWS with automated deployment; in Lastro, a reproducible environment and CI with lint, tests, dbt parse and deploy' } },
    ],
    provas: [
      { rotulo: 'Lastro', href: '/projetos/lastro/', en: { rotulo: 'Lastro' } },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi', en: { rotulo: 'EQI Investimentos' } },
      { rotulo: 'MBRF', href: '/sobre/#brf', en: { rotulo: 'MBRF' } },
      { rotulo: 'Séries temporais, Spark e Databricks', href: '/projetos/series-temporais-spark/', en: { rotulo: 'Time series, Spark and Databricks' } },
      { rotulo: 'Nuvem com SageMaker e Fabric', href: '/projetos/cloud-sagemaker-fabric/', en: { rotulo: 'Cloud with SageMaker and Fabric' } },
    ],
  },
  {
    id: 'analise',
    nome: 'Análise de dados e BI',
    frase: 'Transformar uma base grande em poucas respostas que a área de negócio consegue usar.',
    en: { nome: 'Data analysis and BI', frase: 'Turning a large dataset into a few answers the business team can use.' },
    onde: ['olist', 'lastro', 'estudos', 'eqi'],
    ferramentas: [
      { nome: 'pandas', como: 'tratamento de 116 mil linhas da Olist sem contar pedido ou pagamento duas vezes', en: { como: 'cleaning 116 thousand rows of Olist data without counting an order or a payment twice' } },
      { nome: 'SQL analítico', como: 'warehouse de e-commerce em estrela no PostgreSQL, com views, view materializada, procedure e trigger, e segmentação RFM com backtest de recompra em três cortes no tempo', en: { nome: 'Analytical SQL', como: 'an e-commerce star schema warehouse in PostgreSQL, with views, a materialized view, a procedure and a trigger, and RFM segmentation with a repurchase backtest at three points in time' } },
      { nome: 'matplotlib e seaborn', como: 'gráficos com título que já diz a conclusão, uma cor de destaque e rótulo direto no dado', en: { nome: 'matplotlib and seaborn', como: 'charts whose title already states the conclusion, with one highlight color and labels directly on the data' } },
      { nome: 'Power BI', como: 'dashboards executivos e acompanhamento de KPIs na EQI', en: { como: 'executive dashboards and KPI tracking at EQI' } },
      { nome: 'python-pptx', como: 'as apresentações executivas mensais na EQI e os 24 slides da Olist, gerados direto dos dados', en: { como: 'the monthly executive presentations at EQI and the 24 Olist slides, generated straight from the data' } },
      { nome: 'Storytelling com dados', como: 'curso de 72 h da Data Science Academy, com 98% de aproveitamento, e a narrativa em cenas da Olist', en: { nome: 'Data storytelling', como: 'a 72 h Data Science Academy course, with a 98% score, and the scene-by-scene narrative of the Olist project' } },
    ],
    provas: [
      { rotulo: 'Olist: do pedido à bolsa', href: '/projetos/olist/', en: { rotulo: 'Olist: from the order to the stock exchange' } },
      { rotulo: 'Business analytics e machine learning', href: '/projetos/business-analytics-ml/', en: { rotulo: 'Business analytics and machine learning' } },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi', en: { rotulo: 'EQI Investimentos' } },
    ],
  },
  {
    id: 'automacao',
    nome: 'Automação e RPA',
    frase: 'Tirar trabalho manual e repetitivo de processos, com integração entre sistemas.',
    en: { nome: 'Automation and RPA', frase: 'Removing manual, repetitive work from processes, with integration between systems.' },
    onde: ['lastro', 'olist', 'estudos', 'eqi', 'brf'],
    ferramentas: [
      { nome: 'C#, SQL Server e SAP ECC/GRC', como: 'automação de processos financeiros na MBRF, com ETL, VBScript e SAP Script', en: { nome: 'C#, SQL Server and SAP ECC/GRC', como: 'automation of financial processes at MBRF, with ETL, VBScript and SAP Script' } },
      { nome: 'Python e Playwright', como: 'automação de processos internos na EQI', en: { nome: 'Python and Playwright', como: 'automation of internal processes at EQI' } },
      { nome: 'APIs REST', como: 'integrações com Jira, Salesforce e Marketing Cloud', en: { nome: 'REST APIs', como: 'integrations with Jira, Salesforce and Marketing Cloud' } },
      { nome: 'Coleta com nova tentativa e registro', como: 'no Lastro, quatro tentativas com espera crescente, o arquivo bruto guardado e cada carga registrada numa tabela de execuções publicada na tela Método', en: { nome: 'Collection with retries and a run log', como: 'in Lastro, four attempts with growing waits, the raw file kept and every load recorded in a run table published on the Method screen' } },
      { nome: 'Relatório gerado dos dados', como: 'os 24 slides da Olist, com gráficos nativos do PowerPoint, refeitos por script a partir dos mesmos números dos notebooks', en: { nome: 'Reports built from the data', como: 'the 24 Olist slides, with native PowerPoint charts, rebuilt by a script from the same numbers as the notebooks' } },
      { nome: 'Carga que não duplica', como: 'o pipeline agendado do curso no Fabric repetia os eventos a cada execução (13.426 linhas para 1.918 terremotos em sete dias); a versão com MERGE em Delta não repete', en: { nome: 'Loads that do not duplicate', como: 'the course\'s scheduled Fabric pipeline repeated the events on every run (13,426 rows for 1,918 earthquakes in seven days); the version with Delta MERGE does not' } },
      { nome: 'BPMN e Power Automate', como: 'mapeamento de processos em BPMN na MBRF; certificação Microsoft em Power Automate for Desktop', en: { nome: 'BPMN and Power Automate', como: 'process mapping in BPMN at MBRF; Microsoft certification in Power Automate for Desktop' } },
    ],
    provas: [
      { rotulo: 'MBRF', href: '/sobre/#brf', en: { rotulo: 'MBRF' } },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi', en: { rotulo: 'EQI Investimentos' } },
      { rotulo: 'Lastro, tela Método', href: '/projetos/lastro/', en: { rotulo: 'Lastro, Method screen' } },
      { rotulo: 'Olist: do pedido à bolsa', href: '/projetos/olist/', en: { rotulo: 'Olist: from the order to the stock exchange' } },
      { rotulo: 'Nuvem com SageMaker e Fabric', href: '/projetos/cloud-sagemaker-fabric/', en: { rotulo: 'Cloud with SageMaker and Fabric' } },
    ],
  },
  {
    id: 'mercado',
    nome: 'Mercado financeiro',
    frase: 'Ações, risco, opções e carteiras, com dados oficiais, testes e comparação com uma referência simples.',
    en: { nome: 'Financial markets', frase: 'Equities, risk, options and portfolios, with official data, tests and comparison against a simple baseline.' },
    onde: ['lastro', 'trava', 'olist', 'faculdade'],
    ferramentas: [
      { nome: 'Certificação CPA', como: 'ANBIMA, dez/2026: produtos de investimento, perfil do investidor e suitability', en: { nome: 'CPA certification', como: 'ANBIMA, Dec 2026: investment products, investor profile and suitability' } },
      { nome: 'Opções e estruturadas', como: 'no Trava, sete estruturas com ações da B3, do collar à venda coberta, com preço, gregas, teste histórico e adequação ao perfil', en: { nome: 'Options and structured trades', como: 'in Trava, seven structures with B3 stocks, from the collar to the covered call, with pricing, Greeks, historical testing and suitability' } },
      { nome: 'Risco', como: 'VaR histórico, EWMA e FHS com backtest de Kupiec, drawdown, beta e correlação', en: { nome: 'Risk', como: 'historical VaR, EWMA and FHS with the Kupiec backtest, drawdown, beta and correlation' } },
      { nome: 'Carteiras e fatores', como: 'carteiras rebalanceadas fora da amostra e fatores no estilo do NEFIN', en: { nome: 'Portfolios and factors', como: 'out-of-sample rebalanced portfolios and NEFIN-style factors' } },
      { nome: 'Renda fixa e macro', como: 'curva de juros nominal e real, inflação implícita e expectativas do Focus', en: { nome: 'Fixed income and macro', como: 'nominal and real yield curves, breakeven inflation and Focus survey expectations' } },
      { nome: 'Wealth', como: 'AUC, captação líquida, efeito mercado e ROA por equipe, numa operação simulada', en: { como: 'AUC, net inflows, market effect and ROA by team, in a simulated operation' } },
    ],
    provas: [
      { rotulo: 'Lastro', href: '/projetos/lastro/', en: { rotulo: 'Lastro' } },
      { rotulo: 'Trava', href: '/projetos/trava/', en: { rotulo: 'Trava' } },
      { rotulo: 'Olist, parte 2', href: '/projetos/olist/#solucao', en: { rotulo: 'Olist, part 2' } },
      { rotulo: 'Certificação CPA', href: '/sobre/#formacao', en: { rotulo: 'CPA certification' } },
    ],
  },
  {
    id: 'ml',
    nome: 'Machine learning e estatística',
    frase: 'Modelos testados contra uma referência simples, com validação em ordem cronológica.',
    en: { nome: 'Machine learning and statistics', frase: 'Models tested against a simple baseline, with validation in time order.' },
    onde: ['lastro', 'olist', 'estudos', 'faculdade'],
    ferramentas: [
      { nome: 'scikit-learn e XGBoost', como: 'random forest nos sinais de mercado do Lastro; XGBoost na fraude em Ethereum e na busca de hiperparâmetros do curso de nuvem', en: { nome: 'scikit-learn and XGBoost', como: 'random forest on the Lastro market signals; XGBoost on Ethereum fraud and in the hyperparameter search of the cloud course' } },
      { nome: 'Validação', como: 'walk-forward e k-fold purgado com embargo, comparados ao k-fold embaralhado', en: { nome: 'Validation', como: 'walk-forward and purged k-fold with embargo, compared with shuffled k-fold' } },
      { nome: 'SHAP e seleção de variáveis', como: 'o que cada indicador pesou no modelo e quanto se perde ao cortar variáveis', en: { nome: 'SHAP and feature selection', como: 'how much each indicator weighed in the model and how much is lost by cutting variables' } },
      { nome: 'Estatística', como: 'Deflated Sharpe Ratio para separar resultado de sorte entre várias tentativas', en: { nome: 'Statistics', como: 'the Deflated Sharpe Ratio to separate results from luck across many attempts' } },
      { nome: 'Inferência e diagnóstico', como: 'suposições da regressão testadas na ordem certa, erro-padrão robusto no beta de 81 ações e a cauda do Ibovespa contra a normal e a t', en: { nome: 'Inference and diagnostics', como: 'regression assumptions tested in the right order, heteroskedasticity-consistent standard errors on the beta of 81 stocks and the Ibovespa tail against the normal and the t' } },
      { nome: 'Teste A/B', como: 'intervalo de confiança, poder e efeito mínimo detectável, e o falso positivo de olhar o resultado todo dia', en: { nome: 'A/B testing', como: 'confidence interval, power and minimum detectable effect, and the false positive from checking the result every day' } },
      { nome: 'Séries temporais', como: 'SARIMA, Holt-Winters e backtest por origem contra a previsão ingênua sazonal; no consumo de energia da indústria de alimentos em São Paulo, 4,3% de erro mensal contra 5,4%', en: { nome: 'Time series', como: 'SARIMA, Holt-Winters and rolling-origin backtests against the seasonal naive forecast; on food industry electricity use in São Paulo, a 4.3% monthly error against 5.4%' } },
      { nome: 'Modelos de linguagem medidos', como: 'FinBERT-PT-BR afinado acerta 78% do sentimento de notícias de cripto, contra 44% da receita do curso; o chatbot de suporte busca com embeddings e passa ao atendente abaixo de um limiar, sem LLM; um Qwen2.5 aberto roda dentro de tarefas do Spark, com os números calculados antes e conferidos depois', en: { nome: 'Measured language models', como: 'a fine-tuned FinBERT-PT-BR gets 78% of crypto news sentiment right, against 44% for the course recipe; the support chatbot searches with embeddings and hands off to an agent below a threshold, with no LLM; an open Qwen2.5 runs inside Spark tasks, with the numbers computed first and checked afterwards' } },
      { nome: 'Análise multivariada', como: 'MANOVA, LDA, PCA, análise fatorial e clustering escritos com NumPy, e validação por grupo que expôs atalhos nos dados de fraude e de expectativa de vida', en: { nome: 'Multivariate analysis', como: 'MANOVA, LDA, PCA, factor analysis and clustering written with NumPy, and group-based validation that exposed shortcuts in the fraud and life expectancy data' } },
    ],
    provas: [
      { rotulo: 'Laboratório do Lastro', href: '/projetos/lastro/#resultados', en: { rotulo: 'Lastro lab' } },
      { rotulo: 'Olist, cena 7', href: '/projetos/olist/#resultados', en: { rotulo: 'Olist, scene 7' } },
      { rotulo: 'Matemática e estatística', href: '/projetos/matematica-estatistica/', en: { rotulo: 'Mathematics and statistics' } },
      { rotulo: 'Análise multivariada', href: '/projetos/analise-multivariada/', en: { rotulo: 'Multivariate analysis' } },
      { rotulo: 'Business analytics e machine learning', href: '/projetos/business-analytics-ml/', en: { rotulo: 'Business analytics and machine learning' } },
      { rotulo: 'Séries temporais com Spark', href: '/projetos/series-temporais-spark/', en: { rotulo: 'Time series with Spark' } },
    ],
  },
  {
    id: 'software',
    nome: 'Desenvolvimento de software',
    frase: 'Entregar o resultado numa interface que alguém de fora da área consegue usar.',
    en: { nome: 'Software development', frase: 'Delivering the result in an interface that someone outside the field can use.' },
    onde: ['lastro', 'eqi', 'ensino', 'faculdade'],
    ferramentas: [
      { nome: 'Django', como: 'plataforma interna de indicadores na EQI, com PostgreSQL, login corporativo pelo Entra ID e acesso por perfil', en: { como: 'internal metrics platform at EQI, with PostgreSQL, corporate login through Entra ID and role-based access' } },
      { nome: 'React e TypeScript', como: 'front do Lastro: 10 telas, gráficos em SVG próprio e carteira salva no navegador', en: { nome: 'React and TypeScript', como: 'the Lastro front end: 10 screens, custom SVG charts and a portfolio saved in the browser' } },
      { nome: 'FastAPI', como: 'API que serve os mesmos pacotes de dados do site', en: { como: 'an API that serves the same data packages as the site' } },
      { nome: 'Express e Flask', como: 'APIs e CRUDs usados nos tutoriais para alunos e em exercícios', en: { nome: 'Express and Flask', como: 'APIs and CRUDs used in the tutorials for students and in exercises' } },
      { nome: 'C', como: 'base de algoritmos e estruturas de dados da faculdade', en: { como: 'the college foundation in algorithms and data structures' } },
    ],
    provas: [
      { rotulo: 'Lastro', href: '/projetos/lastro/', en: { rotulo: 'Lastro' } },
      { rotulo: 'EQI Investimentos', href: '/sobre/#eqi', en: { rotulo: 'EQI Investimentos' } },
      { rotulo: 'Tutoriais de aplicações web', href: '/projetos/tutoriais-web/', en: { rotulo: 'Web application tutorials' } },
    ],
  },
];
