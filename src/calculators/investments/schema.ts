import { z } from 'zod';
const amount = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um número decimal válido.');
export const investmentSchema = z.object({
  initialPrincipal: amount,
  monthlyContribution: amount,
  annualRatePercent: amount,
  months: z.number().int().min(1).max(1200),
}).superRefine((input, ctx) => {
  for (const key of ['initialPrincipal', 'monthlyContribution'] as const) {
    const value = Number(input[key]);
    if (!Number.isFinite(value) || value < 0) ctx.addIssue({ code: 'custom', path: [key], message: 'O valor não pode ser negativo.' });
  }
  if (Number(input.initialPrincipal) + Number(input.monthlyContribution) === 0) ctx.addIssue({ code: 'custom', path: ['initialPrincipal'], message: 'Informe um capital inicial ou aporte mensal.' });
  const rate = Number(input.annualRatePercent);
  if (!Number.isFinite(rate) || rate < 0 || rate > 10000) ctx.addIssue({ code: 'custom', path: ['annualRatePercent'], message: 'A taxa anual deve estar entre 0% e 10.000%.' });
});
export type InvestmentInput = z.infer<typeof investmentSchema>;
