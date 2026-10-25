import type { SalaryNetInput } from './schema';

export type SalaryNetOutput = {
  grossSalary: string;
  inssContribution: string;
  irrfTaxableBase: string;
  incomeTax: string;
  otherDeductions: string;
  netSalary: string;
  calculationMemory: string[];
  assumptions: string[];
  warnings: string[];
  ruleMetadata: SalaryNetInput['ruleMetadata'];
};
