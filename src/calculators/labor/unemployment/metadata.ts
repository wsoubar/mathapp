export const unemploymentMetadata = {
  title: 'Seguro-desemprego (parâmetros informados)',
  description: 'Estimativa genérica que exige faixas, limites e número de parcelas fornecidos pelo usuário.',
  category: 'Trabalhista',
  slug: 'seguro-desemprego',
  jurisdiction: 'BR',
  ruleStatus: 'generic-input-driven-not-legally-verified',
  sourceStatus: 'official-source-access-deferred',
  limitations: [
    'Não decide elegibilidade nem concessão.',
    'Não inclui tabelas oficiais de faixas, limites ou parcelas.',
    'Requer validação oficial e jurídica/contábil antes de publicação.',
  ],
} as const;
