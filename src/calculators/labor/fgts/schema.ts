import { z } from 'zod';

const decimal = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um número decimal válido.');
const civilDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use o formato AAAA-MM-DD.').refine((value) => {
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}, 'Informe uma data civil válida.');

export const fgtsSchema = z.object({
  remunerationBase: decimal,
  contributionRatePercent: decimal,
  competence: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Informe a competência como AAAA-MM.'),
  ruleValidFrom: civilDate,
  ruleValidTo: civilDate.optional().or(z.literal('')),
  sourceUrl: z.string().url('Informe o endereço completo da fonte oficial.').refine((value) => value.startsWith('https://'), 'A fonte deve usar HTTPS.'),
  sourceName: z.string().trim().min(3, 'Identifique a fonte oficial.').max(160),
  sourceCheckedAt: civilDate,
}).superRefine((input, context) => {
  const base = Number(input.remunerationBase);
  const rate = Number(input.contributionRatePercent);
  if (!Number.isFinite(base) || base <= 0) context.addIssue({ code: 'custom', path: ['remunerationBase'], message: 'A base de remuneração deve ser maior que zero.' });
  if (!Number.isFinite(rate) || rate <= 0 || rate > 100) context.addIssue({ code: 'custom', path: ['contributionRatePercent'], message: 'Informe uma taxa maior que zero e até 100%.' });
  if (input.ruleValidTo && input.ruleValidTo < input.ruleValidFrom) context.addIssue({ code: 'custom', path: ['ruleValidTo'], message: 'O fim da vigência não pode anteceder o início.' });
  const competenceStart = `${input.competence}-01`;
  const competenceEnd = `${input.competence}-${new Date(Date.UTC(Number(input.competence.slice(0, 4)), Number(input.competence.slice(5, 7)), 0)).getUTCDate().toString().padStart(2, '0')}`;
  if (competenceEnd < input.ruleValidFrom || (input.ruleValidTo && input.ruleValidTo !== '' && competenceStart > input.ruleValidTo)) {
    context.addIssue({ code: 'custom', path: ['competence'], message: 'A competência informada está fora da vigência declarada para a taxa.' });
  }
});

export type FgtsInput = z.infer<typeof fgtsSchema>;
