import Decimal from 'decimal.js';
import { unemploymentEstimateSchema } from './schema';
import type { UnemploymentEstimateOutput } from './types';

const cents = (amount: Decimal) => amount.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const format = (amount: Decimal) => cents(amount).toFixed(2);

/** Generic arithmetic driven entirely by supplied brackets and limits; it does not decide statutory eligibility. */
export function calculateUnemploymentEstimate(rawInput: unknown): UnemploymentEstimateOutput {
  const input = unemploymentEstimateSchema.parse(rawInput);
  const averageSalary = new Decimal(input.averageSalary);
  let lower = new Decimal(0);
  let selected = input.bands[input.bands.length - 1];
  for (const candidate of input.bands) {
    if (candidate.upperSalary === null || averageSalary.lessThanOrEqualTo(candidate.upperSalary)) {
      selected = candidate;
      break;
    }
    lower = new Decimal(candidate.upperSalary);
  }
  const rawInstallment = averageSalary.times(selected.ratePercent).div(100).minus(selected.deduction);
  const bounded = Decimal.max(new Decimal(input.minimumInstallment), Decimal.min(rawInstallment, new Decimal(input.maximumInstallment)));
  const installment = cents(bounded);
  const total = installment.times(input.installmentCount);
  return {
    averageSalary: format(averageSalary),
    bracketRatePercent: selected.ratePercent,
    bracketDeduction: format(new Decimal(selected.deduction)),
    estimatedInstallment: installment.toFixed(2),
    installmentCount: input.installmentCount,
    estimatedTotal: format(total),
    ruleMetadata: input.ruleMetadata,
    calculationMemory: [
      `Média salarial informada: R$ ${format(averageSalary)}.`,
      `Faixa selecionada: acima de R$ ${format(lower)} até ${selected.upperSalary === null ? 'sem limite informado' : `R$ ${format(new Decimal(selected.upperSalary))}`}.`,
      `Parcela bruta = média × ${selected.ratePercent}% − R$ ${format(new Decimal(selected.deduction))} = R$ ${format(rawInstallment)}.`,
      `Parcela limitada aos pisos/tetos fornecidos = R$ ${installment.toFixed(2)}; total aritmético = parcela × ${input.installmentCount} = R$ ${format(total)}.`,
      `Parâmetros ${input.ruleMetadata.version}, vigência ${input.ruleMetadata.validFrom} a ${input.ruleMetadata.validUntil ?? 'aberta'}, fonte declarada: ${input.ruleMetadata.sourceName} (${input.ruleMetadata.sourceUrl}), consulta declarada em ${input.ruleMetadata.consultedAt}.`,
    ],
    assumptions: [
      'Faixas, percentuais, deduções, piso, teto e quantidade de parcelas são fornecidos explicitamente; o módulo não contém tabela legal brasileira.',
      'O resultado aplica a expressão percentual menos dedução à média salarial e limita a parcela aos valores mínimo e máximo informados.',
      'A quantidade de parcelas é tratada como um parâmetro informado pelo usuário; o total é parcela multiplicada por essa quantidade.',
      'Arredondamento monetário half-up a centavos aplicado à parcela antes de calcular o total.',
    ],
    warnings: [
      input.eligibilityConfirmedByUser ? 'A elegibilidade foi declarada pela pessoa usuária e não é verificada por este cálculo.' : 'A elegibilidade não foi confirmada; este resultado não deve ser interpretado como concessão ou direito ao benefício.',
      'As regras, faixas, pisos, tetos e parcelas não foram verificadas pelo aplicativo; valide fonte oficial, vigência e adequação ao caso antes de usar.',
      'O resultado é uma simulação aritmética. O órgão competente decide elegibilidade, quantidade de parcelas e valor aplicável.',
    ],
  };
}
