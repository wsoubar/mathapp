import Decimal from 'decimal.js';
import { z } from 'zod';

const decimalText = z.string().trim().regex(/^(?:\d+\.?\d*|\.\d+)$/, 'Informe um valor decimal válido.');
const bracketSchema = z.object({
  upperLimit: decimalText.nullable(),
  ratePercent: decimalText,
  deduction: decimalText.optional(),
});
const ruleMetadataSchema = z.object({
  version: z.string().trim().min(1),
  validFrom: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  validUntil: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
  sourceName: z.string().trim().min(1),
  sourceUrl: z.string().url().refine((url) => url.startsWith('https://'), 'A fonte deve usar HTTPS.'),
  consultedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

function validateBrackets(brackets: Array<{upperLimit:string|null;ratePercent:string;deduction?:string}>, path: string, ctx: z.RefinementCtx) {
  if (brackets.length === 0 || brackets.at(-1)?.upperLimit !== null) {
    ctx.addIssue({ code: 'custom', path: [path], message: 'As faixas precisam terminar com limite superior nulo para cobrir a base restante.' });
  }
  let previous = new Decimal(0);
  brackets.forEach((bracket,index) => {
    const rate = new Decimal(bracket.ratePercent);
    if (rate.isNegative() || rate.greaterThan(100)) ctx.addIssue({ code: 'custom', path: [path,index,'ratePercent'], message: 'A alíquota deve estar entre 0% e 100%.' });
    if (bracket.deduction && new Decimal(bracket.deduction).isNegative()) ctx.addIssue({ code: 'custom', path: [path,index,'deduction'], message: 'A parcela a deduzir não pode ser negativa.' });
    if (bracket.upperLimit !== null) {
      const limit = new Decimal(bracket.upperLimit);
      if (!limit.greaterThan(previous)) ctx.addIssue({ code: 'custom', path: [path,index,'upperLimit'], message: 'Os limites devem ser positivos e crescentes.' });
      previous = limit;
    } else if (index !== brackets.length - 1) {
      ctx.addIssue({ code: 'custom', path: [path,index,'upperLimit'], message: 'Somente a última faixa pode ter limite nulo.' });
    }
  });
}

export const salaryNetSchema = z.object({
  grossSalary: decimalText,
  otherPreTaxDeductions: decimalText,
  dependents: z.number().int().min(0).max(100),
  dependentDeduction: decimalText,
  irrfCredit: decimalText,
  inssBrackets: z.array(bracketSchema),
  irrfBrackets: z.array(bracketSchema),
  ruleMetadata: z.object({ inss: ruleMetadataSchema, irrf: ruleMetadataSchema }),
}).superRefine((input,ctx) => {
  if (new Decimal(input.grossSalary).isNegative()) ctx.addIssue({code:'custom',path:['grossSalary'],message:'O salário bruto não pode ser negativo.'});
  if (new Decimal(input.otherPreTaxDeductions).isNegative()) ctx.addIssue({code:'custom',path:['otherPreTaxDeductions'],message:'Os descontos não podem ser negativos.'});
  if (new Decimal(input.dependentDeduction).isNegative() || new Decimal(input.irrfCredit).isNegative()) ctx.addIssue({code:'custom',path:['dependentDeduction'],message:'Deduções e créditos não podem ser negativos.'});
  validateBrackets(input.inssBrackets,'inssBrackets',ctx);
  validateBrackets(input.irrfBrackets,'irrfBrackets',ctx);
  for (const [key,meta] of Object.entries(input.ruleMetadata)) {
    if (meta.validUntil && meta.validUntil < meta.validFrom) ctx.addIssue({code:'custom',path:['ruleMetadata',key,'validUntil'],message:'O fim da vigência não pode preceder o início.'});
  }
});

export type SalaryNetInput = z.infer<typeof salaryNetSchema>;
