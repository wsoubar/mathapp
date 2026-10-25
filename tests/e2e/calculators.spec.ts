import { expect, test } from '@playwright/test';

const calculators = [
  { path: '/utilidades/porcentagem', title: 'Porcentagem' },
  { path: '/utilidades/diferenca-datas', title: 'Diferença entre datas' },
  { path: '/financeiro/juros-compostos', title: 'Juros compostos' },
  { path: '/financeiro/financiamento', title: 'Financiamento' },
  { path: '/financeiro/rendimento-investimentos', title: 'Rendimento de investimentos' },
  { path: '/veiculos/gasolina-etanol', title: 'Gasolina ou etanol' },
];

test('all six MVP calculator pages accept defaults and present a result', async ({ page }) => {
  for (const calculator of calculators) {
    await page.goto(calculator.path);
    await expect(page.getByRole('heading', { level: 1, name: calculator.title })).toBeVisible();
    await page.getByRole('button', { name: 'Calcular' }).click();
    await expect(page.getByRole('heading', { name: 'Cálculo concluído' })).toBeVisible();
    await expect(page.locator('.result-highlight strong')).not.toBeEmpty();
  }
});

test('percentage calculator reports validation errors and reset clears a computed result', async ({ page }) => {
  await page.goto('/utilidades/porcentagem');
  await page.locator('#operation').selectOption('variation');
  await page.getByLabel('Valor inicial').fill('0');
  await page.getByLabel('Valor final').fill('25');
  await page.getByRole('button', { name: 'Calcular' }).click();
  await expect(page.locator('#initialValue')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#initialValue').locator('xpath=following-sibling::small')).toContainText('não pode ser zero');

  await page.locator('#initialValue').fill('100');
  await page.getByRole('button', { name: 'Calcular' }).click();
  await expect(page.getByRole('heading', { name: 'Cálculo concluído' })).toBeVisible();
  await page.getByRole('button', { name: 'Limpar' }).click();
  await expect(page.getByRole('heading', { name: 'Seu resultado aparecerá aqui' })).toBeVisible();
});

test('result can be sent to the browser print dialog for local PDF saving', async ({ page }) => {
  await page.addInitScript(() => { window.print = () => { (window as Window & { __printRequested?: boolean }).__printRequested = true; }; });
  await page.goto('/utilidades/porcentagem');
  await page.getByRole('button', { name: 'Calcular' }).click();
  await page.getByRole('button', { name: 'Imprimir ou salvar em PDF' }).click();
  await expect.poll(() => page.evaluate(() => (window as Window & { __printRequested?: boolean }).__printRequested)).toBe(true);
});
