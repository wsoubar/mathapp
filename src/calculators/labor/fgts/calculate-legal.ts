import Decimal from 'decimal.js';
import { brazilLaborRules2026 } from '@/rules/br/labor/2026';
import { legalFgtsSchema } from './legal-schema';

const money = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toFixed(2);

export function calculateLegalFgts(rawInput: unknown) {
  const input = legalFgtsSchema.parse(rawInput);
  const monthlyBase = new Decimal(input.remunerationBase);
  const thirteenthBase = new Decimal(input.thirteenthBase);
  const base = monthlyBase.plus(thirteenthBase);
  const rates = brazilLaborRules2026.fgts.ratesPercent;
  const contributionRate = input.category === 'apprentice' ? rates.apprentice : rates.general;
  const monthlyDeposit = base.mul(contributionRate).div(100);
  const domesticReserve = input.category === 'domestic' ? base.mul(rates.domesticCompensationReserve).div(100) : new Decimal(0);
  const balance = new Decimal(input.updatedDepositBalance);
  const fgts = brazilLaborRules2026.fgts;
  const fineRate = input.category === 'domestic' || input.termination === 'none'
    ? null
    : input.termination === 'mutual-agreement'
      ? fgts.mutualAgreementFinePercent
      : fgts.noCauseTerminationFinePercent;
  const fine = fineRate && balance.greaterThan(0) ? balance.mul(fineRate).div(100) : null;

  return {
    ruleVersion: fgts.version,
    competence: input.competence,
    category: input.category,
    remunerationBase: money(base),
    contributionRatePercent: contributionRate,
    monthlyDepositEstimate: money(monthlyDeposit),
    domesticCompensationReserveEstimate: money(domesticReserve),
    updatedDepositBalanceForFine: fine !== null ? money(balance) : null,
    terminationFineEstimate: fine ? money(fine) : null,
    calculationMemory: [
      `Competência ${input.competence}; base mensal de R$ ${money(monthlyBase)} + base do 13º de R$ ${money(thirteenthBase)} = R$ ${money(base)}.`,
      `Depósito mensal estimado = base × ${contributionRate}% = R$ ${money(monthlyDeposit)}.`,
      ...(input.category === 'domestic' ? [`Reserva compensatória mensal do emprego doméstico = base × ${rates.domesticCompensationReserve}% = R$ ${money(domesticReserve)}.`] : []),
      ...(fine ? [`Multa estimada = base rescisória informada × ${fineRate}% = R$ ${money(balance)} × ${fineRate}% = R$ ${money(fine)}.`] : []),
      'Rubricas arredondadas a centavos pelo método half-up.',
    ],
    assumptions: [
      'A base de remuneração é informada pelo usuário; o aplicativo não determina quais rubricas integram a base em cada situação.',
      'A multa considera somente saldo de depósitos da vigência já atualizado e acrescido dos juros, conforme base para fins rescisórios fornecida; não estima esse saldo a partir de salários.',
      'O usuário informa se houve dispensa sem justa causa ou extinção por acordo entre empregado e empregador. O cálculo não verifica elegibilidade ou outras verbas rescisórias.',
    ],
    warnings: [
      ...(fineRate && fine === null ? ['Informe a base para fins rescisórios do vínculo para estimar a multa.'] : []),
      ...(input.category === 'domestic' ? ['No emprego doméstico, o recolhimento de 3,2% é reserva compensatória mensal; esta ferramenta não calcula saldo nem liberação dessa reserva.'] : []),
      'Estimativa de recolhimento mensal, não extrato oficial da conta vinculada; podem existir categorias e bases especiais fora do escopo.',
    ],
    ruleReference: {
      jurisdiction: 'BR',
      validFrom: brazilLaborRules2026.fgts.validFrom,
      consultedAt: fgts.consultedAt,
      source: brazilLaborRules2026.fgts.source,
      urls: brazilLaborRules2026.fgts.urls,
    },
  };
}
