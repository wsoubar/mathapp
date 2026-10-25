export const annualIncomeTaxMetadata = {
  title: 'Estimativa anual de imposto de renda (parâmetros informados)',
  description: 'Apuração aritmética ilustrativa que exige faixas e deduções agregadas fornecidas pela pessoa usuária.',
  category: 'Financeiro',
  slug: 'imposto-renda-anual',
  status: 'generic-input-driven' as const,
  legalValidation: 'not-reviewed' as const,
  notes: [
    'Nenhuma tabela anual oficial está embutida.',
    'Não confundir com o IRRF mensal calculado no módulo trabalhista de salário.',
  ],
} as const;
