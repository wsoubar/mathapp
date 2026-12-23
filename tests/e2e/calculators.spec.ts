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
    await page.goto(calculator.path.replace(/^\//, ''));
    await expect(page.getByRole('heading', { level: 1, name: calculator.title })).toBeVisible();
    await page.getByRole('button', { name: 'Calcular' }).click();
    await expect(page.getByRole('heading', { name: 'Cálculo concluído' })).toBeVisible();
    await expect(page.locator('.result-highlight strong')).not.toBeEmpty();
  }
});

test('Phase 3 labor calculators accept supported inputs and present a result', async ({ page }) => {
  const calculators = [
    { path: '/trabalhista/decimo-terceiro', title: 'Estimativa de 13º salário' },
    { path: '/trabalhista/ferias-abono', title: 'Estimativa de férias e abono' },
    { path: '/trabalhista/salario-liquido', title: 'Estimativa de salário líquido — 2026' },
    { path: '/trabalhista/horas-extras', title: 'Estimativa de horas extras' },
    { path: '/trabalhista/fgts', title: 'Estimativa de depósito e multa do FGTS' },
  ];
  for (const calculator of calculators) {
    await page.goto(calculator.path.replace(/^\//, ''));
    await expect(page.getByRole('heading', { level: 1, name: calculator.title })).toBeVisible();
    if (calculator.path.endsWith('/horas-extras')) await page.getByLabel('Divisor mensal de horas').fill('220');
    await page.getByRole('button', { name: 'Calcular' }).click();
    await expect(page.getByRole('heading', { name: 'Cálculo concluído' })).toBeVisible();
    await expect(page.locator('.result-highlight strong')).not.toBeEmpty();
  }
});

test('Phase 4 limited calculators accept supported inputs and present a result', async ({ page }) => {
  await page.goto('./trabalhista/rescisao');
  await page.locator('#sev-admissionDate').fill('2026-01-01');
  await page.locator('#sev-terminationDate').fill('2026-10-25');
  await page.locator('#sev-monthlyRemuneration').fill('3000');
  await page.locator('#sev-salaryDaysInFinalMonth').fill('25');
  await page.getByRole('button', { name: 'Calcular estimativa' }).click();
  await expect(page.getByRole('heading', { name: 'Resultado da simulação' })).toBeVisible();
  await expect(page.locator('.result-highlight strong')).not.toBeEmpty();

  await page.goto('./trabalhista/seguro-desemprego');
  await page.getByLabel('Data do requerimento').fill('2026-10-25');
  await page.getByLabel('Salário do mês mais recente (R$)').fill('3000');
  await page.getByLabel('Salário do mês anterior, se disponível (R$)').fill('3000');
  await page.getByLabel('Terceiro salário anterior, se disponível (R$)').fill('3000');
  await page.getByRole('button', { name: 'Calcular' }).click();
  await expect(page.getByRole('heading', { name: 'Estimativa calculada' })).toBeVisible();
  await expect(page.locator('.result-highlight strong')).not.toBeEmpty();

  await page.goto('./financeiro/imposto-renda-anual');
  await page.getByRole('button', { name: 'Calcular' }).click();
  await expect(page.getByRole('heading', { name: 'Estimativa calculada' })).toBeVisible();
  await expect(page.locator('.result-highlight strong')).not.toBeEmpty();
});

test('Phase 3 calculator pages do not overflow mobile, tablet, or desktop widths', async ({ page }) => {
  for (const path of ['/trabalhista/decimo-terceiro', '/trabalhista/ferias-abono', '/trabalhista/salario-liquido', '/trabalhista/horas-extras', '/trabalhista/fgts']) {
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path.replace(/^\//, ''));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, `${path} overflows at ${width}px`).toBe(false);
    }
  }
});

test('Phase 4 calculator pages do not overflow mobile, tablet, or desktop widths', async ({ page }) => {
  for (const path of ['/trabalhista/rescisao', '/trabalhista/seguro-desemprego', '/financeiro/imposto-renda-anual']) {
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path.replace(/^\//, ''));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, `${path} overflows at ${width}px`).toBe(false);
    }
  }
});

test('percentage calculator reports validation errors and reset clears a computed result', async ({ page }) => {
  await page.goto('./utilidades/porcentagem');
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
  await page.goto('./utilidades/porcentagem');
  await page.getByRole('button', { name: 'Calcular' }).click();
  await page.getByRole('button', { name: 'Imprimir ou salvar em PDF' }).click();
  await expect.poll(() => page.evaluate(() => (window as Window & { __printRequested?: boolean }).__printRequested)).toBe(true);
});
