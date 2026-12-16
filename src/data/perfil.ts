// Fonte única dos dados pessoais e da trajetória.
// Tudo aqui vem do README do perfil no GitHub e dos READMEs dos projetos.

export const PERFIL = {
  nome: 'Gabriel Couto Ricardo',
  curto: 'Gabriel Ricardo',
  cargo: 'Dados, automação e mercado financeiro',
  local: 'Balneário Camboriú, SC',
  email: 'gcoutoricardo@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gabrielcoutoricardo/',
  github: 'https://github.com/GabrielRicardo1',
  site: 'https://gabrielricardo1.github.io',
};

export type Experiencia = {
  id: string;
  empresa: string;
  cargo: string;
  inicio: string; // AAAA-MM
  fim: string | null;
  periodo: string;
  texto: string;
  ferramentas: string[];
  resultado?: string;
};

export const EXPERIENCIAS: Experiencia[] = [
  {
    id: 'eqi',
    empresa: 'EQI Investimentos',
    cargo: 'Estágio em Data Analytics e Automação',
    inicio: '2026-04',
    fim: null,
    periodo: 'abr/2026 até hoje',
    texto:
      'Automações em Python e Playwright, integrações via API com Jira, Salesforce e Marketing Cloud, modelagem de dados em PostgreSQL e dashboards de KPI em Power BI.',
    ferramentas: ['Python', 'Playwright', 'APIs REST', 'PostgreSQL', 'Power BI'],
  },
  {
    id: 'brf',
    empresa: 'BRF',
    cargo: 'Estágio em Automação RPA',
    inicio: '2025-08',
    fim: '2026-04',
    periodo: 'ago/2025 a abr/2026',
    texto: 'Automação de processos financeiros com C#, SQL Server e SAP ECC/GRC.',
    ferramentas: ['C#', 'SQL Server', 'SAP ECC/GRC', 'RPA'],
    resultado: 'Cerca de 90% menos trabalho manual e 55 horas por mês economizadas.',
  },
  {
    id: 'navcom',
    empresa: 'Navcom Logistics',
    cargo: 'Assistente Operacional',
    inicio: '2025-03',
    fim: '2025-08',
    periodo: 'mar/2025 a ago/2025',
    texto:
      'Acompanhamento de operações de importação e exportação. Foi onde começou o interesse por automação e dados.',
    ferramentas: [],
  },
];

export const FORMACAO = [
  { titulo: 'Sistemas de Informação', lugar: 'Uniavan', periodo: '2025 a 2029', inicio: '2025-02', fim: '2029-12', andamento: true },
  { titulo: 'Técnico em Informática', lugar: 'Instituto Federal Catarinense', periodo: '2022 a 2024', inicio: '2022-02', fim: '2024-12', andamento: false },
];

export const CURSOS = [
  { titulo: 'Fundamentos de Data Science e IA', lugar: 'Data Science Academy' },
  { titulo: 'Power Automate for Desktop', lugar: 'Microsoft' },
];
