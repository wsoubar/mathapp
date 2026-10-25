import { z } from 'zod';

const decimalAmount = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal válido.');

/** Generic parameter-only estimate; no statutory entitlement or divisor is assumed. */
export const vacationEstimateSchema = z.object({
  dailyRemuneration: decimalAmount,
  vacationDays: z.number().int().min(1).max(365),
  abonoDays: z.number().int().min(0).max(365),
  additionalPercent: decimalAmount,
}).superRefine((input, context) => {
  if (!Number.isFinite(Number(input.dailyRemuneration)) || Number(input.dailyRemuneration) <= 0) {
    context.addIssue({ code: 'custom', path: ['dailyRemuneration'], message: 'A remuneração diária deve ser maior que zero.' });
  }
  if (input.abonoDays > input.vacationDays) {
    context.addIssue({ code: 'custom', path: ['abonoDays'], message: 'Os dias de abono não podem superar os dias de férias informados.' });
  }
  if (!Number.isFinite(Number(input.additionalPercent)) || Number(input.additionalPercent) < 0 || Number(input.additionalPercent) > 100) {
    context.addIssue({ code: 'custom', path: ['additionalPercent'], message: 'Informe um percentual entre 0 e 100.' });
  }
});

export type VacationEstimateInput = z.infer<typeof vacationEstimateSchema>;
