import { z } from 'zod';

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}, 'Informe uma data civil válida.');
const amount = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor não negativo.');

export const legalSeveranceSchema = z.object({
  admissionDate: date,
  terminationDate: date,
  salaryDaysInFinalMonth: z.number().int().min(0).max(31),
  monthlyRemuneration: amount,
  unpaidAcquiredVacationPeriods: z.number().int().min(0).max(50),
  doubleVacationPeriods: z.number().int().min(0).max(50).default(0),
  updatedFgtsBalance: amount,
  noticeAmountManual: amount,
  noticeSourceName: z.string().trim().min(3).max(160),
  noticeSourceUrl: z.string().url().refine((value) => value.startsWith('https://'), 'Use uma fonte HTTPS.'),
}).superRefine((input, context) => {
  if (input.terminationDate < input.admissionDate) context.addIssue({ code: 'custom', path: ['terminationDate'], message: 'O desligamento não pode anteceder a admissão.' });
  if (input.doubleVacationPeriods > input.unpaidAcquiredVacationPeriods) {
    context.addIssue({ code: 'custom', path: ['doubleVacationPeriods'], message: 'A quantidade sujeita à dobra deve estar incluída no total de períodos adquiridos não gozados.' });
  }
  const monthDays = new Date(`${input.terminationDate.slice(0, 7)}-01T00:00:00Z`);
  monthDays.setUTCMonth(monthDays.getUTCMonth() + 1, 0);
  if (input.salaryDaysInFinalMonth > monthDays.getUTCDate()) context.addIssue({ code: 'custom', path: ['salaryDaysInFinalMonth'], message: 'Os dias informados excedem os dias do mês do desligamento.' });
  if (input.salaryDaysInFinalMonth > 0 && Number(input.monthlyRemuneration) <= 0) context.addIssue({ code: 'custom', path: ['monthlyRemuneration'], message: 'Informe remuneração maior que zero.' });
});

export type LegalSeveranceInput = z.infer<typeof legalSeveranceSchema>;
