export type UnemploymentEstimateOutput = {
  averageSalary: string;
  rawInstallment: string;
  estimatedInstallment: string;
  installmentCount: number;
  estimatedTotal: string;
  preliminaryCriteriaMet: boolean;
  ruleMetadata: { version: string; validFrom: string; validUntil: string; consultedAt: string; sourceName: string; sourceUrl: string };
  calculationMemory: string[];
  assumptions: string[];
  warnings: string[];
};
