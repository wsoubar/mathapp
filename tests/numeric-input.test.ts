import { describe, expect, it } from 'vitest';
import { formatNumericInput, numericInteger, parseNumericInput } from '@/components/calculator/numeric-input';

describe('campos numéricos em pt-BR', () => {
  it('formata moeda e aceita valores colados sem perder precisão', () => {
    expect(formatNumericInput('1234.5', 'money')).toBe('R$ 1.234,50');
    expect(parseNumericInput('R$ 1.234,50', 'money')).toBe('1234.50');
    expect(formatNumericInput('5.789', 'price')).toBe('R$ 5,789');
    expect(parseNumericInput('5.789', 'price')).toBe('5.789');
  });

  it('trata percentuais, decimais negativos e valores vazios', () => {
    expect(formatNumericInput('-0.125', 'percentage')).toBe('-0,125%');
    expect(parseNumericInput('-0,125%', 'percentage')).toBe('-0.125');
    expect(formatNumericInput('.5', 'decimal')).toBe('0,5');
    expect(formatNumericInput('', 'money')).toBe('');
    expect(parseNumericInput('12,', 'decimal')).toBe('12');
  });

  it('distingue contagens de anos e não converte texto inválido em um inteiro', () => {
    expect(formatNumericInput('1234', 'integer')).toBe('1.234');
    expect(numericInteger(parseNumericInput('1.234', 'integer'))).toBe(1234);
    expect(formatNumericInput('2026', 'year')).toBe('2026');
    expect(numericInteger('1e2')).toBeNaN();
    expect(numericInteger('')).toBeNaN();
    expect(numericInteger('1.5')).toBeNaN();
  });
});
