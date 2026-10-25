import { z } from 'zod';

const positiveDecimal = z.string().trim().regex(/^\d+(?:[.,]\d{1,6})?$/, 'Informe um número positivo com até 6 casas decimais.').transform((value) => value.replace(',', '.')).refine((value) => Number(value) > 0, 'O valor deve ser maior que zero.');

export const fuelComparisonSchema = z.object({
  gasolinePricePerLiter: positiveDecimal,
  gasolineKmPerLiter: positiveDecimal,
  ethanolPricePerLiter: positiveDecimal,
  ethanolKmPerLiter: positiveDecimal,
});

export type FuelComparisonInput = z.input<typeof fuelComparisonSchema>;
export type ValidFuelComparisonInput = z.output<typeof fuelComparisonSchema>;
