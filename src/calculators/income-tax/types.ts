import type { AnnualIncomeTaxInput } from './schema';

export type AnnualIncomeTaxOutput = {
  calendarYear: string;
  filingYear: string;
  grossAnnualIncome: string;
  deductionsTotal: string;
  taxableBase: string;
  estimatedTax: string;
  estimatedIncomeAfterTax: string;
  calculationMemory: string[];
  assumptions: string[];
  warnings: string[];
  ruleMetadata: AnnualIncomeTaxInput['ruleMetadata'];
};
