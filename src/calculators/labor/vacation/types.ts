export type VacationEstimate = {
  vacationBase: string;
  additionalAmount: string;
  abonoAmount: string;
  totalGrossEstimate: string;
  calculationMemory: string[];
  assumptions: string[];
  warnings: string[];
  ruleReference: { status: 'not-verified'; jurisdiction: 'BR'; checkedOn: string };
};
