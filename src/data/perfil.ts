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
};

export type Etapa = { cargo: string; inicio: string; fim: string | null; periodo: string; texto: string };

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
};

export const EXPERIENCIAS: Experiencia[] = [
  {
    id: 'eqi',
    empresa: 'EQI Investimentos',
    cargo: 'Analista de Customer Experience',
    inicio: '2026-05',
    fim: null,
    periodo: 'mai/2026 até hoje',
    texto:
      'Desenvolvo o CX Analytics, plataforma web interna que reúne os indicadores de Customer Experience numa única visão executiva. Construo os pipelines em Python e SQL, com carga diária, que trazem os dados do Jira, do Salesforce, do Marketing Cloud e dos bancos corporativos, e modelo os dados por trás dos KPIs para que cada número seja consistente e rastreável até a fonte. A aplicação, em Django e PostgreSQL, roda na AWS com deploy por Docker e GitHub Actions, login corporativo pelo Microsoft Entra ID e acesso por perfil. As apresentações executivas mensais saem dos dados automaticamente, com python-pptx.',
    resultado: 'Perto de 75 horas de trabalho manual a menos por mês, cerca de 15 para cada líder das 5 áreas atendidas.',
    ferramentas: ['Python', 'SQL', 'Django', 'PostgreSQL', 'AWS', 'Docker', 'GitHub Actions', 'APIs REST', 'python-pptx', 'Power BI'],
    etapas: [
      {
        cargo: 'Analista de Customer Experience',
        inicio: '2026-08',
        fim: null,
        periodo: 'ago/2026 até hoje',
        texto: 'Efetivado como analista, em tempo integral.',
      },
      {
        cargo: 'Estágio em Data Analytics e Automação',
        inicio: '2026-05',
        fim: '2026-08',
        periodo: 'mai a ago/2026',
        texto: 'Automações em Python e Playwright, dashboards executivos em Power BI e padronização de indicadores entre as áreas de Customer Experience.',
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
  },
];

export const FORMACAO = [
  { titulo: 'Sistemas de Informação', lugar: 'Uniavan', periodo: '2025 a 2029', inicio: '2025-08', fim: '2029-08', andamento: true },
  { titulo: 'Técnico em Informática', lugar: 'Instituto Federal Catarinense', periodo: '2022 a 2024', inicio: '2022-02', fim: '2024-12', andamento: false },
];

export const CERTIFICACOES = [
  { titulo: 'CPA', lugar: 'ANBIMA', periodo: 'dez/2026', detalhe: 'Mercado financeiro, produtos de investimento, perfil do investidor e suitability. Válida até dez/2028.' },
  { titulo: 'Power Automate for Desktop', lugar: 'Microsoft', periodo: 'nov/2025', detalhe: 'Automação de sistema e serviços, banco de dados e fluxos desktop e na nuvem.' },
];

export type Curso = { titulo: string; curto?: string; lugar: string; periodo?: string; detalhe?: string; verificar?: string; andamento?: boolean };

// formação longa em andamento (lista de cursos no repositório de estudos)
export const FORMACAO_LIVRE: Curso = {
  titulo: 'Formação Cientista de Dados 4.0',
  lugar: 'Data Science Academy',
  periodo: 'em andamento',
  detalhe: 'Seis cursos e 560 horas: matemática e estatística, análise multivariada, storytelling, business analytics e machine learning, séries temporais com Spark e Databricks e nuvem com SageMaker e Fabric. Os três primeiros estão concluídos, com os certificados abaixo.',
  andamento: true,
};

export const CURSOS: Curso[] = [
  {
    titulo: 'Data Science para Análise Multivariada de Dados',
    curto: 'Análise Multivariada de Dados',
    lugar: 'Data Science Academy',
    periodo: 'dez/2026',
    detalhe: '80 horas, com 94% de aproveitamento.',
    verificar: 'https://mycourse.app/Sgett3cG5loSC0igC',
  },
  {
    titulo: 'Matemática e Estatística Aplicada para Data Science, Machine Learning e IA',
    curto: 'Matemática e Estatística Aplicada',
    lugar: 'Data Science Academy',
    periodo: 'dez/2026',
    detalhe: '84 horas, com 92% de aproveitamento.',
    verificar: 'https://mycourse.app/nULUv3lT40igA4roZ',
  },
  {
    titulo: 'Storytelling, Dashboards e Técnicas de Apresentação para Cientistas de Dados',
    curto: 'Storytelling e Dashboards',
    lugar: 'Data Science Academy',
    periodo: 'dez/2026',
    detalhe: '72 horas, com 98% de aproveitamento.',
    verificar: 'https://mycourse.app/1yQXWLuMUHNfLz6V7',
  },
];
