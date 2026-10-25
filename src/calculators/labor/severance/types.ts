export type SeveranceOutput = {
  terminationDate: string;
  terminationModality: string;
  creditsTotal: string;
  deductionsTotal: string;
  estimatedNet: string;
  items: Array<{
    id: string;
    label: string;
    kind: 'credit' | 'deduction';
    amount: string;
    source: { name: string; url: string; checkedAt: string; validFrom: string; validTo?: string };
  }>;
  calculationMemory: string[];
  assumptions: string[];
  unsupportedCases: string[];
  warnings: string[];
};
