import { z } from 'zod';

const money = z.string().trim().regex(/^\d+(?:\.\d{1,2})?$/, 'Informe um valor em reais com até duas casas decimais.');

export const unemploymentEstimateSchema = z.object({
  requestNumber: z.enum(['1', '2', '3']),
  salary1: money,
  salary2: money,
  salary3: money,
  monthsWorked36: z.number().int().min(0).max(36),
  monthsWorkedRequiredWindow: z.number().int().min(0).max(18),
  dismissalWithoutCause: z.boolean(),
  currentlyUnemployed: z.boolean(),
  hasSufficientOwnIncome: z.boolean(),
  receivesDisqualifyingBenefit: z.boolean(),
}).superRefine((input, ctx) => {
  for (const key of ['salary1', 'salary2', 'salary3'] as const) {
    if (Number(input[key]) < 0) ctx.addIssue({ code: 'custom', path: [key], message: 'O salário não pode ser negativo.' });
  }
});

export type UnemploymentEstimateInput = z.infer<typeof unemploymentEstimateSchema>;
