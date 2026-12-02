import { expect, test } from '@playwright/test';
test('home page exposes searchable categories and planned calculators without horizontal overflow', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { name: /calcule com clareza/i })).toBeVisible();
  await expect(page.getByRole('searchbox', { name: 'Buscar calculadoras' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'O que você quer calcular?' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Porcentagem' })).toBeVisible();
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.locator('body').evaluate(el => el.clientWidth));
    const columns = await page.locator('.calculator-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(columns).toBe(width <= 600 ? 1 : width <= 850 ? 2 : 3);
    await page.screenshot({ path: `test-results/home-${width}.png`, fullPage: true });
  }
});

test('search filters calculators as you type and category cards filter the same results', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const search = page.getByRole('searchbox', { name: 'Buscar calculadoras' });
  const cards = page.locator('#calculator-results .calculator-card');

  await expect(cards).toHaveCount(14);
  await search.fill('ferias');
  await page.screenshot({ path: 'test-results/home-search-preview-390.png' });
  await expect(cards).toHaveCount(1);
  await expect(cards.getByRole('heading', { name: 'Férias e abono' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Resultados rápidos da busca' }).getByRole('link', { name: /Férias e abono/ })).toBeVisible();
  await expect(page.getByRole('status')).toContainText('1 calculadora encontrada');

  await search.fill('nao existe calculadora');
  await expect(cards).toHaveCount(0);
  await expect(page.getByText('Nenhuma calculadora encontrada.', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Ver todas' }).click();
  await expect(cards).toHaveCount(14);
  await page.getByRole('button', { name: /Trabalhista/ }).click();
  await expect(cards).toHaveCount(7);
  await expect(page.getByRole('button', { name: /Trabalhista/ })).toHaveAttribute('aria-pressed', 'true');

  await search.fill('fgts');
  await expect(cards).toHaveCount(1);
  await expect(cards.getByRole('heading', { name: 'FGTS' })).toBeVisible();
  await page.getByRole('button', { name: 'Ver todas' }).click();
  await expect(cards).toHaveCount(14);
});

test('brand link returns to the top of the homepage', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.getByRole('link', { name: 'MathApp, início' }).click();
  await expect(page).toHaveURL(/#inicio$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});
