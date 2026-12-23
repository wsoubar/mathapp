import { describe, expect, it } from 'vitest';
import { calculateLegalSeverance } from '../../../../src/calculators/labor/severance/calculate-legal';

const input = {
  admissionDate: '2024-01-01', terminationDate: '2026-10-20', salaryDaysInFinalMonth: 20,
  monthlyRemuneration: '3000', unpaidAcquiredVacationPeriods: 1, updatedFgtsBalance: '10000',
  noticeAmountManual: '500', noticeSourceName: 'TRCT', noticeSourceUrl: 'https://www.gov.br/',
};

describe('limited legal severance estimate', () => {
  it('calculates monthly salary balance, proportional thirteenth/vacation, vacation third and FGTS fine', () => {
    const result = calculateLegalSeverance(input);
    expect(result.items.map(({ id, amount }) => [id, amount])).toEqual([
      ['salary-balance', '1935.48'], ['thirteenth', '2500.00'], ['accrued-vacation', '3000.00'],
      ['accrued-vacation-third', '1000.00'], ['proportional-vacation', '2500.00'],
      ['proportional-vacation-third', '833.33'], ['notice-manual', '500.00'], ['fgts-fine', '4000.00'],
    ]);
    expect(result.estimatedNet).toBe('16268.81');
    expect(result.unsupportedCases).toContain('Projeção/duração/indenização do aviso-prévio');
  });

  it('counts the 15 day boundary and rejects unpaid vacation periods beyond complete years', () => {
    expect(calculateLegalSeverance({ ...input, terminationDate: '2026-10-14', salaryDaysInFinalMonth: 14 }).items[1]?.amount).toBe('2250.00');
    expect(() => calculateLegalSeverance({ ...input, unpaidAcquiredVacationPeriods: 3 })).toThrow(/excedem/);
  });

  it('rejects termination before admission and days beyond the month length', () => {
    expect(() => calculateLegalSeverance({ ...input, terminationDate: '2023-12-31' })).toThrow();
    expect(() => calculateLegalSeverance({ ...input, salaryDaysInFinalMonth: 32 })).toThrow();
  });
});

it('aplica a dobra aos períodos indicados e ao terço correspondente', () => {
  const result = calculateLegalSeverance({ ...input, doubleVacationPeriods: 1 });
  expect(result.items.find(({ id }) => id === 'accrued-vacation')?.amount).toBe('6000.00');
  expect(result.items.find(({ id }) => id === 'accrued-vacation-third')?.amount).toBe('2000.00');
  expect(() => calculateLegalSeverance({ ...input, doubleVacationPeriods: 2 })).toThrow();
});
