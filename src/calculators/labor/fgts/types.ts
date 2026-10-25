export type FgtsEstimate = {
  competence: string;
  remunerationBase: string;
  contributionRatePercent: string;
  estimatedContribution: string;
  source: { name: string; url: string; checkedAt: string; validFrom: string; validTo?: string };
  formula: string;
  calculationMemory: string[];
  assumptions: string[];
  warnings: string[];
};
