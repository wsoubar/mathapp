import Decimal from 'decimal.js';
import { fgtsSchema, type FgtsInput } from './schema';
import type { FgtsEstimate } from './types';

const currency = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toFixed(2);

/**
 * Estimates one monthly contribution using a rate and legal-source provenance supplied by the caller.
 * This module deliberately contains no hard-coded statutory rate or termination fine.
 */
export function calculateFgtsEstimate(rawInput: unknown): FgtsEstimate {
  const input: FgtsInput = fgtsSchema.parse(rawInput);
  const base = new Decimal(input.remunerationBase);
  const rate = new Decimal(input.contributionRatePercent);
  const unrounded = base.mul(rate).div(100);
  const amount = currency(unrounded);
  const source = {
    name: input.sourceName,
    url: input.sourceUrl,
    checkedAt: input.sourceCheckedAt,
    validFrom: input.ruleValidFrom,
    ...(input.ruleValidTo ? { validTo: input.ruleValidTo } : {}),
  };

  return {
    competence: input.competence,
    remunerationBase: currency(base),
    contributionRatePercent: rate.toString(),
    estimatedContribution: amount,
    source,
    formula: 'base de remuneração × taxa informada ÷ 100',
    calculationMemory: [
      `Competência ${input.competence}; base informada: R$ ${currency(base)}.`,
      `Taxa declarada: ${rate.toString()}%; contribuição sem arredondamento: R$ ${unrounded.toSignificantDigits(16).toString()}.`,
      `Contribuição estimada arredondada a centavos (half-up): R$ ${amount}.`,
      `Parâmetro atribuído a ${source.name}; vigência declarada de ${source.validFrom}${source.validTo ? ` a ${source.validTo}` : ' em aberto'}, consulta informada em ${source.checkedAt}.`,
    ],
    assumptions: [
      'O usuário fornece a base e a taxa aplicável à categoria de vínculo e à competência.',
      'A estimativa representa apenas uma competência mensal, sem projeção de saldo, atualização monetária, saques ou remunerações variáveis.',
      'O arredondamento do resultado é half-up para duas casas decimais.',
    ],
    warnings: [
      'A alíquota e a fonte informadas não foram verificadas pelo MathApp. Confirme a regra vigente para o vínculo e a competência antes de usar o resultado.',
      'Esta estimativa não calcula multa rescisória, saldo oficial de conta vinculada, encargos por atraso nem outras parcelas.',
    ],
  };
}

/** Rule-bound monthly estimate and optional termination fine from an updated account balance. */
export { calculateLegalFgts } from './calculate-legal';
