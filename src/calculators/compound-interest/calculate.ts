import Decimal from 'decimal.js';
import type { CompoundInterestInput } from './schema';
import type { CompoundInterestOutput } from './types';

const cents = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toFixed(2);
function toMonthlyRate(rate: Decimal, ratePeriod: 'monthly' | 'annual', rateType: 'effective' | 'nominal') {
  if (ratePeriod === 'monthly') return rate;
  return rateType === 'effective' ? new Decimal(1).plus(rate).pow(new Decimal(1).div(12)).minus(1) : rate.div(12);
}
export function calculateCompoundInterest(input: CompoundInterestInput): CompoundInterestOutput {
  const principal = new Decimal(input.principal);
  const percentage = new Decimal(input.ratePercent).div(100);
  const monthlyRate = toMonthlyRate(percentage, input.ratePeriod, input.rateType);
  const periodicRate = input.periodUnit === 'monthly' ? monthlyRate : new Decimal(1).plus(monthlyRate).pow(12).minus(1);
  const periods = input.periodUnit === 'monthly' ? input.periods : input.periods;
  const amount = principal.mul(new Decimal(1).plus(periodicRate).pow(periods));
  return {
    finalAmount: cents(amount),
    interestEarned: cents(amount.minus(principal)),
    periodicRate: periodicRate.mul(100).toSignificantDigits(12).toString(),
    calculationMemory: [
      `Taxa periódica efetiva: ${periodicRate.mul(100).toSignificantDigits(12).toString()}% por período.`,
      `M = C × (1 + i)^n = ${input.principal} × (1 + ${periodicRate.toSignificantDigits(12).toString()})^${periods}.`,
      `Montante sem arredondamento intermediário: ${amount.toSignificantDigits(16).toString()}; exibição arredondada a centavos (half-up).`,
    ],
    assumptions: [`Capitalização composta com períodos ${input.periodUnit === 'monthly' ? 'mensais' : 'anuais'}.`, 'Aporte único no início; sem depósitos ou retiradas adicionais.', 'Taxa nominal anual, quando informada, foi tratada como conversível mensalmente (taxa nominal anual ÷ 12).'],
    warnings: ['Projeção matemática, sem considerar inflação, impostos, tarifas ou variação futura das taxas.'],
  };
}
