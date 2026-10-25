import Decimal from 'decimal.js';
import { vacationEstimateSchema, type VacationEstimateInput } from './schema';
import type { VacationEstimate } from './types';

const roundMoney = (amount: Decimal) => amount.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const money = (amount: Decimal) => roundMoney(amount).toFixed(2);

/** Generic gross arithmetic over values supplied by the user, not a legal entitlement calculator. */
export function calculateVacationEstimate(rawInput: unknown): VacationEstimate {
  const input: VacationEstimateInput = vacationEstimateSchema.parse(rawInput);
  const daily = new Decimal(input.dailyRemuneration);
  const vacationBase = daily.mul(input.vacationDays);
  const additionalAmount = vacationBase.mul(input.additionalPercent).div(100);
  const abonoAmount = daily.mul(input.abonoDays);
  const total = vacationBase.plus(additionalAmount).plus(abonoAmount);

  return {
    vacationBase: money(vacationBase),
    additionalAmount: money(additionalAmount),
    abonoAmount: money(abonoAmount),
    totalGrossEstimate: money(total),
    calculationMemory: [
      `Base bruta informada: remuneração diária ${input.dailyRemuneration} × ${input.vacationDays} dia(s) = ${money(vacationBase)}.`,
      `Adicional informado: ${money(vacationBase)} × ${input.additionalPercent}% = ${money(additionalAmount)}.`,
      `Abono parametrizado: remuneração diária ${input.dailyRemuneration} × ${input.abonoDays} dia(s) = ${money(abonoAmount)}.`,
      `Total bruto aritmético: ${money(vacationBase)} + ${money(additionalAmount)} + ${money(abonoAmount)} = ${money(total)}. Valores arredondados a centavos por parcela usando half-up.`,
    ],
    assumptions: [
      'A remuneração diária, os dias de férias, os dias de abono e o adicional são valores fornecidos pela pessoa usuária.',
      'Nenhum divisor mensal, direito adquirido, período aquisitivo, limite legal ou incidência é calculado.',
      'O adicional parametrizado incide apenas sobre a base de férias; o abono é calculado separadamente pela remuneração diária informada.',
      'A estimativa é bruta e não inclui descontos, médias remuneratórias ou outras verbas.',
    ],
    warnings: [
      'Parâmetros e fórmulas legais brasileiras não foram verificados em fonte oficial neste ambiente. Este resultado é apenas aritmética parametrizada e não determina férias ou abono devidos.',
      'Confirme os dias, adicionais, bases, incidências e regras aplicáveis com fonte oficial e profissional habilitado antes de usar para decisões trabalhistas.',
    ],
    ruleReference: { status: 'not-verified', jurisdiction: 'BR', checkedOn: '2026-10-25' },
  };
}

/** Rule-bound estimate for a complete acquired period and fixed monthly remuneration. */
export { calculateLegalVacation } from './calculate-legal';
