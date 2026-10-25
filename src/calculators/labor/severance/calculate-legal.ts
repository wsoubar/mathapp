import Decimal from 'decimal.js';
import { brazilLaborRules2026 } from '@/rules/br/labor/2026';
import { legalSeveranceSchema } from './legal-schema';

const rounded = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const money = (value: Decimal) => rounded(value).toFixed(2);
const utc = (value: string) => new Date(`${value}T00:00:00Z`);
const dayMs = 86_400_000;
function daysInMonth(year: number, month: number) { return new Date(Date.UTC(year, month + 1, 0)).getUTCDate(); }
function countedMonths(start: Date, end: Date) {
  let count = 0;
  const cursor = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1));
  while (cursor <= end) {
    const y = cursor.getUTCFullYear(); const m = cursor.getUTCMonth();
    const first = Math.max(start.getTime(), Date.UTC(y, m, 1));
    const last = Math.min(end.getTime(), Date.UTC(y, m, daysInMonth(y, m)));
    if (last >= first && Math.floor((last - first) / dayMs) + 1 >= brazilLaborRules2026.thirteenth.fractionDaysToCountMonth) count += 1;
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  }
  return count;
}
function yearsCompleted(start: Date, end: Date) {
  let years = end.getUTCFullYear() - start.getUTCFullYear();
  const anniversary = new Date(Date.UTC(start.getUTCFullYear() + years, start.getUTCMonth(), start.getUTCDate()));
  if (anniversary > end) years -= 1;
  return Math.max(0, years);
}

