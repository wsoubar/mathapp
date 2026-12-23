import Decimal from 'decimal.js';
import { brazilLaborRules2026 } from '@/rules/br/labor/2026';
import { legalThirteenthSchema } from './legal-schema';

const money = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toFixed(2);

/** Gross estimate for continuous employment through the end of the reference year. */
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
  const fixedGross = remuneration.mul(creditedMonths).div(12);
  const variableThroughNovember = new Decimal(input.variableThroughNovember);
  const variableDecember = new Decimal(input.variableDecember);
  const provisionalVariable = variableThroughNovember.div(11);
  const finalVariable = variableThroughNovember.plus(variableDecember).div(12);
  const hasVariablePay = variableThroughNovember.plus(variableDecember).greaterThan(0);
  const provisionalGross = new Decimal(money(fixedGross.plus(provisionalVariable)));
  const gross = new Decimal(money(fixedGross.plus(finalVariable)));
  const adjustment = gross.minus(provisionalGross);
  const advance = new Decimal(input.advancePaid);
  const balance = gross.minus(advance);
  return {
    ruleVersion: brazilLaborRules2026.thirteenth.version,
    referenceYear: input.referenceYear,
    creditedMonths,
    grossEstimate: money(gross),
    advancePaid: money(advance),
    provisionalGrossEstimate: hasVariablePay ? money(provisionalGross) : null,
    januaryAdjustmentEstimate: hasVariablePay ? money(adjustment) : null,
    estimatedBalance: money(balance),
    calculationMemory: [
      `Admissão em ${input.admissionDate}; foram contados ${creditedMonths} mês(es) com ao menos 15 dias de serviço no ano de ${input.referenceYear}.`,
      `Parcela fixa = salário fixo de dezembro × avos ÷ 12 = R$ ${money(remuneration)} × ${creditedMonths} ÷ 12 = R$ ${money(fixedGross)}.`,
      ...(hasVariablePay ? [
        `Parcela variável provisória = R$ ${money(variableThroughNovember)} ÷ 11 = R$ ${money(provisionalVariable)}. Bruto provisório: R$ ${money(provisionalGross)}.`,
        `Parcela variável final = (R$ ${money(variableThroughNovember)} + R$ ${money(variableDecember)}) ÷ 12 = R$ ${money(finalVariable)}. Bruto final: R$ ${money(gross)}.`,
        `Diferença bruta entre as estimativas final e provisória para revisão até 10 de janeiro: R$ ${money(adjustment)}.`,
      ] : []),
      `Saldo bruto aritmético = 13º estimado − adiantamento informado = R$ ${money(gross)} − R$ ${money(advance)} = R$ ${money(balance)}.`,
      'Os totais bruto provisório e bruto final são arredondados a centavos pelo método half-up antes de calcular a diferença.',
    ],
    assumptions: [
      'Cenário limitado a empregado com contrato ativo até o fim do ano de referência.',
      'Informe separadamente o salário fixo devido em dezembro e os totais das parcelas variáveis que integram o 13º. A ferramenta não classifica rubricas.',
      'Presume serviço contínuo, sem afastamentos ou outras situações que alterem o cômputo dos avos.',
      'O saldo não inclui descontos de INSS/IRRF nem decide compensação de adiantamento em caso de desligamento.',
    ],
    warnings: [
      'Não use para contrato encerrado antes de dezembro, justa causa, afastamentos ou casos especiais; o resultado é estimativa bruta.',
      ...(balance.isNegative() ? ['O adiantamento informado excede o bruto estimado; o saldo negativo não determina eventual restituição ou compensação legal.'] : []),
    ],
    ruleReference: {
      jurisdiction: 'BR',
      validFrom: brazilLaborRules2026.thirteenth.validFrom,
      consultedAt: brazilLaborRules2026.thirteenth.consultedAt,
      source: brazilLaborRules2026.thirteenth.source,
      urls: brazilLaborRules2026.thirteenth.urls,
    },
  };
}
