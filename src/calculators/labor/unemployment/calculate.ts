import Decimal from 'decimal.js';
import { unemploymentEstimateSchema } from './schema';
import type { UnemploymentEstimateOutput } from './types';

const RULE = {
  version: 'BR-SD-2026.1',
  validFrom: '2026-01-11',
  validUntil: '2026-12-31',
  consultedAt: '2026-12-22',
  sourceName: 'Ministério do Trabalho e Emprego — tabela e critérios Seguro-Desemprego 2026',
  sourceUrl: 'https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/janeiro/mte-reajusta-valores-do-beneficio-seguro-desemprego/',
} as const;

/** Estimate for formal employees using 2026 MTE amounts; not an eligibility decision. */
export function calculateUnemploymentEstimate(rawInput: unknown): UnemploymentEstimateOutput {
  const input = unemploymentEstimateSchema.parse(rawInput);
  if (input.applicationDate && (input.applicationDate < RULE.validFrom || input.applicationDate > RULE.validUntil)) {
    throw new Error('A data deve estar entre 11/01/2026 e 31/12/2026 para usar esta tabela.');
  }
  const priorRequest = Number(input.requestNumber);
  const requiredMonths = priorRequest === 1 ? 12 : priorRequest === 2 ? 9 : 6;
  const requiredWindow = priorRequest === 1 ? 18 : priorRequest === 2 ? 12 : 6;
  if (input.monthsWorkedRequiredWindow > requiredWindow) throw new Error(`Para esta solicitação, informe no máximo ${requiredWindow} meses na janela de referência.`);

  const salaries = [input.salary1, input.salary2, input.salary3].filter((value) => value !== '').map((value) => new Decimal(value));
  const average = Decimal.sum(...salaries).div(salaries.length);
  const firstLimit = new Decimal('2222.17');
  const secondLimit = new Decimal('3703.99');
  const minimum = new Decimal('1621.00');
  const maximum = new Decimal('2518.65');
  let rawInstallment: Decimal;
  let formula: string;
  if (average.lessThanOrEqualTo(firstLimit)) {
    rawInstallment = average.times('0.8');
    formula = 'média salarial × 0,8';
  } else if (average.lessThanOrEqualTo(secondLimit)) {
    rawInstallment = average.minus(firstLimit).times('0.5').plus('1777.74');
    formula = '(média salarial − R$ 2.222,17) × 0,5 + R$ 1.777,74';
  } else {
    rawInstallment = maximum;
    formula = 'teto fixo de R$ 2.518,65';
  }
  // Lei 7.998/1990, art. 4º, §4º: decimal values round up to the next whole real.
  const installment = Decimal.max(minimum, Decimal.min(maximum, rawInstallment)).toDecimalPlaces(0, Decimal.ROUND_CEIL);
  const count = input.monthsWorked36 >= 24 ? 5 : input.monthsWorked36 >= 12 && priorRequest === 1 ? 4 : input.monthsWorked36 >= 12 ? 4 : input.monthsWorked36 >= 9 && priorRequest === 2 ? 3 : input.monthsWorked36 >= 6 && priorRequest === 3 ? 3 : 0;
  const checks = [
    input.dismissalWithoutCause,
    input.currentlyUnemployed,
    !input.hasSufficientOwnIncome,
    !input.receivesDisqualifyingBenefit,
    input.monthsWorkedRequiredWindow >= requiredMonths,
    count > 0,
  ];
  const preliminaryCriteriaMet = checks.every(Boolean);
  const money = (value: Decimal) => value.toFixed(2);
  const warnings = [
    'Resultado limitado ao seguro-desemprego formal do trabalhador dispensado sem justa causa. Não cobre empregado doméstico, pescador artesanal, trabalhador resgatado, bolsa de qualificação nem prorrogações excepcionais.',
    'Compatibilidade preliminar dos critérios informados não confirma direito ou concessão; o MTE verifica documentos, vínculos computáveis, renda, benefícios e demais requisitos.',
    'Use salários de contribuição do último vínculo. A estimativa não consulta o CNIS nem ajusta automaticamente meses incompletos.',
  ];
  return {
    averageSalary: money(average),
    rawInstallment: money(rawInstallment),
    estimatedInstallment: installment.toFixed(0),
    installmentCount: count,
    estimatedTotal: money(installment.times(count)),
    preliminaryCriteriaMet,
    ruleMetadata: RULE,
    calculationMemory: [
      `Base salarial dos ${salaries.length} salário(s) informado(s): (${salaries.map(money).join(' + ')}) ÷ ${salaries.length} = R$ ${money(average)}.`,
      `Fórmula aplicada: ${formula}; parcela antes dos limites/arredondamento = R$ ${money(rawInstallment)}.`,
      `Parcela limitada ao mínimo de R$ ${money(minimum)} e teto de R$ ${money(maximum)}, arredondada para a unidade imediatamente superior conforme art. 4º, §4º da Lei 7.998/1990: R$ ${installment.toFixed(0)}.`,
      `Solicitação ${priorRequest}; ${input.monthsWorked36} meses computáveis informados nos últimos 36 meses. Parcelas estimadas pela faixa de meses: ${count || 'nenhuma faixa prevista para os dados informados'}.`,
      `Critérios preliminares informados ${preliminaryCriteriaMet ? 'compatíveis' : 'não compatíveis'} com os critérios selecionados; versão ${RULE.version}, vigente de ${RULE.validFrom} a ${RULE.validUntil}; consulta ${RULE.consultedAt}.`,
    ],
    assumptions: [
      'Para trabalhador formal, usa os três salários disponíveis. Com apenas dois, calcula a média dos dois; com apenas um, usa o último salário.',
      'Meses na janela específica e meses computáveis em 36 meses são informados pela pessoa usuária; o sistema não valida vínculos repetidos/usados em requerimentos anteriores.',
      'A estimativa de parcelas considera apenas a regra geral de 3 a 5 parcelas e não inclui prorrogações excepcionais.',
    ],
    warnings,
  };
}
