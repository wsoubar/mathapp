import Decimal from 'decimal.js';
import { salaryNetSchema } from './schema';
import type { SalaryNetInput } from './schema';
import type { SalaryNetOutput } from './types';

const money = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const format = (value: Decimal) => money(value).toFixed(2);

function contributionOnProgressiveBrackets(base: Decimal, brackets: SalaryNetInput['inssBrackets']): Decimal {
  let lower = new Decimal(0);
  let total = new Decimal(0);
  for (const bracket of brackets) {
    const upper = bracket.upperLimit === null ? base : Decimal.min(base, new Decimal(bracket.upperLimit));
    const slice = Decimal.max(upper.minus(lower), 0);
    total = total.plus(slice.times(bracket.ratePercent).div(100));
    if (bracket.upperLimit === null || base.lessThanOrEqualTo(new Decimal(bracket.upperLimit))) break;
    lower = new Decimal(bracket.upperLimit);
  }
  return total;
}

function taxOnSelectedBracket(base: Decimal, brackets: SalaryNetInput['irrfBrackets']): Decimal {
  for (const bracket of brackets) {
    if (bracket.upperLimit === null || base.lessThan(new Decimal(bracket.upperLimit))) {
      const tax = base.times(bracket.ratePercent).div(100).minus(bracket.deduction ?? '0');
      return Decimal.max(tax, 0);
    }
  }
  return new Decimal(0);
}

/** Generic monthly net-salary estimate. It accepts explicitly supplied tables; no current Brazilian rates are embedded. */
export function calculateSalaryNet(rawInput: unknown): SalaryNetOutput {
  const input = salaryNetSchema.parse(rawInput);
  const gross = new Decimal(input.grossSalary);
  const inssUnrounded = contributionOnProgressiveBrackets(gross, input.inssBrackets);
  const inss = money(inssUnrounded);
  const dependentsDeduction = new Decimal(input.dependentDeduction).times(input.dependents);
  const taxableBase = Decimal.max(gross.minus(inss).minus(input.otherPreTaxDeductions).minus(dependentsDeduction), 0);
  const tableTax = taxOnSelectedBracket(taxableBase, input.irrfBrackets);
  const irrf = money(Decimal.max(tableTax.minus(input.irrfCredit), 0));
  const otherDeductions = money(new Decimal(input.otherPreTaxDeductions));
  const net = money(gross.minus(inss).minus(irrf).minus(otherDeductions));

  return {
    grossSalary: format(gross),
    inssContribution: format(inss),
    irrfTaxableBase: format(taxableBase),
    incomeTax: format(irrf),
    otherDeductions: format(otherDeductions),
    netSalary: format(net),
    calculationMemory: [
      `INSS pelo modelo progressivo de faixas: base bruta R$ ${format(gross)}; contribuição antes do arredondamento R$ ${inssUnrounded.toSignificantDigits(16).toString()}; contribuição exibida R$ ${format(inss)}.`,
      `Base de IRRF = bruto − INSS − outros descontos pré-tributação − dependentes: R$ ${format(taxableBase)}.`,
      `IRRF = base × alíquota da faixa − parcela a deduzir − crédito informado, limitado a zero: R$ ${format(irrf)}.`,
      `Líquido = bruto − INSS − IRRF − outros descontos informados = R$ ${format(net)}.`,
    ],
    assumptions: [
      'O cálculo considera um período mensal e remuneração bruta informada como base para os dois tributos.',
      'As tabelas são dados explícitos da entrada; o aplicativo não fornece nem valida alíquotas, faixas ou valores dedutíveis.',
      'O INSS usa contribuição marginal por faixa; o IRRF usa alíquota e parcela a deduzir da faixa selecionada.',
      'Dependentes são deduzidos da base de IRRF pelo valor unitário fornecido; o crédito de IRRF é um parâmetro explícito fornecido.',
      'Valores monetários são arredondados a centavos com half-up após o cálculo de cada contribuição tributária.',
    ],
    warnings: [
      'Estimativa genérica, sem tabela oficial embutida. Confirme a vigência, a fonte, os limites, arredondamentos e condições de aplicação antes de usar.',
      'Não contempla rubricas variáveis, previdência privada, pensão alimentícia, regime simplificado, múltiplos vínculos, isenções, decisões judiciais ou outras deduções legais, exceto quando representadas nos parâmetros fornecidos.',
      'Os metadados de fonte informados acompanham o resultado, mas não são verificados pelo aplicativo; este módulo não está validado por revisão jurídica/contábil.',
    ],
    ruleMetadata: input.ruleMetadata,
  };
}

/** Rule-bound employee estimate using official versioned 2026 tables. */
export { calculateBrazilSalaryNet2026 } from './calculate-brazil-2026';
