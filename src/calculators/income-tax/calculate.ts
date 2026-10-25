import Decimal from 'decimal.js';
import { annualIncomeTaxSchema } from './schema';
import type { AnnualIncomeTaxOutput } from './types';

const roundMoney = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const money = (value: Decimal) => roundMoney(value).toFixed(2);

/**
 * Applies a caller-supplied annual rate-minus-deduction table to an aggregate
 * taxable base. It does not establish which items are legally taxable/deductible.
 */
export function calculateAnnualIncomeTax(rawInput: unknown): AnnualIncomeTaxOutput {
  const input = annualIncomeTaxSchema.parse(rawInput);
  const gross = new Decimal(input.grossAnnualIncome);
  const deductionsTotal = input.deductions.reduce((total, item) => total.plus(item.amount), new Decimal(0));
  const taxableBase = Decimal.max(gross.minus(deductionsTotal), 0);
  const bracket = input.brackets.find((candidate) =>
    candidate.upperLimit === null || taxableBase.lessThan(new Decimal(candidate.upperLimit)),
  );
  if (!bracket) throw new Error('A tabela informada não cobre a base tributável.');
  const unroundedTax = Decimal.max(
    taxableBase.times(bracket.ratePercent).div(100).minus(bracket.deduction),
    0,
  );
  const tax = roundMoney(unroundedTax);
  const afterTax = roundMoney(gross.minus(tax));

  return {
    calendarYear: input.calendarYear,
    filingYear: input.filingYear,
    grossAnnualIncome: money(gross),
    deductionsTotal: money(deductionsTotal),
    taxableBase: money(taxableBase),
    estimatedTax: money(tax),
    estimatedIncomeAfterTax: money(afterTax),
    calculationMemory: [
      `Renda tributável agregada = renda bruta anual − deduções informadas = R$ ${money(gross)} − R$ ${money(deductionsTotal)} = R$ ${money(taxableBase)}.`,
      `Faixa aplicada: ${bracket.ratePercent}% com parcela a deduzir informada de R$ ${money(new Decimal(bracket.deduction))}.`,
      `Imposto estimado = máximo entre zero e (base × alíquota − parcela a deduzir) = R$ ${money(unroundedTax)} antes do arredondamento; total exibido R$ ${money(tax)}.`,
      `Renda anual após o imposto modelado = renda bruta anual − imposto estimado = R$ ${money(afterTax)}.`,
    ],
    assumptions: [
      'O cálculo trata toda a renda e todas as deduções informadas como uma única base anual agregada.',
      'A tabela usa alíquota da faixa aplicada menos a parcela a deduzir fornecida; faixas superiores são limites exclusivos.',
      'Valores são arredondados para centavos com half-up somente nos resultados monetários exibidos.',
      'O exercício e o ano-calendário são rótulos fornecidos pela pessoa usuária; o motor não presume a relação legal entre eles.',
    ],
    warnings: [
      'Estimativa aritmética genérica: o aplicativo não verifica a tabela, fonte, vigência, ano-calendário ou exercício informados.',
      'Não determina quais rendimentos ou deduções são legalmente tributáveis, dedutíveis ou isentos; não cobre declarações completas, compensações, retenções, dependentes ou situações especiais.',
      'Este resultado é uma estimativa anual de IRPF parametrizada e não é cálculo de IRRF mensal nem substitui apuração oficial ou revisão profissional.',
    ],
    ruleMetadata: input.ruleMetadata,
  };
}
