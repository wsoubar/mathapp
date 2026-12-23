import Decimal from 'decimal.js';
import { annualIncomeTax2026 as rule } from '@/rules/br/income-tax/annual-2026';
import { annualIncomeTaxBr2026Schema } from './br-2026-schema';

const round = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const money = (value: Decimal) => round(value).toFixed(2);
export function calculateAnnualIncomeTaxBr2026(raw: unknown) {
  const input = annualIncomeTaxBr2026Schema.parse(raw);
  const income = new Decimal(input.taxableIncome);
  const legalDeductions = new Decimal(input.eligibleDeductions);
  const simplified = Decimal.min(income.times(rule.simplifiedRate), rule.simplifiedLimit);
  const deductionMethod = input.deductionMethod === 'compare'
    ? (simplified.greaterThan(legalDeductions) ? 'simplified' : 'legal')
    : input.deductionMethod;
  const deductions = deductionMethod === 'simplified' ? simplified : legalDeductions;
  const base = Decimal.max(income.minus(deductions), 0);
  const bracket = rule.brackets.find((item) => item.upperLimit === null || base.lessThanOrEqualTo(item.upperLimit))!;
  const taxBeforeReduction = Decimal.max(base.times(bracket.ratePercent).div(100).minus(bracket.deduction), 0);
  let reduction = new Decimal(0);
  if (income.lessThanOrEqualTo(rule.reductionFullThrough)) reduction = Decimal.min(taxBeforeReduction, rule.reductionFullCap);
  else if (income.lessThanOrEqualTo(rule.reductionEndsAt)) reduction = Decimal.min(taxBeforeReduction, Decimal.max(new Decimal(rule.reductionIntercept).minus(income.times(rule.reductionCoefficient)), 0));
  const taxDue = round(Decimal.max(taxBeforeReduction.minus(reduction), 0));
  const withheld = new Decimal(input.taxWithheld);
  const balance = round(taxDue.minus(withheld));
  return {
    calendarYear: rule.calendarYear, filingYear: rule.filingYear, taxableIncome: money(income),
    deductionsUsed: money(deductions), deductionMethod, taxableBase: money(base),
    taxBeforeReduction: money(taxBeforeReduction), annualReduction: money(reduction), estimatedAnnualTax: money(taxDue),
    taxWithheld: money(withheld), estimatedBalance: money(balance),
    balanceStatus: balance.isPositive() ? 'estimated payable' : balance.isNegative() ? 'estimated refundable' : 'no balance',
    calculationMemory: [
      `Exercício ${rule.filingYear}, ano-calendário ${rule.calendarYear}.`,
      ...(input.deductionMethod === 'compare' ? [`Comparação das deduções informadas: legais de R$ ${money(legalDeductions)} e simplificada de R$ ${money(simplified)}. Foi usada a maior dedução.`] : []),
      deductionMethod === 'simplified'
        ? `Desconto simplificado: menor valor entre 20% dos rendimentos tributáveis e R$ ${rule.simplifiedLimit}; aplicado R$ ${money(deductions)}.`
        : `Deduções legais elegíveis agregadas informadas: R$ ${money(legalDeductions)}. A elegibilidade não é verificada pelo sistema.`,
      `Base anual = máximo(0, rendimentos tributáveis − dedução escolhida) = R$ ${money(base)}.`,
      `Tabela progressiva: faixa de ${bracket.ratePercent}% menos parcela a deduzir de R$ ${bracket.deduction}; imposto antes da redução R$ ${money(taxBeforeReduction)}.`,
      `Redução anual da Lei 15.270/2025: R$ ${money(reduction)}; imposto anual estimado R$ ${money(taxDue)}.`,
      `Saldo estimado = imposto anual − antecipações/IRRF informado = R$ ${money(balance)} (${balance.isPositive() ? 'a pagar' : balance.isNegative() ? 'a restituir' : 'sem saldo'}).`,
    ],
    assumptions: [
      'Considera apenas rendimentos tributáveis sujeitos ao ajuste anual, dedução agregada ou simplificada e antecipações informadas.',
      'Valores monetários exibidos arredondados a centavos por half-up; operações intermediárias usam decimal.js.',
      'O desconto simplificado é calculado como 20% da renda tributável até o limite anual oficial.',
    ],
    warnings: [
      'Estimativa parcial, não é declaração completa nem apuração oficial; não verifica elegibilidade de deduções, dependentes, previdência, atividade rural, ganhos de capital, rendimentos isentos/exclusivos, carnê-leão, créditos ou situações especiais.',
      'Tributação mínima de altas rendas da Lei 15.270/2025 não está implementada. Esta versão bloqueia total informado acima de R$ 600.000; pessoas com outras rendas relevantes devem buscar apuração especializada.',
      'Saldo depende da exatidão das antecipações informadas e não equivale a restituição oficial. Não é IRRF mensal.',
    ],
    rule: { version: rule.version, validFrom: rule.validFrom, validUntil: rule.validUntil, sourceName: rule.sourceName, sourceUrl: rule.sourceUrl, lawUrl: rule.lawUrl, consultedAt: rule.consultedAt },
  };
}
