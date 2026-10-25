import { describe, expect, it } from 'vitest';
import { calculateFinancing } from '../../../src/calculators/financing/calculate';
import { financingSchema } from '../../../src/calculators/financing/schema';
const base = { assetPrice: '1000', downPayment: '0', monthlyRatePercent: '0', months: 4, system: 'SAC' as const };
describe('financiamento', () => {
  it('SAC amortiza igualmente e zera o saldo', () => { const r = calculateFinancing(base); expect(r.installments.map(x => x.principal)).toEqual(['250.00','250.00','250.00','250.00']); expect(r.installments.at(-1)?.remainingBalance).toBe('0.00'); });
  it('Price mantém parcelas iguais com taxa positiva', () => { const r = calculateFinancing({ ...base, monthlyRatePercent: '1', system: 'Price' }); expect(r.installments[0]?.payment).toBe(r.installments[1]?.payment); expect(Number(r.totalInterest)).toBeGreaterThan(0); });
  it('Price a juros zero vira amortização linear', () => expect(calculateFinancing({ ...base, system: 'Price' }).installments[0]?.payment).toBe('250.00'));
  it('rejeita entrada igual ao preço', () => expect(financingSchema.safeParse({ ...base, downPayment: '1000' }).success).toBe(false));
});
