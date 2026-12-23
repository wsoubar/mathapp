'use client';

import { NumericInput, numericInteger } from '@/components/calculator/numeric-input';
import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { calculateUnemploymentEstimate } from '@/calculators/labor/unemployment/calculate';
import { unemploymentEstimateSchema } from '@/calculators/labor/unemployment/schema';
import type { UnemploymentEstimateOutput } from '@/calculators/labor/unemployment/types';
import { PrintResultButton } from './print-result-button';

const defaults = { applicationDate: '', requestNumber: '1', salary1: '', salary2: '', salary3: '', monthsWorked36: '12', monthsWorkedRequiredWindow: '12', dismissalWithoutCause: 'true', currentlyUnemployed: 'true', hasSufficientOwnIncome: 'false', receivesDisqualifyingBenefit: 'false' };
const yesNo = [['true', 'Sim'], ['false', 'Não']] as const;

export function UnemploymentCalculatorForm() {
  const [values, setValues] = useState(defaults);
  const [result, setResult] = useState<UnemploymentEstimateOutput | null>(null);
  const [error, setError] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setResult(null);
    try {
      if (!values.applicationDate) throw new Error('Informe a data do requerimento para verificar a tabela.');
      const parsed = unemploymentEstimateSchema.parse({
        ...values,
        monthsWorked36: numericInteger(values.monthsWorked36),
        monthsWorkedRequiredWindow: numericInteger(values.monthsWorkedRequiredWindow),
        dismissalWithoutCause: values.dismissalWithoutCause === 'true',
        currentlyUnemployed: values.currentlyUnemployed === 'true',
        hasSufficientOwnIncome: values.hasSufficientOwnIncome === 'true',
        receivesDisqualifyingBenefit: values.receivesDisqualifyingBenefit === 'true',
      });
      setResult(calculateUnemploymentEstimate(parsed));
    } catch (caught) {
      setError(caught instanceof z.ZodError ? caught.issues[0]?.message ?? 'Confira os dados.' : caught instanceof Error ? caught.message : 'Não foi possível calcular.');
    }
  }
  const select = (name: keyof typeof defaults, label: string, options: readonly (readonly [string, string])[]) => <div className="form-field" key={name}><label htmlFor={`unemployment-${name}`}>{label}</label><select id={`unemployment-${name}`} value={values[name]} onChange={(event) => setValues({ ...values, [name]: event.target.value })}>{options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}</select></div>;
  const number = (name: keyof typeof defaults, label: string, kind: 'money' | 'integer', hint?: string) => <div className="form-field" key={name}><label htmlFor={`unemployment-${name}`}>{label}</label><NumericInput id={`unemployment-${name}`} kind={kind} value={values[name]} onValueChange={(value) => setValues({ ...values, [name]: value })} aria-describedby={hint ? `unemployment-${name}-hint` : undefined} />{hint && <small id={`unemployment-${name}-hint`}>{hint}</small>}</div>;
  return <div className="calculator-layout">
    <form className="calculator-form" onSubmit={submit} noValidate>
      <h2>Seus dados</h2>
      <div className="form-field"><label htmlFor="unemployment-applicationDate">Data do requerimento</label><input id="unemployment-applicationDate" type="date" min="2026-01-11" max="2026-12-31" value={values.applicationDate} onChange={(event) => setValues({ ...values, applicationDate: event.target.value })} /></div>
      {select('requestNumber', 'Número desta solicitação', [['1', 'Primeira'], ['2', 'Segunda'], ['3', 'Terceira ou posterior']])}
      {number('salary1', 'Salário do mês mais recente (R$)', 'money')}{number('salary2', 'Salário do mês anterior, se disponível (R$)', 'money')}{number('salary3', 'Terceiro salário anterior, se disponível (R$)', 'money')}
      {number('monthsWorked36', 'Meses computáveis trabalhados nos últimos 36 meses', 'integer', 'Não conte vínculos já usados em período aquisitivo anterior.')}
      {number('monthsWorkedRequiredWindow', 'Meses com salário na janela da solicitação', 'integer', 'Janela: 18 meses (1ª), 12 meses (2ª) ou 6 meses (3ª ou posterior).')}
      {select('dismissalWithoutCause', 'Dispensado sem justa causa?', yesNo)}{select('currentlyUnemployed', 'Está desempregado no momento do requerimento?', yesNo)}{select('hasSufficientOwnIncome', 'Possui renda própria suficiente para sua manutenção e da família?', yesNo)}{select('receivesDisqualifyingBenefit', 'Recebe benefício previdenciário continuado que impede a concessão?', yesNo)}
      <div className="form-actions"><button type="submit" className="primary-button">Calcular</button><button type="button" className="secondary-button" onClick={() => { setValues(defaults); setResult(null); setError(''); }}>Limpar</button></div>
    </form>
    <section className="result-panel" aria-live="polite"><span className="section-kicker">SIMULAÇÃO 2026</span><h2>{result ? 'Estimativa calculada' : 'Seu resultado aparecerá aqui'}</h2>{error && <p className="field-error" role="alert">{error}</p>}{result && <>
      <div className="result-highlight"><small>Valor estimado por parcela</small><strong>R$ {result.estimatedInstallment}</strong></div>
      <p>{result.installmentCount ? `${result.installmentCount} parcelas; total aritmético estimado de R$ ${result.estimatedTotal}.` : 'Os meses informados não alcançam uma faixa de parcelas prevista.'}</p>
      <p><strong>{result.preliminaryCriteriaMet ? 'Critérios informados compatíveis' : 'Critérios informados não atendem a todos os mínimos selecionados'}</strong></p>
      <PrintResultButton />
      <details><summary>Memória de cálculo, premissas e limitações</summary><ul>{result.calculationMemory.map((line) => <li key={line}>{line}</li>)}</ul><h3>Premissas</h3><ul>{result.assumptions.map((line) => <li key={line}>{line}</li>)}</ul><h3>Avisos</h3><ul>{result.warnings.map((line) => <li key={line}>{line}</li>)}</ul><p>Fonte oficial: <a href={result.ruleMetadata.sourceUrl} target="_blank" rel="noreferrer">{result.ruleMetadata.sourceName}</a></p></details>
    </>}</section>
  </div>;
}
