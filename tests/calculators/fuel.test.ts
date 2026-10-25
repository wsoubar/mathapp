import { describe, expect, it } from 'vitest';
import { calculateFuelComparison } from '../../src/calculators/fuel/calculate';

describe('calculateFuelComparison', () => {
  it('compares unit cost using the actual reported efficiency for each fuel', () => {
    const result = calculateFuelComparison({
      gasolinePricePerLiter: '5,79', gasolineKmPerLiter: '12',
      ethanolPricePerLiter: '3.99', ethanolKmPerLiter: '8.5',
    });
    expect(result.gasolineCostPerKm).toBe('0.482500');
    expect(result.ethanolCostPerKm).toBe('0.469412');
    expect(result.cheaperFuel).toBe('etanol');
    expect(result.savingsPer100Km).toBe('1.31');
    expect(result.calculationMemory).toHaveLength(3);
    expect(result.assumptions.join(' ')).toContain('permanecem constantes');
    expect(result.warnings.join(' ')).toContain('não aplica uma proporção fixa');
  });

  it('reports a tie when both costs per kilometer are equal', () => {
    const result = calculateFuelComparison({
      gasolinePricePerLiter: '6', gasolineKmPerLiter: '10',
      ethanolPricePerLiter: '3', ethanolKmPerLiter: '5',
    });
    expect(result.cheaperFuel).toBe('empate');
    expect(result.savingsPer100Km).toBe('0.00');
  });

  it('rejects zero, negative, malformed, and excessive precision inputs', () => {
    for (const value of ['0', '-4', 'abc', '2.1234567']) {
      expect(() => calculateFuelComparison({
        gasolinePricePerLiter: value, gasolineKmPerLiter: '10',
        ethanolPricePerLiter: '3', ethanolKmPerLiter: '5',
      })).toThrow();
    }
  });
});
