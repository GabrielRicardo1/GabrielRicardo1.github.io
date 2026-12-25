// Fonte única dos dados pessoais e da trajetória.
// Tudo aqui vem do LinkedIn, do README do perfil no GitHub e dos READMEs dos projetos.

export const PERFIL = {
  nome: 'Gabriel Couto Ricardo',
  curto: 'Gabriel Ricardo',
  cargo: 'Engenharia de dados, automação e mercado financeiro',
  local: 'Balneário Camboriú, SC',
  email: 'gcoutoricardo@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gabrielcoutoricardo/',
  github: 'https://github.com/GabrielRicardo1',
  site: 'https://gabrielricardo1.github.io',
  en: { cargo: 'Data engineering, automation and financial markets' },
};

// cada item com texto tem o campo en, com a versão em inglês dos mesmos textos
export type Etapa = { cargo: string; inicio: string; fim: string | null; periodo: string; texto: string; en: { cargo: string; periodo: string; texto: string } };

export type Experiencia = {
  id: string;
  empresa: string;
  cargo: string; // cargo atual ou último cargo
  inicio: string; // AAAA-MM
  fim: string | null;
  periodo: string;
  texto: string;
  ferramentas: string[];
  resultado?: string;
  etapas?: Etapa[]; // cargos anteriores na mesma empresa, do mais recente ao mais antigo
  en: { cargo: string; periodo: string; texto: string; resultado?: string };
};

export const EXPERIENCIAS: Experiencia[] = [
  {
    id: 'eqi',
    empresa: 'EQI Investimentos',
    cargo: 'Analista de Customer Experience',
    inicio: '2026-05',
    fim: null,
    // o período do cabeçalho é o do cargo atual; o estágio aparece nas etapas
    periodo: 'ago/2026 até hoje',
    texto:
      'Desenvolvo o CX Analytics, plataforma web interna que reúne os indicadores de Customer Experience numa única visão executiva. Construo os pipelines em Python e SQL, com carga diária, que trazem os dados do Jira, do Salesforce, do Marketing Cloud e dos bancos corporativos, e modelo os dados por trás dos KPIs para que cada número seja consistente e rastreável até a fonte. A aplicação, em Django e PostgreSQL, roda na AWS com deploy por Docker e GitHub Actions, login corporativo pelo Microsoft Entra ID e acesso por perfil. As apresentações executivas mensais saem dos dados automaticamente, com python-pptx.',
    resultado: 'Perto de 75 horas de trabalho manual a menos por mês, cerca de 15 para cada líder das 5 áreas atendidas.',
    ferramentas: ['Python', 'SQL', 'Django', 'PostgreSQL', 'AWS', 'Docker', 'GitHub Actions', 'APIs REST', 'python-pptx', 'Power BI'],
    en: {
      cargo: 'Customer Experience Analyst',
      periodo: 'Aug 2026 to present',
      texto:
        'I build CX Analytics, an internal web platform that brings the Customer Experience metrics together in a single executive view. I build the daily-loaded Python and SQL pipelines that bring in data from Jira, Salesforce, Marketing Cloud and the corporate databases, and I model the data behind the KPIs so every number is consistent and traceable to its source. The application, in Django and PostgreSQL, runs on AWS with deployment through Docker and GitHub Actions, corporate login through Microsoft Entra ID and role-based access. The monthly executive presentations are generated from the data automatically, with python-pptx.',
      resultado: 'Close to 75 fewer hours of manual work per month, about 15 for each leader of the 5 teams served.',
    },
    etapas: [
      {
        cargo: 'Analista de Customer Experience',
        inicio: '2026-08',
        fim: null,
        periodo: 'ago/2026 até hoje',
        texto: 'Efetivado como analista, em tempo integral.',
        en: { cargo: 'Customer Experience Analyst', periodo: 'Aug 2026 to present', texto: 'Hired as an analyst, full time.' },
      },
      {
        cargo: 'Estágio em Data Analytics e Automação',
        inicio: '2026-05',
        fim: '2026-08',
        periodo: 'mai a ago/2026',
        texto: 'Automações em Python e Playwright, dashboards executivos em Power BI e padronização de indicadores entre as áreas de Customer Experience.',
        en: {
          cargo: 'Data Analytics and Automation Intern',
          periodo: 'May to Aug 2026',
          texto: 'Automations in Python and Playwright, executive dashboards in Power BI and standardized metrics across the Customer Experience teams.',
        },
      },
    ],
  },
  {
    id: 'brf',
    empresa: 'MBRF',
    cargo: 'Estágio em Desenvolvimento RPA',
    inicio: '2025-08',
    fim: '2026-05',
    periodo: 'ago/2025 a mai/2026',
    texto:
      'Automações e integrações para o departamento de Finanças. Modelei processos de ETL e regras de negócio em C# e SQL Server, integrei aplicações corporativas como SAP ECC/GRC e escrevi automações em VBScript e SAP Script, junto com analistas de negócio e outros desenvolvedores.',
    ferramentas: ['C#', 'SQL Server', 'SAP ECC/GRC', 'VBScript', 'ETL', 'BPMN'],
    resultado: 'Mais de 55 horas de trabalho manual a menos por mês, com cerca de 90% das etapas dos processos automatizadas.',
    en: {
      cargo: 'RPA Development Intern',
      periodo: 'Aug 2025 to May 2026',
      texto:
        'Automations and integrations for the Finance department. I modeled ETL processes and business rules in C# and SQL Server, integrated corporate applications such as SAP ECC/GRC and wrote automations in VBScript and SAP Script, together with business analysts and other developers.',
      resultado: 'More than 55 fewer hours of manual work per month, with about 90% of the process steps automated.',
    },
  },
  {
    id: 'navcom',
    empresa: 'Navcom Logistics',
    cargo: 'Assistente Operacional',
    inicio: '2025-03',
    fim: '2025-08',
    periodo: 'mar/2025 a ago/2025',
    texto:
      'Acompanhamento de importação e exportação, do embarque à atracação: conferência de documentos, atualização de sistemas e contato com clientes e agentes internacionais. Foi onde começou o interesse por automação e dados.',
    ferramentas: [],
    en: {
      cargo: 'Operations Assistant',
      periodo: 'Mar 2025 to Aug 2025',
      texto:
        'Tracking imports and exports, from shipment to berthing: checking documents, updating systems and keeping in touch with clients and international agents. It is where my interest in automation and data began.',
    },
  },
];

