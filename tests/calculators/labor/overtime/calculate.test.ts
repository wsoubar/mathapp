import { describe, expect, it } from 'vitest';
import { calculateOvertime } from '../../../../src/calculators/labor/overtime/calculate';

describe('calculateOvertime', () => {
  it('calculates overtime from an hourly wage and user-supplied additional rate', () => {
    const result = calculateOvertime({ wageMode: 'hourly', hourlyWage: '20.00', overtimeHours: '10', premiumPercent: '50' });
    expect(result.hourlyBase).toBe('20.00');
    expect(result.premiumPerHour).toBe('10.00');
    expect(result.overtimeTotal).toBe('300.00');
    expect(result.warnings.some((warning) => warning.includes('acordo/convenção'))).toBe(true);
  });

  it('derives the hourly base from salary and an explicit divisor', () => {
    const result = calculateOvertime({ wageMode: 'monthly', monthlySalary: '3000', monthlyHoursDivisor: '220', overtimeHours: '10', premiumPercent: '50' });
    expect(result.hourlyBase).toBe('13.64');
    expect(result.overtimeTotal).toBe('204.55');
    expect(result.calculationMemory[0]).toContain('divisor informado');
  });

  it('rounds only the final amount to cents using half-up', () => {
    const result = calculateOvertime({ wageMode: 'hourly', hourlyWage: '0.05', overtimeHours: '1', premiumPercent: '50' });
    expect(result.overtimeTotal).toBe('0.08');
  });

  it('accepts zero overtime at the statutory minimum premium', () => {
    const result = calculateOvertime({ wageMode: 'hourly', hourlyWage: '30', overtimeHours: '0', premiumPercent: '50' });
    expect(result.overtimeTotal).toBe('0.00');
  });

  it('rejects a premium below the statutory floor', () => {
    expect(() => calculateOvertime({ wageMode: 'hourly', hourlyWage: '20', overtimeHours: '1', premiumPercent: '49.99' })).toThrow();
  });

  it('rejects invalid negative wages, hours or premium', () => {
    expect(() => calculateOvertime({ wageMode: 'hourly', hourlyWage: '-20', overtimeHours: '1', premiumPercent: '50' })).toThrow();
    expect(() => calculateOvertime({ wageMode: 'hourly', hourlyWage: '20', overtimeHours: '-1', premiumPercent: '50' })).toThrow();
    expect(() => calculateOvertime({ wageMode: 'monthly', monthlySalary: '3000', monthlyHoursDivisor: '0', overtimeHours: '1', premiumPercent: '50' })).toThrow();
  });
});
