import Decimal from 'decimal.js';
import type { InvestmentInput } from './schema';
import type { InvestmentMonth, InvestmentOutput } from './types';
const cents = (v: Decimal) => v.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const fmt = (v: Decimal) => cents(v).toFixed(2);
export function calculateInvestmentReturn(input: InvestmentInput): InvestmentOutput {
  const initial = new Decimal(input.initialPrincipal), contribution = new Decimal(input.monthlyContribution);
  const annualRate = new Decimal(input.annualRatePercent).div(100);
  const monthlyRate = new Decimal(1).plus(annualRate).pow(new Decimal(1).div(12)).minus(1);
  let balance = initial, capital = initial;
  const schedule: InvestmentMonth[] = [];
  for (let month = 1; month <= input.months; month += 1) {
    // Aporte mensal ocorre ao fim do mês; o capital já investido rende durante o mês.
    balance = balance.mul(new Decimal(1).plus(monthlyRate)).plus(contribution);
    capital = capital.plus(contribution);
    schedule.push({ month, contributions: fmt(contribution), grossBalance: fmt(balance), grossEarnings: fmt(balance.minus(capital)) });
  }
  const earnings = balance.minus(capital);
  return {
    investedCapital: fmt(capital), grossEarnings: fmt(earnings), grossBalance: fmt(balance), monthlyRatePercent: monthlyRate.mul(100).toSignificantDigits(12).toString(), schedule,
    calculationMemory: [
      `Taxa mensal efetiva equivalente = (1 + ${input.annualRatePercent}%)^(1/12) − 1 = ${monthlyRate.mul(100).toSignificantDigits(12).toString()}%.`,
      `Saldo do mês = saldo anterior × (1 + taxa mensal) + aporte de fim do mês; aporte inicial rende desde o primeiro mês.`,
      `Capital aportado = aporte inicial + aportes mensais; rendimento bruto = saldo projetado − capital aportado.`,
      'Valores monetários são exibidos em centavos com arredondamento half-up; precisão intermediária preservada.',
    ],
    assumptions: ['Taxa anual informada é efetiva; taxa mensal equivalente considera capitalização composta.', 'Aportes recorrentes fixos ocorrem no fim de cada mês; não há aportes no início do período.'],
    warnings: ['Projeção bruta: não desconta imposto de renda, taxas, inflação, custos ou eventuais oscilações de retorno.', 'Rentabilidade passada ou projetada não garante retorno futuro; não é recomendação de investimento.'],
  };
}
