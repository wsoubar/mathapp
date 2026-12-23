import Decimal from 'decimal.js';
import { z } from 'zod';

const decimal = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal não negativo.');
export const legalFgtsSchema = z.object({
  competence: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Informe a competência como AAAA-MM.'),
  category: z.enum(['general', 'apprentice', 'domestic']),
  remunerationBase: decimal,
  thirteenthBase: decimal.default('0'),
  termination: z.enum(['none', 'without-cause', 'mutual-agreement']),
  updatedDepositBalance: decimal,
}).superRefine((input, context) => {
  if (new Decimal(input.remunerationBase).isNegative() || new Decimal(input.updatedDepositBalance).isNegative()) {
    context.addIssue({ code: 'custom', path: ['remunerationBase'], message: 'Os valores não podem ser negativos.' });
  }
  if (input.category === 'domestic' && input.termination !== 'none' && !new Decimal(input.updatedDepositBalance).isZero()) {
    context.addIssue({ code: 'custom', path: ['updatedDepositBalance'], message: 'Para trabalho doméstico não se calcula a multa do regime geral; há recolhimento mensal próprio de reserva compensatória.' });
  }
});

export type LegalFgtsInput = z.infer<typeof legalFgtsSchema>;
