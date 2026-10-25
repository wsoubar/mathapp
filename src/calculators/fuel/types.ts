export type FuelType = 'gasolina' | 'etanol' | 'empate';

export type FuelComparisonResult = {
  gasolineCostPerKm: string;
  ethanolCostPerKm: string;
  cheaperFuel: FuelType;
  savingsPer100Km: string;
  calculationMemory: string[];
  assumptions: string[];
  warnings: string[];
};
