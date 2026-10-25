import { describe, expect, it } from 'vitest';
import { calculateSalaryNet } from '../../../src/calculators/labor/salary/calculate';

const sample = {
  grossSalary: '5000',
  otherPreTaxDeductions: '100',
  dependents: 1,
  dependentDeduction: '50',
  irrfCredit: '10',
  inssBrackets: [
    { upperLimit: '1000', ratePercent: '7' },
    { upperLimit: '2000', ratePercent: '9' },
    { upperLimit: null, ratePercent: '12' },
  ],
  irrfBrackets: [
    { upperLimit: '3000', ratePercent: '10', deduction: '0' },
    { upperLimit: null, ratePercent: '20', deduction: '100' },
  ],
  ruleMetadata: {
    inss: { version: 'user-example', validFrom: '2026-01-01', validUntil: null, sourceName: 'Tabela informada para teste', sourceUrl: 'https://example.org/inss', consultedAt: '2026-01-01' },
    irrf: { version: 'user-example', validFrom: '2026-01-01', validUntil: null, sourceName: 'Tabela informada para teste', sourceUrl: 'https://example.org/irrf', consultedAt: '2026-01-01' },
  },
};

describe('calculateSalaryNet generic table-driven estimate', () => {
  it('calculates progressive INSS, selected IRRF bracket, and net pay in decimal arithmetic', () => {
    const result = calculateSalaryNet(sample);
    expect(result.inssContribution).toBe('520.00');
    expect(result.irrfTaxableBase).toBe('4330.00');
    expect(result.incomeTax).toBe('756.00');
    expect(result.netSalary).toBe('3624.00');
    expect(result.warnings.some((warning) => warning.includes('não são verificados'))).toBe(true);
  });

  it('does not calculate negative tax on a zero taxable base', () => {
    const result = calculateSalaryNet({ ...sample, grossSalary: '100', otherPreTaxDeductions: '500' });
    expect(result.irrfTaxableBase).toBe('0.00');
    expect(result.incomeTax).toBe('0.00');
  });

  it('rejects incomplete, unsorted or invalid rule tables', () => {
    expect(() => calculateSalaryNet({ ...sample, inssBrackets: [{ upperLimit: '1000', ratePercent: '7' }] })).toThrow();
    expect(() => calculateSalaryNet({ ...sample, irrfBrackets: [{ upperLimit: '3000', ratePercent: '101' }, { upperLimit: null, ratePercent: '10' }] })).toThrow();
  });
});
