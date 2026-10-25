import { expect, test } from '@playwright/test';
test('home page exposes searchable categories and planned calculators without horizontal overflow', async ({ page }) => {
  await page.goto('/');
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
