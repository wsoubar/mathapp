export type InvestmentMonth = { month: number; contributions: string; grossBalance: string; grossEarnings: string };
export type InvestmentOutput = { investedCapital: string; grossEarnings: string; grossBalance: string; monthlyRatePercent: string; schedule: InvestmentMonth[]; calculationMemory: string[]; assumptions: string[]; warnings: string[] };
