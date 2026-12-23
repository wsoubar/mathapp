import { describe, expect, it } from 'vitest';
import { calculateBrazilSalaryNet2026 } from '@/calculators/labor/salary/calculate-brazil-2026';

describe('Brazil employee net salary estimate for 2026', () => {
  it('uses official 2026 INSS and zeroes the IRRF through the reduction rule at R$ 5,000', () => {
    const result = calculateBrazilSalaryNet2026({ grossSalary: '5000', dependents: 0, otherLegalDeductions: '0', otherPayrollDeductions: '0', competence: '2026-10' });
    expect(result.inssContribution).toBe('501.51');
    expect(result.incomeTax).toBe('0.00');
    expect(result.netSalaryEstimate).toBe('4498.49');
  });

  it('applies the phase-out reduction between R$ 5,000 and R$ 7,350', () => {
    const result = calculateBrazilSalaryNet2026({ grossSalary: '6000', dependents: 0, otherLegalDeductions: '0', otherPayrollDeductions: '0', competence: '2026-10' });
    expect(result.incomeTaxReduction2026).toBe('179.75');
    expect(result.incomeTax).toBe('385.10');
  });

  it('rejects a competence outside the loaded rule version', () => {
    expect(() => calculateBrazilSalaryNet2026({ grossSalary: '5000', dependents: 0, otherLegalDeductions: '0', otherPayrollDeductions: '0', competence: '2027-01' })).toThrow();
  });

  it('ends the 2026 IRRF reduction at R$ 7,350', () => {
    const result = calculateBrazilSalaryNet2026({ grossSalary: '7350', dependents: 0, otherLegalDeductions: '0', otherPayrollDeductions: '0', competence: '2026-10' });
    expect(result.incomeTaxReduction2026).toBe('0.00');
  });
});

it('considera a pensão retida na dedução legal e no líquido', () => {
  const input = { grossSalary: '8000', dependents: 0, otherLegalDeductions: '0', otherPayrollDeductions: '0', competence: '2026-10' };
  const result = calculateBrazilSalaryNet2026({ ...input, deductibleAlimonyWithheld: '500' });
  const withoutAlimony = calculateBrazilSalaryNet2026(input);
  expect(result.inssContribution).toBe(withoutAlimony.inssContribution);
  expect(result.deductibleAlimonyWithheld).toBe('500.00');
  expect(Number(withoutAlimony.incomeTax) - Number(result.incomeTax)).toBeCloseTo(137.5);
  expect(Number(withoutAlimony.netSalaryEstimate) - Number(result.netSalaryEstimate)).toBeCloseTo(362.5);
});
