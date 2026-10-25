import { z } from 'zod';

const decimalInput = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um número decimal válido.');
export const compoundInterestSchema = z.object({
  principal: decimalInput,
  ratePercent: z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe uma taxa válida.'),
  ratePeriod: z.enum(['monthly', 'annual']),
  rateType: z.enum(['effective', 'nominal']),
  periods: z.number().int().min(1).max(1200),
  periodUnit: z.enum(['monthly', 'annual']),
}).superRefine((input, ctx) => {
  const principal = Number(input.principal);
  const rate = Number(input.ratePercent);
  if (!Number.isFinite(principal) || principal <= 0) ctx.addIssue({ code: 'custom', path: ['principal'], message: 'O capital deve ser maior que zero.' });
  if (!Number.isFinite(rate) || rate < 0 || rate > 10000) ctx.addIssue({ code: 'custom', path: ['ratePercent'], message: 'A taxa deve estar entre 0% e 10.000%.' });
});
export type CompoundInterestInput = z.infer<typeof compoundInterestSchema>;
