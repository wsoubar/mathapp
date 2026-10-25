import { describe, expect, it } from 'vitest';
import { calculateOvertime } from '@/calculators/labor/overtime/calculate';

describe('overtime legal minimum', () => {
  it('calculates at the 50% minimum using the user supplied divisor', () => {
    const result = calculateOvertime({ wageMode: 'monthly', monthlySalary: '5000', monthlyHoursDivisor: '220', overtimeHours: '2', premiumPercent: '50' });
    expect(result.overtimeTotal).toBe('68.18');
    expect(result.sources[0]?.verification).toBe('verified');
  });

  it('rejects a premium below 50%', () => {
    expect(() => calculateOvertime({ wageMode: 'monthly', monthlySalary: '5000', monthlyHoursDivisor: '220', overtimeHours: '2', premiumPercent: '49.99' })).toThrow();
  });
});
