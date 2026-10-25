import Decimal from 'decimal.js';
import { brazilLaborRules2026 } from '@/rules/br/labor/2026';
import { legalThirteenthSchema } from './legal-schema';

const money = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toFixed(2);

/** Fixed monthly remuneration, active through year-end, without suspension or attendance exceptions. */
export function calculateLegalThirteenth(rawInput: unknown) {
  const input = legalThirteenthSchema.parse(rawInput);
  const admission = new Date(`${input.admissionDate}T00:00:00.000Z`);
  let creditedMonths = 0;
  for (let month = 0; month < 12; month += 1) {
    const monthStart = Date.UTC(input.referenceYear, month, 1);
    const monthEnd = Date.UTC(input.referenceYear, month + 1, 0);
    const start = Math.max(monthStart, admission.getTime());
    if (start <= monthEnd) {
      const serviceDays = Math.floor((monthEnd - start) / 86_400_000) + 1;
      if (serviceDays >= brazilLaborRules2026.thirteenth.fractionDaysToCountMonth) creditedMonths += 1;
    }
  }

  const remuneration = new Decimal(input.decemberRemuneration);
  const gross = remuneration.mul(creditedMonths).div(12);
  const advance = new Decimal(input.advancePaid);
  const balance = gross.minus(advance);
  return {
    ruleVersion: brazilLaborRules2026.version,
    referenceYear: input.referenceYear,
    creditedMonths,
    grossEstimate: money(gross),
    advancePaid: money(advance),
    estimatedBalance: money(balance),
    calculationMemory: [
      `Admissão em ${input.admissionDate}; foram contados ${creditedMonths} mês(es) com ao menos 15 dias de serviço no ano de ${input.referenceYear}.`,
      `13º bruto estimado = remuneração mensal de referência × avos ÷ 12 = R$ ${money(remuneration)} × ${creditedMonths} ÷ 12 = R$ ${money(gross)}.`,
      `Saldo bruto aritmético = 13º estimado − adiantamento informado = R$ ${money(gross)} − R$ ${money(advance)} = R$ ${money(balance)}.`,
      'Cada rubrica monetária é arredondada a centavos pelo método half-up.',
    ],
    assumptions: [
      'Cenário limitado a empregado com remuneração mensal fixa e contrato ativo até o fim do ano de referência.',
      'A remuneração informada representa a remuneração devida em dezembro; médias de parcelas variáveis não são apuradas.',
      'Presume serviço contínuo, sem afastamentos ou outras situações que alterem o cômputo dos avos.',
      'O saldo não inclui descontos de INSS/IRRF nem decide compensação de adiantamento em caso de desligamento.',
    ],
    warnings: [
      'Não use para contrato encerrado antes de dezembro, justa causa, remuneração variável, afastamentos ou casos especiais; o resultado é estimativa bruta.',
      ...(balance.isNegative() ? ['O adiantamento informado excede o bruto estimado; o saldo negativo não determina eventual restituição ou compensação legal.'] : []),
    ],
    ruleReference: {
      jurisdiction: 'BR',
      validFrom: brazilLaborRules2026.thirteenth.validFrom,
      consultedAt: brazilLaborRules2026.consultedAt,
      source: brazilLaborRules2026.thirteenth.source,
      urls: brazilLaborRules2026.thirteenth.urls,
    },
  };
}
