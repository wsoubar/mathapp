import { brazilLaborRules2026 } from '@/rules/br/labor/2026';

const rule = brazilLaborRules2026.fgts;

export const fgtsMetadata = {
  title: 'Estimativa de depósito e multa do FGTS',
  description: 'Estime depósito mensal por categoria e multa com base no saldo de depósitos atualizado informado.',
  category: 'Trabalhista',
  slug: '/trabalhista/fgts',
  ruleSource: {
    status: 'source-checked-implementation-limited',
    version: rule.version,
    source: rule.source,
    urls: rule.urls,
    consultedAt: rule.consultedAt,
    limitations: ['A multa exige a base atualizada para fins rescisórios do vínculo fornecido pela pessoa usuária; não calcula saldo histórico.'],
  },
} as const;
