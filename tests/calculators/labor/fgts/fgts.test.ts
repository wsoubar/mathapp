import { describe, expect, it } from 'vitest';
import { calculateFgtsEstimate } from '../../../../src/calculators/labor/fgts/calculate';
import { fgtsSchema } from '../../../../src/calculators/labor/fgts/schema';

const input = {
  remunerationBase: '2500.00',
  contributionRatePercent: '8',
  competence: '2026-05',
  ruleValidFrom: '2026-01-01',
  ruleValidTo: '',
  sourceUrl: 'https://www.gov.br/trabalho-e-emprego/pt-br',
  sourceName: 'Fonte oficial informada para teste',
  sourceCheckedAt: '2026-05-01',
};

describe('estimate FGTS contribution', () => {
  it('calculates one month with the caller-supplied rate and preserves provenance', () => {
    const result = calculateFgtsEstimate(input);
    expect(result.estimatedContribution).toBe('200.00');
    expect(result.source.name).toBe(input.sourceName);
    expect(result.warnings.join(' ')).toMatch(/não foram verificadas/);
  });

  it('rounds half-up to cents', () => {
    expect(calculateFgtsEstimate({ ...input, remunerationBase: '10.01', contributionRatePercent: '8.5' }).estimatedContribution).toBe('0.85');
  });

  it('rejects a competence outside the supplied validity interval', () => {
    expect(() => fgtsSchema.parse({ ...input, ruleValidTo: '2026-04-30' })).toThrow();
  });

  it('requires an HTTPS citation and a positive base', () => {
    expect(() => fgtsSchema.parse({ ...input, sourceUrl: 'http://example.com' })).toThrow();
    expect(() => fgtsSchema.parse({ ...input, remunerationBase: '0' })).toThrow();
  });
});
