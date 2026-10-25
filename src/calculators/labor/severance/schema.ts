import { z } from 'zod';

const decimal = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal não negativo.');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a data AAAA-MM-DD.').refine((value) => {
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}, 'Informe uma data civil válida.');

export const severanceLineSchema = z.object({
  id: z.string().trim().min(1).max(64),
  label: z.string().trim().min(1).max(160),
  kind: z.enum(['credit', 'deduction']),
  amount: decimal,
  sourceName: z.string().trim().min(3).max(160),
  sourceUrl: z.string().url().refine((value) => value.startsWith('https://'), 'Use uma fonte HTTPS.'),
  checkedAt: date,
  validFrom: date,
  validTo: date.optional(),
}).superRefine((line, context) => {
  if (line.validTo && line.validTo < line.validFrom) {
    context.addIssue({ code: 'custom', path: ['validTo'], message: 'O fim da vigência não pode anteceder o início.' });
  }
});

export const severanceSchema = z.object({
  terminationDate: date,
  terminationModality: z.string().trim().min(1).max(120),
  items: z.array(severanceLineSchema).min(1).max(100),
  unsupportedCases: z.array(z.string().trim().min(1).max(240)).max(40).default([]),
}).superRefine((input, context) => {
  const ids = input.items.map((item) => item.id);
  if (new Set(ids).size !== ids.length) context.addIssue({ code: 'custom', path: ['items'], message: 'Cada rubrica precisa de um identificador único.' });
});

export type SeveranceInput = z.infer<typeof severanceSchema>;
