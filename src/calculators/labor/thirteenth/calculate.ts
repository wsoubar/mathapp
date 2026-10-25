import Decimal from 'decimal.js';
import { thirteenthSchema } from './schema';
import type { ThirteenthOutput } from './types';

const rounded = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toFixed(2);

/** Generic pro-rata arithmetic. This deliberately does not determine statutory eligibility or tax deductions. */
export function calculateThirteenth(rawInput: unknown): ThirteenthOutput {
  const input = thirteenthSchema.parse(rawInput);
  const remuneration = new Decimal(input.referenceRemuneration);
  const gross = remuneration.mul(input.creditedParts).div(input.totalParts);
  const advance = new Decimal(input.advancePaid);
  const balance = gross.minus(advance);
  return {
    grossEstimate: rounded(gross),
    advancePaid: rounded(advance),
    estimatedBalance: rounded(balance),
    calculationMemory: [
      `Estimativa bruta = remuneração de referência × partes creditadas ÷ total de partes = ${input.referenceRemuneration} × ${input.creditedParts} ÷ ${input.totalParts} = ${rounded(gross)}.`,
      `Saldo aritmético = estimativa bruta − adiantamento informado = ${rounded(gross)} − ${rounded(advance)} = ${rounded(balance)}.`,
      'Rubricas arredondadas a centavos com half-up; operações intermediárias preservam precisão decimal.',
    ],
    assumptions: [
      'As partes creditadas, o total de partes, a remuneração de referência e o adiantamento foram informados pela pessoa usuária.',
      'O cálculo não determina avos legais, remuneração variável, descontos, incidências ou datas de pagamento.',
    ],
    warnings: [
      'A regra legal de elegibilidade e proporcionalidade não foi validada neste ambiente; informe somente parâmetros confirmados por fonte oficial e revisão contábil.',
      'O saldo é uma diferença bruta aritmética e não representa valor líquido a receber.',
    ],
    legalRuleStatus: 'pending-official-source-review',
  };
}

/** Rule-bound estimate for fixed monthly pay and an active contract through year-end. */
export { calculateLegalThirteenth } from './calculate-legal';
