import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  '/',
  '/utilidades/porcentagem',
  '/utilidades/diferenca-datas',
  '/financeiro/juros-compostos',
  '/financeiro/financiamento',
  '/financeiro/rendimento-investimentos',
  '/veiculos/gasolina-etanol',
  '/trabalhista/decimo-terceiro',
  '/trabalhista/ferias-abono',
  '/trabalhista/salario-liquido',
  '/trabalhista/horas-extras',
  '/trabalhista/fgts',
  '/trabalhista/rescisao',
  '/trabalhista/seguro-desemprego',
  '/financeiro/imposto-renda-anual',
];

test('public pages have no automated WCAG A/AA violations', async ({ page }) => {
  for (const path of pages) {
    await page.goto(path.replace(/^\//, ''));
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations, `${path}: ${results.violations.map(({ id, help }) => `${id}: ${help}`).join('; ')}`).toEqual([]);
  }
});

test('robots and sitemap expose only the public MVP routes', async ({ request }) => {
  const robots = await request.get('./robots.txt');
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain('Sitemap:');
  const sitemap = await request.get('./sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  expect(xml).toContain('/utilidades/porcentagem');
  expect(xml).toContain('/financeiro/financiamento');
  expect(xml).not.toContain('/trabalhista/');
  expect(xml).not.toContain('mathapp.example');
  if (process.env.GITHUB_PAGES === 'true') {
    expect(await robots.text()).toContain('https://wsoubar.github.io/mathapp/sitemap.xml');
    expect(xml).toContain('https://wsoubar.github.io/mathapp/utilidades/porcentagem/');
  }
});

test('static deployment preserves navigation, canonical URLs and noindex', async ({ page }) => {
  test.skip(process.env.GITHUB_PAGES !== 'true', 'Verificação específica do GitHub Pages');
  await page.goto('./');
  await page.locator('.calculator-card').getByRole('heading', { name: 'Porcentagem' }).click();
  await expect(page).toHaveURL(/\/mathapp\/utilidades\/porcentagem\/$/);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: 'Porcentagem' })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://wsoubar.github.io/mathapp/utilidades/porcentagem');
  await page.goto('./trabalhista/fgts/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});
