import Decimal from 'decimal.js';
import type { FinancingInput } from './schema';
import type { FinancingInstallment, FinancingOutput } from './types';
const cents = (v: Decimal) => v.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const fmt = (v: Decimal) => cents(v).toFixed(2);
export function calculateFinancing(input: FinancingInput): FinancingOutput {
  const price = new Decimal(input.assetPrice), down = new Decimal(input.downPayment), principal = price.minus(down);
  const rate = new Decimal(input.monthlyRatePercent).div(100), count = input.months;
  const regularPrincipal = principal.div(count);
  const pricePayment = rate.isZero() ? principal.div(count) : principal.mul(rate).div(new Decimal(1).minus(new Decimal(1).plus(rate).pow(-count)));
  let balance = principal, totalPaid = new Decimal(0), totalInterest = new Decimal(0);
  const installments: FinancingInstallment[] = [];
  for (let index = 1; index <= count; index += 1) {
    const interest = balance.mul(rate);
    const principalPart = input.system === 'SAC' ? (index === count ? balance : regularPrincipal) : (index === count ? balance : pricePayment.minus(interest));
    balance = balance.minus(principalPart);
    const roundedPrincipal = cents(principalPart), roundedInterest = cents(interest), roundedPayment = roundedPrincipal.plus(roundedInterest);
    totalPaid = totalPaid.plus(roundedPayment); totalInterest = totalInterest.plus(roundedInterest);
    installments.push({ number: index, principal: roundedPrincipal.toFixed(2), interest: roundedInterest.toFixed(2), payment: roundedPayment.toFixed(2), remainingBalance: fmt(balance) });
  }
  return {
    financedPrincipal: fmt(principal), totalPaid: fmt(totalPaid), totalInterest: fmt(totalInterest), installments,
    calculationMemory: [
      `Principal = valor do bem − entrada = ${fmt(price)} − ${fmt(down)} = ${fmt(principal)}.`,
      input.system === 'SAC' ? `SAC: amortização constante = principal ÷ prazo; juros de cada mês = saldo anterior × ${input.monthlyRatePercent}%.` : `Price: parcela-base = P × i ÷ [1 − (1 + i)^−n], com i = ${input.monthlyRatePercent}% ao mês e n = ${count}.`,
      `Cada rubrica (amortização e juros) arredondada a centavos por parcela usando half-up; total soma as parcelas exibidas.`,
    ],
    assumptions: ['Taxa informada como mensal efetiva, fixa durante todo o prazo; parcelas mensais postecipadas.', 'Entrada deduzida do preço do bem para obter o principal financiado.'],
    warnings: ['Estimativa não inclui CET, seguros, tarifas, tributos, correção monetária ou custos acessórios.', 'A instituição financeira pode aplicar regras de arredondamento e cobrança diferentes.'],
  };
}
