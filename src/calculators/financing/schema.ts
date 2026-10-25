import { z } from 'zod';
const amount = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor válido.');
export const financingSchema = z.object({
  assetPrice: amount,
  downPayment: amount,
  monthlyRatePercent: amount,
  months: z.number().int().min(1).max(600),
  system: z.enum(['SAC', 'Price']),
}).superRefine((input, ctx) => {
  const price = Number(input.assetPrice), down = Number(input.downPayment), rate = Number(input.monthlyRatePercent);
  if (!Number.isFinite(price) || price <= 0) ctx.addIssue({ code: 'custom', path: ['assetPrice'], message: 'O valor financiado deve ser maior que zero.' });
  if (!Number.isFinite(down) || down < 0 || down >= price) ctx.addIssue({ code: 'custom', path: ['downPayment'], message: 'A entrada deve ser maior ou igual a zero e menor que o valor do bem.' });
  if (!Number.isFinite(rate) || rate < 0 || rate > 100) ctx.addIssue({ code: 'custom', path: ['monthlyRatePercent'], message: 'A taxa mensal deve estar entre 0% e 100%.' });
});
export type FinancingInput = z.infer<typeof financingSchema>;
