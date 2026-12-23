import { describe, expect, it } from 'vitest';
import { calculateLegalThirteenth } from '@/calculators/labor/thirteenth/calculate-legal';

describe('legal 13th estimate, fixed monthly pay', () => {
  it('counts a month when at least 15 service days remain in the admission month', () => {
    const result = calculateLegalThirteenth({ admissionDate: '2026-01-17', referenceYear: 2026, decemberRemuneration: '3000', advancePaid: '0' });
    expect(result.creditedMonths).toBe(12);
    expect(result.grossEstimate).toBe('3000.00');
  });

  it('does not credit a month with only 14 service days', () => {
    const result = calculateLegalThirteenth({ admissionDate: '2026-02-15', referenceYear: 2026, decemberRemuneration: '3000', advancePaid: '0' });
    expect(result.creditedMonths).toBe(10);
    expect(result.grossEstimate).toBe('2500.00');
  });

  it('counts 15 service days in February of a leap year', () => {
    const result = calculateLegalThirteenth({ admissionDate: '2024-02-15', referenceYear: 2024, decemberRemuneration: '3000', advancePaid: '0' });
    expect(result.creditedMonths).toBe(11);
    expect(result.grossEstimate).toBe('2750.00');
  });

  it('rejects admission after the reference year', () => {
    expect(() => calculateLegalThirteenth({ admissionDate: '2027-01-01', referenceYear: 2026, decemberRemuneration: '3000', advancePaid: '0' })).toThrow();
  });
});

it('apura parcelas variáveis provisória e final e o saldo após o adiantamento', () => {
  const result = calculateLegalThirteenth({
    admissionDate: '2026-01-01',
    referenceYear: 2026,
    decemberRemuneration: '3000',
    advancePaid: '1500',
    variableThroughNovember: '11000',
    variableDecember: '2200',
  });

  expect(result.provisionalGrossEstimate).toBe('4000.00');
  expect(result.grossEstimate).toBe('4100.00');
  expect(result.januaryAdjustmentEstimate).toBe('100.00');
  expect(result.estimatedBalance).toBe('2600.00');
});
