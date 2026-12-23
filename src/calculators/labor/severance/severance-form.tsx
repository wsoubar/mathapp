'use client';

import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { calculateLegalSeverance } from './calculate-legal';
import { legalSeveranceSchema } from './legal-schema';
import { PrintResultButton } from '@/components/calculator/print-result-button';

const initial = { admissionDate: '', terminationDate: '', salaryDaysInFinalMonth: '0', monthlyRemuneration: '', unpaidAcquiredVacationPeriods: '0', doubleVacationPeriods: '0', updatedFgtsBalance: '0', noticeAmountManual: '0', noticeSourceName: 'Não informado', noticeSourceUrl: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm' };
type Values = typeof initial;
const currency = (value: string) => `R$ ${value}`;
export function SeveranceForm() {
  const [values, setValues] = useState<Values>(initial);
  const [result, setResult] = useState<ReturnType<typeof calculateLegalSeverance> | null>(null);
  const [error, setError] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setResult(null);
    try {
      const parsed = legalSeveranceSchema.parse({ ...values, salaryDaysInFinalMonth: Number(values.salaryDaysInFinalMonth), unpaidAcquiredVacationPeriods: Number(values.unpaidAcquiredVacationPeriods), doubleVacationPeriods: Number(values.doubleVacationPeriods) });
      setResult(calculateLegalSeverance(parsed));
    } catch (caught) { setError(caught instanceof z.ZodError ? caught.issues[0]?.message ?? 'Confira os dados.' : caught instanceof Error ? caught.message : 'Não foi possível calcular.'); }
  }
  function field(key: keyof Values, label: string, options: { type?: string; hint?: string } = {}) {
    const type = options.type ?? 'number';
    const numeric = type === 'number';
    return <div className="form-field" key={key}><label htmlFor={`sev-${key}`}>{label}</label><input id={`sev-${key}`} type={type} min={numeric ? '0' : undefined} step={numeric ? '0.01' : undefined} value={values[key]} onChange={(e) => setValues({ ...values, [key]: e.target.value })} aria-describedby={options.hint ? `sev-${key}-hint` : undefined} />{options.hint && <small id={`sev-${key}-hint`}>{options.hint}</small>}</div>;
  }
  return <div className="calculator-layout">
    <form className="calculator-form" onSubmit={submit} noValidate>
      <h2>Cenário suportado: dispensa sem justa causa</h2>
      <p>Empregado CLT mensalista, remuneração fixa e vínculo sem afastamentos. Informe dados conferidos no TRCT/folha.</p>
      {field('admissionDate', 'Data de admissão', { type: 'date' })}
      {field('terminationDate', 'Data de término do contrato', { type: 'date', hint: 'Informe a data final do vínculo incluindo eventual projeção de aviso já definida por você.' })}
      {field('monthlyRemuneration', 'Remuneração mensal fixa (R$)', { hint: 'Sem médias de comissões, adicionais ou parcelas variáveis.' })}
      {field('salaryDaysInFinalMonth', 'Dias de salário devidos no mês final', { hint: 'Informe os dias apurados; confirme a contagem no documento rescisório.' })}
      {field('unpaidAcquiredVacationPeriods', 'Períodos completos de férias adquiridos e ainda não gozados', { hint: 'Inclua neste total os períodos completos sujeitos à dobra.' })}
      {field('updatedFgtsBalance', 'Saldo FGTS do vínculo atualizado e acrescido de juros (R$)', { hint: 'Use o saldo para fins rescisórios do extrato/FGTS Digital; não use depósitos sem atualização.' })}
      <h3>Aviso-prévio (entrada manual)</h3>
      <p>A duração e os efeitos do aviso variam. Informe o valor já apurado; a ferramenta não o calcula.</p>
      {field('doubleVacationPeriods', 'Desse total, períodos completos sujeitos à dobra', { hint: 'Informe a quantidade com prazo concessivo vencido, já incluída no total acima.' })}
      {field('noticeAmountManual', 'Valor de aviso-prévio informado (R$)')}
      {field('noticeSourceName', 'Documento/fonte do valor do aviso', { type: 'text' })}
      {field('noticeSourceUrl', 'URL HTTPS da fonte do aviso', { type: 'url' })}
      <div className="form-actions"><button className="primary-button" type="submit">Calcular estimativa</button><button className="secondary-button" type="button" onClick={() => { setValues(initial); setResult(null); setError(''); }}>Limpar</button></div>
      {error && <p className="field-error" role="alert">{error}</p>}
    </form>
    <section className="result-panel" aria-live="polite"><span className="section-kicker">ESTIMATIVA BRUTA PARCIAL</span><h2>{result ? 'Resultado da simulação' : 'Seu resultado aparecerá aqui'}</h2>{result && <><div className="result-highlight"><small>Total bruto estimado</small><strong>{currency(result.estimatedNet)}</strong></div><p>Créditos calculados/informados: {currency(result.creditsTotal)}</p><PrintResultButton /><details open><summary>Rubricas e memória de cálculo</summary><ul>{result.items.map((item) => <li key={item.id}>{item.label}: <strong>{currency(item.amount)}</strong></li>)}</ul><ol>{result.calculationMemory.map((item) => <li key={item}>{item}</li>)}</ol><h3>Premissas e avisos</h3><ul>{result.assumptions.map((item) => <li key={item}>{item}</li>)}{result.warnings.map((item) => <li key={item}>{item}</li>)}</ul><h3>Fora do escopo</h3><ul>{result.unsupportedCases.map((item) => <li key={item}>{item}</li>)}</ul><h3>Fontes oficiais consultadas em {result.ruleReference.consultedAt}</h3><ul>{result.ruleReference.sources.map((url) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{url}</a></li>)}</ul></details></>}</section>
  </div>;
}