export const FORMACAO = [
  { titulo: 'Sistemas de Informação', lugar: 'Uniavan', periodo: '2025 a 2029', inicio: '2025-08', fim: '2029-08', andamento: true, en: { titulo: 'Information Systems', periodo: '2025 to 2029' } },
  { titulo: 'Técnico em Informática', lugar: 'Instituto Federal Catarinense', periodo: '2022 a 2024', inicio: '2022-02', fim: '2024-12', andamento: false, en: { titulo: 'IT Technician', periodo: '2022 to 2024' } },
];

export const CERTIFICACOES = [
  { titulo: 'CPA', lugar: 'ANBIMA', periodo: 'dez/2026', detalhe: 'Mercado financeiro, produtos de investimento, perfil do investidor e suitability. Válida até dez/2028.', en: { periodo: 'Dec 2026', detalhe: 'Financial markets, investment products, investor profile and suitability. Valid until Dec 2028.' } },
  { titulo: 'Power Automate for Desktop', lugar: 'Microsoft', periodo: 'nov/2025', detalhe: 'Automação de sistema e serviços, banco de dados e fluxos desktop e na nuvem.', en: { periodo: 'Nov 2025', detalhe: 'System and service automation, databases, and desktop and cloud flows.' } },
];

// o título em português é o do certificado; o inglês é tradução para a leitura em EN
export type Curso = { titulo: string; curto?: string; lugar: string; periodo?: string; detalhe?: string; verificar?: string; andamento?: boolean; en: { titulo?: string; curto?: string; periodo?: string; detalhe?: string } };

