import Decimal from 'decimal.js';
import { z } from 'zod';

const decimal = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal não negativo.');
export const brazilSalaryNet2026Schema = z.object({
  grossSalary: decimal,
  dependents: z.number().int().min(0).max(100),
  otherLegalDeductions: decimal,
  deductibleAlimonyWithheld: decimal.default('0'),
  otherPayrollDeductions: decimal,
  competence: z.string().regex(/^2026-(0[1-9]|1[0-2])$/, 'Este conjunto de regras cobre competências de 2026.'),
}).superRefine((input, context) => {
  for (const field of ['grossSalary', 'otherLegalDeductions', 'otherPayrollDeductions'] as const) {
    if (new Decimal(input[field]).isNegative()) context.addIssue({ code: 'custom', path: [field], message: 'O valor não pode ser negativo.' });
  }
});

export type BrazilSalaryNet2026Input = z.infer<typeof brazilSalaryNet2026Schema>;
