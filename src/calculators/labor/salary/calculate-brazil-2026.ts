import Decimal from 'decimal.js';
import { brazilPayrollRules2026 } from '@/rules/br/labor/2026';
import { brazilSalaryNet2026Schema } from './brazil-2026-schema';

const cents = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const money = (value: Decimal) => cents(value).toFixed(2);

function progressiveContribution(base: Decimal) {
  const capped = Decimal.min(base, brazilPayrollRules2026.inss.ceiling);
  let lower = new Decimal(0);
  let contribution = new Decimal(0);
  for (const bracket of brazilPayrollRules2026.inss.brackets) {
    const upper = Decimal.min(capped, bracket.upperLimit);
    const slice = Decimal.max(upper.minus(lower), 0);
    contribution = contribution.plus(slice.mul(bracket.ratePercent).div(100));
    if (capped.lessThanOrEqualTo(bracket.upperLimit)) break;
    lower = new Decimal(bracket.upperLimit);
  }
  return cents(contribution);
}

function taxForBase(base: Decimal) {
  const bracket = brazilPayrollRules2026.irrf.brackets.find((item) => item.upperLimit === null || base.lessThanOrEqualTo(item.upperLimit));
  if (!bracket) return new Decimal(0);
  return Decimal.max(base.mul(bracket.ratePercent).div(100).minus(bracket.deduction), 0);
}

/** 2026 employee-only estimate; 13th salary is calculated separately and excluded. */
export function calculateBrazilSalaryNet2026(rawInput: unknown) {
  const input = brazilSalaryNet2026Schema.parse(rawInput);
  const gross = new Decimal(input.grossSalary);
  const inss = progressiveContribution(gross);
  const dependentsDeduction = new Decimal(input.dependents).mul(brazilPayrollRules2026.irrf.dependentDeduction);
  const alimony = cents(new Decimal(input.deductibleAlimonyWithheld));
  const legalDeductions = inss.plus(dependentsDeduction).plus(input.otherLegalDeductions).plus(alimony);
  const simplified = new Decimal(brazilPayrollRules2026.irrf.simplifiedDeduction);
  const selectedDeduction = Decimal.max(legalDeductions, simplified);
  const taxableBase = Decimal.max(gross.minus(selectedDeduction), 0);
  const preliminaryTax = cents(taxForBase(taxableBase));
  const reduction = new Decimal(brazilPayrollRules2026.irrf.reduction.intercept)
    .minus(new Decimal(brazilPayrollRules2026.irrf.reduction.multiplier).mul(gross));
  let taxReduction = new Decimal(0);
  if (gross.lessThanOrEqualTo(brazilPayrollRules2026.irrf.reduction.fullThroughIncome)) {
    taxReduction = Decimal.min(preliminaryTax, brazilPayrollRules2026.irrf.reduction.fullReductionCap);
  } else if (gross.lessThanOrEqualTo(brazilPayrollRules2026.irrf.reduction.zeroAtIncome)) {
    taxReduction = Decimal.min(preliminaryTax, Decimal.max(reduction, 0));
  }
  const irrf = cents(Decimal.max(preliminaryTax.minus(taxReduction), 0));
  const otherPayrollDeductions = cents(new Decimal(input.otherPayrollDeductions));
  const net = cents(gross.minus(inss).minus(irrf).minus(alimony).minus(otherPayrollDeductions));

  return {
    ruleVersion: brazilPayrollRules2026.version,
    competence: input.competence,
    grossSalary: money(gross),
    inssContribution: money(inss),
    selectedIrrfDeduction: money(selectedDeduction),
    irrfTaxableBase: money(taxableBase),
    incomeTaxBefore2026Reduction: money(preliminaryTax),
    incomeTaxReduction2026: money(taxReduction),
    incomeTax: money(irrf),
    deductibleAlimonyWithheld: money(alimony),
    otherPayrollDeductions: money(otherPayrollDeductions),
    netSalaryEstimate: money(net),
    calculationMemory: [
      `INSS progressivo da competência ${input.competence}, limitado ao teto de R$ ${brazilPayrollRules2026.inss.ceiling}: R$ ${money(inss)}.`,
      `Dedução legal informada = INSS + dependentes (${input.dependents} × R$ ${brazilPayrollRules2026.irrf.dependentDeduction}) + pensão dedutível retida (R$ ${money(alimony)}) + outras deduções informadas = R$ ${money(legalDeductions)}.`,
      `Foi selecionada a maior entre a dedução legal informada e o desconto simplificado de R$ ${brazilPayrollRules2026.irrf.simplifiedDeduction}; base do IRRF = R$ ${money(taxableBase)}.`,
      `IRRF pela tabela progressiva antes da redução de 2026 = R$ ${money(preliminaryTax)}; redução calculada sobre a renda tributável mensal informada = R$ ${money(taxReduction)}; IRRF estimado = R$ ${money(irrf)}.`,
      `Líquido estimado = bruto − INSS − IRRF − pensão retida − outros descontos informados = R$ ${money(net)}. Rubricas arredondadas a centavos pelo método half-up.`,
    ],
    assumptions: [
      'Aplicável apenas a empregado, empregado doméstico ou trabalhador avulso com uma única remuneração mensal informada e às regras de 2026.',
      'O 13º salário tem apuração separada e não está incluído nesta base mensal.',
      'Outras deduções legais são informadas pelo usuário e não são verificadas pelo aplicativo; o usuário deve incluir somente valores elegíveis.',
      'Outros descontos de folha são abatidos do líquido, mas não alteram a base de IRRF neste modelo.',
      'Valores são estimativas e não substituem a apuração da folha pelo empregador ou sistema oficial.',
    ],
    warnings: [
      'Não contempla múltiplos vínculos, cálculo da pensão a partir da decisão, rendimentos isentos ou situações especiais.',
      'Informe apenas a pensão dedutível já apurada e retida na folha. Evite duplicar a pensão em outros campos e confirme a elegibilidade do dependente e do alimentando.',
      'Parâmetros oficiais versionados para 2026; para outra competência, o cálculo é recusado até que a versão correspondente seja validada e adicionada.',
    ],
    ruleReferences: {
      inss: { version: brazilPayrollRules2026.inss.source, validFrom: brazilPayrollRules2026.inss.validFrom, sourceUrl: brazilPayrollRules2026.inss.sourceUrl, consultedAt: brazilPayrollRules2026.consultedAt },
      irrf: { version: brazilPayrollRules2026.irrf.source, validFrom: brazilPayrollRules2026.irrf.validFrom, sourceUrl: brazilPayrollRules2026.irrf.sourceUrl, consultedAt: brazilPayrollRules2026.consultedAt },
    },
  };
}