// formação longa em andamento (lista de cursos no repositório de estudos)
export const FORMACAO_LIVRE: Curso = {
  titulo: 'Formação Cientista de Dados 4.0',
  lugar: 'Data Science Academy',
  periodo: 'em andamento',
  detalhe: 'Seis cursos e 560 horas. Os seis estão concluídos, com os certificados abaixo.',
  andamento: true,
  en: {
    titulo: 'Data Scientist 4.0 program',
    periodo: 'in progress',
    detalhe:
      'Six courses and 560 hours. All six are complete, with the certificates below.',
  },
};

export const CURSOS: Curso[] = [
  {
    titulo: 'Business Analytics e Machine Learning Para Projetos de Data Science',
    curto: 'Business Analytics e ML',
    lugar: 'Data Science Academy',
    periodo: 'dez/2026',
    detalhe: '144 horas, com 94% de aproveitamento.',
    en: { titulo: 'Business Analytics and Machine Learning for Data Science Projects', curto: 'Business Analytics and ML', periodo: 'Dec 2026', detalhe: '144 hours, with a 94% score.' },
    verificar: 'https://mycourse.app/OlGbGnyVZU5hIBFUx',
  },
  {
    titulo: 'Cloud Computing Data Science com Amazon SageMaker e Microsoft Fabric',
    curto: 'SageMaker e Fabric',
    lugar: 'Data Science Academy',
    periodo: 'dez/2026',
    detalhe: '84 horas, com 92% de aproveitamento.',
    en: { titulo: 'Cloud Computing for Data Science with Amazon SageMaker and Microsoft Fabric', curto: 'SageMaker and Fabric', periodo: 'Dec 2026', detalhe: '84 hours, with a 92% score.' },
    verificar: 'https://mycourse.app/wt2veeQUgnErI2dDp',
  },
  {
    titulo: 'Data Science para Análise Multivariada de Dados',
    curto: 'Análise Multivariada',
    lugar: 'Data Science Academy',
    periodo: 'dez/2026',
    detalhe: '80 horas, com 94% de aproveitamento.',
    en: { titulo: 'Data Science for Multivariate Data Analysis', curto: 'Multivariate Analysis', periodo: 'Dec 2026', detalhe: '80 hours, with a 94% score.' },
    verificar: 'https://mycourse.app/Sgett3cG5loSC0igC',
  },
  {
    titulo: 'Matemática e Estatística Aplicada para Data Science, Machine Learning e IA',
    curto: 'Matemática e Estatística',
    lugar: 'Data Science Academy',
    periodo: 'dez/2026',
    detalhe: '84 horas, com 92% de aproveitamento.',
    en: { titulo: 'Applied Mathematics and Statistics for Data Science, Machine Learning and AI', curto: 'Mathematics and Statistics', periodo: 'Dec 2026', detalhe: '84 hours, with a 92% score.' },
    verificar: 'https://mycourse.app/nULUv3lT40igA4roZ',
  },
  {
    titulo: 'Modelagem de Séries Temporais e Real-Time Analytics com Apache Spark e Databricks',
    curto: 'Séries Temporais',
    lugar: 'Data Science Academy',
    periodo: 'dez/2026',
    detalhe: '96 horas, com 91% de aproveitamento.',
    en: { titulo: 'Time Series Modeling and Real-Time Analytics with Apache Spark and Databricks', curto: 'Time Series', periodo: 'Dec 2026', detalhe: '96 hours, with a 91% score.' },
    verificar: 'https://mycourse.app/OmPQ7DbRg8RaKBpUC',
  },
  {
    titulo: 'Storytelling, Dashboards e Técnicas de Apresentação para Cientistas de Dados',
    curto: 'Storytelling',
    lugar: 'Data Science Academy',
    periodo: 'dez/2026',
    detalhe: '72 horas, com 98% de aproveitamento.',
    en: { titulo: 'Storytelling, Dashboards and Presentation Techniques for Data Scientists', curto: 'Storytelling', periodo: 'Dec 2026', detalhe: '72 hours, with a 98% score.' },
    verificar: 'https://mycourse.app/1yQXWLuMUHNfLz6V7',
  },
];
