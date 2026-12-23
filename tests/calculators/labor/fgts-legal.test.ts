import { describe, expect, it } from 'vitest';
import { calculateLegalFgts } from '@/calculators/labor/fgts/calculate-legal';

describe('legal FGTS estimate', () => {
  const common = { competence: '2026-10', remunerationBase: '5000', termination: 'none', updatedDepositBalance: '0' };

  it('uses the general 8% and apprentice 2% rates', () => {
    expect(calculateLegalFgts({ ...common, category: 'general' }).monthlyDepositEstimate).toBe('400.00');
    expect(calculateLegalFgts({ ...common, category: 'apprentice' }).monthlyDepositEstimate).toBe('100.00');
  });

  it('shows the domestic reserve separately from the regular deposit', () => {
    const result = calculateLegalFgts({ ...common, category: 'domestic' });
    expect(result.monthlyDepositEstimate).toBe('400.00');
    expect(result.domesticCompensationReserveEstimate).toBe('160.00');
  });

  it('estimates the 40% fine only from the updated deposit balance provided', () => {
    const result = calculateLegalFgts({ ...common, category: 'general', termination: 'without-cause', updatedDepositBalance: '10000' });
    expect(result.terminationFineEstimate).toBe('4000.00');
    expect(calculateLegalFgts({ ...common, category: 'general', termination: 'without-cause' }).terminationFineEstimate).toBeNull();
  });
});

it('soma a base do 13º e calcula a multa na extinção por acordo', () => {
  const result = calculateLegalFgts({
    competence: '2026-12',
    category: 'general',
    remunerationBase: '5000',
    thirteenthBase: '1500',
    termination: 'mutual-agreement',
    updatedDepositBalance: '10000',
  });

  expect(result.monthlyDepositEstimate).toBe('520.00');
  expect(result.terminationFineEstimate).toBe('2000.00');
});
