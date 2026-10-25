import Decimal from 'decimal.js';
import { severanceSchema } from './schema';
import type { SeveranceOutput } from './types';

const money = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toFixed(2);

/** Totals only caller-supplied line items; it does not determine legal severance entitlements. */
export function calculateSeverance(rawInput: unknown): SeveranceOutput {
  const input = severanceSchema.parse(rawInput);
  const credits = input.items.filter((item) => item.kind === 'credit');
  const deductions = input.items.filter((item) => item.kind === 'deduction');
  const creditsTotal = credits.reduce((total, item) => total.plus(item.amount), new Decimal(0));
  const deductionsTotal = deductions.reduce((total, item) => total.plus(item.amount), new Decimal(0));
  const estimatedNet = creditsTotal.minus(deductionsTotal);

  return {
    terminationDate: input.terminationDate,
    terminationModality: input.terminationModality,
    creditsTotal: money(creditsTotal),
    deductionsTotal: money(deductionsTotal),
    estimatedNet: money(estimatedNet),
    items: input.items.map((item) => ({
      id: item.id,
      label: item.label,
      kind: item.kind,
      amount: money(new Decimal(item.amount)),
      source: {
        name: item.sourceName,
        url: item.sourceUrl,
        checkedAt: item.checkedAt,
        validFrom: item.validFrom,
        ...(item.validTo ? { validTo: item.validTo } : {}),
      },
    })),
    calculationMemory: [
      `Créditos informados = ${credits.map((item) => item.label).join(' + ') || '0'} = R$ ${money(creditsTotal)}.`,
      `Descontos informados = ${deductions.map((item) => item.label).join(' + ') || '0'} = R$ ${money(deductionsTotal)}.`,
      `Total líquido aritmético = créditos − descontos = R$ ${money(creditsTotal)} − R$ ${money(deductionsTotal)} = R$ ${money(estimatedNet)}.`,
      'Valores intermediários preservados em decimal; totais exibidos arredondados a centavos (half-up).',
    ],
    assumptions: [
      'Somente as rubricas e valores fornecidos na entrada participam da soma.',
      'O tipo de desligamento é descritivo; o módulo não infere parcelas legalmente devidas nem elegibilidade.',
      'A proveniência e a vigência declaradas por rubrica são reproduzidas, mas não verificadas pelo aplicativo.',
    ],
    unsupportedCases: input.unsupportedCases,
    warnings: [
      'Estimativa aritmética parametrizada, sem regras legais, avos, aviso-prévio, férias, 13º, FGTS, multa ou incidências automáticas.',
      'Não usar como cálculo rescisório oficial. Confirme as rubricas, fontes, vigências e modalidade com profissional qualificado.',
    ],
  };
}
