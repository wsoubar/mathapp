import { describe, expect, it } from 'vitest';
import { calculateThirteenth } from '../../../src/calculators/labor/thirteenth/calculate';

describe('thirteenth generic pro-rata arithmetic', () => {
  it('calculates a user-supplied fraction and subtracts the supplied advance', () => {
    const result = calculateThirteenth({ referenceRemuneration: '3000.00', creditedParts: 6, totalParts: 12, advancePaid: '750.00' });
    expect(result.grossEstimate).toBe('1500.00');
    expect(result.estimatedBalance).toBe('750.00');
    expect(result.legalRuleStatus).toBe('pending-official-source-review');
  });
  it('rejects credited parts exceeding the user-supplied total', () => {
    expect(() => calculateThirteenth({ referenceRemuneration: '1000', creditedParts: 13, totalParts: 12, advancePaid: '0' })).toThrow();
  });
});
