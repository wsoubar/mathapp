import { z } from 'zod';

const nonNegativeDecimal = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal não negativo.');

/** Generic fraction inputs only. Legal eligibility and the applicable divisor are not inferred. */
export const thirteenthSchema = z.object({
  referenceRemuneration: nonNegativeDecimal,
  creditedParts: z.number().int().min(0).max(100),
  totalParts: z.number().int().min(1).max(100),
  advancePaid: nonNegativeDecimal,
}).superRefine((input, ctx) => {
  if (input.creditedParts > input.totalParts) ctx.addIssue({ code: 'custom', path: ['creditedParts'], message: 'As partes creditadas não podem exceder o total informado.' });
});

export type ThirteenthInput = z.infer<typeof thirteenthSchema>;
