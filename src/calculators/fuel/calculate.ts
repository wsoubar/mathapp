import Decimal from 'decimal.js';
import { fuelComparisonSchema, type FuelComparisonInput } from './schema';
import type { FuelComparisonResult } from './types';

const COST_PRECISION = 6;
const SAVINGS_PRECISION = 2;
const ROUNDING = Decimal.ROUND_HALF_UP;

/** Compare user-reported pump prices and vehicle efficiencies. No fixed consumption ratio is assumed. */
export function calculateFuelComparison(input: FuelComparisonInput): FuelComparisonResult {
  const parsed = fuelComparisonSchema.parse(input);
  const gasolinePrice = new Decimal(parsed.gasolinePricePerLiter);
  const gasolineEfficiency = new Decimal(parsed.gasolineKmPerLiter);
  const ethanolPrice = new Decimal(parsed.ethanolPricePerLiter);
  const ethanolEfficiency = new Decimal(parsed.ethanolKmPerLiter);

  const gasolineCostPerKm = gasolinePrice.div(gasolineEfficiency);
  const ethanolCostPerKm = ethanolPrice.div(ethanolEfficiency);
  const deltaPerKm = gasolineCostPerKm.minus(ethanolCostPerKm).abs();
  const cheaperFuel = gasolineCostPerKm.lessThan(ethanolCostPerKm)
    ? 'gasolina'
    : ethanolCostPerKm.lessThan(gasolineCostPerKm)
      ? 'etanol'
      : 'empate';

  return {
    gasolineCostPerKm: gasolineCostPerKm.toDecimalPlaces(COST_PRECISION, ROUNDING).toFixed(COST_PRECISION),
    ethanolCostPerKm: ethanolCostPerKm.toDecimalPlaces(COST_PRECISION, ROUNDING).toFixed(COST_PRECISION),
    cheaperFuel,
    savingsPer100Km: deltaPerKm.mul(100).toDecimalPlaces(SAVINGS_PRECISION, ROUNDING).toFixed(SAVINGS_PRECISION),
    calculationMemory: [
      `Gasolina: R$ ${parsed.gasolinePricePerLiter}/L ÷ ${parsed.gasolineKmPerLiter} km/L = R$ ${gasolineCostPerKm.toDecimalPlaces(COST_PRECISION, ROUNDING).toFixed(COST_PRECISION)}/km.`,
      `Etanol: R$ ${parsed.ethanolPricePerLiter}/L ÷ ${parsed.ethanolKmPerLiter} km/L = R$ ${ethanolCostPerKm.toDecimalPlaces(COST_PRECISION, ROUNDING).toFixed(COST_PRECISION)}/km.`,
      `Diferença em 100 km: R$ ${deltaPerKm.mul(100).toDecimalPlaces(SAVINGS_PRECISION, ROUNDING).toFixed(SAVINGS_PRECISION)}.`,
    ],
    assumptions: [
      'Os preços e consumos foram informados pela pessoa usuária e permanecem constantes na comparação.',
      'O custo por quilômetro considera apenas o combustível: preço por litro ÷ quilômetros por litro.',
      'A precisão do custo unitário é de 6 casas decimais; a diferença estimada por 100 km é arredondada para centavos usando half-up.',
    ],
    warnings: [
      'O resultado é uma estimativa baseada nos dados informados; não considera trânsito, manutenção, variações de preço ou diferenças de percurso.',
      'A comparação usa o consumo informado para cada combustível e não aplica uma proporção fixa entre etanol e gasolina.',
    ],
  };
}
