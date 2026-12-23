'use client';
import { NumericInput } from '@/components/calculator/numeric-input';
import { useState } from 'react';
import { Controller, useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { annualIncomeTaxBr2026Schema, type AnnualIncomeTaxBr2026Input } from '@/calculators/income-tax/br-2026-schema';
import { calculateAnnualIncomeTaxBr2026 } from '@/calculators/income-tax/calculate-br-2026';
import { PrintResultButton } from './print-result-button';

const fields = [
  ['taxableIncome', 'Rendimentos tributáveis sujeitos ao ajuste anual (R$)', '100000'],
  ['eligibleDeductions', 'Deduções legais elegíveis (R$)', '10000'],
  ['totalIncomeForThreshold', 'Total de rendimentos no ano para verificar limite de alta renda (R$)', '100000'],
  ['taxWithheld', 'IRRF e antecipações já pagos no ano (R$)', '15000'],
] as const;
export function AnnualIncomeTaxBr2026Form() {
  const [result, setResult] = useState<ReturnType<typeof calculateAnnualIncomeTaxBr2026> | null>(null);
  const [error, setError] = useState('');
  const form = useForm<AnnualIncomeTaxBr2026Input>({
    resolver: zodResolver(annualIncomeTaxBr2026Schema) as Resolver<AnnualIncomeTaxBr2026Input>,
    defaultValues: { taxableIncome: '100000', eligibleDeductions: '10000', totalIncomeForThreshold: '100000', taxWithheld: '15000', deductionMethod: 'legal' },
  });
  function submit(values: AnnualIncomeTaxBr2026Input) {
    try { setError(''); setResult(calculateAnnualIncomeTaxBr2026(values)); }
    catch (e) { setResult(null); setError(e instanceof Error ? e.message : 'Não foi possível calcular. Confira os valores.'); }
  }
  return <div className="calculator-layout">
    <form className="calculator-form" onSubmit={form.handleSubmit(submit)}>
      <h2>Seus dados</h2>
      {fields.map(([name, label]) => <div className="form-field" key={name}>
        <label htmlFor={name}>{label}</label>
        <Controller control={form.control} name={name} render={({ field }) => <NumericInput id={name} name={field.name} kind="money" ref={field.ref} value={field.value} onValueChange={field.onChange} onBlur={field.onBlur} aria-invalid={!!form.formState.errors[name]} aria-describedby={form.formState.errors[name] ? `${name}-error` : undefined} />} />
        {form.formState.errors[name] && <small className="field-error" id={`${name}-error`} role="alert">{form.formState.errors[name]?.message}</small>}
      </div>)}
      <div className="form-field"><label htmlFor="deductionMethod">Método de dedução anual</label><select id="deductionMethod" {...form.register('deductionMethod')}><option value="legal">Deduções legais (informe o total elegível)</option><option value="simplified">Desconto simplificado (20%, limitado)</option><option value="compare">Comparar e aplicar a maior dedução</option></select></div>
      <div className="form-actions"><button className="primary-button" type="submit">Calcular</button><button className="secondary-button" type="button" onClick={() => { form.reset(); setResult(null); setError(''); }}>Limpar</button></div>
    </form>
    <section className="result-panel" aria-live="polite"><span className="section-kicker">EXERCÍCIO 2027 · ANO-CALENDÁRIO 2026</span><h2>{result ? 'Estimativa calculada' : 'Seu resultado aparecerá aqui'}</h2>
      {error && <p className="field-error" role="alert">{error}</p>}
      {result && <><div className="result-highlight"><small>Imposto anual estimado</small><strong>R$ {result.estimatedAnnualTax}</strong></div><p>Saldo estimado: <strong>R$ {result.estimatedBalance}</strong> ({result.balanceStatus}).</p><p>Base de cálculo: R$ {result.taxableBase} · Redução anual: R$ {result.annualReduction}</p><PrintResultButton/><details><summary>Memória, premissas, fonte e limitações</summary><ul>{result.calculationMemory.map((line) => <li key={line}>{line}</li>)}</ul><h3>Avisos</h3><ul>{result.warnings.map((line) => <li key={line}>{line}</li>)}</ul><h3>Fonte oficial</h3><p><a href={result.rule.sourceUrl} target="_blank" rel="noreferrer">Receita Federal — Tributação de 2026</a> · <a href={result.rule.lawUrl} target="_blank" rel="noreferrer">Lei nº 15.270/2025</a>. Consultadas em {result.rule.consultedAt}; versão {result.rule.version}.</p></details></>}
    </section>
  </div>;
}
