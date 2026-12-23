import { z } from 'zod';

const decimal = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal não negativo.');
const civilDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}, 'Informe uma data civil válida.');

export const legalThirteenthSchema = z.object({
  admissionDate: civilDate,
  referenceYear: z.number().int().min(2000).max(2100),
  decemberRemuneration: decimal,
  advancePaid: decimal,
  variableThroughNovember: decimal.default('0'),
  variableDecember: decimal.default('0'),
}).superRefine((input, context) => {
  const amounts = [input.decemberRemuneration, input.variableThroughNovember, input.variableDecember];
  if (!amounts.some((value) => /[1-9]/.test(value))) {
    context.addIssue({ code: 'custom', path: ['decemberRemuneration'], message: 'Informe uma remuneração fixa ou variável maior que zero.' });
  }
  if (input.admissionDate > `${input.referenceYear}-11-30` && /[1-9]/.test(input.variableThroughNovember)) {
    context.addIssue({ code: 'custom', path: ['variableThroughNovember'], message: 'A admissão ocorreu após novembro no ano de referência.' });
  }
  if (Number(input.admissionDate.slice(0, 4)) > input.referenceYear) {
    context.addIssue({ code: 'custom', path: ['admissionDate'], message: 'A admissão deve ocorrer até o ano de referência.' });
  }
});

export type LegalThirteenthInput = z.infer<typeof legalThirteenthSchema>;
