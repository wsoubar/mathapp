import { describe, expect, it } from 'vitest';
import { calculateVacationEstimate } from '../../../../src/calculators/labor/vacation/calculate';
import { vacationEstimateSchema } from '../../../../src/calculators/labor/vacation/schema';

describe('calculateVacationEstimate', () => {
  it('returns separate gross arithmetic for leave base, user-defined additional and abono', () => {
    const result = calculateVacationEstimate({ dailyRemuneration: '100.00', vacationDays: 20, abonoDays: 5, additionalPercent: '33.333333' });
    expect(result.vacationBase).toBe('2000.00');
    expect(result.additionalAmount).toBe('666.67');
    expect(result.abonoAmount).toBe('500.00');
    expect(result.totalGrossEstimate).toBe('3166.67');
    expect(result.ruleReference.status).toBe('not-verified');
  });
  it('rounds each displayed component to cents with half-up', () => {
    const result = calculateVacationEstimate({ dailyRemuneration: '0.05', vacationDays: 3, abonoDays: 1, additionalPercent: '33.33' });
    expect(result.vacationBase).toBe('0.15');
    expect(result.additionalAmount).toBe('0.05');
    expect(result.totalGrossEstimate).toBe('0.25');
  });
  it('rejects abono days greater than the supplied vacation days', () => {
    expect(() => vacationEstimateSchema.parse({ dailyRemuneration: '10', vacationDays: 5, abonoDays: 6, additionalPercent: '0' })).toThrow();
  });
  it('rejects a zero daily rate and negative premium', () => {
    expect(() => vacationEstimateSchema.parse({ dailyRemuneration: '0', vacationDays: 1, abonoDays: 0, additionalPercent: '0' })).toThrow();
    expect(() => vacationEstimateSchema.parse({ dailyRemuneration: '10', vacationDays: 1, abonoDays: 0, additionalPercent: '-1' })).toThrow();
  });
});
