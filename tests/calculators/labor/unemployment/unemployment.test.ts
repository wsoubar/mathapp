import { describe, expect, it } from 'vitest';
import { calculateUnemploymentEstimate } from '../../../../src/calculators/labor/unemployment/calculate';

const sample = {
  averageSalary: '3000',
  bands: [
    { upperSalary: '2000', ratePercent: '80', deduction: '0' },
    { upperSalary: null, ratePercent: '50', deduction: '100' },
  ],
  minimumInstallment: '500',
  maximumInstallment: '2000',
  installmentCount: 4,
  eligibilityConfirmedByUser: false,
  ruleMetadata: {
    version: 'user-provided',
    validFrom: '2026-01-01',
    validUntil: null,
    sourceName: 'Parâmetros de teste informados',
    sourceUrl: 'https://example.org/rules',
    consultedAt: '2026-10-25',
  },
};

describe('calculateUnemploymentEstimate generic arithmetic', () => {
  it('selects a supplied band, applies user-provided clamp and multiplies installments', () => {
    const result = calculateUnemploymentEstimate(sample);
    expect(result.bracketRatePercent).toBe('50');
    expect(result.estimatedInstallment).toBe('1400.00');
    expect(result.estimatedTotal).toBe('5600.00');
    expect(result.warnings[0]).toContain('não foi confirmada');
    expect(result.calculationMemory.join(' ')).toContain('user-provided');
  });

  it('clamps the payment to the explicit minimum and maximum', () => {
    expect(calculateUnemploymentEstimate({ ...sample, averageSalary: '1000' }).estimatedInstallment).toBe('800.00');
    expect(calculateUnemploymentEstimate({ ...sample, bands: [{ upperSalary: null, ratePercent: '100', deduction: '0' }] }).estimatedInstallment).toBe('2000.00');
  });

  it('rejects malformed ranges and invalid provenance dates', () => {
    expect(() => calculateUnemploymentEstimate({ ...sample, bands: [...sample.bands].reverse() })).toThrow();
    expect(() => calculateUnemploymentEstimate({ ...sample, ruleMetadata: { ...sample.ruleMetadata, validFrom: 'not-a-date' } })).toThrow();
  });
});
