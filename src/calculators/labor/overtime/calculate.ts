import Decimal from 'decimal.js';
import { overtimeInputSchema } from './schema';
import type { OvertimeResult } from './types';
import { brazilLaborRules2026 } from '@/rules/br/labor/2026';

const cents = (value: Decimal) => value.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
const exact = (value: Decimal) => value.toSignificantDigits(24).toString();
const display = (value: Decimal) => cents(value).toFixed(2);

/** Calculates gross overtime with the verified 50% floor; divisor and any higher premium remain user supplied. */
export function calculateOvertime(rawInput: unknown): OvertimeResult {
  const input = overtimeInputSchema.parse(rawInput);
  const salary = new Decimal(input.wageMode === 'hourly' ? input.hourlyWage.replace(',', '.') : input.monthlySalary.replace(',', '.'));
  const divisor = input.wageMode === 'hourly' ? new Decimal(1) : new Decimal(input.monthlyHoursDivisor.replace(',', '.'));
  const hours = new Decimal(input.overtimeHours.replace(',', '.'));
  const premiumPercent = new Decimal(input.premiumPercent.replace(',', '.'));
  const hourlyBase = salary.div(divisor);
  const premiumPerHour = hourlyBase.mul(premiumPercent).div(100);
  const amountBeforeRounding = hourlyBase.plus(premiumPerHour).mul(hours);
  const total = cents(amountBeforeRounding);

  return {
    hourlyBase: display(hourlyBase),
    premiumPerHour: display(premiumPerHour),
    overtimeTotal: total.toFixed(2),
    currency: 'BRL',
    calculationMemory: [
      input.wageMode === 'hourly'
        ? `Valor-hora informado: R$ ${input.hourlyWage}.`
        : `Valor-hora = salário mensal ÷ divisor informado = R$ ${input.monthlySalary} ÷ ${input.monthlyHoursDivisor} = R$ ${exact(hourlyBase)}.`,
      `Adicional por hora = valor-hora × adicional informado ÷ 100 = R$ ${exact(hourlyBase)} × ${input.premiumPercent}% = R$ ${exact(premiumPerHour)}.`,
      `Total antes do arredondamento = (valor-hora + adicional por hora) × horas extras = R$ ${exact(hourlyBase.plus(premiumPerHour))} × ${input.overtimeHours} = R$ ${exact(amountBeforeRounding)}.`,
      `Total exibido = R$ ${total.toFixed(2)}, arredondado a centavos por half-up.`,
    ],
    assumptions: [
      'O salário-base ou valor-hora, divisor mensal, quantidade de horas extras e percentual de adicional são dados fornecidos pela pessoa usuária.',
      'O cálculo considera um único percentual de adicional e não aplica reflexos em repouso semanal remunerado, férias, 13º, FGTS ou outras rubricas.',
      'Valores intermediários mantêm precisão decimal; apenas o total final é arredondado a centavos por half-up.',
    ],
    warnings: [
      'O adicional mínimo de 50% foi aplicado como piso legal; norma coletiva pode prever percentual superior.',
      'Não considera adicional noturno, banco de horas, compensações, jornadas especiais, limites de jornada, reflexos ou descontos.',
      brazilLaborRules2026.overtime.limitations,
    ],
    sources: [
      { citation: 'Constituição Federal de 1988, art. 7º, XVI; CLT, art. 59, § 1º', url: brazilLaborRules2026.overtime.urls[0], verification: 'verified' },
    ],
  };
}
