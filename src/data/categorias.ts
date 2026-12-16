// Categorias do Project Hub. A ordem aqui é a ordem dos filtros.
export const CATEGORIAS = {
  financeira: { nome: 'Inteligência financeira', curto: 'Finanças' },
  investimentos: { nome: 'Investimentos e wealth', curto: 'Investimentos' },
  engenharia: { nome: 'Engenharia de dados', curto: 'Engenharia' },
  analise: { nome: 'Análise de dados e BI', curto: 'Análise e BI' },
  ml: { nome: 'Machine learning e estatística', curto: 'ML e estatística' },
  software: { nome: 'Desenvolvimento de software', curto: 'Software' },
  ensino: { nome: 'Ensino', curto: 'Ensino' },
} as const;

export type ChaveCategoria = keyof typeof CATEGORIAS;

export const STATUS = {
  'no-ar': 'No ar',
  codigo: 'Código aberto',
  estudo: 'Estudo',
} as const;
