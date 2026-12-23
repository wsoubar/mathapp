import { z } from 'zod';

const decimal = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal não negativo.');

export const legalVacationSchema = z.object({
  monthlyRemuneration: decimal,
  unjustifiedAbsences: z.number().int().min(0).max(100),
  lateVacationDays: z.number().int().min(0).max(30).default(0),
  abonoDays: z.number().int().min(0).max(30),
}).superRefine((input, context) => {
  if (!Number.isFinite(Number(input.monthlyRemuneration)) || Number(input.monthlyRemuneration) <= 0) {
    context.addIssue({ code: 'custom', path: ['monthlyRemuneration'], message: 'Informe uma remuneração maior que zero.' });
  }
});

export type LegalVacationInput = z.infer<typeof legalVacationSchema>;
