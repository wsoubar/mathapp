export type UnemploymentEstimateOutput = {
  averageSalary: string;
  bracketRatePercent: string;
  bracketDeduction: string;
  estimatedInstallment: string;
  installmentCount: number;
  estimatedTotal: string;
  ruleMetadata: {
    version: string;
    validFrom: string;
    validUntil: string | null;
    sourceName: string;
    sourceUrl: string;
    consultedAt: string;
  };
  calculationMemory: string[];
  assumptions: string[];
  warnings: string[];
};
