export const fgtsMetadata = {
  title: 'Estimativa de depósito e multa do FGTS',
  description: 'Estime depósito mensal por categoria e multa com base no saldo de depósitos atualizado informado.',
  category: 'Trabalhista',
  slug: '/trabalhista/fgts',
  ruleSource: {
    status: 'source-checked-implementation-limited',
    version: 'BR-TRABALHISTA-2026.1',
    source: 'Lei 8.036/1990, arts. 15 e 18; LC 150/2015, art. 22',
    urls: ['https://www.planalto.gov.br/ccivil_03/leis/l8036compilada.htm', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm'],
    consultedAt: '2026-10-25',
    limitations: ['A multa exige saldo atualizado da conta vinculada fornecido pela pessoa usuária; não calcula saldo histórico.'],
  },
} as const;
