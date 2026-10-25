import { describe, expect, it } from 'vitest';
import { calculateCompoundInterest } from '../../../src/calculators/compound-interest/calculate';
import { compoundInterestSchema } from '../../../src/calculators/compound-interest/schema';
const base = { principal: '1000', ratePercent: '1', ratePeriod: 'monthly' as const, rateType: 'effective' as const, periods: 12, periodUnit: 'monthly' as const };
describe('juros compostos', () => {
  it('calcula e arredonda somente a apresentação', () => expect(calculateCompoundInterest(base).finalAmount).toBe('1126.83'));
  it('converte taxa efetiva anual para períodos mensais', () => { const result = calculateCompoundInterest({ ...base, ratePercent: '12', ratePeriod: 'annual', periods: 12 }); expect(Number(result.periodicRate)).toBeCloseTo(0.948879293, 8); });
  it('rejeita principal zero e prazo inválido', () => { expect(compoundInterestSchema.safeParse({ ...base, principal: '0' }).success).toBe(false); expect(compoundInterestSchema.safeParse({ ...base, periods: 0 }).success).toBe(false); });
});
