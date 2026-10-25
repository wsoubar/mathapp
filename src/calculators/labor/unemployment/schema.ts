import Decimal from 'decimal.js';
import { z } from 'zod';

const decimal = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal válido.');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use o formato AAAA-MM-DD.');
const band = z.object({
  upperSalary: decimal.nullable(),
  ratePercent: decimal,
  deduction: decimal,
});
const source = z.object({
  version: z.string().trim().min(1),
  validFrom: date,
  validUntil: date.nullable(),
  sourceName: z.string().trim().min(1),
  sourceUrl: z.string().url().refine((value) => value.startsWith('https://'), 'A fonte precisa usar HTTPS.'),
  consultedAt: date,
});

export const unemploymentEstimateSchema = z.object({
  averageSalary: decimal,
  bands: z.array(band).min(1),
  minimumInstallment: decimal,
  maximumInstallment: decimal,
  installmentCount: z.number().int().min(1).max(24),
  eligibilityConfirmedByUser: z.boolean(),
  ruleMetadata: source,
}).superRefine((input, context) => {
  if (new Decimal(input.averageSalary).isNegative()) context.addIssue({ code: 'custom', path: ['averageSalary'], message: 'A média salarial não pode ser negativa.' });
  if (!new Decimal(input.minimumInstallment).lessThanOrEqualTo(input.maximumInstallment)) context.addIssue({ code: 'custom', path: ['minimumInstallment'], message: 'O limite mínimo não pode superar o máximo.' });
  let previous = new Decimal(0);
  input.bands.forEach((item, index) => {
    const rate = new Decimal(item.ratePercent);
    const deduction = new Decimal(item.deduction);
    if (rate.isNegative() || rate.greaterThan(100)) context.addIssue({ code: 'custom', path: ['bands', index, 'ratePercent'], message: 'A alíquota deve estar entre 0% e 100%.' });
    if (deduction.isNegative()) context.addIssue({ code: 'custom', path: ['bands', index, 'deduction'], message: 'A parcela de dedução não pode ser negativa.' });
    if (item.upperSalary === null) {
      if (index !== input.bands.length - 1) context.addIssue({ code: 'custom', path: ['bands', index, 'upperSalary'], message: 'Somente a última faixa pode ter limite aberto.' });
    } else {
      const upper = new Decimal(item.upperSalary);
      if (!upper.greaterThan(previous)) context.addIssue({ code: 'custom', path: ['bands', index, 'upperSalary'], message: 'Os limites salariais devem crescer.' });
      previous = upper;
    }
  });
  if (input.ruleMetadata.validUntil && input.ruleMetadata.validUntil < input.ruleMetadata.validFrom) context.addIssue({ code: 'custom', path: ['ruleMetadata', 'validUntil'], message: 'O fim da vigência não pode anteceder o início.' });
});

export type UnemploymentEstimateInput = z.infer<typeof unemploymentEstimateSchema>;
