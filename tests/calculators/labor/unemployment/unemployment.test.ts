import { describe, expect, it } from 'vitest';
import { calculateUnemploymentEstimate } from '../../../../src/calculators/labor/unemployment/calculate';

const input = {
  requestNumber: '1', salary1: '3000.00', salary2: '3000.00', salary3: '3000.00',
  monthsWorked36: 12, monthsWorkedRequiredWindow: 12, dismissalWithoutCause: true,
  currentlyUnemployed: true, hasSufficientOwnIncome: false, receivesDisqualifyingBenefit: false,
};

describe('Seguro-desemprego 2026, escopo formal limitado', () => {
  it('calcula média, faixa intermediária, teto mínimo legal e quatro parcelas', () => {
    const result = calculateUnemploymentEstimate(input);
    expect(result.averageSalary).toBe('3000.00');
    expect(result.rawInstallment).toBe('2166.66');
    expect(result.estimatedInstallment).toBe('2167');
    expect(result.installmentCount).toBe(4);
    expect(result.estimatedTotal).toBe('8668.00');
    expect(result.preliminaryCriteriaMet).toBe(true);
    expect(result.ruleMetadata.version).toBe('BR-SD-2026.1');
  });

  it('applies the 80% bracket and rounds decimal benefits upward to a whole real', () => {
    const result = calculateUnemploymentEstimate({ ...input, salary1: '2222.17', salary2: '2222.17', salary3: '2222.17', monthsWorked36: 11, monthsWorkedRequiredWindow: 11 });
    expect(result.estimatedInstallment).toBe('1778');
    expect(result.installmentCount).toBe(0);
    expect(result.preliminaryCriteriaMet).toBe(false);
  });

  it('applies the 2026 floor and cap', () => {
    expect(calculateUnemploymentEstimate({ ...input, salary1: '1000', salary2: '1000', salary3: '1000' }).estimatedInstallment).toBe('1621');
    expect(calculateUnemploymentEstimate({ ...input, salary1: '5000', salary2: '5000', salary3: '5000', monthsWorked36: 24 }).estimatedInstallment).toBe('2519');
  });

  it('uses request-specific month and installment conditions', () => {
    const result = calculateUnemploymentEstimate({ ...input, requestNumber: '2', monthsWorked36: 9, monthsWorkedRequiredWindow: 9 });
    expect(result.installmentCount).toBe(3);
    expect(result.preliminaryCriteriaMet).toBe(true);
  });

  it('does not assert preliminary compatibility when another criterion fails', () => {
    expect(calculateUnemploymentEstimate({ ...input, dismissalWithoutCause: false }).preliminaryCriteriaMet).toBe(false);
    expect(calculateUnemploymentEstimate({ ...input, hasSufficientOwnIncome: true }).preliminaryCriteriaMet).toBe(false);
  });

  it('rejects malformed salary and impossible required-window duration', () => {
    expect(() => calculateUnemploymentEstimate({ ...input, salary1: '-1' })).toThrow();
    expect(() => calculateUnemploymentEstimate({ ...input, requestNumber: '2', monthsWorkedRequiredWindow: 13 })).toThrow();
  });
});

it('usa os salários disponíveis e rejeita datas fora da tabela', () => {
  const firstDay = { ...input, applicationDate: '2026-01-11', salary1: '3000', salary2: '2000', salary3: '' };
  expect(calculateUnemploymentEstimate(firstDay).averageSalary).toBe('2500.00');
  expect(calculateUnemploymentEstimate({ ...firstDay, salary2: '' }).averageSalary).toBe('3000.00');
  expect(() => calculateUnemploymentEstimate({ ...firstDay, applicationDate: '2026-01-10' })).toThrow(/11\/01\/2026/);
  expect(() => calculateUnemploymentEstimate({ ...firstDay, salary2: '', salary3: '1000' })).toThrow();
});