/** Limited no-cause dismissal model; notice amount and contract-end projection are supplied by the user. */
export function calculateLegalSeverance(raw: unknown) {
  const input = legalSeveranceSchema.parse(raw);
  const admission = utc(input.admissionDate); const termination = utc(input.terminationDate);
  const salary = new Decimal(input.monthlyRemuneration);
  const monthDays = daysInMonth(termination.getUTCFullYear(), termination.getUTCMonth());
  const salaryBalance = salary.div(monthDays).mul(input.salaryDaysInFinalMonth);
  const januaryFirst = new Date(Date.UTC(termination.getUTCFullYear(), 0, 1));
  const thirteenthMonths = countedMonths(admission > januaryFirst ? admission : januaryFirst, termination);
  const thirteenth = salary.mul(thirteenthMonths).div(12);
  const serviceYears = yearsCompleted(admission, termination);
  const acquiredPeriods = serviceYears;
  if (input.unpaidAcquiredVacationPeriods > acquiredPeriods) throw new Error(`Períodos vencidos informados (${input.unpaidAcquiredVacationPeriods}) excedem os períodos aquisitivos completos (${acquiredPeriods}) entre as datas.`);
  const nextAnniversary = new Date(Date.UTC(admission.getUTCFullYear() + serviceYears, admission.getUTCMonth(), admission.getUTCDate()));
  const proportionalMonths = serviceYears === 0 ? countedMonths(admission, termination) : countedMonths(nextAnniversary, termination);
  const vacationDayRate = salary.div(30);
  const accruedVacation = vacationDayRate.mul(30).mul(input.unpaidAcquiredVacationPeriods);
  const accruedThird = accruedVacation.div(3);
  const proportionalVacation = salary.mul(proportionalMonths).div(12);
  const proportionalThird = proportionalVacation.div(3);
  const fgtsFine = new Decimal(input.updatedFgtsBalance).mul(brazilLaborRules2026.fgts.noCauseTerminationFinePercent).div(100);
  const notice = new Decimal(input.noticeAmountManual);
  const items = [
    { id: 'salary-balance', label: 'Saldo salarial', amount: rounded(salaryBalance) },
    { id: 'thirteenth', label: '13º proporcional bruto', amount: rounded(thirteenth) },
    { id: 'accrued-vacation', label: 'Férias adquiridas não gozadas (simples)', amount: rounded(accruedVacation) },
    { id: 'accrued-vacation-third', label: 'Terço constitucional sobre férias adquiridas', amount: rounded(accruedThird) },
    { id: 'proportional-vacation', label: 'Férias proporcionais', amount: rounded(proportionalVacation) },
    { id: 'proportional-vacation-third', label: 'Terço constitucional sobre férias proporcionais', amount: rounded(proportionalThird) },
    { id: 'notice-manual', label: 'Aviso-prévio informado manualmente', amount: rounded(notice) },
    { id: 'fgts-fine', label: 'Multa FGTS estimada sobre saldo atualizado informado', amount: rounded(fgtsFine) },
  ];
  const grossTotal = items.reduce((sum, item) => sum.plus(item.amount), new Decimal(0));
  return {
    ruleVersion: brazilLaborRules2026.version,
    terminationModality: 'Dispensa sem justa causa — cenário limitado',
    terminationDate: input.terminationDate,
    creditsTotal: money(grossTotal), deductionsTotal: '0.00', estimatedNet: money(grossTotal),
    items: items.map((item) => ({ ...item, kind: 'credit' as const, amount: item.amount.toFixed(2), source: { name: item.id === 'notice-manual' ? input.noticeSourceName : 'Fontes oficiais registradas no módulo', url: item.id === 'notice-manual' ? input.noticeSourceUrl : 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm', checkedAt: brazilLaborRules2026.consultedAt, validFrom: '1962-07-26' } })),
    calculationMemory: [
      `Saldo salarial estimado = remuneração mensal ÷ ${monthDays} dias corridos do mês do desligamento × ${input.salaryDaysInFinalMonth} dia(s) informados = R$ ${money(salaryBalance)}. O divisor mensal é uma premissa desta estimativa e deve ser conferido na folha/TRCT.`,
      `13º proporcional = remuneração fixa × ${thirteenthMonths}/12 avos = R$ ${money(thirteenth)}; meses contam quando há ao menos 15 dias de serviço (Lei 4.090/1962).`,
      `Férias adquiridas não gozadas = R$ ${money(salary)} × ${input.unpaidAcquiredVacationPeriods} período(s) = R$ ${money(accruedVacation)}; terço = R$ ${money(accruedThird)}.`,
      `Férias proporcionais: ${proportionalMonths}/12 avos desde o último aniversário aquisitivo = R$ ${money(proportionalVacation)}; terço = R$ ${money(proportionalThird)}.`,
      `Aviso-prévio: valor manual informado = R$ ${money(notice)}; não calculado pelo aplicativo.`,
      `Multa FGTS = saldo atualizado informado de R$ ${money(new Decimal(input.updatedFgtsBalance))} × 40% = R$ ${money(fgtsFine)}.`,
      'Cada rubrica exibida foi arredondada individualmente a centavos (half-up); totais somam valores arredondados.',
    ],
    assumptions: [
      `Empregado CLT mensalista, dispensa sem justa causa, remuneração mensal fixa de R$ ${money(salary)}; vínculo contínuo sem afastamentos.`,
      'A data de término informada deve refletir a data de extinção do contrato, incluindo eventual projeção do aviso já definida pelo usuário.',
      `Para saldo salarial, usa remuneração mensal ÷ ${monthDays} dias do mês × dias informados; a forma de proporcionalizar deve ser confirmada conforme a folha, instrumento coletivo e situação do vínculo.`,
      'Períodos completos não gozados são considerados simples; períodos com prazo concessivo vencido podem ter pagamento em dobro e devem ser ajustados fora da ferramenta.',
      'O saldo FGTS é fornecido pelo usuário já atualizado e acrescido de juros; a multa de 40% é estimada sobre esse valor (Lei 8.036/1990).',
      'Aviso-prévio, deduções, incidências, médias e demais parcelas não apuradas devem ser conferidos no TRCT/profissional; aviso é entrada manual com proveniência declarada.',
    ],
    unsupportedCases: ['Remuneração variável, comissões, adicionais ou médias', 'Afastamentos, faltas que alterem férias e perda do direito', 'Férias vencidas com dobra do art. 137', 'Projeção/duração/indenização do aviso-prévio', 'Descontos, INSS/IRRF, dependentes e incidências', 'Outras modalidades de desligamento, doméstico, contrato a termo ou categorias especiais'],
    warnings: ['Estimativa bruta parcial: não equivale a TRCT nem garante o valor final.', 'Informe os dias salariais e a data de término contratual com conferência no documento rescisório.', 'Confirme os períodos de férias não gozados e se algum período concessivo venceu; a ferramenta não calcula dobra.', 'Revise todas as verbas com profissional habilitado antes de tomar decisão.'],
    ruleReference: { jurisdiction: 'BR', consultedAt: brazilLaborRules2026.consultedAt, sources: ['https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm', 'https://www.planalto.gov.br/ccivil_03/leis/l4090.htm', 'https://www.planalto.gov.br/ccivil_03/leis/l8036compilada.htm', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm'] },
  };
}
