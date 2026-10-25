import { describe, expect, it } from 'vitest';
import { calculateAnnualIncomeTax } from '../../../src/calculators/income-tax/calculate';

const sample = {
  calendarYear: '2025',
  filingYear: '2026',
  grossAnnualIncome: '100000',
  deductions: [{ description: 'Deduções agregadas informadas', amount: '10000' }],
  brackets: [
    { upperLimit: '50000', ratePercent: '10', deduction: '0' },
    { upperLimit: null, ratePercent: '15', deduction: '5000' },
  ],
  ruleMetadata: {
    version: 'test-user-table',
    validFrom: '2025-01-01',
    validUntil: null,
    sourceName: 'Tabela sintética exclusiva para teste',
    sourceUrl: 'https://example.org/table',
    consultedAt: '2026-10-25',
  },
};

describe('calculateAnnualIncomeTax', () => {
  it('applies explicitly supplied annual deductions and rate-minus-deduction brackets', () => {
    const result = calculateAnnualIncomeTax(sample);
    expect(result.taxableBase).toBe('90000.00');
    expect(result.estimatedTax).toBe('8500.00');
    expect(result.estimatedIncomeAfterTax).toBe('91500.00');
    expect(result.warnings.some((warning) => warning.includes('IRRF mensal'))).toBe(true);
    expect(result.ruleMetadata.sourceUrl).toBe('https://example.org/table');
  });

  it('floors the taxable base and estimated tax at zero', () => {
    const result = calculateAnnualIncomeTax({
      ...sample,
      grossAnnualIncome: '500',
      deductions: [{ description: 'Dedução informada', amount: '900' }],
    });
    expect(result.taxableBase).toBe('0.00');
    expect(result.estimatedTax).toBe('0.00');
  });

  it('rejects non-monotonic, incomplete or legally untraceable rule inputs', () => {
    expect(() => calculateAnnualIncomeTax({
      ...sample,
      brackets: [
        { upperLimit: '50000', ratePercent: '10', deduction: '0' },
        { upperLimit: '45000', ratePercent: '15', deduction: '0' },
      ],
    })).toThrow();
    expect(() => calculateAnnualIncomeTax({ ...sample, ruleMetadata: { ...sample.ruleMetadata, sourceUrl: 'http://example.org' } })).toThrow();
  });
});
