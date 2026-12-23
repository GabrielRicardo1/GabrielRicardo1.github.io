// Categorias do Project Hub. A ordem aqui é a ordem dos filtros.
// O campo en tem os mesmos nomes em inglês.
export const CATEGORIAS = {
  financeira: { nome: 'Inteligência financeira', curto: 'Finanças', en: { nome: 'Financial intelligence', curto: 'Finance' } },
  investimentos: { nome: 'Investimentos e wealth', curto: 'Investimentos', en: { nome: 'Investments and wealth', curto: 'Investments' } },
  engenharia: { nome: 'Engenharia de dados', curto: 'Engenharia', en: { nome: 'Data engineering', curto: 'Engineering' } },
  analise: { nome: 'Análise de dados e BI', curto: 'Análise e BI', en: { nome: 'Data analysis and BI', curto: 'Analysis and BI' } },
  ml: { nome: 'Machine learning e estatística', curto: 'ML e estatística', en: { nome: 'Machine learning and statistics', curto: 'ML and statistics' } },
  software: { nome: 'Desenvolvimento de software', curto: 'Software', en: { nome: 'Software development', curto: 'Software' } },
  ensino: { nome: 'Ensino', curto: 'Ensino', en: { nome: 'Teaching', curto: 'Teaching' } },
} as const;

export type ChaveCategoria = keyof typeof CATEGORIAS;

export const STATUS = {
  'no-ar': 'No ar',
  codigo: 'Código aberto',
  estudo: 'Estudo',
} as const;

export const STATUS_EN: Record<keyof typeof STATUS, string> = {
  'no-ar': 'Live',
  codigo: 'Open source',
  estudo: 'Study',
};
