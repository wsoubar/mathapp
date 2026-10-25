import Decimal from 'decimal.js';
import { brazilLaborRules2026 } from '@/rules/br/labor/2026';
import { legalFgtsSchema } from './legal-schema';

const money = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toFixed(2);

export function calculateLegalFgts(rawInput: unknown) {
  const input = legalFgtsSchema.parse(rawInput);
  const base = new Decimal(input.remunerationBase);
  const rates = brazilLaborRules2026.fgts.ratesPercent;
  const contributionRate = input.category === 'apprentice' ? rates.apprentice : rates.general;
  const monthlyDeposit = base.mul(contributionRate).div(100);
  const domesticReserve = input.category === 'domestic' ? base.mul(rates.domesticCompensationReserve).div(100) : new Decimal(0);
  const shouldCalculateFine = input.termination === 'without-cause' && input.category !== 'domestic' && new Decimal(input.updatedDepositBalance).greaterThan(0);
  const fine = shouldCalculateFine
    ? new Decimal(input.updatedDepositBalance).mul(brazilLaborRules2026.fgts.noCauseTerminationFinePercent).div(100)
    : null;

  return {
    ruleVersion: brazilLaborRules2026.version,
    competence: input.competence,
    category: input.category,
    remunerationBase: money(base),
    contributionRatePercent: contributionRate,
    monthlyDepositEstimate: money(monthlyDeposit),
    domesticCompensationReserveEstimate: money(domesticReserve),
    updatedDepositBalanceForFine: shouldCalculateFine ? money(new Decimal(input.updatedDepositBalance)) : null,
    terminationFineEstimate: fine ? money(fine) : null,
    calculationMemory: [
      `Competência ${input.competence}; base informada: R$ ${money(base)}.`,
      `Depósito mensal estimado = base × ${contributionRate}% = R$ ${money(monthlyDeposit)}.`,
      ...(input.category === 'domestic' ? [`Reserva compensatória mensal do emprego doméstico = base × ${rates.domesticCompensationReserve}% = R$ ${money(domesticReserve)}.`] : []),
      ...(fine ? [`Multa estimada na dispensa sem justa causa = saldo de depósitos já atualizado informado × 40% = R$ ${money(new Decimal(input.updatedDepositBalance))} × 40% = R$ ${money(fine)}.`] : []),
      'Rubricas arredondadas a centavos pelo método half-up.',
    ],
    assumptions: [
      'A base de remuneração é informada pelo usuário; o aplicativo não determina quais rubricas integram a base em cada situação.',
      'A multa considera somente saldo de depósitos da vigência já atualizado e acrescido dos juros, conforme extrato/valor fornecido; não estima esse saldo a partir de salários.',
      'A modalidade sem justa causa deve ser confirmada pelo usuário. O cálculo não verifica elegibilidade ou outras verbas rescisórias.',
    ],
    warnings: [
      ...(input.termination === 'without-cause' && input.category !== 'domestic' && !shouldCalculateFine ? ['Informe o saldo total de depósitos corrigido e acrescido dos juros para estimar a multa rescisória de 40%.'] : []),
      ...(input.category === 'domestic' ? ['No emprego doméstico, o recolhimento de 3,2% é reserva compensatória mensal; esta ferramenta não calcula saldo nem liberação dessa reserva.'] : []),
      'Estimativa de recolhimento mensal, não extrato oficial da conta vinculada; podem existir categorias e bases especiais fora do escopo.',
    ],
    ruleReference: {
      jurisdiction: 'BR',
      validFrom: brazilLaborRules2026.fgts.validFrom,
      consultedAt: brazilLaborRules2026.consultedAt,
      source: brazilLaborRules2026.fgts.source,
      urls: brazilLaborRules2026.fgts.urls,
    },
  };
}
