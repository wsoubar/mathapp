import { describe, expect, it } from 'vitest';
import { calculateSeverance } from '../../../../src/calculators/labor/severance/calculate';

const source = {
  sourceName: 'Parâmetro informado',
  sourceUrl: 'https://example.org/rule',
  checkedAt: '2026-10-25',
  validFrom: '2026-01-01',
};
const input = {
  terminationDate: '2026-10-20',
  terminationModality: 'Informada pela pessoa usuária',
  items: [
    { id: 'credit-1', label: 'Rubrica de crédito', kind: 'credit', amount: '1000.005', ...source },
    { id: 'deduction-1', label: 'Desconto informado', kind: 'deduction', amount: '100.005', ...source },
  ],
  unsupportedCases: ['Reflexos não informados'],
};

describe('calculateSeverance parameterized totals', () => {
  it('totals only explicitly supplied credits and deductions with decimal rounding', () => {
    const result = calculateSeverance(input);
    expect(result.creditsTotal).toBe('1000.01');
    expect(result.deductionsTotal).toBe('100.01');
    expect(result.estimatedNet).toBe('900.00');
    expect(result.items[0]?.source.validFrom).toBe('2026-01-01');
    expect(result.unsupportedCases).toEqual(['Reflexos não informados']);
    expect(result.warnings.length).toBeGreaterThan(0);
  });

  it('allows a negative arithmetic net without clamping', () => {
    const result = calculateSeverance({ ...input, items: [input.items[1], { ...input.items[0], amount: '50' }] });
    expect(result.estimatedNet).toBe('-50.01');
  });

  it('rejects duplicate item ids and reversed source validity dates', () => {
    expect(() => calculateSeverance({ ...input, items: [input.items[0], { ...input.items[1], id: 'credit-1' }] })).toThrow();
    expect(() => calculateSeverance({ ...input, items: [{ ...input.items[0], validFrom: '2026-02-01', validTo: '2026-01-01' }] })).toThrow();
  });
});
