import Decimal from 'decimal.js';
import { z } from 'zod';

const decimalText = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal válido.');
const civilDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a data no formato AAAA-MM-DD.');

const deductionSchema = z.object({
  description: z.string().trim().min(1, 'Informe a descrição da dedução.'),
  amount: decimalText,
});

const bracketSchema = z.object({
  upperLimit: decimalText.nullable(),
  ratePercent: decimalText,
  deduction: decimalText,
});

const ruleMetadataSchema = z.object({
  version: z.string().trim().min(1),
  validFrom: civilDate,
  validUntil: civilDate.nullable(),
  sourceName: z.string().trim().min(1),
  sourceUrl: z.string().url().refine((value) => value.startsWith('https://'), 'A fonte deve usar HTTPS.'),
  consultedAt: civilDate,
});

export const annualIncomeTaxSchema = z.object({
  calendarYear: z.string().regex(/^\d{4}$/, 'Informe o ano-calendário com quatro dígitos.'),
  filingYear: z.string().regex(/^\d{4}$/, 'Informe o exercício com quatro dígitos.'),
  grossAnnualIncome: decimalText,
  deductions: z.array(deductionSchema),
  brackets: z.array(bracketSchema).min(1),
  ruleMetadata: ruleMetadataSchema,
}).superRefine((input, context) => {
  if (new Decimal(input.grossAnnualIncome).isNegative()) {
    context.addIssue({ code: 'custom', path: ['grossAnnualIncome'], message: 'A renda bruta anual não pode ser negativa.' });
  }
  input.deductions.forEach((deduction, index) => {
    if (new Decimal(deduction.amount).isNegative()) {
      context.addIssue({ code: 'custom', path: ['deductions', index, 'amount'], message: 'A dedução não pode ser negativa.' });
    }
  });
  let previous = new Decimal(0);
  input.brackets.forEach((bracket, index) => {
    const rate = new Decimal(bracket.ratePercent);
    const deduction = new Decimal(bracket.deduction);
    if (rate.isNegative() || rate.greaterThan(100)) {
      context.addIssue({ code: 'custom', path: ['brackets', index, 'ratePercent'], message: 'A alíquota deve estar entre 0% e 100%.' });
    }
    if (deduction.isNegative()) {
      context.addIssue({ code: 'custom', path: ['brackets', index, 'deduction'], message: 'A parcela a deduzir não pode ser negativa.' });
    }
    if (bracket.upperLimit !== null) {
      const upperLimit = new Decimal(bracket.upperLimit);
      if (!upperLimit.greaterThan(previous)) {
        context.addIssue({ code: 'custom', path: ['brackets', index, 'upperLimit'], message: 'Os limites devem ser positivos e crescentes.' });
      }
      previous = upperLimit;
    } else if (index !== input.brackets.length - 1) {
      context.addIssue({ code: 'custom', path: ['brackets', index, 'upperLimit'], message: 'Somente a última faixa pode ter limite nulo.' });
    }
  });
  if (input.brackets.at(-1)?.upperLimit !== null) {
    context.addIssue({ code: 'custom', path: ['brackets'], message: 'A tabela precisa terminar com uma faixa sem limite superior.' });
  }
  const { validFrom, validUntil } = input.ruleMetadata;
  if (validUntil !== null && validUntil < validFrom) {
    context.addIssue({ code: 'custom', path: ['ruleMetadata', 'validUntil'], message: 'O fim da vigência não pode preceder o início.' });
  }
});

export type AnnualIncomeTaxInput = z.infer<typeof annualIncomeTaxSchema>;
