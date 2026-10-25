import { describe, expect, it } from 'vitest';
import { calculateLegalVacation } from '@/calculators/labor/vacation/calculate-legal';

describe('legal acquired-vacation estimate', () => {
  it('applies the 30-day band and one third over enjoyed days and abono days', () => {
    const result = calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 0, abonoDays: 10 });
    expect(result.entitlementDays).toBe(30);
    expect(result.enjoyedDays).toBe(20);
    expect(result.grossEstimate).toBe('4000.00');
  });

  it('applies every absence band boundary', () => {
    expect(calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 5, abonoDays: 0 }).entitlementDays).toBe(30);
    expect(calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 6, abonoDays: 0 }).entitlementDays).toBe(24);
    expect(calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 14, abonoDays: 0 }).entitlementDays).toBe(24);
    expect(calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 15, abonoDays: 0 }).entitlementDays).toBe(18);
    expect(calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 23, abonoDays: 0 }).entitlementDays).toBe(18);
    expect(calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 24, abonoDays: 0 }).entitlementDays).toBe(12);
    expect(calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 32, abonoDays: 0 }).entitlementDays).toBe(12);
  });

  it('rejects abono above one third and more than 32 absences', () => {
    expect(() => calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 0, abonoDays: 11 })).toThrow();
    expect(() => calculateLegalVacation({ monthlyRemuneration: '3000', unjustifiedAbsences: 33, abonoDays: 0 })).toThrow();
  });
});
