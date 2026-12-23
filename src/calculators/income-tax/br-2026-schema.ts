import Decimal from 'decimal.js';
import { z } from 'zod';

const amount = z.string().trim().regex(/^\d+(?:\.\d{1,2})?$/, 'Informe um valor em reais, com até duas casas decimais.');
export const annualIncomeTaxBr2026Schema = z.object({
  taxableIncome: amount,
  eligibleDeductions: amount,
  totalIncomeForThreshold: amount,
  taxWithheld: amount,
  deductionMethod: z.enum(['legal', 'simplified', 'compare']),
}).superRefine((value, ctx) => {
  for (const key of ['taxableIncome', 'eligibleDeductions', 'totalIncomeForThreshold', 'taxWithheld'] as const) {
    if (new Decimal(value[key]).isNegative()) ctx.addIssue({ code: 'custom', path: [key], message: 'O valor não pode ser negativo.' });
  }
  if (new Decimal(value.totalIncomeForThreshold).lessThan(value.taxableIncome)) {
    ctx.addIssue({ code: 'custom', path: ['totalIncomeForThreshold'], message: 'O total de rendimentos deve incluir os rendimentos tributáveis informados.' });
  }
  if (new Decimal(value.totalIncomeForThreshold).greaterThan('600000')) {
    ctx.addIssue({ code: 'custom', path: ['totalIncomeForThreshold'], message: 'Esta versão não calcula a tributação mínima aplicável a rendimentos totais acima de R$ 600.000.' });
  }
});
export type AnnualIncomeTaxBr2026Input = z.infer<typeof annualIncomeTaxBr2026Schema>;
