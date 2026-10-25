export type FinancingInstallment = { number: number; principal: string; interest: string; payment: string; remainingBalance: string };
export type FinancingOutput = { financedPrincipal: string; totalPaid: string; totalInterest: string; installments: FinancingInstallment[]; calculationMemory: string[]; assumptions: string[]; warnings: string[] };
