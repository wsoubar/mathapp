export const fgtsMetadata = {
  title: 'Estimativa de depósito do FGTS',
  description: 'Calcule uma estimativa mensal usando a base, a alíquota e a fonte legal informadas.',
  category: 'Trabalhista',
  slug: '/trabalhista/fgts',
  ruleSource: {
    status: 'blocked',
    reason: 'A política de rede do ambiente bloqueia gov.br, Planalto e Caixa; não há alíquota oficial versionada neste módulo.',
    checkedAt: '2026-10-25',
  },
} as const;
