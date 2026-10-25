import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
describe('homepage foundation', () => { it('has pt-BR, category navigation and the MVP catalog', () => { const page = readFileSync(resolve(process.cwd(), 'src/app/page.tsx'), 'utf8'); expect(page).toContain('O que você precisa calcular?'); expect(page).toContain('Trabalhista'); expect(page).toContain('Rendimento de investimentos'); }); });
