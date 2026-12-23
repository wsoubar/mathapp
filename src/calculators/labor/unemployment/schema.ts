import { z } from 'zod';

const money = z.string().trim().regex(/^\d+(?:\.\d{1,2})?$/, 'Informe um valor em reais com até duas casas decimais.');

export const unemploymentEstimateSchema = z.object({
  requestNumber: z.enum(['1', '2', '3']),
  salary1: money.refine((value) => /[1-9]/.test(value), 'Informe o último salário maior que zero.'),
  salary2: money.or(z.literal('')).default(''),
  salary3: money.or(z.literal('')).default(''),
  monthsWorked36: z.number().int().min(0).max(36),
  monthsWorkedRequiredWindow: z.number().int().min(0).max(18),
  dismissalWithoutCause: z.boolean(),
  currentlyUnemployed: z.boolean(),
  hasSufficientOwnIncome: z.boolean(),
  receivesDisqualifyingBenefit: z.boolean(),
  applicationDate: z.iso.date().optional(),
}).superRefine((input, ctx) => {
  if (input.salary3 && !input.salary2) {
    ctx.addIssue({ code: 'custom', path: ['salary2'], message: 'Informe o segundo salário para usar o terceiro na média.' });
  }
});

export type UnemploymentEstimateInput = z.infer<typeof unemploymentEstimateSchema>;
