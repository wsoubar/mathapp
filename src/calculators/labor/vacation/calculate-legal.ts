import Decimal from 'decimal.js';
import { brazilLaborRules2026 } from '@/rules/br/labor/2026';
import { legalVacationSchema } from './legal-schema';

const money = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const format = (value: Decimal) => money(value).toFixed(2);

/** Full acquired period, fixed monthly salary, no art. 133 loss or special regime. */
export function calculateLegalVacation(rawInput: unknown) {
  const input = legalVacationSchema.parse(rawInput);
  const band = brazilLaborRules2026.vacation.absenceBands.find((item) => input.unjustifiedAbsences <= item.max);
  if (!band) throw new Error('Mais de 32 faltas injustificadas podem eliminar o direito neste período; consulte o RH ou profissional habilitado.');
  const maxAbonoDays = Math.floor(band.days / brazilLaborRules2026.vacation.abonoMaximumFraction);
  if (input.abonoDays > maxAbonoDays) {
    throw new Error(`O abono não pode superar ${maxAbonoDays} dia(s), correspondentes a um terço dos ${band.days} dias de férias.`);
  }

  const salary = new Decimal(input.monthlyRemuneration);
  const dailyRate = salary.div(30);
  const enjoyedDays = band.days - input.abonoDays;
  const vacationPay = dailyRate.mul(enjoyedDays);
  const vacationThird = vacationPay.div(3);
  const abonoPay = dailyRate.mul(input.abonoDays);
  const abonoThird = abonoPay.div(3);
  const total = money(vacationPay).plus(money(vacationThird)).plus(money(abonoPay)).plus(money(abonoThird));

  return {
    ruleVersion: brazilLaborRules2026.version,
    entitlementDays: band.days,
    unjustifiedAbsences: input.unjustifiedAbsences,
    enjoyedDays,
    abonoDays: input.abonoDays,
    vacationPay: format(vacationPay),
    vacationThird: format(vacationThird),
    abonoPay: format(abonoPay),
    abonoThird: format(abonoThird),
    grossEstimate: total.toFixed(2),
    calculationMemory: [
      `Com ${input.unjustifiedAbsences} falta(s) injustificada(s), a faixa do art. 130 da CLT corresponde a ${band.days} dias de férias.`,
      `Abono: ${input.abonoDays} dia(s), limitado a 1/3 do direito; dias de descanso remunerado: ${band.days} − ${input.abonoDays} = ${enjoyedDays}.`,
      `Diária = salário mensal ÷ 30 = R$ ${format(salary)} ÷ 30 = R$ ${format(dailyRate)}.`,
      `Remuneração dos dias gozados = diária × ${enjoyedDays} = R$ ${format(vacationPay)}; adicional constitucional de 1/3 = R$ ${format(vacationThird)}.`,
      `Abono = diária × ${input.abonoDays} = R$ ${format(abonoPay)}; adicional de 1/3 sobre os dias convertidos = R$ ${format(abonoThird)}.`,
      `Total bruto estimado, somando rubricas arredondadas individualmente a centavos (half-up): R$ ${total.toFixed(2)}.`,
    ],
    assumptions: [
      'Cenário limitado a período aquisitivo completo, remuneração mensal fixa e férias gozadas durante o contrato.',
      'As ausências informadas são faltas injustificadas consideradas para a tabela do art. 130; situações do art. 133 e afastamentos não são inferidos.',
      'A remuneração de referência e médias de parcelas variáveis devem ser confirmadas pelo usuário; descontos tributários/previdenciários não estão incluídos.',
      'A apuração usa um terço constitucional proporcional tanto aos dias gozados quanto aos convertidos em abono; rubricas tributárias não são calculadas.',
    ],
    warnings: ['Não contempla férias proporcionais na rescisão, perda do direito por afastamento, férias coletivas, remuneração variável, pagamento em dobro ou regras especiais.'],
    ruleReference: {
      jurisdiction: 'BR',
      validFrom: brazilLaborRules2026.vacation.validFrom,
      consultedAt: brazilLaborRules2026.consultedAt,
      source: brazilLaborRules2026.vacation.source,
      urls: brazilLaborRules2026.vacation.urls,
    },
  };
}
