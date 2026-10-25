import { z } from 'zod';
import { brazilLaborRules2026 } from '@/rules/br/labor/2026';

const decimalString = z.string().trim().max(80).regex(/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/, 'Informe um número positivo válido.');

export const overtimeInputSchema = z.discriminatedUnion('wageMode', [
  z.object({
    wageMode: z.literal('hourly'),
    hourlyWage: decimalString,
    overtimeHours: decimalString,
    premiumPercent: decimalString,
  }),
  z.object({
    wageMode: z.literal('monthly'),
    monthlySalary: decimalString,
    monthlyHoursDivisor: decimalString,
    overtimeHours: decimalString,
    premiumPercent: decimalString,
  }),
]).superRefine((input, context) => {
  const positiveFields = input.wageMode === 'hourly'
    ? [['hourlyWage', input.hourlyWage, false], ['overtimeHours', input.overtimeHours, true]] as const
    : [['monthlySalary', input.monthlySalary, false], ['monthlyHoursDivisor', input.monthlyHoursDivisor, false], ['overtimeHours', input.overtimeHours, true]] as const;
  for (const [field, value, zeroAllowed] of positiveFields) {
    const parsed = Number(value.replace(',', '.'));
    if (!Number.isFinite(parsed) || (zeroAllowed ? parsed < 0 : parsed <= 0)) {
      context.addIssue({ code: 'custom', path: [field], message: zeroAllowed ? 'As horas extras não podem ser negativas.' : 'O valor deve ser maior que zero.' });
    }
  }
  const premium = Number(input.premiumPercent.replace(',', '.'));
  if (!Number.isFinite(premium) || premium < Number(brazilLaborRules2026.overtime.minimumPremiumPercent)) {
    context.addIssue({ code: 'custom', path: ['premiumPercent'], message: 'O adicional não pode ser inferior ao mínimo de 50% previsto na CLT.' });
  }
});

export type OvertimeInput = z.infer<typeof overtimeInputSchema>;
