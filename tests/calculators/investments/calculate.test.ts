import { describe, expect, it } from 'vitest';
import { calculateInvestmentReturn } from '../../../src/calculators/investments/calculate';
import { investmentSchema } from '../../../src/calculators/investments/schema';
const base = { initialPrincipal: '1000', monthlyContribution: '0', annualRatePercent: '0', months: 12 };
describe('rendimento de investimentos', () => {
  it('returns the initial capital with zero yield when the rate is zero', () => { const r = calculateInvestmentReturn(base); expect(r.grossBalance).toBe('1000.00'); expect(r.grossEarnings).toBe('0.00'); });
  it('projects end-of-month contributions and reports gross capital', () => { const r = calculateInvestmentReturn({ ...base, monthlyContribution: '100', months: 3 }); expect(r.investedCapital).toBe('1300.00'); expect(r.grossBalance).toBe('1300.00'); expect(r.schedule).toHaveLength(3); });
  it('rejects negative values and empty capital', () => { expect(investmentSchema.safeParse({ ...base, initialPrincipal: '-1' }).success).toBe(false); expect(investmentSchema.safeParse({ ...base, initialPrincipal: '0' }).success).toBe(false); });
});
