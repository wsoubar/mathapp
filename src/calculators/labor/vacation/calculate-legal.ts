import Decimal from 'decimal.js';
import { brazilLaborRules2026 } from '@/rules/br/labor/2026';
import { legalVacationSchema } from './legal-schema';

const money = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const format = (value: Decimal) => money(value).toFixed(2);

/** Full acquired period and remuneration base supplied by the caller. */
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
  if (input.lateVacationDays > enjoyedDays) {
    throw new Error(`Os dias gozados fora do prazo não podem superar os ${enjoyedDays} dias de descanso.`);
  }

  const timelyDays = enjoyedDays - input.lateVacationDays;
  const vacationPay = dailyRate.mul(timelyDays + input.lateVacationDays * 2);
  const vacationThird = vacationPay.div(3);
  const abonoPay = dailyRate.mul(input.abonoDays);
  const abonoThird = abonoPay.div(3);
  const total = money(vacationPay).plus(money(vacationThird)).plus(money(abonoPay)).plus(money(abonoThird));

  return {
    ruleVersion: brazilLaborRules2026.vacation.version,
    entitlementDays: band.days,
    unjustifiedAbsences: input.unjustifiedAbsences,
    enjoyedDays,
    lateVacationDays: input.lateVacationDays,
    abonoDays: input.abonoDays,
    vacationPay: format(vacationPay),
    vacationThird: format(vacationThird),
    abonoPay: format(abonoPay),
    abonoThird: format(abonoThird),
    grossEstimate: total.toFixed(2),
    calculationMemory: [
      `Com ${input.unjustifiedAbsences} falta(s) injustificada(s), a faixa do art. 130 da CLT corresponde a ${band.days} dias de férias.`,
      `Abono: ${input.abonoDays} dia(s), limitado a 1/3 do direito; dias de descanso remunerado: ${band.days} − ${input.abonoDays} = ${enjoyedDays}.`,
      `Diária = remuneração mensal de referência ÷ 30 = R$ ${format(salary)} ÷ 30 = R$ ${format(dailyRate)}.`,
      `Remuneração dos dias gozados = diária × (${timelyDays} dia(s) no prazo + 2 × ${input.lateVacationDays} dia(s) fora do prazo) = R$ ${format(vacationPay)}; adicional constitucional de 1/3 = R$ ${format(vacationThird)}.`,
      `Abono = diária × ${input.abonoDays} = R$ ${format(abonoPay)}; adicional de 1/3 sobre os dias convertidos = R$ ${format(abonoThird)}.`,
      `Total bruto estimado, somando rubricas arredondadas individualmente a centavos (half-up): R$ ${total.toFixed(2)}.`,
    ],
    assumptions: [
      'Cenário limitado a período aquisitivo completo, férias gozadas durante o contrato e base mensal informada.',
      'As ausências informadas são faltas injustificadas consideradas para a tabela do art. 130; situações do art. 133 e afastamentos não são inferidos.',
      'Informe a remuneração de referência com as médias e adicionais aplicáveis já apurados; descontos tributários/previdenciários não estão incluídos.',
      'A apuração usa um terço constitucional proporcional tanto aos dias gozados quanto aos convertidos em abono; rubricas tributárias não são calculadas.',
    ],
    warnings: [
      'Informe apenas os dias de descanso gozados após o prazo legal de concessão. O atraso isolado no pagamento não aciona a dobra.',
      'Não contempla férias proporcionais na rescisão, perda do direito por afastamento, férias coletivas, cálculo das médias variáveis ou regras especiais.',
    ],
    ruleReference: {
      jurisdiction: 'BR',
      validFrom: brazilLaborRules2026.vacation.validFrom,
      consultedAt: brazilLaborRules2026.vacation.consultedAt,
      source: brazilLaborRules2026.vacation.source,
      urls: [...brazilLaborRules2026.vacation.urls, brazilLaborRules2026.vacation.supplementarySourceUrl],
    },
  };
}
