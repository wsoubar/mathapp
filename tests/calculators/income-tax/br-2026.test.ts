import { describe, expect, it } from 'vitest';
import { annualIncomeTaxBr2026Schema } from '@/calculators/income-tax/br-2026-schema';
import { calculateAnnualIncomeTaxBr2026 } from '@/calculators/income-tax/calculate-br-2026';

const base = { taxableIncome: '100000', eligibleDeductions: '10000', totalIncomeForThreshold: '100000', taxWithheld: '12000', deductionMethod: 'legal' as const };
describe('IRPF anual BR 2026 / exercício 2027', () => {
  it('aplica tabela progressiva, calcula saldo e memória', () => {
    const result = calculateAnnualIncomeTaxBr2026(base);
    expect(result.taxableBase).toBe('90000.00');
    expect(result.estimatedAnnualTax).toBe('13845.34');
    expect(result.estimatedBalance).toBe('1845.34');
    expect(result.rule.version).toBe('BR-IRPF-ANUAL-2026.2');
    expect(result.calculationMemory.length).toBeGreaterThan(4);
  });
  it('aplica redução que zera imposto na renda de até R$ 60 mil', () => {
    const result = calculateAnnualIncomeTaxBr2026({ ...base, taxableIncome: '60000', eligibleDeductions: '0', totalIncomeForThreshold: '60000', taxWithheld: '0', deductionMethod: 'simplified' });
    expect(result.estimatedAnnualTax).toBe('0.00');
    expect(result.annualReduction).toBe(result.taxBeforeReduction);
  });
  it('seleciona desconto simplificado de 20% limitado a R$ 17.640', () => {
    const result = calculateAnnualIncomeTaxBr2026({ ...base, taxableIncome: '100000', deductionMethod: 'simplified' });
    expect(result.deductionsUsed).toBe('17640.00');
    expect(result.taxableBase).toBe('82360.00');
  });
  it('bloqueia cenário acima do limiar da tributação mínima não coberta', () => {
    expect(() => annualIncomeTaxBr2026Schema.parse({ ...base, totalIncomeForThreshold: '600000.01' })).toThrow(/tributação mínima/);
  });
  it('rejeita valor monetário malformado e adiantamento negativo', () => {
    expect(() => annualIncomeTaxBr2026Schema.parse({ ...base, taxableIncome: '1,234.00' })).toThrow();
    expect(() => annualIncomeTaxBr2026Schema.parse({ ...base, taxWithheld: '-1' })).toThrow();
  });
});

it('compara as deduções e bloqueia total inferior à renda tributável', () => {
  expect(calculateAnnualIncomeTaxBr2026({ ...base, deductionMethod: 'compare' }).deductionMethod).toBe('simplified');
  expect(calculateAnnualIncomeTaxBr2026({ ...base, eligibleDeductions: '18000', deductionMethod: 'compare' }).deductionMethod).toBe('legal');
  expect(() => calculateAnnualIncomeTaxBr2026({ ...base, totalIncomeForThreshold: '99999' })).toThrow(/total de rendimentos/);
});
