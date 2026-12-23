'use client';

import { NumericInput, numericInteger } from '@/components/calculator/numeric-input';
import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { calculateLegalFgts } from '@/calculators/labor/fgts/calculate-legal';
import { legalFgtsSchema } from '@/calculators/labor/fgts/legal-schema';
import { calculateOvertime } from '@/calculators/labor/overtime/calculate';
import { overtimeInputSchema } from '@/calculators/labor/overtime/schema';
import { calculateBrazilSalaryNet2026 } from '@/calculators/labor/salary/calculate-brazil-2026';
import { brazilSalaryNet2026Schema } from '@/calculators/labor/salary/brazil-2026-schema';
import { calculateLegalThirteenth } from '@/calculators/labor/thirteenth/calculate-legal';
import { legalThirteenthSchema } from '@/calculators/labor/thirteenth/legal-schema';
import { calculateLegalVacation } from '@/calculators/labor/vacation/calculate-legal';
import { legalVacationSchema } from '@/calculators/labor/vacation/legal-schema';
import { PrintResultButton } from './print-result-button';

type Field = { name: string; label: string; type?: 'number' | 'date' | 'select'; defaultValue: string; min?: string; step?: string; options?: Array<[string, string]>; hint?: string };
type FormValues = Record<string, string>;
const definitions: Record<string, { fields: Field[]; schema: z.ZodType; calculate: (input: unknown) => unknown; amount: (result: Record<string, unknown>) => string; label: string }> = {
  'decimo-terceiro': {
    fields: [
      { name: 'admissionDate', label: 'Data de admissão', type: 'date', defaultValue: '2026-01-01' },
      { name: 'referenceYear', label: 'Ano de referência', type: 'number', min: '2000', defaultValue: '2026' },
      { name: 'decemberRemuneration', label: 'Salário fixo de dezembro (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '5000' },
      { name: 'variableThroughNovember', label: 'Total variável até novembro (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '0', hint: 'Some as parcelas variáveis do ano até novembro que integram o 13º.' },
      { name: 'variableDecember', label: 'Total variável de dezembro (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '0' },
      { name: 'advancePaid', label: 'Adiantamento já recebido (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '0' },
    ],
    schema: legalThirteenthSchema,
    calculate: calculateLegalThirteenth,
    amount: (result) => `R$ ${String(result.estimatedBalance)}`,
    label: 'Saldo bruto estimado',
  },
  'ferias-abono': {
    fields: [
      { name: 'monthlyRemuneration', label: 'Remuneração mensal de referência (R$)', type: 'number', min: '0.01', step: '0.01', defaultValue: '5000', hint: 'Inclua médias e adicionais aplicáveis já apurados.' },
      { name: 'unjustifiedAbsences', label: 'Faltas injustificadas no período aquisitivo', type: 'number', min: '0', defaultValue: '0' },
      { name: 'abonoDays', label: 'Dias convertidos em abono pecuniário', type: 'number', min: '0', defaultValue: '0' },
      { name: 'lateVacationDays', label: 'Dias de descanso gozados fora do prazo', type: 'number', min: '0', defaultValue: '0', hint: 'Conte apenas os dias gozados depois do prazo legal de concessão.' },
    ],
    schema: legalVacationSchema,
    calculate: calculateLegalVacation,
    amount: (result) => `R$ ${String(result.grossEstimate)}`,
    label: 'Total bruto estimado',
  },
  'salario-liquido': {
    fields: [
      { name: 'competence', label: 'Competência', type: 'select', defaultValue: '2026-10', options: Array.from({ length: 12 }, (_, index) => { const month = String(index + 1).padStart(2, '0'); return [`2026-${month}`, `${month}/2026`]; }) },
      { name: 'grossSalary', label: 'Salário bruto mensal (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '5000' },
      { name: 'dependents', label: 'Dependentes para dedução do IRRF', type: 'number', min: '0', defaultValue: '0' },
      { name: 'deductibleAlimonyWithheld', label: 'Pensão alimentícia dedutível retida na folha (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '0', hint: 'Informe o valor já apurado e retido. Evite repetir o valor nas outras deduções ou descontos.' },
      { name: 'otherLegalDeductions', label: 'Outras deduções legais informadas (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '0', hint: 'Informe apenas deduções elegíveis; o MathApp não confirma sua natureza legal.' },
      { name: 'otherPayrollDeductions', label: 'Outros descontos em folha (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '0' },
    ],
    schema: brazilSalaryNet2026Schema,
    calculate: calculateBrazilSalaryNet2026,
    amount: (result) => `R$ ${String(result.netSalaryEstimate)}`,
    label: 'Salário líquido estimado',
  },
  'horas-extras': {
    fields: [
      { name: 'monthlySalary', label: 'Salário mensal (R$)', type: 'number', min: '0.01', step: '0.01', defaultValue: '5000' },
      { name: 'hourlyWage', label: 'Valor-hora conhecido (R$)', type: 'number', min: '0.01', step: '0.01', defaultValue: '', hint: 'Se informado, este valor será usado como base da hora extra. Se ficar vazio, o cálculo usa o salário e o divisor.' },
      { name: 'monthlyHoursDivisor', label: 'Divisor mensal de horas', type: 'number', min: '0.01', step: '0.01', defaultValue: '', hint: 'Confira o divisor aplicável no contrato, na jornada e na norma coletiva.' },
      { name: 'overtimeHours', label: 'Quantidade de horas extras', type: 'number', min: '0', step: '0.01', defaultValue: '2' },
      { name: 'premiumPercent', label: 'Adicional (%) — mínimo 50%', type: 'number', min: '50', step: '0.01', defaultValue: '50' },
    ],
    schema: overtimeInputSchema,
    calculate: calculateOvertime,
    amount: (result) => `R$ ${String(result.overtimeTotal)}`,
    label: 'Valor bruto estimado',
  },
  fgts: {
    fields: [
      { name: 'competence', label: 'Competência', type: 'select', defaultValue: '2026-10', options: Array.from({ length: 12 }, (_, index) => { const month = String(index + 1).padStart(2, '0'); return [`2026-${month}`, `${month}/2026`]; }) },
      { name: 'category', label: 'Categoria de vínculo', type: 'select', defaultValue: 'general', options: [['general', 'Empregado — regra geral'], ['apprentice', 'Aprendiz'], ['domestic', 'Empregado doméstico']] },
      { name: 'remunerationBase', label: 'Base de remuneração no mês (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '5000', hint: 'Inclua as rubricas mensais que integram a base. Informe o 13º no campo separado.' },
      { name: 'thirteenthBase', label: 'Base do 13º na competência (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '0', hint: 'Informe apenas a parcela do 13º que integra o recolhimento desta competência.' },
      { name: 'termination', label: 'Situação de desligamento', type: 'select', defaultValue: 'none', options: [['none', 'Sem cálculo de multa'], ['without-cause', 'Dispensa sem justa causa'], ['mutual-agreement', 'Extinção por acordo (CLT, art. 484-A)']] },
      { name: 'updatedDepositBalance', label: 'Base do FGTS para fins rescisórios (R$)', type: 'number', min: '0', step: '0.01', defaultValue: '0', hint: 'Use o valor para fins rescisórios do vínculo, atualizado e com juros. O saldo disponível para saque pode ser diferente.' },
    ],
    schema: legalFgtsSchema,
    calculate: calculateLegalFgts,
    amount: (result) => `R$ ${String(result.monthlyDepositEstimate)}`,
    label: 'Depósito mensal estimado',
  },
};

function toInput(slug: string, values: FormValues) {
  if (slug === 'decimo-terceiro') return { ...values, referenceYear: numericInteger(values.referenceYear) };
  if (slug === 'ferias-abono') return { ...values, unjustifiedAbsences: numericInteger(values.unjustifiedAbsences), abonoDays: numericInteger(values.abonoDays), lateVacationDays: numericInteger(values.lateVacationDays) };
  if (slug === 'salario-liquido') return { ...values, dependents: numericInteger(values.dependents) };
  if (slug === 'horas-extras') {
    const common = { overtimeHours: values.overtimeHours, premiumPercent: values.premiumPercent };
    return values.hourlyWage
      ? { ...common, wageMode: 'hourly', hourlyWage: values.hourlyWage }
      : { ...common, wageMode: 'monthly', monthlySalary: values.monthlySalary, monthlyHoursDivisor: values.monthlyHoursDivisor };
  }
  return values;
}

export function LaborCalculatorForm({ slug }: { slug: string }) {
  const definition = definitions[slug];
  const [values, setValues] = useState<FormValues>(() => Object.fromEntries(definition.fields.map((field) => [field.name, field.defaultValue])));
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setFieldErrors({});
    setResult(null);
    try {
      const input = toInput(slug, values);
      const parsed = definition.schema.parse(input);
      setResult(definition.calculate(parsed) as Record<string, unknown>);
    } catch (caught) {
      if (caught instanceof z.ZodError) {
        const first = caught.issues[0];
        const field = first?.path[0];
        if (typeof field === 'string') setFieldErrors({ [field]: first.message });
        setError(first?.message ?? 'Confira os dados informados.');
      } else {
        setError(caught instanceof Error ? caught.message : 'Não foi possível calcular. Confira os dados.');
      }
    }
  }

  return <div className="calculator-layout">
    <form className="calculator-form" onSubmit={submit} noValidate>
      <h2>Seus dados</h2>
      {definition.fields.map((field) => <div className="form-field" key={field.name}>
        <label htmlFor={`labor-${field.name}`}>{field.label}</label>
        {field.type === 'select' ? <select id={`labor-${field.name}`} value={values[field.name]} aria-invalid={Boolean(fieldErrors[field.name])} aria-describedby={fieldErrors[field.name] ? `labor-${field.name}-error` : field.hint ? `labor-${field.name}-hint` : undefined} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}>{field.options?.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select> : field.type === 'date' ? <input id={`labor-${field.name}`} type="date" value={values[field.name]} aria-invalid={Boolean(fieldErrors[field.name])} aria-describedby={fieldErrors[field.name] ? `labor-${field.name}-error` : field.hint ? `labor-${field.name}-hint` : undefined} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} /> : <NumericInput id={`labor-${field.name}`} kind={field.name === 'referenceYear' ? 'year' : field.label.includes('R$') ? 'money' : field.label.includes('%') ? 'percentage' : field.step ? 'decimal' : 'integer'} value={values[field.name]} aria-invalid={Boolean(fieldErrors[field.name])} aria-describedby={fieldErrors[field.name] ? `labor-${field.name}-error` : field.hint ? `labor-${field.name}-hint` : undefined} onValueChange={(value) => setValues({ ...values, [field.name]: value })} />}
        {field.hint && <small id={`labor-${field.name}-hint`}>{field.hint}</small>}
        {fieldErrors[field.name] && <small id={`labor-${field.name}-error`} className="field-error" role="alert">{fieldErrors[field.name]}</small>}
      </div>)}
      <div className="form-actions"><button type="submit" className="primary-button">Calcular</button><button type="button" className="secondary-button" onClick={() => { setValues(Object.fromEntries(definition.fields.map((field) => [field.name, field.defaultValue]))); setResult(null); setError(''); setFieldErrors({}); }}>Limpar</button></div>
    </form>
    <section className="result-panel" aria-live="polite"><span className="section-kicker">RESULTADO DA SIMULAÇÃO</span><h2>{result ? 'Cálculo concluído' : 'Seu resultado aparecerá aqui'}</h2>{error && <p className="field-error" role="alert">{error}</p>}{result && <>
      <div className="result-highlight"><small>{definition.label}</small><strong>{definition.amount(result)}</strong></div>
      {slug === 'fgts' && result.terminationFineEstimate && <p>Multa rescisória estimada: <strong>R$ {String(result.terminationFineEstimate)}</strong></p>}
      <PrintResultButton />
      <details><summary>Memória de cálculo, premissas e limitações</summary><pre>{JSON.stringify(result, null, 2)}</pre></details>
    </>}</section>
  </div>;
}
