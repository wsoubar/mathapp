export type OvertimeResult = {
  hourlyBase: string;
  premiumPerHour: string;
  overtimeTotal: string;
  currency: 'BRL';
  calculationMemory: string[];
  assumptions: string[];
  warnings: string[];
  sources: Array<{ citation: string; url: string; verification: 'verified' }>;
};
